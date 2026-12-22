/**
 * MY WAY widget snapshot — the compact, read-only projection of the user's
 * REAL data that a native iOS widget (WidgetKit) renders. It is derived from
 * the existing repositories; it stores no new source of truth, only a cached
 * view the widget process can read via an App Group (it cannot read IndexedDB).
 *
 * All values are plain numbers (the widget formats them with Western digits).
 * Anything without a real data source (e.g. Sleep) is intentionally omitted
 * rather than fabricated.
 */
export const WIDGET_SCHEMA = "myway.widget/v1" as const;

export type WidgetLocale = "ar" | "fr" | "en";

export interface WidgetGoal {
  title: string;
  /** 0–100 */
  progress: number;
}

export interface WidgetWeekly {
  key: "tasks" | "habits" | "journal";
  current: number;
  target: number;
  /** 0–100 */
  percent: number;
}

export interface WidgetSnapshot {
  schema: typeof WIDGET_SCHEMA;
  generatedAt: string; // ISO timestamp
  locale: WidgetLocale;
  /** Composite daily completion over tasks + habits, 0–100. */
  daily: {
    progress: number;
    tasksDone: number;
    tasksRemaining: number;
    tasksTotal: number;
    habitsDone: number;
    habitsTotal: number;
  };
  habits: { doneToday: number; total: number; bestStreak: number };
  goals: { active: number; items: WidgetGoal[] };
  planner: { total: number; done: number; remaining: number; nextTitle: string | null; nextTime: string | null };
  german: { attempts: number; accuracy: number; due: number; dailyDone: boolean };
  dental: { attempts: number; accuracy: number; due: number };
  achievements: { points: number; level: number };
  weekly: WidgetWeekly[];
  journal: { journaledToday: boolean };
  motivation: string;
}
