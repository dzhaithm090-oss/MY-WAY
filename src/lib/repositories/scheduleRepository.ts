/**
 * My Schedule repository — local-first CRUD following the project's repository
 * pattern (Dexie writes + sync outbox). Recurring activities are materialized as
 * one row per occurrence sharing a `seriesId`, so there are no duplicate rows or
 * reminders and "this one vs the whole series" is a simple filter. All records
 * carry `profileId`; reads default to the current local profile.
 */

import { db } from "@/lib/db/database";
import { enqueueMutation } from "@/lib/db/outbox";
import { newId, nowIso } from "@/lib/db/ids";
import { localProfileId } from "@/lib/db/profile";
import { dateFromKey, addDaysKey } from "@/lib/dates";
import type {
  ScheduleActivity,
  ScheduleTemplate,
  ScheduleTemplateItem,
  ScheduleCategory,
  SchedulePriority,
  ScheduleStatus,
  ScheduleRecurrenceFreq,
} from "@/lib/db/types";

const MAX_OCCURRENCES = 366;

export interface Recurrence {
  freq: ScheduleRecurrenceFreq;
  weekdays?: number[]; // 0=Sun..6=Sat (for weekdays/custom)
  until?: string; // YYYY-MM-DD inclusive
}

export interface ActivityInput {
  title: string;
  categoryKey: string;
  subcategory?: string;
  date: string;
  start: string;
  end?: string;
  location?: string;
  description?: string;
  notes?: string;
  priority?: SchedulePriority;
  status?: ScheduleStatus;
  color?: string;
  goalId?: string;
  reminderEnabled?: boolean;
  reminderMinutes?: number;
  profileId?: string;
}

/* ---------------------------- time helpers ---------------------------- */

export const minutesOf = (hhmm: string): number => {
  const [h, m] = hhmm.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
};

/** Duration in minutes (0 if no end or end <= start). */
export const durationMin = (a: Pick<ScheduleActivity, "start" | "end">): number => {
  if (!a.end) return 0;
  return Math.max(0, minutesOf(a.end) - minutesOf(a.start));
};

/** Dates a recurrence expands to, starting from `date`. */
export function expandDates(date: string, rec?: Recurrence): string[] {
  if (!rec || rec.freq === "none") return [date];
  const until = rec.until && rec.until >= date ? rec.until : date;
  const out: string[] = [];
  let cursor = date;
  let guard = 0;
  while (cursor <= until && guard < MAX_OCCURRENCES) {
    guard += 1;
    const dow = dateFromKey(cursor).getDay();
    if (rec.freq === "daily") out.push(cursor);
    else if (rec.freq === "weekly") {
      if (cursor === date || (out.length > 0 && daysBetween(date, cursor) % 7 === 0)) out.push(cursor);
    } else if (rec.freq === "weekdays" || rec.freq === "custom") {
      if ((rec.weekdays ?? []).includes(dow)) out.push(cursor);
    }
    cursor = addDaysKey(cursor, 1);
  }
  if (out.length === 0) out.push(date);
  return out;
}

const daysBetween = (a: string, b: string): number =>
  Math.round((dateFromKey(b).getTime() - dateFromKey(a).getTime()) / 86400000);

/* ---------------------------- activities ------------------------------ */

function build(input: ActivityInput, date: string, seriesId: string | undefined, now: string): ScheduleActivity {
  return {
    id: newId(),
    profileId: input.profileId ?? localProfileId(),
    title: input.title.trim(),
    categoryKey: input.categoryKey,
    subcategory: input.subcategory?.trim() || undefined,
    date,
    start: input.start,
    end: input.end || undefined,
    location: input.location?.trim() || undefined,
    description: input.description?.trim() || undefined,
    notes: input.notes?.trim() || undefined,
    priority: input.priority ?? "medium",
    status: input.status ?? "planned",
    color: input.color || undefined,
    goalId: input.goalId || undefined,
    reminderEnabled: input.reminderEnabled ? 1 : 0,
    reminderMinutes: input.reminderMinutes,
    seriesId,
    createdAt: now,
    updatedAt: now,
  };
}

/** Create one activity, or a materialized recurring series. Returns the rows. */
export async function createActivity(input: ActivityInput, rec?: Recurrence): Promise<ScheduleActivity[]> {
  const now = nowIso();
  const dates = expandDates(input.date, rec);
  const seriesId = dates.length > 1 ? newId() : undefined;
  const rows = dates.map((d) => build(input, d, seriesId, now));
  await db.scheduleActivities.bulkPut(rows);
  for (const r of rows) await enqueueMutation("scheduleActivity", r.id, "create", r);
  return rows;
}

export type ActivityPatch = Partial<Omit<ScheduleActivity, "id" | "profileId" | "createdAt">>;

/** Update one occurrence, or every occurrence in its series (shared fields). */
export async function updateActivity(id: string, patch: ActivityPatch, scope: "one" | "series" = "one"): Promise<void> {
  const current = await db.scheduleActivities.get(id);
  if (!current) return;
  const now = nowIso();
  if (scope === "series" && current.seriesId) {
    const rows = await db.scheduleActivities.where("seriesId").equals(current.seriesId).toArray();
    // Per-occurrence date is preserved; shared fields are applied to all.
    const { date: _ignoreDate, ...shared } = patch;
    void _ignoreDate;
    for (const r of rows) {
      const next = { ...r, ...shared, updatedAt: now };
      await db.scheduleActivities.put(next);
      await enqueueMutation("scheduleActivity", r.id, "update", next);
    }
    return;
  }
  const next = { ...current, ...patch, updatedAt: now };
  await db.scheduleActivities.put(next);
  await enqueueMutation("scheduleActivity", id, "update", next);
}

