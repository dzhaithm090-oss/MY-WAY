"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, XCircle, Stethoscope, ClipboardList } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useExplainLocale } from "@/components/providers/ExplanationLanguageProvider";
import { useLocalSet } from "@/hooks/useLocalSet";
import { triText } from "@/lib/dental/facts";
import { CLINICAL_CASES, EXAM_MCQS } from "@/lib/dental/academy";
import type { Mcq, ClinicalCase, Tri, Block } from "@/lib/dental/academy/types";

type TrFn = (t: Tri) => string;

const UI = {
  submit: { fr: "Valider", ar: "تحقّق", en: "Submit" },
  revealPlan: { fr: "Voir le plan de traitement", ar: "عرض خطّة العلاج", en: "Reveal treatment plan" },
  correct: { fr: "Bonne réponse", ar: "إجابة صحيحة", en: "Correct" },
  wrong: { fr: "Réponse incorrecte", ar: "إجابة خاطئة", en: "Incorrect" },
  references: { fr: "Références", ar: "المراجع", en: "References" },
  difficulty: { fr: "Difficulté", ar: "الصعوبة", en: "Difficulty" },
  score: { fr: "Score", ar: "النتيجة", en: "Score" },
  done: { fr: "Cas terminés", ar: "حالات منجزة", en: "Cases completed" },
  all: { fr: "Tout", ar: "الكل", en: "All" },
  restart: { fr: "Recommencer", ar: "إعادة", en: "Restart" },
};

const DIFF: Record<string, Tri> = {
  easy: { fr: "Facile", ar: "سهل", en: "Easy" },
  medium: { fr: "Moyen", ar: "متوسّط", en: "Medium" },
  hard: { fr: "Difficile", ar: "صعب", en: "Hard" },
};

function Blocks({ blocks, tr }: { blocks: Block[]; tr: TrFn }) {
  return (
    <>
      {blocks.map((b, i) => (
        <Card key={i} className="p-3">
          <h4 className="text-sm font-semibold text-sky-700 dark:text-sky-300">{tr(b.heading)}</h4>
          {b.body && <p className="mt-1 text-sm leading-relaxed text-foreground/90">{tr(b.body)}</p>}
          {b.bullets && (
            <ul className={cn("mt-1.5 space-y-1 ps-5 text-sm", b.ordered ? "list-decimal" : "list-disc")}>
              {b.bullets.map((x, j) => (
                <li key={j}>{tr(x)}</li>
              ))}
            </ul>
          )}
        </Card>
      ))}
    </>
  );
}

