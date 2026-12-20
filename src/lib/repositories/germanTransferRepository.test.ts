import { describe, it, expect, beforeEach, vi, afterEach } from "vitest";
import { db } from "@/lib/db/database";
import {
  exportContent,
  exportFullBackup,
  applyImport,
} from "./germanTransferRepository";
import { BACKUP_SCHEMA, type GermanBackup } from "@/lib/german/transfer";
import type { ImportedLesson } from "@/lib/german/importSchema";

const lesson: ImportedLesson = {
  id: "momente-a1-1-u1-l1",
  bookId: "momente-a1-1",
  unitId: "modul-1",
  order: 0,
  title: { de: "Begrüßung", ar: "التحية", fr: "Salutation", en: "Greeting" },
  classification: "original-supplementary",
  verification: "unverified",
  content: {
    lernziele: [{ ar: "a", fr: "a", en: "a" }],
    wortschatz: [
      { de: "Haus", tr: { ar: "البيت", fr: "la maison", en: "the house" }, example: { de: "Das Haus.", ar: "a", fr: "a", en: "a" } },
    ],
    grammatik: [],
    redemittel: [],
    dialog: [],
    zusammenfassung: { overview: { ar: "a", fr: "a", en: "a" }, vocab: [], grammar: [], expressions: [] },
    uebungen: [{ id: "u1", type: "mcq", prompt: { ar: "a", fr: "a", en: "a" }, options: ["a", "b"], correct: 1 }],
    lektionstest: [{ id: "t1", type: "mcq", prompt: { ar: "a", fr: "a", en: "a" }, options: ["a", "b"], correct: 0 }],
  },
};

function backupOf(content: ImportedLesson[], progress?: GermanBackup["progress"]): GermanBackup {
  return { schema: BACKUP_SCHEMA, version: 1, exportedAt: "2026-01-01T00:00:00.000Z", content, progress };
}

// NOTE: this runs against the ISOLATED fake-indexeddb test database — never the
// real application DB. Clearing here is a test fixture, not production code.
async function clearAll() {
  await Promise.all([
    db.germanImportedLessons.clear(),
    db.germanLessonProgress.clear(),
    db.germanVocabProgress.clear(),
    db.germanTestResults.clear(),
    db.germanMistakes.clear(),
    db.germanNotes.clear(),
    db.outbox.clear(),
  ]);
}

beforeEach(clearAll);
afterEach(() => vi.restoreAllMocks());

describe("export", () => {
  it("exportContent returns every imported lesson as a v1 pack", async () => {
    await db.germanImportedLessons.put({ ...lesson, updatedAt: "2026-01-01T00:00:00.000Z" });
    const pack = await exportContent();
    expect(pack.version).toBe(1);
    expect(pack.lessons).toHaveLength(1);
    expect(pack.lessons[0].id).toBe(lesson.id);
  });

  it("exportFullBackup includes content and all progress stores", async () => {
    await db.germanImportedLessons.put({ ...lesson, updatedAt: "2026-01-01T00:00:00.000Z" });
    await db.germanLessonProgress.put({ id: lesson.id, completed: 1, updatedAt: "2026-01-02T00:00:00.000Z" });
    await db.germanTestResults.put({ id: "r1", lessonId: lesson.id, kind: "test", score: 3, total: 4, createdAt: "2026-01-02T00:00:00.000Z" });
    const b = await exportFullBackup();
    expect(b.content).toHaveLength(1);
    expect(b.progress!.lessonProgress).toHaveLength(1);
    expect(b.progress!.testResults).toHaveLength(1);
  });
});

