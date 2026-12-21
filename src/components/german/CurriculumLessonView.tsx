"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Target,
  BookOpen,
  Layers,
  Quote,
  MessageSquare,
  Headphones,
  FileText,
  ClipboardList,
  ListChecks,
  GraduationCap,
  Stethoscope,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  Volume2,
  Printer,
  AlertTriangle,
  Timer,
  Trophy,
  StickyNote,
  Trash2,
  Plus,
  Repeat,
  ImagePlus,
  Images,
  RefreshCw,
  X,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { AskAiButton } from "./AskAiButton";
import { useCatalog, useLessonCompleted, useTestResults, useNotes, useLessonMaterials } from "@/hooks/useGerman";
import { completeLesson, uncompleteLesson } from "@/lib/repositories/germanRepository";
import { saveTestResult, recordMistake, saveNote, deleteNote } from "@/lib/repositories/germanLearningRepository";
import {
  addMaterial,
  deleteMaterial,
  replaceMaterialImage,
  MaterialTooLargeError,
  MaterialTypeError,
} from "@/lib/repositories/germanMaterialsRepository";
import type { GermanMaterialKind } from "@/lib/db/types";
import { deriveLessonMastery } from "@/lib/german/learning";
import { useExpLang, EXP_LANGS, type ExpLang } from "@/hooks/useExpLang";
import type { LessonContent, T3, CExercise } from "@/lib/german/lessonContent";
import { LESSON_SECTIONS, CLINICAL_SECTION, type Book, type CurriculumUnit, type CurriculumLesson } from "@/lib/german/curriculum";
import { cn } from "@/lib/utils";

const ARTICLE_TINT: Record<string, string> = {
  der: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  die: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  das: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
};

const EXP_LABEL: Record<ExpLang, string> = { ar: "AR", fr: "FR", en: "EN" };

type SectionKey = (typeof LESSON_SECTIONS)[number] | typeof CLINICAL_SECTION;

const SECTION_ICON: Record<SectionKey, typeof Target> = {
  lernziele: Target,
  wortschatz: BookOpen,
  grammatik: Layers,
  redemittel: Quote,
  dialog: MessageSquare,
  "hoeren-sprechen": Headphones,
  "lesen-schreiben": FileText,
  zusammenfassung: ClipboardList,
  uebungen: ListChecks,
  lektionstest: GraduationCap,
  "klinischer-fall": Stethoscope,
};

function findLesson(
  catalog: Book[],
  id: string,
): { book: Book; unit: CurriculumUnit; lesson: CurriculumLesson } | null {
  for (const book of catalog) {
    for (const unit of book.units) {
      for (const lesson of unit.lessons) {
        if (lesson.id === id) return { book, unit, lesson };
      }
    }
  }
  return null;
}

