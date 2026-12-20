"use client";

import Link from "next/link";
import { BatteryLow, BatteryMedium, BatteryFull, Coffee, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { useAiSnapshot } from "@/hooks/useAi";
import { recommendForEnergy, effortOf } from "@/lib/ai/intelligence";
import { setEnergy } from "@/lib/repositories/aiRepository";
import type { EnergyLevel } from "@/lib/db/types";
import { AiToolShell, AiLoading } from "./shared";
import { cn } from "@/lib/utils";

const LEVELS: { key: EnergyLevel; icon: typeof BatteryLow }[] = [
  { key: "low", icon: BatteryLow },
  { key: "medium", icon: BatteryMedium },
  { key: "high", icon: BatteryFull },
];

export function EnergyPlanning() {
  const { dict } = useLanguage();
  const a = dict.ai;
  const e = a.energy;
  const snapshot = useAiSnapshot();
  useAssistantContext({ module: "ai", data: { view: "energy" } });

  const effortLabel: Record<string, string> = { low: e.effortLow, medium: e.effortMedium, high: e.effortHigh };

  return (
    <AiToolShell title={a.tools.energy.title} subtitle={a.tools.energy.desc}>
      {!snapshot ? (
        <AiLoading />
      ) : (
        <>
          <Card className="p-5">
            <h2 className="text-sm font-semibold text-muted-foreground">{e.recordTitle}</h2>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {LEVELS.map(({ key, icon: Icon }) => {
                const active = snapshot.energy === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => void setEnergy(snapshot.todayKey, key)}
                    className={cn(
                      "flex flex-col items-center gap-1.5 rounded-xl border p-3 text-sm font-medium transition-colors",
                      active ? "border-accent bg-accent/10 text-accent-foreground" : "border-border hover:bg-muted",
                    )}
                    aria-pressed={active}
                  >
                    <Icon className="size-5" strokeWidth={1.75} />
                    {e[key]}
                  </button>
                );
              })}
            </div>
          </Card>

          {snapshot.energy === "low" && (
            <Card className="flex items-center gap-3 p-4 text-sm text-amber-700 dark:text-amber-300">
              <Coffee className="size-5 shrink-0" strokeWidth={1.75} />
              {e.breakSuggest}
            </Card>
          )}

          <Card className="p-5">
            <h2 className="text-sm font-semibold text-muted-foreground">{e.recommendedTitle}</h2>
            <div className="mt-3">
              {(() => {
                const tasks = snapshot.energy
                  ? recommendForEnergy(snapshot.tasksToday, snapshot.energy)
                  : snapshot.tasksToday.filter((t) => !t.done);
                if (tasks.length === 0) return <p className="text-sm text-muted-foreground">{e.noTasks}</p>;
                return (
                  <ul className="space-y-2">
                    {tasks.map((t) => (
                      <li key={t.id} className="flex items-center justify-between gap-2 text-sm">
                        <span className="truncate">{t.title}</span>
                        <Badge variant="outline" className="shrink-0 text-[10px]">
                          {effortLabel[effortOf(t)]}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                );
              })()}
            </div>
          </Card>

          <Link href="/ai/time" className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-foreground hover:underline">
            {e.openTime}
            <ArrowRight className="size-4 rtl:-scale-x-100" strokeWidth={2} />
          </Link>
        </>
      )}
    </AiToolShell>
  );
}
