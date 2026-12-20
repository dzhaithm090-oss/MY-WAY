/**
 * MY WAY AI — shared intelligence layer.
 *
 * Pure, framework-free functions that turn the user's REAL existing data
 * (tasks, goals, habits, schedule, focus, energy, challenges) into priorities,
 * recommendations, coaching and a suggested time plan. The seven AI tools all
 * call into here, so they stay consistent and never duplicate logic.
 *
 * Output is i18n-safe: functions return structured `Insight` tokens (a dict key
 * + variables), never baked sentences, so the UI renders them in the active
 * language. Nothing here invents facts — every number comes from the snapshot.
 */
import type { AiChallenge, EnergyLevel, ScheduleActivity, Task } from "@/lib/db/types";
import type { GoalWithProgress } from "@/hooks/useGoals";
import type { HabitWithStats } from "@/hooks/useHabits";
import { addDaysKey } from "@/lib/dates";

export interface AiSnapshot {
  todayKey: string;
  now: Date;
  tasksToday: Task[];
  goals: GoalWithProgress[];
  habits: HabitWithStats[];
  activitiesToday: ScheduleActivity[];
  focusMinutesToday: number;
  energy: EnergyLevel | null;
  challenges: AiChallenge[];
}

export interface Insight {
  key: string;
  vars?: Record<string, string | number>;
  tone?: "info" | "good" | "warn";
}

export type Effort = "low" | "medium" | "high";

/* ------------------------------- helpers -------------------------------- */

const HIGH_EFFORT_CATS = new Set(["german", "dentistry"]);
const LOW_EFFORT_CATS = new Set(["journal", "personal"]);
const HARD_WORDS = /exam|étude|etude|révis|revis|study|دراسة|امتحان|مراجعة|thèse|these|mémoire|memoire/i;
const EASY_WORDS = /mail|email|call|appel|اتصال|ترتيب|تنظيم|شراء|courses|ménage|menage/i;

/** Heuristic mental effort for a task, from its category and title. */
export function effortOf(task: Task): Effort {
  if (HARD_WORDS.test(task.title)) return "high";
  if (EASY_WORDS.test(task.title)) return "low";
  if (HIGH_EFFORT_CATS.has(task.category)) return "high";
  if (LOW_EFFORT_CATS.has(task.category)) return "low";
  return "medium";
}

const openToday = (s: AiSnapshot) => s.tasksToday.filter((t) => !t.done);

const nearDeadlineGoals = (s: AiSnapshot, withinDays = 7) =>
  s.goals.filter(
    (g) =>
      g.goal.status === "active" &&
      g.goal.deadline &&
      g.goal.deadline >= s.todayKey &&
      g.goal.deadline <= addDaysKey(s.todayKey, withinDays),
  );

const daysBetween = (fromKey: string, toKey: string): number => {
  const a = new Date(fromKey + "T12:00:00");
  const b = new Date(toKey + "T12:00:00");
  return Math.round((b.getTime() - a.getTime()) / 86_400_000);
};

const pendingHabits = (s: AiSnapshot) =>
  s.habits.filter((h) => h.habit.polarity === "good" && !h.doneToday);

/* ------------------------------ priorities ------------------------------ */

/** Ranked "what matters now", mixing timed tasks, goal deadlines and habits. */
export function topPriorities(s: AiSnapshot, limit = 5): Insight[] {
  const out: { score: number; insight: Insight }[] = [];

  for (const t of openToday(s)) {
    const timed = !!t.time;
    out.push({
      score: timed ? 100 : 60,
      insight: timed
        ? { key: "taskDue", vars: { title: t.title, time: t.time! }, tone: "info" }
        : { key: "taskTodo", vars: { title: t.title }, tone: "info" },
    });
  }
  for (const g of nearDeadlineGoals(s)) {
    const days = daysBetween(s.todayKey, g.goal.deadline!);
    out.push({ score: 120 - days * 5, insight: { key: "goalDeadline", vars: { title: g.goal.title, days }, tone: days <= 2 ? "warn" : "info" } });
  }
  for (const h of pendingHabits(s)) {
    out.push({ score: 50 + h.streak, insight: { key: "habitToday", vars: { name: h.habit.name, streak: h.streak }, tone: "info" } });
  }

  return out.sort((a, b) => b.score - a.score).slice(0, limit).map((x) => x.insight);
}

/** The single most important next action, or null when nothing is pending. */
export function nextAction(s: AiSnapshot): Insight | null {
  return topPriorities(s, 1)[0] ?? null;
}

/* --------------------------- recommendations ---------------------------- */

