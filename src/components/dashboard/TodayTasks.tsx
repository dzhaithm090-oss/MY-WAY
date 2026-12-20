"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, ArrowRight, ListChecks } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TaskRow } from "@/components/tasks/TaskRow";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useNow, toDateKey } from "@/lib/datetime";
import { useTasksByDate, useTaskStats } from "@/hooks/useTasks";
import { createTask, toggleTask } from "@/lib/repositories/taskRepository";
import { formatNumber } from "@/lib/format";

export function TodayTasks() {
  const { dict: t, locale } = useLanguage();
  const now = useNow();
  const todayKey = now ? toDateKey(now) : null;

  const tasks = useTasksByDate(todayKey);
  const stats = useTaskStats(todayKey);
  const [title, setTitle] = useState("");

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !todayKey) return;
    await createTask({ title, date: todayKey });
    setTitle("");
  };

  return (
    <Card className="p-6">
      <SectionHeader
        title={t.dashboard.planner.title}
        subtitle={t.dashboard.planner.subtitle}
        action={
          <Link
            href="/planner"
            className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {t.dashboard.planner.viewInPlanner}
            <ArrowRight className="size-4 rtl:rotate-180" strokeWidth={2} />
          </Link>
        }
      />

      <form onSubmit={handleAdd} className="mt-4 flex items-center gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={t.dashboard.planner.quickAddPlaceholder}
          aria-label={t.dashboard.planner.quickAddPlaceholder}
          className="h-10 flex-1 rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
        <Button type="submit" size="icon" disabled={!title.trim()} aria-label={t.common.add}>
          <Plus className="size-4" strokeWidth={2} />
        </Button>
      </form>

      <div className="mt-4 flex flex-col gap-2">
        {tasks && tasks.length === 0 && (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border py-8 text-center">
            <ListChecks className="size-6 text-muted-foreground" strokeWidth={1.5} />
            <p className="text-sm text-muted-foreground">{t.dashboard.planner.empty}</p>
          </div>
        )}
        {tasks?.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            categoryLabel={t.planner.categories[task.category]}
            onToggle={toggleTask}
            compact
          />
        ))}
      </div>

      {tasks && tasks.length > 0 && (
        <div className="mt-4 flex items-center gap-4 border-t border-border pt-4 text-sm text-muted-foreground">
          {stats.remaining === 0 ? (
            <span className="font-medium text-emerald-600 dark:text-emerald-400">
              {t.dashboard.planner.allDone}
            </span>
          ) : (
            <>
              <span>
                <span className="font-semibold text-foreground">
                  {formatNumber(stats.completed, locale)}
                </span>{" "}
                {t.dashboard.planner.completed}
              </span>
              <span>
                <span className="font-semibold text-foreground">
                  {formatNumber(stats.remaining, locale)}
                </span>{" "}
                {t.dashboard.planner.remaining}
              </span>
            </>
          )}
        </div>
      )}
    </Card>
  );
}
