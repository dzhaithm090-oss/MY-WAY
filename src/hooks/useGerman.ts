"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/database";
import type {
  GermanLessonProgress,
  GermanVocabProgress,
  GermanTestResult,
  GermanMistake,
  GermanNote,
  GermanLessonMaterial,
} from "@/lib/db/types";
import { localProfileId } from "@/lib/db/profile";
import { buildCatalog, type ImportedLessonRecord } from "@/lib/german/importSchema";
import type { Book } from "@/lib/german/curriculum";
import { collectCards, type ReviewCard } from "@/lib/german/learning";

/** All lesson-completion records, reactive. */
export function useLessonProgress(): GermanLessonProgress[] | undefined {
  return useLiveQuery<GermanLessonProgress[]>(
    () => db.germanLessonProgress.toArray(),
    [],
  );
}

/** Completion record for a single lesson, reactive. */
export function useLessonCompleted(lessonId: string): boolean {
  const rec = useLiveQuery(
    () => db.germanLessonProgress.get(lessonId),
    [lessonId],
  );
  return rec?.completed === 1;
}

/** All vocabulary SRS records, reactive. */
export function useVocabProgress(): GermanVocabProgress[] | undefined {
  return useLiveQuery<GermanVocabProgress[]>(
    () => db.germanVocabProgress.toArray(),
    [],
  );
}

/** Imported (authorized) lesson records, reactive. */
export function useImportedLessons(): ImportedLessonRecord[] | undefined {
  return useLiveQuery<ImportedLessonRecord[]>(
    () => db.germanImportedLessons.toArray(),
    [],
  );
}

/** The full curriculum catalog (base skeleton + imported content), reactive. */
export function useCatalog(): Book[] {
  const imported = useImportedLessons();
  return buildCatalog(imported ?? []);
}

/* --------------------------- D3 learning ------------------------------ */

/** Every vocabulary flashcard across all tracks, reactive to imports. */
export function useReviewCards(): ReviewCard[] {
  return collectCards(useCatalog());
}

/** All persisted test/quiz/exam results, reactive. */
export function useTestResults(): GermanTestResult[] | undefined {
  return useLiveQuery<GermanTestResult[]>(() => db.germanTestResults.toArray(), []);
}

/** Open (unresolved) mistakes, reactive. */
export function useOpenMistakes(): GermanMistake[] | undefined {
  return useLiveQuery<GermanMistake[]>(
    () => db.germanMistakes.where("resolved").equals(0).toArray(),
    [],
  );
}

/** Sticky notes for one scope (lesson or track id), reactive. */
export function useNotes(scope: string): GermanNote[] | undefined {
  return useLiveQuery<GermanNote[]>(
    () => db.germanNotes.where("scope").equals(scope).toArray(),
    [scope],
  );
}

/**
 * Personal learning images for one lesson (current local profile), reactive
 * and newest-first. Scoped by the compound [lessonId+profileId] index so each
 * lesson's gallery stays isolated.
 */
export function useLessonMaterials(lessonId: string): GermanLessonMaterial[] | undefined {
  return useLiveQuery<GermanLessonMaterial[]>(async () => {
    const rows = await db.germanLessonMaterials
      .where("[lessonId+profileId]")
      .equals([lessonId, localProfileId()])
      .toArray();
    return rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [lessonId]);
}
