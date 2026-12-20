import type { FocusPhase } from "@/lib/db/types";

/**
 * Pure Pomodoro state machine — no React, no timers, fully testable.
 * The UI (FocusProvider) owns the 1s interval and persistence; this module
 * owns only the transitions, so the behaviour can be unit-tested deterministically.
 */

export interface PomodoroSettings {
  focusMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  /** A long break replaces the short one after this many focus phases. */
  longBreakEvery: number;
  /** Automatically start the next phase when one finishes. */
  autoStartNext: boolean;
  /** Play an optional chime when a phase ends. */
  sound: boolean;
}

export const DEFAULT_SETTINGS: PomodoroSettings = {
  focusMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  longBreakEvery: 4,
  autoStartNext: true,
  sound: true,
};

/** Clamp user-entered settings to sane bounds. */
export function normalizeSettings(s: PomodoroSettings): PomodoroSettings {
  const clamp = (v: number, min: number, max: number) =>
    Math.min(max, Math.max(min, Math.round(Number.isFinite(v) ? v : min)));
  return {
    focusMinutes: clamp(s.focusMinutes, 1, 120),
    shortBreakMinutes: clamp(s.shortBreakMinutes, 1, 60),
    longBreakMinutes: clamp(s.longBreakMinutes, 1, 60),
    longBreakEvery: clamp(s.longBreakEvery, 1, 12),
    autoStartNext: Boolean(s.autoStartNext),
    sound: s.sound === undefined ? true : Boolean(s.sound),
  };
}

export interface PomodoroState {
  phase: FocusPhase;
  running: boolean;
  /** Seconds left in the current phase. */
  remaining: number;
  /** Focus phases completed in the current cycle (for the long-break rule). */
  completedFocus: number;
}

export function phaseSeconds(phase: FocusPhase, s: PomodoroSettings): number {
  switch (phase) {
    case "focus":
      return s.focusMinutes * 60;
    case "shortBreak":
      return s.shortBreakMinutes * 60;
    case "longBreak":
      return s.longBreakMinutes * 60;
  }
}

export function initialState(s: PomodoroSettings): PomodoroState {
  return {
    phase: "focus",
    running: false,
    remaining: phaseSeconds("focus", s),
    completedFocus: 0,
  };
}

export function start(state: PomodoroState): PomodoroState {
  return { ...state, running: true };
}

export function pause(state: PomodoroState): PomodoroState {
  return { ...state, running: false };
}

/** Full reset back to a fresh, paused focus phase. */
export function reset(s: PomodoroSettings): PomodoroState {
  return initialState(s);
}

/** One second elapses. No-op unless running with time remaining. */
export function tick(state: PomodoroState): PomodoroState {
  if (!state.running || state.remaining <= 0) return state;
  return { ...state, remaining: state.remaining - 1 };
}

export function isElapsed(state: PomodoroState): boolean {
  return state.remaining <= 0;
}

/**
 * Move to the next phase. focus → short/long break (long every Nth focus),
 * break → focus. Returns whether a FOCUS phase just completed (for logging).
 */
export function advance(
  state: PomodoroState,
  s: PomodoroSettings,
): { next: PomodoroState; focusCompleted: boolean } {
  const focusCompleted = state.phase === "focus";
  let completedFocus = state.completedFocus;
  let phase: FocusPhase;

  if (state.phase === "focus") {
    completedFocus += 1;
    phase = completedFocus % s.longBreakEvery === 0 ? "longBreak" : "shortBreak";
  } else {
    phase = "focus";
  }

  return {
    next: {
      phase,
      running: s.autoStartNext,
      remaining: phaseSeconds(phase, s),
      completedFocus,
    },
    focusCompleted,
  };
}

/** Human mm:ss (always Western digits, zero-padded). */
export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(safe / 60);
  const sec = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}
