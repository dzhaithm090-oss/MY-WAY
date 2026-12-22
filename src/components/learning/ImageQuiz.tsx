"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { cn } from "@/lib/utils";
import type { ImageQuizItem } from "@/lib/learning/sources/dentalImageQuiz";
import type { HubLabels } from "./labels";

interface Props {
  items: ImageQuizItem[];
  labels: HubLabels;
  /** Persists the result with the real engine (dental domain). */
  record: (itemId: string, correct: boolean) => Promise<void>;
  onComplete: (score: number, total: number) => void;
}

/**
 * Image-identification quiz over original assets (emoji) + factual anatomy /
 * FDI knowledge. Each answer is graded and recorded as a real attempt. Real
 * licensed radiographs can be supplied later via item.imageUrl.
 */
export function ImageQuiz({ items, labels, record, onComplete }: Props) {
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState<null | { given: string; correct: boolean; choiceIndex?: number }>(null);
  const [score, setScore] = useState(0);
  const [busy, setBusy] = useState(false);

  if (items.length === 0) return <p className="text-sm text-muted-foreground">{labels.noCards}</p>;

  const total = items.length;
  const it = items[index];
  const isLast = index === total - 1;

  async function choose(opt: { text: string; correct: boolean }, choiceIndex: number) {
    if (answered || busy) return;
    setBusy(true);
    try {
      setAnswered({ given: opt.text, correct: opt.correct, choiceIndex });
      if (opt.correct) setScore((s) => s + 1);
      await record(it.id, opt.correct);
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
      <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs">{labels.radiographNote}</p>

      <div className="flex items-center gap-3">
        <Progress value={((index + (answered ? 1 : 0)) / total) * 100} className="flex-1" />
        <span className="text-xs tabular-nums text-muted-foreground">
          {index + 1}/{total}
        </span>
      </div>

      <Card className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="outline">{it.group}</Badge>
        </div>

        {it.emoji && (
          <div className="flex justify-center py-2" role="img" aria-label={it.stem}>
            <span className="text-7xl leading-none">{it.emoji}</span>
          </div>
        )}
        {it.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={it.imageUrl} alt={it.stem} className="mx-auto max-h-56 rounded-lg" />
        )}

        {!answered && <p className="text-sm text-muted-foreground">{labels.imageQuizConsigne}</p>}
        <p className="text-base font-semibold leading-relaxed">{it.stem}</p>

        <div className="flex flex-col gap-2">
          {it.options.map((opt, i) => {
            const chosen = answered?.choiceIndex === i;
            const state = answered ? (opt.correct ? "correct" : chosen ? "wrong" : "idle") : "idle";
            return (
              <button
                key={opt.text}
                type="button"
                disabled={Boolean(answered) || busy}
                onClick={() => void choose(opt, i)}
                className={cn(
                  "rounded-lg border px-4 py-2.5 text-start text-sm transition-colors disabled:cursor-default",
                  state === "correct" && "border-emerald-500 bg-emerald-500/10",
                  state === "wrong" && "border-rose-500 bg-rose-500/10",
                  state === "idle" && "border-border hover:bg-muted",
                )}
              >
                {opt.text}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="space-y-2 border-t border-border pt-3">
            <Badge variant={answered.correct ? "accent" : "outline"} className={answered.correct ? "" : "text-rose-600 dark:text-rose-400"}>
              {answered.correct ? labels.correct : labels.wrong}
            </Badge>
            {it.explanation && <p className="text-sm text-muted-foreground">{it.explanation}</p>}
            <Button type="button" onClick={next}>
              {isLast ? labels.finish : labels.next}
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
