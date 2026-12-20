"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/database";
import type { FocusSession } from "@/lib/db/types";

/** Most recent focus sessions, newest first, reactive. */
export function useFocusSessions(limit = 20): FocusSession[] | undefined {
  return useLiveQuery<FocusSession[]>(async () => {
    const all = await db.focusSessions.orderBy("createdAt").reverse().toArray();
    return all.slice(0, limit);
  }, [limit]);
}

export interface FocusDayStats {
  sessions: number;
  minutes: number;
}

const EMPTY: FocusDayStats = { sessions: 0, minutes: 0 };

/** Today's (or any day's) focus count + total minutes, reactive. */
export function useFocusStats(dateKey: string | null): FocusDayStats {
  const stats = useLiveQuery<FocusDayStats>(async () => {
    if (!dateKey) return EMPTY;
    const all = await db.focusSessions.where("date").equals(dateKey).toArray();
    return { sessions: all.length, minutes: all.reduce((s, x) => s + x.minutes, 0) };
  }, [dateKey]);
  return stats ?? EMPTY;
}
