/**
 * Shared, timestamp-based single-phase countdown — pure, no React, no timers,
 * fully unit-testable. It is the common, reliable time core used by simple
 * timers (e.g. the Fitness rest timer). The Pomodoro has its own multi-phase
 * state machine (lib/focus) built on the SAME principle: time is derived from
 * an absolute end timestamp, never from accumulated 1-second ticks, so
 * app-switching, screen-off, throttled background tabs, reloads and full
 * restarts all stay accurate.
 */

export interface CountdownSnapshot {
  /** Epoch ms when the countdown ends while running; null when paused/idle. */
  endsAt: number | null;
  running: boolean;
  /** Configured length in seconds (so a reset/restore knows the full value). */
  duration: number;
  /** Authoritative seconds left when paused/idle (ignored while running). */
  remaining: number;
  /** When this snapshot was written (epoch ms). */
  savedAt: number;
}

/** Seconds left, derived from the wall clock while running, else the paused value. */
export function remainingFrom(
  endsAt: number | null,
  pausedRemaining: number,
  running: boolean,
  now: number,
): number {
  if (running && endsAt != null) return Math.max(0, Math.ceil((endsAt - now) / 1000));
  return Math.max(0, Math.floor(pausedRemaining));
}

export interface RestoredCountdown {
  running: boolean;
  endsAt: number | null;
  remaining: number;
  duration: number;
  /** True when the countdown finished while the app was away. */
  elapsedWhileAway: boolean;
}

/**
 * Rebuild a countdown after a reload / reopen. A running countdown is measured
 * against the real clock `now`: if its end has passed it is reported finished
 * (remaining 0, not running) so the UI can show the completed state and fire
 * the end cue exactly once.
 */
export function restore(snap: CountdownSnapshot, now: number): RestoredCountdown {
  if (snap.running && snap.endsAt != null) {
    const remaining = Math.max(0, Math.ceil((snap.endsAt - now) / 1000));
    if (remaining <= 0) {
      return { running: false, endsAt: null, remaining: 0, duration: snap.duration, elapsedWhileAway: true };
    }
    return { running: true, endsAt: snap.endsAt, remaining, duration: snap.duration, elapsedWhileAway: false };
  }
  return {
    running: false,
    endsAt: null,
    remaining: Math.max(0, Math.floor(snap.remaining)),
    duration: snap.duration,
    elapsedWhileAway: false,
  };
}

/** Parse a stored snapshot defensively (returns null on anything malformed). */
export function parseSnapshot(raw: string | null): CountdownSnapshot | null {
  if (!raw) return null;
  try {
    const o = JSON.parse(raw) as Partial<CountdownSnapshot>;
    if (
      (o.endsAt === null || typeof o.endsAt === "number") &&
      typeof o.running === "boolean" &&
      typeof o.duration === "number" &&
      typeof o.remaining === "number" &&
      typeof o.savedAt === "number"
    ) {
      return {
        endsAt: o.endsAt ?? null,
        running: o.running,
        duration: o.duration,
        remaining: o.remaining,
        savedAt: o.savedAt,
      };
    }
  } catch {
    /* ignore malformed */
  }
  return null;
}

/** mm:ss, always Western digits, zero-padded. */
export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
