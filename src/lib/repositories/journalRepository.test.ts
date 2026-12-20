import { describe, it, expect, beforeEach } from "vitest";
import { db } from "@/lib/db/database";
import {
  createJournalEntry,
  updateJournalEntry,
  deleteJournalEntry,
  listJournalEntries,
} from "./journalRepository";

beforeEach(async () => {
  await db.journal.clear();
  await db.outbox.clear();
});

describe("journalRepository", () => {
  it("creates an entry (trimmed) and rejects empty bodies", async () => {
    const e = await createJournalEntry({ date: "2026-12-18", body: "  Good day  ", mood: 4 });
    expect(e.body).toBe("Good day");
    expect(e.mood).toBe(4);
    await expect(
      createJournalEntry({ date: "2026-12-18", body: "   ", mood: 3 }),
    ).rejects.toThrow();
  });

  it("lists entries newest-first", async () => {
    await createJournalEntry({ date: "2026-12-16", body: "older", mood: 3 });
    await createJournalEntry({ date: "2026-12-18", body: "newer", mood: 5 });
    const list = await listJournalEntries();
    expect(list.map((e) => e.body)).toEqual(["newer", "older"]);
  });

  it("searches by body and title", async () => {
    await createJournalEntry({ date: "2026-12-18", body: "studied anatomy", mood: 4, title: "Dentistry" });
    await createJournalEntry({ date: "2026-12-18", body: "German practice", mood: 3 });

    expect(await listJournalEntries("anatomy")).toHaveLength(1);
    expect(await listJournalEntries("dentistry")).toHaveLength(1); // title match
    expect(await listJournalEntries("xyz")).toHaveLength(0);
  });

  it("updates and deletes", async () => {
    const e = await createJournalEntry({ date: "2026-12-18", body: "draft", mood: 3 });
    await updateJournalEntry(e.id, { body: "final", mood: 5 });
    const [stored] = await listJournalEntries();
    expect(stored.body).toBe("final");
    expect(stored.mood).toBe(5);

    await deleteJournalEntry(e.id);
    expect(await listJournalEntries()).toHaveLength(0);
  });
});
