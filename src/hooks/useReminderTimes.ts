"use client";

import { useCallback, useEffect, useState } from "react";
import { DEFAULT_TIMES, type ReminderTimes } from "@/lib/notifications/scheduler";

const KEY = "mavie.notifications.times";

function parse(raw: string | null): ReminderTimes {
  if (!raw) return { ...DEFAULT_TIMES };
  try {
    const p = JSON.parse(raw) as Partial<ReminderTimes>;
    return { ...DEFAULT_TIMES, ...p };
  } catch {
    return { ...DEFAULT_TIMES };
  }
}

/**
 * Persistent per-section reminder times (localStorage, same pattern as the
 * other preferences). Additive; no DB change.
 */
export function useReminderTimes() {
  const [times, setTimes] = useState<ReminderTimes>(DEFAULT_TIMES);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from storage
    setTimes(parse(typeof localStorage === "undefined" ? null : localStorage.getItem(KEY)));
  }, []);

  const setTime = useCallback((key: keyof ReminderTimes, value: string) => {
    setTimes((prev) => {
      const next = { ...prev, [key]: value };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* ignore quota/unavailable */
      }
      return next;
    });
  }, []);

  return { times, setTime } as const;
}
