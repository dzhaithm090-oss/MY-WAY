"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Volume2 } from "lucide-react";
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

/** Render `text`, underlining the first occurrence of `word` (case-insensitive). */
function withHighlight(text: string, word?: string): ReactNode {
  if (!word) return text;
  const idx = text.toLowerCase().indexOf(word.toLowerCase());
  if (idx < 0) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span className="underline decoration-2 underline-offset-4">{text.slice(idx, idx + word.length)}</span>
      {text.slice(idx + word.length)}
    </>
  );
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
  const [answered, setAnswered] = useState<null | { given: string; correct: boolean; choiceIndex?: number }>(null);
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [busy, setBusy] = useState(false);

  const ttsSupported = typeof window !== "undefined" && "speechSynthesis" in window;
  const activeCard: RecallCard | undefined = cards[index];

  function speak(text: string, lang?: string) {
    if (!ttsSupported || !text) return;
    const u = new SpeechSynthesisUtterance(text);
    if (lang) u.lang = lang;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  // Auto-play listening prompts when the card appears (best-effort; browsers may
  // block autoplay until the user interacts — the Listen button always works).
  useEffect(() => {
    if (activeCard?.kind === "listening" && activeCard.media?.ttsText && ttsSupported) {
      speak(activeCard.media.ttsText, activeCard.media.ttsLang);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  if (cards.length === 0) {
    return <p className="text-sm text-muted-foreground">{labels.noCards}</p>;
  }

  const total = cards.length;
  const card = cards[index];
  const isLast = index === total - 1;

  async function submit(given: string, choiceIndex?: number) {
    if (busy || answered) return;
    if (!given.trim()) return;
    setBusy(true);
    try {
      const res = await record(card, given);
      setAnswered({ given, correct: res.correct, choiceIndex });
      setAnsweredCount((c) => c + 1);
      if (res.correct) setScore((s) => s + 1);
    } finally {
      setBusy(false);
    }
  }

  // Advance to the next card (shared by Next after answering and Skip). On the
  // last card it completes the session, reporting the score over the number of
  // questions actually ANSWERED — skipped questions count as neither right nor
  // wrong, so the accuracy denominator excludes them.
  function advance() {
    if (isLast) {
      onComplete(score, answeredCount);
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
        {card.media?.emoji && (
          <div className="flex justify-center py-2" role="img" aria-label={labels.imagePrompt}>
            <span className="text-7xl leading-none">{card.media.emoji}</span>
          </div>
        )}
        {card.media?.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={card.media.imageUrl} alt={labels.imagePrompt} className="mx-auto max-h-56 rounded-lg" />
        )}
        {card.media?.ttsText && (
          <div className="flex flex-col items-center gap-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => speak(card.media!.ttsText!, card.media?.ttsLang)}
              disabled={!ttsSupported}
            >
              <Volume2 className="size-4" /> {labels.listen}
            </Button>
            {!ttsSupported && <span className="text-xs text-muted-foreground">{card.media.ttsText}</span>}
          </div>
        )}

        {card.instruction && (
          <p className="text-sm font-medium text-muted-foreground">{card.instruction}</p>
        )}
        <p className="text-lg font-semibold leading-relaxed">
          {card.prompt
            ? withHighlight(card.prompt, card.highlight)
            : card.kind === "listening"
              ? labels.listenPrompt
              : card.kind === "imageVocab"
                ? labels.imagePrompt
                : ""}
        </p>

        {card.choices && card.choices.length > 0 ? (
          <div className="flex flex-col gap-2">
            {card.choices.map((choice, i) => {
              // Match the chosen option by index so the highlight survives an
              // explanation-language switch (choice text changes, index doesn't).
              const chosen = answered?.choiceIndex === i;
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
                  onClick={() => submit(choice.text, i)}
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

        {!answered && (
          <div className="flex justify-end">
            <Button type="button" variant="ghost" size="sm" disabled={busy} onClick={advance}>
              {labels.skip}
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
            <Button type="button" onClick={advance}>
              {isLast ? labels.finish : labels.next}
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
