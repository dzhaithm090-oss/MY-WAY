"use client";

import { MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistant, useAssistantContext } from "@/components/providers/AssistantProvider";
import { useAiSnapshot } from "@/hooks/useAi";
import { topPriorities, todayRecommendations, avgConsistency } from "@/lib/ai/intelligence";
import { AiToolShell, InsightList, AiLoading } from "./shared";

export function LifeManager() {
  const { dict } = useLanguage();
  const a = dict.ai;
  const snapshot = useAiSnapshot();
  const { setOpen } = useAssistant();
  useAssistantContext({ module: "ai", data: { view: "manager" } });

  return (
    <AiToolShell title={a.tools.manager.title} subtitle={a.tools.manager.desc}>
      {!snapshot ? (
        <AiLoading />
      ) : (
        <>
          <div className="grid grid-cols-3 gap-3">
            <StatCard
              label={a.manager.statTasks}
              value={`${snapshot.tasksToday.filter((t) => t.done).length}/${snapshot.tasksToday.length}`}
            />
            <StatCard label={a.manager.statHabits} value={`${avgConsistency(snapshot)}%`} />
            <StatCard label={a.manager.statGoals} value={`${goalsAvg(snapshot.goals)}%`} />
          </div>

          <Card className="p-5">
            <h2 className="text-sm font-semibold text-muted-foreground">{a.manager.prioritiesTitle}</h2>
            <div className="mt-3">
              <InsightList insights={topPriorities(snapshot)} empty={a.nothingPending} />
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-sm font-semibold text-muted-foreground">{a.manager.recommendationsTitle}</h2>
            <div className="mt-3">
              <InsightList insights={todayRecommendations(snapshot)} />
            </div>
          </Card>

          <Button variant="outline" onClick={() => setOpen(true)} className="gap-2">
            <MessageCircle className="size-4" strokeWidth={2} />
            {a.openAssistant}
          </Button>
        </>
      )}
    </AiToolShell>
  );
}

function goalsAvg(goals: { goal: { status: string }; progress: number }[]): number {
  const active = goals.filter((g) => g.goal.status === "active");
  if (active.length === 0) return 0;
  return Math.round(active.reduce((n, g) => n + g.progress, 0) / active.length);
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-3 text-center">
      <p className="text-lg font-semibold">{value}</p>
      <p className="mt-0.5 text-[11px] leading-tight text-muted-foreground">{label}</p>
    </div>
  );
}
