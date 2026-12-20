/** Deutsch Academy statistics — pure derivation from stored progress. */

import { toDateKey, computeStreak } from "@/lib/dates";
import type { GermanLessonProgress, GermanVocabProgress } from "@/lib/db/types";
import { TOTAL_LESSONS, TOTAL_VOCAB } from "./content";
import { LEARNED_BOX } from "./srs";

export interface GermanStats {
  lessonsCompleted: number;
  totalLessons: number;
  vocabLearned: number;
  totalVocab: number;
  vocabStarted: number;
  streak: number;
  /** Overall module progress, 0–100, based on completed lessons. */
  overallProgress: number;
}

export function deriveGermanStats(
  lessons: GermanLessonProgress[],
  vocab: GermanVocabProgress[],
  today: Date,
): GermanStats {
  const completed = lessons.filter((l) => l.completed === 1);
  const lessonsCompleted = completed.length;
  const vocabLearned = vocab.filter((v) => v.box >= LEARNED_BOX).length;

  const dayKeys = new Set<string>();
  for (const l of completed) {
    if (l.completedAt) dayKeys.add(toDateKey(new Date(l.completedAt)));
  }
  for (const v of vocab) {
    if (v.lastReviewed) dayKeys.add(toDateKey(new Date(v.lastReviewed)));
  }

  return {
    lessonsCompleted,
    totalLessons: TOTAL_LESSONS,
    vocabLearned,
    totalVocab: TOTAL_VOCAB,
    vocabStarted: vocab.length,
    streak: computeStreak(dayKeys, today),
    overallProgress:
      TOTAL_LESSONS > 0 ? Math.round((lessonsCompleted / TOTAL_LESSONS) * 100) : 0,
  };
}
