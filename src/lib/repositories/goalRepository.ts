import { db } from "@/lib/db/database";
import { enqueueMutation } from "@/lib/db/outbox";
import { recordEvent } from "@/lib/db/events";
import { newId, nowIso } from "@/lib/db/ids";
import type { Goal, GoalStatus, Milestone, TaskCategory } from "@/lib/db/types";

export interface NewGoalInput {
  title: string;
  description?: string;
  category?: TaskCategory;
  deadline?: string;
}

export async function createGoal(input: NewGoalInput): Promise<Goal> {
  const title = input.title.trim();
  if (!title) throw new Error("Goal title is required");

  const count = await db.goals.count();
  const goal: Goal = {
    id: newId(),
    title,
    description: input.description?.trim() || undefined,
    category: input.category ?? "personal",
    deadline: input.deadline || undefined,
    status: "active",
    order: count,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
  await db.goals.add(goal);
  await enqueueMutation("goal", goal.id, "create", goal);
  return goal;
}

export async function updateGoal(
  id: string,
  patch: Partial<Pick<Goal, "title" | "description" | "category" | "deadline" | "status" | "order">>,
): Promise<void> {
  const changes = { ...patch, updatedAt: nowIso() };
  const n = await db.goals.update(id, changes);
  if (n) {
    await enqueueMutation("goal", id, "update", changes);
    // Completing a goal is a History/achievement-worthy event.
    if (patch.status === "completed") {
      const goal = await db.goals.get(id);
      if (goal) await recordEvent("goals", "goal.completed", id, goal.title);
    }
  }
}

export function setGoalStatus(id: string, status: GoalStatus): Promise<void> {
  return updateGoal(id, { status });
}

export async function deleteGoal(id: string): Promise<void> {
  await db.transaction("rw", db.goals, db.milestones, async () => {
    await db.goals.delete(id);
    await db.milestones.where("goalId").equals(id).delete();
  });
  await enqueueMutation("goal", id, "delete", { id });
}

export function listGoals(): Promise<Goal[]> {
  return db.goals.orderBy("order").toArray();
}

/* ----------------------------- Milestones ----------------------------- */

export async function addMilestone(goalId: string, title: string): Promise<Milestone> {
  const clean = title.trim();
  if (!clean) throw new Error("Milestone title is required");
  const count = await db.milestones.where("goalId").equals(goalId).count();
  const milestone: Milestone = {
    id: newId(),
    goalId,
    title: clean,
    done: false,
    order: count,
    createdAt: nowIso(),
  };
  await db.milestones.add(milestone);
  await enqueueMutation("milestone", milestone.id, "create", milestone);
  return milestone;
}

export async function toggleMilestone(id: string): Promise<void> {
  const m = await db.milestones.get(id);
  if (!m) return;
  const done = !m.done;
  await db.milestones.update(id, { done });
  await enqueueMutation("milestone", id, "update", { done });
  // Completing a milestone is a History/achievement-worthy event.
  if (done) await recordEvent("goals", "milestone.completed", id, m.title);
}

export async function deleteMilestone(id: string): Promise<void> {
  await db.milestones.delete(id);
  await enqueueMutation("milestone", id, "delete", { id });
}

export function listMilestones(goalId: string): Promise<Milestone[]> {
  return db.milestones.where("goalId").equals(goalId).sortBy("order");
}

/** Progress % from milestones, falling back to status when there are none. */
export function goalProgress(milestones: Milestone[], status: GoalStatus): number {
  if (milestones.length > 0) {
    const done = milestones.filter((m) => m.done).length;
    return Math.round((done / milestones.length) * 100);
  }
  return status === "completed" ? 100 : 0;
}
