"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/database";
import type { JournalEntry } from "@/lib/db/types";

/** Journal entries, newest first, reactive, optionally filtered by a query. */
export function useJournalEntries(query: string): JournalEntry[] | undefined {
  return useLiveQuery<JournalEntry[]>(async () => {
    const all = await db.journal.toArray();
    const sorted = all.sort((a, b) =>
      a.date === b.date ? b.createdAt.localeCompare(a.createdAt) : b.date.localeCompare(a.date),
    );
    const q = query.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(
      (e) => e.body.toLowerCase().includes(q) || (e.title?.toLowerCase().includes(q) ?? false),
    );
  }, [query]);
}
