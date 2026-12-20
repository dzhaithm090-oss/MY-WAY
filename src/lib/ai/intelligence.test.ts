import { describe, it, expect } from "vitest";
import {
  effortOf,
  topPriorities,
  recommendForEnergy,
  allocatePlan,
  challengeProgress,
  coachReport,
  motivationIndex,
  type AiSnapshot,
} from "./intelligence";
import type { AiChallenge, Habit, Task } from "@/lib/db/types";
import type { HabitWithStats } from "@/hooks/useHabits";
import type { GoalWithProgress } from "@/hooks/useGoals";

function task(partial: Partial<Task> & Pick<Task, "title">): Task {
  return {
    id: partial.id ?? partial.title,
    title: partial.title,
    done: partial.done ?? false,
    category: partial.category ?? "general",
    date: partial.date ?? "2026-01-01",
    time: partial.time,
    order: partial.order ?? 0,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  };
}

function habitStat(name: string, over: Partial<HabitWithStats> = {}): HabitWithStats {
  const habit: Habit = {
    id: name,
    name,
    category: "general",
    polarity: "good",
    targetPerWeek: 7,
    order: 0,
    archived: 0,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  } as Habit;
  return {
    habit,
    doneDates: new Set(),
    streak: over.streak ?? 0,
    last7: over.last7 ?? 0,
    consistency: over.consistency ?? 0,
    doneToday: over.doneToday ?? false,
    ...over,
  };
}

function goal(title: string, progress: number, deadline?: string): GoalWithProgress {
  return {
    goal: {
      id: title,
      title,
      category: "general",
      status: "active",
      deadline,
      order: 0,
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    } as GoalWithProgress["goal"],
    milestones: [],
    progress,
  };
}

function snapshot(over: Partial<AiSnapshot> = {}): AiSnapshot {
  return {
    todayKey: "2026-01-01",
    now: new Date("2026-01-01T08:00:00"),
    tasksToday: [],
    goals: [],
    habits: [],
    activitiesToday: [],
    focusMinutesToday: 0,
    energy: null,
    challenges: [],
    ...over,
  };
}

describe("effortOf", () => {
  it("rates study/exam tasks as high effort", () => {
    expect(effortOf(task({ title: "révision de pharmaco" }))).toBe("high");
    expect(effortOf(task({ title: "امتحان الغد" }))).toBe("high");
  });
  it("rates errands as low effort", () => {
    expect(effortOf(task({ title: "courses" }))).toBe("low");
  });
  it("uses category when the title is neutral", () => {
    expect(effortOf(task({ title: "Lektion 5", category: "german" }))).toBe("high");
    expect(effortOf(task({ title: "note", category: "journal" }))).toBe("low");
    expect(effortOf(task({ title: "something", category: "general" }))).toBe("medium");
  });
});

describe("topPriorities", () => {
  it("ranks a near goal deadline and a timed task above an untimed task", () => {
    const s = snapshot({
      tasksToday: [task({ title: "timed", time: "09:00" }), task({ title: "loose" })],
      goals: [goal("thesis", 20, "2026-01-02")],
    });
    const out = topPriorities(s, 3);
    expect(out[0].key).toBe("goalDeadline"); // deadline tomorrow outranks all
    expect(out.map((i) => i.key)).toContain("taskDue");
    expect(out.map((i) => i.key)).toContain("taskTodo");
  });

  it("returns nothing when all is done", () => {
    const s = snapshot({ tasksToday: [task({ title: "x", done: true })] });
    expect(topPriorities(s)).toHaveLength(0);
  });
});

describe("recommendForEnergy", () => {
  it("prefers high-effort tasks when energy is high", () => {
    const tasks = [task({ title: "courses" }), task({ title: "révision anatomie" })];
    const rec = recommendForEnergy(tasks, "high");
    expect(rec[0].title).toBe("révision anatomie");
  });
  it("prefers low-effort tasks when energy is low", () => {
    const tasks = [task({ title: "révision anatomie" }), task({ title: "courses" })];
    const rec = recommendForEnergy(tasks, "low");
    expect(rec[0].title).toBe("courses");
  });
});

describe("allocatePlan", () => {
  it("does not overlap a busy appointment and inserts breaks", () => {
    const s = snapshot({
      tasksToday: [
        task({ title: "t1" }),
        task({ title: "t2" }),
        task({ title: "t3" }),
        task({ title: "t4" }),
        task({ title: "t5" }),
      ],
      activitiesToday: [
        {
          id: "a1",
          profileId: "local",
          title: "clinic",
          categoryKey: "general",
          date: "2026-01-01",
          start: "09:00",
          end: "10:00",
          priority: "medium",
          status: "planned",
          createdAt: "2026-01-01T00:00:00.000Z",
          updatedAt: "2026-01-01T00:00:00.000Z",
        } as AiSnapshot["activitiesToday"][number],
      ],
    });
    const plan = allocatePlan(s);
    const busy = plan.find((b) => b.kind === "busy");
    expect(busy).toBeTruthy();
    // No task block overlaps the 09:00–10:00 busy window.
    const overlap = plan.some(
      (b) => b.kind === "task" && b.start < "10:00" && b.end > "09:00",
    );
    expect(overlap).toBe(false);
    expect(plan.some((b) => b.kind === "break")).toBe(true);
  });
});

describe("challengeProgress", () => {
  it("computes percent, day index and streak", () => {
    const c: AiChallenge = {
      id: "c1",
      profileId: "local",
      title: "read",
      dailyActivity: "read 20p",
      startDate: "2026-01-01",
      durationDays: 30,
      status: "active",
      done: ["2026-01-01", "2026-01-02", "2026-01-03"],
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    };
    const p = challengeProgress(c, "2026-01-03");
    expect(p.doneCount).toBe(3);
    expect(p.percent).toBe(10);
    expect(p.dayIndex).toBe(3);
    expect(p.streak).toBe(3);
    expect(p.doneToday).toBe(true);
  });
});

describe("coachReport", () => {
  it("praises strong consistency and warns on slipping", () => {
    const strong = coachReport(snapshot({ habits: [habitStat("a", { consistency: 90, streak: 10 })] }));
    expect(strong.headline.key).toBe("coachStrong");

    const weak = coachReport(snapshot({ habits: [habitStat("b", { consistency: 20 })] }));
    expect(weak.headline.key).toBe("coachRebuild");
    expect(weak.points.some((p) => p.key === "coachSlip")).toBe(true);
  });
  it("invites the user to start when there is no data", () => {
    expect(coachReport(snapshot()).headline.key).toBe("coachStart");
  });
});

describe("motivationIndex", () => {
  it("is deterministic and in range", () => {
    const i = motivationIndex("2026-01-01", 6);
    expect(i).toBe(motivationIndex("2026-01-01", 6));
    expect(i).toBeGreaterThanOrEqual(0);
    expect(i).toBeLessThan(6);
  });
});
