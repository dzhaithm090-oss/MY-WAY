"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Layers,
  MessageSquare,
  Headphones,
  Volume2,
  ListChecks,
  CheckCircle2,
  ArrowLeft,
  Quote,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { AskAiButton } from "./AskAiButton";
import { useLessonCompleted } from "@/hooks/useGerman";
import { completeLesson, uncompleteLesson } from "@/lib/repositories/germanRepository";
import { getLesson, allVocab, type Lesson, type Vocab } from "@/lib/german/content";
import { cn } from "@/lib/utils";

type Locale = "ar" | "fr";
type TabKey = "vocab" | "grammar" | "expressions" | "dialogue" | "listening" | "exercises";

const ARTICLE_TINT: Record<string, string> = {
  der: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  die: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  das: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
};

export function LessonView({ lessonId }: { lessonId: string }) {
  const { dict: t, locale } = useLanguage();
  const L: Locale = locale === "fr" ? "fr" : "ar";
  const lesson = getLesson(lessonId);
  const done = useLessonCompleted(lessonId);
  const [tab, setTab] = useState<TabKey>("vocab");

  useAssistantContext({
    module: "german",
    data: { view: "lesson", lessonId, level: lesson?.level },
  });

  if (!lesson) {
    return (
      <Container className="max-w-2xl py-10 text-center">
        <p className="text-muted-foreground">404</p>
        <Link href="/german" className="mt-4 inline-block text-sm text-accent-foreground hover:underline">
          {t.german.backToAcademy}
        </Link>
      </Container>
    );
  }

  const tabs: { key: TabKey; label: string; icon: typeof BookOpen }[] = [
    { key: "vocab", label: t.german.tabs.vocab, icon: BookOpen },
    { key: "grammar", label: t.german.tabs.grammar, icon: Layers },
    { key: "expressions", label: t.german.tabs.expressions, icon: Quote },
    { key: "dialogue", label: t.german.tabs.dialogue, icon: MessageSquare },
    { key: "listening", label: t.german.tabs.listening, icon: Headphones },
    { key: "exercises", label: t.german.tabs.exercises, icon: ListChecks },
  ];

  return (
    <Container className="max-w-3xl space-y-6 py-6">
      <Link href="/german" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={2} />
        {t.german.backToAcademy}
      </Link>

      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="accent">{lesson.level}</Badge>
            {done && (
              <Badge className="gap-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="size-3.5" strokeWidth={2} />
                {t.german.completed}
              </Badge>
            )}
          </div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">{lesson.title[L]}</h1>
          <p className="text-sm text-muted-foreground">{lesson.title.de}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto border-b border-border pb-px">
        {tabs.map((tb) => {
          const Icon = tb.icon;
          const active = tab === tb.key;
          return (
            <button
              key={tb.key}
              type="button"
              onClick={() => setTab(tb.key)}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "border-accent text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="size-4" strokeWidth={2} />
              {tb.label}
            </button>
          );
        })}
      </div>

      {/* Panels */}
      {tab === "vocab" && <VocabPanel lesson={lesson} L={L} />}
      {tab === "grammar" && <GrammarPanel lesson={lesson} L={L} explainLabel={t.german.explainGrammar} />}
      {tab === "expressions" && <ExpressionsPanel lesson={lesson} L={L} />}
      {tab === "dialogue" && <DialoguePanel lesson={lesson} L={L} />}
      {tab === "listening" && <ListeningPanel lesson={lesson} L={L} note={t.german.listeningNote} prompt={t.german.speakPrompt} />}
      {tab === "exercises" && <ExercisesPanel lesson={lesson} L={L} />}

      {/* Complete */}
      <Card className="flex items-center justify-between gap-4 p-5">
        <p className="text-sm font-medium">
          {done ? t.german.markedComplete : t.german.markComplete}
        </p>
        {done ? (
          <Button variant="outline" onClick={() => void uncompleteLesson(lessonId)}>
            {t.german.markIncomplete}
          </Button>
        ) : (
          <Button onClick={() => void completeLesson(lessonId)} className="gap-2">
            <CheckCircle2 className="size-4" strokeWidth={2} />
            {t.german.markComplete}
          </Button>
        )}
      </Card>
    </Container>
  );
}

