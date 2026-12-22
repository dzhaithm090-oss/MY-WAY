import { describe, it, expect } from "vitest";
import { remainingFrom, restore, parseSnapshot, formatClock, type CountdownSnapshot } from "./countdown";

const T0 = 1_000_000_000_000;

describe("remainingFrom", () => {
  it("derives seconds left from the wall clock while running (Test A: 60s, away 30s → ~30s)", () => {
    const endsAt = T0 + 60_000;
    expect(remainingFrom(endsAt, 60, true, T0)).toBe(60);
    expect(remainingFrom(endsAt, 60, true, T0 + 30_000)).toBe(30);
    expect(remainingFrom(endsAt, 60, true, T0 + 60_000)).toBe(0);
    expect(remainingFrom(endsAt, 60, true, T0 + 90_000)).toBe(0); // never negative
  });

  it("uses the stored paused value when not running", () => {
    expect(remainingFrom(null, 42, false, T0)).toBe(42);
  });
});

describe("restore (reopen / reload)", () => {
  const snap = (over: Partial<CountdownSnapshot>): CountdownSnapshot => ({
    endsAt: T0 + 60_000,
    running: true,
    duration: 60,
    remaining: 60,
    savedAt: T0,
    ...over,
  });

  it("keeps a running timer and catches up elapsed time (Test D: still counting)", () => {
    const r = restore(snap({}), T0 + 40_000);
    expect(r.running).toBe(true);
    expect(r.remaining).toBe(20);
    expect(r.endsAt).toBe(T0 + 60_000);
    expect(r.elapsedWhileAway).toBe(false);
  });

  it("reports finished when the end passed while away (Test D: finished state)", () => {
    const r = restore(snap({}), T0 + 75_000);
    expect(r.running).toBe(false);
    expect(r.remaining).toBe(0);
    expect(r.endsAt).toBeNull();
    expect(r.elapsedWhileAway).toBe(true);
  });

  it("restores a paused timer at its stored remaining", () => {
    const r = restore(snap({ running: false, endsAt: null, remaining: 25 }), T0 + 999_999);
    expect(r.running).toBe(false);
    expect(r.remaining).toBe(25);
    expect(r.elapsedWhileAway).toBe(false);
  });
});

describe("parseSnapshot", () => {
  it("round-trips a valid snapshot and rejects malformed input", () => {
    const s: CountdownSnapshot = { endsAt: T0 + 1000, running: true, duration: 90, remaining: 88, savedAt: T0 };
    expect(parseSnapshot(JSON.stringify(s))).toEqual(s);
    expect(parseSnapshot(null)).toBeNull();
    expect(parseSnapshot("not json")).toBeNull();
    expect(parseSnapshot(JSON.stringify({ running: true }))).toBeNull();
  });
});

describe("formatClock", () => {
  it("formats mm:ss and clamps negatives", () => {
    expect(formatClock(90)).toBe("01:30");
    expect(formatClock(0)).toBe("00:00");
    expect(formatClock(-5)).toBe("00:00");
    expect(formatClock(3599)).toBe("59:59");
  });
});
