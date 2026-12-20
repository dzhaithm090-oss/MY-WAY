"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw, Check, X, RotateCcw } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { useVocabProgress, useReviewCards } from "@/hooks/useGerman";
import { reviewVocab } from "@/lib/repositories/germanRepository";
import { useNow, toDateKey } from "@/lib/datetime";
import type { ReviewCard } from "@/lib/german/learning";
import { cn } from "@/lib/utils";

type Locale = "ar" | "fr";

const ARTICLE_TINT: Record<string, string> = {
  der: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  die: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  das: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function ReviewView() {
  const { dict: t, locale } = useLanguage();
  const L: Locale = locale === "fr" ? "fr" : "ar";
  const vocab = useReviewCards();
  const progress = useVocabProgress();
  const now = useNow();
  const todayKey = now ? toDateKey(now) : null;

  useAssistantContext({ module: "german", data: { view: "review" } });

  const progressMap = useMemo(
    () => new Map((progress ?? []).map((p) => [p.id, p])),
    [progress],
  );

  const dueVocab = useMemo(
    () =>
      vocab.filter((v) => {
        const p = progressMap.get(v.id);
        return !p || (todayKey !== null && p.due <= todayKey);
      }),
    [vocab, progressMap, todayKey],
  );

  const [queue, setQueue] = useState<ReviewCard[] | null>(null);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [reviewed, setReviewed] = useState(0);

  function startSession(items: ReviewCard[]) {
    setQueue(shuffle(items));
    setIndex(0);
    setRevealed(false);
    setReviewed(0);
  }

  function answer(v: ReviewCard, correct: boolean) {
    void reviewVocab(v.id, correct);
    setReviewed((n) => n + 1);
    setIndex((i) => i + 1);
    setRevealed(false);
  }

  return (
    <Container className="max-w-2xl space-y-6 py-6">
      <Link href="/german" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={2} />
        {t.german.backToAcademy}
      </Link>

      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t.german.reviewTitle}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t.german.reviewSubtitle}</p>
      </div>

      {queue === null ? (
        <Card className="space-y-4 p-6">
          <div className="flex items-center gap-2">
            <RefreshCw className="size-5 text-accent-foreground" strokeWidth={1.75} />
            <p className="text-sm">
              {t.german.dueToday}:{" "}
              <span className="font-semibold">{dueVocab.length}</span> {t.german.cardsUnit}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => startSession(dueVocab)} disabled={dueVocab.length === 0} className="gap-2">
              <RefreshCw className="size-4" strokeWidth={2} />
              {t.german.reviewDaily}
            </Button>
            <Button variant="outline" onClick={() => startSession(vocab)} className="gap-2">
              {t.german.reviewAll}
            </Button>
          </div>
          {dueVocab.length === 0 && (
            <p className="text-sm text-muted-foreground">{t.german.reviewEmpty}</p>
          )}
        </Card>
      ) : index >= queue.length ? (
        <Card className="p-6 text-center">
          <Check className="mx-auto size-10 text-emerald-600 dark:text-emerald-400" strokeWidth={1.75} />
          <p className="mt-3 text-lg font-semibold">{t.german.reviewDone}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.german.reviewedCount}: {reviewed} {t.german.cardsUnit}
          </p>
          <Button variant="outline" className="mt-4 gap-2" onClick={() => setQueue(null)}>
            <RotateCcw className="size-4" strokeWidth={2} />
            {t.german.reviewStart}
          </Button>
        </Card>
      ) : (
        <Flashcard
          v={queue[index]}
          L={L}
          revealed={revealed}
          index={index}
          total={queue.length}
          onReveal={() => setRevealed(true)}
          onAnswer={(correct) => answer(queue[index], correct)}
          t={t}
        />
      )}
    </Container>
  );
}

function Flashcard({
  v,
  L,
  revealed,
  index,
  total,
  onReveal,
  onAnswer,
  t,
}: {
  v: ReviewCard;
  L: Locale;
  revealed: boolean;
  index: number;
  total: number;
  onReveal: () => void;
  onAnswer: (correct: boolean) => void;
  t: ReturnType<typeof useLanguage>["dict"];
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {t.german.flashcard} {index + 1} / {total}
        </span>
      </div>
      <Progress value={Math.round((index / total) * 100)} />

      <Card className="flex min-h-48 flex-col items-center justify-center gap-2 bg-brand-glow p-8 text-center">
        {v.article && (
          <span className={cn("rounded px-2 py-0.5 text-sm font-semibold", ARTICLE_TINT[v.article])}>
            {v.article}
          </span>
        )}
        <p className="text-3xl font-semibold">{v.de}</p>
        {revealed && (
          <>
            <p className="mt-2 text-lg text-foreground/80">{v.tr[L]}</p>
            {v.example && <p className="text-sm italic text-muted-foreground">“{v.example}”</p>}
          </>
        )}
      </Card>

      {!revealed ? (
        <Button className="w-full" onClick={onReveal}>
          {t.german.showAnswer}
        </Button>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="gap-2 border-rose-500/40 text-rose-600 hover:bg-rose-500/10 dark:text-rose-400"
            onClick={() => onAnswer(false)}
          >
            <X className="size-4" strokeWidth={2} />
            {t.german.iForgot}
          </Button>
          <Button
            variant="outline"
            className="gap-2 border-emerald-500/40 text-emerald-600 hover:bg-emerald-500/10 dark:text-emerald-400"
            onClick={() => onAnswer(true)}
          >
            <Check className="size-4" strokeWidth={2} />
            {t.german.iKnew}
          </Button>
        </div>
      )}
    </div>
  );
}
