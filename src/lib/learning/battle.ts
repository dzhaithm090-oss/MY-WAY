/**
 * Shared Learning Engine — Study Battle (Phase 1), pure logic.
 *
 * Compares the learner to THEIR OWN past (e.g. this week vs last week). There
 * is no competition with other users — the app is a single personal account.
 */
import type { LearnMetrics } from "./analytics";

export interface MetricDelta {
  key: keyof LearnMetrics;
  current: number;
  previous: number;
  delta: number;
  improved: boolean;
}

export interface BattleResult {
  deltas: MetricDelta[];
  improvedCount: number;
  summary: "up" | "down" | "flat";
}

/** Compare current vs previous metrics field-by-field. */
export function comparePeriods(current: LearnMetrics, previous: LearnMetrics): BattleResult {
  const keys: (keyof LearnMetrics)[] = [
    "attempts",
    "correct",
    "accuracy",
    "dailyCompleted",
    "dailyBestScore",
  ];
  const deltas: MetricDelta[] = keys.map((key) => {
    const cur = current[key];
    const prev = previous[key];
    const delta = Math.round((cur - prev) * 100) / 100;
    return { key, current: cur, previous: prev, delta, improved: delta > 0 };
  });
  const improvedCount = deltas.filter((d) => d.improved).length;
  const declinedCount = deltas.filter((d) => d.delta < 0).length;
  const summary: BattleResult["summary"] =
    improvedCount > declinedCount ? "up" : improvedCount < declinedCount ? "down" : "flat";
  return { deltas, improvedCount, summary };
}
