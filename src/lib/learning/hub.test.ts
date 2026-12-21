import { describe, it, expect, beforeEach } from "vitest";
import { db } from "@/lib/db/database";
import * as engine from "./service";
import { getCards } from "./sources";
import type { GermanMistake, DentalItem } from "@/lib/db/types";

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
    db.outbox.clear(),
  ]);
  await db.germanMistakes.add({ id: "gm1" } as unknown as GermanMistake);
  await db.dentalItems.add({ id: "di1" } as unknown as DentalItem);
});

describe("hubSummary (Learning Hub data layer)", () => {
  it("reports real, per-domain figures and reflects activity", async () => {
    const empty = await engine.hubSummary("dental", "fr", TODAY);
    expect(empty.attempts).toBe(0);
    expect(empty.due).toBe(0);
    expect(empty.weak).toBe(0);
    expect(empty.dailyDone).toBe(false);
    expect(empty.totalCards).toBeGreaterThan(0);

    const card = getCards("dental", "fr")[0];
    await engine.recordRecall("dental", "fr", card.id, "wrong", TODAY);

    const after = await engine.hubSummary("dental", "fr", TODAY);
    expect(after.attempts).toBe(1);
    expect(after.weak).toBe(1);
    expect(after.due).toBe(1);

    // Academy stores + outbox untouched.
    expect(await db.germanMistakes.count()).toBe(1);
    expect(await db.dentalItems.count()).toBe(1);
    expect(await db.outbox.count()).toBe(0);
  });

  it("keeps domains separate in the summary", async () => {
    const card = getCards("german", "fr")[0];
    await engine.recordRecall("german", "fr", card.id, "wrong", TODAY);
    expect((await engine.hubSummary("german", "fr", TODAY)).weak).toBe(1);
    expect((await engine.hubSummary("dental", "fr", TODAY)).weak).toBe(0);
  });
});

describe("mistakeCards + daily submit", () => {
  it("returns weak-point cards and marks the daily as done", async () => {
    const card = getCards("dental", "fr")[0];
    await engine.recordRecall("dental", "fr", card.id, "wrong", TODAY);
    const weak = await engine.mistakeCards("dental", "fr");
    expect(weak.map((c) => c.id)).toContain(card.id);

    await engine.submitDaily("dental", TODAY, 3, 5);
    const sum = await engine.hubSummary("dental", "fr", TODAY);
    expect(sum.dailyDone).toBe(true);
  });
});
