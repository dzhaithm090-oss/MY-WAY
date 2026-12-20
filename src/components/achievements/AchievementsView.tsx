"use client";

import { Lock, Trophy, Flame, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import { Badge } from "@/components/ui/Badge";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAchievements } from "@/components/providers/AchievementsProvider";
import { getTypeMeta } from "@/lib/dashboard-meta";
import { formatNumber, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

export function AchievementsView() {
  const { dict: t, locale } = useLanguage();
  const snap = useAchievements();
  const items = t.achievements.items as Record<string, { title: string; desc: string }>;

  return (
    <Container className="max-w-4xl space-y-6 py-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t.achievements.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t.achievements.subtitle}</p>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Sparkles className="size-4 text-accent-foreground" strokeWidth={2} />
            <span className="text-xs font-medium">{t.achievements.points}</span>
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums">
            {formatNumber(snap?.points ?? 0, locale)}
          </p>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Trophy className="size-4 text-amber-600 dark:text-amber-400" strokeWidth={2} />
            <span className="text-xs font-medium">{t.achievements.level}</span>
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums">
            {formatNumber(snap?.level ?? 1, locale)}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <Progress value={snap?.levelProgress ?? 0} className="flex-1" />
            <span className="text-[11px] tabular-nums text-muted-foreground">
              {formatNumber(snap?.points ?? 0, locale)} /{" "}
              {formatNumber(snap?.nextLevelAt ?? 50, locale)}
            </span>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Flame className="size-4 text-amber-600 dark:text-amber-400" strokeWidth={2} />
            <span className="text-xs font-medium">{t.achievements.streak}</span>
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums">
            {formatNumber(snap?.currentStreak ?? 0, locale)}{" "}
            <span className="text-sm font-normal text-muted-foreground">
              {t.achievements.streakDays}
            </span>
          </p>
        </Card>
      </div>

      {/* Achievements list */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold">{t.achievements.progressLabel}</h2>
          <Badge variant="outline" className="tabular-nums">
            {formatNumber(snap?.unlockedCount ?? 0, locale)} /{" "}
            {formatNumber(snap?.achievements.length ?? 0, locale)}
          </Badge>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {(snap?.achievements ?? []).map((a) => {
            const meta = getTypeMeta(a.icon);
            const copy = items[a.id];
            return (
              <Card
                key={a.id}
                className={cn("flex items-start gap-3 p-4", !a.unlocked && "opacity-70")}
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-lg",
                    a.unlocked ? meta.tint : "bg-muted text-muted-foreground",
                  )}
                >
                  {a.unlocked ? (
                    <meta.icon className="size-5" strokeWidth={1.75} />
                  ) : (
                    <Lock className="size-5" strokeWidth={1.75} />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-sm font-semibold">{copy?.title ?? a.id}</h3>
                    <Badge variant={a.unlocked ? "accent" : "outline"} className="text-[10px]">
                      {a.unlocked ? t.achievements.unlocked : t.achievements.locked}
                    </Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">{copy?.desc}</p>
                  {!a.unlocked && (
                    <div className="mt-2 flex items-center gap-2">
                      <Progress value={a.progress} className="flex-1" />
                      <span className="text-[11px] tabular-nums text-muted-foreground">
                        {formatPercent(a.progress, locale)}
                      </span>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </Container>
  );
}