export function CurriculumLessonView({ lessonId }: { lessonId: string }) {
  const { dict: t, locale } = useLanguage();
  const [x, setX] = useExpLang(locale === "fr" ? "fr" : "ar");
  const found = findLesson(useCatalog(), lessonId);
  const content = found?.lesson.content;
  const done = useLessonCompleted(lessonId);
  const results = useTestResults();
  const mastery = deriveLessonMastery(lessonId, done, results ?? []);

  useAssistantContext({
    module: "german",
    data: { view: "course-lesson", lessonId, book: found?.book.id },
  });

  const tr = (o: T3) => o[x];

  if (!found || !content) {
    return (
      <Container className="max-w-2xl space-y-4 py-10 text-center">
        <Badge variant="outline" className="gap-1 text-[10px] text-amber-600 dark:text-amber-400">
          <AlertTriangle className="size-3" strokeWidth={2} />
          {t.german.classification["awaiting-source"]}
        </Badge>
        <p className="text-sm text-muted-foreground">{t.german.track.awaitingContent}</p>
        <Link href="/german" className="inline-block text-sm text-accent-foreground hover:underline">
          {t.german.backToAcademy}
        </Link>
      </Container>
    );
  }

  const { book, lesson } = found;
  const backHref = `/german/track/${book.id}`;
  const titleOverride = `${book.title.de} · ${lesson.title ? lesson.title.de : lessonId}`;

  const sections: SectionKey[] = [
    ...LESSON_SECTIONS.filter((k) => sectionHasContent(content, k)),
    ...(content.klinischerFall ? [CLINICAL_SECTION] : []),
  ];

  return (
    <Container className="max-w-3xl space-y-6 py-6">
      {/* Explanation-language switcher — sticky so it stays visible from the top
          of the lesson to the very end (vocab, grammar, dialogue, exercises,
          test). It is the SAME control (x/setX state), moved here — not a second
          menu. Changing it re-renders explanations instantly; scroll position is
          preserved (pure state change). The scroll container is <main>. */}
      <div className="sticky top-0 z-20 -mx-4 flex flex-wrap items-center gap-2 border-b border-border bg-background/90 px-4 py-2 backdrop-blur sm:mx-0 sm:rounded-lg sm:border">
        <span className="text-[11px] font-medium text-muted-foreground">{t.german.lessonView.explanationLang}</span>
        <div className="ms-auto inline-flex overflow-hidden rounded-lg border border-border">
          {EXP_LANGS.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setX(l)}
              aria-pressed={l === x}
              className={cn(
                "px-3 py-1 text-xs font-semibold transition-colors",
                l === x ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted",
              )}
            >
              {EXP_LABEL[l]}
            </button>
          ))}
        </div>
      </div>

      <Link href={backHref} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={2} />
        {book.title[x]}
      </Link>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {/* Internal content-source classification and review state are kept in
                the catalog/content manager and shown once at the track level —
                never surfaced per lesson in the learner UI. */}
            {done && (
              <Badge className="gap-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="size-3.5" strokeWidth={2} />
                {t.german.completed}
              </Badge>
            )}
            {mastery.attempts > 0 && (
              <Badge className="gap-1 bg-accent/15 text-accent-foreground">
                <Trophy className="size-3.5" strokeWidth={2} />
                {t.german.lessonView.best}: {mastery.bestPct}%
              </Badge>
            )}
          </div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">{lesson.title ? lesson.title.de : lessonId}</h1>
          {lesson.title && <p className="text-sm text-muted-foreground">{lesson.title[x]}</p>}
        </div>
      </div>

      {/* Section navigation */}
      <nav className="flex flex-wrap gap-1.5">
        {sections.map((k) => {
          const Icon = SECTION_ICON[k];
          return (
            <a
              key={k}
              href={`#sec-${k}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Icon className="size-3.5" strokeWidth={2} />
              {t.german.sections[k]}
            </a>
          );
        })}
      </nav>

      {/* Sections */}
      <div className="space-y-8">
        {sections.map((k) => (
          <section key={k} id={`sec-${k}`} className="scroll-mt-20 space-y-3">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              {(() => {
                const Icon = SECTION_ICON[k];
                return <Icon className="size-5 text-accent-foreground" strokeWidth={1.75} />;
              })()}
              {t.german.sections[k]}
            </h2>
            <SectionBody skey={k} content={content} x={x} tr={tr} lessonId={lessonId} lessonTitle={titleOverride} />
          </section>
        ))}
      </div>

      {/* Optional Wiederholung (recap) — shown only when the lesson provides it */}
      {content.wiederholung && (
        <section id="sec-wiederholung" className="scroll-mt-20 space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <Repeat className="size-5 text-accent-foreground" strokeWidth={1.75} />
            {t.german.lessonView.wiederholung}
          </h2>
          <Card className="space-y-3 p-5">
            <p className="text-sm leading-relaxed text-foreground/80">{tr(content.wiederholung.overview)}</p>
            <ul className="space-y-2">
              {content.wiederholung.points.map((p, i) => (
                <li key={i} className="text-sm">
                  <span className="italic">“{p.de}”</span>
                  <span className="block text-xs text-muted-foreground">{tr(p)}</span>
                </li>
              ))}
            </ul>
          </Card>
        </section>
      )}

      {/* Mein Lernen — personal learning images (scoped to this lesson) */}
      <MaterialsPanel lessonId={lessonId} />

      {/* Sticky notes (scoped to this lesson) */}
      <NotesPanel scope={lessonId} />

      {/* Complete */}
      <Card className="flex items-center justify-between gap-4 p-5">
        <p className="text-sm font-medium">{done ? t.german.markedComplete : t.german.markComplete}</p>
        {done ? (
          <Button variant="outline" onClick={() => void uncompleteLesson(lessonId)}>
            {t.german.markIncomplete}
          </Button>
        ) : (
          <Button onClick={() => void completeLesson(lessonId, titleOverride)} className="gap-2">
            <CheckCircle2 className="size-4" strokeWidth={2} />
            {t.german.markComplete}
          </Button>
        )}
      </Card>
    </Container>
  );
}

function sectionHasContent(c: LessonContent, k: (typeof LESSON_SECTIONS)[number]): boolean {
  switch (k) {
    case "lernziele": return c.lernziele.length > 0;
    case "wortschatz": return c.wortschatz.length > 0;
    case "grammatik": return c.grammatik.length > 0;
    case "redemittel": return c.redemittel.length > 0;
    case "dialog": return c.dialog.length > 0;
    case "hoeren-sprechen": return !!c.hoerenSprechen;
    case "lesen-schreiben": return !!c.lesenSchreiben;
    case "zusammenfassung": return true;
    case "uebungen": return c.uebungen.length > 0;
    case "lektionstest": return c.lektionstest.length > 0;
  }
}

function SectionBody({
  skey,
  content,
  x,
  tr,
  lessonId,
  lessonTitle,
}: {
  skey: SectionKey;
  content: LessonContent;
  x: ExpLang;
  tr: (o: T3) => string;
  lessonId: string;
  lessonTitle: string;
}) {
  const { dict: t } = useLanguage();

  switch (skey) {
    case "lernziele":
      return (
        <Card className="p-5">
          <ul className="space-y-2">
            {content.lernziele.map((o, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent-foreground" strokeWidth={2} />
                <span>{tr(o)}</span>
              </li>
            ))}
          </ul>
        </Card>
      );

    case "wortschatz":
      return (
        <div className="space-y-3">
          {content.wortschatz.map((v, i) => (
            <Card key={i} className="p-4">
              <div className="flex flex-wrap items-baseline gap-2">
                {v.article && (
                  <span className={cn("rounded px-1.5 py-0.5 text-xs font-semibold", ARTICLE_TINT[v.article])}>{v.article}</span>
                )}
                <span className="text-lg font-semibold">{v.de}</span>
                {v.plural && (
                  <span className="text-xs text-muted-foreground">
                    {t.german.plural}: {v.de}, die {v.plural}
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-foreground/80">{tr(v.tr)}</p>
              <p className="mt-2 text-sm italic text-muted-foreground">“{v.example.de}”</p>
              <p className="text-xs text-muted-foreground">{tr(v.example)}</p>
              <div className="mt-3">
                <AskAiButton prompt={`${t.german.explainWord}: „${v.de}"`} label={t.german.explainWord} />
              </div>
            </Card>
          ))}
        </div>
      );

    case "grammatik":
      return (
        <div className="space-y-3">
          {content.grammatik.map((g, i) => (
            <Card key={i} className="p-5">
              <h3 className="text-base font-semibold">{tr(g.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">{tr(g.explanation)}</p>

              {g.table && (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-start text-sm">
                    <thead>
                      <tr className="border-b border-border text-xs text-muted-foreground">
                        {g.table.headers.map((h) => (
                          <th key={h} className="px-2 py-1.5 text-start font-medium">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {g.table.rows.map((row, ri) => (
                        <tr key={ri} className="border-b border-border/50">
                          {row.map((cell, ci) => (
                            <td key={ci} className="px-2 py-1.5">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <ul className="mt-3 space-y-2">
                {g.examples.map((ex, ei) => (
                  <li key={ei} className="rounded-lg bg-muted px-3 py-2 text-sm">
                    <span className="font-medium">{ex.de}</span>
                    <span className="block text-xs text-muted-foreground">{tr(ex)}</span>
                  </li>
                ))}
              </ul>

              {g.mistakes && g.mistakes.length > 0 && (
                <div className="mt-3 rounded-lg border border-amber-500/30 bg-amber-500/5 p-3">
                  <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
                    <AlertTriangle className="size-3.5" strokeWidth={2} />
                    {t.german.lessonView.commonMistakes}
                  </p>
                  <ul className="space-y-1.5 text-sm">
                    {g.mistakes.map((m, mi) => (
                      <li key={mi} className="flex flex-wrap items-center gap-x-2">
                        <span className="text-rose-600 line-through dark:text-rose-400">{m.wrong}</span>
                        <span className="font-medium text-emerald-600 dark:text-emerald-400">{m.right}</span>
                        <span className="text-xs text-muted-foreground">— {tr(m.note)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-3">
                <AskAiButton prompt={`${t.german.explainGrammar}: ${tr(g.title)}`} label={t.german.askAi} />
              </div>
            </Card>
          ))}
        </div>
      );

    case "redemittel":
      return (
        <div className="space-y-2">
          {content.redemittel.map((e, i) => (
            <Card key={i} className="flex items-baseline justify-between gap-3 p-4">
              <span className="font-medium">{e.de}</span>
              <span className="text-sm text-muted-foreground">{tr(e.tr)}</span>
            </Card>
          ))}
        </div>
      );

    case "dialog":
      return (
        <Card className="space-y-4 p-5">
          {content.dialog.map((line, i) => (
            <div key={i}>
              <p className="text-xs font-semibold text-accent-foreground">{line.speaker}</p>
              <p className="text-sm font-medium">{line.de}</p>
              <p className="text-xs text-muted-foreground">{tr(line.tr)}</p>
            </div>
          ))}
        </Card>
      );

    case "hoeren-sprechen": {
      const hs = content.hoerenSprechen!;
      return (
        <div className="space-y-4">
          <Card className="flex items-start gap-3 bg-brand-glow p-4">
            <Headphones className="mt-0.5 size-5 shrink-0 text-accent-foreground" strokeWidth={1.75} />
            <p className="text-sm text-muted-foreground">{t.german.listeningNote}</p>
          </Card>
          <Card className="space-y-3 p-5">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Volume2 className="size-4 text-accent-foreground" strokeWidth={2} />
              {t.german.speakPrompt}
            </div>
            {hs.lines.map((line, i) => (
              <div key={i} className="border-s-2 border-accent/40 ps-3">
                <p className="text-sm font-medium">{line.de}</p>
                <p className="text-xs text-muted-foreground">{tr(line.tr)}</p>
              </div>
            ))}
            {hs.speaking?.map((s, i) => (
              <div key={`sp-${i}`} className="border-s-2 border-accent/40 ps-3">
                <p className="text-sm font-medium">{s.de}</p>
                <p className="text-xs text-muted-foreground">{tr(s)}</p>
              </div>
            ))}
          </Card>
          {hs.questions && hs.questions.length > 0 && (
            <Card className="space-y-2 p-5">
              {hs.questions.map((qa, i) => (
                <div key={i}>
                  <p className="text-sm font-medium">{qa.q.de}</p>
                  <p className="text-xs text-muted-foreground">{tr(qa.q)}</p>
                  <p className="mt-1 text-sm text-emerald-600 dark:text-emerald-400">→ {qa.a.de}</p>
                </div>
              ))}
            </Card>
          )}
        </div>
      );
    }

    case "lesen-schreiben": {
      const rs = content.lesenSchreiben!;
      return (
        <div className="space-y-4">
          <Card className="p-5">
            <p className="mb-2 text-xs font-semibold text-muted-foreground">{t.german.lessonView.readingTitle}</p>
            <p className="text-sm leading-relaxed">{rs.text}</p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{tr(rs.textTr)}</p>
          </Card>
          <Card className="space-y-2 p-5">
            {rs.questions.map((qa, i) => (
              <div key={i}>
                <p className="text-sm font-medium">{qa.q.de}</p>
                <p className="text-xs text-muted-foreground">{tr(qa.q)}</p>
                <p className="mt-1 text-sm text-emerald-600 dark:text-emerald-400">→ {qa.a.de}</p>
              </div>
            ))}
          </Card>
          {rs.writingPrompt && (
            <Card className="flex items-start gap-3 p-4">
              <FileText className="mt-0.5 size-5 shrink-0 text-accent-foreground" strokeWidth={1.75} />
              <div>
                <p className="text-xs font-semibold text-muted-foreground">{t.german.lessonView.writingPrompt}</p>
                <p className="mt-0.5 text-sm">{tr(rs.writingPrompt)}</p>
              </div>
            </Card>
          )}
        </div>
      );
    }

    case "zusammenfassung": {
      const s = content.zusammenfassung;
      return (
        <Card className="space-y-4 p-5 print:shadow-none">
          <p className="text-sm text-foreground/80">{tr(s.overview)}</p>
          <div>
            <p className="mb-1 text-xs font-semibold text-muted-foreground">{t.german.tabs.vocab}</p>
            <div className="flex flex-wrap gap-1.5">
              {s.vocab.map((w) => (
                <span key={w} className="rounded bg-muted px-2 py-0.5 text-xs">{w}</span>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1 text-xs font-semibold text-muted-foreground">{t.german.tabs.grammar}</p>
            <ul className="list-inside list-disc text-sm text-foreground/80">
              {s.grammar.map((g, i) => <li key={i}>{tr(g)}</li>)}
            </ul>
          </div>
          <div>
            <p className="mb-1 text-xs font-semibold text-muted-foreground">{t.german.tabs.expressions}</p>
            <ul className="list-inside list-disc text-sm text-foreground/80">
              {s.expressions.map((e, i) => <li key={i}>{e}</li>)}
            </ul>
          </div>
          <Button variant="outline" size="sm" className="gap-1.5 print:hidden" onClick={() => window.print()}>
            <Printer className="size-4" strokeWidth={2} />
            {t.german.lessonView.print}
          </Button>
        </Card>
      );
    }

    case "uebungen":
      return (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">{t.german.lessonView.exercisesNote}</p>
          {content.uebungen.map((ex) => (
            <Exercise
              key={ex.id}
              ex={ex}
              x={x}
              tr={tr}
              onResolved={(correct, info) => {
                if (!correct) {
                  void recordMistake({
                    lessonId,
                    itemId: ex.id,
                    promptDe: info.promptDe,
                    givenAnswer: info.given,
                    correctAnswer: info.correct,
                  });
                }
              }}
            />
          ))}
        </div>
      );

    case "lektionstest":
      return <LessonTest items={content.lektionstest} x={x} tr={tr} lessonId={lessonId} lessonTitle={lessonTitle} />;

    case "klinischer-fall": {
      const cc = content.klinischerFall!;
      return (
        <Card className="space-y-3 p-5">
          <h3 className="text-base font-semibold">{tr(cc.title)}</h3>
          <p className="text-sm font-medium">{cc.scenario.de}</p>
          <p className="text-xs text-muted-foreground">{tr(cc.scenario)}</p>
          {cc.dialog?.map((line, i) => (
            <div key={i} className="border-s-2 border-accent/40 ps-3">
              <p className="text-xs font-semibold text-accent-foreground">{line.speaker}</p>
              <p className="text-sm">{line.de}</p>
              <p className="text-xs text-muted-foreground">{tr(line.tr)}</p>
            </div>
          ))}
        </Card>
      );
    }
  }
}

/* ----------------------------- Exercises ------------------------------ */

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Detail of a resolved answer, so the caller can log mistakes. */
export type ResolveInfo = { promptDe: string; given: string; correct: string };
type OnResolved = (correct: boolean, info: ResolveInfo) => void;

/** A single interactive exercise (mcq | fill | match).
 *  `examMode` hides per-question feedback until the whole test is scored. */
function Exercise({
  ex,
  x,
  tr,
  examMode,
  onResolved,
}: {
  ex: CExercise;
  x: ExpLang;
  tr: (o: T3) => string;
  examMode?: boolean;
  onResolved?: OnResolved;
}) {
  const { dict: t } = useLanguage();

  if (ex.type === "mcq") return <McqExercise ex={ex} tr={tr} examMode={examMode} onResolved={onResolved} />;
  if (ex.type === "fill") return <FillExercise ex={ex} tr={tr} examMode={examMode} onResolved={onResolved} />;
  if (ex.type === "match") return <MatchExercise ex={ex} x={x} tr={tr} examMode={examMode} onResolved={onResolved} t={t} />;
  return null;
}

function McqExercise({ ex, tr, examMode, onResolved }: { ex: CExercise; tr: (o: T3) => string; examMode?: boolean; onResolved?: OnResolved }) {
  const { dict: t } = useLanguage();
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  const options = ex.options ?? [];
  const promptDe = ex.question ?? tr(ex.prompt);
  const feedback = answered && !examMode;

  return (
    <Card className="p-4">
      <p className="mb-1 text-xs text-muted-foreground">{tr(ex.prompt)}</p>
      {ex.question && <p className="mb-3 text-base font-semibold">{ex.question}</p>}
      <div className="grid gap-2">
        {options.map((opt, i) => {
          const isCorrect = i === ex.correct;
          const isPicked = i === picked;
          return (
            <button
              key={i}
              type="button"
              disabled={answered}
              onClick={() => {
                setPicked(i);
                onResolved?.(i === ex.correct, { promptDe, given: opt, correct: options[ex.correct ?? 0] });
              }}
              className={cn(
                "rounded-lg border px-4 py-2.5 text-start text-sm transition-colors disabled:cursor-default",
                !answered && "border-border hover:bg-muted",
                answered && examMode && isPicked && "border-accent bg-accent/10",
                answered && examMode && !isPicked && "border-border opacity-60",
                feedback && isCorrect && "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
                feedback && isPicked && !isCorrect && "border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-300",
                feedback && !isCorrect && !isPicked && "border-border opacity-60",
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {feedback && (
        <p className={cn("mt-3 flex items-center gap-1.5 text-sm font-medium", picked === ex.correct ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>
          {picked === ex.correct ? <CheckCircle2 className="size-4" strokeWidth={2} /> : <XCircle className="size-4" strokeWidth={2} />}
          {picked === ex.correct ? t.german.correct : `${t.german.incorrect} ${options[ex.correct ?? 0]}`}
        </p>
      )}
    </Card>
  );
}

function FillExercise({ ex, tr, examMode, onResolved }: { ex: CExercise; tr: (o: T3) => string; examMode?: boolean; onResolved?: OnResolved }) {
  const { dict: t } = useLanguage();
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState(false);
  const correct = value.trim().toLowerCase() === (ex.answer ?? "").trim().toLowerCase();
  const promptDe = ex.question ?? tr(ex.prompt);
  const feedback = checked && !examMode;

  return (
    <Card className="p-4">
      <p className="mb-1 text-xs text-muted-foreground">{tr(ex.prompt)}</p>
      {ex.question && <p className="mb-3 text-base font-semibold">{ex.question}</p>}
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={value}
          disabled={checked}
          onChange={(e) => setValue(e.target.value)}
          className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent disabled:opacity-70"
        />
        {!checked && (
          <Button
            size="sm"
            disabled={value.trim().length === 0}
            onClick={() => {
              setChecked(true);
              onResolved?.(correct, { promptDe, given: value.trim(), correct: ex.answer ?? "" });
            }}
          >
            {t.german.lessonView.check}
          </Button>
        )}
      </div>
      {feedback && (
        <p className={cn("mt-3 flex items-center gap-1.5 text-sm font-medium", correct ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>
          {correct ? <CheckCircle2 className="size-4" strokeWidth={2} /> : <XCircle className="size-4" strokeWidth={2} />}
          {correct ? t.german.correct : `${t.german.incorrect} ${ex.answer}`}
        </p>
      )}
    </Card>
  );
}

function MatchExercise({
  ex,
  x,
  tr,
  examMode,
  onResolved,
  t,
}: {
  ex: CExercise;
  x: ExpLang;
  tr: (o: T3) => string;
  examMode?: boolean;
  onResolved?: OnResolved;
  t: ReturnType<typeof useLanguage>["dict"];
}) {
  const pairs = ex.pairs ?? [];
  // Insertion order on the server; shuffled only on the client after mount so
  // Math.random() never runs during prerender (Cache Components).
  const [options, setOptions] = useState<string[]>(() => pairs.map((p) => tr(p.tr)));
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only shuffle, deterministic on the server
    setOptions(shuffle(pairs.map((p) => tr(p.tr))));
  }, [pairs, x]); // eslint-disable-line react-hooks/exhaustive-deps
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const allPicked = pairs.every((_, i) => picks[i]);
  const allCorrect = pairs.every((p, i) => picks[i] === tr(p.tr));
  const feedback = checked && !examMode;

  return (
    <Card className="p-4">
      <p className="mb-3 text-xs text-muted-foreground">{tr(ex.prompt)}</p>
      <div className="space-y-2">
        {pairs.map((p, i) => {
          const ok = picks[i] === tr(p.tr);
          return (
            <div key={i} className="flex flex-wrap items-center gap-2">
              <span className="min-w-[8rem] text-sm font-medium">{p.de}</span>
              <select
                value={picks[i] ?? ""}
                disabled={checked}
                onChange={(e) => setPicks((prev) => ({ ...prev, [i]: e.target.value }))}
                className={cn(
                  "flex-1 rounded-lg border bg-background px-3 py-1.5 text-sm outline-none focus:border-accent disabled:opacity-80",
                  feedback && ok && "border-emerald-500 text-emerald-700 dark:text-emerald-300",
                  feedback && !ok && "border-rose-500 text-rose-700 dark:text-rose-300",
                  !feedback && "border-border",
                )}
              >
                <option value="" disabled>—</option>
                {options.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
          );
        })}
      </div>
      {!checked && (
        <Button
          size="sm"
          className="mt-3"
          disabled={!allPicked}
          onClick={() => {
            setChecked(true);
            onResolved?.(allCorrect, {
              promptDe: tr(ex.prompt),
              given: pairs.map((p, i) => `${p.de}→${picks[i] ?? "—"}`).join(", "),
              correct: pairs.map((p) => `${p.de}→${tr(p.tr)}`).join(", "),
            });
          }}
        >
          {t.german.lessonView.check}
        </Button>
      )}
      {feedback && (
        <p className={cn("mt-3 flex items-center gap-1.5 text-sm font-medium", allCorrect ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>
          {allCorrect ? <CheckCircle2 className="size-4" strokeWidth={2} /> : <XCircle className="size-4" strokeWidth={2} />}
          {allCorrect ? t.german.correct : t.german.incorrectShort}
        </p>
      )}
    </Card>
  );
}

/**
 * Lektionstest — a sequential, scored test that PERSISTS its result and logs
 * wrong answers to the mistake review. Two modes:
 *   • test  — feedback after each question (practice).
 *   • exam  — no feedback until the end, timed (exam simulation).
 */
function LessonTest({
  items,
  x,
  tr,
  lessonId,
  lessonTitle,
}: {
  items: CExercise[];
  x: ExpLang;
  tr: (o: T3) => string;
  lessonId: string;
  lessonTitle: string;
}) {
  const { dict: t } = useLanguage();
  const [mode, setMode] = useState<null | "test" | "exam">(null);
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [startTs, setStartTs] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [done, setDone] = useState(false);

  const examMode = mode === "exam";

  // Live timer while an exam is in progress.
  useEffect(() => {
    if (mode !== "exam" || done) return;
    const started = startTs || Date.now();
    const id = setInterval(() => setElapsed(Math.round((Date.now() - started) / 1000)), 1000);
    return () => clearInterval(id);
  }, [mode, done, startTs]);

  function begin(m: "test" | "exam") {
    setMode(m);
    setIndex(0);
    setAnswered(false);
    setScore(0);
    setDone(false);
    setElapsed(0);
    setStartTs(Date.now());
  }

  function finish(finalScore: number) {
    const durationSec = Math.max(0, Math.round((Date.now() - startTs) / 1000));
    void saveTestResult(lessonId, examMode ? "exam" : "test", finalScore, items.length, {
      durationSec,
      lessonTitle,
    });
    setDone(true);
  }

  // Start screen
  if (mode === null) {
    return (
      <Card className="space-y-3 p-5">
        <p className="text-sm text-muted-foreground">{t.german.lessonView.testIntro}</p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => begin("test")} className="gap-2">
            <GraduationCap className="size-4" strokeWidth={2} />
            {t.german.lessonView.startTest}
          </Button>
          <Button variant="outline" onClick={() => begin("exam")} className="gap-2">
            <Timer className="size-4" strokeWidth={2} />
            {t.german.lessonView.startExam}
          </Button>
        </div>
      </Card>
    );
  }

  // Result screen
  if (done || index >= items.length) {
    const pct = items.length > 0 ? Math.round((score / items.length) * 100) : 0;
    return (
      <Card className="p-6 text-center">
        <GraduationCap className="mx-auto size-10 text-accent-foreground" strokeWidth={1.75} />
        <p className="mt-3 text-lg font-semibold">{t.german.quizDone}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {t.german.score}: {score} / {items.length} ({pct}%)
        </p>
        {examMode && (
          <p className="mt-1 text-xs text-muted-foreground">
            {t.german.lessonView.elapsed}: {formatDuration(elapsed)}
          </p>
        )}
        <p className="mt-2 text-xs text-emerald-600 dark:text-emerald-400">{t.german.lessonView.resultSaved}</p>
        <Button variant="outline" className="mt-4" onClick={() => setMode(null)}>
          {t.german.restart}
        </Button>
      </Card>
    );
  }

  const last = index >= items.length - 1;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          {examMode ? <Timer className="size-3.5" strokeWidth={2} /> : <GraduationCap className="size-3.5" strokeWidth={2} />}
          {examMode ? `${t.german.lessonView.examMode} · ${formatDuration(elapsed)}` : t.german.sections.lektionstest}
        </span>
        <span className="tabular-nums">{t.german.question} {index + 1} / {items.length}</span>
      </div>
      <Progress value={Math.round((index / items.length) * 100)} />
      <Exercise
        key={items[index].id}
        ex={items[index]}
        x={x}
        tr={tr}
        examMode={examMode}
        onResolved={(correct, info) => {
          setAnswered(true);
          if (correct) {
            setScore((s) => s + 1);
          } else {
            void recordMistake({
              lessonId,
              itemId: items[index].id,
              promptDe: info.promptDe,
              givenAnswer: info.given,
              correctAnswer: info.correct,
            });
          }
        }}
      />
      {answered && (
        <div className="flex justify-end">
          <Button
            size="sm"
            onClick={() => {
              if (last) {
                finish(score);
              } else {
                setIndex((i) => i + 1);
                setAnswered(false);
              }
            }}
          >
            {last ? t.german.lessonView.finish : t.german.next}
          </Button>
        </div>
      )}
    </div>
  );
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/* ------------------------------- Notes -------------------------------- */

function NotesPanel({ scope }: { scope: string }) {
  const { dict: t } = useLanguage();
  const notes = useNotes(scope);
  const [draft, setDraft] = useState("");

  return (
    <Card className="space-y-3 p-5">
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <StickyNote className="size-5 text-accent-foreground" strokeWidth={1.75} />
        {t.german.lessonView.notes}
      </h2>
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={draft}
          placeholder={t.german.lessonView.notePlaceholder}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && draft.trim()) {
              void saveNote(scope, draft.trim());
              setDraft("");
            }
          }}
          className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent"
        />
        <Button
          size="sm"
          className="gap-1.5"
          disabled={!draft.trim()}
          onClick={() => {
            void saveNote(scope, draft.trim());
            setDraft("");
          }}
        >
          <Plus className="size-4" strokeWidth={2} />
          {t.german.lessonView.addNote}
        </Button>
      </div>
      <ul className="space-y-2">
        {(notes ?? []).map((n) => (
          <li key={n.id} className="flex items-start justify-between gap-2 rounded-lg bg-muted px-3 py-2 text-sm">
            <span className="whitespace-pre-wrap">{n.text}</span>
            <button
              type="button"
              onClick={() => void deleteNote(n.id)}
              className="shrink-0 text-muted-foreground transition-colors hover:text-rose-600 dark:hover:text-rose-400"
              aria-label={t.german.lessonView.deleteNote}
            >
              <Trash2 className="size-4" strokeWidth={2} />
            </button>
          </li>
        ))}
        {(!notes || notes.length === 0) && (
          <li className="text-xs text-muted-foreground">{t.german.lessonView.noNotes}</li>
        )}
      </ul>
    </Card>
  );
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error ?? new Error("read-failed"));
    reader.readAsDataURL(file);
  });
}

/**
 * "Meine Lernmaterialien" — an independent image gallery per lesson. Images are
 * stored locally (IndexedDB) via the materials repository, bound to this exact
 * lesson id, and survive reloads. Supports adding several images, captioning,
 * viewing full-size, and deleting.
 */
function MaterialsPanel({ lessonId }: { lessonId: string }) {
  const { dict: t } = useLanguage();
  const lv = t.german.lessonView;
  const materials = useLessonMaterials(lessonId);
  const [kind, setKind] = useState<GermanMaterialKind>("handwritten");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [viewer, setViewer] = useState<{ src: string; caption?: string } | null>(null);

  const kindLabel: Record<GermanMaterialKind, string> = {
    handwritten: lv.materialKindHandwritten,
    bookPage: lv.materialKindBookPage,
    diagram: lv.materialKindDiagram,
    web: lv.materialKindWeb,
    other: lv.materialKindOther,
  };

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setError(null);
    setBusy(true);
    try {
      for (const file of Array.from(files)) {
        try {
          const dataUrl = await readAsDataUrl(file);
          await addMaterial({
            lessonId,
            dataUrl,
            mimeType: file.type,
            kind,
            fileName: file.name,
          });
        } catch (e) {
          if (e instanceof MaterialTooLargeError) setError(lv.materialTooLarge);
          else if (e instanceof MaterialTypeError) setError(lv.materialBadType);
          else setError(lv.materialBadType);
        }
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleReplace(id: string, files: FileList | null) {
    const file = files?.[0];
    if (!file) return;
    setError(null);
    setBusy(true);
    try {
      const dataUrl = await readAsDataUrl(file);
      await replaceMaterialImage(id, { dataUrl, mimeType: file.type, fileName: file.name });
    } catch (e) {
      if (e instanceof MaterialTooLargeError) setError(lv.materialTooLarge);
      else setError(lv.materialBadType);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card className="space-y-3 p-5">
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <Images className="size-5 text-accent-foreground" strokeWidth={1.75} />
        {lv.materials}
      </h2>
      <p className="text-xs text-muted-foreground">{lv.materialsHint}</p>

      <div className="flex flex-wrap items-center gap-2">
        <select
          value={kind}
          onChange={(e) => setKind(e.target.value as GermanMaterialKind)}
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent"
        >
          {(Object.keys(kindLabel) as GermanMaterialKind[]).map((k) => (
            <option key={k} value={k}>
              {kindLabel[k]}
            </option>
          ))}
        </select>
        <label className="inline-flex">
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            multiple
            className="hidden"
            disabled={busy}
            onChange={(e) => {
              void handleFiles(e.target.files);
              e.target.value = ""; // allow re-selecting the same file
            }}
          />
          <span
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90",
              busy && "pointer-events-none opacity-60",
            )}
          >
            <ImagePlus className="size-4" strokeWidth={2} />
            {lv.addImage}
          </span>
        </label>
      </div>

      {error && (
        <p className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400">
          <AlertTriangle className="size-3.5" strokeWidth={2} />
          {error}
        </p>
      )}

      {materials && materials.length > 0 ? (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {materials.map((m) => (
            <li key={m.id} className="group relative overflow-hidden rounded-lg border border-border bg-muted">
              <button
                type="button"
                onClick={() => setViewer({ src: m.dataUrl, caption: m.caption })}
                className="block w-full"
                aria-label={m.caption ?? kindLabel[m.kind]}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.dataUrl} alt={m.caption ?? kindLabel[m.kind]} className="aspect-square w-full object-cover" />
              </button>
              <span className="absolute left-1 top-1 rounded bg-background/80 px-1.5 py-0.5 text-[10px] font-medium text-foreground backdrop-blur">
                {kindLabel[m.kind]}
              </span>
              {/* Per-image actions. Always visible on touch devices; reveal on
                  hover from `sm` up so the desktop gallery stays clean. */}
              <div className="absolute right-1 top-1 flex flex-col gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                <label
                  aria-label={lv.replaceImage}
                  title={lv.replaceImage}
                  className={cn(
                    "inline-flex cursor-pointer rounded bg-background/80 p-1 text-muted-foreground backdrop-blur transition-colors hover:text-accent-foreground",
                    busy && "pointer-events-none opacity-60",
                  )}
                >
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    className="hidden"
                    disabled={busy}
                    onChange={(e) => {
                      void handleReplace(m.id, e.target.files);
                      e.target.value = "";
                    }}
                  />
                  <RefreshCw className="size-3.5" strokeWidth={2} />
                </label>
                <button
                  type="button"
                  onClick={() => void deleteMaterial(m.id)}
                  aria-label={lv.deleteImage}
                  title={lv.deleteImage}
                  className="inline-flex rounded bg-background/80 p-1 text-muted-foreground backdrop-blur transition-colors hover:text-rose-600 dark:hover:text-rose-400"
                >
                  <Trash2 className="size-3.5" strokeWidth={2} />
                </button>
              </div>
              {m.caption && (
                <span className="block truncate px-2 py-1 text-[11px] text-muted-foreground">{m.caption}</span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs text-muted-foreground">{lv.noMaterials}</p>
      )}

      <p className="text-[11px] text-muted-foreground">{lv.materialLocalOnly}</p>

      {viewer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setViewer(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setViewer(null)}
            aria-label={lv.deleteImage}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
          >
            <X className="size-5" strokeWidth={2} />
          </button>
          <figure className="max-h-full max-w-full" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={viewer.src} alt={viewer.caption ?? ""} className="max-h-[80vh] max-w-full rounded-lg object-contain" />
            {viewer.caption && <figcaption className="mt-2 text-center text-sm text-white/80">{viewer.caption}</figcaption>}
          </figure>
        </div>
      )}
    </Card>
  );
}
