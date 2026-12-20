"use client";

import { useState } from "react";
import { Plus, Trash2, Check, Flag, CalendarClock, RotateCcw } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { formatPercent } from "@/lib/format";
import { useGoalsWithProgress, type GoalWithProgress } from "@/hooks/useGoals";
import {
  createGoal,
  deleteGoal,
  setGoalStatus,
  addMilestone,
  toggleMilestone,
  deleteMilestone,
} from "@/lib/repositories/goalRepository";
import { getTypeMeta } from "@/lib/dashboard-meta";
import { TASK_CATEGORIES, type TaskCategory } from "@/lib/db/types";
import { cn } from "@/lib/utils";

export function GoalsView() {
  const { dict: t, locale } = useLanguage();
  const goals = useGoalsWithProgress();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<TaskCategory>("personal");
  const [deadline, setDeadline] = useState("");

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await createGoal({ title, category, deadline: deadline || undefined });
    setTitle("");
    setCategory("personal");
    setDeadline("");
  };

  return (
    <Container className="max-w-3xl space-y-6 py-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t.goals.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t.goals.subtitle}</p>
      </div>

      <Card className="p-4">
        <form onSubmit={handleAdd} className="flex flex-col gap-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.goals.titlePlaceholder}
            aria-label={t.goals.titleLabel}
            className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <label htmlFor="goal-category" className="text-xs font-medium text-muted-foreground">
                {t.planner.categoryLabel}
              </label>
              <select
                id="goal-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as TaskCategory)}
                className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {TASK_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {t.planner.categories[c]}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="goal-deadline" className="text-xs font-medium text-muted-foreground">
                {t.goals.deadlineLabel}
              </label>
              <input
                id="goal-deadline"
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="h-10 rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <Button type="submit" disabled={!title.trim()} className="sm:ms-auto">
              <Plus className="size-4" strokeWidth={2} />
              {t.goals.addGoal}
            </Button>
          </div>
        </form>
      </Card>

      {goals && goals.length === 0 && (
        <Card className="flex flex-col items-center p-10 text-center">
          <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
            <Flag className="size-6" strokeWidth={1.5} />
          </span>
          <h2 className="mt-4 font-semibold">{t.goals.emptyTitle}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{t.goals.emptyDesc}</p>
        </Card>
      )}

      <div className="space-y-4">
        {goals?.map((g) => (
          <GoalCard key={g.goal.id} data={g} locale={locale} t={t} />
        ))}
      </div>
    </Container>
  );
}

function GoalCard({
  data,
  locale,
  t,
}: {
  data: GoalWithProgress;
  locale: "ar" | "fr";
  t: ReturnType<typeof useLanguage>["dict"];
}) {
  const { goal, milestones, progress } = data;
  const meta = getTypeMeta(goal.category);
  const [newMilestone, setNewMilestone] = useState("");
  const isDone = goal.status === "completed";

  const handleAddMilestone = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMilestone.trim()) return;
    await addMilestone(goal.id, newMilestone);
    setNewMilestone("");
  };

  return (
    <Card className={cn("p-5", isDone && "opacity-80")}>
      <div className="flex items-start gap-3">
        <span className={cn("flex size-9 items-center justify-center rounded-lg", meta.tint)}>
          <meta.icon className="size-5" strokeWidth={1.75} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className={cn("truncate font-semibold", isDone && "line-through")}>{goal.title}</h2>
            {isDone && (
              <Badge variant="accent" className="text-[10px]">
                {t.goals.completed}
              </Badge>
            )}
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span>{t.planner.categories[goal.category]}</span>
            {goal.deadline && (
              <span className="inline-flex items-center gap-1">
                <CalendarClock className="size-3.5" />
                {goal.deadline}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant={isDone ? "outline" : "accent"}
            size="sm"
            onClick={() => setGoalStatus(goal.id, isDone ? "active" : "completed")}
          >
            {isDone ? <RotateCcw className="size-4" /> : <Check className="size-4" strokeWidth={2.5} />}
            {isDone ? t.goals.reopen : t.goals.markDone}
          </Button>
          <button
            type="button"
            onClick={() => deleteGoal(goal.id)}
            aria-label={t.common.delete}
            title={t.common.delete}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <Progress value={progress} className="flex-1" />
        <span className="w-10 text-end text-xs font-semibold tabular-nums">
          {formatPercent(progress, locale)}
        </span>
      </div>

      {/* Milestones */}
      <ul className="mt-4 space-y-1.5">
        {milestones.map((m) => (
          <li key={m.id} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleMilestone(m.id)}
              aria-pressed={m.done}
              className={cn(
                "flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                m.done ? "border-accent bg-accent text-accent-foreground" : "border-border hover:border-accent",
              )}
            >
              {m.done && <Check className="size-3.5" strokeWidth={3} />}
            </button>
            <span className={cn("flex-1 text-sm", m.done && "text-muted-foreground line-through")}>
              {m.title}
            </span>
            <button
              type="button"
              onClick={() => deleteMilestone(m.id)}
              aria-label={t.common.delete}
              className="rounded p-1 text-muted-foreground opacity-0 transition-opacity hover:text-rose-600 group-hover:opacity-100 focus:opacity-100"
            >
              <Trash2 className="size-3.5" />
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={handleAddMilestone} className="mt-3 flex items-center gap-2">
        <input
          value={newMilestone}
          onChange={(e) => setNewMilestone(e.target.value)}
          placeholder={t.goals.milestonePlaceholder}
          aria-label={t.goals.milestonePlaceholder}
          className="h-9 flex-1 rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
        <Button type="submit" variant="outline" size="sm" disabled={!newMilestone.trim()}>
          <Plus className="size-4" strokeWidth={2} />
          {t.goals.addMilestone}
        </Button>
      </form>
    </Card>
  );
}
