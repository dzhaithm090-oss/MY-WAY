import { describe, it, expect, beforeEach } from "vitest";
import { db } from "@/lib/db/database";
import {
  createGoal,
  deleteGoal,
  setGoalStatus,
  addMilestone,
  toggleMilestone,
  deleteMilestone,
  listGoals,
  listMilestones,
  goalProgress,
} from "./goalRepository";

beforeEach(async () => {
  await db.goals.clear();
  await db.milestones.clear();
  await db.outbox.clear();
});

describe("goalRepository", () => {
  it("creates an active goal", async () => {
    const g = await createGoal({ title: "  Pass B2  " });
    expect(g.title).toBe("Pass B2");
    expect(g.status).toBe("active");
    expect(await listGoals()).toHaveLength(1);
  });

  it("adds milestones and computes progress", async () => {
    const g = await createGoal({ title: "Goal" });
    const m1 = await addMilestone(g.id, "Step 1");
    await addMilestone(g.id, "Step 2");

    let ms = await listMilestones(g.id);
    expect(ms).toHaveLength(2);
    expect(goalProgress(ms, "active")).toBe(0);

    await toggleMilestone(m1.id);
    ms = await listMilestones(g.id);
    expect(goalProgress(ms, "active")).toBe(50);
  });

  it("falls back to status when there are no milestones", async () => {
    expect(goalProgress([], "active")).toBe(0);
    expect(goalProgress([], "completed")).toBe(100);
  });

  it("changes status", async () => {
    const g = await createGoal({ title: "Goal" });
    await setGoalStatus(g.id, "completed");
    const [stored] = await listGoals();
    expect(stored.status).toBe("completed");
  });

  it("deletes a goal and its milestones", async () => {
    const g = await createGoal({ title: "Goal" });
    await addMilestone(g.id, "Step");
    await deleteGoal(g.id);
    expect(await listGoals()).toHaveLength(0);
    expect(await listMilestones(g.id)).toHaveLength(0);
  });

  it("deletes a single milestone", async () => {
    const g = await createGoal({ title: "Goal" });
    const m = await addMilestone(g.id, "Step");
    await deleteMilestone(m.id);
    expect(await listMilestones(g.id)).toHaveLength(0);
  });
});
