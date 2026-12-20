import { db } from "@/lib/db/database";
import { enqueueMutation } from "@/lib/db/outbox";
import { recordEvent } from "@/lib/db/events";
import { newId, nowIso } from "@/lib/db/ids";
import type {
  GermanTestResult,
  GermanTestKind,
  GermanMistake,
  GermanNote,
} from "@/lib/db/types";
import { mistakeId } from "@/lib/german/learning";

/* --------------------------- Test results ----------------------------- */

/** Persist a score. Graded tests/exams also post to the History timeline. */
export async function saveTestResult(
  lessonId: string,
  kind: GermanTestKind,
  score: number,
  total: number,
  opts?: { durationSec?: number; lessonTitle?: string },
): Promise<GermanTestResult> {
  const record: GermanTestResult = {
    id: newId(),
    lessonId,
    kind,
    score,
    total,
    durationSec: opts?.durationSec,
    createdAt: nowIso(),
  };
  await db.germanTestResults.put(record);
  await enqueueMutation("germanTest", record.id, "create", record);

  if (kind === "test" || kind === "exam") {
    const title = opts?.lessonTitle ?? lessonId;
    await recordEvent("german", "german.testCompleted", lessonId, `${title} · ${score}/${total}`);
  }
  return record;
}

export function listTestResults(): Promise<GermanTestResult[]> {
  return db.germanTestResults.toArray();
}

export function listTestResultsFor(lessonId: string): Promise<GermanTestResult[]> {
  return db.germanTestResults.where("lessonId").equals(lessonId).toArray();
}

/* ------------------------------ Mistakes ------------------------------ */

/** Log (or re-open) a wrong answer so it surfaces in mistake review. */
export async function recordMistake(input: {
  lessonId: string;
  itemId: string;
  promptDe: string;
  givenAnswer: string;
  correctAnswer: string;
}): Promise<GermanMistake> {
  const id = mistakeId(input.lessonId, input.itemId);
  const now = nowIso();
  const existing = await db.germanMistakes.get(id);
  const record: GermanMistake = {
    id,
    lessonId: input.lessonId,
    itemId: input.itemId,
    promptDe: input.promptDe,
    givenAnswer: input.givenAnswer,
    correctAnswer: input.correctAnswer,
    resolved: 0,
    clearedCount: existing?.clearedCount ?? 0,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
  await db.germanMistakes.put(record);
  await enqueueMutation("germanMistake", id, existing ? "update" : "create", record);
  return record;
}

/** Mark a mistake answered correctly in review; one correct clears it. */
export async function clearMistake(id: string): Promise<void> {
  const existing = await db.germanMistakes.get(id);
  if (!existing) return;
  const record: GermanMistake = {
    ...existing,
    clearedCount: existing.clearedCount + 1,
    resolved: 1,
    updatedAt: nowIso(),
  };
  await db.germanMistakes.put(record);
  await enqueueMutation("germanMistake", id, "update", record);
}

export function listOpenMistakes(): Promise<GermanMistake[]> {
  return db.germanMistakes.where("resolved").equals(0).toArray();
}

export function listAllMistakes(): Promise<GermanMistake[]> {
  return db.germanMistakes.toArray();
}

/** Remove already-resolved mistakes (housekeeping). */
export async function clearResolvedMistakes(): Promise<void> {
  const resolved = await db.germanMistakes.where("resolved").equals(1).toArray();
  for (const m of resolved) {
    await db.germanMistakes.delete(m.id);
    await enqueueMutation("germanMistake", m.id, "delete", { id: m.id });
  }
}

/* ------------------------------- Notes -------------------------------- */

export async function saveNote(scope: string, text: string, id?: string): Promise<GermanNote> {
  const now = nowIso();
  const existing = id ? await db.germanNotes.get(id) : undefined;
  const record: GermanNote = {
    id: id ?? newId(),
    scope,
    text,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
  await db.germanNotes.put(record);
  await enqueueMutation("germanNote", record.id, existing ? "update" : "create", record);
  return record;
}

export async function deleteNote(id: string): Promise<void> {
  await db.germanNotes.delete(id);
  await enqueueMutation("germanNote", id, "delete", { id });
}

export function listNotes(scope: string): Promise<GermanNote[]> {
  return db.germanNotes.where("scope").equals(scope).toArray();
}
