"use client";

import { useState } from "react";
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
  /** Records the diagnostic answer with the real engine (dental domain). */
  record: (questionCardId: string, given: string) => Promise<{ correct: boolean }>;
  onComplete: (score: number, total: number) => void;
}

function Blocks({ blocks }: { blocks: ClinicalCaseView["presentation"] }) {
  return (
    <div className="space-y-2">
      {blocks.map((b, i) => (
        <div key={i} className="text-sm">
          <span className="font-semibold">{b.heading}</span>
          {b.body && <span className="text-muted-foreground"> — {b.body}</span>}
        </div>
      ))}
    </div>
  );
}

/**
 * Stepwise simulator over the authored clinical cases: read the presentation,
 * commit to a diagnosis (graded + recorded by the engine), then study the
 * correction and treatment plan. No AI and no fabricated content.
 */
export function ClinicalCaseSimulator({ cases, labels, record, onComplete }: Props) {
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState<null | { given: string; correct: boolean; choiceIndex?: number }>(null);
  const [score, setScore] = useState(0);
  const [busy, setBusy] = useState(false);

  if (cases.length === 0) {
    return <p className="text-sm text-muted-foreground">{labels.noCards}</p>;
  }

  const total = cases.length;
  const c = cases[index];
  const isLast = index === total - 1;

  async function choose(text: string, choiceIndex: number) {
    if (answered || busy) return;
    setBusy(true);
    try {
      const res = await record(c.questionCardId, text);
      setAnswered({ given: text, correct: res.correct, choiceIndex });
      if (res.correct) setScore((s) => s + 1);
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
    setAnswered(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Progress value={((index + (answered ? 1 : 0)) / total) * 100} className="flex-1" />
        <span className="text-xs tabular-nums text-muted-foreground">
          {index + 1}/{total}
        </span>
      </div>

      <Card className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold">
            {labels.caseLabel} — {c.title}
          </h3>
          <Badge variant="outline">{c.group}</Badge>
        </div>

        <Blocks blocks={c.presentation} />

        <div className="space-y-3 border-t border-border pt-3">
          {!answered && <p className="text-sm text-muted-foreground">{labels.caseIntro}</p>}
          <p className="font-medium">{c.stem}</p>
          <div className="flex flex-col gap-2">
            {c.choices.map((choice, i) => {
              const chosen = answered?.choiceIndex === i;
              const state = answered ? (choice.correct ? "correct" : chosen ? "wrong" : "idle") : "idle";
              return (
                <button
                  key={choice.text}
                  type="button"
                  disabled={Boolean(answered) || busy}
                  onClick={() => choose(choice.text, i)}
                  className={cn(
                    "rounded-lg border px-4 py-2.5 text-start text-sm transition-colors disabled:cursor-default",
                    state === "correct" && "border-emerald-500 bg-emerald-500/10",
                    state === "wrong" && "border-rose-500 bg-rose-500/10",
                    state === "idle" && "border-border hover:bg-muted",
                  )}
                >
                  {choice.text}
                  {answered && choice.correct && choice.explain && (
                    <span className="mt-1 block text-xs text-muted-foreground">{choice.explain}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {answered && (
          <div className="space-y-3 border-t border-border pt-3">
            <Badge variant={answered.correct ? "accent" : "outline"} className={answered.correct ? "" : "text-rose-600 dark:text-rose-400"}>
              {answered.correct ? labels.correct : labels.wrong}
            </Badge>
            <div>
              <p className="mb-1 text-sm font-semibold">{labels.treatmentPlan}</p>
              <Blocks blocks={c.plan} />
            </div>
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
