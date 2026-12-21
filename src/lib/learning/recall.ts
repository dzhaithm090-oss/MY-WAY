/**
 * Shared Learning Engine — Active Recall core (Phase 1), pure logic.
 *
 * Builds a self-test session (mixing current + earlier cards) and grades an
 * answer. No I/O here: recording attempts/mistakes/reviews is the service
 * layer's job, which writes only to the isolated `learn*` tables.
 */
import type { RecallCard } from "./types";
import { seededShuffle, hashSeed } from "./rng";

export interface RecallSessionOptions {
  size: number;
  /** Card ids to prioritise (e.g. weak points / due reviews). */
  priorityIds?: readonly string[];
  /** Deterministic seed (e.g. a timestamp or date). */
  seed?: string;
}

/**
 * Pick a session: all priority cards first (in deterministic order), then fill
 * the rest from the remaining pool, capped at `size`. Domain is assumed
 * already filtered by the caller (cards all share one domain).
 */
export function buildRecallSession(
  cards: readonly RecallCard[],
  opts: RecallSessionOptions,
): RecallCard[] {
  const seed = hashSeed(opts.seed ?? "recall");
  const priority = new Set(opts.priorityIds ?? []);
  const byId = new Map(cards.map((c) => [c.id, c]));

  const priorityCards = (opts.priorityIds ?? [])
    .map((id) => byId.get(id))
    .filter((c): c is RecallCard => Boolean(c));

  const rest = seededShuffle(
    cards.filter((c) => !priority.has(c.id)),
    seed,
  );

  return [...priorityCards, ...rest].slice(0, Math.max(0, opts.size));
}

/** Normalise free-text for lenient vocab comparison. */
export function normalizeAnswer(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[.!?;:,"'()]/g, "")
    .replace(/\s+/g, " ");
}

/**
 * Grade an answer. For MCQ cards, `given` is matched against the choice texts
 * (the chosen option must be the correct one). For vocab/open cards, `given`
 * is compared leniently to the canonical answer.
 */
export function gradeAnswer(card: RecallCard, given: string): boolean {
  if (card.choices && card.choices.length > 0) {
    const chosen = card.choices.find((c) => normalizeAnswer(c.text) === normalizeAnswer(given));
    return Boolean(chosen?.correct);
  }
  return normalizeAnswer(given) === normalizeAnswer(card.answer);
}
