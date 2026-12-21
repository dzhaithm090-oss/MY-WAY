import { describe, it, expect, beforeEach } from "vitest";
import { db } from "@/lib/db/database";
import {
  addAttempt,
  listAttempts,
  upsertMistake,
  listMistakes,
  upsertReviewItem,
  dueReviewItems,
  saveDaily,
  getDaily,
  saveStat,
  getStat,
} from "./learningRepository";
import type { GermanMistake, DentalItem } from "@/lib/db/types";

beforeEach(async () => {
  await db.learnAttempts.clear();
  await db.learnMistakes.clear();
  await db.learnReviewItems.clear();
  await db.learnDaily.clear();
  await db.learnStats.clear();
  await db.germanMistakes.clear();
  await db.dentalItems.clear();
  await db.outbox.clear();
  // Pre-existing academy data the engine must never disturb.
  await db.germanMistakes.add({ id: "gm1" } as unknown as GermanMistake);
  await db.dentalItems.add({ id: "di1" } as unknown as DentalItem);
});

describe("learningRepository — isolation", () => {
  it("writes engine records without touching academy stores or the outbox", async () => {
    await addAttempt({ domain: "dental", activity: "activeRecall", correct: 1, profileId: "p" });
    await upsertMistake({
      id: "lm1",
      domain: "german",
      question: "q",
      given: "a",
      correct: "b",
      reviewState: "open",
      timesWrong: 1,
      profileId: "p",
    });

    // Academy stores unchanged.
    expect(await db.germanMistakes.count()).toBe(1);
    expect(await db.dentalItems.count()).toBe(1);
    // No sync pollution: the engine never enqueues outbox entries.
    expect(await db.outbox.count()).toBe(0);
  });
});

describe("learningRepository — domain separation", () => {
  it("keeps German and Dental attempts apart", async () => {
    await addAttempt({ domain: "german", activity: "quiz", correct: 1, profileId: "p" });
    await addAttempt({ domain: "dental", activity: "quiz", correct: 0, profileId: "p" });
    expect((await listAttempts("german", "p")).length).toBe(1);
    expect((await listAttempts("dental", "p")).length).toBe(1);
  });
});

describe("learningRepository — mistakes upsert", () => {
  it("is idempotent by id and keeps createdAt while advancing updatedAt", async () => {
    const first = await upsertMistake({
      id: "x",
      domain: "dental",
      question: "q",
      given: "a",
      correct: "b",
      reviewState: "open",
      timesWrong: 1,
      profileId: "p",
    });
    await new Promise((r) => setTimeout(r, 2));
    const second = await upsertMistake({
      id: "x",
      domain: "dental",
      question: "q",
      given: "a2",
      correct: "b",
      reviewState: "learning",
      timesWrong: 2,
      profileId: "p",
    });
    expect((await listMistakes("dental", "p")).length).toBe(1);
    expect(second.createdAt).toBe(first.createdAt);
    expect(second.updatedAt >= first.updatedAt).toBe(true);
    expect(second.reviewState).toBe("learning");
  });
});

describe("learningRepository — review due filter", () => {
  it("returns only items due on or before the date", async () => {
    await upsertReviewItem({
      id: "a",
      domain: "german",
      sourceId: "s1",
      box: 1,
      interval: 0,
      ease: 2.5,
      due: "2026-01-01",
      reps: 0,
      lapses: 0,
      profileId: "p",
    });
    await upsertReviewItem({
      id: "b",
      domain: "german",
      sourceId: "s2",
      box: 1,
      interval: 0,
      ease: 2.5,
      due: "2026-12-31",
      reps: 0,
      lapses: 0,
      profileId: "p",
    });
    const due = await dueReviewItems("german", "2026-06-01", "p");
    expect(due.map((d) => d.id)).toEqual(["a"]);
  });
});

describe("learningRepository — daily and stats", () => {
  it("stores one daily record per domain+date and one stat per period", async () => {
    await saveDaily({ domain: "dental", date: "2026-01-05", score: 3, total: 5, profileId: "p" });
    await saveDaily({ domain: "dental", date: "2026-01-05", score: 4, total: 5, profileId: "p" });
    const d = await getDaily("dental", "2026-01-05");
    expect(d?.score).toBe(4); // second save updates the same record
    expect(await db.learnDaily.count()).toBe(1);

    await saveStat({ domain: "german", periodKey: "2026-W01", metrics: { lessons: 2 }, profileId: "p" });
    const s = await getStat("german", "2026-W01");
    expect(s?.metrics.lessons).toBe(2);
  });
});
