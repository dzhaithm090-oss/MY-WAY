/**
 * Shared Learning Engine — learning history (Phase 1), pure aggregation.
 *
 * Builds a timeline from the engine's OWN records only (isolated from the
 * existing `events` store). Domain stays separate.
 */
import type { LearnAttempt, LearnDailyRecord } from "@/lib/db/types";

export interface HistoryEntry {
  at: string; // ISO timestamp
  type: "attempt" | "daily";
  activity: string;
  correct?: boolean;
  score?: number;
  total?: number;
}

export function buildHistory(
  attempts: readonly LearnAttempt[],
  daily: readonly LearnDailyRecord[],
): HistoryEntry[] {
  const fromAttempts: HistoryEntry[] = attempts.map((a) => ({
    at: a.createdAt,
    type: "attempt",
    activity: a.activity,
    correct: a.correct === 1,
  }));
  const fromDaily: HistoryEntry[] = daily
    .filter((d) => d.completedAt)
    .map((d) => ({
      at: d.completedAt as string,
      type: "daily",
      activity: "dailyChallenge",
      score: d.score,
      total: d.total,
    }));
  return [...fromAttempts, ...fromDaily].sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0));
}
