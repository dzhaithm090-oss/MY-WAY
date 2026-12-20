import { describe, it, expect } from "vitest";
import { toSnapshot, restoreState, parseSnapshot, type PersistedTimer } from "./persistence";
import type { PomodoroState } from "./pomodoro";

const runningFocus: PomodoroState = {
  phase: "focus",
  running: true,
  remaining: 1000,
  completedFocus: 1,
};

describe("focus timer persistence", () => {
  it("round-trips a snapshot", () => {
    const snap = toSnapshot(runningFocus, "2026-12-18T10:00:00.000Z", 1_000_000);
    expect(snap).toEqual({
      phase: "focus",
      running: true,
      remaining: 1000,
      completedFocus: 1,
      phaseStart: "2026-12-18T10:00:00.000Z",
      savedAt: 1_000_000,
    });
  });

  it("subtracts elapsed wall-clock time when restoring a RUNNING timer", () => {
    const snap = toSnapshot(runningFocus, null, 1_000_000);
    // 30 seconds passed while the page was away
    const restored = restoreState(snap, 1_000_000 + 30_000);
    expect(restored.remaining).toBe(970);
    expect(restored.running).toBe(true);
    expect(restored.phase).toBe("focus");
  });

  it("does not change a PAUSED timer on restore", () => {
    const paused: PomodoroState = { ...runningFocus, running: false };
    const snap = toSnapshot(paused, null, 1_000_000);
    const restored = restoreState(snap, 1_000_000 + 999_999);
    expect(restored.remaining).toBe(1000);
  });

  it("clamps remaining at zero when more time elapsed than was left", () => {
    const snap = toSnapshot(runningFocus, null, 0);
    const restored = restoreState(snap, 5_000_000); // way past
    expect(restored.remaining).toBe(0);
  });

  it("parses a valid stored snapshot and rejects malformed ones", () => {
    const valid: PersistedTimer = {
      phase: "shortBreak",
      running: false,
      remaining: 120,
      completedFocus: 2,
      phaseStart: null,
      savedAt: 42,
    };
    expect(parseSnapshot(JSON.stringify(valid))).toEqual(valid);
    expect(parseSnapshot(null)).toBeNull();
    expect(parseSnapshot("not json")).toBeNull();
    expect(parseSnapshot(JSON.stringify({ phase: "bogus" }))).toBeNull();
  });
});
