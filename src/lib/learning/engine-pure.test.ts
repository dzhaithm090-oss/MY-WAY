import { describe, it, expect } from "vitest";
import { schedule, addDays, INITIAL_SRS } from "./srs";
import { buildRecallSession, gradeAnswer, normalizeAnswer } from "./recall";
import { dailyCards } from "./daily";
import { computeMetrics, isoWeekKey } from "./analytics";
import { comparePeriods } from "./battle";
import { buildKnowledgeMap } from "./knowledgeMap";
import { buildHistory } from "./history";
import { hashSeed, seededPick } from "./rng";
import type { RecallCard } from "./types";
import type { LearnAttempt, LearnDailyRecord } from "@/lib/db/types";

function vocabCard(id: string, group = "A1"): RecallCard {
  return { id, domain: "german", kind: "vocab", group, prompt: `p-${id}`, answer: `a-${id}` };
}
function mcqCard(id: string, group = "endo"): RecallCard {
  return {
    id,
    domain: "dental",
    kind: "mcq",
    group,
    prompt: "stem",
    answer: "Right",
    choices: [
      { text: "Right", correct: true },
      { text: "Wrong", correct: false },
    ],
  };
}
function attempt(over: Partial<LearnAttempt>): LearnAttempt {
  return {
    id: Math.random().toString(),
    profileId: "p",
    domain: "dental",
    activity: "activeRecall",
    correct: 1,
    createdAt: "2026-01-01T00:00:00.000Z",
    ...over,
  };
}

describe("srs scheduler (additive, independent)", () => {
  it("schedules a good new card one day out and grows on the next good", () => {
    const a = schedule(INITIAL_SRS, "good", "2026-01-01");
    expect(a).toMatchObject({ reps: 1, interval: 1, box: 2, due: "2026-01-02" });
    const b = schedule(a, "good", "2026-01-02");
    expect(b).toMatchObject({ reps: 2, interval: 6, due: "2026-01-08" });
  });
  it("again lapses, drops ease and is due the same day", () => {
    const n = schedule({ box: 4, interval: 10, ease: 2.5, reps: 3, lapses: 0 }, "again", "2026-03-01");
    expect(n).toMatchObject({ reps: 0, lapses: 1, interval: 0, box: 1, due: "2026-03-01" });
    expect(n.ease).toBeCloseTo(2.3, 5);
  });
  it("addDays is UTC-safe", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  });
});

describe("recall grading + session", () => {
  it("grades MCQ by the chosen option and vocab leniently", () => {
    expect(gradeAnswer(mcqCard("m1"), "right")).toBe(true);
    expect(gradeAnswer(mcqCard("m1"), "Wrong")).toBe(false);
    expect(gradeAnswer(vocabCard("v1"), "  A-V1 ")).toBe(true);
    expect(normalizeAnswer("Hallo!")).toBe("hallo");
  });
  it("puts priority (weak) cards first and caps at size", () => {
    const cards = [vocabCard("v1"), vocabCard("v2"), vocabCard("v3"), vocabCard("v4")];
    const s = buildRecallSession(cards, { size: 2, priorityIds: ["v3"], seed: "x" });
    expect(s[0].id).toBe("v3");
    expect(s.length).toBe(2);
  });
});

describe("daily challenge determinism", () => {
  it("is stable for the same domain+date", () => {
    const pool = Array.from({ length: 10 }, (_, i) => vocabCard(`v${i}`));
    const a = dailyCards(pool, "german", "2026-01-01").map((c) => c.id);
    const b = dailyCards(pool, "german", "2026-01-01").map((c) => c.id);
    expect(a).toEqual(b);
    expect(a.length).toBe(5);
  });
  it("seededPick is deterministic and hashSeed stable", () => {
    expect(hashSeed("german:2026-01-01")).toBe(hashSeed("german:2026-01-01"));
    expect(seededPick([1, 2, 3, 4], 2, "s")).toEqual(seededPick([1, 2, 3, 4], 2, "s"));
  });
});

describe("analytics + battle", () => {
  it("computes accuracy and best daily score", () => {
    const attempts: LearnAttempt[] = [attempt({ correct: 1 }), attempt({ correct: 0 }), attempt({ correct: 1 })];
    const daily: LearnDailyRecord[] = [
      { id: "d1", profileId: "p", domain: "dental", date: "2026-01-01", score: 3, total: 5, completedAt: "x", createdAt: "x", updatedAt: "x" },
    ];
    const m = computeMetrics(attempts, daily);
    expect(m.attempts).toBe(3);
    expect(m.correct).toBe(2);
    expect(m.accuracy).toBeCloseTo(2 / 3, 5);
    expect(m.dailyCompleted).toBe(1);
    expect(m.dailyBestScore).toBe(0.6);
  });
  it("isoWeekKey returns W01 for 2026-01-01", () => {
    expect(isoWeekKey("2026-01-01")).toBe("2026-W01");
  });
  it("comparePeriods marks improvement", () => {
    const cur = computeMetrics([attempt({ correct: 1 }), attempt({ correct: 1 })], []);
    const prev = computeMetrics([attempt({ correct: 0 })], []);
    const res = comparePeriods(cur, prev);
    expect(res.summary).toBe("up");
    expect(res.improvedCount).toBeGreaterThan(0);
  });
});

describe("knowledge map + history", () => {
  it("builds nodes per group with mastery state from attempts", () => {
    const cards = [mcqCard("dental:mcq:q1", "endo"), mcqCard("dental:mcq:q2", "perio")];
    const attempts: LearnAttempt[] = [
      attempt({ sourceId: "dental:mcq:q1", correct: 1 }),
      attempt({ sourceId: "dental:mcq:q1", correct: 1 }),
    ];
    const map = buildKnowledgeMap("dental", cards, attempts);
    const endo = map.nodes.find((n) => n.group === "endo");
    const perio = map.nodes.find((n) => n.group === "perio");
    expect(endo).toMatchObject({ cardCount: 1, attempted: 2, accuracy: 1, state: "mastered" });
    expect(perio).toMatchObject({ attempted: 0, state: "untouched" });
  });
  it("orders history newest first", () => {
    const attempts: LearnAttempt[] = [
      attempt({ createdAt: "2026-01-01T00:00:00.000Z" }),
      attempt({ createdAt: "2026-02-01T00:00:00.000Z" }),
    ];
    const h = buildHistory(attempts, []);
    expect(h[0].at).toBe("2026-02-01T00:00:00.000Z");
  });
});
