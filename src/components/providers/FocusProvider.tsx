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
  advance,
  phaseSeconds,
  type PomodoroSettings,
  type PomodoroState,
} from "@/lib/focus/pomodoro";
import {
  TIMER_STORAGE_KEY,
  toSnapshot,
  parseSnapshot,
} from "@/lib/focus/persistence";
import { primeAudio, playChime } from "@/lib/focus/sound";
import { logFocusSession } from "@/lib/repositories/focusRepository";
import { nowIso } from "@/lib/db/ids";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useNotificationSettings } from "@/hooks/useNotificationSettings";
import { scheduleOne, cancelOne } from "@/lib/notifications/channel";

const SETTINGS_KEY = "mavie.focus.settings";
/** Absolute epoch-ms at which the current RUNNING phase ends (source of truth). */
const ENDS_AT_KEY = "mavie.focus.endsAt";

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
 * Holds the Pomodoro session at app level so it SURVIVES navigation.
 *
 * Time is computed from an ABSOLUTE end timestamp (endsAtRef), never from
 * accumulated 1-second ticks — so screen-off, app-switching, throttled
 * background tabs, reloads and full restarts all stay accurate. The interval
 * and the Page Visibility / lifecycle events only RESYNC against the wall clock
 * (`syncNow`); they never drive the countdown. On resync, any phase(s) that
 * fully elapsed while away are caught up and auto-transitioned per settings,
 * and each completed focus phase is logged exactly once (no double counting).
 */
