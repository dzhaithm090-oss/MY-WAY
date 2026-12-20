import type { PomodoroState } from "./pomodoro";
import type { FocusPhase } from "@/lib/db/types";

/**
 * Pure (de)serialization for the live Pomodoro timer, so a running session
 * survives a full page reload. We store it in localStorage (a suitable
 * synchronous store for per-second state, avoiding IndexedDB write thrashing),
 * keyed with a `savedAt` timestamp so we can recompute the remaining time
 * against the wall clock after the page was away.
 */
export const TIMER_STORAGE_KEY = "mavie.focus.timer";

export interface PersistedTimer {
  phase: FocusPhase;
  running: boolean;
  remaining: number;
  completedFocus: number;
  phaseStart: string | null;
  savedAt: number; // epoch ms
}

export function toSnapshot(
  state: PomodoroState,
  phaseStart: string | null,
  now: number,
): PersistedTimer {
  return {
    phase: state.phase,
    running: state.running,
    remaining: state.remaining,
    completedFocus: state.completedFocus,
    phaseStart,
    savedAt: now,
  };
}

/**
 * Rebuild the timer state after a reload. If it was running, subtract the
 * wall-clock seconds that elapsed while the page was gone (clamped at 0 — the
 * normal completion effect then advances the phase on mount).
 */
export function restoreState(snap: PersistedTimer, now: number): PomodoroState {
  let remaining = snap.remaining;
  if (snap.running) {
    const elapsed = Math.floor((now - snap.savedAt) / 1000);
    remaining = Math.max(0, snap.remaining - elapsed);
  }
  return {
    phase: snap.phase,
    running: snap.running,
    remaining,
    completedFocus: snap.completedFocus,
  };
}

/** Parse a stored snapshot defensively (returns null on anything malformed). */
export function parseSnapshot(raw: string | null): PersistedTimer | null {
  if (!raw) return null;
  try {
    const o = JSON.parse(raw) as Partial<PersistedTimer>;
    if (
      (o.phase === "focus" || o.phase === "shortBreak" || o.phase === "longBreak") &&
      typeof o.running === "boolean" &&
      typeof o.remaining === "number" &&
      typeof o.completedFocus === "number" &&
      typeof o.savedAt === "number"
    ) {
      return {
        phase: o.phase,
        running: o.running,
        remaining: o.remaining,
        completedFocus: o.completedFocus,
        phaseStart: typeof o.phaseStart === "string" ? o.phaseStart : null,
        savedAt: o.savedAt,
      };
    }
  } catch {
    /* ignore */
  }
  return null;
}
