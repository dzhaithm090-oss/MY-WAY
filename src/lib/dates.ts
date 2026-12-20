/** Pure date helpers (no React), safe to import anywhere incl. repositories. */

/** Local day key `YYYY-MM-DD`. */
export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Parse a `YYYY-MM-DD` key into a local Date (noon, to avoid TZ drift). */
export function dateFromKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1, 12);
}

/** Shift a day key by `n` days (can be negative). */
export function addDaysKey(key: string, n: number): string {
  const d = dateFromKey(key);
  d.setDate(d.getDate() + n);
  return toDateKey(d);
}

/**
 * Current streak: consecutive days (ending today, or yesterday if today isn't
 * done yet) that appear in `doneDates`.
 */
export function computeStreak(doneDates: Set<string>, today: Date): number {
  const cursor = new Date(today);
  if (!doneDates.has(toDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  let streak = 0;
  while (doneDates.has(toDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
