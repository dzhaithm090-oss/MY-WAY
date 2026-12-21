"use client";

import { useMemo, useState } from "react";
import {
  CalendarClock,
  Plus,
  Trash2,
  Pencil,
  Copy,
  Bell,
  BellRing,
  ChevronLeft,
  ChevronRight,
  Search,
  CheckCircle2,
  Circle,
  Clock,
  LayoutTemplate,
  CalendarDays,
  CalendarRange,
  X,
  ListPlus,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useExpLang } from "@/hooks/useExpLang";
import { useNow } from "@/lib/datetime";
import { toDateKey, dateFromKey, addDaysKey } from "@/lib/dates";
import {
  S,
  tr,
  type L3,
  type SchedLang,
  CATEGORIES,
  categoryLabel,
  categoryColor,
  PREDEFINED_TEMPLATES,
  WEEKDAYS,
} from "@/lib/schedule/content";
import { useActivities, useTemplates, useCategories, useReminderEngine } from "@/hooks/useSchedule";
import * as repo from "@/lib/repositories/scheduleRepository";
import type { ScheduleActivity, ScheduleTemplateItem } from "@/lib/db/types";
import { ActivityForm, type FormSeed } from "./ActivityForm";

/* ------------------------------ helpers ------------------------------- */

const intlOf = (lang: SchedLang) => (lang === "ar" ? "ar-DZ-u-nu-latn" : lang === "fr" ? "fr-FR" : "en-GB");
const longDate = (key: string, lang: SchedLang) =>
  new Intl.DateTimeFormat(intlOf(lang), { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(dateFromKey(key));
const dayHead = (key: string, lang: SchedLang) =>
  new Intl.DateTimeFormat(intlOf(lang), { weekday: "short", day: "numeric", month: "short" }).format(dateFromKey(key));

function weekStart(key: string): string {
  const d = dateFromKey(key);
  const dow = (d.getDay() + 6) % 7;
  return addDaysKey(key, -dow);
}

const fmtDur = (min: number) => {
  if (min <= 0) return "";
  const h = Math.floor(min / 60);
  const m = min % 60;
  return h ? `${h}h${m ? m : ""}` : `${m}min`;
};

/* --------------------- proportional timeline model -------------------- */
const TL_START = 5; // 05:00
const TL_END = 24; // 24:00
const PX_PER_MIN = 1.4; // px per minute → comfortable, tappable rows (30min≈42px)
const DAY_MIN = (TL_END - TL_START) * 60;
const pad2 = (n: number) => String(n).padStart(2, "0");

interface Placed {
  a: ScheduleActivity;
  s: number;
  e: number;
  lane: number;
  cols: number;
}

/** Position by start time, size by duration, and split overlapping blocks into
 *  side-by-side lanes (per connected overlap cluster). */
function layoutDay(items: ScheduleActivity[]): Placed[] {
  const evs: Placed[] = items
    .map((a) => {
      const s = repo.minutesOf(a.start);
      const e = a.end ? Math.max(repo.minutesOf(a.end), s + 15) : s + 30;
      return { a, s, e, lane: 0, cols: 1 };
    })
    .sort((x, y) => x.s - y.s || x.e - y.e);

  const out: Placed[] = [];
  let cluster: Placed[] = [];
  let clusterEnd = -1;
  const flush = () => {
    const laneEnds: number[] = [];
    for (const ev of cluster) {
      let l = laneEnds.findIndex((end) => end <= ev.s);
      if (l === -1) {
        l = laneEnds.length;
        laneEnds.push(ev.e);
      } else laneEnds[l] = ev.e;
      ev.lane = l;
    }
    for (const ev of cluster) ev.cols = laneEnds.length;
    out.push(...cluster);
    cluster = [];
  };
  for (const ev of evs) {
    if (cluster.length && ev.s >= clusterEnd) {
      flush();
      clusterEnd = -1;
    }
    cluster.push(ev);
    clusterEnd = Math.max(clusterEnd, ev.e);
  }
  if (cluster.length) flush();
  return out;
}

type View = "day" | "week" | "templates";

/* =============================== View ================================= */

export function ScheduleView() {
  const { locale } = useLanguage();
  const [lang, setLang] = useExpLang(locale as SchedLang);
  const now = useNow();
  const activities = useActivities();
  const customCategories = useCategories() ?? [];
  const { permission, requestPermission, banners, dismiss, snooze } = useReminderEngine(activities);
  const t = useMemo(() => (o: L3) => tr(o, lang), [lang]);

  const [view, setView] = useState<View>("day");
  const [form, setForm] = useState<{ existing?: ScheduleActivity; seed?: FormSeed; advanced?: boolean } | null>(null);

  if (!now) return <Container className="py-8" />;

  const today = toDateKey(now);
  const all = activities ?? [];

  return (
    <Container className="py-8">
      {/* header */}
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <CalendarClock className="size-6" strokeWidth={1.75} />
          </span>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{t(S.title)}</h1>
            <p className="text-sm text-muted-foreground">{t(S.subtitle)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={requestPermission}
            title={t(S.enableNotifications)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium",
              permission === "granted" ? "border-emerald-500/40 text-emerald-600 dark:text-emerald-400" : "border-border text-muted-foreground hover:bg-muted",
            )}
          >
            {permission === "granted" ? <BellRing className="size-4" /> : <Bell className="size-4" />}
            {permission === "granted" ? t(S.notifGranted) : t(S.enableNotifications)}
          </button>
          <div className="flex gap-1 rounded-lg border border-border p-1">
            {(["ar", "fr", "en"] as SchedLang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={cn("rounded-md px-2.5 py-1 text-xs font-medium uppercase", lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted")}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </header>

      {(permission === "denied" || permission === "unsupported") && (
        <p className="mt-3 text-xs text-muted-foreground">{t(S.notifBlocked)}</p>
      )}
      <p className="mt-1 text-xs text-muted-foreground">{t(S.notifNote)}</p>

      {/* dashboard */}
      <Dashboard t={t} lang={lang} all={all} now={now} today={today} onQuickAdd={() => setForm({ seed: { date: today }, advanced: false })} />

      {/* view tabs */}
      <nav className="mt-6 flex flex-wrap gap-2">
        {([
          { k: "day", label: S.day, icon: CalendarDays },
          { k: "week", label: S.week, icon: CalendarRange },
          { k: "templates", label: S.templates, icon: LayoutTemplate },
        ] as const).map(({ k, label, icon: Icon }) => (
          <button
            key={k}
            onClick={() => setView(k)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium",
              view === k ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:bg-muted",
            )}
          >
            <Icon className="size-4" strokeWidth={1.75} />
            {t(label)}
          </button>
        ))}
      </nav>

      <div className="mt-6">
        {view === "day" && (
          <DayView t={t} lang={lang} all={all} today={today} now={now} onEdit={(a) => setForm({ existing: a })} onAdd={(seed, advanced) => setForm({ seed, advanced })} />
        )}
        {view === "week" && (
          <WeekView t={t} lang={lang} all={all} today={today} onEdit={(a) => setForm({ existing: a })} onAdd={(seed) => setForm({ seed })} />
        )}
        {view === "templates" && <TemplatesView t={t} lang={lang} all={all} today={today} />}
      </div>

      {/* reminder banners */}
      {banners.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex flex-col items-center gap-2 p-4">
          {banners.map((b) => (
            <Card key={b.firedKey} className="flex w-full max-w-md items-center gap-3 border-accent/50 bg-background p-3 shadow-lg">
              <BellRing className="size-5 shrink-0 text-accent-foreground" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{b.activity.title}</p>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {t(S.reminderDue)} · {b.activity.start}
                  {b.activity.location ? ` · ${b.activity.location}` : ""}
                </p>
              </div>
              <Button size="sm" variant="outline" onClick={() => snooze(b.firedKey)}>
                {t(S.snooze)}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => dismiss(b.firedKey)}>
                {t(S.dismiss)}
              </Button>
            </Card>
          ))}
        </div>
      )}

      {form && (
        <ActivityForm
          lang={lang}
          existing={form.existing}
          seed={form.seed}
          advanced={form.advanced}
          allActivities={all}
          customCategories={customCategories}
          onClose={() => setForm(null)}
        />
      )}
    </Container>
  );
}

type T = (o: L3) => string;

/* ---------------------------- Dashboard ------------------------------- */

function Dashboard({
  t,
  lang,
  all,
  now,
  today,
  onQuickAdd,
}: {
  t: T;
  lang: SchedLang;
  all: ScheduleActivity[];
  now: Date;
  today: string;
  onQuickAdd: () => void;
}) {
  const todays = all.filter((a) => a.date === today && a.status !== "cancelled");
  const completed = todays.filter((a) => a.status === "completed").length;
  const pending = todays.filter((a) => a.status === "planned" || a.status === "inProgress").length;
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const next = todays
    .filter((a) => a.status !== "completed" && repo.minutesOf(a.start) >= nowMin)
    .sort((a, b) => repo.minutesOf(a.start) - repo.minutesOf(b.start))[0];
  const totalMin = todays.reduce((s, a) => s + repo.durationMin(a), 0);

  return (
    <div className="mt-6 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium">{longDate(today, lang)}</p>
        <Button onClick={onQuickAdd}>
          <Plus className="size-4" /> {t(S.quickAdd)}
        </Button>
      </div>
      <div className="grid gap-3 sm:grid-cols-4">
        <StatCard icon={CalendarDays} label={t(S.todaysActivities)} value={String(todays.length)} />
        <StatCard icon={Clock} label={t(S.nextUp)} value={next ? next.start : "—"} hint={next?.title} />
        <StatCard icon={Circle} label={t(S.pending)} value={String(pending)} />
        <StatCard icon={CheckCircle2} label={t(S.completed)} value={String(completed)} hint={totalMin ? `${t(S.daySummary)}: ${fmtDur(totalMin)}` : undefined} />
      </div>
    </div>
  );
}

/* ----------------------------- Day view ------------------------------- */

const STATUS_STYLE: Record<ScheduleActivity["status"], string> = {
  planned: "",
  inProgress: "ring-1 ring-accent",
  completed: "opacity-60 line-through",
  postponed: "opacity-70 italic",
  cancelled: "opacity-40 line-through",
};

function ActivityCard({
  a,
  t,
  lang,
  now,
  today,
  onEdit,
  draggable,
}: {
  a: ScheduleActivity;
  t: T;
  lang: SchedLang;
  now: Date;
  today: string;
  onEdit: (a: ScheduleActivity) => void;
  draggable?: boolean;
}) {
  const color = categoryColor(a.categoryKey, undefined) ?? "#9ca3af";
  const accent = a.color || color;
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const endMin = a.end ? repo.minutesOf(a.end) : repo.minutesOf(a.start) + 1;
  const overdue = a.date < today || (a.date === today && endMin < nowMin);
  const isOverdue = overdue && a.status !== "completed" && a.status !== "cancelled";

  const cycle: ScheduleActivity["status"] = a.status === "completed" ? "planned" : "completed";

  return (
    <div
      draggable={draggable}
      onDragStart={(e) => e.dataTransfer.setData("text/plain", a.id)}
      className={cn("flex items-start gap-2 rounded-lg border border-border bg-card p-2.5 text-start", draggable && "cursor-grab")}
      style={{ borderInlineStartWidth: 4, borderInlineStartColor: accent }}
    >
      <button onClick={() => repo.setStatus(a.id, cycle)} className="mt-0.5 shrink-0" title={t(S.completedStatus)}>
        {a.status === "completed" ? <CheckCircle2 className="size-4 text-emerald-600" /> : <Circle className="size-4 text-muted-foreground" />}
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className={cn("truncate text-sm font-medium", STATUS_STYLE[a.status])}>{a.title}</span>
          {a.priority === "high" && <Badge variant="outline" className="border-rose-400 text-rose-600 dark:text-rose-400">{t(S.high)}</Badge>}
          {a.reminderEnabled === 1 && <Bell className="size-3 text-muted-foreground" />}
          {a.seriesId && <Copy className="size-3 text-muted-foreground" />}
        </div>
        <p className="text-xs text-muted-foreground tabular-nums">
          {a.start}
          {a.end ? `–${a.end}` : ""}
          {repo.durationMin(a) ? ` · ${fmtDur(repo.durationMin(a))}` : ""} · {categoryLabel(a.categoryKey, lang)}
          {a.location ? ` · ${a.location}` : ""}
        </p>
        {isOverdue && <span className="text-xs font-medium text-amber-600 dark:text-amber-400">{t(S.overdue)}</span>}
      </div>
      <div className="flex shrink-0 gap-0.5">
        <button onClick={() => onEdit(a)} className="rounded p-1 text-muted-foreground hover:bg-muted" title={t(S.edit)}>
          <Pencil className="size-3.5" />
        </button>
        <button
          onClick={() => repo.duplicateActivity(a.id, addDaysKey(a.date, 1))}
          className="rounded p-1 text-muted-foreground hover:bg-muted"
          title={t(S.duplicate)}
        >
          <Copy className="size-3.5" />
        </button>
        <button
          onClick={() => {
            if (!confirm(t(S.confirmDelete))) return;
            repo.deleteActivity(a.id, a.seriesId && confirm(t(S.deleteSeries)) ? "series" : "one");
          }}
          className="rounded p-1 text-muted-foreground hover:bg-muted"
          title={t(S.delete)}
        >
          <Trash2 className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

function TimelineBlock({ p, t, lang, onEdit }: { p: Placed; t: T; lang: SchedLang; onEdit: (a: ScheduleActivity) => void }) {
  const { a } = p;
  const accent = a.color || categoryColor(a.categoryKey, undefined) || "#9ca3af";
  const done = a.status === "completed";
  const GUTTER = "3.25rem";
  return (
    <div
      className={cn("absolute z-10 overflow-hidden rounded-md border border-border bg-card px-1.5 py-1 shadow-sm", STATUS_STYLE[a.status])}
      style={{
        top: (p.s - TL_START * 60) * PX_PER_MIN,
        height: Math.max((p.e - p.s) * PX_PER_MIN, 24) - 2,
        insetInlineStart: `calc(${GUTTER} + (100% - ${GUTTER}) * ${p.lane} / ${p.cols})`,
        width: `calc((100% - ${GUTTER}) / ${p.cols} - 4px)`,
        borderInlineStartWidth: 3,
        borderInlineStartColor: accent,
      }}
    >
      <div className="flex items-start gap-1">
        <button onClick={() => repo.setStatus(a.id, done ? "planned" : "completed")} className="mt-px shrink-0" title={t(S.completedStatus)}>
          {done ? <CheckCircle2 className="size-3.5 text-emerald-600" /> : <Circle className="size-3.5 text-muted-foreground" />}
        </button>
        <button onClick={() => onEdit(a)} className="min-w-0 flex-1 text-start" title={t(S.edit)}>
          <span className={cn("block truncate text-xs font-medium leading-tight", STATUS_STYLE[a.status])}>{a.title}</span>
          <span className="block truncate text-[10px] tabular-nums text-muted-foreground">
            {a.start}
            {a.end ? `–${a.end}` : ""}
            {repo.durationMin(a) ? ` · ${fmtDur(repo.durationMin(a))}` : ""} · {categoryLabel(a.categoryKey, lang)}
          </span>
        </button>
        <div className="flex shrink-0 gap-0.5">
          {a.priority === "high" && <span className="mt-0.5 size-1.5 rounded-full bg-rose-500" title={t(S.high)} />}
          {a.reminderEnabled === 1 && <Bell className="size-3 text-muted-foreground" />}
          <button
            onClick={() => {
              if (!confirm(t(S.confirmDelete))) return;
              repo.deleteActivity(a.id, a.seriesId && confirm(t(S.deleteSeries)) ? "series" : "one");
            }}
            className="rounded p-0.5 text-muted-foreground hover:bg-muted"
            title={t(S.delete)}
          >
            <Trash2 className="size-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

function DayView({
  t,
  lang,
  all,
  today,
  now,
  onEdit,
  onAdd,
}: {
  t: T;
  lang: SchedLang;
  all: ScheduleActivity[];
  today: string;
  now: Date;
  onEdit: (a: ScheduleActivity) => void;
  onAdd: (seed: FormSeed, advanced?: boolean) => void;
}) {
  const [date, setDate] = useState(today);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("");
  const [prio, setPrio] = useState("");
  const [showDone, setShowDone] = useState(true);
  const [bulk, setBulk] = useState(false);
  const [bulkText, setBulkText] = useState("");

  const dayItems = all
    .filter((a) => a.date === date)
    .filter((a) => (!query || a.title.toLowerCase().includes(query.toLowerCase())))
    .filter((a) => (!cat || a.categoryKey === cat))
    .filter((a) => (!prio || a.priority === prio))
    .filter((a) => (showDone || a.status !== "completed"))
    .sort((a, b) => repo.minutesOf(a.start) - repo.minutesOf(b.start));

  const placed = layoutDay(dayItems);
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const slots = Array.from({ length: (TL_END - TL_START) * 2 + 1 }, (_, i) => i); // 30-min grid
  const overdueCount = all.filter((a) => a.date < today && a.status !== "completed" && a.status !== "cancelled").length;

  // Click an empty spot on the rail to add there, snapped to 15 minutes.
  const addAtClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    let min = TL_START * 60 + Math.round((e.clientY - rect.top) / PX_PER_MIN / 15) * 15;
    min = Math.max(TL_START * 60, Math.min(min, TL_END * 60 - 15));
    onAdd({ date, start: `${pad2(Math.floor(min / 60))}:${pad2(min % 60)}` });
  };

  // Copy the previous day's activities onto this day (never replaces; warns if busy).
  const repeatPrevDay = async () => {
    const prev = addDaysKey(date, -1);
    const items = all.filter((a) => a.date === prev && a.status !== "cancelled");
    if (!items.length) return;
    if (all.some((a) => a.date === date) && !confirm(t(S.applyWarnExisting))) return;
    for (const a of items) await repo.duplicateActivity(a.id, date);
  };

  const runBulk = async () => {
    const items = bulkText
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => {
        const [title, time] = l.split(",").map((s) => s.trim());
        return { title, start: /^\d{1,2}:\d{2}$/.test(time ?? "") ? time : "09:00" };
      })
      .filter((x) => x.title);
    if (items.length) await repo.bulkAdd(date, items);
    setBulkText("");
    setBulk(false);
  };

  return (
    <div className="space-y-4">
      {/* date nav */}
      <div className="flex flex-wrap items-center gap-2">
        <Button size="icon" variant="outline" onClick={() => setDate(addDaysKey(date, -1))}>
          <ChevronLeft className="size-4" />
        </Button>
        <input type="date" className="h-9 rounded-lg border border-border bg-background px-2 text-sm" value={date} onChange={(e) => setDate(e.target.value)} />
        <Button size="icon" variant="outline" onClick={() => setDate(addDaysKey(date, 1))}>
          <ChevronRight className="size-4" />
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setDate(today)}>
          {t(S.today)}
        </Button>
        <Button size="sm" variant="outline" className="ms-auto" onClick={repeatPrevDay}>
          <Copy className="size-4" /> {t(S.repeatPrevDay)}
        </Button>
        <Button size="sm" variant="outline" onClick={() => setBulk((b) => !b)}>
          <ListPlus className="size-4" /> {t(S.bulkAdd)}
        </Button>
        {overdueCount > 0 && (
          <Button size="sm" variant="outline" onClick={() => repo.rescheduleOverdue(today)}>
            {t(S.rescheduleOverdue)} ({overdueCount})
          </Button>
        )}
      </div>

      {bulk && (
        <Card className="space-y-2 p-3">
          <p className="text-xs text-muted-foreground">{t(S.bulkHint)}</p>
          <textarea className="h-24 w-full rounded-lg border border-border bg-background p-2 text-sm" value={bulkText} onChange={(e) => setBulkText(e.target.value)} />
          <Button size="sm" onClick={runBulk}>
            {t(S.add)}
          </Button>
        </Card>
      )}

      {/* filters */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[160px] flex-1">
          <Search className="pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input className="h-9 w-full rounded-lg border border-border bg-background ps-8 pe-2 text-sm" placeholder={t(S.search)} value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <select className="h-9 rounded-lg border border-border bg-background px-2 text-sm" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="">{t(S.all)}</option>
          {CATEGORIES.map((c) => (
            <option key={c.key} value={c.key}>
              {tr(c.label, lang)}
            </option>
          ))}
        </select>
        <select className="h-9 rounded-lg border border-border bg-background px-2 text-sm" value={prio} onChange={(e) => setPrio(e.target.value)}>
          <option value="">{t(S.filterPriority)}</option>
          <option value="high">{t(S.high)}</option>
          <option value="medium">{t(S.medium)}</option>
          <option value="low">{t(S.low)}</option>
        </select>
        <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <input type="checkbox" checked={showDone} onChange={(e) => setShowDone(e.target.checked)} className="size-4" />
          {t(S.showCompleted)}
        </label>
      </div>

      {/* proportional timeline — position by start time, height by duration */}
      {dayItems.length === 0 && <p className="text-sm text-muted-foreground">{t(S.noActivities)}</p>}
      <div className="relative overflow-hidden rounded-lg border border-border bg-card" style={{ height: DAY_MIN * PX_PER_MIN }}>
        {/* click empty space to add at that time */}
        <button type="button" onClick={addAtClick} className="absolute inset-0 z-0" aria-label={t(S.quickAdd)} title={t(S.quickAdd)} />
        {/* half-hour gridlines + labels (05:00, 05:30, 06:00 …) */}
        {slots.map((i) => {
          const min = TL_START * 60 + i * 30;
          const half = min % 60 !== 0;
          return (
            <div key={i} className={cn("pointer-events-none absolute inset-x-0 border-t", half ? "border-border/30" : "border-border/60")} style={{ top: i * 30 * PX_PER_MIN }}>
              <span className={cn("absolute top-0.5 w-12 ps-1 text-[10px] tabular-nums", half ? "text-muted-foreground/60" : "text-muted-foreground")}>
                {pad2(Math.floor(min / 60))}:{pad2(min % 60)}
              </span>
            </div>
          );
        })}
        {/* current-time line */}
        {date === today && nowMin >= TL_START * 60 && nowMin <= TL_END * 60 && (
          <div className="pointer-events-none absolute inset-x-0 z-20 border-t-2 border-accent" style={{ top: (nowMin - TL_START * 60) * PX_PER_MIN }}>
            <span className="absolute -top-[5px] size-2.5 rounded-full bg-accent" style={{ insetInlineStart: "2.25rem" }} />
          </div>
        )}
        {placed.map((p) => (
          <TimelineBlock key={p.a.id} p={p} t={t} lang={lang} onEdit={onEdit} />
        ))}
      </div>
    </div>
  );
}

/* ----------------------------- Week view ------------------------------ */

function WeekView({
  t,
  lang,
  all,
  today,
  onEdit,
  onAdd,
}: {
  t: T;
  lang: SchedLang;
  all: ScheduleActivity[];
  today: string;
  onEdit: (a: ScheduleActivity) => void;
  onAdd: (seed: FormSeed) => void;
}) {
  const [start, setStart] = useState(weekStart(today));
  const days = Array.from({ length: 7 }, (_, i) => addDaysKey(start, i));

  const copyWeek = async () => {
    const target = addDaysKey(start, 7);
    const items = all.filter((a) => a.date >= start && a.date <= addDaysKey(start, 6));
    if (!items.length) return;
    if (!confirm(t(S.applyWarnExisting))) return;
    for (const a of items) await repo.duplicateActivity(a.id, addDaysKey(a.date, 7));
    setStart(target);
  };

  const now = useNow();

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="icon" variant="outline" onClick={() => setStart(addDaysKey(start, -7))}>
          <ChevronLeft className="size-4" />
        </Button>
        <span className="text-sm font-medium tabular-nums">
          {dayHead(start, lang)} – {dayHead(addDaysKey(start, 6), lang)}
        </span>
        <Button size="icon" variant="outline" onClick={() => setStart(addDaysKey(start, 7))}>
          <ChevronRight className="size-4" />
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setStart(weekStart(today))}>
          {t(S.today)}
        </Button>
        <Button size="sm" variant="outline" className="ms-auto" onClick={copyWeek} title={t(S.next)}>
          <Copy className="size-4" /> {t(S.week)} →
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">{t(S.moveHint)}</p>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-7">
        {days.map((d, i) => {
          const items = all.filter((a) => a.date === d).sort((x, y) => repo.minutesOf(x.start) - repo.minutesOf(y.start));
          return (
            <div
              key={d}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                const id = e.dataTransfer.getData("text/plain");
                if (id) repo.moveActivity(id, d);
              }}
              className={cn("min-h-[120px] rounded-lg border border-border p-2", d === today && "border-accent/60 bg-accent/5")}
            >
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-xs font-semibold">{tr(WEEKDAYS[i], lang)}</span>
                <button onClick={() => onAdd({ date: d, start: "09:00" })} className="rounded p-0.5 text-muted-foreground hover:bg-muted" title={t(S.quickAdd)}>
                  <Plus className="size-3.5" />
                </button>
              </div>
              <p className="mb-1.5 text-[10px] tabular-nums text-muted-foreground">{dayHead(d, lang)}</p>
              <div className="space-y-1.5">
                {items.map((a) => (
                  <ActivityCard key={a.id} a={a} t={t} lang={lang} now={now ?? new Date(dateFromKey(today))} today={today} onEdit={onEdit} draggable />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* --------------------------- Templates view --------------------------- */

function TemplatesView({ t, lang, all, today }: { t: T; lang: SchedLang; all: ScheduleActivity[]; today: string }) {
  const templates = useTemplates() ?? [];
  const categories = useCategories() ?? [];
  const [applyDate, setApplyDate] = useState(today);
  const [preview, setPreview] = useState<string | null>(null);
  const [saveDay, setSaveDay] = useState(today);
  const [tplName, setTplName] = useState("");
  const [newCat, setNewCat] = useState("");
  const [newColor, setNewColor] = useState("#6366f1");

  const applyItems = async (items: ScheduleTemplateItem[]) => {
    const existingThatDay = all.some((a) => a.date === applyDate);
    if (existingThatDay && !confirm(t(S.applyWarnExisting))) return;
    await repo.applyTemplate(items, applyDate);
  };

  const saveDayAsTemplate = async () => {
    const items: ScheduleTemplateItem[] = all
      .filter((a) => a.date === saveDay)
      .map((a) => ({ title: a.title, categoryKey: a.categoryKey, start: a.start, end: a.end, priority: a.priority, color: a.color }));
    if (!items.length || !tplName.trim()) return;
    await repo.saveTemplate(tplName, items);
    setTplName("");
  };

  const resolve = (def: (typeof PREDEFINED_TEMPLATES)[number]): ScheduleTemplateItem[] =>
    def.items.map((it) => ({ title: tr(it.title, lang), categoryKey: it.categoryKey, start: it.start, end: it.end }));

  return (
    <div className="space-y-6">
      <label className="flex flex-wrap items-center gap-2 text-sm">
        <span className="font-medium">{t(S.applyTo)}:</span>
        <input type="date" className="h-9 rounded-lg border border-border bg-background px-2" value={applyDate} onChange={(e) => setApplyDate(e.target.value)} />
      </label>

      <section>
        <h3 className="mb-2 text-sm font-semibold text-muted-foreground">{t(S.predefined)}</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PREDEFINED_TEMPLATES.map((def) => (
            <Card key={def.key} className="space-y-2 p-4">
              <div className="flex items-center justify-between">
                <span className="font-medium">{tr(def.name, lang)}</span>
                <span className="text-xs text-muted-foreground">{def.items.length} {t(S.activitiesCount)}</span>
              </div>
              {preview === def.key && (
                <ul className="space-y-0.5 text-xs text-muted-foreground">
                  {def.items.map((it, j) => (
                    <li key={j} className="tabular-nums">
                      {it.start} · {tr(it.title, lang)}
                    </li>
                  ))}
                </ul>
              )}
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setPreview(preview === def.key ? null : def.key)}>
                  {t(S.preview)}
                </Button>
                <Button size="sm" onClick={() => applyItems(resolve(def))}>
                  {t(S.apply)}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h3 className="mb-2 text-sm font-semibold text-muted-foreground">{t(S.myTemplates)}</h3>
        <Card className="mb-3 flex flex-wrap items-end gap-2 p-3">
          <label className="flex flex-col gap-1 text-xs text-muted-foreground">
            {t(S.saveAsTemplate)}
            <input type="date" className="h-9 rounded-lg border border-border bg-background px-2 text-sm" value={saveDay} onChange={(e) => setSaveDay(e.target.value)} />
          </label>
          <input className="h-9 flex-1 rounded-lg border border-border bg-background px-2 text-sm" placeholder={t(S.templateName)} value={tplName} onChange={(e) => setTplName(e.target.value)} />
          <Button size="sm" onClick={saveDayAsTemplate}>
            <Plus className="size-4" /> {t(S.save)}
          </Button>
        </Card>
        {templates.length === 0 && <p className="text-sm text-muted-foreground">{t(S.none)}</p>}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((tpl) => (
            <Card key={tpl.id} className="space-y-2 p-4">
              <div className="flex items-center justify-between">
                <span className="font-medium">{tpl.name}</span>
                <button onClick={() => repo.deleteTemplate(tpl.id)} className="text-muted-foreground hover:text-foreground" title={t(S.delete)}>
                  <Trash2 className="size-4" />
                </button>
              </div>
              <p className="text-xs text-muted-foreground">{tpl.items.length} {t(S.activitiesCount)}</p>
              <Button size="sm" onClick={() => applyItems(tpl.items)}>
                {t(S.apply)}
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* custom categories */}
      <section>
        <h3 className="mb-2 text-sm font-semibold text-muted-foreground">{t(S.category)}</h3>
        <Card className="mb-3 flex flex-wrap items-end gap-2 p-3">
          <input className="h-9 flex-1 rounded-lg border border-border bg-background px-2 text-sm" placeholder={t(S.category)} value={newCat} onChange={(e) => setNewCat(e.target.value)} />
          <input type="color" className="h-9 w-12 rounded-lg border border-border bg-background" value={newColor} onChange={(e) => setNewColor(e.target.value)} />
          <Button
            size="sm"
            onClick={async () => {
              if (!newCat.trim()) return;
              await repo.saveCategory(newCat, newColor);
              setNewCat("");
            }}
          >
            <Plus className="size-4" /> {t(S.add)}
          </Button>
        </Card>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <span key={c.id} className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs">
              <span className="size-2.5 rounded-full" style={{ backgroundColor: c.color }} />
              {c.name}
              <button onClick={() => repo.deleteCategory(c.id)} className="text-muted-foreground hover:text-foreground">
                <X className="size-3" />
              </button>
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
