"use client";

import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { useAiSnapshot } from "@/hooks/useAi";
import { coachReport, bestStreak, avgConsistency } from "@/lib/ai/intelligence";
import { AiToolShell, InsightLine, InsightList, AiLoading } from "./shared";

export function PersonalCoach() {
  const { dict } = useLanguage();
  const a = dict.ai;
  const snapshot = useAiSnapshot();
  useAssistantContext({ module: "ai", data: { view: "coach" } });

  return (
    <AiToolShell title={a.tools.coach.title} subtitle={a.tools.coach.desc}>
      {!snapshot ? (
        <AiLoading />
      ) : (
        (() => {
          const report = coachReport(snapshot);
          return (
            <>
              <Card className="bg-brand-glow p-6">
                <ul className="space-y-2 text-base font-medium">
                  <InsightLine insight={report.headline} />
                </ul>
              </Card>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-border bg-card p-3 text-center">
                  <p className="text-lg font-semibold">{bestStreak(snapshot)}</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">{a.manager.statHabits}</p>
                </div>
                <div className="rounded-xl border border-border bg-card p-3 text-center">
                  <p className="text-lg font-semibold">{avgConsistency(snapshot)}%</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">{a.manager.statHabits}</p>
                </div>
              </div>

              <Card className="p-5">
                <div className="mt-0">
                  <InsightList insights={report.points} />
                </div>
              </Card>
            </>
          );
        })()
      )}
    </AiToolShell>
  );
}
