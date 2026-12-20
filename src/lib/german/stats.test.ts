import { describe, it, expect } from "vitest";
import { deriveGermanStats } from "./stats";
import { TOTAL_LESSONS, TOTAL_VOCAB } from "./content";
import type { GermanLessonProgress, GermanVocabProgress } from "@/lib/db/types";

function lesson(id: string, completed: 0 | 1, completedAt?: string): GermanLessonProgress {
  return { id, completed, completedAt, updatedAt: completedAt ?? "2026-12-18T00:00:00.000Z" };
}
function vocab(id: string, box: number, lastReviewed?: string): GermanVocabProgress {
  return { id, box, due: "2026-12-20", reps: 1, lapses: 0, lastReviewed, updatedAt: "x" };
}

describe("deriveGermanStats", () => {
  it("returns an empty baseline", () => {
    const s = deriveGermanStats([], [], new Date("2026-12-18T12:00:00"));
    expect(s).toEqual({
      lessonsCompleted: 0,
      totalLessons: TOTAL_LESSONS,
      vocabLearned: 0,
      totalVocab: TOTAL_VOCAB,
      vocabStarted: 0,
      streak: 0,
      overallProgress: 0,
    });
  });

  it("counts completed lessons and learned vocab (box >= 4)", () => {
    const s = deriveGermanStats(
      [lesson("a", 1, "2026-12-18T09:00:00"), lesson("b", 0)],
      [vocab("v1", 4, "2026-12-18T09:00:00"), vocab("v2", 2, "2026-12-18T09:00:00")],
      new Date("2026-12-18T12:00:00"),
    );
    expect(s.lessonsCompleted).toBe(1);
    expect(s.vocabLearned).toBe(1);
    expect(s.vocabStarted).toBe(2);
    expect(s.overallProgress).toBe(Math.round((1 / TOTAL_LESSONS) * 100));
  });

  it("computes an activity streak from lesson + vocab days", () => {
    const s = deriveGermanStats(
      [lesson("a", 1, "2026-12-18T09:00:00")],
      [vocab("v1", 3, "2026-12-17T09:00:00")],
      new Date("2026-12-18T12:00:00"),
    );
    expect(s.streak).toBe(2); // 17th + 18th
  });
});
