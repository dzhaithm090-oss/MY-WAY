import { db } from "@/lib/db/database";
import { enqueueMutation } from "@/lib/db/outbox";
import { recordEvent } from "@/lib/db/events";
import { newId, nowIso } from "@/lib/db/ids";
import { toDateKey, addDaysKey, computeStreak, dateFromKey } from "@/lib/dates";
import type { Habit, HabitEntry, HabitPolarity, TaskCategory } from "@/lib/db/types";

export interface NewHabitInput {
  name: string;
  category?: TaskCategory;
  polarity?: HabitPolarity;
  targetPerWeek?: number;
}

export async function createHabit(input: NewHabitInput): Promise<Habit> {
  const name = input.name.trim();
  if (!name) throw new Error("Habit name is required");

  const count = await db.habits.count();
  const habit: Habit = {
    id: newId(),
    name,
    category: input.category ?? "habits",
    polarity: input.polarity ?? "good",
    targetPerWeek: Math.min(7, Math.max(1, input.targetPerWeek ?? 7)),
    order: count,
    archived: 0,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
  await db.habits.add(habit);
  await enqueueMutation("habit", habit.id, "create", habit);
  return habit;
}

export async function updateHabit(
  id: string,
  patch: Partial<Pick<Habit, "name" | "category" | "polarity" | "targetPerWeek" | "order">>,
): Promise<void> {
  const changes = { ...patch, updatedAt: nowIso() };
  const n = await db.habits.update(id, changes);
  if (n) await enqueueMutation("habit", id, "update", changes);
}

/** Soft-archive keeps history; hard delete also removes its entries. */
export async function deleteHabit(id: string): Promise<void> {
  await db.transaction("rw", db.habits, db.habitEntries, async () => {
    await db.habits.delete(id);
    await db.habitEntries.where("habitId").equals(id).delete();
  });
  await enqueueMutation("habit", id, "delete", { id });
}

export function listHabits(): Promise<Habit[]> {
  return db.habits.where("archived").equals(0).sortBy("order");
}

/** Toggle a habit's check-in for a given day (idempotent create/delete). */
export async function toggleHabitEntry(habitId: string, date: string): Promise<boolean> {
  const existing = await db.habitEntries.where({ habitId, date }).first();
  if (existing) {
    await db.habitEntries.delete(existing.id);
    await enqueueMutation("habitEntry", existing.id, "delete", { id: existing.id });
    return false;
  }
  const entry: HabitEntry = {
    id: newId(),
    habitId,
    date,
    done: 1,
    createdAt: nowIso(),
  };
  await db.habitEntries.add(entry);
  await enqueueMutation("habitEntry", entry.id, "create", entry);
  // Checking a habit in is a History/achievement-worthy event.
  const habit = await db.habits.get(habitId);
  await recordEvent("habits", "habit.checked", habitId, habit?.name ?? "");
  return true;
}

export function getHabitEntries(habitId: string): Promise<HabitEntry[]> {
  return db.habitEntries.where("habitId").equals(habitId).toArray();
}

export interface HabitStats {
  streak: number;
  /** Done count in the last 7 days (incl. today). */
  last7: number;
  /** Consistency over the last 30 days, as a percentage. */
  consistency: number;
  doneToday: boolean;
}

export async function getHabitStats(habitId: string, today: Date): Promise<HabitStats> {
  const entries = await getHabitEntries(habitId);
  const doneDates = new Set(entries.filter((e) => e.done).map((e) => e.date));
  const todayKey = toDateKey(today);

  let last7 = 0;
  for (let i = 0; i < 7; i += 1) {
    if (doneDates.has(addDaysKey(todayKey, -i))) last7 += 1;
  }
  let last30 = 0;
  for (let i = 0; i < 30; i += 1) {
    if (doneDates.has(addDaysKey(todayKey, -i))) last30 += 1;
  }

  return {
    streak: computeStreak(doneDates, today),
    last7,
    consistency: Math.round((last30 / 30) * 100),
    doneToday: doneDates.has(todayKey),
  };
}

/** Build the last `days` day-keys (oldest first) for a mini history view. */
export function recentDayKeys(today: Date, days: number): string[] {
  const todayKey = toDateKey(dateFromKey(toDateKey(today)));
  const keys: string[] = [];
  for (let i = days - 1; i >= 0; i -= 1) keys.push(addDaysKey(todayKey, -i));
  return keys;
}
