"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { cn } from "@/lib/utils";
import type { RecallCard } from "@/lib/learning";
import type { HubLabels } from "./labels";

export interface TrainingResult {
  correct: boolean;
}

interface TrainingRunnerProps {
  cards: RecallCard[];
  labels: HubLabels;
  /** Records the answer with the real engine and returns correctness. */
  record: (card: RecallCard, given: string) => Promise<TrainingResult>;
  onComplete: (score: number, total: number) => void;
}

/**
 * A reusable training loop shared by Active Recall, Daily Challenge, Review and
 * Mistakes. It shows a card, takes the answer, asks the engine to grade and
 * record it, reveals the correct answer + explanation, then advances. No fake
 * data: every card comes from a real source and every result is persisted by
 * the injected `record` callback.
 */
export function TrainingRunner({ cards, labels, record, onComplete }: TrainingRunnerProps) {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [answered, setAnswered] = useState<null | { given: string; correct: boolean }>(null);
  const [score, setScore] = useState(0);
  const [busy, setBusy] = useState(false);

  if (cards.length === 0) {
    return <p className="text-sm text-muted-foreground">{labels.noCards}</p>;
  }

  const total = cards.length;
  const card = cards[index];
  const isLast = index === total - 1;

  async function submit(given: string) {
    if (busy || answered) return;
    if (!given.trim()) return;
    setBusy(true);
    try {
      const res = await record(card, given);
      setAnswered({ given, correct: res.correct });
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
    setTyped("");
    setAnswered(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Progress value={((index + (answered ? 1 : 0)) / total) * 100} className="flex-1" />
        <span className="text-xs text-muted-foreground tabular-nums">
          {index + 1}/{total}
        </span>
      </div>

      <Card className="space-y-4 p-5">
        <p className="text-lg font-semibold leading-relaxed">{card.prompt}</p>

        {card.choices && card.choices.length > 0 ? (
          <div className="flex flex-col gap-2">
            {card.choices.map((choice) => {
              const chosen = answered?.given === choice.text;
              const showState = answered
                ? choice.correct
                  ? "correct"
                  : chosen
                    ? "wrong"
                    : "idle"
                : "idle";
              return (
                <button
                  key={choice.text}
                  type="button"
                  disabled={Boolean(answered) || busy}
                  onClick={() => submit(choice.text)}
                  className={cn(
                    "rounded-lg border px-4 py-2.5 text-start text-sm transition-colors disabled:cursor-default",
                    showState === "correct" && "border-emerald-500 bg-emerald-500/10",
                    showState === "wrong" && "border-rose-500 bg-rose-500/10",
                    showState === "idle" && "border-border hover:bg-muted",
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
        ) : (
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              disabled={Boolean(answered) || busy}
              placeholder={labels.yourAnswer}
              onKeyDown={(e) => {
                if (e.key === "Enter") void submit(typed);
              }}
              className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button type="button" variant="outline" disabled={Boolean(answered) || busy} onClick={() => void submit(typed)}>
              {labels.check}
            </Button>
          </div>
        )}

        {answered && (
          <div className="space-y-2 border-t border-border pt-3">
            <Badge variant={answered.correct ? "accent" : "outline"} className={answered.correct ? "" : "text-rose-600 dark:text-rose-400"}>
              {answered.correct ? labels.correct : labels.wrong}
            </Badge>
            {!answered.correct && (
              <p className="text-sm">
                <span className="text-muted-foreground">{labels.theAnswer}: </span>
                <span className="font-medium">{card.answer}</span>
              </p>
            )}
            {card.explanation && <p className="text-sm text-muted-foreground">{card.explanation}</p>}
            {card.reference && <p className="text-xs text-muted-foreground/80">{card.reference}</p>}
            <Button type="button" onClick={next}>
              {isLast ? labels.finish : labels.next}
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
