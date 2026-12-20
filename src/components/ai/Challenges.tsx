"use client";

import { useState } from "react";
import { Plus, Trophy, Pause, Play, Flag, Trash2, Check } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { useNow } from "@/lib/datetime";
import { toDateKey } from "@/lib/dates";
import { useChallenges } from "@/hooks/useAi";
import { challengeProgress } from "@/lib/ai/intelligence";
import {
  createChallenge,
  toggleChallengeDay,
  setChallengeStatus,
  deleteChallenge,
} from "@/lib/repositories/aiRepository";
import type { AiChallenge, ChallengeStatus } from "@/lib/db/types";
import { AiToolShell, AiField, aiInputCls, fmt } from "./shared";

export function Challenges() {
  const { dict } = useLanguage();
  const a = dict.ai;
  const c = a.challenges;
  const now = useNow();
  const todayKey = now ? toDateKey(now) : null;
  const challenges = useChallenges();
  const [showForm, setShowForm] = useState(false);
  useAssistantContext({ module: "ai", data: { view: "challenges" } });

  const statusLabel: Record<ChallengeStatus, string> = {
    active: c.statusActive,
    paused: c.statusPaused,
    completed: c.statusCompleted,
    abandoned: c.statusAbandoned,
  };

  return (
    <AiToolShell title={a.tools.challenges.title} subtitle={a.tools.challenges.desc}>
      <div className="flex justify-end">
        <Button onClick={() => setShowForm((s) => !s)} className="gap-2">
          <Plus className="size-4" strokeWidth={2} />
          {c.newTitle}
        </Button>
      </div>

      {showForm && todayKey && (
        <ChallengeForm defaultStart={todayKey} suggestions={c.suggestions} onDone={() => setShowForm(false)} />
      )}

      {!challenges ? (
        <p className="py-8 text-center text-sm text-muted-foreground">…</p>
      ) : challenges.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">{c.empty}</p>
      ) : (
        <div className="space-y-3">
          {challenges.map((ch) => (
            <ChallengeCard key={ch.id} challenge={ch} todayKey={todayKey} statusLabel={statusLabel[ch.status]} />
          ))}
        </div>
      )}
    </AiToolShell>
  );
}

function ChallengeForm({
  defaultStart,
  suggestions,
  onDone,
}: {
  defaultStart: string;
  suggestions: readonly string[];
  onDone: () => void;
}) {
  const { dict } = useLanguage();
  const c = dict.ai.challenges;
  const [title, setTitle] = useState("");
  const [objective, setObjective] = useState("");
  const [daily, setDaily] = useState("");
  const [start, setStart] = useState(defaultStart);
  const [duration, setDuration] = useState(30);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!title.trim() || !daily.trim() || busy) return;
    setBusy(true);
    await createChallenge({
      title,
      objective: objective || undefined,
      dailyActivity: daily,
      startDate: start,
      durationDays: Math.max(1, Number(duration) || 30),
    });
    onDone();
  };

  return (
    <Card className="space-y-3 p-5">
      <div className="flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setTitle(s);
              setDaily(s);
            }}
            className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted"
          >
            {s}
          </button>
        ))}
      </div>
      <AiField label={c.titleLabel}>
        <input className={aiInputCls} value={title} onChange={(e) => setTitle(e.target.value)} />
      </AiField>
      <AiField label={c.dailyLabel}>
        <input className={aiInputCls} value={daily} onChange={(e) => setDaily(e.target.value)} />
      </AiField>
      <AiField label={c.objectiveLabel}>
        <input className={aiInputCls} value={objective} onChange={(e) => setObjective(e.target.value)} />
      </AiField>
      <div className="grid grid-cols-2 gap-3">
        <AiField label={c.startLabel}>
          <input type="date" className={aiInputCls} value={start} onChange={(e) => setStart(e.target.value)} />
        </AiField>
        <AiField label={c.durationLabel}>
          <input
            type="number"
            min={1}
            className={aiInputCls}
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
          />
        </AiField>
      </div>
      <div className="flex gap-2">
        <Button onClick={() => void submit()} disabled={!title.trim() || !daily.trim() || busy}>
          {dict.ai.create}
        </Button>
        <Button variant="ghost" onClick={onDone}>
          {dict.ai.cancel}
        </Button>
      </div>
    </Card>
  );
}

function ChallengeCard({
  challenge: ch,
  todayKey,
  statusLabel,
}: {
  challenge: AiChallenge;
  todayKey: string | null;
  statusLabel: string;
}) {
  const { dict } = useLanguage();
  const c = dict.ai.challenges;
  const p = todayKey ? challengeProgress(ch, todayKey) : null;

  return (
    <Card className="space-y-3 p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Trophy className="size-4 shrink-0 text-amber-500" strokeWidth={1.75} />
            <h3 className="truncate font-medium">{ch.title}</h3>
          </div>
          {ch.objective && <p className="mt-0.5 text-xs text-muted-foreground">{ch.objective}</p>}
        </div>
        <Badge variant="outline" className="shrink-0 text-[10px]">
          {statusLabel}
        </Badge>
      </div>

      {p && (
        <>
          <div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{fmt(c.day, { n: p.dayIndex, total: p.total })}</span>
              <span>{fmt(c.progress, { done: p.doneCount, total: p.total, pct: p.percent })}</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${p.percent}%` }} />
            </div>
            {p.streak > 0 && <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">{fmt(c.streak, { n: p.streak })}</p>}
          </div>

          {ch.status === "completed" ? (
            <p className="rounded-lg bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-300">
              {fmt(c.completedMsg, { title: ch.title, total: p.total })}
            </p>
          ) : (
            ch.status === "active" &&
            todayKey && (
              <Button
                variant={p.doneToday ? "outline" : "primary"}
                onClick={() => void toggleChallengeDay(ch.id, todayKey)}
                className="w-full gap-2"
              >
                <Check className="size-4" strokeWidth={2} />
                {p.doneToday ? c.doneToday : c.markToday}
              </Button>
            )
          )}
        </>
      )}

      <div className="flex flex-wrap gap-2">
        {ch.status === "active" && (
          <Button variant="ghost" size="sm" onClick={() => void setChallengeStatus(ch.id, "paused")} className="gap-1.5">
            <Pause className="size-3.5" strokeWidth={2} />
            {c.pause}
          </Button>
        )}
        {ch.status === "paused" && (
          <Button variant="ghost" size="sm" onClick={() => void setChallengeStatus(ch.id, "active")} className="gap-1.5">
            <Play className="size-3.5" strokeWidth={2} />
            {c.resume}
          </Button>
        )}
        {(ch.status === "active" || ch.status === "paused") && (
          <Button variant="ghost" size="sm" onClick={() => void setChallengeStatus(ch.id, "abandoned")} className="gap-1.5">
            <Flag className="size-3.5" strokeWidth={2} />
            {c.abandon}
          </Button>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => void deleteChallenge(ch.id)}
          className="gap-1.5 text-red-500 hover:text-red-600"
        >
          <Trash2 className="size-3.5" strokeWidth={2} />
          {dict.ai.delete}
        </Button>
      </div>
    </Card>
  );
}
