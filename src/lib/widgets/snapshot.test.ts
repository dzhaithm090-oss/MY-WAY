import { describe, it, expect, beforeEach } from "vitest";
import { buildWidgetSnapshot } from "./snapshot";
import { WIDGET_SCHEMA } from "./types";
import { db } from "@/lib/db/database";
import { toDateKey } from "@/lib/datetime";
import { createTask, toggleTask } from "@/lib/repositories/taskRepository";
import { createGoal, addMilestone, toggleMilestone } from "@/lib/repositories/goalRepository";
import { createHabit, toggleHabitEntry } from "@/lib/repositories/habitRepository";

async function clearAll() {
  await Promise.all([
    db.tasks.clear(),
    db.goals.clear(),
    db.milestones.clear(),
    db.habits.clear(),
    db.habitEntries.clear(),
    db.journal.clear(),
    db.events.clear(),
  ]);
}

beforeEach(clearAll);

describe("buildWidgetSnapshot (real data from existing repositories)", () => {
  it("returns a zeroed, well-formed snapshot when there is no data", async () => {
    const s = await buildWidgetSnapshot("fr");
    expect(s.schema).toBe(WIDGET_SCHEMA);
    expect(s.locale).toBe("fr");
    expect(s.daily.progress).toBe(0);
    expect(s.daily.tasksTotal).toBe(0);
    expect(s.goals.active).toBe(0);
    expect(s.goals.items).toEqual([]);
    expect(s.journal.journaledToday).toBe(false);
    expect(s.motivation.length).toBeGreaterThan(0);
  });

  it("reflects real tasks, habits and goals", async () => {
    const today = toDateKey(new Date());

    const t1 = await createTask({ title: "A", date: today });
    await createTask({ title: "B", date: today });
    await toggleTask(t1.id); // 1 of 2 tasks done

    const h = await createHabit({ name: "Lire", category: "general", polarity: "good", targetPerWeek: 7 });
    await toggleHabitEntry(h.id, today); // done today

    const g = await createGoal({ title: "Objectif", category: "general" });
    const m1 = await addMilestone(g.id, "étape 1");
    await addMilestone(g.id, "étape 2");
    await toggleMilestone(m1.id); // 1 of 2 milestones -> 50%

    const s = await buildWidgetSnapshot("ar");

    expect(s.daily.tasksTotal).toBe(2);
    expect(s.daily.tasksDone).toBe(1);
    expect(s.daily.tasksRemaining).toBe(1);
    expect(s.habits.total).toBe(1);
    expect(s.habits.doneToday).toBe(1);
    // Composite daily progress over tasks + habits: (1 + 1) / (2 + 1) = 67%.
    expect(s.daily.progress).toBe(67);
    expect(s.goals.active).toBe(1);
    expect(s.goals.items[0]).toEqual({ title: "Objectif", progress: 50 });
  });

  it("never emits Arabic-Indic digits (all values are numbers)", async () => {
    const s = await buildWidgetSnapshot("ar");
    expect(typeof s.daily.progress).toBe("number");
    expect(typeof s.achievements.points).toBe("number");
  });
});
