/**
 * Spaced repetition (Leitner) for the vocabulary review system — pure logic.
 * Five boxes with growing intervals (1 / 3 / 7 / 14 / 30 days). A correct
 * answer promotes a card one box; a wrong answer sends it back to box 1.
 */

export const SRS_INTERVALS = [1, 3, 7, 14, 30] as const;
export const MAX_BOX = SRS_INTERVALS.length; // 5
/** A card is considered "learned" once it reaches this box. */
export const LEARNED_BOX = 4;

export function intervalForBox(box: number): number {
  const i = Math.min(MAX_BOX, Math.max(1, Math.round(box) || 1));
  return SRS_INTERVALS[i - 1];
}

export interface ReviewResult {
  box: number;
  intervalDays: number;
}

/** Compute the next box + interval after reviewing a card. */
export function review(box: number, correct: boolean): ReviewResult {
  const current = Math.min(MAX_BOX, Math.max(1, Math.round(box) || 1));
  const nextBox = correct ? Math.min(MAX_BOX, current + 1) : 1;
  return { box: nextBox, intervalDays: intervalForBox(nextBox) };
}
