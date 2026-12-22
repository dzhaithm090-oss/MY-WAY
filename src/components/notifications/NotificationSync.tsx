"use client";

import { useEffect } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useNotificationSettings } from "@/hooks/useNotificationSettings";
import { useReminderTimes } from "@/hooks/useReminderTimes";
import { listActivities } from "@/lib/repositories/scheduleRepository";
import { listGoals } from "@/lib/repositories/goalRepository";
import { buildSchedule, type NotifLabels } from "@/lib/notifications/scheduler";
import { scheduleAll, cancelAll, getPermission, tick } from "@/lib/notifications/channel";

/**
 * Central driver of system notifications. Mounted once in the app shell. When
 * OS permission is granted and notifications are globally enabled, it rebuilds
 * the schedule from REAL data (schedule activities + goal deadlines + the
 * user's daily reminder times) on mount, on focus/visibility, and whenever the
 * settings change, and hands it to the single delivery channel. When disabled
 * or not permitted, it cancels everything it owns. Renders nothing.
 */
export function NotificationSync() {
  const { dict } = useLanguage();
  const { settings, enabled } = useNotificationSettings();
  const { times } = useReminderTimes();

  useEffect(() => {
    let cancelled = false;
    const sys = dict.notifications.system;
    const labels: NotifLabels = {
      routineTitle: sys.routineTitle,
      routineBody: sys.routineBody,
      goalTitle: sys.goalTitle,
      goalBody: sys.goalBody,
      habitsTitle: sys.habitsTitle,
      habitsBody: sys.habitsBody,
      sleepTitle: sys.sleepTitle,
      sleepBody: sys.sleepBody,
      journalTitle: sys.journalTitle,
      journalBody: sys.journalBody,
      studyTitle: sys.studyTitle,
      studyBody: sys.studyBody,
      subjectGerman: sys.subjectGerman,
      subjectDentistry: sys.subjectDentistry,
    };

    const sync = async () => {
      const perm = await getPermission();
      if (cancelled) return;
      if (perm !== "granted" || !settings.global) {
        await cancelAll();
        return;
      }
      const [activities, goals] = await Promise.all([
        listActivities().catch(() => []),
        listGoals().catch(() => []),
      ]);
      if (cancelled) return;
      const list = buildSchedule({ now: new Date(), isEnabled: enabled, times, activities, goals, labels });
      await scheduleAll(list);
    };

    void sync();
    void tick();

    const onVisible = () => {
      if (document.visibilityState === "visible") {
        void sync();
        void tick();
      }
    };
    const onFocus = () => {
      void sync();
      void tick();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onFocus);
    const intervalId = window.setInterval(() => void tick(), 30_000);

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onFocus);
      window.clearInterval(intervalId);
    };
  }, [dict, settings, enabled, times]);

  return null;
}
