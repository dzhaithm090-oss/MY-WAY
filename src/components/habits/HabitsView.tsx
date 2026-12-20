"use client";

import { useState } from "react";
import { Plus, Flame, Trash2, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useNow } from "@/lib/datetime";
import { toDateKey, addDaysKey } from "@/lib/dates";
import { formatNumber, formatPercent } from "@/lib/format";
import { useHabitsWithStats } from "@/hooks/useHabits";
import { createHabit, deleteHabit, toggleHabitEntry } from "@/lib/repositories/habitRepository";
import { getTypeMeta } from "@/lib/dashboard-meta";
import { TASK_CATEGORIES, type TaskCategory, type HabitPolarity } from "@/lib/db/types";
import { cn } from "@/lib/utils";

export function HabitsView() {
  const { dict: t, locale } = useLanguage();
  const now = useNow();
  const habits = useHabitsWithStats(now);

  const [name, setName] = useState("");
  const [category, setCategory] = useState<TaskCategory>("habits");
  const [polarity, setPolarity] = useState<HabitPolarity>("good");

  const todayKey = now ? toDateKey(now) : null;
  const last7Keys = todayKey
    ? Array.from({ length: 7 }, (_, i) => addDaysKey(todayKey, -(6 - i)))
    : [];
  const dayInitials = last7Keys.map((k) =>
    new Intl.DateTimeFormat(locale === "ar" ? "ar" : "fr-FR", { weekday: "narrow" }).format(
      new Date(k),
    ),
  );

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await createHabit({ name, category, polarity });
    setName("");
    setCategory("habits");
    setPolarity("good");
  };

  return (
    <Container className="max-w-3xl space-y-6 py-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t.habits.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t.habits.subtitle}</p>
      </div>

      {/* Create habit */}
      <Card className="p-4">
        <form onSubmit={handleAdd} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1 space-y-1.5">
            <label htmlFor="habit-name" className="text-xs font-medium text-muted-foreground">
              {t.habits.nameLabel}
            </label>
            <input
              id="habit-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.habits.namePlaceholder}
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="habit-category" className="text-xs font-medium text-muted-foreground">
              {t.planner.categoryLabel}
            </label>
            <select
              id="habit-category"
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
          <div className="space-y-1.5">
            <label htmlFor="habit-polarity" className="text-xs font-medium text-muted-foreground">
              {t.habits.typeLabel}
            </label>
            <select
              id="habit-polarity"
              value={polarity}
              onChange={(e) => setPolarity(e.target.value as HabitPolarity)}
              className="h-10 rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="good">{t.habits.good}</option>
              <option value="bad">{t.habits.bad}</option>
            </select>
          </div>
          <Button type="submit" disabled={!name.trim()}>
            <Plus className="size-4" strokeWidth={2} />
            {t.common.add}
          </Button>
        </form>
      </Card>

      {/* Empty state */}
      {habits && habits.length === 0 && (
        <Card className="flex flex-col items-center p-10 text-center">
          <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
            <Flame className="size-6" strokeWidth={1.5} />
          </span>
          <h2 className="mt-4 font-semibold">{t.habits.emptyTitle}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{t.habits.emptyDesc}</p>
        </Card>
      )}

      {/* Habit list */}
      <div className="space-y-3">
        {habits?.map(({ habit, doneDates, streak, consistency, doneToday }) => {
          const meta = getTypeMeta(habit.category);
          return (
            <Card key={habit.id} className="p-4">
              <div className="flex items-center gap-3">
                <span className={cn("flex size-9 items-center justify-center rounded-lg", meta.tint)}>
                  <meta.icon className="size-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate font-medium">{habit.name}</p>
                    {habit.polarity === "bad" && (
                      <Badge variant="outline" className="text-[10px]">
                        {t.habits.bad}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {t.planner.categories[habit.category]} · {t.habits.consistency}{" "}
                    {formatPercent(consistency, locale)}
                  </p>
                </div>

                {streak > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                    <Flame className="size-3.5" strokeWidth={2} />
                    {formatNumber(streak, locale)}
                  </span>
                )}

                <Button
                  variant={doneToday ? "accent" : "outline"}
                  size="sm"
                  onClick={() => todayKey && toggleHabitEntry(habit.id, todayKey)}
                >
                  {doneToday && <Check className="size-4" strokeWidth={2.5} />}
                  {t.habits.today}
                </Button>

                <button
                  type="button"
                  onClick={() => deleteHabit(habit.id)}
                  aria-label={t.common.delete}
                  title={t.common.delete}
                  className="rounded-md p-1.5 text-muted-foreground hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>

              {/* Last 7 days */}
              <div className="mt-4 flex items-center justify-between gap-1">
                {last7Keys.map((key, i) => {
                  const on = doneDates.has(key);
                  const isToday = key === todayKey;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleHabitEntry(habit.id, key)}
                      title={key}
                      className={cn(
                        "flex flex-1 flex-col items-center gap-1 rounded-lg py-1.5 text-[10px] transition-colors",
                        isToday ? "font-semibold text-foreground" : "text-muted-foreground",
                      )}
                    >
                      <span>{dayInitials[i]}</span>
                      <span
                        className={cn(
                          "flex size-6 items-center justify-center rounded-full border transition-colors",
                          on
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-border hover:border-accent",
                        )}
                      >
                        {on && <Check className="size-3" strokeWidth={3} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>
    </Container>
  );
}
