"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { cn } from "@/lib/utils";
import type { ClinicalCaseView } from "@/lib/learning";
import type { HubLabels } from "./labels";

interface Props {
  cases: ClinicalCaseView[];
  labels: HubLabels;
  /** Persists the ordering result with the real engine (dental domain). */
  record: (caseId: string, correct: boolean) => Promise<void>;
  onComplete: (score: number, total: number) => void;
}

/** Deterministic shuffle so a case always presents its steps the same way. */
function shuffle<T>(items: T[], seedStr: string): T[] {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Structured treatment planner over the authored clinical cases: read the
 * presentation, then rebuild the treatment plan by placing its steps in the
 * correct order. The correct order is the authored plan — no fabricated
 * clinical content, and the result is recorded as a real attempt.
 */
export function TreatmentPlanner({ cases, labels, record, onComplete }: Props) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState<null | boolean>(null);
  const [score, setScore] = useState(0);
  const [busy, setBusy] = useState(false);

  const c = cases[index];
  const steps = useMemo(() => (c ? c.plan.map((b) => b.heading) : []), [c]);
  const shuffled = useMemo(() => (c ? shuffle(steps.map((_, i) => i), c.id) : []), [c, steps]);

  if (cases.length === 0) return <p className="text-sm text-muted-foreground">{labels.noCards}</p>;

  const total = cases.length;
  const isLast = index === total - 1;

  function pick(stepIndex: number) {
    if (checked !== null || picked.includes(stepIndex)) return;
    setPicked((p) => [...p, stepIndex]);
  }

  async function check() {
    if (busy || checked !== null || picked.length !== steps.length) return;
    setBusy(true);
    try {
      const correct = picked.every((v, i) => v === i);
      setChecked(correct);
      if (correct) setScore((s) => s + 1);
      await record(c.id, correct);
    } finally {
      setBusy(false);
    }
  }

  function next() {
    if (isLast) {
      onComplete(score, total);
      return;
    }
    setIndex((i) => i + 1);
    setPicked([]);
    setChecked(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Progress value={((index + (checked !== null ? 1 : 0)) / total) * 100} className="flex-1" />
        <span className="text-xs tabular-nums text-muted-foreground">
          {index + 1}/{total}
        </span>
      </div>

      <Card className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold">{c.title}</h3>
          <Badge variant="outline">{c.group}</Badge>
        </div>

        <p className="text-sm text-muted-foreground">{labels.plannerIntro}</p>

        <div className="space-y-1.5">
          {c.presentation.map((b, i) => (
            <p key={i} className="text-sm">
              <span className="font-semibold">{b.heading}</span>
              {b.body && <span className="text-muted-foreground"> — {b.body}</span>}
            </p>
          ))}
        </div>

        <div className="border-t border-border pt-3">
          <p className="mb-2 text-sm font-medium">{labels.plannerOrder}</p>
          <div className="flex flex-col gap-2">
            {shuffled.map((stepIndex) => {
              const order = picked.indexOf(stepIndex);
              const used = order >= 0;
              return (
                <button
                  key={stepIndex}
                  type="button"
                  disabled={used || checked !== null}
                  onClick={() => pick(stepIndex)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg border px-4 py-2.5 text-start text-sm transition-colors disabled:cursor-default",
                    used ? "border-accent bg-accent/10" : "border-border hover:bg-muted",
                  )}
                >
                  {used && (
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                      {order + 1}
                    </span>
                  )}
                  <span>{steps[stepIndex]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {checked === null ? (
          <Button type="button" onClick={() => void check()} disabled={picked.length !== steps.length || busy}>
            {labels.plannerCheck}
          </Button>
        ) : (
          <div className="space-y-2 border-t border-border pt-3">
            <Badge variant={checked ? "accent" : "outline"} className={checked ? "" : "text-rose-600 dark:text-rose-400"}>
              {checked ? labels.plannerCorrect : labels.plannerWrong}
            </Badge>
            {!checked && (
              <ol className="list-inside list-decimal space-y-1 text-sm">
                {steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            )}
            {c.references.length > 0 && (
              <p className="text-xs text-muted-foreground/80">
                {labels.references}: {c.references.join(" · ")}
              </p>
            )}
            <Button type="button" onClick={next}>
              {isLast ? labels.finish : labels.nextCase}
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
