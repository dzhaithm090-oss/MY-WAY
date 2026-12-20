/**
 * D3.6 — Device transfer for the Deutsch Academy (export / import by JSON).
 *
 * IndexedDB is per-device and there is no cloud sync yet, so this module lets
 * the learner carry imported Momente content — and, optionally, their learning
 * progress — between devices (e.g. computer → iPhone) as a JSON file.
 *
 * This file is PURE and fully testable: no Dexie, no DOM. The repository layer
 * (`germanTransferRepository`) reads/writes the database using these helpers.
 *
 * Safety contract honoured here (see D3.6 conditions):
 *  - Import NEVER deletes or resets data — it only adds or, on an explicit
 *    decision, replaces a single conflicting lesson. `diffLessons` classifies
 *    every incoming lesson as new / identical / conflict so the UI can ask
 *    before any replacement.
 *  - Progress merges keep the record with the newer `updatedAt`; missing or
 *    equal timestamps deterministically keep the EXISTING record.
 *  - Content classification/verification is carried verbatim from the source —
 *    nothing is relabelled as official Hueber content.
 */

import {
  validateContentPack,
  type ContentPack,
  type ImportedLesson,
  type ImportedLessonRecord,
} from "./importSchema";
import type {
  GermanLessonProgress,
  GermanVocabProgress,
  GermanTestResult,
  GermanMistake,
  GermanNote,
  GermanLessonMaterial,
} from "@/lib/db/types";

/* --------------------------- Envelope shapes --------------------------- */

export const BACKUP_SCHEMA = "mavie-german-backup" as const;

/** Learning state, carried alongside content in a full backup. */
export interface GermanProgressBundle {
  lessonProgress: GermanLessonProgress[];
  vocabProgress: GermanVocabProgress[];
  testResults: GermanTestResult[];
  mistakes: GermanMistake[];
  notes: GermanNote[];
  /** Personal learning images (D4). Optional for backward-compatible backups. */
  materials?: GermanLessonMaterial[];
}

/** A full backup: imported content + (optionally) learning progress. */
export interface GermanBackup {
  schema: typeof BACKUP_SCHEMA;
  version: 1;
  exportedAt: string;
  /** Imported lessons, without their per-device `updatedAt` stamp. */
  content: ImportedLesson[];
  progress?: GermanProgressBundle;
}

export interface BackupValidation {
  ok: boolean;
  errors: string[];
  backup?: GermanBackup;
}

/* ----------------------------- Build (export) -------------------------- */

/** Serialise the imported lessons as a re-importable content pack. */
export function buildContentExport(imported: ImportedLessonRecord[]): ContentPack {
  return {
    version: 1,
    lessons: imported.map(stripRecord),
  };
}

/** Serialise content + progress as a full backup envelope. */
export function buildFullBackup(
  imported: ImportedLessonRecord[],
  progress: GermanProgressBundle,
  exportedAt: string,
): GermanBackup {
  return {
    schema: BACKUP_SCHEMA,
    version: 1,
    exportedAt,
    content: imported.map(stripRecord),
    progress,
  };
}

function stripRecord(r: ImportedLessonRecord): ImportedLesson {
  // Drop the device-local updatedAt; keep every content field verbatim.
  const { updatedAt: _updatedAt, ...lesson } = r;
  void _updatedAt;
  return lesson;
}

/* --------------------------- Validate (import) ------------------------- */

function isStringArray(v: unknown): v is unknown[] {
  return Array.isArray(v);
}

function validateProgressBundle(raw: unknown, errors: string[]): void {
  const o = raw as Record<string, unknown> | null;
  if (!o || typeof o !== "object") {
    errors.push("progress: must be an object.");
    return;
  }
  for (const key of ["lessonProgress", "vocabProgress", "testResults", "mistakes", "notes", "materials"] as const) {
    const arr = o[key];
    if (arr !== undefined && !isStringArray(arr)) {
      errors.push(`progress.${key}: must be an array.`);
      continue;
    }
    if (Array.isArray(arr)) {
      arr.forEach((rec, i) => {
        const id = (rec as Record<string, unknown>)?.id;
        if (typeof id !== "string" || !id.trim()) errors.push(`progress.${key}[${i}].id: required.`);
      });
    }
  }
}

