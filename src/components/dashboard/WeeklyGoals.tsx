"use client";

import { Card } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getTypeMeta } from "@/lib/dashboard-meta";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAchievements } from "@/components/providers/AchievementsProvider";
import { emptyWeekly } from "@/lib/achievements/engine";
import { formatNumber, formatPercent } from "@/lib/format";

/**
 * Weekly goals — achievement-aware. Shows this week's REAL progress derived
 * from the domain event log (tasks completed, habit check-ins, journal
 * entries). Falls back to a zero-progress render before the snapshot is ready,
 * which matches the server/first-client render (no hydration mismatch).
 */
export function WeeklyGoals() {
  const { dict: t, locale } = useLanguage();
  const snap = useAchievements();
  const goals = snap?.weekly ?? emptyWeekly();
  const weeklyLabels = t.achievements.weekly as Record<string, string>;

  return (
    <Card className="p-6">
      <SectionHeader title={t.dashboard.goalsTitle} subtitle={t.dashboard.goalsSubtitle} />
      <ul className="mt-5 flex flex-col gap-5">
        {goals.map((goal) => {
          const meta = getTypeMeta(goal.type);
          const pct = goal.target > 0 ? Math.min(100, Math.round((goal.current / goal.target) * 100)) : 0;
          return (
            <li key={goal.key}>
              <div className="flex items-center gap-3">
                <span
                  className={`flex size-8 items-center justify-center rounded-lg ${meta.tint}`}
                >
                  <meta.icon className="size-4" strokeWidth={1.75} />
                </span>
                <span className="flex-1 text-sm font-medium">{weeklyLabels[goal.key]}</span>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {formatNumber(goal.current, locale)} / {formatNumber(goal.target, locale)}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-3">
                <Progress value={pct} className="flex-1" />
                <span className="w-9 text-end text-xs font-semibold tabular-nums">
                  {formatPercent(pct, locale)}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
