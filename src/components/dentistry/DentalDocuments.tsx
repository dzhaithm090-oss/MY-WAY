"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, FileText, BookOpen, ClipboardList, PenLine, Save, Eye, EyeOff, ShieldCheck, ListChecks } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useExplainLocale } from "@/components/providers/ExplanationLanguageProvider";
import { triText } from "@/lib/dental/facts";
import { DOC_LESSONS, DOC_GROUPS } from "@/lib/dental/academy";
import type { DocLesson } from "@/lib/dental/academy/documents";
import type { Tri } from "@/lib/dental/academy/types";

/**
 * Prescription & Medical Documents — EDUCATIONAL ONLY.
 * Teaches how to write documents by hand (LEARN / MODEL / PRACTICE).
 * No PDF export, no printing, no generation of real documents.
 */

const UI = {
  note: {
    fr: "Module pédagogique : apprenez à rédiger ces documents à la main. Aucune impression, aucun PDF, aucun document réel n'est généré. Les exemples utilisent des données fictives.",
    ar: "وحدة تعليمية: تعلّم كتابة هذه الوثائق بخطّ يدك. لا طباعة ولا PDF ولا توليد لأيّ وثيقة حقيقية. الأمثلة تستعمل بيانات افتراضية.",
    en: "Educational module: learn to write these documents by hand. No printing, no PDF, no real document is generated. Examples use fictional data.",
  },
  all: { fr: "Tout", ar: "الكلّ", en: "All" },
  learn: { fr: "Apprendre", ar: "تعلّم", en: "Learn" },
  model: { fr: "Modèle", ar: "نموذج", en: "Model" },
  practice: { fr: "S'exercer", ar: "تدرّب", en: "Practice" },
  purpose: { fr: "Objectif", ar: "الهدف", en: "Purpose" },
  whenUsed: { fr: "Quand l'utiliser", ar: "متى يُستعمل", en: "When to use it" },
  whoWrites: { fr: "Qui le rédige", ar: "من يكتبه", en: "Who writes it" },
  components: { fr: "Éléments requis", ar: "العناصر المطلوبة", en: "Required components" },
  order: { fr: "Ordre de rédaction", ar: "ترتيب الكتابة", en: "Writing order" },
  mistakes: { fr: "Erreurs fréquentes", ar: "أخطاء شائعة", en: "Common mistakes" },
  terminology: { fr: "Terminologie", ar: "المصطلحات", en: "Terminology" },
  safety: { fr: "Vérifications de sécurité (médicaments)", ar: "فحوص السلامة (الأدوية)", en: "Safety checks (medication)" },
  modelNote: { fr: "Exemple pédagogique à données fictives — jamais une prescription prête à l'emploi.", ar: "مثال تعليمي ببيانات افتراضية — ليس وصفة جاهزة للاستعمال.", en: "Educational example with fictional data — never a ready-to-use prescription." },
  scenario: { fr: "Scénario clinique (fictif)", ar: "سيناريو سريري (افتراضي)", en: "Clinical scenario (fictional)" },
  check: { fr: "Vérifier les manques", ar: "تحقّق من النواقص", en: "Check for gaps" },
  missing: { fr: "À compléter :", ar: "ينبغي إكمال:", en: "Still to complete:" },
  complete: { fr: "Tous les champs sont remplis. Comparez avec le modèle.", ar: "كلّ الحقول مملوءة. قارن مع النموذج.", en: "All fields filled. Compare with the model." },
  showModel: { fr: "Comparer au modèle", ar: "قارن بالنموذج", en: "Compare with model" },
  hideModel: { fr: "Masquer le modèle", ar: "إخفاء النموذج", en: "Hide model" },
  saveMine: { fr: "Enregistrer mon exercice", ar: "احفظ تدريبي", en: "Save my practice" },
  saved: { fr: "Exercice enregistré", ar: "حُفظ التدريب", en: "Practice saved" },
};

