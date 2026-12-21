/**
 * Shared Learning Engine — analytics (Phase 1), pure computation.
 *
 * Computes per-domain metrics from the engine's OWN attempt/daily records.
 * It never reads from or writes to academy stores. Snapshotting the result
 * into `learnStats` is the service layer's job.
 */
import type { LearnAttempt, LearnDailyRecord } from "@/lib/db/types";

export interface LearnMetrics {
  attempts: number;
  correct: number;
  accuracy: number; // 0..1, 0 when no attempts
  dailyCompleted: number;
  dailyBestScore: number;
}

export function computeMetrics(
  attempts: readonly LearnAttempt[],
  daily: readonly LearnDailyRecord[],
): LearnMetrics {
  const total = attempts.length;
  const correct = attempts.reduce((n, a) => n + (a.correct ? 1 : 0), 0);
  const bestScore = daily.reduce((m, d) => Math.max(m, d.total > 0 ? d.score / d.total : 0), 0);
  return {
    attempts: total,
    correct,
    accuracy: total > 0 ? correct / total : 0,
    dailyCompleted: daily.filter((d) => d.completedAt).length,
    dailyBestScore: Math.round(bestScore * 100) / 100,
  };
}

/** ISO week key, e.g. "2026-W51" (UTC). Used for stat snapshots and battles. */
export function isoWeekKey(isoDate: string): string {
  const d = new Date(`${isoDate}T00:00:00.000Z`);
  const day = (d.getUTCDay() + 6) % 7; // Mon=0
  d.setUTCDate(d.getUTCDate() - day + 3); // nearest Thursday
  const firstThursday = new Date(Date.UTC(d.getUTCFullYear(), 0, 4));
  const week =
    1 +
    Math.round(
      ((d.getTime() - firstThursday.getTime()) / 86400000 - 3 + ((firstThursday.getUTCDay() + 6) % 7)) / 7,
    );
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}
