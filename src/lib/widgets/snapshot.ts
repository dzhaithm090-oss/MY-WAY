/**
 * Builds the widget snapshot from the EXISTING repositories only. Read-only:
 * it never writes to any academy/task/habit/goal store. Degrades gracefully to
 * zeros/empties when there is no data, and never fabricates values.
 */
import { toDateKey } from "@/lib/datetime";
import { getTaskStats } from "@/lib/repositories/taskRepository";
import { listGoals, listMilestones, goalProgress } from "@/lib/repositories/goalRepository";
import { listHabits, getHabitStats } from "@/lib/repositories/habitRepository";
import { listActivities, minutesOf } from "@/lib/repositories/scheduleRepository";
import { listJournalEntries } from "@/lib/repositories/journalRepository";
import { db } from "@/lib/db/database";
import { deriveAchievements } from "@/lib/achievements/engine";
import { engine } from "@/lib/learning";
import { WIDGET_SCHEMA, type WidgetSnapshot, type WidgetLocale } from "./types";

const MOTIVATION: Record<WidgetLocale, string[]> = {
  ar: [
    "خطوة صغيرة اليوم أفضل من خطة مثالية غداً.",
    "الاستمرار أهم من الكمال.",
    "ركّز على التقدّم لا على الكمال.",
    "كل مراجعة تقرّبك من هدفك.",
    "ابدأ الآن، ولو بالقليل.",
    "انضباط اليوم حرية الغد.",
    "أنت أقرب مما تظن.",
  ],
  fr: [
    "Un petit pas aujourd'hui vaut mieux qu'un plan parfait demain.",
    "La régularité prime sur la perfection.",
    "Vise le progrès, pas la perfection.",
    "Chaque révision te rapproche de ton but.",
    "Commence maintenant, même un peu.",
    "La discipline d'aujourd'hui est la liberté de demain.",
    "Tu es plus proche que tu ne le crois.",
  ],
  en: [
    "A small step today beats a perfect plan tomorrow.",
    "Consistency beats perfection.",
    "Aim for progress, not perfection.",
    "Every review brings you closer to your goal.",
    "Start now, even a little.",
    "Today's discipline is tomorrow's freedom.",
    "You are closer than you think.",
  ],
};

function dayIndex(date: Date, len: number): number {
  const start = Date.UTC(date.getFullYear(), 0, 0);
  const diff = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - start;
  return Math.floor(diff / 86_400_000) % len;
}

const pct = (n: number) => Math.round(Math.max(0, Math.min(1, n)) * 100);

export async function buildWidgetSnapshot(
  locale: WidgetLocale = "ar",
  now: Date = new Date(),
): Promise<WidgetSnapshot> {
  const todayKey = toDateKey(now);

  // Each source is isolated so one empty/missing area never breaks the rest.
  const [taskStats, goals, habits, activities, journalEntries, events, german, dental] = await Promise.all([
    getTaskStats(todayKey).catch(() => ({ total: 0, completed: 0, remaining: 0, percent: 0 })),
    listGoals().catch(() => []),
    listHabits().catch(() => []),
    listActivities().catch(() => []),
    listJournalEntries().catch(() => []),
    db.events.toArray().catch(() => []),
    engine.hubSummary("german", locale).catch(() => null),
    engine.hubSummary("dental", locale).catch(() => null),
  ]);

  // Habits (active only) — done today + best current streak.
  const activeHabits = habits.filter((h) => h.archived !== 1);
  const habitStats = await Promise.all(
    activeHabits.map((h) => getHabitStats(h.id, now).catch(() => ({ doneToday: false, streak: 0 }))),
  );
  const habitsDone = habitStats.filter((s) => s.doneToday).length;
  const bestStreak = habitStats.reduce((m, s) => Math.max(m, s.streak), 0);

  // Goals (active) with milestone-based progress.
  const activeGoals = goals.filter((g) => g.status === "active");
  const goalItems = await Promise.all(
    activeGoals.map(async (g) => {
      const ms = await listMilestones(g.id).catch(() => []);
      return { title: g.title, progress: goalProgress(ms, g.status) };
    }),
  );

  // Today's planner activities.
  const todays = activities.filter((a) => a.date === todayKey);
  const plannerDone = todays.filter((a) => a.status === "completed").length;
  const upcoming = todays
    .filter((a) => a.status !== "completed" && a.status !== "cancelled")
    .sort((a, b) => minutesOf(a.start) - minutesOf(b.start));
  const next = upcoming[0] ?? null;

  const journaledToday = journalEntries.some((e) => e.date === todayKey);

  // Composite daily progress over tasks + habits (real, not fabricated).
  const compositeTotal = taskStats.total + activeHabits.length;
  const compositeDone = taskStats.completed + habitsDone;
  const dailyProgress = compositeTotal > 0 ? Math.round((compositeDone / compositeTotal) * 100) : 0;

  const ach = deriveAchievements(events, now);
  const motivationList = MOTIVATION[locale];

  return {
    schema: WIDGET_SCHEMA,
    generatedAt: now.toISOString(),
    locale,
    daily: {
      progress: dailyProgress,
      tasksDone: taskStats.completed,
      tasksRemaining: taskStats.remaining,
      tasksTotal: taskStats.total,
      habitsDone,
      habitsTotal: activeHabits.length,
    },
    habits: { doneToday: habitsDone, total: activeHabits.length, bestStreak },
    goals: { active: activeGoals.length, items: goalItems.slice(0, 6) },
    planner: {
      total: todays.length,
      done: plannerDone,
      remaining: todays.length - plannerDone,
      nextTitle: next?.title ?? null,
      nextTime: next?.start ?? null,
    },
    german: german
      ? { attempts: german.attempts, accuracy: pct(german.accuracy), due: german.due, dailyDone: german.dailyDone }
      : { attempts: 0, accuracy: 0, due: 0, dailyDone: false },
    dental: dental
      ? { attempts: dental.attempts, accuracy: pct(dental.accuracy), due: dental.due }
      : { attempts: 0, accuracy: 0, due: 0 },
    achievements: { points: ach.points, level: ach.level },
    weekly: ach.weekly.map((w) => ({
      key: w.key,
      current: w.current,
      target: w.target,
      percent: w.target > 0 ? Math.min(100, Math.round((w.current / w.target) * 100)) : 0,
    })),
    journal: { journaledToday },
    motivation: motivationList[dayIndex(now, motivationList.length)],
  };
}