describe("applyImport — additive & idempotent", () => {
  it("adds a new lesson and makes it present", async () => {
    const res = await applyImport(backupOf([lesson]));
    expect(res.added).toBe(1);
    expect(await db.germanImportedLessons.count()).toBe(1);
  });

  it("re-importing the same backup creates no duplicates and skips identical", async () => {
    await applyImport(backupOf([lesson]));
    const res2 = await applyImport(backupOf([lesson]));
    expect(await db.germanImportedLessons.count()).toBe(1);
    expect(res2.added).toBe(0);
    expect(res2.skippedIdentical).toBe(1);
  });

  it("does NOT replace a conflicting lesson without an explicit decision", async () => {
    await applyImport(backupOf([lesson]));
    const changed: ImportedLesson = { ...lesson, title: { ...lesson.title, de: "Geändert" } };

    const kept = await applyImport(backupOf([changed])); // no decision → keep
    expect(kept.updated).toBe(0);
    expect(kept.skippedKept).toBe(1);
    expect((await db.germanImportedLessons.get(lesson.id))!.title.de).toBe("Begrüßung");

    const replaced = await applyImport(backupOf([changed]), { [lesson.id]: "replace" });
    expect(replaced.updated).toBe(1);
    expect((await db.germanImportedLessons.get(lesson.id))!.title.de).toBe("Geändert");
  });
});

describe("applyImport — progress merge, no deletion", () => {
  it("preserves existing progress and merges by newer updatedAt", async () => {
    // existing local progress
    await db.germanLessonProgress.put({ id: "L-local", completed: 1, updatedAt: "2026-05-01T00:00:00.000Z" });
    await db.germanVocabProgress.put({ id: "V1", box: 2, due: "2026-05-10", reps: 3, lapses: 0, updatedAt: "2026-05-01T00:00:00.000Z" });

    const b = backupOf([], {
      lessonProgress: [{ id: "L-remote", completed: 0, updatedAt: "2026-05-02T00:00:00.000Z" }],
      vocabProgress: [{ id: "V1", box: 5, due: "2026-06-01", reps: 9, lapses: 1, updatedAt: "2026-06-01T00:00:00.000Z" }], // newer
      testResults: [{ id: "T1", lessonId: "x", kind: "exam", score: 5, total: 5, createdAt: "2026-05-02T00:00:00.000Z" }],
      mistakes: [],
      notes: [],
    });
    await applyImport(b);

    // existing local lesson progress untouched (not deleted)
    expect(await db.germanLessonProgress.get("L-local")).toBeTruthy();
    // remote added
    expect(await db.germanLessonProgress.get("L-remote")).toBeTruthy();
    // vocab V1 upgraded to the newer record
    expect((await db.germanVocabProgress.get("V1"))!.box).toBe(5);
    // test result unioned
    expect(await db.germanTestResults.get("T1")).toBeTruthy();
  });

  it("keeps the existing vocab card when incoming updatedAt is older or equal", async () => {
    await db.germanVocabProgress.put({ id: "V1", box: 5, due: "2026-06-01", reps: 9, lapses: 1, updatedAt: "2026-06-01T00:00:00.000Z" });
    const b = backupOf([], {
      lessonProgress: [],
      vocabProgress: [{ id: "V1", box: 1, due: "2026-01-01", reps: 0, lapses: 0, updatedAt: "2026-01-01T00:00:00.000Z" }], // older
      testResults: [],
      mistakes: [],
      notes: [],
    });
    await applyImport(b);
    expect((await db.germanVocabProgress.get("V1"))!.box).toBe(5); // unchanged
  });
});

describe("applyImport — atomicity", () => {
  it("rolls back content when a later write fails (no partial state)", async () => {
    // Force the notes write (last step) to fail; content was written earlier
    // in the same transaction and must be rolled back.
    vi.spyOn(db.germanNotes, "bulkPut").mockRejectedValueOnce(new Error("boom"));
    const b = backupOf([lesson], {
      lessonProgress: [],
      vocabProgress: [],
      testResults: [],
      mistakes: [],
      notes: [{ id: "N1", scope: lesson.id, text: "x", createdAt: "2026-01-01T00:00:00.000Z", updatedAt: "2026-01-01T00:00:00.000Z" }],
    });

    await expect(applyImport(b)).rejects.toThrow();
    expect(await db.germanImportedLessons.count()).toBe(0); // rolled back
    expect(await db.germanNotes.count()).toBe(0);
    expect(await db.outbox.count()).toBe(0);
  });
});