/** One interactive MCQ: pick an option, submit, see correction + explanations. */
function McqCard({ mcq, tr, onAnswered }: { mcq: Mcq; tr: TrFn; onAnswered?: (correct: boolean) => void }) {
  const [sel, setSel] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const submit = () => {
    if (sel === null || submitted) return;
    setSubmitted(true);
    onAnswered?.(mcq.options[sel].correct);
  };

  return (
    <Card className="p-4">
      <p className="text-sm font-medium">{tr(mcq.stem)}</p>
      <ul className="mt-3 space-y-2">
        {mcq.options.map((o, i) => {
          const chosen = sel === i;
          const show = submitted;
          return (
            <li key={i}>
              <button
                type="button"
                disabled={submitted}
                onClick={() => setSel(i)}
                className={cn(
                  "flex w-full items-start gap-2 rounded-lg border p-2.5 text-start text-sm transition-colors",
                  !show && chosen && "border-sky-500 bg-sky-500/5",
                  !show && !chosen && "border-border hover:bg-muted",
                  show && o.correct && "border-emerald-500 bg-emerald-500/10",
                  show && chosen && !o.correct && "border-rose-500 bg-rose-500/10",
                  show && !chosen && !o.correct && "border-border opacity-70",
                )}
              >
                {show ? (
                  o.correct ? (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                  ) : chosen ? (
                    <XCircle className="mt-0.5 size-4 shrink-0 text-rose-600" />
                  ) : (
                    <span className="mt-0.5 size-4 shrink-0" />
                  )
                ) : (
                  <span className={cn("mt-0.5 size-4 shrink-0 rounded-full border", chosen ? "border-sky-500 bg-sky-500" : "border-muted-foreground/40")} />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block">{tr(o.text)}</span>
                  {show && <span className="mt-1 block text-xs text-muted-foreground">{tr(o.explain)}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {!submitted ? (
        <Button size="sm" className="mt-3" disabled={sel === null} onClick={submit}>
          {tr(UI.submit)}
        </Button>
      ) : (
        <p className={cn("mt-3 text-sm font-medium", mcq.options[sel!].correct ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>
          {mcq.options[sel!].correct ? tr(UI.correct) : tr(UI.wrong)}
          {mcq.reference ? ` · ${mcq.reference}` : ""}
        </p>
      )}
    </Card>
  );
}

/* ----------------------------- clinical cases ----------------------------- */

export function ClinicalCases() {
  const { explainLocale: locale } = useExplainLocale();
  const tr: TrFn = (t) => triText(t, locale);
  const done = useLocalSet("mavie.dental.cases.done");
  const [open, setOpen] = useState<ClinicalCase | null>(null);
  const [answered, setAnswered] = useState(false);
  const [showPlan, setShowPlan] = useState(false);

  if (open) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => { setOpen(null); setAnswered(false); setShowPlan(false); }} className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted">
            <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={2} />
          </button>
          <h2 className="flex items-center gap-2 text-lg font-semibold"><Stethoscope className="size-5 text-sky-500" strokeWidth={1.75} />{tr(open.title)}</h2>
        </div>
        <Blocks blocks={open.presentation} tr={tr} />
        <McqCard
          mcq={open.question}
          tr={tr}
          onAnswered={() => { setAnswered(true); if (!done.has(open.id)) done.toggle(open.id); }}
        />
        {answered && !showPlan && (
          <Button size="sm" variant="outline" onClick={() => setShowPlan(true)}>{tr(UI.revealPlan)}</Button>
        )}
        {showPlan && <Blocks blocks={open.plan} tr={tr} />}
        {showPlan && open.references && (
          <Card className="p-3">
            <h4 className="text-sm font-semibold text-muted-foreground">{tr(UI.references)}</h4>
            <ul className="mt-1 list-disc space-y-1 ps-5 text-xs text-muted-foreground">
              {open.references.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
          </Card>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        {tr(UI.done)}: {CLINICAL_CASES.filter((c) => done.set.has(c.id)).length}/{CLINICAL_CASES.length}
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {CLINICAL_CASES.map((c) => (
          <li key={c.id}>
            <button type="button" onClick={() => { setOpen(c); setAnswered(false); setShowPlan(false); }} className="flex w-full items-start gap-2 rounded-lg border border-border bg-card p-3 text-start hover:border-sky-400">
              <Stethoscope className="mt-0.5 size-4 shrink-0 text-sky-500" strokeWidth={1.75} />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium leading-snug">{tr(c.title)}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{tr(DIFF[c.difficulty])}</span>
              </span>
              {done.set.has(c.id) && <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* -------------------------------- exam prep -------------------------------- */

export function ExamPrep() {
  const { explainLocale: locale } = useExplainLocale();
  const tr: TrFn = (t) => triText(t, locale);
  const [group, setGroup] = useState<string>("all");
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [round, setRound] = useState(0); // bump to reset McqCard state

  const groups = useMemo(() => Array.from(new Set(EXAM_MCQS.map((m) => m.group))), []);
  const list = useMemo(() => EXAM_MCQS.filter((m) => group === "all" || m.group === group), [group]);
  const answeredCount = Object.keys(results).length;
  const correct = Object.values(results).filter(Boolean).length;

  const restart = () => { setResults({}); setRound((r) => r + 1); };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-1.5">
          <Chip active={group === "all"} onClick={() => { setGroup("all"); restart(); }} label={tr(UI.all)} />
          {groups.map((g) => (
            <Chip key={g} active={group === g} onClick={() => { setGroup(g); restart(); }} label={g} />
          ))}
        </div>
        <span className="ms-auto inline-flex items-center gap-1.5 rounded-lg bg-sky-500/10 px-3 py-1.5 text-sm font-medium text-sky-700 dark:text-sky-300">
          <ClipboardList className="size-4" /> {tr(UI.score)}: {correct}/{answeredCount || 0}
        </span>
        <Button size="sm" variant="ghost" onClick={restart}>{tr(UI.restart)}</Button>
      </div>
      <div className="space-y-3" key={round}>
        {list.map((m) => (
          <McqCard key={m.id} mcq={m} tr={tr} onAnswered={(ok) => setResults((r) => ({ ...r, [m.id]: ok }))} />
        ))}
      </div>
    </div>
  );
}

function Chip({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("rounded-full border px-2.5 py-1 text-xs font-medium capitalize transition-colors", active ? "border-sky-500 bg-sky-500 text-white" : "border-border text-muted-foreground hover:bg-muted")}
    >
      {label}
    </button>
  );
}
