import { describe, it, expect, beforeEach } from "vitest";
import { db } from "@/lib/db/database";
import {
  saveTestResult,
  listTestResults,
  listTestResultsFor,
  recordMistake,
  clearMistake,
  listOpenMistakes,
  listAllMistakes,
  clearResolvedMistakes,
  saveNote,
  deleteNote,
  listNotes,
} from "./germanLearningRepository";
import { listEvents } from "@/lib/db/events";
import { mistakeId } from "@/lib/german/learning";

beforeEach(async () => {
  await db.germanTestResults.clear();
  await db.germanMistakes.clear();
  await db.germanNotes.clear();
  await db.outbox.clear();
  await db.events.clear();
});

describe("germanLearningRepository — results", () => {
  it("saves a graded test with an outbox entry and a History event", async () => {
    await saveTestResult("lesson-1", "test", 8, 10, { lessonTitle: "Der Mund" });
    const all = await listTestResults();
    expect(all).toHaveLength(1);
    expect(all[0]).toMatchObject({ lessonId: "lesson-1", kind: "test", score: 8, total: 10 });
    expect(await db.outbox.count()).toBe(1);

    const events = await listEvents("german");
    expect(events).toHaveLength(1);
    expect(events[0].type).toBe("german.testCompleted");
  });

  it("does NOT post a History event for ungraded practice (uebung)", async () => {
    await saveTestResult("lesson-1", "uebung", 2, 3);
    expect(await listEvents("german")).toHaveLength(0);
    expect(await listTestResultsFor("lesson-1")).toHaveLength(1);
  });
});

describe("germanLearningRepository — mistakes", () => {
  it("records a mistake and re-missing the same item updates one row", async () => {
    await recordMistake({ lessonId: "L", itemId: "ex1", promptDe: "___ Zahn", givenAnswer: "die", correctAnswer: "der" });
    await recordMistake({ lessonId: "L", itemId: "ex1", promptDe: "___ Zahn", givenAnswer: "das", correctAnswer: "der" });
    const open = await listOpenMistakes();
    expect(open).toHaveLength(1);
    expect(open[0].id).toBe(mistakeId("L", "ex1"));
    expect(open[0].givenAnswer).toBe("das"); // latest attempt wins
  });

  it("clears a mistake when answered correctly in review", async () => {
    await recordMistake({ lessonId: "L", itemId: "ex1", promptDe: "q", givenAnswer: "x", correctAnswer: "y" });
    await clearMistake(mistakeId("L", "ex1"));
    expect(await listOpenMistakes()).toHaveLength(0);
    const all = await listAllMistakes();
    expect(all[0].resolved).toBe(1);
    expect(all[0].clearedCount).toBe(1);
  });

  it("removes resolved mistakes on housekeeping", async () => {
    await recordMistake({ lessonId: "L", itemId: "a", promptDe: "q", givenAnswer: "x", correctAnswer: "y" });
    await clearMistake(mistakeId("L", "a"));
    await clearResolvedMistakes();
    expect(await listAllMistakes()).toHaveLength(0);
  });
});

describe("germanLearningRepository — notes", () => {
  it("creates, updates, lists and deletes a scoped note", async () => {
    const note = await saveNote("lesson-1", "Merke: der Zahn");
    expect(await listNotes("lesson-1")).toHaveLength(1);

    await saveNote("lesson-1", "Merke: der Zahn (maskulin)", note.id);
    const updated = await listNotes("lesson-1");
    expect(updated).toHaveLength(1);
    expect(updated[0].text).toContain("maskulin");

    expect(await listNotes("other")).toHaveLength(0);

    await deleteNote(note.id);
    expect(await listNotes("lesson-1")).toHaveLength(0);
  });
});