export async function setStatus(id: string, status: ScheduleStatus): Promise<void> {
  await updateActivity(id, { status }, "one");
}

export async function deleteActivity(id: string, scope: "one" | "series" = "one"): Promise<void> {
  const current = await db.scheduleActivities.get(id);
  if (!current) return;
  if (scope === "series" && current.seriesId) {
    const rows = await db.scheduleActivities.where("seriesId").equals(current.seriesId).toArray();
    for (const r of rows) {
      await db.scheduleActivities.delete(r.id);
      await enqueueMutation("scheduleActivity", r.id, "delete", { id: r.id });
    }
    return;
  }
  await db.scheduleActivities.delete(id);
  await enqueueMutation("scheduleActivity", id, "delete", { id });
}

/** Copy an activity to another date (standalone, not part of any series). */
export async function duplicateActivity(id: string, newDate: string): Promise<ScheduleActivity | undefined> {
  const src = await db.scheduleActivities.get(id);
  if (!src) return;
  const now = nowIso();
  const copy: ScheduleActivity = { ...src, id: newId(), date: newDate, seriesId: undefined, status: "planned", createdAt: now, updatedAt: now };
  await db.scheduleActivities.put(copy);
  await enqueueMutation("scheduleActivity", copy.id, "create", copy);
  return copy;
}

/** Move one occurrence to a new day (and optional new start time). */
export async function moveActivity(id: string, date: string, start?: string): Promise<void> {
  await updateActivity(id, start ? { date, start } : { date }, "one");
}

/** Push every incomplete activity dated before `today` forward to `today`. */
export async function rescheduleOverdue(today: string, profileId: string = localProfileId()): Promise<number> {
  const rows = await db.scheduleActivities.where("profileId").equals(profileId).toArray();
  const overdue = rows.filter((r) => r.date < today && r.status !== "completed" && r.status !== "cancelled");
  for (const r of overdue) await updateActivity(r.id, { date: today }, "one");
  return overdue.length;
}

export async function bulkAdd(date: string, items: { title: string; start: string; categoryKey?: string }[], profileId?: string): Promise<void> {
  for (const it of items) {
    if (!it.title.trim()) continue;
    await createActivity({ title: it.title, start: it.start, date, categoryKey: it.categoryKey ?? "other", profileId });
  }
}

export async function listActivities(profileId: string = localProfileId()): Promise<ScheduleActivity[]> {
  const rows = await db.scheduleActivities.where("profileId").equals(profileId).toArray();
  return rows.sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start));
}

/* ------------------------------ overlap ------------------------------- */

/** Activities on the same day whose time range intersects the candidate. */
export function findOverlaps(
  all: ScheduleActivity[],
  candidate: { date: string; start: string; end?: string },
  ignoreId?: string,
): ScheduleActivity[] {
  const cs = minutesOf(candidate.start);
  const ce = candidate.end ? minutesOf(candidate.end) : cs + 1;
  return all.filter((a) => {
    if (a.id === ignoreId || a.date !== candidate.date) return false;
    if (a.status === "cancelled") return false;
    const as = minutesOf(a.start);
    const ae = a.end ? minutesOf(a.end) : as + 1;
    return as < ce && cs < ae;
  });
}

/* ------------------------------ templates ----------------------------- */

export async function saveTemplate(name: string, items: ScheduleTemplateItem[], id?: string, profileId?: string): Promise<ScheduleTemplate> {
  const now = nowIso();
  const existing = id ? await db.scheduleTemplates.get(id) : undefined;
  const record: ScheduleTemplate = {
    id: existing?.id ?? newId(),
    profileId: existing?.profileId ?? profileId ?? localProfileId(),
    name: name.trim(),
    items,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
  await db.scheduleTemplates.put(record);
  await enqueueMutation("scheduleTemplate", record.id, existing ? "update" : "create", record);
  return record;
}

export async function deleteTemplate(id: string): Promise<void> {
  await db.scheduleTemplates.delete(id);
  await enqueueMutation("scheduleTemplate", id, "delete", { id });
}

export async function listTemplates(profileId: string = localProfileId()): Promise<ScheduleTemplate[]> {
  const rows = await db.scheduleTemplates.where("profileId").equals(profileId).toArray();
  return rows.sort((a, b) => a.name.localeCompare(b.name));
}

/** Apply template items to a date as new activities (never deletes existing). */
export async function applyTemplate(items: ScheduleTemplateItem[], date: string, profileId?: string): Promise<void> {
  for (const it of items) {
    await createActivity({
      title: it.title,
      categoryKey: it.categoryKey,
      start: it.start,
      end: it.end,
      priority: it.priority,
      color: it.color,
      date,
      profileId,
    });
  }
}

/* ----------------------------- categories ----------------------------- */

export async function saveCategory(name: string, color: string, id?: string, profileId?: string): Promise<ScheduleCategory> {
  const now = nowIso();
  const existing = id ? await db.scheduleCategories.get(id) : undefined;
  const record: ScheduleCategory = {
    id: existing?.id ?? newId(),
    profileId: existing?.profileId ?? profileId ?? localProfileId(),
    name: name.trim(),
    color,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
  await db.scheduleCategories.put(record);
  await enqueueMutation("scheduleCategory", record.id, existing ? "update" : "create", record);
  return record;
}

export async function deleteCategory(id: string): Promise<void> {
  await db.scheduleCategories.delete(id);
  await enqueueMutation("scheduleCategory", id, "delete", { id });
}

export async function listCategories(profileId: string = localProfileId()): Promise<ScheduleCategory[]> {
  return db.scheduleCategories.where("profileId").equals(profileId).toArray();
}
