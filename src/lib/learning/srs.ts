/**
 * Shared Learning Engine — additive spaced-repetition scheduler (Phase 1).
 *
 * This is a NEW, independent scheduler operating on the engine's own
 * `LearnReviewItem` records. It deliberately does NOT reuse or alter the
 * German Leitner SRS (`germanVocabProgress`) or the dental `dentalCardReviews`
 * SM-2 scheduler — both keep running untouched. Pure functions only.
 */
export type Grade = "again" | "hard" | "good" | "easy";

export interface SrsState {
  box: number;
  interval: number; // days
  ease: number; // clamped [1.3, 3.0]
  reps: number;
  lapses: number;
}

export const INITIAL_SRS: SrsState = {
  box: 1,
  interval: 0,
  ease: 2.5,
  reps: 0,
  lapses: 0,
};

const MIN_EASE = 1.3;
const MAX_EASE = 3.0;

function clampEase(e: number): number {
  return Math.min(MAX_EASE, Math.max(MIN_EASE, Math.round(e * 100) / 100));
}

/** Add whole days to a YYYY-MM-DD date, returning YYYY-MM-DD (UTC-safe). */
export function addDays(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T00:00:00.000Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/**
 * Compute the next SRS state and due date from a grade. Mirrors a lightweight
 * SM-2: `again` lapses and is due the same day; `hard/good/easy` grow the
 * interval by the ease factor, with ease nudged down/up.
 */
export function schedule(state: SrsState, grade: Grade, today: string): SrsState & { due: string } {
  let { box, interval, ease, reps, lapses } = state;

  if (grade === "again") {
    reps = 0;
    lapses += 1;
    box = 1;
    ease = clampEase(ease - 0.2);
    interval = 0;
    return { box, interval, ease, reps, lapses, due: today };
  }

  reps += 1;
  if (grade === "hard") ease = clampEase(ease - 0.15);
  if (grade === "easy") ease = clampEase(ease + 0.15);

  if (reps === 1) {
    interval = grade === "easy" ? 2 : 1;
  } else if (reps === 2) {
    interval = grade === "hard" ? 3 : 6;
  } else {
    const factor = grade === "hard" ? Math.max(1.2, ease - 0.15) : ease;
    interval = Math.max(interval + 1, Math.round(interval * factor));
  }
  box = Math.min(5, box + 1);

  return { box, interval, ease, reps, lapses, due: addDays(today, interval) };
}