export function DentalDocuments() {
  const { explainLocale: locale } = useExplainLocale();
  const tr = (t: Tri) => triText(t, locale);
  const [open, setOpen] = useState<DocLesson | null>(null);
  const [group, setGroup] = useState<string>("all");

  if (open) return <LessonView lesson={open} tr={tr} locale={locale} onBack={() => setOpen(null)} />;

  const list = group === "all" ? DOC_LESSONS : DOC_LESSONS.filter((d) => d.group === group);

  return (
    <div className="space-y-3">
      <p className="rounded-lg border border-sky-500/30 bg-sky-500/5 p-3 text-sm text-foreground/90">{tr(UI.note)}</p>

      <div className="flex flex-wrap gap-1.5">
        <Chip active={group === "all"} onClick={() => setGroup("all")}>{tr(UI.all)}</Chip>
        {DOC_GROUPS.map((g) => (
          <Chip key={g.key} active={group === g.key} onClick={() => setGroup(g.key)}>{tr(g.label)}</Chip>
        ))}
      </div>

      <ul className="grid gap-2 sm:grid-cols-2">
        {list.map((d) => (
          <li key={d.id}>
            <button type="button" onClick={() => setOpen(d)} className="flex w-full items-start gap-2 rounded-lg border border-border bg-card p-3 text-start hover:border-sky-400">
              <FileText className="mt-0.5 size-4 shrink-0 text-sky-500" strokeWidth={1.75} />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium leading-snug">{tr(d.title)}</span>
                <span className="mt-0.5 line-clamp-2 block text-xs text-muted-foreground">{tr(d.learn.purpose)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

type Tab = "learn" | "model" | "practice";

function LessonView({ lesson, tr, locale, onBack }: { lesson: DocLesson; tr: (t: Tri) => string; locale: string; onBack: () => void }) {
  const [tab, setTab] = useState<Tab>("learn");
  const modelText = locale === "ar" ? lesson.model.ar : lesson.model.fr;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button type="button" onClick={onBack} className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted">
          <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={2} />
        </button>
        <h2 className="flex items-center gap-2 text-lg font-semibold"><FileText className="size-5 text-sky-500" strokeWidth={1.75} />{tr(lesson.title)}</h2>
      </div>

      <div className="flex gap-1.5">
        <TabBtn active={tab === "learn"} onClick={() => setTab("learn")} icon={<BookOpen className="size-4" />}>{tr(UI.learn)}</TabBtn>
        <TabBtn active={tab === "model"} onClick={() => setTab("model")} icon={<ClipboardList className="size-4" />}>{tr(UI.model)}</TabBtn>
        <TabBtn active={tab === "practice"} onClick={() => setTab("practice")} icon={<PenLine className="size-4" />}>{tr(UI.practice)}</TabBtn>
      </div>

      {tab === "learn" && <LearnTab lesson={lesson} tr={tr} />}
      {tab === "model" && (
        <Card className="p-4">
          <p className="mb-2 text-xs font-medium text-amber-600 dark:text-amber-400">{tr(UI.modelNote)}</p>
          <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-border bg-background p-3 text-sm leading-relaxed text-foreground">{modelText}</pre>
        </Card>
      )}
      {tab === "practice" && <PracticeTab lesson={lesson} tr={tr} modelText={modelText} />}
    </div>
  );
}

function LearnTab({ lesson, tr }: { lesson: DocLesson; tr: (t: Tri) => string }) {
  const L = lesson.learn;
  return (
    <div className="space-y-3">
      <Card className="p-4 space-y-2 text-sm">
        <Field label={tr(UI.purpose)} value={tr(L.purpose)} />
        <Field label={tr(UI.whenUsed)} value={tr(L.whenUsed)} />
        <Field label={tr(UI.whoWrites)} value={tr(L.whoWrites)} />
      </Card>
      <BulletCard title={tr(UI.components)} items={L.components.map(tr)} />
      <BulletCard title={tr(UI.order)} items={L.order.map(tr)} ordered />
      <BulletCard title={tr(UI.mistakes)} items={L.mistakes.map(tr)} />
      <BulletCard title={tr(UI.terminology)} items={L.terminology.map(tr)} />
      {lesson.safety && (
        <Card className="p-4 border-emerald-500/30">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300"><ShieldCheck className="size-4" />{tr(UI.safety)}</h3>
          <ul className="mt-2 list-disc space-y-1 ps-5 text-sm text-muted-foreground">
            {lesson.safety.map((x, i) => <li key={i}>{tr(x)}</li>)}
          </ul>
        </Card>
      )}
      {lesson.references && lesson.references.length > 0 && (
        <p className="text-xs text-muted-foreground">{lesson.references.join(" · ")}</p>
      )}
    </div>
  );
}

function PracticeTab({ lesson, tr, modelText }: { lesson: DocLesson; tr: (t: Tri) => string; modelText: string }) {
  const storeKey = `mavie.dental.practice.${lesson.id}`;
  const [values, setValues] = useState<Record<string, string>>({});
  const [showModel, setShowModel] = useState(false);
  const [checked, setChecked] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration
      setValues(JSON.parse(localStorage.getItem(storeKey) ?? "{}"));
    } catch {
      /* ignore */
    }
  }, [storeKey]);

  const missing = useMemo(
    () => lesson.fields.filter((f) => !(values[f.key] ?? "").trim()),
    [lesson.fields, values],
  );

  const save = () => {
    try {
      localStorage.setItem(storeKey, JSON.stringify(values));
      setSavedMsg(true);
      setTimeout(() => setSavedMsg(false), 1500);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="space-y-3">
      <Card className="p-3 border-sky-500/30 bg-sky-500/5">
        <h3 className="text-xs font-semibold text-sky-700 dark:text-sky-300">{tr(UI.scenario)}</h3>
        <p className="mt-1 text-sm text-foreground/90">{tr(lesson.scenario)}</p>
      </Card>

      <Card className="p-4">
        <div className="grid gap-3 sm:grid-cols-2">
          {lesson.fields.map((f) => (
            <label key={f.key} className={cn("flex flex-col gap-1", f.multiline && "sm:col-span-2")}>
              <span className="text-xs font-medium text-foreground">{tr(f.label)}</span>
              <span className="text-[11px] leading-snug text-muted-foreground">{tr(f.hint)}</span>
              {f.multiline ? (
                <textarea
                  value={values[f.key] ?? ""}
                  onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                  className="mt-0.5 h-24 rounded-lg border border-border bg-background p-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              ) : (
                <input
                  value={values[f.key] ?? ""}
                  onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                  className="mt-0.5 h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              )}
            </label>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={() => setChecked(true)} className="gap-1.5"><ListChecks className="size-4" />{tr(UI.check)}</Button>
          <Button size="sm" variant="outline" onClick={() => setShowModel((s) => !s)} className="gap-1.5">
            {showModel ? <EyeOff className="size-4" /> : <Eye className="size-4" />}{showModel ? tr(UI.hideModel) : tr(UI.showModel)}
          </Button>
          <Button size="sm" onClick={save} className="gap-1.5"><Save className="size-4" />{savedMsg ? tr(UI.saved) : tr(UI.saveMine)}</Button>
        </div>

        {checked && (
          <div className="mt-3 rounded-lg border border-border bg-muted/40 p-3 text-sm">
            {missing.length === 0 ? (
              <p className="text-emerald-700 dark:text-emerald-300">{tr(UI.complete)}</p>
            ) : (
              <>
                <p className="font-medium text-amber-600 dark:text-amber-400">{tr(UI.missing)}</p>
                <ul className="mt-1 list-disc space-y-0.5 ps-5 text-muted-foreground">
                  {missing.map((f) => <li key={f.key}>{tr(f.label)}</li>)}
                </ul>
              </>
            )}
          </div>
        )}
      </Card>

      {showModel && (
        <Card className="p-4">
          <p className="mb-2 text-xs font-medium text-amber-600 dark:text-amber-400">{tr(UI.modelNote)}</p>
          <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-border bg-background p-3 text-sm leading-relaxed text-foreground">{modelText}</pre>
        </Card>
      )}
    </div>
  );
}

/* --------------------------------- bits --------------------------------- */

function Field({ label, value }: { label: string; value: string }) {
  return (
    <p><span className="font-semibold text-sky-700 dark:text-sky-300">{label} : </span><span className="text-foreground/90">{value}</span></p>
  );
}

function BulletCard({ title, items, ordered }: { title: string; items: string[]; ordered?: boolean }) {
  const List = ordered ? "ol" : "ul";
  return (
    <Card className="p-4">
      <h3 className="text-sm font-semibold text-sky-700 dark:text-sky-300">{title}</h3>
      <List className={cn("mt-2 space-y-1 ps-5 text-sm text-muted-foreground", ordered ? "list-decimal" : "list-disc")}>
        {items.map((x, i) => <li key={i}>{x}</li>)}
      </List>
    </Card>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
        active ? "border-sky-500 bg-sky-500/10 text-sky-700 dark:text-sky-300" : "border-border text-muted-foreground hover:bg-muted",
      )}
    >
      {children}
    </button>
  );
}

function TabBtn({ active, onClick, icon, children }: { active: boolean; onClick: () => void; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
        active ? "border-sky-500 bg-sky-500/10 text-sky-700 dark:text-sky-300" : "border-border text-muted-foreground hover:bg-muted",
      )}
    >
      {icon}{children}
    </button>
  );
}
