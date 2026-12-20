"use client";

import { createContext, useContext, useMemo } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/database";
import { useNow } from "@/lib/datetime";
import { deriveAchievements, type AchievementsSnapshot } from "@/lib/achievements/engine";
import type { DomainEvent } from "@/lib/db/types";

/**
 * Derives the achievements snapshot from the domain event log, reactively.
 * Null until mounted (no `now` during SSR / static prerender), which keeps
 * time-dependent output out of the Cache Components prerender.
 */
const AchievementsCtx = createContext<AchievementsSnapshot | null>(null);

export function AchievementsProvider({ children }: { children: React.ReactNode }) {
  const events = useLiveQuery<DomainEvent[]>(() => db.events.toArray(), []);
  const now = useNow();

  const snapshot = useMemo(() => {
    if (!events || !now) return null;
    return deriveAchievements(events, now);
  }, [events, now]);

  return (
    <AchievementsCtx.Provider value={snapshot}>{children}</AchievementsCtx.Provider>
  );
}

/** The current achievements snapshot, or null before it is ready. */
export function useAchievements(): AchievementsSnapshot | null {
  return useContext(AchievementsCtx);
}
