"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  parseSnapshot,
  remainingFrom,
  restore,
  type CountdownSnapshot,
} from "@/lib/timers/countdown";

export interface UseCountdown {
  /** Seconds left (derived from the wall clock while running). */
  secondsLeft: number;
  running: boolean;
  /** Configured length in seconds. */
  duration: number;
  start: () => void;
  pause: () => void;
  reset: () => void;
  setDuration: (d: number) => void;
}

export interface CountdownOptions {
  /** localStorage key so a running countdown survives reload/reopen. */
  storageKey: string;
  defaultDuration: number;
  minDuration?: number;
  maxDuration?: number;
  /** Fired exactly once when the countdown reaches zero (on-screen or on return). */
  onComplete?: () => void;
  /** Fired when a run starts, with its absolute end time (to schedule a notification). */
  onStart?: (endsAt: number, duration: number) => void;
  /** Fired when a run is paused or reset before completing (to cancel a notification). */
  onCancel?: () => void;
}

/**
 * Reliable single-phase countdown hook. Time is derived from an absolute end
 * timestamp, never from accumulated ticks, so it stays correct across
 * app-switching, screen-off, throttled background tabs, reloads and reopens.
 * The 1-second interval and the visibility/focus/pageshow listeners only RESYNC
 * against the wall clock; they never drive the countdown. `onComplete` fires
 * once per run (guarded), including when the timer finished while the app was
 * away. State persists to localStorage under `storageKey`.
 */
export function useCountdown(opts: CountdownOptions): UseCountdown {
  const { storageKey, defaultDuration, minDuration = 1, maxDuration = 86_400 } = opts;

  const clampDur = useCallback(
    (v: number) => Math.max(minDuration, Math.min(maxDuration, Math.round(Number.isFinite(v) ? v : minDuration))),
    [minDuration, maxDuration],
  );

  const [duration, setDurationState] = useState(() => clampDur(defaultDuration));
  const [running, setRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(() => clampDur(defaultDuration));

  const endsAtRef = useRef<number | null>(null);
  const remainingRef = useRef<number>(secondsLeft);
  const runningRef = useRef<boolean>(false);
  const durationRef = useRef<number>(duration);
  const completedRef = useRef<boolean>(false); // guards one-shot onComplete per run

  // Keep latest callbacks without re-subscribing effects.
  const cbRef = useRef(opts);
  useEffect(() => {
    cbRef.current = opts;
  });

  const persist = useCallback(() => {
    if (typeof window === "undefined") return;
    const snap: CountdownSnapshot = {
      endsAt: endsAtRef.current,
      running: runningRef.current,
      duration: durationRef.current,
      remaining: remainingRef.current,
      savedAt: Date.now(),
    };
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(snap));
    } catch {
      /* ignore quota/unavailable */
    }
  }, [storageKey]);

  const apply = useCallback((next: { running: boolean; remaining: number }) => {
    runningRef.current = next.running;
    remainingRef.current = next.remaining;
    setRunning(next.running);
    setSecondsLeft(next.remaining);
  }, []);

  const syncNow = useCallback(
    (now: number) => {
      if (!runningRef.current || endsAtRef.current == null) return;
      const remaining = remainingFrom(endsAtRef.current, remainingRef.current, true, now);
      if (remaining > 0) {
        if (remaining !== remainingRef.current) apply({ running: true, remaining });
        return;
      }
      // Reached zero.
      endsAtRef.current = null;
      apply({ running: false, remaining: 0 });
      persist();
      if (!completedRef.current) {
        completedRef.current = true;
        cbRef.current.onComplete?.();
      }
    },
    [apply, persist],
  );

  // Hydrate once from storage, catching up time that passed while away.
  useEffect(() => {
    const snap = parseSnapshot(window.localStorage.getItem(storageKey));
    if (!snap) return;
    const r = restore(snap, Date.now());
    durationRef.current = r.duration;
    endsAtRef.current = r.endsAt;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from storage
    setDurationState(r.duration);
    apply({ running: r.running, remaining: r.remaining });
    if (r.elapsedWhileAway && !completedRef.current) {
      completedRef.current = true;
      cbRef.current.onComplete?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 1-second RESYNC while running (not a countdown driver).
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => syncNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [running, syncNow]);

  // Resync on return to the foreground.
  useEffect(() => {
    const wake = () => syncNow(Date.now());
    const onVis = () => {
      if (document.visibilityState === "visible") wake();
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("focus", wake);
    window.addEventListener("pageshow", wake);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("focus", wake);
      window.removeEventListener("pageshow", wake);
    };
  }, [syncNow]);

  const start = useCallback(() => {
    const secs = remainingRef.current > 0 ? remainingRef.current : durationRef.current;
    const endsAt = Date.now() + secs * 1000;
    endsAtRef.current = endsAt;
    completedRef.current = false;
    apply({ running: true, remaining: secs });
    persist();
    cbRef.current.onStart?.(endsAt, durationRef.current);
  }, [apply, persist]);

  const pause = useCallback(() => {
    if (!runningRef.current) return;
    const remaining = remainingFrom(endsAtRef.current, remainingRef.current, true, Date.now());
    endsAtRef.current = null;
    apply({ running: false, remaining });
    persist();
    cbRef.current.onCancel?.();
  }, [apply, persist]);

  const reset = useCallback(() => {
    endsAtRef.current = null;
    completedRef.current = false;
    apply({ running: false, remaining: durationRef.current });
    persist();
    cbRef.current.onCancel?.();
  }, [apply, persist]);

  const setDuration = useCallback(
    (d: number) => {
      const dur = clampDur(d);
      durationRef.current = dur;
      setDurationState(dur);
      if (!runningRef.current) {
        remainingRef.current = dur;
        setSecondsLeft(dur);
        persist();
      }
    },
    [clampDur, persist],
  );

  return { secondsLeft, running, duration, start, pause, reset, setDuration };
}
