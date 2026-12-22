"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { cn } from "@/lib/utils";
import type { LearnMetrics, BattleResult, KnowledgeMap, HistoryEntry } from "@/lib/learning";
import type { HubLabels } from "./labels";

function pct(n: number): string {
  return `${Math.round(n * 100)}%`;
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Card className="p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
    </Card>
  );
}

export function AnalyticsPanel({ metrics, labels }: { metrics: LearnMetrics; labels: HubLabels }) {
  if (metrics.attempts === 0) {
    return <p className="text-sm text-muted-foreground">{labels.noData}</p>;
  }
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      <Stat label={labels.attempts} value={String(metrics.attempts)} />
      <Stat label={labels.correctCount} value={String(metrics.correct)} />
      <Stat label={labels.accuracy} value={pct(metrics.accuracy)} />
      <Stat label={labels.dailyCompleted} value={String(metrics.dailyCompleted)} />
      <Stat label={labels.bestScore} value={pct(metrics.dailyBestScore)} />
    </div>
  );
}

export function StudyBattlePanel({ battle, labels }: { battle: BattleResult; labels: HubLabels }) {
  const nameFor: Record<string, string> = {
    attempts: labels.attempts,
    correct: labels.correctCount,
    accuracy: labels.accuracy,
    dailyCompleted: labels.dailyCompleted,
    dailyBestScore: labels.bestScore,
  };
  const summaryLabel =
    battle.summary === "up" ? labels.improved : battle.summary === "down" ? labels.declined : labels.flat;
  return (
    <div className="space-y-3">
      <Badge variant="accent">{summaryLabel}</Badge>
      <div className="overflow-hidden rounded-lg border border-border">
        <div className="grid grid-cols-4 gap-2 bg-muted/50 px-3 py-2 text-xs font-medium text-muted-foreground">
          <span />
          <span className="text-end">{labels.thisWeek}</span>
          <span className="text-end">{labels.lastWeek}</span>
          <span className="text-end">Δ</span>
        </div>
        {battle.deltas.map((d) => (
          <div key={d.key} className="grid grid-cols-4 gap-2 border-t border-border px-3 py-2 text-sm tabular-nums">
            <span className="text-muted-foreground">{nameFor[d.key] ?? d.key}</span>
            <span className="text-end">{d.current}</span>
            <span className="text-end">{d.previous}</span>
            <span
              className={cn(
                "text-end font-medium",
                d.delta > 0 ? "text-emerald-600 dark:text-emerald-400" : d.delta < 0 ? "text-rose-600 dark:text-rose-400" : "text-muted-foreground",
              )}
            >
              {d.delta > 0 ? "+" : ""}
              {d.delta}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function KnowledgeMapPanel({
  map,
  labels,
  onPick,
}: {
  map: KnowledgeMap;
  labels: HubLabels;
  onPick?: (group: string) => void;
}) {
  const stateLabel: Record<string, string> = {
    mastered: labels.mastered,
    learning: labels.learning,
    weak: labels.needsReview,
    untouched: labels.untouched,
  };
  const stateColor: Record<string, string> = {
    mastered: "bg-emerald-500",
    learning: "bg-amber-500",
    weak: "bg-rose-500",
    untouched: "bg-muted-foreground/40",
  };
  if (map.nodes.length === 0) {
    return <p className="text-sm text-muted-foreground">{labels.noData}</p>;
  }
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {map.nodes.map((n) => (
        <button
          key={n.group}
          type="button"
          onClick={() => onPick?.(n.group)}
          className="space-y-2 rounded-xl border border-border bg-card p-4 text-start transition-shadow hover:shadow-md"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium">{n.group}</span>
            <Badge variant="outline" className="gap-1.5">
              <span className={cn("size-2 rounded-full", stateColor[n.state])} />
              {stateLabel[n.state]}
            </Badge>
          </div>
          <Progress value={n.accuracy * 100} indicatorClassName={stateColor[n.state]} />
          <p className="text-xs text-muted-foreground">
            {n.attempted} {labels.attempted} · {n.cardCount} {labels.cards} · {pct(n.accuracy)}
          </p>
          <p className="text-xs font-medium text-accent-foreground">{labels.openTraining} →</p>
        </button>
      ))}
    </div>
  );
}

export function HistoryPanel({ entries, labels }: { entries: HistoryEntry[]; labels: HubLabels }) {
  if (entries.length === 0) {
    return <p className="text-sm text-muted-foreground">{labels.noData}</p>;
  }
  return (
    <ul className="space-y-2">
      {entries.slice(0, 50).map((e, i) => (
        <li key={`${e.at}-${i}`} className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2 text-sm">
          <span className="flex items-center gap-2">
            <span
              className={cn(
                "size-2 rounded-full",
                e.type === "daily" ? "bg-accent" : e.correct ? "bg-emerald-500" : "bg-rose-500",
              )}
            />
            <span className="text-muted-foreground">
              {e.type === "daily" ? labels.dailyChallenge : labels.attempt}
            </span>
          </span>
          <span className="tabular-nums text-muted-foreground">
            {e.type === "daily" ? `${e.score}/${e.total}` : e.correct ? "✓" : "✗"} · {e.at.slice(0, 10)}
          </span>
        </li>
      ))}
    </ul>
  );
}
