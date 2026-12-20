"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  DEFAULT_SETTINGS,
  normalizeSettings,
  initialState,
  start as startTimer,
  pause as pauseTimer,
  reset as resetTimer,
  tick,
  isElapsed,
  advance,
  phaseSeconds,
  type PomodoroSettings,
  type PomodoroState,
} from "@/lib/focus/pomodoro";
import {
  TIMER_STORAGE_KEY,
  toSnapshot,
  restoreState,
  parseSnapshot,
} from "@/lib/focus/persistence";
import { primeAudio, playChime } from "@/lib/focus/sound";
import { logFocusSession } from "@/lib/repositories/focusRepository";
import { nowIso } from "@/lib/db/ids";

const SETTINGS_KEY = "mavie.focus.settings";

export interface FocusTask {
  id: string;
  title: string;
}

interface FocusTimerValue {
  settings: PomodoroSettings;
  updateSettings: (patch: Partial<PomodoroSettings>) => void;
  state: PomodoroState;
  task: FocusTask | null;
  setTask: (task: FocusTask | null) => void;
  start: () => void;
  pause: () => void;
  reset: () => void;
  skip: () => void;
  /** Total seconds of the current phase (for progress display). */
  phaseTotal: number;
}

const FocusCtx = createContext<FocusTimerValue | null>(null);

/**
 * Holds the Pomodoro session at app level so it SURVIVES navigation — the user
 * can leave Focus Mode and come back without losing the running timer. Owns the
 * 1-second ticker, persists settings, and logs a session when a focus phase
 * completes (which flows into History + achievements).
 */
export function FocusProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<PomodoroSettings>(DEFAULT_SETTINGS);
  const [state, setState] = useState<PomodoroState>(() => initialState(DEFAULT_SETTINGS));
  const [task, setTask] = useState<FocusTask | null>(null);

  const phaseStartRef = useRef<string | null>(null);
  const lockRef = useRef(false);

  // Mount-time hydrate from storage: settings AND the live timer, so a running
  // session survives a full page reload. (Same hydrate pattern as LanguageProvider.)
  useEffect(() => {
    let loaded = DEFAULT_SETTINGS;
    try {
      const rawS = window.localStorage.getItem(SETTINGS_KEY);
      if (rawS) {
        loaded = normalizeSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(rawS) });
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSettings(loaded);
      }
    } catch {
      /* ignore malformed settings */
    }

    const snap = parseSnapshot(window.localStorage.getItem(TIMER_STORAGE_KEY));
    if (snap) {
      phaseStartRef.current = snap.phaseStart;
      setState(restoreState(snap, Date.now()));
    } else {
      setState(initialState(loaded));
    }
  }, []);

  // Persist the live timer on every change (incl. ticks) so a reload resumes it.
  useEffect(() => {
    try {
      window.localStorage.setItem(
        TIMER_STORAGE_KEY,
        JSON.stringify(toSnapshot(state, phaseStartRef.current, Date.now())),
      );
    } catch {
      /* ignore */
    }
  }, [state]);

  const updateSettings = useCallback((patch: Partial<PomodoroSettings>) => {
    setSettings((prev) => {
      const next = normalizeSettings({ ...prev, ...patch });
      try {
        window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      // Reflect new durations only when idle, never mid-session.
      setState((st) => (st.running ? st : initialState(next)));
      return next;
    });
  }, []);

  // 1-second ticker while running.
  useEffect(() => {
    if (!state.running) return;
    const id = setInterval(() => setState((s) => tick(s)), 1000);
    return () => clearInterval(id);
  }, [state.running]);

  // Phase completion: log a finished focus session, then auto-transition.
  useEffect(() => {
    if (!state.running || !isElapsed(state)) {
      lockRef.current = false;
      return;
    }
    if (lockRef.current) return;
    lockRef.current = true;

    // Optional phase-end chime.
    if (settings.sound) playChime();

    if (state.phase === "focus") {
      const startedAt =
        phaseStartRef.current ??
        new Date(Date.now() - settings.focusMinutes * 60_000).toISOString();
      void logFocusSession({
        minutes: settings.focusMinutes,
        startedAt,
        endedAt: nowIso(),
        taskId: task?.id,
        taskTitle: task?.title,
      });
    }

    setState((s) => {
      const { next } = advance(s, settings);
      phaseStartRef.current = next.phase === "focus" && next.running ? nowIso() : null;
      return next;
    });
  }, [state, settings, task]);

  const start = useCallback(() => {
    primeAudio(); // unlock audio from this user gesture (for later auto-chimes)
    setState((s) => {
      if (s.phase === "focus" && !phaseStartRef.current) phaseStartRef.current = nowIso();
      return startTimer(s);
    });
  }, []);

  const pause = useCallback(() => setState((s) => pauseTimer(s)), []);

  const reset = useCallback(() => {
    phaseStartRef.current = null;
    lockRef.current = false;
    setState(resetTimer(settings));
  }, [settings]);

  const skip = useCallback(() => {
    setState((s) => {
      const { next } = advance(s, settings);
      phaseStartRef.current = next.phase === "focus" && next.running ? nowIso() : null;
      return next;
    });
  }, [settings]);

  const value: FocusTimerValue = {
    settings,
    updateSettings,
    state,
    task,
    setTask,
    start,
    pause,
    reset,
    skip,
    phaseTotal: phaseSeconds(state.phase, settings),
  };

  return <FocusCtx.Provider value={value}>{children}</FocusCtx.Provider>;
}

export function useFocusTimer(): FocusTimerValue {
  const ctx = useContext(FocusCtx);
  if (!ctx) throw new Error("useFocusTimer must be used within a FocusProvider");
  return ctx;
}
