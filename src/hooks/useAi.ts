"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { useNow } from "@/lib/datetime";
import { toDateKey } from "@/lib/dates";
import { listChallenges, listLetters, listEnergy, getEnergy } from "@/lib/repositories/aiRepository";
import { useTasksByDate } from "@/hooks/useTasks";
import { useGoalsWithProgress } from "@/hooks/useGoals";
import { useHabitsWithStats } from "@/hooks/useHabits";
import { useActivities } from "@/hooks/useSchedule";
import { useFocusStats } from "@/hooks/useFocus";
import type { AiChallenge, AiEnergyLog, AiLetter, EnergyLevel } from "@/lib/db/types";
import type { AiSnapshot } from "@/lib/ai/intelligence";

export const useChallenges = (): AiChallenge[] | undefined => useLiveQuery(() => listChallenges(), []);
export const useLetters = (): AiLetter[] | undefined => useLiveQuery(() => listLetters(), []);
export const useEnergyHistory = (): AiEnergyLog[] | undefined => useLiveQuery(() => listEnergy(), []);

/** Today's recorded energy level: value or null, `undefined` while loading. */
export const useEnergyToday = (todayKey: string | null): EnergyLevel | null | undefined =>
  useLiveQuery(() => (todayKey ? getEnergy(todayKey) : Promise.resolve(null)), [todayKey]);

/**
 * The aggregated snapshot the intelligence layer consumes. Composes the app's
 * existing reactive data sources (tasks, goals, habits, schedule, focus) with
 * the AI stores (energy, challenges). Returns null until everything is ready.
 */
export function useAiSnapshot(): AiSnapshot | null {
  const now = useNow();
  const todayKey = now ? toDateKey(now) : null;

  const tasksToday = useTasksByDate(todayKey);
  const goals = useGoalsWithProgress();
  const habits = useHabitsWithStats(now);
  const activities = useActivities();
  const focus = useFocusStats(todayKey);
  const energy = useEnergyToday(todayKey);
  const challenges = useChallenges();

  if (!now || !todayKey || !tasksToday || !goals || !habits || !activities || !challenges || energy === undefined) {
    return null;
  }

  return {
    todayKey,
    now,
    tasksToday,
    goals,
    habits,
    activitiesToday: activities.filter((a) => a.date === todayKey),
    focusMinutesToday: focus.minutes,
    energy: energy ?? null,
    challenges,
  };
}
