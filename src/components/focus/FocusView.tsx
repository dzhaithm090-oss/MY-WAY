"use client";

import { Play, Pause, RotateCcw, SkipForward, Timer, Coffee, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { Badge } from "@/components/ui/Badge";
import { StatCard } from "@/components/ui/StatCard";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useFocusTimer } from "@/components/providers/FocusProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { useFocusStats, useFocusSessions } from "@/hooks/useFocus";
import { useTasksByDate } from "@/hooks/useTasks";
import { useNow, toDateKey, formatTimeLabel } from "@/lib/datetime";
import { formatClock } from "@/lib/focus/pomodoro";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

export function FocusView() {
  const { dict: t, locale } = useLanguage();
  const { settings, updateSettings, state, task, setTask, start, pause, reset, skip, phaseTotal } =
    useFocusTimer();

  const now = useNow();
  const todayKey = now ? toDateKey(now) : null;
  const tasks = useTasksByDate(todayKey);
  const stats = useFocusStats(todayKey);
  const sessions = useFocusSessions(10);

  useAssistantContext({ module: "focus", data: { phase: state.phase, running: state.running } });

  const openTasks = (tasks ?? []).filter((task_) => !task_.done);
  const elapsed = phaseTotal > 0 ? Math.round(((phaseTotal - state.remaining) / phaseTotal) * 100) : 0;
  const isFocus = state.phase === "focus";
  const atFull = state.remaining === phaseTotal && !state.running;
  const PhaseIcon = isFocus ? Timer : Coffee;

  return (
    <Container className="max-w-2xl space-y-6 py-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t.focus.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t.focus.subtitle}</p>
      </div>

      {/* Timer */}
      <Card className="flex flex-col items-center bg-brand-glow p-8 text-center">
        <Badge variant={isFocus ? "accent" : "outline"} className="gap-1.5">
          <PhaseIcon className="size-3.5" strokeWidth={2} />
          {t.focus.phase[state.phase]}
        </Badge>

        <p className="mt-5 font-mono text-6xl font-semibold tabular-nums tracking-tight sm:text-7xl">
          {formatClock(state.remaining)}
        </p>

        <Progress value={elapsed} className="mt-6 w-full max-w-sm" />

        <p className="mt-4 min-h-5 text-sm text-muted-foreground">
          {task ? (
            <>
              <span className="text-muted-foreground">{t.focus.currentTask}: </span>
              <span className="font-medium text-foreground">{task.title}</span>
            </>
          ) : (
            t.focus.noTask
          )}
        </p>

        <div className="mt-6 flex items-center justify-center gap-2">
          <Button onClick={state.running ? pause : start} className="min-w-28">
            {state.running ? (
              <>
                <Pause className="size-4" strokeWidth={2} />
                {t.focus.pause}
              </>
            ) : (
              <>
                <Play className="size-4" strokeWidth={2} />
                {atFull ? t.focus.start : t.focus.resume}
              </>
            )}
          </Button>
          <Button variant="outline" size="icon" onClick={reset} aria-label={t.focus.reset} title={t.focus.reset}>
            <RotateCcw className="size-4" strokeWidth={2} />
          </Button>
          <Button variant="ghost" size="icon" onClick={skip} aria-label={t.focus.skip} title={t.focus.skip}>
            <SkipForward className="size-4 rtl:-scale-x-100" strokeWidth={2} />
          </Button>
        </div>
      </Card>

      {/* Current task selector */}
      <Card className="p-5">
        <label htmlFor="focus-task" className="text-xs font-medium text-muted-foreground">
          {t.focus.selectTask}
        </label>
        <select
          id="focus-task"
          value={task?.id ?? ""}
          onChange={(e) => {
            const id = e.target.value;
            if (!id) return setTask(null);
            const found = openTasks.find((task_) => task_.id === id);
            setTask(found ? { id: found.id, title: found.title } : null);
          }}
          className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="">{t.focus.noTask}</option>
          {openTasks.map((task_) => (
            <option key={task_.id} value={task_.id}>
              {task_.title}
            </option>
          ))}
        </select>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <StatCard
          icon={Clock}
          label={t.focus.todayMinutes}
          value={`${formatNumber(stats.minutes, locale)} ${t.focus.minutesUnit}`}
        />
        <StatCard
          icon={Timer}
          label={t.focus.todaySessions}
          value={formatNumber(stats.sessions, locale)}
        />
      </div>

      {/* Settings */}
      <Card className="p-5">
        <details>
          <summary className="cursor-pointer select-none text-sm font-semibold">
            {t.focus.settings}
          </summary>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <SettingField
              label={t.focus.focusMinutes}
              value={settings.focusMinutes}
              onChange={(v) => updateSettings({ focusMinutes: v })}
            />
            <SettingField
              label={t.focus.shortBreakMinutes}
              value={settings.shortBreakMinutes}
              onChange={(v) => updateSettings({ shortBreakMinutes: v })}
            />
            <SettingField
              label={t.focus.longBreakMinutes}
              value={settings.longBreakMinutes}
              onChange={(v) => updateSettings({ longBreakMinutes: v })}
            />
            <SettingField
              label={t.focus.longBreakEvery}
              value={settings.longBreakEvery}
              onChange={(v) => updateSettings({ longBreakEvery: v })}
            />
          </div>
          <label className="mt-4 flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={settings.autoStartNext}
              onChange={(e) => updateSettings({ autoStartNext: e.target.checked })}
              className="size-4 rounded border-border"
            />
            {t.focus.autoStart}
          </label>
          <label className="mt-3 flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={settings.sound}
              onChange={(e) => updateSettings({ sound: e.target.checked })}
              className="size-4 rounded border-border"
            />
            {t.focus.sound}
          </label>
        </details>
      </Card>

      {/* Session log */}
      <Card className="p-5">
        <h2 className="text-sm font-semibold">{t.focus.logTitle}</h2>
        {sessions && sessions.length === 0 && (
          <p className="mt-3 text-sm text-muted-foreground">{t.focus.logEmpty}</p>
        )}
        <ul className="mt-3 flex flex-col divide-y divide-border">
          {sessions?.map((s) => (
            <li key={s.id} className="flex items-center gap-3 py-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent-foreground">
                <Timer className="size-4" strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-medium">
                {s.taskTitle ?? t.focus.sessionLabel}
              </span>
              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                {formatNumber(s.minutes, locale)} {t.focus.minutesUnit}
              </span>
              <time className="shrink-0 text-xs text-muted-foreground">
                {formatTimeLabel(new Date(s.endedAt), locale)}
              </time>
            </li>
          ))}
        </ul>
      </Card>
    </Container>
  );
}

function SettingField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <input
        type="number"
        min={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={cn(
          "h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none",
          "transition-colors focus-visible:ring-2 focus-visible:ring-ring",
        )}
      />
    </label>
  );
}
