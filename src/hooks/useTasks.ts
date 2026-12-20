"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/database";
import type { Task } from "@/lib/db/types";
import type { TaskStats } from "@/lib/repositories/taskRepository";

/**
 * Reactive reads from the local database. Components re-render automatically
 * whenever the underlying tasks change (add/edit/complete/delete), with no
 * manual refetching. Returns `undefined` until the first client-side read.
 */
export function useTasksByDate(date: string | null): Task[] | undefined {
  return useLiveQuery<Task[]>(
    () =>
      date
        ? db.tasks.where("date").equals(date).sortBy("order")
        : Promise.resolve<Task[]>([]),
    [date],
  );
}

const EMPTY_STATS: TaskStats = { total: 0, completed: 0, remaining: 0, percent: 0 };

export function useTaskStats(date: string | null): TaskStats {
  const stats = useLiveQuery<TaskStats>(async () => {
    if (!date) return EMPTY_STATS;
    const tasks = await db.tasks.where("date").equals(date).toArray();
    const total = tasks.length;
    const completed = tasks.filter((t) => t.done).length;
    return {
      total,
      completed,
      remaining: total - completed,
      percent: total === 0 ? 0 : Math.round((completed / total) * 100),
    };
  }, [date]);

  return stats ?? EMPTY_STATS;
}

/** Pending (unsynced) local mutations — for a future sync indicator. */
export function usePendingSyncCount(): number {
  const count = useLiveQuery<number>(
    () => db.outbox.where("synced").equals(0).count(),
    [],
  );
  return count ?? 0;
}