export function todayRecommendations(s: AiSnapshot): Insight[] {
  const recs: Insight[] = [];
  const open = openToday(s);
  const habitsLeft = pendingHabits(s);

  if (open.length > 0) recs.push({ key: "focusTasks", vars: { count: open.length }, tone: "info" });
  if (habitsLeft.length > 0) recs.push({ key: "habitsLeft", vars: { count: habitsLeft.length }, tone: "info" });

  const nd = nearDeadlineGoals(s, 3);
  if (nd.length > 0) recs.push({ key: "goalPush", vars: { title: nd[0].goal.title }, tone: "warn" });

  if (s.focusMinutesToday === 0 && open.length > 0) recs.push({ key: "doFocus", tone: "info" });

  if (s.energy === "low") recs.push({ key: "restSuggest", tone: "good" });
  else if (s.energy === "high") recs.push({ key: "tackleHard", tone: "good" });

  if (recs.length === 0) recs.push({ key: "allClear", tone: "good" });
  return recs;
}

/* ------------------------------ coaching -------------------------------- */

export function avgConsistency(s: AiSnapshot): number {
  if (s.habits.length === 0) return 0;
  return Math.round(s.habits.reduce((n, h) => n + h.consistency, 0) / s.habits.length);
}

export function bestStreak(s: AiSnapshot): number {
  return s.habits.reduce((m, h) => Math.max(m, h.streak), 0);
}

export interface CoachReport {
  headline: Insight;
  points: Insight[];
}

/** Honest, data-grounded coaching — encouragement without guilt or fake praise. */
export function coachReport(s: AiSnapshot): CoachReport {
  const consistency = avgConsistency(s);
  const streak = bestStreak(s);
  const hasData = s.habits.length > 0 || s.tasksToday.length > 0;

  let headline: Insight;
  if (!hasData) headline = { key: "coachStart", tone: "info" };
  else if (consistency >= 70) headline = { key: "coachStrong", vars: { pct: consistency }, tone: "good" };
  else if (consistency >= 40) headline = { key: "coachSteady", vars: { pct: consistency }, tone: "info" };
  else headline = { key: "coachRebuild", vars: { pct: consistency }, tone: "warn" };

  const points: Insight[] = [];
  if (streak > 0) points.push({ key: "coachStreak", vars: { days: streak }, tone: "good" });

  // Recurring procrastination: habits slipping below 40% consistency.
  const slipping = s.habits.filter((h) => h.habit.polarity === "good" && h.consistency < 40);
  if (slipping.length > 0) points.push({ key: "coachSlip", vars: { name: slipping[0].habit.name }, tone: "warn" });

  const open = openToday(s).length;
  if (open > 5) points.push({ key: "coachOverload", vars: { count: open }, tone: "warn" });
  else if (open > 0) points.push({ key: "coachSmallStep", vars: { count: open }, tone: "info" });

  // Active challenges progress.
  const active = s.challenges.filter((c) => c.status === "active");
  if (active.length > 0) {
    const c = active[0];
    points.push({ key: "coachChallenge", vars: { title: c.title, done: c.done.length, total: c.durationDays }, tone: "good" });
  }

  if (points.length === 0) points.push({ key: "coachKeepGoing", tone: "good" });
  return { headline, points };
}

/* -------------------------- energy-based tasks -------------------------- */

const effortRank: Record<Effort, number> = { low: 0, medium: 1, high: 2 };

/** Tasks suited to the current energy level (high energy → harder tasks). */
export function recommendForEnergy(tasks: Task[], level: EnergyLevel): Task[] {
  const open = tasks.filter((t) => !t.done);
  const want: Effort = level === "high" ? "high" : level === "medium" ? "medium" : "low";
  const matched = open.filter((t) => effortOf(t) === want);
  if (matched.length > 0) return matched;
  // Fallback: closest effort to the target.
  return open
    .slice()
    .sort((a, b) => Math.abs(effortRank[effortOf(a)] - effortRank[want]) - Math.abs(effortRank[effortOf(b)] - effortRank[want]));
}

/* ------------------------ smart time allocation ------------------------- */

export interface PlanBlock {
  start: string; // HH:MM
  end: string; // HH:MM
  kind: "busy" | "task" | "break";
  title: string;
  taskId?: string;
  effort?: Effort;
}

const toMin = (hhmm: string): number => {
  const [h, m] = hhmm.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};
const toHHMM = (min: number): string => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

export interface AllocateOptions {
  dayStart?: string; // default 08:00
  dayEnd?: string; // default 22:00
  blockMinutes?: number; // default 45
  breakMinutes?: number; // default 10
}