function VocabPanel({ lesson, L }: { lesson: Lesson; L: Locale }) {
  const { dict: t } = useLanguage();
  return (
    <div className="space-y-3">
      {lesson.vocab.map((v) => (
        <Card key={v.id} className="p-4">
          <div className="flex flex-wrap items-baseline gap-2">
            {v.article && (
              <span className={cn("rounded px-1.5 py-0.5 text-xs font-semibold", ARTICLE_TINT[v.article])}>
                {v.article}
              </span>
            )}
            <span className="text-lg font-semibold">{v.de}</span>
            {v.plural && (
              <span className="text-xs text-muted-foreground">
                {t.german.plural}: {v.de}, {v.article === "der" || v.article === "das" ? "die " : ""}{v.plural}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-foreground/80">{v[L]}</p>
          <p className="mt-2 text-sm italic text-muted-foreground">“{v.example}”</p>
          <div className="mt-3">
            <AskAiButton
              prompt={`${t.german.explainWord}: „${v.de}"`}
              label={t.german.explainWord}
            />
          </div>
        </Card>
      ))}
    </div>
  );
}

function GrammarPanel({ lesson, L, explainLabel }: { lesson: Lesson; L: Locale; explainLabel: string }) {
  const { dict: t } = useLanguage();
  return (
    <div className="space-y-3">
      {lesson.grammar.map((g) => (
        <Card key={g.id} className="p-5">
          <h3 className="text-base font-semibold">{g.title[L]}</h3>
          <p className="mt-2 text-sm leading-relaxed text-foreground/80">{g.explanation[L]}</p>
          <ul className="mt-3 space-y-2">
            {g.examples.map((ex, i) => (
              <li key={i} className="rounded-lg bg-muted px-3 py-2 text-sm">
                <span className="font-medium">{ex.de}</span>
                <span className="block text-xs text-muted-foreground">{ex[L]}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <AskAiButton prompt={`${explainLabel}: ${g.title[L]}`} label={t.german.askAi} />
          </div>
        </Card>
      ))}
    </div>
  );
}

function ExpressionsPanel({ lesson, L }: { lesson: Lesson; L: Locale }) {
  return (
    <div className="space-y-2">
      {lesson.expressions.map((e, i) => (
        <Card key={i} className="flex items-baseline justify-between gap-3 p-4">
          <span className="font-medium">{e.de}</span>
          <span className="text-sm text-muted-foreground">{e[L]}</span>
        </Card>
      ))}
    </div>
  );
}

function DialoguePanel({ lesson, L }: { lesson: Lesson; L: Locale }) {
  return (
    <Card className="space-y-4 p-5">
      {lesson.dialogue.map((line, i) => (
        <div key={i}>
          <p className="text-xs font-semibold text-accent-foreground">{line.speaker}</p>
          <p className="text-sm font-medium">{line.de}</p>
          <p className="text-xs text-muted-foreground">{line[L]}</p>
        </div>
      ))}
    </Card>
  );
}

function ListeningPanel({
  lesson,
  L,
  note,
  prompt,
}: {
  lesson: Lesson;
  L: Locale;
  note: string;
  prompt: string;
}) {
  return (
    <div className="space-y-4">
      <Card className="flex items-start gap-3 bg-brand-glow p-4">
        <Headphones className="mt-0.5 size-5 shrink-0 text-accent-foreground" strokeWidth={1.75} />
        <p className="text-sm text-muted-foreground">{note}</p>
      </Card>
      <Card className="space-y-3 p-5">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Volume2 className="size-4 text-accent-foreground" strokeWidth={2} />
          {prompt}
        </div>
        {lesson.dialogue.map((line, i) => (
          <div key={i} className="border-s-2 border-accent/40 ps-3">
            <p className="text-sm font-medium">{line.de}</p>
            <p className="text-xs text-muted-foreground">{line[L]}</p>
          </div>
        ))}
      </Card>
    </div>
  );
}

/* ----------------------------- Exercises ------------------------------ */

interface Question {
  de: string;
  correct: string;
  options: string[];
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQuestions(lesson: Lesson, L: Locale): Question[] {
  const pool: Vocab[] = allVocab();
  return lesson.vocab.map((v) => {
    const distractors = shuffle(pool.filter((p) => p.id !== v.id))
      .slice(0, 3)
      .map((p) => p[L]);
    return { de: v.de, correct: v[L], options: shuffle([v[L], ...distractors]) };
  });
}

function ExercisesPanel({ lesson, L }: { lesson: Lesson; L: Locale }) {
  const { dict: t } = useLanguage();
  const [seed, setSeed] = useState(0);
  // `seed` is intentionally in the deps: bumping it reshuffles on "restart".
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const questions = useMemo(() => buildQuestions(lesson, L), [lesson, L, seed]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const q = questions[index];
  const finished = index >= questions.length;

  if (finished) {
    return (
      <Card className="p-6 text-center">
        <CheckCircle2 className="mx-auto size-10 text-emerald-600 dark:text-emerald-400" strokeWidth={1.75} />
        <p className="mt-3 text-lg font-semibold">{t.german.quizDone}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {t.german.score}: {score} / {questions.length}
        </p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => {
            setIndex(0);
            setPicked(null);
            setScore(0);
            setSeed((s) => s + 1);
          }}
        >
          {t.german.restart}
        </Button>
      </Card>
    );
  }

  const answered = picked !== null;
  const correct = picked === q.correct;

  return (
    <Card className="p-5">
      <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
        <span>{t.german.exercisesIntro}</span>
        <span className="tabular-nums">
          {t.german.question} {index + 1} / {questions.length}
        </span>
      </div>
      <Progress value={Math.round((index / questions.length) * 100)} className="mb-4" />

      <p className="text-center text-2xl font-semibold">{q.de}</p>

      <div className="mt-5 grid gap-2">
        {q.options.map((opt) => {
          const isCorrect = opt === q.correct;
          const isPicked = opt === picked;
          return (
            <button
              key={opt}
              type="button"
              disabled={answered}
              onClick={() => {
                setPicked(opt);
                if (opt === q.correct) setScore((s) => s + 1);
              }}
              className={cn(
                "rounded-lg border px-4 py-2.5 text-start text-sm transition-colors disabled:cursor-default",
                !answered && "border-border hover:bg-muted",
                answered && isCorrect && "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
                answered && isPicked && !isCorrect && "border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-300",
                answered && !isCorrect && !isPicked && "border-border opacity-60",
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className={cn("text-sm font-medium", correct ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>
            {correct ? t.german.correct : `${t.german.incorrect} ${q.correct}`}
          </p>
          <Button
            size="sm"
            onClick={() => {
              setIndex((i) => i + 1);
              setPicked(null);
            }}
          >
            {t.german.next}
          </Button>
        </div>
      )}
    </Card>
  );
}
