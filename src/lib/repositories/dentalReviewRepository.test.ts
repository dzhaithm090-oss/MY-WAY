import { describe, it, expect } from "vitest";
import { schedule, revisionStats, dueCardIds } from "./dentalReviewRepository";
import type { DentalCardReview } from "@/lib/db/types";

const base = { interval: 0, ease: 2.5, reps: 0, lapses: 0 };

function review(itemId: string, over: Partial<DentalCardReview>): DentalCardReview {
  return {
    id: itemId,
    profileId: "p",
    itemId,
    due: "2026-01-01",
    interval: 1,
    ease: 2.5,
    reps: 1,
    lapses: 0,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    ...over,
  };
}

describe("schedule (SM-2-lite)", () => {
  it("good on a new card schedules one day out", () => {
    const n = schedule(base, "good", "2026-01-01");
    expect(n.interval).toBe(1);
    expect(n.reps).toBe(1);
    expect(n.due).toBe("2026-01-02");
  });

  it("again resets reps, counts a lapse, lowers ease and is due the same day", () => {
    const n = schedule({ interval: 10, ease: 2.5, reps: 3, lapses: 0 }, "again", "2026-01-01");
    expect(n.reps).toBe(0);
    expect(n.lapses).toBe(1);
    expect(n.ease).toBeCloseTo(2.3, 5);
    expect(n.interval).toBe(0);
    expect(n.due).toBe("2026-01-01");
  });

  it("easy grows the interval faster than good and raises ease", () => {
    const good = schedule({ interval: 5, ease: 2.5, reps: 2, lapses: 0 }, "good", "2026-01-01");
    const easy = schedule({ interval: 5, ease: 2.5, reps: 2, lapses: 0 }, "easy", "2026-01-01");
    expect(easy.interval).toBeGreaterThan(good.interval);
    expect(easy.ease).toBeGreaterThan(2.5);
  });

  it("clamps ease to the [1.3, 3.0] range", () => {
    let e = { interval: 1, ease: 1.3, reps: 0, lapses: 0 };
    for (let i = 0; i < 5; i++) e = { ...e, ease: schedule(e, "again", "2026-01-01").ease };
    expect(e.ease).toBeGreaterThanOrEqual(1.3);
  });
});

describe("revisionStats & dueCardIds", () => {
  const ids = ["a", "b", "c", "d"];
  const reviews = new Map<string, DentalCardReview>([
    ["b", review("b", { due: "2025-12-31" })], // overdue
    ["c", review("c", { due: "2026-01-05" })], // future
    ["d", review("d", { due: "2026-01-01", lapses: 3, lastRated: "2026-01-01" })], // due + weak + reviewed
  ]);

  it("counts new, due, weak and reviewed-today correctly", () => {
    const s = revisionStats(ids, reviews, "2026-01-01");
    expect(s.total).toBe(4);
    expect(s.newCards).toBe(1); // "a" has no review
    expect(s.due).toBe(3); // a (new) + b (overdue) + d (due today)
    expect(s.weak).toBe(1); // d
    expect(s.reviewedToday).toBe(1); // d
  });

  it("queues new cards first, then the most overdue", () => {
    const q = dueCardIds(ids, reviews, "2026-01-01");
    expect(q[0]).toBe("a"); // new card first
    expect(q).not.toContain("c"); // future card excluded
    expect(q).toContain("b");
    expect(q).toContain("d");
  });
});
