"use client";

import { useNow } from "@/lib/datetime";
import { toDateKey, addDaysKey } from "@/lib/dates";
import { useGoalsWithProgress } from "@/hooks/useGoals";
import { useHabitsWithStats } from "@/hooks/useHabits";
import { useDentalItems, useDentalReviews } from "@/hooks/useDental";
import { revisionStats } from "@/lib/repositories/dentalReviewRepository";
import { useNotificationSettings, type NotifSection } from "@/hooks/useNotificationSettings";

export interface NotificationItem {
  id: string;
  section: NotifSection;
  /** Dictionary template key under notifications.items. */
  key: string;
  vars?: Record<string, string | number>;
  href: string;
}

/**
 * In-app reminders computed from REAL data, filtered by the user's per-section
 * toggles. Only sections with a genuine current signal emit items (no fake
 * placeholders); every toggle still gates its section. Cheap: reuses existing
 * reactive hooks.
 */
export function useNotifications(): { items: NotificationItem[]; unread: number } {
  const { enabled } = useNotificationSettings();
  const now = useNow();
  const todayKey = now ? toDateKey(now) : null;

  const goals = useGoalsWithProgress();
  const habits = useHabitsWithStats(now);
  const cards = useDentalItems("flashcards");
  const reviews = useDentalReviews();

  const items: NotificationItem[] = [];

  // Goals with a deadline within 3 days.
  if (todayKey && goals && enabled("goals")) {
    for (const g of goals) {
      if (g.goal.status !== "active" || !g.goal.deadline) continue;
      if (g.goal.deadline >= todayKey && g.goal.deadline <= addDaysKey(todayKey, 3)) {
        const days = Math.max(
          0,
          Math.round((new Date(g.goal.deadline + "T12:00:00").getTime() - new Date(todayKey + "T12:00:00").getTime()) / 86_400_000),
        );
        items.push({ id: `goal-${g.goal.id}`, section: "goals", key: "goalDue", vars: { title: g.goal.title, days }, href: "/goals" });
      }
    }
  }

  // Habits still pending today.
  if (habits && enabled("habits")) {
    const pending = habits.filter((h) => h.habit.polarity === "good" && !h.doneToday).length;
    if (pending > 0) items.push({ id: "habits-pending", section: "habits", key: "habitsPending", vars: { count: pending }, href: "/habits" });
  }

  // Dental flashcards due for review.
  if (todayKey && cards && reviews && enabled("dentistry")) {
    const stats = revisionStats(cards.map((c) => c.id), reviews, todayKey);
    if (stats.due > 0) items.push({ id: "dental-cards", section: "dentistry", key: "cardsDue", vars: { count: stats.due }, href: "/dentistry" });
  }

  return { items, unread: items.length };
}
