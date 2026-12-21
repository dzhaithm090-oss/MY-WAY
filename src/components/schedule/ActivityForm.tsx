"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import {
  S,
  tr,
  type L3,
  type SchedLang,
  CATEGORIES,
  categoryLabel,
  WEEKDAYS,
} from "@/lib/schedule/content";
import * as repo from "@/lib/repositories/scheduleRepository";
import type {
  ScheduleActivity,
  ScheduleCategory,
  SchedulePriority,
  ScheduleStatus,
} from "@/lib/db/types";

const input =
  "h-10 w-full rounded-lg border border-border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const QUICK_DURATIONS = [15, 30, 45, 60, 90, 120];
/** Add minutes to an HH:MM time, clamped to end of day. */
const addMinutes = (hhmm: string, mins: number): string => {
  const [h, m] = hhmm.split(":").map(Number);
  const total = Math.min((h || 0) * 60 + (m || 0) + mins, 23 * 60 + 59);
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
};

const PRIORITIES: { value: SchedulePriority; label: L3 }[] = [
  { value: "low", label: S.low },
  { value: "medium", label: S.medium },
  { value: "high", label: S.high },
];
const STATUSES: { value: ScheduleStatus; label: L3 }[] = [
  { value: "planned", label: S.planned },
  { value: "inProgress", label: S.inProgress },
  { value: "completed", label: S.completedStatus },
  { value: "postponed", label: S.postponed },
  { value: "cancelled", label: S.cancelled },
];

export interface FormSeed {
  date: string;
  start?: string;
}

