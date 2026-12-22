import { describe, it, expect } from "vitest";
import { buildSchedule, DEFAULT_TIMES, type NotifLabels } from "./scheduler";
import type { ScheduleActivity, Goal } from "@/lib/db/types";

const labels: NotifLabels = {
  routineTitle: "Rappel : {title}",
  routineBody: "À {time}",
  goalTitle: "Échéance",
  goalBody: "« {title} » bientôt",
  habitsTitle: "Habitudes",
  habitsBody: "Valide tes habitudes.",
  sleepTitle: "Dodo",
  sleepBody: "Au lit.",
  journalTitle: "Journal",
  journalBody: "Écris.",
  studyTitle: "Révision — {subject}",
  studyBody: "Révise : {subject}.",
  subjectGerman: "Allemand",
  subjectDentistry: "Dentaire",
};

const act = (p: Partial<ScheduleActivity>): ScheduleActivity => ({
  id: "a1",
  profileId: "p",
  title: "Activité",
  categoryKey: "other",
  date: "2026-06-15",
  start: "08:00",
  priority: "medium",
  status: "planned",
  reminderEnabled: 0,
  createdAt: "",
  updatedAt: "",
  ...p,
});

const goal = (p: Partial<Goal>): Goal => ({
  id: "g1",
  title: "Objectif",
  category: "general",
  status: "active",
  order: 0,
  createdAt: "",
  updatedAt: "",
  ...p,
});

const now = new Date("2026-06-15T10:00:00");
const allOn = () => true;

describe("buildSchedule", () => {
  it("includes a future routine reminder from the existing reminder fields", () => {
    const list = buildSchedule({
      now,
      isEnabled: allOn,
      times: DEFAULT_TIMES,
      activities: [act({ id: "x", title: "Cours", date: "2026-06-15", start: "14:00", reminderEnabled: 1, reminderMinutes: 30 })],
      goals: [],
      labels,
    });
    const r = list.find((n) => n.id === "routine-x");
    expect(r).toBeTruthy();
    expect(r!.scope).toBe("routines");
    expect(r!.title).toContain("Cours");
    expect(r!.body).toContain("14:00");
    // Fires at 13:30 (14:00 minus 30 min).
    expect(new Date(r!.at).getHours()).toBe(13);
    expect(new Date(r!.at).getMinutes()).toBe(30);
  });

  it("skips past, completed, and reminder-off activities", () => {
    const list = buildSchedule({
      now,
      isEnabled: allOn,
      times: DEFAULT_TIMES,
      activities: [
        act({ id: "past", start: "08:00", reminderEnabled: 1 }), // already passed
        act({ id: "done", start: "15:00", reminderEnabled: 1, status: "completed" }),
        act({ id: "off", start: "16:00", reminderEnabled: 0 }),
      ],
      goals: [],
      labels,
    });
    expect(list.some((n) => n.id.startsWith("routine-"))).toBe(false);
  });

  it("schedules an active goal deadline within 7 days and ignores others", () => {
    const list = buildSchedule({
      now,
      isEnabled: allOn,
      times: DEFAULT_TIMES,
      activities: [],
      goals: [
        goal({ id: "soon", title: "Rendre mémoire", deadline: "2026-06-18" }),
        goal({ id: "past", title: "Vieux", deadline: "2026-06-10" }),
        goal({ id: "far", title: "Loin", deadline: "2026-09-01" }),
        goal({ id: "archived", title: "Archivé", deadline: "2026-06-17", status: "archived" }),
      ],
      labels,
    });
    const ids = list.filter((n) => n.scope === "goals").map((n) => n.id);
    expect(ids).toEqual(["goal-soon"]);
  });

  it("emits daily recurring reminders only for enabled sections", () => {
    const onlyHabits = buildSchedule({
      now,
      isEnabled: (s) => s === "habits",
      times: DEFAULT_TIMES,
      activities: [],
      goals: [],
      labels,
    });
    const daily = onlyHabits.filter((n) => n.repeatDaily);
    expect(daily).toHaveLength(1);
    expect(daily[0].id).toBe("daily-habits");
    expect(daily[0].repeatDaily).toBe(true);
  });

  it("produces all five daily reminders when everything is enabled", () => {
    const list = buildSchedule({ now, isEnabled: allOn, times: DEFAULT_TIMES, activities: [], goals: [], labels });
    const ids = list.filter((n) => n.repeatDaily).map((n) => n.id).sort();
    expect(ids).toEqual(["daily-dentistry", "daily-german", "daily-habits", "daily-journal", "daily-sleep"]);
  });
});