/**
 * Build a conflict-free suggested day plan: existing schedule activities are
 * fixed "busy" blocks; open tasks are placed into the free gaps in priority
 * order (hard-first when energy is high), with short breaks between blocks.
 */
export function allocatePlan(s: AiSnapshot, opts: AllocateOptions = {}): PlanBlock[] {
  const dayStart = toMin(opts.dayStart ?? "08:00");
  const dayEnd = toMin(opts.dayEnd ?? "22:00");
  const block = opts.blockMinutes ?? 45;
  const brk = opts.breakMinutes ?? 10;

  // Fixed busy windows from the schedule, sorted and clamped to the day.
  const busy = s.activitiesToday
    .filter((a) => a.status !== "cancelled" && a.start)
    .map((a) => ({ start: toMin(a.start), end: a.end ? toMin(a.end) : toMin(a.start) + 60, title: a.title }))
    .filter((b) => b.end > dayStart && b.start < dayEnd)
    .sort((a, b) => a.start - b.start);

  // Order open tasks: timed first (by time), then by effort (energy-aware).
  const energyHard = s.energy === "high" || s.energy === null;
  const tasks = openToday(s)
    .slice()
    .sort((a, b) => {
      if (a.time && b.time) return toMin(a.time) - toMin(b.time);
      if (a.time) return -1;
      if (b.time) return 1;
      const ea = effortRank[effortOf(a)];
      const eb = effortRank[effortOf(b)];
      return energyHard ? eb - ea : ea - eb;
    });

  const blocks: PlanBlock[] = [];
  let cursor = Math.max(dayStart, s.now.getHours() * 60 + s.now.getMinutes());
  let sinceBreak = 0;
  let bi = 0;
  const queue = [...tasks];

  const pushBusyUpTo = (limit: number) => {
    while (bi < busy.length && busy[bi].start < limit) {
      const b = busy[bi];
      blocks.push({ start: toHHMM(Math.max(b.start, dayStart)), end: toHHMM(Math.min(b.end, dayEnd)), kind: "busy", title: b.title });
      cursor = Math.max(cursor, Math.min(b.end, dayEnd));
      sinceBreak = 0;
      bi += 1;
    }
  };

  while (queue.length > 0 && cursor + block <= dayEnd) {
    // Emit any busy block that starts before the cursor's next slot.
    pushBusyUpTo(cursor + block);
    // If a busy block overlaps the intended slot, jump past it.
    const clash = busy.find((b) => b.start < cursor + block && b.end > cursor);
    if (clash) {
      cursor = Math.min(clash.end, dayEnd);
      continue;
    }
    const task = queue.shift()!;
    blocks.push({ start: toHHMM(cursor), end: toHHMM(cursor + block), kind: "task", title: task.title, taskId: task.id, effort: effortOf(task) });
    cursor += block;
    sinceBreak += 1;
    if (sinceBreak >= 2 && queue.length > 0 && cursor + brk <= dayEnd) {
      blocks.push({ start: toHHMM(cursor), end: toHHMM(cursor + brk), kind: "break", title: "" });
      cursor += brk;
      sinceBreak = 0;
    }
  }
  // Append any remaining busy blocks for the rest of the day.
  pushBusyUpTo(dayEnd);

  return blocks.sort((a, b) => toMin(a.start) - toMin(b.start));
}

/* ------------------------------ challenges ------------------------------ */

export interface ChallengeProgress {
  doneCount: number;
  total: number;
  percent: number;
  dayIndex: number; // 1-based day number since start (capped at total)
  streak: number;
  doneToday: boolean;
}

export function challengeProgress(c: AiChallenge, todayKey: string): ChallengeProgress {
  const total = c.durationDays;
  const doneSet = new Set(c.done);
  const dayIndex = Math.min(Math.max(daysBetween(c.startDate, todayKey) + 1, 1), total);
  // Streak of consecutive completed days ending today/yesterday.
  let streak = 0;
  let cursor = doneSet.has(todayKey) ? todayKey : addDaysKey(todayKey, -1);
  while (doneSet.has(cursor)) {
    streak += 1;
    cursor = addDaysKey(cursor, -1);
  }
  return {
    doneCount: c.done.length,
    total,
    percent: Math.round((c.done.length / total) * 100),
    dayIndex,
    streak,
    doneToday: doneSet.has(todayKey),
  };
}

/** Deterministic daily index into a motivational-line pool (no randomness jitter). */
export function motivationIndex(todayKey: string, poolSize: number): number {
  if (poolSize <= 0) return 0;
  let h = 0;
  for (const ch of todayKey) h = (h * 31 + ch.charCodeAt(0)) % 100000;
  return h % poolSize;
}
