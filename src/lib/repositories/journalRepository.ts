import { db } from "@/lib/db/database";
import { enqueueMutation } from "@/lib/db/outbox";
import { recordEvent } from "@/lib/db/events";
import { newId, nowIso } from "@/lib/db/ids";
import type { JournalEntry, Mood } from "@/lib/db/types";

export interface NewJournalInput {
  date: string;
  body: string;
  mood: Mood;
  title?: string;
}

export async function createJournalEntry(input: NewJournalInput): Promise<JournalEntry> {
  const body = input.body.trim();
  if (!body) throw new Error("Journal body is required");

  const entry: JournalEntry = {
    id: newId(),
    date: input.date,
    title: input.title?.trim() || undefined,
    body,
    mood: input.mood,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
  await db.journal.add(entry);
  await enqueueMutation("journal", entry.id, "create", entry);
  // Writing a journal entry is a History/achievement-worthy event.
  await recordEvent("journal", "journal.created", entry.id, entry.title ?? entry.body.slice(0, 60));
  return entry;
}

export async function updateJournalEntry(
  id: string,
  patch: Partial<Pick<JournalEntry, "title" | "body" | "mood" | "date">>,
): Promise<void> {
  const changes = { ...patch, updatedAt: nowIso() };
  const n = await db.journal.update(id, changes);
  if (n) await enqueueMutation("journal", id, "update", changes);
}

export async function deleteJournalEntry(id: string): Promise<void> {
  await db.journal.delete(id);
  await enqueueMutation("journal", id, "delete", { id });
}

/** All entries, newest first, optionally filtered by a text query. */
export async function listJournalEntries(query?: string): Promise<JournalEntry[]> {
  const all = await db.journal.toArray();
  const sorted = all.sort((a, b) =>
    a.date === b.date ? b.createdAt.localeCompare(a.createdAt) : b.date.localeCompare(a.date),
  );
  const q = query?.trim().toLowerCase();
  if (!q) return sorted;
  return sorted.filter(
    (e) => e.body.toLowerCase().includes(q) || (e.title?.toLowerCase().includes(q) ?? false),
  );
}
