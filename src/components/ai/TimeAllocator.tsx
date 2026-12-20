"use client";

import { useState } from "react";
import { CalendarClock, X, RefreshCw, Check, Coffee } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { useAiSnapshot } from "@/hooks/useAi";
import { allocatePlan, type PlanBlock } from "@/lib/ai/intelligence";
import { createTask } from "@/lib/repositories/taskRepository";
import { AiToolShell, AiLoading, fmt } from "./shared";
import { cn } from "@/lib/utils";

export function TimeAllocator() {
  const { dict } = useLanguage();
  const a = dict.ai;
  const ta = a.time;
  const snapshot = useAiSnapshot();
  // `null` means "not yet adjusted" → show the freshly derived plan; once the
  // user regenerates or removes a block, `edited` holds their adjusted version.
  const [edited, setEdited] = useState<PlanBlock[] | null>(null);
  const [applied, setApplied] = useState<number | null>(null);
  useAssistantContext({ module: "ai", data: { view: "time" } });

  if (!snapshot) {
    return (
      <AiToolShell title={a.tools.time.title} subtitle={a.tools.time.desc}>
        <AiLoading />
      </AiToolShell>
    );
  }

  const plan = edited ?? allocatePlan(snapshot);
  const taskBlocks = plan.filter((b) => b.kind === "task");

  const regenerate = () => {
    setEdited(allocatePlan(snapshot));
    setApplied(null);
  };
  const removeBlock = (idx: number) => {
    setEdited(plan.filter((_, i) => i !== idx));
    setApplied(null);
  };
  const apply = async () => {
    if (taskBlocks.length === 0) return;
    if (typeof window !== "undefined" && !window.confirm(ta.applyConfirm)) return;
    let count = 0;
    for (const b of taskBlocks) {
      // Each task block already corresponds to an existing task; set its time
      // in the planner so the plan materializes without duplicating work.
      await createTask({ title: b.title, date: snapshot.todayKey, time: b.start, category: "general" });
      count += 1;
    }
    setApplied(count);
  };

  return (
    <AiToolShell title={a.tools.time.title} subtitle={a.tools.time.desc}>
      <Card className="p-4 text-sm text-muted-foreground">
        {snapshot.energy ? fmt(ta.energyNote, { level: a.energy[snapshot.energy] }) : ta.energyUnknown}
      </Card>

      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={regenerate} className="gap-2">
          <RefreshCw className="size-4" strokeWidth={2} />
          {plan.length > 0 ? ta.regenerate : ta.generate}
        </Button>
        <Button onClick={() => void apply()} disabled={taskBlocks.length === 0} className="gap-2">
          <Check className="size-4" strokeWidth={2} />
          {ta.apply}
        </Button>
      </div>

      {applied !== null && (
        <p className="text-sm text-emerald-600 dark:text-emerald-400">{fmt(ta.applied, { count: applied })}</p>
      )}

      <Card className="p-5">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
          <CalendarClock className="size-4" strokeWidth={2} />
          {ta.planTitle}
        </h2>
        <div className="mt-3">
          {plan.length === 0 ? (
            <p className="text-sm text-muted-foreground">{ta.noTasks}</p>
          ) : (
            <ul className="space-y-1.5">
              {plan.map((b, i) => (
                <li
                  key={`${b.start}-${i}`}
                  className={cn(
                    "flex items-center gap-3 rounded-lg border px-3 py-2 text-sm",
                    b.kind === "busy" && "border-border bg-muted/50",
                    b.kind === "break" && "border-dashed border-border text-muted-foreground",
                    b.kind === "task" && "border-border",
                  )}
                >
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">
                    {b.start}–{b.end}
                  </span>
                  <span className="min-w-0 flex-1 truncate">
                    {b.kind === "break" ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Coffee className="size-3.5" strokeWidth={2} />
                        {ta.breakLabel}
                      </span>
                    ) : b.kind === "busy" ? (
                      <span>
                        <span className="text-xs text-muted-foreground">{ta.busy} · </span>
                        {b.title}
                      </span>
                    ) : (
                      b.title
                    )}
                  </span>
                  {b.kind === "task" && (
                    <button
                      type="button"
                      onClick={() => removeBlock(i)}
                      className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      aria-label={ta.remove}
                    >
                      <X className="size-4" strokeWidth={2} />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </Card>
    </AiToolShell>
  );
}
