import { db } from "@/lib/db/database";
import { enqueueMutation } from "@/lib/db/outbox";
import { recordEvent } from "@/lib/db/events";
import { nowIso } from "@/lib/db/ids";
import { toDateKey, addDaysKey } from "@/lib/dates";
import type { GermanLessonProgress, GermanVocabProgress } from "@/lib/db/types";
import { getLesson } from "@/lib/german/content";
import { review as srsReview, intervalForBox } from "@/lib/german/srs";

/* ------------------------------ Lessons ------------------------------- */

/**
 * Mark a lesson complete (idempotent) and emit a domain event for History.
 *
 * `titleOverride` lets curriculum lessons (whose ids are not in the legacy
 * content.ts catalogue) record a meaningful History title; when omitted the
 * supplementary catalogue is consulted, falling back to the id.
 */
export async function completeLesson(
  lessonId: string,
  titleOverride?: string,
): Promise<void> {
  const now = nowIso();
  const record: GermanLessonProgress = {
    id: lessonId,
    completed: 1,
    completedAt: now,
    updatedAt: now,
  };
  await db.germanLessonProgress.put(record);
  await enqueueMutation("germanLesson", lessonId, "update", record);

  const lesson = getLesson(lessonId);
  const title =
    titleOverride ?? (lesson ? `${lesson.level} · ${lesson.title.de}` : lessonId);
  await recordEvent("german", "german.lessonCompleted", lessonId, title);
}

/** Undo a lesson completion (does not remove the History event). */
export async function uncompleteLesson(lessonId: string): Promise<void> {
  const now = nowIso();
  const record: GermanLessonProgress = {
    id: lessonId,
    completed: 0,
    completedAt: undefined,
    updatedAt: now,
  };
  await db.germanLessonProgress.put(record);
  await enqueueMutation("germanLesson", lessonId, "update", record);
}

export function listLessonProgress(): Promise<GermanLessonProgress[]> {
  return db.germanLessonProgress.toArray();
}

/* ----------------------------- Vocabulary ----------------------------- */

/**
 * Record a vocab review and advance its spaced-repetition schedule.
 * Kept module-local (no domain event) to avoid flooding the global log.
 */
export async function reviewVocab(
  vocabId: string,
  correct: boolean,
): Promise<GermanVocabProgress> {
  const now = nowIso();
  const existing = await db.germanVocabProgress.get(vocabId);
  const prevBox = existing?.box ?? 1;
  const { box, intervalDays } = srsReview(prevBox, correct);

  const record: GermanVocabProgress = {
    id: vocabId,
    box,
    due: addDaysKey(toDateKey(new Date(now)), intervalDays),
    reps: (existing?.reps ?? 0) + 1,
    lapses: (existing?.lapses ?? 0) + (correct ? 0 : 1),
    lastReviewed: now,
    updatedAt: now,
  };
  await db.germanVocabProgress.put(record);
  await enqueueMutation("germanVocab", vocabId, "update", record);
  return record;
}

export function listVocabProgress(): Promise<GermanVocabProgress[]> {
  return db.germanVocabProgress.toArray();
}

/** Vocab ids due for review on or before `todayKey`. */
export async function listDueVocabIds(todayKey: string): Promise<string[]> {
  const all = await db.germanVocabProgress.toArray();
  return all.filter((v) => v.due <= todayKey).map((v) => v.id);
}

/** First-review interval (box 1), exposed for scheduling previews/tests. */
export function firstInterval(): number {
  return intervalForBox(1);
}
