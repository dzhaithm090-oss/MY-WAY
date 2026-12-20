"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/database";
import type { Habit } from "@/lib/db/types";
import { toDateKey, addDaysKey, computeStreak } from "@/lib/dates";

export interface HabitWithStats {
  habit: Habit;
  doneDates: Set<string>;
  streak: number;
  last7: number;
  consistency: number;
  doneToday: boolean;
}

/** All active habits with their computed stats, reactive to any change. */
export function useHabitsWithStats(today: Date | null): HabitWithStats[] | undefined {
  const key = today ? toDateKey(today) : null;
  return useLiveQuery<HabitWithStats[]>(
    async () => {
      if (!today) return [];
      const habits = await db.habits.where("archived").equals(0).sortBy("order");
      const todayKey = toDateKey(today);

      const result: HabitWithStats[] = [];
      for (const habit of habits) {
        const entries = await db.habitEntries.where("habitId").equals(habit.id).toArray();
        const doneDates = new Set(entries.filter((e) => e.done).map((e) => e.date));

        let last7 = 0;
        for (let i = 0; i < 7; i += 1) if (doneDates.has(addDaysKey(todayKey, -i))) last7 += 1;
        let last30 = 0;
        for (let i = 0; i < 30; i += 1) if (doneDates.has(addDaysKey(todayKey, -i))) last30 += 1;

        result.push({
          habit,
          doneDates,
          streak: computeStreak(doneDates, today),
          last7,
          consistency: Math.round((last30 / 30) * 100),
          doneToday: doneDates.has(todayKey),
        });
      }
      return result;
    },
    [key],
  );
}
