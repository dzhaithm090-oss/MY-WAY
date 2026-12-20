import { describe, it, expect } from "vitest";
import { review, intervalForBox, MAX_BOX, SRS_INTERVALS } from "./srs";

describe("spaced repetition (Leitner)", () => {
  it("promotes one box on a correct answer", () => {
    expect(review(1, true)).toEqual({ box: 2, intervalDays: SRS_INTERVALS[1] });
    expect(review(3, true)).toEqual({ box: 4, intervalDays: SRS_INTERVALS[3] });
  });

  it("caps at the max box", () => {
    const r = review(MAX_BOX, true);
    expect(r.box).toBe(MAX_BOX);
    expect(r.intervalDays).toBe(SRS_INTERVALS[MAX_BOX - 1]);
  });

  it("drops back to box 1 on a wrong answer", () => {
    expect(review(4, false)).toEqual({ box: 1, intervalDays: SRS_INTERVALS[0] });
    expect(review(1, false)).toEqual({ box: 1, intervalDays: SRS_INTERVALS[0] });
  });

  it("normalizes bad box input", () => {
    expect(review(0, true).box).toBe(2);
    expect(review(99, false).box).toBe(1);
    expect(intervalForBox(0)).toBe(SRS_INTERVALS[0]);
    expect(intervalForBox(999)).toBe(SRS_INTERVALS[MAX_BOX - 1]);
  });
});
