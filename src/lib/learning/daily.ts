/**
 * Shared Learning Engine — Daily Challenge core (Phase 1), pure logic.
 *
 * Deterministically selects the day's cards from a domain's pool, seeded by
 * `domain:date` so the set is stable within a day and differs day to day (no
 * random repeats). Saving the result is the service layer's job.
 */
import type { RecallCard, LearnDomain } from "./types";
import { seededPick } from "./rng";

export const DAILY_SIZE = 5;

/** The stable set of cards for a given domain and date (YYYY-MM-DD). */
export function dailyCards(
  cards: readonly RecallCard[],
  domain: LearnDomain,
  date: string,
  size = DAILY_SIZE,
): RecallCard[] {
  return seededPick(cards, size, `${domain}:${date}`);
}
