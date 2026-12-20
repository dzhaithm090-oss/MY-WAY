"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/database";
import type { DomainEvent, EventModule } from "@/lib/db/types";

export type EventFilter = EventModule | "all";

/** Domain events, newest first, reactive, optionally filtered by module. */
export function useEvents(filter: EventFilter): DomainEvent[] | undefined {
  return useLiveQuery<DomainEvent[]>(async () => {
    const all = await db.events.orderBy("createdAt").reverse().toArray();
    return filter === "all" ? all : all.filter((e) => e.module === filter);
  }, [filter]);
}
