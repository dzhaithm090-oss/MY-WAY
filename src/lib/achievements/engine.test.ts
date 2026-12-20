import { describe, it, expect } from "vitest";
import {
  deriveAchievements,
  cumulativePoints,
  levelFromPoints,
  emptyWeekly,
} from "./engine";
import type { DomainEvent, DomainEventType } from "@/lib/db/types";

const TODAY = new Date(2026, 11, 18, 12);

let seq = 0;
function ev(type: DomainEventType, date: Date): DomainEvent {
  seq += 1;
  return {
    id: `e${seq}`,
    module: "planner",
    type,
    entityId: `x${seq}`,
    title: "t",
    createdAt: date.toISOString(),
  };
}

const day = (offset: number, hour = 10) =>
  new Date(2026, 11, 18 + offset, hour);

describe("level math", () => {
  it("uses a growing cumulative curve", () => {
    expect(cumulativePoints(1)).toBe(0);
    expect(cumulativePoints(2)).toBe(50);
    expect(cumulativePoints(3)).toBe(150);
    expect(cumulativePoints(4)).toBe(300);
  });

  it("maps points to the right level", () => {
    expect(levelFromPoints(0)).toBe(1);
    expect(levelFromPoints(49)).toBe(1);
    expect(levelFromPoints(50)).toBe(2);
    expect(levelFromPoints(149)).toBe(2);
    expect(levelFromPoints(150)).toBe(3);
  });
});

describe("emptyWeekly", () => {
  it("returns three zero-progress goals", () => {
    const w = emptyWeekly();
    expect(w).toHaveLength(3);
    expect(w.every((g) => g.current === 0)).toBe(true);
  });
});

describe("deriveAchievements", () => {
  const events: DomainEvent[] = [
    ev("task.completed", day(0)),
    ev("task.completed", day(0)),
    ev("task.completed", day(0)),
    ev("journal.created", day(0)),
    ev("goal.completed", day(0)),
    ev("milestone.completed", day(0)),
    ev("habit.checked", day(0)),
    ev("habit.checked", day(-1)),
    ev("habit.checked", day(-2)),
  ];

  const snap = deriveAchievements(events, TODAY);

  it("sums points per event type", () => {
    // 3*5 + 4 + 20 + 8 + 3*3 = 15 + 4 + 20 + 8 + 9 = 56
    expect(snap.points).toBe(56);
    expect(snap.level).toBe(2);
  });

  it("counts metrics", () => {
    expect(snap.metrics).toEqual({
      tasksCompleted: 3,
      habitsChecked: 3,
      milestonesCompleted: 1,
      goalsCompleted: 1,
      journalEntries: 1,
      focusSessions: 0,
      germanLessons: 0,
    });
  });

  it("computes a 3-day activity streak ending today", () => {
    expect(snap.currentStreak).toBe(3);
  });

  it("derives this week's goal progress", () => {
    const tasks = snap.weekly.find((g) => g.key === "tasks");
    const habits = snap.weekly.find((g) => g.key === "habits");
    expect(tasks?.current).toBe(3);
    expect(habits?.current).toBe(3);
  });

  it("unlocks the right achievements", () => {
    const unlocked = snap.achievements.filter((a) => a.unlocked).map((a) => a.id);
    expect(unlocked).toContain("first-task");
    expect(unlocked).toContain("first-goal");
    expect(unlocked).not.toContain("streak-7");
    expect(unlocked).not.toContain("points-250");
    expect(snap.unlockedCount).toBe(unlocked.length);
  });

  it("is empty for no events", () => {
    const zero = deriveAchievements([], TODAY);
    expect(zero.points).toBe(0);
    expect(zero.level).toBe(1);
    expect(zero.currentStreak).toBe(0);
    expect(zero.unlockedCount).toBe(0);
  });
});
