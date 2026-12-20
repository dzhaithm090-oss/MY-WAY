"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/database";
import type { Goal, Milestone } from "@/lib/db/types";
import { goalProgress } from "@/lib/repositories/goalRepository";

export interface GoalWithProgress {
  goal: Goal;
  milestones: Milestone[];
  progress: number;
}

export function useGoalsWithProgress(): GoalWithProgress[] | undefined {
  return useLiveQuery<GoalWithProgress[]>(async () => {
    const goals = await db.goals.orderBy("order").toArray();
    const result: GoalWithProgress[] = [];
    for (const goal of goals) {
      const milestones = await db.milestones.where("goalId").equals(goal.id).sortBy("order");
      result.push({ goal, milestones, progress: goalProgress(milestones, goal.status) });
    }
    return result;
  }, []);
}
