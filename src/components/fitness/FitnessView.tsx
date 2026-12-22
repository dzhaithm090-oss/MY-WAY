"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Dumbbell,
  Plus,
  Trash2,
  Pencil,
  Play,
  Pause,
  RotateCcw,
  Check,
  Search,
  ImagePlus,
  X,
  Activity,
  Ruler,
  Trophy,
  HeartPulse,
  ShieldAlert,
  BookOpen,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useExpLang } from "@/hooks/useExpLang";
import { useCountdown } from "@/hooks/useCountdown";
import { useNotificationSettings } from "@/hooks/useNotificationSettings";
import { scheduleOne, cancelOne } from "@/lib/notifications/channel";
import { toDateKey, dateFromKey, addDaysKey } from "@/lib/dates";
import {
  S,
  tr,
  type L3,
  type FitLang,
  MUSCLE_GROUPS,
  muscleLabel,
  CORE_EXERCISES,
} from "@/lib/fitness/content";
import {
  useWorkouts,
  useExercises,
  useMeasurements,
  useRecords,
  usePhotos,
  useCoreStatus,
  useCoreLogs,
} from "@/hooks/useFitness";
import * as repo from "@/lib/repositories/fitnessRepository";
import type {
  FitnessMeasurement,
  WorkoutExercise,
  CoreStatus,
} from "@/lib/db/types";

/* ------------------------------ helpers ------------------------------- */

const todayKey = () => toDateKey(new Date());

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
}

/** Monday-based start of the ISO week containing `key`. */
function weekStart(key: string): string {
  const d = dateFromKey(key);
  const dow = (d.getDay() + 6) % 7; // 0 = Monday
  return addDaysKey(key, -dow);
}

const num = (v: string): number | undefined => {
  const n = Number(v);
  return v.trim() === "" || Number.isNaN(n) ? undefined : n;
};

/* ------------------------------- Field -------------------------------- */

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="font-medium text-foreground/80">{label}</span>
      {children}
    </label>
  );
}

const inputCls =
  "h-10 w-full rounded-lg border border-border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/* ---------------------------- Mini charts ----------------------------- */

function LineChart({ values }: { values: number[] }) {
  if (values.length < 2) return null;
  const w = 280;
  const h = 64;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * (w - 8) + 4;
      const y = h - 6 - ((v - min) / span) * (h - 12);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-16 w-full" preserveAspectRatio="none" aria-hidden>
      <polyline points={pts} fill="none" className="stroke-accent" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function BarRow({ label, value, max }: { label: string; value: number; max: number }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-8 shrink-0 text-muted-foreground">{label}</span>
      <div className="h-3 flex-1 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
      </div>
      <span className="w-6 shrink-0 text-end tabular-nums">{value}</span>
    </div>
  );
}

/* =============================== View ================================= */

const TABS = [
  { key: "planner", label: S.tabPlanner, icon: Dumbbell },
  { key: "library", label: S.tabLibrary, icon: BookOpen },
  { key: "timer", label: S.tabTimer, icon: RotateCcw },
  { key: "measure", label: S.tabMeasure, icon: Ruler },
  { key: "activity", label: S.tabActivity, icon: Activity },
  { key: "records", label: S.tabRecords, icon: Trophy },
  { key: "photos", label: S.tabPhotos, icon: ImagePlus },
  { key: "core", label: S.tabCore, icon: HeartPulse },
] as const;

type TabKey = (typeof TABS)[number]["key"];

export function FitnessView() {
  const { locale } = useLanguage();
  const [lang, setLang] = useExpLang(locale as FitLang);
  const [tab, setTab] = useState<TabKey>("planner");
  const t = useMemo(() => (o: L3) => tr(o, lang), [lang]);

  // Fully client/local-first: defer rendering until mounted so date defaults
  // (new Date()) run only in the browser, never during static prerender.
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time mount flag (client-only), matches ThemeToggle
  useEffect(() => setMounted(true), []);
  if (!mounted) return <Container className="py-8" />;

  return (
    <Container className="py-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Dumbbell className="size-6" strokeWidth={1.75} />
          </span>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{t(S.title)}</h1>
            <p className="text-sm text-muted-foreground">{t(S.subtitle)}</p>
          </div>
        </div>
        <div className="flex gap-1 rounded-lg border border-border p-1">
          {(["ar", "fr", "en"] as FitLang[]).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={cn(
                "rounded-md px-3 py-1 text-xs font-medium uppercase transition-colors",
                lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted",
              )}
            >
              {l}
            </button>
          ))}
        </div>
      </header>

      <nav className="mt-6 flex flex-wrap gap-2">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors",
              tab === key
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:bg-muted",
            )}
          >
            <Icon className="size-4" strokeWidth={1.75} />
            {t(label)}
          </button>
        ))}
      </nav>

      <div className="mt-6">
        {tab === "planner" && <PlannerPanel t={t} lang={lang} />}
        {tab === "library" && <LibraryPanel t={t} lang={lang} />}
        {tab === "timer" && <TimerPanel t={t} />}
        {tab === "measure" && <MeasurePanel t={t} />}
        {tab === "activity" && <ActivityPanel t={t} />}
        {tab === "records" && <RecordsPanel t={t} />}
        {tab === "photos" && <PhotosPanel t={t} />}
        {tab === "core" && <CorePanel t={t} lang={lang} />}
      </div>
    </Container>
  );
}

