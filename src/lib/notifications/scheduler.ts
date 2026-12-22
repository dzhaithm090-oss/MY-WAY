/**
 * Pure builder: real app data + the user's toggles/times → the list of system
 * notifications to schedule. No side effects, no fabricated data — a section
 * only produces notifications when there is a genuine time to fire at.
 */
import type { ScheduleActivity, Goal } from "@/lib/db/types";
import type { NotifSection } from "@/hooks/useNotificationSettings";
import type { SystemNotification } from "./types";

export interface ReminderTimes {
  habits: string;
  sleep: string;
  journal: string;
  german: string;
  dentistry: string;
  goalsHour: string;
}

export const DEFAULT_TIMES: ReminderTimes = {
  habits: "20:00",
  sleep: "22:30",
  journal: "21:00",
  german: "18:00",
  dentistry: "18:30",
  goalsHour: "09:00",
};

export interface NotifLabels {
  routineTitle: string; // vars: {title}
  routineBody: string; // vars: {time}
  goalTitle: string;
  goalBody: string; // vars: {title}
  habitsTitle: string;
  habitsBody: string;
  sleepTitle: string;
  sleepBody: string;
  journalTitle: string;
  journalBody: string;
  studyTitle: string; // vars: {subject}
  studyBody: string; // vars: {subject}
  subjectGerman: string;
  subjectDentistry: string;
}

export interface BuildInput {
  now: Date;
  isEnabled: (s: NotifSection) => boolean;
  times: ReminderTimes;
  activities: ScheduleActivity[];
  goals: Goal[];
  labels: NotifLabels;
}

const fmt = (t: string, v?: Record<string, string | number>) =>
  v ? t.replace(/\{(\w+)\}/g, (_, k) => (v[k] !== undefined ? String(v[k]) : `{${k}}`)) : t;

const toKey = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

/** Today at HH:MM, local time, as epoch ms. */
function atTime(now: Date, hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  const d = new Date(now);
  d.setHours(h || 0, m || 0, 0, 0);
  return d.getTime();
}

export function buildSchedule(input: BuildInput): SystemNotification[] {
  const { now, isEnabled, times, activities, goals, labels } = input;
  const out: SystemNotification[] = [];
  const nowMs = now.getTime();
  const todayKey = toKey(now);

  // 1. Routine / schedule activity reminders (uses the existing reminder fields).
  if (isEnabled("routines")) {
    for (const a of activities) {
      if (a.reminderEnabled !== 1) continue;
      if (a.status === "completed" || a.status === "cancelled") continue;
      const startMs = new Date(`${a.date}T${a.start}:00`).getTime();
      if (Number.isNaN(startMs)) continue;
      const fire = startMs - (a.reminderMinutes ?? 10) * 60_000;
      if (fire <= nowMs) continue; // only future reminders
      out.push({
        id: `routine-${a.id}`,
        scope: "routines",
        title: fmt(labels.routineTitle, { title: a.title }),
        body: fmt(labels.routineBody, { time: a.start }),
        at: fire,
        href: "/schedule",
      });
    }
  }

  // 2. Goal deadline reminders (active goals due within 7 days).
  if (isEnabled("goals")) {
    for (const g of goals) {
      if (g.status !== "active" || !g.deadline) continue;
      if (g.deadline < todayKey) continue;
      const fire = atTime(new Date(`${g.deadline}T00:00:00`), times.goalsHour);
      // Within the next 7 days and still in the future.
      if (fire <= nowMs || fire > nowMs + 7 * 86_400_000) continue;
      out.push({
        id: `goal-${g.id}`,
        scope: "goals",
        title: labels.goalTitle,
        body: fmt(labels.goalBody, { title: g.title }),
        at: fire,
        href: "/goals",
      });
    }
  }

  // 3. Daily recurring reminders at the user's chosen times.
  const daily: Array<{ section: NotifSection; id: string; time: string; title: string; body: string; href: string }> = [
    { section: "habits", id: "daily-habits", time: times.habits, title: labels.habitsTitle, body: labels.habitsBody, href: "/habits" },
    { section: "sleep", id: "daily-sleep", time: times.sleep, title: labels.sleepTitle, body: labels.sleepBody, href: "/" },
    { section: "journal", id: "daily-journal", time: times.journal, title: labels.journalTitle, body: labels.journalBody, href: "/journal" },
    {
      section: "german",
      id: "daily-german",
      time: times.german,
      title: fmt(labels.studyTitle, { subject: labels.subjectGerman }),
      body: fmt(labels.studyBody, { subject: labels.subjectGerman }),
      href: "/german",
    },
    {
      section: "dentistry",
      id: "daily-dentistry",
      time: times.dentistry,
      title: fmt(labels.studyTitle, { subject: labels.subjectDentistry }),
      body: fmt(labels.studyBody, { subject: labels.subjectDentistry }),
      href: "/dentistry",
    },
  ];

  for (const d of daily) {
    if (!isEnabled(d.section)) continue;
    out.push({ id: d.id, scope: d.section, title: d.title, body: d.body, at: atTime(now, d.time), href: d.href, repeatDaily: true });
  }

  return out;
}
