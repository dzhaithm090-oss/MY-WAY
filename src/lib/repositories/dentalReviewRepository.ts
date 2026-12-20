/**
 * Spaced-repetition engine for dental flashcards (an SM-2-lite scheduler).
 * Review state lives in its own `dentalCardReviews` store (one record per
 * flashcard item) and syncs via the `dentalCardReview` outbox entity. The card
 * CONTENT stays in the shared `dentalItems` store (section "flashcards"); this
 * module only schedules when each card is next due.
 */
import { db } from "@/lib/db/database";
import { enqueueMutation } from "@/lib/db/outbox";
import { newId, nowIso } from "@/lib/db/ids";
import { localProfileId } from "@/lib/db/profile";
import { addDaysKey } from "@/lib/dates";
import type { DentalCardReview } from "@/lib/db/types";

export type CardRating = "again" | "hard" | "good" | "easy";

const MIN_EASE = 1.3;
const MAX_EASE = 3.0;
const clampEase = (e: number) => Math.min(MAX_EASE, Math.max(MIN_EASE, e));

/** Pure scheduler: given the current state and a rating, compute the next one. */
export function schedule(
  prev: Pick<DentalCardReview, "interval" | "ease" | "reps" | "lapses">,
  rating: CardRating,
  todayKey: string,
): Pick<DentalCardReview, "interval" | "ease" | "reps" | "lapses" | "due"> {
  let { interval, ease, reps, lapses } = prev;

  switch (rating) {
    case "again":
      reps = 0;
      lapses += 1;
      ease = clampEase(ease - 0.2);
      interval = 0; // due again today
      break;
    case "hard":
      ease = clampEase(ease - 0.15);
      interval = reps === 0 ? 1 : Math.max(1, Math.round(interval * 1.2));
      reps += 1;
      break;
    case "good":
      interval = reps === 0 ? 1 : Math.max(1, Math.round(interval * ease));
      reps += 1;
      break;
    case "easy":
      ease = clampEase(ease + 0.15);
      interval = reps === 0 ? 3 : Math.max(2, Math.round(interval * ease * 1.3));
      reps += 1;
      break;
  }

  return { interval, ease, reps, lapses, due: addDaysKey(todayKey, interval) };
}

const DEFAULTS = { interval: 0, ease: 2.5, reps: 0, lapses: 0 };

/** Record a rating for a card, creating or updating its review state. */
export async function rateCard(
  itemId: string,
  rating: CardRating,
  todayKey: string,
  profileId = localProfileId(),
): Promise<DentalCardReview> {
  const existing = (await db.dentalCardReviews.where("[profileId+itemId]").equals([profileId, itemId]).first()) ?? null;
  const now = nowIso();
  const base = existing ?? { ...DEFAULTS };
  const next = schedule(base, rating, todayKey);

  const record: DentalCardReview = {
    id: existing?.id ?? newId(),
    profileId,
    itemId,
    ...next,
    lastRated: todayKey,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
  await db.dentalCardReviews.put(record);
  await enqueueMutation("dentalCardReview", record.id, existing ? "update" : "create", record);
  return record;
}

export async function listReviews(profileId = localProfileId()): Promise<DentalCardReview[]> {
  return db.dentalCardReviews.where("profileId").equals(profileId).toArray();
}

/** Map of itemId → review for quick lookup by the UI. */
export async function reviewMap(profileId = localProfileId()): Promise<Map<string, DentalCardReview>> {
  const rows = await listReviews(profileId);
  return new Map(rows.map((r) => [r.itemId, r]));
}

export interface RevisionStats {
  total: number;
  due: number;
  newCards: number;
  reviewedToday: number;
  weak: number; // cards lapsed ≥ 2 times
}

/**
 * Compute revision stats for a set of flashcard item ids against today.
 * A card is "due" when it has no review yet (new) or its `due` ≤ today.
 */
export function revisionStats(itemIds: string[], reviews: Map<string, DentalCardReview>, todayKey: string): RevisionStats {
  let due = 0;
  let newCards = 0;
  let reviewedToday = 0;
  let weak = 0;
  for (const id of itemIds) {
    const r = reviews.get(id);
    if (!r) {
      newCards += 1;
      due += 1;
      continue;
    }
    if (r.due <= todayKey) due += 1;
    if (r.lastRated === todayKey) reviewedToday += 1;
    if (r.lapses >= 2) weak += 1;
  }
  return { total: itemIds.length, due, newCards, reviewedToday, weak };
}

/** The ids of cards to study now (new first, then those overdue the longest). */
export function dueCardIds(itemIds: string[], reviews: Map<string, DentalCardReview>, todayKey: string): string[] {
  const dueList = itemIds.filter((id) => {
    const r = reviews.get(id);
    return !r || r.due <= todayKey;
  });
  return dueList.sort((a, b) => {
    const ra = reviews.get(a);
    const rb = reviews.get(b);
    if (!ra && rb) return -1; // new cards first
    if (ra && !rb) return 1;
    if (!ra && !rb) return 0;
    return (ra!.due ?? "").localeCompare(rb!.due ?? "");
  });
}
