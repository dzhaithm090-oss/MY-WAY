import { toDateKey, addDaysKey, computeStreak } from "@/lib/dates";
import type { DomainEvent, DomainEventType } from "@/lib/db/types";

/**
 * Moderate achievements engine (see docs/ARCHITECTURE.md §5.2).
 *
 * Pure, deterministic and replayable: every value is *derived* from the F1
 * domain event log, so there is no separate mutable state to drift. Restrained
 * by design — points, levels, a daily streak, weekly goals and a small set of
 * achievements; no leaderboards, no spam.
 */

/** Points awarded per event type. */
export const POINTS: Record<DomainEventType, number> = {
  "task.completed": 5,
  "habit.checked": 3,
  "milestone.completed": 8,
  "goal.completed": 20,
  "journal.created": 4,
  "focus.completed": 6,
  "german.lessonCompleted": 10,
  "german.testCompleted": 8,
};

/** Weekly goal targets (part of the achievement system, not fake data). */
export const WEEKLY_TARGETS = {
  tasks: 15,
  habits: 21,
  journal: 5,
} as const;

export interface AchievementMetrics {
  tasksCompleted: number;
  habitsChecked: number;
  milestonesCompleted: number;
  goalsCompleted: number;
  journalEntries: number;
  focusSessions: number;
  germanLessons: number;
}

export interface WeeklyGoal {
  /** dashboard-meta key for icon/tint. */
  type: string;
  /** i18n key under achievements.weekly. */
  key: "tasks" | "habits" | "journal";
  current: number;
  target: number;
}

export interface AchievementDef {
  id: string;
  metric: keyof AchievementMetrics | "points" | "streak";
  target: number;
  /** dashboard-meta key for icon/tint. */
  icon: string;
}

export interface AchievementState extends AchievementDef {
  current: number;
  unlocked: boolean;
  /** 0-100 progress toward the target. */
  progress: number;
}

export interface AchievementsSnapshot {
  points: number;
  level: number;
  /** Cumulative points at the start of the current level. */
  levelFloor: number;
  /** Cumulative points required for the next level. */
  nextLevelAt: number;
  /** 0-100 progress within the current level. */
  levelProgress: number;
  currentStreak: number;
  metrics: AchievementMetrics;
  weekly: WeeklyGoal[];
  achievements: AchievementState[];
  unlockedCount: number;
}

/** A small, restrained achievement set. */
export const ACHIEVEMENTS: AchievementDef[] = [
  { id: "first-task", metric: "tasksCompleted", target: 1, icon: "tasks" },
  { id: "tasks-25", metric: "tasksCompleted", target: 25, icon: "tasks" },
  { id: "habits-50", metric: "habitsChecked", target: 50, icon: "habits" },
  { id: "streak-7", metric: "streak", target: 7, icon: "streak" },
  { id: "first-goal", metric: "goalsCompleted", target: 1, icon: "goal" },
  { id: "journal-10", metric: "journalEntries", target: 10, icon: "journal" },
  { id: "focus-10", metric: "focusSessions", target: 10, icon: "focus" },
  { id: "german-5", metric: "germanLessons", target: 5, icon: "german" },
  { id: "points-250", metric: "points", target: 250, icon: "focus" },
  { id: "points-1000", metric: "points", target: 1000, icon: "focus" },
];

/** Cumulative points needed to START a level: L1=0, L2=50, L3=150, L4=300… */
export function cumulativePoints(level: number): number {
  const L = Math.max(1, level);
  return (50 * ((L - 1) * L)) / 2;
}

export function levelFromPoints(points: number): number {
  let level = 1;
  while (cumulativePoints(level + 1) <= points) level += 1;
  return level;
}

/** Zero-progress weekly goals, for a stable render before data is ready. */
export function emptyWeekly(): WeeklyGoal[] {
  return [
    { type: "tasks", key: "tasks", current: 0, target: WEEKLY_TARGETS.tasks },
    { type: "habits", key: "habits", current: 0, target: WEEKLY_TARGETS.habits },
    { type: "journal", key: "journal", current: 0, target: WEEKLY_TARGETS.journal },
  ];
}

export function deriveAchievements(
  events: DomainEvent[],
  today: Date,
): AchievementsSnapshot {
  const metrics: AchievementMetrics = {
    tasksCompleted: 0,
    habitsChecked: 0,
    milestonesCompleted: 0,
    goalsCompleted: 0,
    journalEntries: 0,
    focusSessions: 0,
    germanLessons: 0,
  };
  let points = 0;
  const dayKeys = new Set<string>();

  for (const e of events) {
    points += POINTS[e.type] ?? 0;
    dayKeys.add(toDateKey(new Date(e.createdAt)));
    switch (e.type) {
      case "task.completed":
        metrics.tasksCompleted += 1;
        break;
      case "habit.checked":
        metrics.habitsChecked += 1;
        break;
      case "milestone.completed":
        metrics.milestonesCompleted += 1;
        break;
      case "goal.completed":
        metrics.goalsCompleted += 1;
        break;
      case "journal.created":
        metrics.journalEntries += 1;
        break;
      case "focus.completed":
        metrics.focusSessions += 1;
        break;
      case "german.lessonCompleted":
        metrics.germanLessons += 1;
        break;
    }
  }

  const currentStreak = computeStreak(dayKeys, today);
  const level = levelFromPoints(points);
  const levelFloor = cumulativePoints(level);
  const nextLevelAt = cumulativePoints(level + 1);
  const span = nextLevelAt - levelFloor;
  const levelProgress =
    span > 0 ? Math.min(100, Math.round(((points - levelFloor) / span) * 100)) : 0;

  // Weekly goals: events within the last 7 days (inclusive of today).
  const todayKey = toDateKey(today);
  const weekStart = addDaysKey(todayKey, -6);
  const weeklyCount = (type: DomainEventType) =>
    events.filter((e) => {
      const k = toDateKey(new Date(e.createdAt));
      return e.type === type && k >= weekStart && k <= todayKey;
    }).length;

  const weekly: WeeklyGoal[] = [
    { type: "tasks", key: "tasks", current: weeklyCount("task.completed"), target: WEEKLY_TARGETS.tasks },
    { type: "habits", key: "habits", current: weeklyCount("habit.checked"), target: WEEKLY_TARGETS.habits },
    { type: "journal", key: "journal", current: weeklyCount("journal.created"), target: WEEKLY_TARGETS.journal },
  ];

  const metricValue = (m: AchievementDef["metric"]): number => {
    if (m === "points") return points;
    if (m === "streak") return currentStreak;
    return metrics[m];
  };

  const achievements: AchievementState[] = ACHIEVEMENTS.map((def) => {
    const current = metricValue(def.metric);
    return {
      ...def,
      current,
      unlocked: current >= def.target,
      progress: Math.min(100, Math.round((current / def.target) * 100)),
    };
  });

  return {
    points,
    level,
    levelFloor,
    nextLevelAt,
    levelProgress,
    currentStreak,
    metrics,
    weekly,
    achievements,
    unlockedCount: achievements.filter((a) => a.unlocked).length,
  };
}