/** Validate a parsed object as a full backup (content reuses the pack validator). */
export function validateBackup(raw: unknown): BackupValidation {
  const errors: string[] = [];
  const o = raw as Record<string, unknown> | null;

  if (!o || typeof o !== "object") {
    return { ok: false, errors: ["Backup must be a JSON object."] };
  }
  if (o.schema !== BACKUP_SCHEMA) {
    errors.push(`Unsupported or missing \`schema\` (expected "${BACKUP_SCHEMA}").`);
  }
  if (o.version !== 1) errors.push("Unsupported or missing `version` (expected 1).");

  if (!Array.isArray(o.content)) {
    errors.push("`content` must be an array.");
  } else if (o.content.length > 0) {
    // Reuse the strict content-pack validator so imported lessons can render.
    const res = validateContentPack({ version: 1, lessons: o.content });
    if (!res.ok) errors.push(...res.errors);
  }

  if (o.progress !== undefined) validateProgressBundle(o.progress, errors);

  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, errors: [], backup: o as unknown as GermanBackup };
}

/* ------------------------- Diff & conflict policy ---------------------- */

export type LessonStatus = "new" | "identical" | "conflict";

export interface LessonDiff {
  lesson: ImportedLesson;
  status: LessonStatus;
}

/** Decision per conflicting lesson id. Default (absent) = keep existing. */
export type ConflictDecisions = Record<string, "replace" | "keep">;

/** Deterministic deep stringify (sorted keys) — for content equality checks. */
function stableStringify(value: unknown): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value) ?? "null";
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  const o = value as Record<string, unknown>;
  const keys = Object.keys(o).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${stableStringify(o[k])}`).join(",")}}`;
}

/** Compare two lessons ignoring the device-local `updatedAt`. */
export function lessonContentEqual(
  a: ImportedLesson | ImportedLessonRecord,
  b: ImportedLesson | ImportedLessonRecord,
): boolean {
  const norm = (x: ImportedLesson | ImportedLessonRecord) => {
    const { ...rest } = x as ImportedLessonRecord;
    delete (rest as Record<string, unknown>).updatedAt;
    return rest;
  };
  return stableStringify(norm(a)) === stableStringify(norm(b));
}

/**
 * Classify incoming lessons against what is already stored. Nothing is written
 * here; the caller shows this and asks before replacing any `conflict`.
 */
export function diffLessons(
  incoming: ImportedLesson[],
  existing: Array<ImportedLesson | ImportedLessonRecord>,
): LessonDiff[] {
  const byId = new Map(existing.map((e) => [e.id, e]));
  return incoming.map((lesson) => {
    const prev = byId.get(lesson.id);
    if (!prev) return { lesson, status: "new" };
    if (lessonContentEqual(prev, lesson)) return { lesson, status: "identical" };
    return { lesson, status: "conflict" };
  });
}

/** Lessons that should actually be written, given the user's decisions. */
export function lessonsToWrite(diff: LessonDiff[], decisions: ConflictDecisions): ImportedLesson[] {
  return diff
    .filter((d) => d.status === "new" || (d.status === "conflict" && decisions[d.lesson.id] === "replace"))
    .map((d) => d.lesson);
}

/* ---------------------------- Progress merge --------------------------- */

interface Stamped {
  id: string;
  updatedAt?: string;
}

/**
 * Keep the record with the strictly-newer `updatedAt`. A missing timestamp is
 * treated as oldest; an equal timestamp keeps the EXISTING record. Returns the
 * fully merged set and the subset that must be written (`toPut`).
 */
export function mergeNewer<T extends Stamped>(
  existing: T[],
  incoming: T[],
): { merged: T[]; toPut: T[] } {
  const map = new Map(existing.map((e) => [e.id, e]));
  const toPut: T[] = [];
  for (const inc of incoming) {
    const prev = map.get(inc.id);
    if (!prev) {
      map.set(inc.id, inc);
      toPut.push(inc);
      continue;
    }
    const a = prev.updatedAt ?? "";
    const b = inc.updatedAt ?? "";
    if (b > a) {
      // strictly newer → take incoming; equal or older → keep existing
      map.set(inc.id, inc);
      toPut.push(inc);
    }
  }
  return { merged: [...map.values()], toPut };
}

/**
 * Union by id (for append-only records with no `updatedAt`, e.g. test results):
 * add every incoming id not already present; never overwrite an existing one.
 */
export function mergeUnion<T extends { id: string }>(
  existing: T[],
  incoming: T[],
): { merged: T[]; toPut: T[] } {
  const ids = new Set(existing.map((e) => e.id));
  const toPut = incoming.filter((r) => !ids.has(r.id));
  return { merged: [...existing, ...toPut], toPut };
}
