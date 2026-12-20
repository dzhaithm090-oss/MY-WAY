"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import { intlLocale } from "./format";

// Re-export pure date helpers so existing `@/lib/datetime` imports keep working.
export { toDateKey, dateFromKey, addDaysKey, computeStreak } from "./dates";

/**
 * Returns the current Date, but only AFTER mount (null during SSR / prerender).
 * This keeps time-dependent UI out of the static prerender, which Next 16's
 * Cache Components would otherwise reject.
 */
export function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setNow(new Date()), []);
  return now;
}

/**
 * Full, localized long date. Arabic uses Western digits (0-9) via the
 * ar-DZ-u-nu-latn locale, e.g. "الخميس، 18 ديسمبر 2026" / "jeudi 18 décembre 2026".
 */
export function formatLongDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/** Short, localized weekday + day/month, e.g. "الخميس 18 ديسمبر" / "jeudi 18 déc.". */
export function formatDayLabel(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    weekday: "long",
    day: "numeric",
    month: "short",
  }).format(date);
}

/** Localized short time, e.g. "14:30" (Western digits in Arabic). */
export function formatTimeLabel(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

/** Picks a greeting key based on the hour of day. */
export function greetingKey(date: Date): "morning" | "afternoon" | "evening" {
  const h = date.getHours();
  if (h < 12) return "morning";
  if (h < 18) return "afternoon";
  return "evening";
}
