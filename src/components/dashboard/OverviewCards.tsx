"use client";

import { StatCard } from "@/components/ui/StatCard";
import { getTypeMeta } from "@/lib/dashboard-meta";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAchievements } from "@/components/providers/AchievementsProvider";
import { useNow, toDateKey } from "@/lib/datetime";
import { useTaskStats } from "@/hooks/useTasks";
import { formatNumber } from "@/lib/format";

/**
 * Daily overview. The "tasks" and "streak" cards are backed by REAL data from
 * the local database / achievements engine; the remaining cards are
 * illustrative for now (clearly marked with a "sample" badge) until their
 * modules are built.
 */
export function OverviewCards() {
  const { dict: t, locale } = useLanguage();
  const now = useNow();
  const todayKey = now ? toDateKey(now) : null;
  const stats = useTaskStats(todayKey);
  const achievements = useAchievements();

  return (
    <section>
      <h2 className="sr-only">{t.dashboard.overviewTitle}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.dashboard.overview.map((card) => {
          const isTasks = card.type === "tasks";
          const isStreak = card.type === "streak";
          const isReal = isTasks || isStreak;

          let value = card.value;
          if (isTasks) {
            value = `${formatNumber(stats.completed, locale)} / ${formatNumber(stats.total, locale)}`;
          } else if (isStreak) {
            value = `${formatNumber(achievements?.currentStreak ?? 0, locale)} ${t.achievements.streakDays}`;
          }

          return (
            <StatCard
              key={card.label}
              icon={getTypeMeta(card.type).icon}
              label={card.label}
              value={value}
              delta={isReal ? undefined : card.delta}
              trend={card.trend === "down" ? "down" : "up"}
              sampleLabel={isReal ? undefined : t.common.sample}
            />
          );
        })}
      </div>
    </section>
  );
}
