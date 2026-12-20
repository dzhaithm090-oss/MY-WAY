import { describe, it, expect } from "vitest";
import {
  DEFAULT_SETTINGS,
  normalizeSettings,
  phaseSeconds,
  initialState,
  start,
  pause,
  reset,
  tick,
  isElapsed,
  advance,
  formatClock,
  type PomodoroState,
} from "./pomodoro";

const S = DEFAULT_SETTINGS;

describe("pomodoro durations", () => {
  it("maps each phase to its configured seconds", () => {
    expect(phaseSeconds("focus", S)).toBe(25 * 60);
    expect(phaseSeconds("shortBreak", S)).toBe(5 * 60);
    expect(phaseSeconds("longBreak", S)).toBe(15 * 60);
  });

  it("starts paused on a full focus phase", () => {
    expect(initialState(S)).toEqual({
      phase: "focus",
      running: false,
      remaining: 1500,
      completedFocus: 0,
    });
  });
});

describe("controls", () => {
  it("start / pause toggle running without touching the clock", () => {
    const s0 = initialState(S);
    expect(start(s0).running).toBe(true);
    expect(start(s0).remaining).toBe(s0.remaining);
    expect(pause(start(s0)).running).toBe(false);
  });

  it("reset returns to a fresh paused focus phase", () => {
    const dirty: PomodoroState = { phase: "longBreak", running: true, remaining: 3, completedFocus: 7 };
    expect(reset(S)).toEqual(initialState(S));
    expect(reset(S)).not.toEqual(dirty);
  });
});

describe("tick", () => {
  it("decrements only while running with time left", () => {
    const running = start(initialState(S));
    expect(tick(running).remaining).toBe(1499);
    expect(tick(pause(running)).remaining).toBe(1500); // paused: unchanged
  });

  it("never goes below zero", () => {
    const atZero: PomodoroState = { phase: "focus", running: true, remaining: 0, completedFocus: 0 };
    expect(tick(atZero).remaining).toBe(0);
    expect(isElapsed(atZero)).toBe(true);
  });
});

describe("advance (auto-transition)", () => {
  it("focus -> short break, flagging a completed focus", () => {
    const s: PomodoroState = { phase: "focus", running: true, remaining: 0, completedFocus: 0 };
    const { next, focusCompleted } = advance(s, S);
    expect(focusCompleted).toBe(true);
    expect(next.phase).toBe("shortBreak");
    expect(next.completedFocus).toBe(1);
    expect(next.remaining).toBe(300);
    expect(next.running).toBe(true); // autoStartNext default
  });

  it("gives a long break after every Nth focus", () => {
    const s: PomodoroState = { phase: "focus", running: true, remaining: 0, completedFocus: 3 };
    const { next } = advance(s, S); // 4th focus completes
    expect(next.completedFocus).toBe(4);
    expect(next.phase).toBe("longBreak");
  });

  it("break -> focus, not flagged as a completed focus", () => {
    const s: PomodoroState = { phase: "shortBreak", running: true, remaining: 0, completedFocus: 1 };
    const { next, focusCompleted } = advance(s, S);
    expect(focusCompleted).toBe(false);
    expect(next.phase).toBe("focus");
    expect(next.completedFocus).toBe(1);
  });

  it("respects autoStartNext = false", () => {
    const s: PomodoroState = { phase: "focus", running: true, remaining: 0, completedFocus: 0 };
    const { next } = advance(s, { ...S, autoStartNext: false });
    expect(next.running).toBe(false);
  });
});

describe("normalizeSettings", () => {
  it("clamps out-of-range values", () => {
    const n = normalizeSettings({
      focusMinutes: 0,
      shortBreakMinutes: 999,
      longBreakMinutes: -5,
      longBreakEvery: 0,
      autoStartNext: true,
      sound: false,
    });
    expect(n.focusMinutes).toBe(1);
    expect(n.shortBreakMinutes).toBe(60);
    expect(n.longBreakMinutes).toBe(1);
    expect(n.longBreakEvery).toBe(1);
    expect(n.sound).toBe(false);
  });

  it("defaults sound to true when missing", () => {
    const n = normalizeSettings({ ...DEFAULT_SETTINGS, sound: undefined as unknown as boolean });
    expect(n.sound).toBe(true);
  });
});

describe("formatClock", () => {
  it("formats mm:ss zero-padded, Western digits", () => {
    expect(formatClock(1500)).toBe("25:00");
    expect(formatClock(65)).toBe("01:05");
    expect(formatClock(0)).toBe("00:00");
    expect(formatClock(-10)).toBe("00:00");
  });
});
