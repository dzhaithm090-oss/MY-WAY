"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, CalendarRange } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { TaskRow } from "@/components/tasks/TaskRow";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useNow, toDateKey, dateFromKey, formatDayLabel } from "@/lib/datetime";
import { useTasksByDate, useTaskStats } from "@/hooks/useTasks";
import {
  createTask,
  toggleTask,
  deleteTask,
  moveTask,
} from "@/lib/repositories/taskRepository";
import { TASK_CATEGORIES, type TaskCategory } from "@/lib/db/types";
import { formatNumber, formatPercent } from "@/lib/format";

export function PlannerView() {
  const { dict: t, locale } = useLanguage();
  const now = useNow();

  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const activeKey = selectedKey ?? (now ? toDateKey(now) : null);
  const isToday = !!now && activeKey === toDateKey(now);

  const tasks = useTasksByDate(activeKey);
  const stats = useTaskStats(activeKey);

  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  const [category, setCategory] = useState<TaskCategory>("general");

  const shiftDay = (delta: number) => {
    if (!activeKey) return;
    const d = dateFromKey(activeKey);
    d.setDate(d.getDate() + delta);
    setSelectedKey(toDateKey(d));
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !activeKey) return;
    await createTask({ title, date: activeKey, time: time || undefined, category });
    setTitle("");
    setTime("");
    setCategory("general");
  };

  const dateLabel =
    activeKey && now ? formatDayLabel(dateFromKey(activeKey), locale) : "…";

  const labels = {
    moveUp: t.planner.moveUp,
    moveDown: t.planner.moveDown,
    delete: t.common.delete,
  };

  return (
    <Container className="max-w-3xl space-y-6 py-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t.planner.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t.planner.subtitle}</p>
      </div>

      {/* Day navigation */}
      <div className="flex items-center justify-between gap-3">
        <Button
          variant="outline"
          size="icon"
          aria-label={t.planner.previousDay}
          onClick={() => shiftDay(-1)}
        >
          <ChevronLeft className="size-5 rtl:rotate-180" />
        </Button>

        <div className="flex items-center gap-2 text-center">
          <CalendarRange className="size-4 text-accent" strokeWidth={1.75} />
          <span className="font-medium">{dateLabel}</span>
          {!isToday && now && (
            <Button variant="ghost" size="sm" onClick={() => setSelectedKey(toDateKey(now))}>
              {t.planner.today}
            </Button>
          )}
        </div>

        <Button
          variant="outline"
          size="icon"
          aria-label={t.planner.nextDay}
          onClick={() => shiftDay(1)}
        >
          <ChevronRight className="size-5 rtl:rotate-180" />
        </Button>
      </div>

      {/* Composer */}
      <Card className="p-4">
        <form onSubmit={handleAdd} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1 space-y-1.5">
            <label htmlFor="task-title" className="text-xs font-medium text-muted-foreground">
              {t.planner.addButton}
            </label>
            <input
              id="task-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t.planner.addPlaceholder}
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="task-time" className="text-xs font-medium text-muted-foreground">
              {t.planner.timeLabel}
            </label>
            <input
              id="task-time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="h-10 rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="task-category" className="text-xs font-medium text-muted-foreground">
              {t.planner.categoryLabel}
            </label>
            <select
              id="task-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as TaskCategory)}
              className="h-10 rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {TASK_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {t.planner.categories[c]}
                </option>
              ))}
            </select>
          </div>
          <Button type="submit" disabled={!title.trim()}>
            <Plus className="size-4" strokeWidth={2} />
            {t.planner.addButton}
          </Button>
        </form>
      </Card>

      {/* Stats */}
      {tasks && tasks.length > 0 && (
        <div className="flex items-center gap-3">
          <Progress value={stats.percent} className="flex-1" />
          <span className="text-sm tabular-nums text-muted-foreground">
            {formatNumber(stats.completed, locale)} / {formatNumber(stats.total, locale)} ·{" "}
            {formatPercent(stats.percent, locale)}
          </span>
        </div>
      )}

      {/* List / empty state */}
      {tasks && tasks.length === 0 ? (
        <Card className="flex flex-col items-center p-10 text-center">
          <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
            <CalendarRange className="size-6" strokeWidth={1.5} />
          </span>
          <h2 className="mt-4 font-semibold">{t.planner.emptyTitle}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{t.planner.emptyDesc}</p>
        </Card>
      ) : (
        <div className="flex flex-col gap-2">
          {tasks?.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              categoryLabel={t.planner.categories[task.category]}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onMoveUp={(id) => moveTask(id, "up")}
              onMoveDown={(id) => moveTask(id, "down")}
              labels={labels}
            />
          ))}
        </div>
      )}
    </Container>
  );
}
