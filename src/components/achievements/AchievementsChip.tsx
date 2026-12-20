"use client";

import Link from "next/link";
import { Flame, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAchievements } from "@/components/providers/AchievementsProvider";
import { formatNumber } from "@/lib/format";

/**
 * A small, restrained points + streak chip for the top bar. Hidden until the
 * snapshot is ready (keeps SSR/prerender stable). Links to the quiet
 * achievements view.
 */
export function AchievementsChip() {
  const { dict: t, locale } = useLanguage();
  const snap = useAchievements();
  if (!snap) return null;

  return (
    <Link
      href="/achievements"
      title={t.achievements.title}
      aria-label={t.achievements.title}
      className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-2.5 py-1.5 text-xs font-medium transition-colors hover:bg-muted"
    >
      <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
        <Flame className="size-4" strokeWidth={2} />
        <span className="tabular-nums">{formatNumber(snap.currentStreak, locale)}</span>
      </span>
      <span className="h-3 w-px bg-border" aria-hidden />
      <span className="inline-flex items-center gap-1 text-accent-foreground">
        <Sparkles className="size-4" strokeWidth={2} />
        <span className="tabular-nums">{formatNumber(snap.points, locale)}</span>
      </span>
    </Link>
  );
}