export function FocusProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<PomodoroSettings>(DEFAULT_SETTINGS);
  const [state, setState] = useState<PomodoroState>(() => initialState(DEFAULT_SETTINGS));
  const [task, setTask] = useState<FocusTask | null>(null);

  // System notification for phase end (fires even when the app is backgrounded
  // on the native build). Gated by the "focus" toggle + global notifications.
  const { dict } = useLanguage();
  const { settings: notifSettings, enabled: notifEnabled } = useNotificationSettings();
  const sys = dict.notifications.system;
  const focusNotifRef = useRef<{ on: boolean; title: string; done: string; breakDone: string }>({
    on: false,
    title: "",
    done: "",
    breakDone: "",
  });
  useEffect(() => {
    focusNotifRef.current = {
      on: notifSettings.global && notifEnabled("focus"),
      title: sys.focusTitle,
      done: sys.focusDone,
      breakDone: sys.focusBreakDone,
    };
  }, [notifSettings, notifEnabled, sys]);

  const stateRef = useRef<PomodoroState>(state);
  const settingsRef = useRef<PomodoroSettings>(settings);
  const taskRef = useRef<FocusTask | null>(task);
  const phaseStartRef = useRef<string | null>(null);
  const endsAtRef = useRef<number | null>(null);

  // Keep refs in step with state (also set synchronously in commit/handlers).
  useEffect(() => { stateRef.current = state; }, [state]);
  useEffect(() => { settingsRef.current = settings; }, [settings]);
  useEffect(() => { taskRef.current = task; }, [task]);

  const commit = useCallback((next: PomodoroState) => {
    stateRef.current = next;
    setState(next);
  }, []);

  /**
   * Recompute the timer against the real clock `now`. Fast path while counting
   * down; otherwise advance through every phase whose end has passed.
   */
  const syncNow = useCallback((now: number) => {
    const set = settingsRef.current;
    let cur = stateRef.current;
    let ends: number | null = endsAtRef.current;
    if (!cur.running || ends == null) return;

    if (now < ends) {
      const remaining = Math.max(1, Math.ceil((ends - now) / 1000));
      if (remaining !== cur.remaining) commit({ ...cur, remaining });
      return;
    }

    let chime = false;
    let phaseStart = phaseStartRef.current;
    let guard = 0;
    while (cur.running && ends != null && now >= ends && guard < 10_000) {
      guard++;
      const boundaryMs: number = ends;
      if (cur.phase === "focus") {
        const startedAt = phaseStart ?? new Date(boundaryMs - set.focusMinutes * 60_000).toISOString();
        void logFocusSession({
          minutes: set.focusMinutes,
          startedAt,
          endedAt: new Date(boundaryMs).toISOString(),
          taskId: taskRef.current?.id,
          taskTitle: taskRef.current?.title,
        });
      }
      chime = true;
      const { next } = advance(cur, set);
      cur = next;
      if (next.running) {
        // The next phase begins exactly at the previous boundary.
        phaseStart = next.phase === "focus" ? new Date(boundaryMs).toISOString() : null;
        ends = boundaryMs + phaseSeconds(next.phase, set) * 1000;
      } else {
        phaseStart = null;
        ends = null;
      }
    }

    endsAtRef.current = ends;
    phaseStartRef.current = phaseStart;
    if (cur.running && ends != null) {
      cur = { ...cur, remaining: Math.max(1, Math.ceil((ends - now) / 1000)) };
    }
    commit(cur);
    if (chime && set.sound) playChime();
  }, [commit]);

  // Mount-time hydrate: settings + the live timer. A running timer is caught up
  // against the wall clock so time that passed while away is accounted for.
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
    settingsRef.current = loaded;

    const snap = parseSnapshot(window.localStorage.getItem(TIMER_STORAGE_KEY));
    if (snap) {
      phaseStartRef.current = snap.phaseStart;
      const base: PomodoroState = {
        phase: snap.phase,
        running: snap.running,
        remaining: snap.remaining,
        completedFocus: snap.completedFocus,
      };
      if (snap.running) {
        let ends: number | null = null;
        try {
          const e = window.localStorage.getItem(ENDS_AT_KEY);
          const n = e == null ? NaN : Number(e);
          if (Number.isFinite(n)) ends = n;
        } catch {
          /* ignore */
        }
        // Legacy/missing: reconstruct from when the snapshot was last saved.
        if (ends == null) ends = snap.savedAt + snap.remaining * 1000;
        endsAtRef.current = ends;
        stateRef.current = base;
        setState(base);
        syncNow(Date.now());
      } else {
        endsAtRef.current = null;
        stateRef.current = base;
        setState(base);
      }
    } else {
      const init = initialState(loaded);
      stateRef.current = init;
      setState(init);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist the live timer (and its absolute end) on every change.
  useEffect(() => {
    try {
      window.localStorage.setItem(
        TIMER_STORAGE_KEY,
        JSON.stringify(toSnapshot(state, phaseStartRef.current, Date.now())),
      );
      if (state.running && endsAtRef.current != null) {
        window.localStorage.setItem(ENDS_AT_KEY, String(endsAtRef.current));
      } else {
        window.localStorage.removeItem(ENDS_AT_KEY);
      }
    } catch {
      /* ignore */
    }
  }, [state]);

  // 1-second RESYNC while running (not a countdown driver).
  useEffect(() => {
    if (!state.running) return;
    const id = setInterval(() => syncNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [state.running, syncNow]);

  // Resync the moment the app/tab becomes visible or regains focus.
  useEffect(() => {
    const wake = () => syncNow(Date.now());
    const onVisibility = () => {
      if (document.visibilityState === "visible") wake();
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", wake);
    window.addEventListener("pageshow", wake);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", wake);
      window.removeEventListener("pageshow", wake);
    };
  }, [syncNow]);

  const updateSettings = useCallback(
    (patch: Partial<PomodoroSettings>) => {
      setSettings((prev) => {
        const next = normalizeSettings({ ...prev, ...patch });
        settingsRef.current = next;
        try {
          window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
        } catch {
          /* ignore */
        }
        // Reflect new durations only when idle, never mid-session.
        if (!stateRef.current.running) {
          endsAtRef.current = null;
          phaseStartRef.current = null;
          commit(initialState(next));
        }
        return next;
      });
    },
    [commit],
  );

  // Schedule (or cancel) the phase-end system notification.
  const scheduleFocusEnd = useCallback((endsAtMs: number, endingPhase: PomodoroState["phase"]) => {
    const f = focusNotifRef.current;
    if (!f.on) {
      void cancelOne("focus-end");
      return;
    }
    void scheduleOne({
      id: "focus-end",
      scope: "focus",
      title: f.title,
      body: endingPhase === "focus" ? f.done : f.breakDone,
      at: endsAtMs,
      href: "/focus",
    });
  }, []);

  const start = useCallback(() => {
    primeAudio(); // unlock audio from this user gesture (for later auto-chimes)
    const s = stateRef.current;
    if (s.running) return;
    endsAtRef.current = Date.now() + s.remaining * 1000;
    if (s.phase === "focus" && !phaseStartRef.current) phaseStartRef.current = nowIso();
    commit(startTimer(s));
    scheduleFocusEnd(endsAtRef.current, s.phase);
  }, [commit, scheduleFocusEnd]);

  const pause = useCallback(() => {
    const s = stateRef.current;
    if (!s.running) return;
    const remaining =
      endsAtRef.current != null
        ? Math.max(0, Math.ceil((endsAtRef.current - Date.now()) / 1000))
        : s.remaining;
    endsAtRef.current = null;
    commit({ ...pauseTimer(s), remaining });
    void cancelOne("focus-end");
  }, [commit]);

  const reset = useCallback(() => {
    phaseStartRef.current = null;
    endsAtRef.current = null;
    commit(resetTimer(settingsRef.current));
    void cancelOne("focus-end");
  }, [commit]);

  const skip = useCallback(() => {
    const set = settingsRef.current;
    const { next } = advance(stateRef.current, set);
    if (next.running) {
      endsAtRef.current = Date.now() + phaseSeconds(next.phase, set) * 1000;
      phaseStartRef.current = next.phase === "focus" ? nowIso() : null;
      scheduleFocusEnd(endsAtRef.current, next.phase);
    } else {
      endsAtRef.current = null;
      phaseStartRef.current = null;
      void cancelOne("focus-end");
    }
    commit(next);
  }, [commit, scheduleFocusEnd]);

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
