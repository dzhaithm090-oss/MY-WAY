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

  const byHour = (h: number) => dayItems.filter((a) => repo.minutesOf(a.start) >= h * 60 && repo.minutesOf(a.start) < (h + 1) * 60);
  const curHour = date === today ? now.getHours() : -1;
  const overdueCount = all.filter((a) => a.date < today && a.status !== "completed" && a.status !== "cancelled").length;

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
        <Button size="sm" variant="outline" className="ms-auto" onClick={() => setBulk((b) => !b)}>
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

      {/* hour rail */}
      {dayItems.length === 0 && <p className="text-sm text-muted-foreground">{t(S.noActivities)}</p>}
      <div className="divide-y divide-border rounded-lg border border-border">
        {Array.from({ length: 19 }, (_, i) => i + 5).map((h) => {
          const items = byHour(h);
          const isCur = h === curHour;
          return (
            <div key={h} className={cn("flex gap-3 p-2", isCur && "bg-accent/5")}>
              <button
                onClick={() => onAdd({ date, start: `${String(h).padStart(2, "0")}:00` })}
                className="w-12 shrink-0 pt-1 text-xs tabular-nums text-muted-foreground hover:text-foreground"
                title={t(S.quickAdd)}
              >
                {String(h).padStart(2, "0")}:00
              </button>
              <div className="flex-1 space-y-1.5">
                {items.map((a) => (
                  <ActivityCard key={a.id} a={a} t={t} lang={lang} now={now} today={today} onEdit={onEdit} />
                ))}
                {items.length === 0 && (
                  <button onClick={() => onAdd({ date, start: `${String(h).padStart(2, "0")}:00` })} className="h-6 w-full rounded text-start text-xs text-transparent hover:text-muted-foreground">
                    + {t(S.add)}
                  </button>
                )}
              </div>
            </div>
          );
        })}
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
