/**
 * D3.6 — Device transfer repository (export / import of Deutsch Academy data).
 *
 * Reads the local stores to build an export, and merges an imported backup back
 * in. The import is strictly ADDITIVE and ATOMIC:
 *  - it runs inside ONE Dexie read-write transaction over every affected store,
 *    so it either completes fully or leaves the database untouched (no partial
 *    state);
 *  - it never calls `clear`/`delete` on application data;
 *  - a lesson that already exists is REPLACED only when the caller passes an
 *    explicit `"replace"` decision for its id; otherwise the existing lesson is
 *    kept;
 *  - progress records merge by newer `updatedAt` (test results union by id).
 */

import { db } from "@/lib/db/database";
import { enqueueMutation } from "@/lib/db/outbox";
import { nowIso } from "@/lib/db/ids";
import type { ContentPack, ImportedLesson, ImportedLessonRecord } from "@/lib/german/importSchema";
import {
  buildContentExport,
  buildFullBackup,
  diffLessons,
  lessonsToWrite,
  mergeNewer,
  mergeUnion,
  type GermanBackup,
  type GermanProgressBundle,
  type LessonDiff,
  type ConflictDecisions,
} from "@/lib/german/transfer";

/* ------------------------------- Export -------------------------------- */

/** Export all imported lessons as a re-importable content pack. */
export async function exportContent(): Promise<ContentPack> {
  const imported = await db.germanImportedLessons.toArray();
  return buildContentExport(imported);
}

/** Read every German learning store as a progress bundle. */
async function readProgressBundle(): Promise<GermanProgressBundle> {
  const [lessonProgress, vocabProgress, testResults, mistakes, notes, materials] = await Promise.all([
    db.germanLessonProgress.toArray(),
    db.germanVocabProgress.toArray(),
    db.germanTestResults.toArray(),
    db.germanMistakes.toArray(),
    db.germanNotes.toArray(),
    db.germanLessonMaterials.toArray(),
  ]);
  return { lessonProgress, vocabProgress, testResults, mistakes, notes, materials };
}

/** Export imported content + all learning progress as a full backup. */
export async function exportFullBackup(): Promise<GermanBackup> {
  const [imported, progress] = await Promise.all([
    db.germanImportedLessons.toArray(),
    readProgressBundle(),
  ]);
  return buildFullBackup(imported, progress, nowIso());
}

/* ------------------------------- Preview ------------------------------- */

/** Classify incoming lessons against what is stored (read-only, no writes). */
export async function previewImport(incoming: ImportedLesson[]): Promise<LessonDiff[]> {
  const existing = await db.germanImportedLessons.toArray();
  return diffLessons(incoming, existing);
}

/* -------------------------------- Import ------------------------------- */

export interface ApplyResult {
  added: number;
  updated: number;
  skippedIdentical: number;
  skippedKept: number;
  progressWritten: number;
}

/**
 * Apply an imported backup (or a content-only import via `backup.content`)
 * atomically. Conflicting lessons are replaced only when `decisions[id]` is
 * "replace"; every other existing lesson is preserved. Progress is merged, not
 * overwritten. Throws on failure — the whole transaction then rolls back.
 */
export async function applyImport(
  backup: GermanBackup,
  decisions: ConflictDecisions = {},
): Promise<ApplyResult> {
  const now = nowIso();
  const result: ApplyResult = {
    added: 0,
    updated: 0,
    skippedIdentical: 0,
    skippedKept: 0,
    progressWritten: 0,
  };

  await db.transaction(
    "rw",
    [
      db.germanImportedLessons,
      db.germanLessonProgress,
      db.germanVocabProgress,
      db.germanTestResults,
      db.germanMistakes,
      db.germanNotes,
      db.germanLessonMaterials,
      db.outbox,
    ],
    async () => {
      /* ---- content: additive, explicit consent to replace a conflict ---- */
      if (backup.content.length > 0) {
        const existing = await db.germanImportedLessons.toArray();
        const diff = diffLessons(backup.content, existing);
        const toWrite = lessonsToWrite(diff, decisions);
        const toWriteIds = new Set(toWrite.map((l) => l.id));
        const existingIds = new Set(existing.map((e) => e.id));

        for (const d of diff) {
          if (d.status === "identical") result.skippedIdentical++;
          else if (d.status === "conflict" && !toWriteIds.has(d.lesson.id)) result.skippedKept++;
        }

        const records: ImportedLessonRecord[] = toWrite.map((l) => ({ ...l, updatedAt: now }));
        if (records.length > 0) {
          await db.germanImportedLessons.bulkPut(records);
          for (const r of records) {
            await enqueueMutation("germanContent", r.id, "update", r);
            if (existingIds.has(r.id)) result.updated++;
            else result.added++;
          }
        }
      }

      /* ---- progress: merge by newer updatedAt; test results union ------- */
      const p = backup.progress;
      if (p) {
        result.progressWritten += await mergeInto(
          db.germanLessonProgress,
          p.lessonProgress ?? [],
          "germanLesson",
          "newer",
        );
        result.progressWritten += await mergeInto(
          db.germanVocabProgress,
          p.vocabProgress ?? [],
          "germanVocab",
          "newer",
        );
        result.progressWritten += await mergeInto(
          db.germanTestResults,
          p.testResults ?? [],
          "germanTest",
          "union",
        );
        result.progressWritten += await mergeInto(
          db.germanMistakes,
          p.mistakes ?? [],
          "germanMistake",
          "newer",
        );
        result.progressWritten += await mergeInto(
          db.germanNotes,
          p.notes ?? [],
          "germanNote",
          "newer",
        );
        result.progressWritten += await mergeInto(
          db.germanLessonMaterials,
          p.materials ?? [],
          "germanMaterial",
          "newer",
        );
      }
    },
  );

  return result;
}

/** Merge one store additively; returns how many records were written. */
async function mergeInto<T extends { id: string; updatedAt?: string }>(
  table: { toArray(): Promise<T[]>; bulkPut(items: T[]): Promise<unknown> },
  incoming: T[],
  entity: Parameters<typeof enqueueMutation>[0],
  strategy: "newer" | "union",
): Promise<number> {
  if (incoming.length === 0) return 0;
  const existing = await table.toArray();
  const { toPut } = strategy === "union" ? mergeUnion(existing, incoming) : mergeNewer(existing, incoming);
  if (toPut.length === 0) return 0;
  await table.bulkPut(toPut);
  for (const r of toPut) await enqueueMutation(entity, r.id, "update", r);
  return toPut.length;
}
