import { describe, it, expect, beforeEach } from "vitest";
import { engine } from "./index";
import { db } from "@/lib/db/database";

async function clearLearn() {
  await Promise.all([
    db.table("learnAttempts").clear(),
    db.table("learnReviewItems").clear(),
    db.table("learnMistakes").clear(),
  ]);
}

beforeEach(clearLearn);

describe("recallSession kind filter", () => {
  it("returns only listening cards when kind=listening", async () => {
    const cards = await engine.recallSession("german", "fr", { size: 8, kind: "listening" });
    expect(cards.length).toBeGreaterThan(0);
    expect(cards.every((c) => c.kind === "listening")).toBe(true);
  });

  it("returns only imageVocab cards when kind=imageVocab", async () => {
    const cards = await engine.recallSession("german", "ar", { size: 8, kind: "imageVocab" });
    expect(cards.length).toBeGreaterThan(0);
    expect(cards.every((c) => c.kind === "imageVocab")).toBe(true);
  });
});

describe("recordActivity", () => {
  it("persists a real attempt that flows into metrics", async () => {
    await engine.recordActivity("dental", "treatmentPlan", "case-pulpite", true);
    await engine.recordActivity("dental", "imageQuiz", "fdi-36", false);
    const m = await engine.metrics("dental");
    expect(m.attempts).toBe(2);
    expect(m.correct).toBe(1);
  });

  it("keeps dental activity out of the german domain", async () => {
    await engine.recordActivity("dental", "imageQuiz", "fdi-11", true);
    const g = await engine.metrics("german");
    expect(g.attempts).toBe(0);
  });
});