export function ActivityForm({
  lang,
  existing,
  seed,
  advanced: advancedDefault = false,
  allActivities,
  customCategories,
  onClose,
}: {
  lang: SchedLang;
  existing?: ScheduleActivity;
  seed?: FormSeed;
  advanced?: boolean;
  allActivities: ScheduleActivity[];
  customCategories: ScheduleCategory[];
  onClose: () => void;
}) {
  const t = useMemo(() => (o: L3) => tr(o, lang), [lang]);
  const [advanced, setAdvanced] = useState(advancedDefault || !!existing);

  const [title, setTitle] = useState(existing?.title ?? "");
  const [categoryKey, setCategoryKey] = useState(existing?.categoryKey ?? "studying");
  const [subcategory, setSubcategory] = useState(existing?.subcategory ?? "");
  const [date, setDate] = useState(existing?.date ?? seed?.date ?? "");
  const [start, setStart] = useState(existing?.start ?? seed?.start ?? "09:00");
  const [end, setEnd] = useState(existing?.end ?? "");
  const [location, setLocation] = useState(existing?.location ?? "");
  const [description, setDescription] = useState(existing?.description ?? "");
  const [notes, setNotes] = useState(existing?.notes ?? "");
  const [priority, setPriority] = useState<SchedulePriority>(existing?.priority ?? "medium");
  const [status, setStatus] = useState<ScheduleStatus>(existing?.status ?? "planned");
  const [color, setColor] = useState(existing?.color ?? "");
  const [goalId, setGoalId] = useState(existing?.goalId ?? "");

  // reminder
  const initRem = existing?.reminderEnabled === 1 ? String(existing.reminderMinutes ?? 0) : "off";
  const presetRem = ["off", "0", "5", "10", "15", "30"].includes(initRem) ? initRem : "custom";
  const [reminder, setReminder] = useState(presetRem);
  const [customRem, setCustomRem] = useState(presetRem === "custom" ? initRem : "");

  // recurrence (new activities only)
  const [freq, setFreq] = useState<repo.Recurrence["freq"]>("none");
  const [weekdays, setWeekdays] = useState<number[]>([]);
  const [until, setUntil] = useState("");

  // edit scope (series)
  const [scope, setScope] = useState<"one" | "series">("one");

  const allCats = [
    ...CATEGORIES.map((c) => ({ key: c.key, name: tr(c.label, lang) })),
    ...customCategories.map((c) => ({ key: `custom:${c.id}`, name: c.name })),
  ];

  const resolveReminder = (): { enabled: boolean; minutes?: number } => {
    if (reminder === "off") return { enabled: false };
    if (reminder === "custom") return { enabled: true, minutes: Number(customRem) || 0 };
    return { enabled: true, minutes: Number(reminder) };
  };

  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    if (!title.trim() || !date || !start) {
      setError(t(S.activityTitle) + " · " + t(S.date) + " · " + t(S.startTime));
      return;
    }
    const rem = resolveReminder();
    const base = {
      title,
      categoryKey,
      subcategory,
      date,
      start,
      end: end || undefined,
      location,
      description,
      notes,
      priority,
      status,
      color: color || undefined,
      goalId,
      reminderEnabled: rem.enabled,
      reminderMinutes: rem.minutes,
    };

    // overlap warning (allow intentional overlap on confirm)
    const overlaps = repo.findOverlaps(allActivities, { date, start, end: end || undefined }, existing?.id);
    if (overlaps.length > 0 && !confirm(t(S.overlapWarning))) return;

    if (existing) {
      const patch: repo.ActivityPatch = {
        ...base,
        reminderEnabled: rem.enabled ? 1 : 0,
      };
      await repo.updateActivity(existing.id, patch, existing.seriesId ? scope : "one");
    } else {
      const rec: repo.Recurrence | undefined =
        freq === "none" ? undefined : { freq, weekdays: weekdays.length ? weekdays : undefined, until: until || undefined };
      await repo.createActivity(base, rec);
    }
    onClose();
  };

  const toggleWeekday = (d: number) =>
    setWeekdays((w) => (w.includes(d) ? w.filter((x) => x !== d) : [...w, d]));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4 sm:p-8" onClick={onClose}>
      <div
        className="w-full max-w-lg space-y-4 rounded-2xl border border-border bg-background p-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{existing ? t(S.edit) : t(S.quickAdd)}</h3>
          <Button size="icon" variant="ghost" onClick={onClose} aria-label={t(S.close)}>
            ✕
          </Button>
        </div>

        {/* essentials */}
        <div className="space-y-3">
          <input className={input} placeholder={t(S.activityTitle)} value={title} onChange={(e) => setTitle(e.target.value)} autoFocus />
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
              {t(S.date)}
              <input type="date" className={input} value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
              {t(S.startTime)}
              <input type="time" step={900} className={input} value={start} onChange={(e) => setStart(e.target.value)} />
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
              {t(S.endTime)}
              <input type="time" step={900} className={input} value={end} onChange={(e) => setEnd(e.target.value)} />
            </label>
            <div className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
              {t(S.duration)}
              <div className="flex flex-wrap gap-1">
                {QUICK_DURATIONS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setEnd(addMinutes(start, d))}
                    className={cn(
                      "rounded-md border px-2 py-1 text-xs tabular-nums",
                      end === addMinutes(start, d) ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:bg-muted",
                    )}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
            {t(S.category)}
            <select className={input} value={categoryKey} onChange={(e) => setCategoryKey(e.target.value)}>
              {allCats.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <button type="button" onClick={() => setAdvanced((a) => !a)} className="text-sm font-medium text-accent-foreground underline">
          {t(S.advancedOptions)} {advanced ? "▲" : "▼"}
        </button>

        {advanced && (
          <div className="space-y-3 border-t border-border pt-3">
            <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
              {t(S.location)}
              <input className={input} value={location} onChange={(e) => setLocation(e.target.value)} />
            </label>
            <input className={input} placeholder={t(S.subcategory)} value={subcategory} onChange={(e) => setSubcategory(e.target.value)} />
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                {t(S.priority)}
                <select className={input} value={priority} onChange={(e) => setPriority(e.target.value as SchedulePriority)}>
                  {PRIORITIES.map((p) => (
                    <option key={p.value} value={p.value}>
                      {t(p.label)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                {t(S.status)}
                <select className={input} value={status} onChange={(e) => setStatus(e.target.value as ScheduleStatus)}>
                  {STATUSES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {t(s.label)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <textarea className={cn(input, "h-16 py-2")} placeholder={t(S.description)} value={description} onChange={(e) => setDescription(e.target.value)} />
            <textarea className={cn(input, "h-16 py-2")} placeholder={t(S.notes)} value={notes} onChange={(e) => setNotes(e.target.value)} />
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                {t(S.color)}
                <input type="color" className="h-10 w-full rounded-lg border border-border bg-background" value={color || "#6366f1"} onChange={(e) => setColor(e.target.value)} />
              </label>
              <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                {t(S.relatedGoal)}
                <input className={input} value={goalId} onChange={(e) => setGoalId(e.target.value)} />
              </label>
            </div>

            {/* reminder */}
            <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
              {t(S.reminder)}
              <select className={input} value={reminder} onChange={(e) => setReminder(e.target.value)}>
                <option value="off">{t(S.reminderOff)}</option>
                <option value="0">{t(S.atTime)}</option>
                <option value="5">{t(S.min5)}</option>
                <option value="10">{t(S.min10)}</option>
                <option value="15">{t(S.min15)}</option>
                <option value="30">{t(S.min30)}</option>
                <option value="custom">{t(S.customMin)}</option>
              </select>
            </label>
            {reminder === "custom" && (
              <input type="number" min={0} className={input} placeholder={t(S.customMin)} value={customRem} onChange={(e) => setCustomRem(e.target.value)} />
            )}

            {/* recurrence — new activities only */}
            {!existing && (
              <div className="space-y-2">
                <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                  {t(S.recurrence)}
                  <select className={input} value={freq} onChange={(e) => setFreq(e.target.value as repo.Recurrence["freq"])}>
                    <option value="none">{t(S.recNone)}</option>
                    <option value="daily">{t(S.recDaily)}</option>
                    <option value="weekly">{t(S.recWeekly)}</option>
                    <option value="weekdays">{t(S.recWeekdays)}</option>
                  </select>
                </label>
                {freq === "weekdays" && (
                  <div className="flex flex-wrap gap-1">
                    {WEEKDAYS.map((w, i) => {
                      const dow = (i + 1) % 7; // WEEKDAYS is Mon-first; JS getDay Sun=0
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => toggleWeekday(dow)}
                          className={cn(
                            "rounded-md border px-2 py-1 text-xs",
                            weekdays.includes(dow) ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground",
                          )}
                        >
                          {tr(w, lang)}
                        </button>
                      );
                    })}
                  </div>
                )}
                {freq !== "none" && (
                  <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
                    {t(S.recUntil)}
                    <input type="date" className={input} value={until} onChange={(e) => setUntil(e.target.value)} />
                  </label>
                )}
              </div>
            )}

            {/* edit scope for a recurring occurrence */}
            {existing?.seriesId && (
              <div className="flex gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setScope("one")}
                  className={cn("rounded-md border px-2 py-1", scope === "one" ? "border-primary bg-primary text-primary-foreground" : "border-border")}
                >
                  {t(S.editOne)}
                </button>
                <button
                  type="button"
                  onClick={() => setScope("series")}
                  className={cn("rounded-md border px-2 py-1", scope === "series" ? "border-primary bg-primary text-primary-foreground" : "border-border")}
                >
                  {t(S.editSeries)}
                </button>
              </div>
            )}
          </div>
        )}

        {error && <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}
        <div className="flex gap-2">
          <Button onClick={submit}>{t(S.save)}</Button>
          <Button variant="ghost" onClick={onClose}>
            {t(S.cancel)}
          </Button>
          {categoryKey && (
            <span className="ms-auto self-center text-xs text-muted-foreground">{categoryLabel(categoryKey, lang)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
