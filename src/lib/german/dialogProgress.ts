/**
 * Lightweight progress tracking for the German AI Dialog, shared by all three
 * modes. Stored in localStorage (no DB/event-schema change), it records how many
 * sessions ran, per mode, and which lessons were practised — used to show a
 * small summary and to add variety to the automatic mode. It never marks
 * curriculum lessons as "completed" (that would be false progress).
 */
export type DialogModeKey = "free" | "lesson" | "auto";

export interface DialogProgress {
  sessions: number;
  byMode: Record<DialogModeKey, number>;
  lessonIds: string[];
  lastAt: string | null;
}

const KEY = "mavie.german.dialog";

function empty(): DialogProgress {
  return { sessions: 0, byMode: { free: 0, lesson: 0, auto: 0 }, lessonIds: [], lastAt: null };
}

export function getDialogProgress(): DialogProgress {
  if (typeof window === "undefined") return empty();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty();
    const p = JSON.parse(raw) as Partial<DialogProgress>;
    const base = empty();
    return {
      sessions: typeof p.sessions === "number" ? p.sessions : 0,
      byMode: { ...base.byMode, ...(p.byMode ?? {}) },
      lessonIds: Array.isArray(p.lessonIds) ? p.lessonIds.slice(-50) : [],
      lastAt: typeof p.lastAt === "string" ? p.lastAt : null,
    };
  } catch {
    return empty();
  }
}

export function recordDialogSession(mode: DialogModeKey, lessonId?: string): DialogProgress {
  const cur = getDialogProgress();
  const next: DialogProgress = {
    sessions: cur.sessions + 1,
    byMode: { ...cur.byMode, [mode]: cur.byMode[mode] + 1 },
    lessonIds: lessonId ? [...cur.lessonIds.filter((id) => id !== lessonId), lessonId].slice(-50) : cur.lessonIds,
    lastAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore quota/unavailable */
  }
  return next;
}
