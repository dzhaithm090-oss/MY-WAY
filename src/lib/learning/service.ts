/**
 * Shared Learning Engine — orchestration service (Phase 1).
 *
 * Ties the pure logic to storage. It READS academy content only through the
 * read-only domain sources, and WRITES only to the isolated `learn*` tables
 * via `learningRepository` (never the academy stores, never the outbox). Every
 * call is scoped to a single `domain`, so German and Dental never mix.
 */
import * as repo from "@/lib/repositories/learningRepository";
import { getCards } from "./sources";
import { buildRecallSession, gradeAnswer, type RecallSessionOptions } from "./recall";
import { schedule, INITIAL_SRS, type Grade } from "./srs";
import { dailyCards, DAILY_SIZE } from "./daily";
import { computeMetrics, isoWeekKey, type LearnMetrics } from "./analytics";
import { comparePeriods, type BattleResult } from "./battle";
import { buildHistory, type HistoryEntry } from "./history";
import { buildKnowledgeMap, type KnowledgeMap } from "./knowledgeMap";
import type { RecallCard, LearnDomain, ExpLocale } from "./types";
import type { LearnAttempt } from "@/lib/db/types";

const todayStr = () => new Date().toISOString().slice(0, 10);

/* --------------------------------- Recall ---------------------------------- */

/** Build a self-test session, prioritising the learner's weak points. */
export async function recallSession(
  domain: LearnDomain,
  locale: ExpLocale,
  opts: Omit<RecallSessionOptions, "priorityIds"> & { group?: string; kind?: RecallCard["kind"] },
): Promise<RecallCard[]> {
  const all = getCards(domain, locale);
  const cards = all.filter(
    (c) => (!opts.group || c.group === opts.group) && (!opts.kind || c.kind === opts.kind),
  );
  const mistakes = await repo.listMistakes(domain);
  const priorityIds = mistakes
    .filter((m) => m.reviewState !== "mastered" && m.sourceId)
    .map((m) => m.sourceId as string);
  return buildRecallSession(cards, { ...opts, priorityIds });
}

/**
 * Grade one answer, record the attempt, log/clear the mistake and advance the
 * additive SRS schedule for that card. Writes only isolated tables.
 */
export async function recordRecall(
  domain: LearnDomain,
  locale: ExpLocale,
  cardId: string,
  given: string,
  today = todayStr(),
): Promise<{ correct: boolean; card: RecallCard }> {
  const card = getCards(domain, locale).find((c) => c.id === cardId);
  if (!card) throw new Error(`Unknown card for domain ${domain}: ${cardId}`);

  const correct = gradeAnswer(card, given);
  await repo.addAttempt({
    domain,
    activity: "activeRecall",
    sourceId: card.id,
    correct: correct ? 1 : 0,
  });

  const mistakeId = `${domain}:${card.id}`;
  if (!correct) {
    const prev = await repo.getMistake(mistakeId);
    await repo.upsertMistake({
      id: mistakeId,
      domain,
      sourceId: card.id,
      question: card.prompt,
      given,
      correct: card.answer,
      explanation: card.explanation,
      reviewState: "open",
      timesWrong: (prev?.timesWrong ?? 0) + 1,
    });
  } else {
    const prev = await repo.getMistake(mistakeId);
    if (prev && prev.reviewState !== "mastered") {
      await repo.upsertMistake({ ...prev, reviewState: "learning" });
    }
  }

  await advanceReview(domain, card.id, correct ? "good" : "again", today);
  return { correct, card };
}

/**
 * Record a non-card activity result (e.g. treatment planner, image quiz) as a
 * real attempt in the isolated tables, so it flows into analytics and history.
 */
export async function recordActivity(
  domain: LearnDomain,
  activity: string,
  sourceId: string,
  correct: boolean,
): Promise<void> {
  await repo.addAttempt({ domain, activity, sourceId, correct: correct ? 1 : 0 });
}

/* ----------------------------- Spaced repetition --------------------------- */

/** Advance (or create) the additive SRS item for a card. */
export async function advanceReview(
  domain: LearnDomain,
  cardId: string,
  grade: Grade,
  today = todayStr(),
): Promise<void> {
  const id = `${domain}:${cardId}`;
  const prev = await repo.getReviewItem(id);
  const state = prev
    ? { box: prev.box, interval: prev.interval, ease: prev.ease, reps: prev.reps, lapses: prev.lapses }
    : INITIAL_SRS;
  const next = schedule(state, grade, today);
  await repo.upsertReviewItem({
    id,
    domain,
    sourceId: cardId,
    box: next.box,
    interval: next.interval,
    ease: next.ease,
    due: next.due,
    reps: next.reps,
    lapses: next.lapses,
    lastReviewed: new Date().toISOString(),
  });
}

/** The due review cards for a domain, joined to their content. */
export async function reviewQueue(
  domain: LearnDomain,
  locale: ExpLocale,
  today = todayStr(),
): Promise<RecallCard[]> {
  const due = await repo.dueReviewItems(domain, today);
  const byId = new Map(getCards(domain, locale).map((c) => [c.id, c]));
  return due
    .map((r) => byId.get(r.sourceId))
    .filter((c): c is RecallCard => Boolean(c));
}