type T = (o: L3) => string;

/* ----------------------------- A. Planner ----------------------------- */

function PlannerPanel({ t, lang }: { t: T; lang: FitLang }) {
  const workouts = useWorkouts();
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [date, setDate] = useState(todayKey());
  const [title, setTitle] = useState("");
  const [type, setType] = useState<"train" | "rest">("train");
  const [muscles, setMuscles] = useState<string[]>([]);
  const [exercises, setExercises] = useState<WorkoutExercise[]>([]);
  const [note, setNote] = useState("");
  const [energy, setEnergy] = useState("");
  const [performance, setPerformance] = useState("");

  const reset = () => {
    setEditId(null);
    setDate(todayKey());
    setTitle("");
    setType("train");
    setMuscles([]);
    setExercises([]);
    setNote("");
    setEnergy("");
    setPerformance("");
    setOpen(false);
  };

  const submit = async () => {
    if (!title.trim()) return;
    await repo.saveWorkout({
      id: editId ?? undefined,
      date,
      title,
      type,
      muscleGroups: muscles,
      exercises,
      note,
      energy: num(energy),
      performance,
    });
    reset();
  };

  const startEdit = (id: string) => {
    const w = workouts?.find((x) => x.id === id);
    if (!w) return;
    setEditId(w.id);
    setDate(w.date);
    setTitle(w.title);
    setType(w.type);
    setMuscles(w.muscleGroups);
    setExercises(w.exercises);
    setNote(w.note ?? "");
    setEnergy(w.energy != null ? String(w.energy) : "");
    setPerformance(w.performance ?? "");
    setOpen(true);
  };

  const toggleMuscle = (k: string) =>
    setMuscles((m) => (m.includes(k) ? m.filter((x) => x !== k) : [...m, k]));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{t(S.plannerTitle)}</h2>
        {!open && (
          <Button onClick={() => setOpen(true)}>
            <Plus className="size-4" /> {t(S.newWorkout)}
          </Button>
        )}
      </div>

      {open && (
        <Card className="space-y-4 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t(S.date)}>
              <input type="date" className={inputCls} value={date} onChange={(e) => setDate(e.target.value)} />
            </Field>
            <Field label={t(S.workoutTitle)}>
              <input className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} />
            </Field>
          </div>
          <Field label={t(S.dayType)}>
            <div className="flex gap-2">
              <Button type="button" variant={type === "train" ? "primary" : "outline"} size="sm" onClick={() => setType("train")}>
                {t(S.trainDay)}
              </Button>
              <Button type="button" variant={type === "rest" ? "primary" : "outline"} size="sm" onClick={() => setType("rest")}>
                {t(S.restDay)}
              </Button>
            </div>
          </Field>

          {type === "train" && (
            <>
              <Field label={t(S.targetMuscles)}>
                <div className="flex flex-wrap gap-1.5">
                  {MUSCLE_GROUPS.map((m) => (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => toggleMuscle(m.key)}
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-xs transition-colors",
                        muscles.includes(m.key)
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground hover:bg-muted",
                      )}
                    >
                      {muscleLabel(m.key, lang)}
                    </button>
                  ))}
                </div>
              </Field>

              <ExerciseEditor t={t} exercises={exercises} onChange={setExercises} />

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={t(S.energy)}>
                  <input type="number" min={1} max={5} className={inputCls} value={energy} onChange={(e) => setEnergy(e.target.value)} />
                </Field>
                <Field label={t(S.performance)}>
                  <input className={inputCls} value={performance} onChange={(e) => setPerformance(e.target.value)} />
                </Field>
              </div>
            </>
          )}

          <Field label={t(S.workoutNotes)}>
            <textarea className={cn(inputCls, "h-20 py-2")} value={note} onChange={(e) => setNote(e.target.value)} />
          </Field>

          <div className="flex gap-2">
            <Button onClick={submit}>{t(S.save)}</Button>
            <Button variant="ghost" onClick={reset}>
              {t(S.cancel)}
            </Button>
          </div>
        </Card>
      )}

      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground">{t(S.history)}</h3>
        {workouts && workouts.length === 0 && <p className="text-sm text-muted-foreground">{t(S.none)}</p>}
        {workouts?.map((w) => (
          <Card key={w.id} className="p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{w.title}</span>
                  <Badge variant={w.type === "rest" ? "outline" : "accent"}>
                    {w.type === "rest" ? t(S.restDay) : t(S.trainDay)}
                  </Badge>
                  {w.done === 1 && (
                    <Badge variant="accent" className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                      {t(S.done)}
                    </Badge>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">{w.date}</p>
                {w.muscleGroups.length > 0 && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    {w.muscleGroups.map((m) => muscleLabel(m, lang)).join(" · ")}
                  </p>
                )}
                {w.exercises.length > 0 && (
                  <ul className="mt-2 space-y-0.5 text-sm">
                    {w.exercises.map((ex) => (
                      <li key={ex.id} className="text-foreground/80">
                        {ex.name}
                        {(ex.sets || ex.reps || ex.weight) && (
                          <span className="text-muted-foreground tabular-nums">
                            {" — "}
                            {ex.sets ?? "-"}×{ex.reps ?? "-"}
                            {ex.weight ? ` @ ${ex.weight}kg` : ""}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
                {w.note && <p className="mt-2 text-sm text-muted-foreground">{w.note}</p>}
                {w.energy != null && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    {t(S.energy)}: <span className="tabular-nums">{w.energy}</span>
                    {w.performance ? ` · ${w.performance}` : ""}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-1">
                {w.type === "train" && (
                  <Button
                    size="icon"
                    variant={w.done === 1 ? "accent" : "outline"}
                    title={t(S.markDone)}
                    onClick={() => repo.setWorkoutDone(w.id, w.done !== 1)}
                  >
                    <Check className="size-4" />
                  </Button>
                )}
                <Button size="icon" variant="ghost" title={t(S.edit)} onClick={() => startEdit(w.id)}>
                  <Pencil className="size-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  title={t(S.delete)}
                  onClick={() => confirm(t(S.confirmDelete)) && repo.deleteWorkout(w.id)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}

function ExerciseEditor({
  t,
  exercises,
  onChange,
}: {
  t: T;
  exercises: WorkoutExercise[];
  onChange: (x: WorkoutExercise[]) => void;
}) {
  const [name, setName] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [weight, setWeight] = useState("");

  const add = () => {
    if (!name.trim()) return;
    onChange([
      ...exercises,
      { id: crypto.randomUUID?.() ?? String(Date.now()), name: name.trim(), sets: num(sets), reps: num(reps), weight: num(weight) },
    ]);
    setName("");
    setSets("");
    setReps("");
    setWeight("");
  };

  return (
    <div className="space-y-2">
      <span className="text-sm font-medium text-foreground/80">{t(S.exercises)}</span>
      {exercises.map((ex) => (
        <div key={ex.id} className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-1.5 text-sm">
          <span>
            {ex.name}
            <span className="text-muted-foreground tabular-nums">
              {" "}
              {ex.sets ?? "-"}×{ex.reps ?? "-"}
              {ex.weight ? ` @ ${ex.weight}kg` : ""}
            </span>
          </span>
          <button onClick={() => onChange(exercises.filter((x) => x.id !== ex.id))} className="text-muted-foreground hover:text-foreground">
            <X className="size-4" />
          </button>
        </div>
      ))}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        <input className={cn(inputCls, "sm:col-span-2")} placeholder={t(S.name)} value={name} onChange={(e) => setName(e.target.value)} />
        <input className={inputCls} type="number" placeholder={t(S.sets)} value={sets} onChange={(e) => setSets(e.target.value)} />
        <input className={inputCls} type="number" placeholder={t(S.reps)} value={reps} onChange={(e) => setReps(e.target.value)} />
        <input className={inputCls} type="number" placeholder={t(S.weight)} value={weight} onChange={(e) => setWeight(e.target.value)} />
      </div>
      <Button type="button" size="sm" variant="outline" onClick={add}>
        <Plus className="size-4" /> {t(S.addExercise)}
      </Button>
    </div>
  );
}

/* ----------------------------- B. Library ----------------------------- */

function LibraryPanel({ t, lang }: { t: T; lang: FitLang }) {
  const exercises = useExercises();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("");
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [primary, setPrimary] = useState<string[]>([]);
  const [secondary, setSecondary] = useState<string[]>([]);
  const [instructions, setInstructions] = useState("");

  const reset = () => {
    setEditId(null);
    setName("");
    setPrimary([]);
    setSecondary([]);
    setInstructions("");
    setOpen(false);
  };

  const submit = async () => {
    if (!name.trim()) return;
    await repo.saveExercise({ id: editId ?? undefined, name, primaryMuscles: primary, secondaryMuscles: secondary, instructions });
    reset();
  };

  const filtered = (exercises ?? []).filter(
    (e) =>
      (!q || e.name.toLowerCase().includes(q.toLowerCase())) &&
      (!filter || e.primaryMuscles.includes(filter) || e.secondaryMuscles.includes(filter)),
  );

  const toggle = (arr: string[], set: (x: string[]) => void, k: string) =>
    set(arr.includes(k) ? arr.filter((x) => x !== k) : [...arr, k]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{t(S.libraryTitle)}</h2>
        {!open && (
          <Button onClick={() => setOpen(true)}>
            <Plus className="size-4" /> {t(S.newExercise)}
          </Button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input className={cn(inputCls, "ps-9")} placeholder={t(S.search)} value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className={cn(inputCls, "w-auto")} value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">{t(S.all)}</option>
          {MUSCLE_GROUPS.map((m) => (
            <option key={m.key} value={m.key}>
              {muscleLabel(m.key, lang)}
            </option>
          ))}
        </select>
      </div>

      {open && (
        <Card className="space-y-4 p-5">
          <Field label={t(S.name)}>
            <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field label={t(S.primaryMuscles)}>
            <div className="flex flex-wrap gap-1.5">
              {MUSCLE_GROUPS.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => toggle(primary, setPrimary, m.key)}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-xs",
                    primary.includes(m.key) ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground",
                  )}
                >
                  {muscleLabel(m.key, lang)}
                </button>
              ))}
            </div>
          </Field>
          <Field label={t(S.secondaryMuscles)}>
            <div className="flex flex-wrap gap-1.5">
              {MUSCLE_GROUPS.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => toggle(secondary, setSecondary, m.key)}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-xs",
                    secondary.includes(m.key) ? "border-accent bg-accent text-accent-foreground" : "border-border text-muted-foreground",
                  )}
                >
                  {muscleLabel(m.key, lang)}
                </button>
              ))}
            </div>
          </Field>
          <Field label={t(S.instructions)}>
            <textarea className={cn(inputCls, "h-20 py-2")} value={instructions} onChange={(e) => setInstructions(e.target.value)} />
          </Field>
          <div className="flex gap-2">
            <Button onClick={submit}>{t(S.save)}</Button>
            <Button variant="ghost" onClick={reset}>
              {t(S.cancel)}
            </Button>
          </div>
        </Card>
      )}

      {exercises && filtered.length === 0 && <p className="text-sm text-muted-foreground">{t(S.none)}</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        {filtered.map((e) => (
          <Card key={e.id} className="p-4">
            <div className="flex items-start justify-between gap-2">
              <span className="font-medium">{e.name}</span>
              <div className="flex shrink-0 gap-1">
                <Button
                  size="icon"
                  variant="ghost"
                  title={t(S.edit)}
                  onClick={() => {
                    setEditId(e.id);
                    setName(e.name);
                    setPrimary(e.primaryMuscles);
                    setSecondary(e.secondaryMuscles);
                    setInstructions(e.instructions ?? "");
                    setOpen(true);
                  }}
                >
                  <Pencil className="size-4" />
                </Button>
                <Button size="icon" variant="ghost" title={t(S.delete)} onClick={() => confirm(t(S.confirmDelete)) && repo.deleteExercise(e.id)}>
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
            {e.primaryMuscles.length > 0 && (
              <p className="mt-1 text-xs text-muted-foreground">
                {t(S.primaryMuscles)}: {e.primaryMuscles.map((m) => muscleLabel(m, lang)).join(", ")}
              </p>
            )}
            {e.secondaryMuscles.length > 0 && (
              <p className="text-xs text-muted-foreground">
                {t(S.secondaryMuscles)}: {e.secondaryMuscles.map((m) => muscleLabel(m, lang)).join(", ")}
              </p>
            )}
            {e.instructions && <p className="mt-2 text-sm text-foreground/80">{e.instructions}</p>}
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------- C. Rest Timer --------------------------- */

const REST_NOTIF_ID = "timer-fitness-rest";

function TimerPanel({ t }: { t: T }) {
  const { dict } = useLanguage();
  const sys = dict.notifications.system;
  const { settings, enabled } = useNotificationSettings();
  const [sound, setSound] = useState(true);
  const soundRef = useRef(sound);
  useEffect(() => {
    soundRef.current = sound;
  }, [sound]);

  // Gate for the end-of-rest system notification (global + the Fitness toggle).
  const notifRef = useRef({ on: false, title: "", body: "" });
  useEffect(() => {
    notifRef.current = {
      on: settings.global && enabled("fitness"),
      title: sys.fitnessRestTitle,
      body: sys.fitnessRestDone,
    };
  }, [settings, enabled, sys]);

  // Timestamp-based countdown: keeps real time across background/lock/reopen.
  const timer = useCountdown({
    storageKey: "mavie.fitness.rest",
    defaultDuration: 90,
    minDuration: 5,
    maxDuration: 3600,
    onStart: (endsAt) => {
      const n = notifRef.current;
      if (!n.on) {
        void cancelOne(REST_NOTIF_ID);
        return;
      }
      void scheduleOne({ id: REST_NOTIF_ID, scope: "fitness", title: n.title, body: n.body, at: endsAt, href: "/fitness" });
    },
    onComplete: () => {
      if (soundRef.current) beep();
      // Avoid a duplicate web notification firing moments later while open.
      void cancelOne(REST_NOTIF_ID);
    },
    onCancel: () => void cancelOne(REST_NOTIF_ID),
  });

  const { secondsLeft: left, running, duration } = timer;
  const start = timer.start;
  const reset = timer.reset;
  const applyDuration = (v: number) => timer.setDuration(v || 0);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <div className="mx-auto max-w-md space-y-6">
      <h2 className="text-lg font-semibold">{t(S.timerTitle)}</h2>
      <Card className="flex flex-col items-center gap-6 p-8">
        <div className="text-6xl font-semibold tabular-nums tracking-tight">
          {mm}:{ss}
        </div>
        <div className="flex gap-2">
          {!running ? (
            <Button onClick={start} size="lg">
              <Play className="size-5" /> {left < duration && left > 0 ? t(S.resume) : t(S.start)}
            </Button>
          ) : (
            <Button onClick={timer.pause} size="lg" variant="secondary">
              <Pause className="size-5" /> {t(S.pause)}
            </Button>
          )}
          <Button onClick={reset} size="lg" variant="outline">
            <RotateCcw className="size-5" /> {t(S.reset)}
          </Button>
        </div>
        <div className="grid w-full gap-4 sm:grid-cols-2">
          <Field label={t(S.duration)}>
            <input type="number" className={inputCls} value={duration} onChange={(e) => applyDuration(Number(e.target.value))} />
          </Field>
          <label className="flex items-end gap-2 pb-2 text-sm">
            <input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} className="size-4" />
            {t(S.sound)}
          </label>
        </div>
        <div className="flex w-full flex-wrap gap-2">
          {[30, 60, 90, 120, 180].map((d) => (
            <Button key={d} size="sm" variant="outline" onClick={() => applyDuration(d)}>
              {d}s
            </Button>
          ))}
        </div>
      </Card>
    </div>
  );
}

function beep() {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
    osc.onended = () => ctx.close();
  } catch {
    /* audio unavailable */
  }
}

/* -------------------------- D. Measurements --------------------------- */

const MEASURE_FIELDS = [
  { key: "weight", label: S.weightKg },
  { key: "waist", label: S.waist },
  { key: "chest", label: S.chest },
  { key: "arms", label: S.arms },
  { key: "thighs", label: S.thighs },
  { key: "hips", label: S.hips },
] as const;

function MeasurePanel({ t }: { t: T }) {
  const measurements = useMeasurements();
  const [date, setDate] = useState(todayKey());
  const [vals, setVals] = useState<Record<string, string>>({});
  const [metric, setMetric] = useState<keyof FitnessMeasurement>("weight");

  const submit = async () => {
    const fields = Object.fromEntries(
      MEASURE_FIELDS.map((f) => [f.key, num(vals[f.key] ?? "")]),
    ) as repo.MeasurementFields;
    if (Object.values(fields).every((v) => v === undefined)) return;
    await repo.saveMeasurement(date, fields);
    setVals({});
  };

  const series = (measurements ?? [])
    .map((m) => m[metric])
    .filter((v): v is number => typeof v === "number");

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">{t(S.measureTitle)}</h2>
      <Card className="space-y-4 p-5">
        <Field label={t(S.date)}>
          <input type="date" className={cn(inputCls, "sm:w-56")} value={date} onChange={(e) => setDate(e.target.value)} />
        </Field>
        <div className="grid gap-3 sm:grid-cols-3">
          {MEASURE_FIELDS.map((f) => (
            <Field key={f.key} label={t(f.label)}>
              <input
                type="number"
                className={inputCls}
                value={vals[f.key] ?? ""}
                onChange={(e) => setVals((v) => ({ ...v, [f.key]: e.target.value }))}
              />
            </Field>
          ))}
        </div>
        <Button onClick={submit}>
          <Plus className="size-4" /> {t(S.save)}
        </Button>
      </Card>

      {series.length >= 2 && (
        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-muted-foreground">{t(S.progressChart)}</h3>
            <select className={cn(inputCls, "h-9 w-auto")} value={metric} onChange={(e) => setMetric(e.target.value as keyof FitnessMeasurement)}>
              {MEASURE_FIELDS.map((f) => (
                <option key={f.key} value={f.key}>
                  {t(f.label)}
                </option>
              ))}
            </select>
          </div>
          <LineChart values={series} />
          <p className="mt-1 text-xs text-muted-foreground tabular-nums">
            {series[0]} → {series[series.length - 1]}
          </p>
        </Card>
      )}

      {measurements && measurements.length === 0 && <p className="text-sm text-muted-foreground">{t(S.none)}</p>}
      <div className="space-y-2">
        {[...(measurements ?? [])].reverse().map((m) => (
          <Card key={m.id} className="flex flex-wrap items-center justify-between gap-2 p-3 text-sm">
            <span className="tabular-nums font-medium">{m.date}</span>
            <span className="flex flex-wrap gap-x-3 text-muted-foreground tabular-nums">
              {MEASURE_FIELDS.map((f) =>
                m[f.key] != null ? (
                  <span key={f.key}>
                    {t(f.label).split(" ")[0]}: {m[f.key]}
                  </span>
                ) : null,
              )}
            </span>
            <Button size="icon" variant="ghost" title={t(S.delete)} onClick={() => confirm(t(S.confirmDelete)) && repo.deleteMeasurement(m.id)}>
              <Trash2 className="size-4" />
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ------------------------- F. Weekly Activity ------------------------- */

function ActivityPanel({ t }: { t: T }) {
  const workouts = useWorkouts();
  const thisStart = weekStart(todayKey());
  const lastStart = addDaysKey(thisStart, -7);

  const stats = (start: string) => {
    const end = addDaysKey(start, 6);
    const inWeek = (workouts ?? []).filter((w) => w.date >= start && w.date <= end);
    const done = inWeek.filter((w) => w.type === "train" && w.done === 1).length;
    const active = new Set(inWeek.filter((w) => w.type === "train").map((w) => w.date)).size;
    const rest = new Set(inWeek.filter((w) => w.type === "rest").map((w) => w.date)).size;
    return { done, active, rest };
  };

  const cur = stats(thisStart);
  const prev = stats(lastStart);
  const delta = cur.done - prev.done;

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const perDay = days.map((_, i) => {
    const dayKey = addDaysKey(thisStart, i);
    return (workouts ?? []).filter((w) => w.date === dayKey && w.type === "train" && w.done === 1).length;
  });
  const maxDay = Math.max(1, ...perDay);

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">{t(S.activityTitle)}</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          icon={Check}
          label={t(S.completedWorkouts)}
          value={String(cur.done)}
          hint={t(S.thisWeek)}
          delta={delta !== 0 ? `${delta > 0 ? "+" : ""}${delta}` : undefined}
          trend={delta >= 0 ? "up" : "down"}
        />
        <StatCard icon={Activity} label={t(S.activeDays)} value={String(cur.active)} hint={t(S.thisWeek)} />
        <StatCard icon={Dumbbell} label={t(S.restDays)} value={String(cur.rest)} hint={t(S.thisWeek)} />
      </div>

      <Card className="space-y-2 p-5">
        <h3 className="mb-2 text-sm font-semibold text-muted-foreground">{t(S.thisWeek)}</h3>
        {days.map((d, i) => (
          <BarRow key={d} label={d} value={perDay[i]} max={maxDay} />
        ))}
      </Card>

      <Card className="p-5 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">{t(S.vsLastWeek)}</span>
          <span className="tabular-nums">
            {t(S.thisWeek)}: <b>{cur.done}</b> · {t(S.lastWeek)}: <b>{prev.done}</b>
          </span>
        </div>
      </Card>
    </div>
  );
}

/* ------------------------- G. Personal Records ------------------------ */

function RecordsPanel({ t }: { t: T }) {
  const records = useRecords();
  const [name, setName] = useState("");
  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");
  const [date, setDate] = useState(todayKey());

  const submit = async () => {
    const w = num(weight);
    const r = num(reps);
    if (!name.trim() || w === undefined || r === undefined) return;
    await repo.addRecord({ exerciseName: name, weight: w, reps: r, date });
    setName("");
    setWeight("");
    setReps("");
  };

  const best = repo.bestRecords(records ?? []);

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">{t(S.recordsTitle)}</h2>
      <Card className="grid gap-3 p-5 sm:grid-cols-5">
        <input className={cn(inputCls, "sm:col-span-2")} placeholder={t(S.exerciseName)} value={name} onChange={(e) => setName(e.target.value)} />
        <input className={inputCls} type="number" placeholder={t(S.weight)} value={weight} onChange={(e) => setWeight(e.target.value)} />
        <input className={inputCls} type="number" placeholder={t(S.reps)} value={reps} onChange={(e) => setReps(e.target.value)} />
        <input className={inputCls} type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <Button className="sm:col-span-5" onClick={submit}>
          <Plus className="size-4" /> {t(S.add)}
        </Button>
      </Card>

      {best.length > 0 && (
        <section>
          <h3 className="mb-2 text-sm font-semibold text-muted-foreground">{t(S.bestPerf)}</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {best.map((r) => (
              <Card key={r.id} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-2">
                  <Trophy className="size-4 text-accent-foreground" />
                  <span className="font-medium">{r.exerciseName}</span>
                </div>
                <span className="tabular-nums text-sm">
                  {r.weight}kg × {r.reps}
                </span>
              </Card>
            ))}
          </div>
        </section>
      )}

      <section>
        <h3 className="mb-2 text-sm font-semibold text-muted-foreground">{t(S.allRecords)}</h3>
        {records && records.length === 0 && <p className="text-sm text-muted-foreground">{t(S.none)}</p>}
        <div className="space-y-2">
          {records?.map((r) => (
            <Card key={r.id} className="flex items-center justify-between p-3 text-sm">
              <span className="font-medium">{r.exerciseName}</span>
              <span className="flex items-center gap-3 tabular-nums text-muted-foreground">
                <span>
                  {r.weight}kg × {r.reps}
                </span>
                <span>{r.date}</span>
                <Button size="icon" variant="ghost" title={t(S.delete)} onClick={() => confirm(t(S.confirmDelete)) && repo.deleteRecord(r.id)}>
                  <Trash2 className="size-4" />
                </Button>
              </span>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

/* -------------------------- H. Progress Photos ------------------------ */

function PhotosPanel({ t }: { t: T }) {
  const photos = usePhotos();
  const [date, setDate] = useState(todayKey());
  const [caption, setCaption] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [viewer, setViewer] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const onFiles = async (files: FileList | null) => {
    if (!files) return;
    setErr(null);
    for (const file of Array.from(files)) {
      try {
        const dataUrl = await readAsDataUrl(file);
        await repo.addPhoto({ date, caption, dataUrl, mimeType: file.type, fileName: file.name });
      } catch (e) {
        if (e instanceof repo.PhotoTooLargeError) setErr(t(S.photoTooLarge));
        else if (e instanceof repo.PhotoTypeError) setErr(t(S.photoBadType));
        else setErr(t(S.photoBadType));
      }
    }
    setCaption("");
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">{t(S.photosTitle)}</h2>
      <Card className="flex items-start gap-2 bg-muted/40 p-3 text-xs text-muted-foreground">
        <ShieldAlert className="mt-0.5 size-4 shrink-0" />
        <span>{t(S.photoPrivate)}</span>
      </Card>

      <Card className="flex flex-wrap items-end gap-3 p-5">
        <Field label={t(S.date)}>
          <input type="date" className={cn(inputCls, "w-44")} value={date} onChange={(e) => setDate(e.target.value)} />
        </Field>
        <Field label={t(S.caption)}>
          <input className={cn(inputCls, "w-48")} value={caption} onChange={(e) => setCaption(e.target.value)} />
        </Field>
        <label className={buttonClasses({ className: "cursor-pointer" })}>
          <ImagePlus className="size-4" /> {t(S.addPhoto)}
          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            multiple
            className="hidden"
            onChange={(e) => onFiles(e.target.files)}
          />
        </label>
      </Card>
      {err && <p className="text-sm text-rose-600 dark:text-rose-400">{err}</p>}

      {photos && photos.length === 0 && <p className="text-sm text-muted-foreground">{t(S.none)}</p>}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {photos?.map((p) => (
          <Card key={p.id} className="group relative overflow-hidden p-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.dataUrl} alt={p.caption ?? p.date} className="aspect-square w-full cursor-pointer object-cover" onClick={() => setViewer(p.dataUrl)} />
            <div className="p-2">
              <p className="text-xs tabular-nums text-muted-foreground">{p.date}</p>
              {p.caption && <p className="truncate text-xs">{p.caption}</p>}
            </div>
            <button
              onClick={() => confirm(t(S.confirmDelete)) && repo.deletePhoto(p.id)}
              className="absolute end-1 top-1 rounded-md bg-background/80 p-1 text-rose-600 opacity-0 transition-opacity group-hover:opacity-100"
              title={t(S.delete)}
            >
              <Trash2 className="size-4" />
            </button>
          </Card>
        ))}
      </div>

      {viewer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setViewer(null)}>
          <button className="absolute end-4 top-4 rounded-md bg-background/80 p-2" onClick={() => setViewer(null)}>
            <X className="size-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={viewer} alt="" className="max-h-full max-w-full rounded-lg object-contain" />
        </div>
      )}
    </div>
  );
}

/* ----------------------- Core & Spine Care ---------------------------- */

const STATUS_META: Record<CoreStatus, { label: L3; cls: string }> = {
  none: { label: S.statusNone, cls: "text-muted-foreground" },
  approved: { label: S.statusApproved, cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" },
  modify: { label: S.statusModify, cls: "bg-amber-500/15 text-amber-700 dark:text-amber-400" },
  excluded: { label: S.statusExcluded, cls: "bg-rose-500/15 text-rose-700 dark:text-rose-400" },
};

function CorePanel({ t, lang }: { t: T; lang: FitLang }) {
  const statuses = useCoreStatus();
  const logs = useCoreLogs();
  const [logFor, setLogFor] = useState<string | null>(null);

  const statusOf = (key: string): CoreStatus =>
    (statuses?.find((s) => s.exerciseKey === key)?.status as CoreStatus) ?? "none";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">{t(S.coreTitle)}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t(S.coreIntro)}</p>
      </div>

      <Card className="flex items-start gap-3 border-amber-500/40 bg-amber-500/5 p-4 text-sm">
        <ShieldAlert className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400" />
        <p className="text-foreground/90">{t(S.medicalWarning)}</p>
      </Card>

      <div className="space-y-4">
        {CORE_EXERCISES.map((ex) => {
          const st = statusOf(ex.key);
          const exLogs = (logs ?? []).filter((l) => l.exerciseKey === ex.key);
          return (
            <Card key={ex.key} className="space-y-3 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold">{tr(ex.name, lang)}</h3>
                <Badge variant="outline">
                  {t(S.difficulty)}: {ex.difficulty === "beginner" ? t(S.beginner) : t(S.intermediate)}
                </Badge>
              </div>
              <p className="text-sm text-foreground/80">{tr(ex.instructions, lang)}</p>
              <p className="text-sm">
                <span className="font-medium">{t(S.modificationInfo)}: </span>
                <span className="text-muted-foreground">{tr(ex.modification, lang)}</span>
              </p>
              <div className="flex items-start gap-2 rounded-lg bg-amber-500/5 p-3 text-sm">
                <ShieldAlert className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>
                  <span className="font-medium">{t(S.safetyNotes)}: </span>
                  {tr(ex.safety, lang)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium">{t(S.clinicalStatus)}:</span>
                {(["none", "approved", "modify", "excluded"] as CoreStatus[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => repo.setCoreStatus(ex.key, s)}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-xs transition-colors",
                      st === s ? STATUS_META[s].cls + " ring-1 ring-current" : "text-muted-foreground hover:bg-muted",
                    )}
                  >
                    {t(STATUS_META[s].label)}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <Button size="sm" variant="outline" onClick={() => setLogFor(logFor === ex.key ? null : ex.key)}>
                  <Plus className="size-4" /> {t(S.logSession)}
                </Button>
                {exLogs.length > 0 && <span className="text-xs text-muted-foreground">{exLogs.length}</span>}
              </div>

              {logFor === ex.key && <CoreLogForm t={t} exerciseKey={ex.key} onDone={() => setLogFor(null)} />}

              {exLogs.length > 0 && (
                <div className="space-y-1">
                  <h4 className="text-xs font-semibold text-muted-foreground">{t(S.sessionLog)}</h4>
                  {exLogs.map((l) => (
                    <div key={l.id} className="flex items-center justify-between rounded-lg bg-muted/40 px-3 py-1.5 text-xs">
                      <span className="tabular-nums">
                        {l.date}
                        {l.sets ? ` · ${l.sets}×${l.reps ?? "-"}` : ""}
                        {l.durationSec ? ` · ${l.durationSec}s` : ""}
                        {l.painBefore != null || l.painAfter != null ? ` · ${t(S.painBefore).split(" ")[0]} ${l.painBefore ?? "-"}→${l.painAfter ?? "-"}` : ""}
                      </span>
                      <button onClick={() => repo.deleteCoreLog(l.id)} className="text-muted-foreground hover:text-foreground">
                        <X className="size-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function CoreLogForm({ t, exerciseKey, onDone }: { t: T; exerciseKey: string; onDone: () => void }) {
  const [v, setV] = useState<Record<string, string>>({ date: todayKey() });
  const set = (k: string, val: string) => setV((p) => ({ ...p, [k]: val }));

  const submit = async () => {
    await repo.addCoreLog({
      exerciseKey,
      date: v.date || todayKey(),
      sets: num(v.sets ?? ""),
      reps: num(v.reps ?? ""),
      durationSec: num(v.durationSec ?? ""),
      painBefore: num(v.painBefore ?? ""),
      painAfter: num(v.painAfter ?? ""),
      neuroBefore: v.neuroBefore,
      neuroAfter: v.neuroAfter,
      note: v.note,
    });
    onDone();
  };

  return (
    <div className="space-y-3 rounded-lg border border-border p-3">
      <div className="grid gap-3 sm:grid-cols-4">
        <Field label={t(S.date)}>
          <input type="date" className={inputCls} value={v.date} onChange={(e) => set("date", e.target.value)} />
        </Field>
        <Field label={t(S.sets)}>
          <input type="number" className={inputCls} value={v.sets ?? ""} onChange={(e) => set("sets", e.target.value)} />
        </Field>
        <Field label={t(S.reps)}>
          <input type="number" className={inputCls} value={v.reps ?? ""} onChange={(e) => set("reps", e.target.value)} />
        </Field>
        <Field label={t(S.durationSec)}>
          <input type="number" className={inputCls} value={v.durationSec ?? ""} onChange={(e) => set("durationSec", e.target.value)} />
        </Field>
        <Field label={t(S.painBefore)}>
          <input type="number" min={0} max={10} className={inputCls} value={v.painBefore ?? ""} onChange={(e) => set("painBefore", e.target.value)} />
        </Field>
        <Field label={t(S.painAfter)}>
          <input type="number" min={0} max={10} className={inputCls} value={v.painAfter ?? ""} onChange={(e) => set("painAfter", e.target.value)} />
        </Field>
      </div>
      <Field label={t(S.neuroBefore)}>
        <input className={inputCls} value={v.neuroBefore ?? ""} onChange={(e) => set("neuroBefore", e.target.value)} />
      </Field>
      <Field label={t(S.neuroAfter)}>
        <input className={inputCls} value={v.neuroAfter ?? ""} onChange={(e) => set("neuroAfter", e.target.value)} />
      </Field>
      <Field label={t(S.note)}>
        <textarea className={cn(inputCls, "h-16 py-2")} value={v.note ?? ""} onChange={(e) => set("note", e.target.value)} />
      </Field>
      <div className="flex gap-2">
        <Button size="sm" onClick={submit}>
          {t(S.save)}
        </Button>
        <Button size="sm" variant="ghost" onClick={onDone}>
          {t(S.cancel)}
        </Button>
      </div>
    </div>
  );
}
