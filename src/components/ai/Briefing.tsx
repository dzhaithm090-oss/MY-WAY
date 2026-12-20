"use client";

import { useState } from "react";
import Link from "next/link";
import { RefreshCw, Quote } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { useAiSnapshot } from "@/hooks/useAi";
import { topPriorities, allocatePlan, motivationIndex } from "@/lib/ai/intelligence";
import { AiToolShell, InsightList, AiLoading } from "./shared";

export function Briefing() {
  const { dict } = useLanguage();
  const a = dict.ai;
  const snapshot = useAiSnapshot();
  const [nonce, setNonce] = useState(0);
  useAssistantContext({ module: "ai", data: { view: "briefing" } });

  return (
    <AiToolShell title={a.tools.briefing.title} subtitle={a.tools.briefing.desc}>
      <div className="flex justify-end">
        <Button variant="outline" onClick={() => setNonce((n) => n + 1)} className="gap-2">
          <RefreshCw className="size-4" strokeWidth={2} />
          {a.refresh}
        </Button>
      </div>

      {!snapshot ? (
        <AiLoading />
      ) : (
        (() => {
          const b = a.briefing;
          const tasks = snapshot.tasksToday.filter((t) => !t.done);
          const appts = snapshot.activitiesToday
            .filter((x) => x.status !== "cancelled")
            .slice()
            .sort((x, y) => x.start.localeCompare(y.start));
          const goals = snapshot.goals.filter((g) => g.goal.status === "active");
          const plan = allocatePlan(snapshot).filter((p) => p.kind === "task");
          const pool = b.motivation;
          const line = pool[(motivationIndex(snapshot.todayKey, pool.length) + nonce) % pool.length];

          return (
            <div className="space-y-4">
              <Section title={b.prioritiesTitle}>
                <InsightList insights={topPriorities(snapshot)} empty={a.nothingPending} />
              </Section>

              <Section title={b.tasksTitle}>
                {tasks.length === 0 ? (
                  <p className="text-sm text-muted-foreground">{b.noTasks}</p>
                ) : (
                  <ul className="space-y-1.5 text-sm">
                    {tasks.map((t) => (
                      <li key={t.id} className="flex items-center justify-between gap-2">
                        <span className="truncate">{t.title}</span>
                        {t.time && <span className="shrink-0 text-xs text-muted-foreground">{t.time}</span>}
                      </li>
                    ))}
                  </ul>
                )}
              </Section>

              <Section title={b.appointmentsTitle}>
                {appts.length === 0 ? (
                  <p className="text-sm text-muted-foreground">{b.noAppointments}</p>
                ) : (
                  <ul className="space-y-1.5 text-sm">
                    {appts.map((x) => (
                      <li key={x.id} className="flex items-center justify-between gap-2">
                        <span className="truncate">{x.title}</span>
                        <span className="shrink-0 text-xs text-muted-foreground">
                          {x.start}
                          {x.end ? `–${x.end}` : ""}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Section>

              <Section title={b.goalsTitle}>
                {goals.length === 0 ? (
                  <p className="text-sm text-muted-foreground">—</p>
                ) : (
                  <ul className="space-y-2">
                    {goals.map((g) => (
                      <li key={g.goal.id}>
                        <div className="flex items-center justify-between gap-2 text-sm">
                          <span className="truncate">{g.goal.title}</span>
                          <span className="shrink-0 text-xs text-muted-foreground">{g.progress}%</span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                          <div className="h-full rounded-full bg-accent" style={{ width: `${g.progress}%` }} />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </Section>

              <Section title={b.timeTitle}>
                <p className="text-sm text-muted-foreground">
                  {plan.length > 0 ? `${plan.length}` : "—"}
                </p>
                <Link href="/ai/time" className="mt-1 inline-block text-sm font-medium text-accent-foreground hover:underline">
                  {b.openTime}
                </Link>
              </Section>

              <Section title={b.energyTitle}>
                <p className="text-sm text-muted-foreground">
                  {snapshot.energy ? a.energy[snapshot.energy] : a.time.energyUnknown}
                </p>
              </Section>

              <Card className="flex items-start gap-3 bg-brand-glow p-5">
                <Quote className="mt-0.5 size-5 shrink-0 text-accent-foreground" strokeWidth={1.75} />
                <div>
                  <p className="text-xs font-semibold text-muted-foreground">{b.motivationTitle}</p>
                  <p className="mt-1 text-sm font-medium">{line}</p>
                </div>
              </Card>
            </div>
          );
        })()
      )}
    </AiToolShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card className="p-5">
      <h2 className="text-sm font-semibold text-muted-foreground">{title}</h2>
      <div className="mt-3">{children}</div>
    </Card>
  );
}