export async function dueCount(domain: LearnDomain, today = todayStr()): Promise<number> {
  return (await repo.dueReviewItems(domain, today)).length;
}

/* ------------------------------ Daily Challenge ---------------------------- */

export function dailyPlan(
  domain: LearnDomain,
  locale: ExpLocale,
  date = todayStr(),
  size = DAILY_SIZE,
): RecallCard[] {
  return dailyCards(getCards(domain, locale), domain, date, size);
}

export async function submitDaily(
  domain: LearnDomain,
  date: string,
  score: number,
  total: number,
): Promise<void> {
  await repo.saveDaily({ domain, date, score, total, completedAt: new Date().toISOString() });
}

/* --------------------------------- Analytics ------------------------------- */

export async function metrics(domain: LearnDomain): Promise<LearnMetrics> {
  const [attempts, daily] = await Promise.all([repo.listAttempts(domain), repo.listDaily(domain)]);
  return computeMetrics(attempts, daily);
}

/** Compute metrics and persist a snapshot for the week of `date`. */
export async function snapshotStats(domain: LearnDomain, date = todayStr()): Promise<void> {
  const m = await metrics(domain);
  await repo.saveStat({
    domain,
    periodKey: isoWeekKey(date),
    metrics: {
      attempts: m.attempts,
      correct: m.correct,
      accuracy: m.accuracy,
      dailyCompleted: m.dailyCompleted,
      dailyBestScore: m.dailyBestScore,
    },
  });
}

/* -------------------------------- Study Battle ----------------------------- */

function inWeek(iso: string, weekKey: string): boolean {
  return isoWeekKey(iso.slice(0, 10)) === weekKey;
}

/** This-week vs last-week comparison, from the learner's own records. */
export async function studyBattle(domain: LearnDomain, date = todayStr()): Promise<BattleResult> {
  const [attempts, daily] = await Promise.all([repo.listAttempts(domain), repo.listDaily(domain)]);
  const curWeek = isoWeekKey(date);
  const prevDate = new Date(`${date}T00:00:00.000Z`);
  prevDate.setUTCDate(prevDate.getUTCDate() - 7);
  const prevWeek = isoWeekKey(prevDate.toISOString().slice(0, 10));

  const forWeek = (wk: string) => {
    const a = attempts.filter((x: LearnAttempt) => inWeek(x.createdAt, wk));
    const d = daily.filter((x) => inWeek(x.date, wk));
    return computeMetrics(a, d);
  };
  return comparePeriods(forWeek(curWeek), forWeek(prevWeek));
}

/* --------------------------------- History --------------------------------- */

export async function history(domain: LearnDomain): Promise<HistoryEntry[]> {
  const [attempts, daily] = await Promise.all([repo.listAttempts(domain), repo.listDaily(domain)]);
  return buildHistory(attempts, daily);
}

/* ------------------------------- Knowledge Map ----------------------------- */

export async function knowledgeMap(domain: LearnDomain, locale: ExpLocale): Promise<KnowledgeMap> {
  const attempts = await repo.listAttempts(domain);
  return buildKnowledgeMap(domain, getCards(domain, locale), attempts);
}

/* ---------------------------------- Hub ------------------------------------ */

export interface HubSummary {
  due: number;
  weak: number;
  attempts: number;
  accuracy: number;
  dailyDone: boolean;
  totalCards: number;
}

/** One bundled, read-mostly summary for the Learning Hub home, per domain. */
export async function hubSummary(
  domain: LearnDomain,
  locale: ExpLocale,
  date = todayStr(),
): Promise<HubSummary> {
  const [due, attempts, daily, mistakes] = await Promise.all([
    repo.dueReviewItems(domain, date),
    repo.listAttempts(domain),
    repo.listDaily(domain),
    repo.listMistakes(domain),
  ]);
  const m = computeMetrics(attempts, daily);
  return {
    due: due.length,
    weak: mistakes.filter((x) => x.reviewState !== "mastered").length,
    attempts: m.attempts,
    accuracy: m.accuracy,
    dailyDone: daily.some((d) => d.date === date && Boolean(d.completedAt)),
    totalCards: getCards(domain, locale).length,
  };
}

/** The learner's weak-point cards (not yet mastered), joined to content. */
export async function mistakeCards(domain: LearnDomain, locale: ExpLocale): Promise<RecallCard[]> {
  const mistakes = await repo.listMistakes(domain);
  const ids = new Set(
    mistakes.filter((x) => x.reviewState !== "mastered" && x.sourceId).map((x) => x.sourceId),
  );
  return getCards(domain, locale).filter((c) => ids.has(c.id));
}

/** Today's daily record for a domain, if any. */
export function todayDaily(domain: LearnDomain, date = todayStr()) {
  return repo.getDaily(domain, date);
}
