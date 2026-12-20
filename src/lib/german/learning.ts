/**
 * D3 learning engine — pure, track-agnostic logic shared by every track
 * (Momente, Goethe B2, Zahnmedizin) and every content source (the legacy
 * supplementary lessons, authored curriculum lessons, and imported packs).
 * No IndexedDB here: the repository persists, this computes.
 */

import type { Article, Localized3 } from "./content";
import { getLesson } from "./content";
import type { Book, CurriculumLesson } from "./curriculum";
import type { GermanTestResult, GermanTestKind } from "@/lib/db/types";

/* ----------------------- Unified flashcard pool ----------------------- */

/** One reviewable vocabulary card, from any track / any source. */
export interface ReviewCard {
  /** Stable SRS key. Legacy cards keep their original vocab id (so existing
   *  spaced-repetition progress is preserved); authored cards are namespaced. */
  id: string;
  de: string;
  tr: Localized3;
  example?: string;
  article?: Article;
  lessonId: string;
  bookId: string;
}

/** True when a lesson is actually playable (has content), not just a shell. */
export function lessonHasContent(lesson: CurriculumLesson): boolean {
  if (lesson.supplementaryLessonId && getLesson(lesson.supplementaryLessonId)) return true;
  return !!lesson.content;
}

/** Collect every vocabulary card across the whole catalog, de-duplicated. */
export function collectCards(catalog: Book[]): ReviewCard[] {
  const cards: ReviewCard[] = [];
  const seen = new Set<string>();
  for (const book of catalog) {
    for (const unit of book.units) {
      for (const lesson of unit.lessons) {
        if (lesson.supplementaryLessonId) {
          const legacy = getLesson(lesson.supplementaryLessonId);
          if (!legacy) continue;
          for (const v of legacy.vocab) {
            if (seen.has(v.id)) continue;
            seen.add(v.id);
            cards.push({
              id: v.id,
              de: v.de,
              tr: { ar: v.ar, fr: v.fr, en: v.en },
              example: v.example,
              article: v.article,
              lessonId: lesson.id,
              bookId: book.id,
            });
          }
          continue;
        }
        const content = lesson.content;
        if (!content) continue;
        for (const v of content.wortschatz) {
          const id = `${lesson.id}::${v.de}`;
          if (seen.has(id)) continue;
          seen.add(id);
          cards.push({
            id,
            de: v.de,
            tr: v.tr,
            example: v.example.de,
            article: v.article,
            lessonId: lesson.id,
            bookId: book.id,
          });
        }
      }
    }
  }
  return cards;
}

/** Cards belonging to one book/track. */
export function cardsForBook(catalog: Book[], bookId: string): ReviewCard[] {
  return collectCards(catalog).filter((c) => c.bookId === bookId);
}

/* --------------------------- Result + mastery ------------------------- */

const SCORING_KINDS: GermanTestKind[] = ["quiz", "test", "exam"];
export const MASTERY_THRESHOLD = 90;

export type MasteryLevel = "none" | "started" | "practiced" | "mastered";

export interface LessonMastery {
  lessonId: string;
  completed: boolean;
  /** Best percentage over graded attempts (quiz/test/exam), 0..100. */
  bestPct: number;
  attempts: number;
  level: MasteryLevel;
}

export function percent(score: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((score / total) * 100);
}

export function deriveLessonMastery(
  lessonId: string,
  completed: boolean,
  results: GermanTestResult[],
): LessonMastery {
  const mine = results.filter((r) => r.lessonId === lessonId);
  const graded = mine.filter((r) => SCORING_KINDS.includes(r.kind));
  const bestPct = graded.reduce((max, r) => Math.max(max, percent(r.score, r.total)), 0);

  let level: MasteryLevel;
  if (bestPct >= MASTERY_THRESHOLD) level = "mastered";
  else if (mine.length > 0) level = "practiced";
  else if (completed) level = "started";
  else level = "none";

  return { lessonId, completed, bestPct, attempts: mine.length, level };
}

export interface TrackStats {
  bookId: string;
  /** Lessons that actually have content (playable). */
  playable: number;
  completed: number;
  mastered: number;
  /** Mastered ÷ playable, 0..100. */
  masteredPct: number;
}

export function trackStats(
  book: Book,
  completedIds: Set<string>,
  results: GermanTestResult[],
): TrackStats {
  let playable = 0;
  let completed = 0;
  let mastered = 0;
  for (const unit of book.units) {
    for (const lesson of unit.lessons) {
      if (!lessonHasContent(lesson)) continue;
      playable += 1;
      const isDone = completedIds.has(lesson.id);
      if (isDone) completed += 1;
      const m = deriveLessonMastery(lesson.id, isDone, results);
      if (m.level === "mastered") mastered += 1;
    }
  }
  return { bookId: book.id, playable, completed, mastered, masteredPct: percent(mastered, playable) };
}

/* ------------------------------ Mistakes ------------------------------ */

/** Stable id for a mistake so re-missing the same item updates one record. */
export function mistakeId(lessonId: string, itemId: string): string {
  return `${lessonId}:${itemId}`;
}
