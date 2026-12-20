import { describe, it, expect, beforeEach } from "vitest";
import { db } from "@/lib/db/database";
import {
  createHabit,
  deleteHabit,
  toggleHabitEntry,
  listHabits,
  getHabitStats,
} from "./habitRepository";
import { toDateKey, addDaysKey } from "@/lib/dates";

const TODAY = new Date(2026, 11, 18, 12);
const TODAY_KEY = toDateKey(TODAY);

beforeEach(async () => {
  await db.habits.clear();
  await db.habitEntries.clear();
  await db.outbox.clear();
});

describe("habitRepository", () => {
  it("creates a habit with sensible defaults", async () => {
    const h = await createHabit({ name: "  Read  " });
    expect(h.name).toBe("Read");
    expect(h.polarity).toBe("good");
    expect(h.archived).toBe(0);
    expect(await listHabits()).toHaveLength(1);
  });

  it("toggles a day entry on and off (idempotent)", async () => {
    const h = await createHabit({ name: "Water" });
    const on = await toggleHabitEntry(h.id, TODAY_KEY);
    expect(on).toBe(true);
    expect(await db.habitEntries.where({ habitId: h.id, date: TODAY_KEY }).count()).toBe(1);

    const off = await toggleHabitEntry(h.id, TODAY_KEY);
    expect(off).toBe(false);
    expect(await db.habitEntries.where({ habitId: h.id, date: TODAY_KEY }).count()).toBe(0);
  });

  it("computes a consecutive streak ending today", async () => {
    const h = await createHabit({ name: "Study" });
    await toggleHabitEntry(h.id, TODAY_KEY);
    await toggleHabitEntry(h.id, addDaysKey(TODAY_KEY, -1));
    await toggleHabitEntry(h.id, addDaysKey(TODAY_KEY, -2));
    // gap at -3, then -4 (should not count)
    await toggleHabitEntry(h.id, addDaysKey(TODAY_KEY, -4));

    const stats = await getHabitStats(h.id, TODAY);
    expect(stats.streak).toBe(3);
    expect(stats.doneToday).toBe(true);
    expect(stats.last7).toBe(4);
  });

  it("keeps the streak when today is not yet done", async () => {
    const h = await createHabit({ name: "Sleep early" });
    await toggleHabitEntry(h.id, addDaysKey(TODAY_KEY, -1));
    await toggleHabitEntry(h.id, addDaysKey(TODAY_KEY, -2));

    const stats = await getHabitStats(h.id, TODAY);
    expect(stats.streak).toBe(2);
    expect(stats.doneToday).toBe(false);
  });

  it("deletes a habit and all its entries", async () => {
    const h = await createHabit({ name: "Temp" });
    await toggleHabitEntry(h.id, TODAY_KEY);
    await deleteHabit(h.id);

    expect(await listHabits()).toHaveLength(0);
    expect(await db.habitEntries.where("habitId").equals(h.id).count()).toBe(0);
  });
});
