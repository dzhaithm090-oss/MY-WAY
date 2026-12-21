import { describe, it, expect, beforeEach } from "vitest";
import { db } from "@/lib/db/database";
import * as engine from "./service";
import { getCards } from "./sources";
import { readExistingGermanMistakes, weakPoints } from "./mistakes";
import type { GermanMistake, DentalItem, GermanVocabProgress } from "@/lib/db/types";

const TODAY = "2026-06-15";

beforeEach(async () => {
  await Promise.all([
    db.learnAttempts.clear(),
    db.learnMistakes.clear(),
    db.learnReviewItems.clear(),
    db.learnDaily.clear(),
    db.learnStats.clear(),
    db.germanMistakes.clear(),
    db.dentalItems.clear(),
    db.germanVocabProgress.clear(),
    db.outbox.clear(),
  ]);
  // Representative EXISTING academy data that must never change.
  await db.germanMistakes.add({
    id: "gm1",
    lessonId: "L1",
    itemId: "i1",
    promptDe: "das Haus",
    givenAnswer: "car",
    correctAnswer: "house",
    resolved: 0,
    clearedCount: 0,
    createdAt: "x",
    updatedAt: "x",
  } as GermanMistake);
  await db.dentalItems.add({ id: "di1" } as unknown as DentalItem);
  await db.germanVocabProgress.add({ id: "v1", box: 2, due: "2026-01-01" } as unknown as GermanVocabProgress);
});

async function academyUntouched() {
  expect(await db.germanMistakes.count()).toBe(1);
  expect(await db.dentalItems.count()).toBe(1);
  expect(await db.germanVocabProgress.get("v1")).toMatchObject({ box: 2 });
  expect(await db.outbox.count()).toBe(0);
}

describe("recordRecall", () => {
  it("records a correct attempt and schedules a review, writing only isolated tables", async () => {
    const card = getCards("dental", "fr")[0];
    const res = await engine.recordRecall("dental", "fr", card.id, card.answer, TODAY);
    expect(res.correct).toBe(true);
    expect((await db.learnAttempts.toArray()).length).toBe(1);
    expect(await db.learnReviewItems.get(`dental:${card.id}`)).toBeTruthy();
    expect(await db.learnMistakes.count()).toBe(0);
    await academyUntouched();
  });

  it("logs a mistake with an incrementing counter on a wrong answer", async () => {
    const card = getCards("dental", "fr")[0];
    await engine.recordRecall("dental", "fr", card.id, "definitely wrong", TODAY);
    await engine.recordRecall("dental", "fr", card.id, "still wrong", TODAY);
    const m = await db.learnMistakes.get(`dental:${card.id}`);
    expect(m?.timesWrong).toBe(2);
    expect((await weakPoints("dental")).length).toBe(1);
    // The review item should have lapsed back to box 1 (two "again"s).
    expect((await db.learnReviewItems.get(`dental:${card.id}`))?.box).toBe(1);
    await academyUntouched();
  });
});

describe("domain separation", () => {
  it("keeps German and Dental engine data apart", async () => {
    const g = getCards("german", "fr")[0];
    const d = getCards("dental", "fr")[0];
    await engine.recordRecall("german", "fr", g.id, g.answer, TODAY);
    await engine.recordRecall("dental", "fr", d.id, "wrong", TODAY);
    expect((await engine.metrics("german")).attempts).toBe(1);
    expect((await engine.metrics("dental")).attempts).toBe(1);
    expect((await weakPoints("german")).length).toBe(0);
    expect((await weakPoints("dental")).length).toBe(1);
  });
});

describe("review queue + daily + battle + knowledge map", () => {
  it("surfaces due reviews, saves daily results and computes analytics", async () => {
    const card = getCards("dental", "fr")[0];
    // A wrong answer makes the card due today.
    await engine.recordRecall("dental", "fr", card.id, "wrong", TODAY);
    expect(await engine.dueCount("dental", TODAY)).toBe(1);
    const queue = await engine.reviewQueue("dental", "fr", TODAY);
    expect(queue.map((c) => c.id)).toContain(card.id);

    const plan = engine.dailyPlan("dental", "fr", TODAY, 3);
    expect(plan.length).toBe(3);
    await engine.submitDaily("dental", TODAY, 2, 3);
    expect((await engine.metrics("dental")).dailyCompleted).toBe(1);

    await engine.snapshotStats("dental", TODAY);
    expect(await db.learnStats.count()).toBe(1);

    const battle = await engine.studyBattle("dental", TODAY);
    expect(battle.deltas.length).toBeGreaterThan(0);

    const map = await engine.knowledgeMap("dental", "fr");
    expect(map.domain).toBe("dental");
    expect(map.nodes.length).toBeGreaterThan(0);
    await academyUntouched();
  });
});

describe("mistakes bridge (read-only over existing academy data)", () => {
  it("projects existing German mistakes without modifying them", async () => {
    const views = await readExistingGermanMistakes();
    expect(views).toHaveLength(1);
    expect(views[0]).toMatchObject({ origin: "academy", question: "das Haus", correct: "house" });
    // Original record is byte-for-byte intact.
    expect(await db.germanMistakes.get("gm1")).toMatchObject({
      givenAnswer: "car",
      resolved: 0,
      clearedCount: 0,
    });
  });
});
