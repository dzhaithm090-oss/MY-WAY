/**
 * MY WAY AI repository — persistence for the three AI stores that hold real
 * user-created data: 30-day challenges, future-self letters, and daily energy
 * logs. Every write goes through the sync outbox (`aiChallenge` / `aiLetter` /
 * `aiEnergy`), so data survives reloads and syncs across devices. The read-only
 * intelligence tools (manager, briefing, coach, time allocator) need no store —
 * they compute from existing tasks/goals/habits/schedule.
 */
import { db } from "@/lib/db/database";
import { enqueueMutation } from "@/lib/db/outbox";
import { newId, nowIso } from "@/lib/db/ids";
import { localProfileId } from "@/lib/db/profile";
import type { AiChallenge, AiEnergyLog, AiLetter, ChallengeStatus, EnergyLevel } from "@/lib/db/types";

/* ------------------------------ Challenges ------------------------------ */

export interface NewChallengeInput {
  title: string;
  objective?: string;
  dailyActivity: string;
  startDate: string;
  durationDays?: number;
  profileId?: string;
}

export async function createChallenge(input: NewChallengeInput): Promise<AiChallenge> {
  const now = nowIso();
  const record: AiChallenge = {
    id: newId(),
    profileId: input.profileId ?? localProfileId(),
    title: input.title.trim(),
    objective: input.objective?.trim() || undefined,
    dailyActivity: input.dailyActivity.trim(),
    startDate: input.startDate,
    durationDays: input.durationDays ?? 30,
    status: "active",
    done: [],
    createdAt: now,
    updatedAt: now,
  };
  await db.aiChallenges.put(record);
  await enqueueMutation("aiChallenge", record.id, "create", record);
  return record;
}

async function saveChallenge(record: AiChallenge): Promise<void> {
  const next = { ...record, updatedAt: nowIso() };
  await db.aiChallenges.put(next);
  await enqueueMutation("aiChallenge", next.id, "update", next);
}

/** Toggle a single day's completion (idempotent per date). */
export async function toggleChallengeDay(id: string, dateKey: string): Promise<void> {
  const c = await db.aiChallenges.get(id);
  if (!c) return;
  const set = new Set(c.done);
  if (set.has(dateKey)) set.delete(dateKey);
  else set.add(dateKey);
  const done = [...set].sort();
  const status: ChallengeStatus = done.length >= c.durationDays ? "completed" : c.status === "completed" ? "active" : c.status;
  await saveChallenge({ ...c, done, status });
}

export async function setChallengeStatus(id: string, status: ChallengeStatus): Promise<void> {
  const c = await db.aiChallenges.get(id);
  if (!c) return;
  await saveChallenge({ ...c, status });
}

export async function deleteChallenge(id: string): Promise<void> {
  await db.aiChallenges.delete(id);
  await enqueueMutation("aiChallenge", id, "delete", { id });
}

export async function listChallenges(profileId = localProfileId()): Promise<AiChallenge[]> {
  const rows = await db.aiChallenges.where("profileId").equals(profileId).toArray();
  return rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/* -------------------------------- Letters ------------------------------- */

export interface NewLetterInput {
  title: string;
  body: string;
  deliveryDate: string;
  profileId?: string;
}

export async function createLetter(input: NewLetterInput): Promise<AiLetter> {
  const now = nowIso();
  const record: AiLetter = {
    id: newId(),
    profileId: input.profileId ?? localProfileId(),
    title: input.title.trim(),
    body: input.body.trim(),
    deliveryDate: input.deliveryDate,
    createdAt: now,
    updatedAt: now,
  };
  await db.aiLetters.put(record);
  await enqueueMutation("aiLetter", record.id, "create", record);
  return record;
}

export async function updateLetter(
  id: string,
  patch: Partial<Pick<AiLetter, "title" | "body" | "deliveryDate">>,
): Promise<void> {
  const existing = await db.aiLetters.get(id);
  if (!existing) return;
  const record: AiLetter = {
    ...existing,
    ...patch,
    title: (patch.title ?? existing.title).trim(),
    body: (patch.body ?? existing.body).trim(),
    updatedAt: nowIso(),
  };
  await db.aiLetters.put(record);
  await enqueueMutation("aiLetter", id, "update", record);
}

export async function deleteLetter(id: string): Promise<void> {
  await db.aiLetters.delete(id);
  await enqueueMutation("aiLetter", id, "delete", { id });
}

export async function listLetters(profileId = localProfileId()): Promise<AiLetter[]> {
  const rows = await db.aiLetters.where("profileId").equals(profileId).toArray();
  return rows.sort((a, b) => a.deliveryDate.localeCompare(b.deliveryDate));
}

/* -------------------------------- Energy -------------------------------- */

/** Record (or overwrite) today's energy level — one log per [profile+date]. */
export async function setEnergy(dateKey: string, level: EnergyLevel, profileId = localProfileId()): Promise<void> {
  const existing = (await db.aiEnergy.where("[profileId+date]").equals([profileId, dateKey]).first()) ?? null;
  const now = nowIso();
  if (existing) {
    const record: AiEnergyLog = { ...existing, level, updatedAt: now };
    await db.aiEnergy.put(record);
    await enqueueMutation("aiEnergy", record.id, "update", record);
    return;
  }
  const record: AiEnergyLog = {
    id: newId(),
    profileId,
    date: dateKey,
    level,
    createdAt: now,
    updatedAt: now,
  };
  await db.aiEnergy.put(record);
  await enqueueMutation("aiEnergy", record.id, "create", record);
}

export async function getEnergy(dateKey: string, profileId = localProfileId()): Promise<EnergyLevel | null> {
  const row = await db.aiEnergy.where("[profileId+date]").equals([profileId, dateKey]).first();
  return row?.level ?? null;
}

export async function listEnergy(profileId = localProfileId()): Promise<AiEnergyLog[]> {
  const rows = await db.aiEnergy.where("profileId").equals(profileId).toArray();
  return rows.sort((a, b) => b.date.localeCompare(a.date));
}
