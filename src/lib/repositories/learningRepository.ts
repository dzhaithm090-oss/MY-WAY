/**
 * Shared Learning Engine — storage repository (Phase 0).
 *
 * This is the ONLY writer for the five isolated `learn*` tables. It is
 * deliberately plain CRUD with no feature logic yet (Active Recall, Daily
 * Challenge, etc. arrive in later phases). Guarantees enforced here:
 *
 *   • It never touches any existing academy store (german*, dental*, …).
 *   • It never creates outbox entries — the engine storage is isolated from
 *     the existing Supabase sync in Phase 0.
 *   • Every record is scoped by `profileId` + `domain`, so German and Dental
 *     data never mix.
 */
import { db } from "@/lib/db/database";
import { localProfileId } from "@/lib/db/profile";
import type {
  LearnAttempt,
  LearnMistake,
  LearnReviewItem,
  LearnDailyRecord,
  LearnStatSnapshot,
  LearnDomain,
} from "@/lib/db/types";

function uuid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function nowIso(): string {
  return new Date().toISOString();
}

/* --------------------------------- Attempts -------------------------------- */

export async function addAttempt(
  input: Omit<LearnAttempt, "id" | "createdAt" | "profileId"> & { profileId?: string },
): Promise<LearnAttempt> {
  const rec: LearnAttempt = {
    id: uuid(),
    profileId: input.profileId ?? localProfileId(),
    domain: input.domain,
    activity: input.activity,
    sourceId: input.sourceId,
    correct: input.correct,
    score: input.score,
    total: input.total,
    detail: input.detail,
    createdAt: nowIso(),
  };
  await db.learnAttempts.add(rec);
  return rec;
}

export function listAttempts(
  domain: LearnDomain,
  profileId = localProfileId(),
): Promise<LearnAttempt[]> {
  return db.learnAttempts.where("[profileId+domain]").equals([profileId, domain]).toArray();
}

/* --------------------------------- Mistakes -------------------------------- */

export async function upsertMistake(
  input: Omit<LearnMistake, "createdAt" | "updatedAt" | "profileId"> & { profileId?: string },
): Promise<LearnMistake> {
  const profileId = input.profileId ?? localProfileId();
  const existing = await db.learnMistakes.get(input.id);
  const rec: LearnMistake = {
    id: input.id,
    profileId,
    domain: input.domain,
    sourceId: input.sourceId,
    question: input.question,
    given: input.given,
    correct: input.correct,
    explanation: input.explanation,
    reviewState: input.reviewState,
    timesWrong: input.timesWrong,
    createdAt: existing?.createdAt ?? nowIso(),
    updatedAt: nowIso(),
  };
  await db.learnMistakes.put(rec);
  return rec;
}

export function listMistakes(
  domain: LearnDomain,
  profileId = localProfileId(),
): Promise<LearnMistake[]> {
  return db.learnMistakes.where("[profileId+domain]").equals([profileId, domain]).toArray();
}

/* ------------------------------- Review items ------------------------------ */

export async function upsertReviewItem(
  input: Omit<LearnReviewItem, "createdAt" | "updatedAt" | "profileId"> & { profileId?: string },
): Promise<LearnReviewItem> {
  const profileId = input.profileId ?? localProfileId();
  const existing = await db.learnReviewItems.get(input.id);
  const rec: LearnReviewItem = {
    ...input,
    profileId,
    createdAt: existing?.createdAt ?? nowIso(),
    updatedAt: nowIso(),
  };
  await db.learnReviewItems.put(rec);
  return rec;
}

export function listReviewItems(
  domain: LearnDomain,
  profileId = localProfileId(),
): Promise<LearnReviewItem[]> {
  return db.learnReviewItems.where("[profileId+domain]").equals([profileId, domain]).toArray();
}

export function getReviewItem(id: string): Promise<LearnReviewItem | undefined> {
  return db.learnReviewItems.get(id);
}

/** Items due on or before `onDate` (YYYY-MM-DD), for the given domain. */
export async function dueReviewItems(
  domain: LearnDomain,
  onDate: string,
  profileId = localProfileId(),
): Promise<LearnReviewItem[]> {
  const rows = await listReviewItems(domain, profileId);
  return rows.filter((r) => r.due <= onDate);
}

export function getMistake(id: string): Promise<LearnMistake | undefined> {
  return db.learnMistakes.get(id);
}

/* ------------------------------ Daily Challenge ---------------------------- */

export async function saveDaily(
  input: Omit<LearnDailyRecord, "id" | "createdAt" | "updatedAt" | "profileId"> & {
    profileId?: string;
  },
): Promise<LearnDailyRecord> {
  const profileId = input.profileId ?? localProfileId();
  const id = `${input.domain}:${input.date}`;
  const existing = await db.learnDaily.get(id);
  const rec: LearnDailyRecord = {
    id,
    profileId,
    domain: input.domain,
    date: input.date,
    score: input.score,
    total: input.total,
    completedAt: input.completedAt,
    createdAt: existing?.createdAt ?? nowIso(),
    updatedAt: nowIso(),
  };
  await db.learnDaily.put(rec);
  return rec;
}

export function getDaily(
  domain: LearnDomain,
  date: string,
): Promise<LearnDailyRecord | undefined> {
  return db.learnDaily.get(`${domain}:${date}`);
}

export function listDaily(
  domain: LearnDomain,
  profileId = localProfileId(),
): Promise<LearnDailyRecord[]> {
  return db.learnDaily.where("[profileId+domain]").equals([profileId, domain]).toArray();
}

/* -------------------------------- Stat snapshots --------------------------- */

export async function saveStat(
  input: Omit<LearnStatSnapshot, "id" | "createdAt" | "updatedAt" | "profileId"> & {
    profileId?: string;
  },
): Promise<LearnStatSnapshot> {
  const profileId = input.profileId ?? localProfileId();
  const id = `${input.domain}:${input.periodKey}`;
  const existing = await db.learnStats.get(id);
  const rec: LearnStatSnapshot = {
    id,
    profileId,
    domain: input.domain,
    periodKey: input.periodKey,
    metrics: input.metrics,
    createdAt: existing?.createdAt ?? nowIso(),
    updatedAt: nowIso(),
  };
  await db.learnStats.put(rec);
  return rec;
}

export function getStat(
  domain: LearnDomain,
  periodKey: string,
): Promise<LearnStatSnapshot | undefined> {
  return db.learnStats.get(`${domain}:${periodKey}`);
}
