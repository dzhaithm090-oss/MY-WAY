import { describe, it, expect, beforeEach } from "vitest";
import { db, MaVieDatabase } from "./database";
import { createTask, toggleTask } from "@/lib/repositories/taskRepository";
import { createJournalEntry } from "@/lib/repositories/journalRepository";
import { createGoal, setGoalStatus } from "@/lib/repositories/goalRepository";
import { createHabit, toggleHabitEntry } from "@/lib/repositories/habitRepository";
import { deriveAchievements } from "@/lib/achievements/engine";
import { toDateKey } from "@/lib/dates";

beforeEach(async () => {
  await db.tasks.clear();
  await db.habits.clear();
  await db.habitEntries.clear();
  await db.goals.clear();
  await db.milestones.clear();
  await db.journal.clear();
  await db.outbox.clear();
  await db.events.clear();
});

describe("persistence across an app restart (IndexedDB)", () => {
  it("keeps points, level, streak and achievements after close + reopen", async () => {
    const todayKey = toDateKey(new Date());

    // 1) Register NEW activity through the real repositories (writes to IndexedDB).
    const t1 = await createTask({ title: "Task A", date: todayKey });
    await toggleTask(t1.id); // task.completed  (+5)
    const t2 = await createTask({ title: "Task B", date: todayKey });
    await toggleTask(t2.id); // task.completed  (+5)
    const h = await createHabit({ name: "Water" });
    await toggleHabitEntry(h.id, todayKey); // habit.checked (+3)
    await createJournalEntry({ date: todayKey, body: "a good day", mood: 4 }); // +4
    const g = await createGoal({ title: "Finish module" });
    await setGoalStatus(g.id, "completed"); // goal.completed (+20)

    const today = new Date();
    const before = deriveAchievements(await db.events.toArray(), today);
    const eventCount = await db.events.count();

    expect(eventCount).toBe(5);
    expect(before.points).toBe(37); // 5 + 5 + 3 + 4 + 20
    expect(before.metrics.tasksCompleted).toBe(2);
    expect(before.currentStreak).toBe(1);
    expect(before.achievements.find((a) => a.id === "first-task")?.unlocked).toBe(true);
    expect(before.achievements.find((a) => a.id === "first-goal")?.unlocked).toBe(true);

    // 2) Simulate CLOSING the app: drop the IndexedDB connection.
    db.close();

    // 3) Simulate REOPENING the app: a brand-new connection to the same
    //    database name ("mavie") — exactly what a page reload does.
    const reopened = new MaVieDatabase();
    await reopened.open();
    const persisted = await reopened.events.toArray();

    // 4) Everything survived and re-derives identically.
    expect(persisted).toHaveLength(eventCount);
    const after = deriveAchievements(persisted, today);
    expect(after.points).toBe(before.points);
    expect(after.level).toBe(before.level);
    expect(after.currentStreak).toBe(before.currentStreak);
    expect(after.unlockedCount).toBe(before.unlockedCount);
    expect(after.metrics).toEqual(before.metrics);
    expect(after.achievements.map((a) => a.unlocked)).toEqual(
      before.achievements.map((a) => a.unlocked),
    );

    // Restore the shared connection for cleanliness.
    reopened.close();
    await db.open();
  });
});
