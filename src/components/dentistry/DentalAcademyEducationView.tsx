"use client";

import { useState } from "react";
import {
  ArrowLeft,
  Lightbulb,
  GraduationCap,
  Microscope,
  Gem,
  ClipboardList,
  ClipboardCheck,
  Pill,
  Wrench,
  Layers,
  ScanLine,
  Library as LibraryIcon,
  Award,
  Stethoscope,
  FileText,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useExplainLocale } from "@/components/providers/ExplanationLanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { ExplanationLanguageBar } from "./ExplanationLanguageBar";
import { useNow } from "@/lib/datetime";
import { toDateKey } from "@/lib/dates";
import { factOfTheDay, triText, FACT_UI, CATEGORY_LABELS, DENTAL_FACTS } from "@/lib/dental/facts";
import { ACADEMY_MODULES, type AcademyKey } from "@/lib/dental/academy";
import type { Tri } from "@/lib/dental/academy/types";
import { DentalFacts } from "./DentalFacts";
import { AcademyModule } from "./AcademyModule";
import { ClinicalCases, ExamPrep } from "./ClinicalCasesExam";
import { DentalDocuments } from "./DentalDocuments";

type View =
  | { type: "home" }
  | { type: "facts" }
  | { type: "module"; key: AcademyKey }
  | { type: "cases" }
  | { type: "exam" }
  | { type: "documents" };

type IconType = typeof GraduationCap;

const ACADEMY_TITLE: Tri = { fr: "Académie dentaire", ar: "الأكاديمية السنّية", en: "Dental Academy" };
const ACADEMY_SUBTITLE: Tri = {
  fr: "Cours, cursus approfondis, cas cliniques, protocoles, pharmacologie et documents — à visée pédagogique.",
  ar: "دروس، مناهج متعمّقة، حالات سريرية، بروتوكولات، دوائيات، ووثائق — لغرض تعليمي.",
  en: "Lessons, in-depth curricula, clinical cases, protocols, pharmacology and documents — for learning.",
};
const T_CASES: Tri = { fr: "Cas cliniques", ar: "حالات سريرية", en: "Clinical cases" };
const T_EXAM: Tri = { fr: "Préparation aux examens", ar: "تحضير الامتحانات", en: "Exam preparation" };
const T_DOCS: Tri = { fr: "Prescriptions & documents", ar: "الوصفات والوثائق", en: "Prescriptions & documents" };

const NAV: { view: View; name: Tri; Icon: IconType }[] = [
  { view: { type: "facts" }, name: FACT_UI.title, Icon: Lightbulb },
  { view: { type: "module", key: "specialties" }, name: ACADEMY_MODULES.specialties.name, Icon: GraduationCap },
  { view: { type: "module", key: "endodontics" }, name: ACADEMY_MODULES.endodontics.name, Icon: Microscope },
  { view: { type: "module", key: "fixed-prostho" }, name: ACADEMY_MODULES["fixed-prostho"].name, Icon: Gem },
  { view: { type: "module", key: "protocols" }, name: ACADEMY_MODULES.protocols.name, Icon: ClipboardList },
  { view: { type: "module", key: "pharmacology" }, name: ACADEMY_MODULES.pharmacology.name, Icon: Pill },
  { view: { type: "module", key: "instruments" }, name: ACADEMY_MODULES.instruments.name, Icon: Wrench },
  { view: { type: "module", key: "materials" }, name: ACADEMY_MODULES.materials.name, Icon: Layers },
  { view: { type: "module", key: "radiology" }, name: ACADEMY_MODULES.radiology.name, Icon: ScanLine },
  { view: { type: "module", key: "library" }, name: ACADEMY_MODULES.library.name, Icon: LibraryIcon },
  { view: { type: "module", key: "formations" }, name: ACADEMY_MODULES.formations.name, Icon: Award },
  { view: { type: "cases" }, name: T_CASES, Icon: Stethoscope },
  { view: { type: "exam" }, name: T_EXAM, Icon: ClipboardCheck },
  { view: { type: "documents" }, name: T_DOCS, Icon: FileText },
];

function titleOf(view: View): Tri {
  switch (view.type) {
    case "facts": return FACT_UI.title;
    case "module": return ACADEMY_MODULES[view.key].name;
    case "cases": return T_CASES;
    case "exam": return T_EXAM;
    case "documents": return T_DOCS;
    default: return ACADEMY_TITLE;
  }
}

export function DentalAcademyEducationView() {
  const { explainLocale: locale, explainDir } = useExplainLocale();
  const [view, setView] = useState<View>({ type: "home" });
  useAssistantContext({ module: "dentistry", data: { view: view.type } });

  const tr = (x: Tri) => triText(x, locale);

  return (
    <Container className="max-w-5xl space-y-6 py-6">
      <div className="flex items-center gap-2">
        {view.type !== "home" && (
          <button
            type="button"
            onClick={() => setView({ type: "home" })}
            aria-label={tr({ fr: "Retour", ar: "رجوع", en: "Back" })}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={2} />
          </button>
        )}
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{tr(titleOf(view))}</h1>
          {view.type === "home" && <p className="mt-1 text-sm text-muted-foreground">{tr(ACADEMY_SUBTITLE)}</p>}
        </div>
      </div>

      {/* Content region: explanations follow the chosen explanation language
          (direction included), independent of the app interface language. */}
      <div dir={explainDir} className="space-y-4">
        <ExplanationLanguageBar />
        {view.type === "home" && <Home locale={locale} onOpen={setView} />}
        {view.type === "facts" && <DentalFacts />}
        {view.type === "module" && <AcademyModule mod={ACADEMY_MODULES[view.key]} />}
        {view.type === "cases" && <ClinicalCases />}
        {view.type === "exam" && <ExamPrep />}
        {view.type === "documents" && <DentalDocuments />}
      </div>
    </Container>
  );
}

function Home({ locale, onOpen }: { locale: string; onOpen: (v: View) => void }) {
  const now = useNow();
  const fact = factOfTheDay(toDateKey(now ?? new Date()));
  const tr = (x: Tri) => triText(x, locale);

  return (
    <div className="space-y-6">
      {/* Fact of the day */}
      <button
        type="button"
        onClick={() => onOpen({ type: "facts" })}
        className="block w-full rounded-xl border border-sky-500/30 bg-sky-500/5 p-4 text-start transition-colors hover:bg-sky-500/10"
      >
        <span className="flex items-center gap-2 text-sky-600 dark:text-sky-400">
          <Lightbulb className="size-4" strokeWidth={2} />
          <span className="text-xs font-semibold">{tr(FACT_UI.factOfDay)}</span>
          <span className="ms-auto text-[11px] text-sky-700/80 dark:text-sky-300/80">{tr(CATEGORY_LABELS[fact.category])}</span>
        </span>
        <p className="mt-1.5 text-sm font-medium leading-snug">{tr(fact.title)}</p>
        <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{tr(fact.body)}</p>
      </button>

      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-muted-foreground">{tr({ fr: "Modules", ar: "الوحدات", en: "Modules" })}</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {NAV.map((a, i) => {
            const Icon = a.Icon;
            const count = a.view.type === "facts" ? DENTAL_FACTS.length : a.view.type === "module" ? ACADEMY_MODULES[a.view.key].entries.length : undefined;
            return (
              <button
                key={i}
                type="button"
                onClick={() => onOpen(a.view)}
                className="group flex flex-col items-start gap-2 rounded-xl border border-border bg-card p-4 text-start transition-colors hover:border-sky-400 hover:bg-sky-400/5"
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <span className="text-sm font-medium leading-tight">{tr(a.name)}</span>
                {count !== undefined && <span className="text-xs text-muted-foreground">{count}</span>}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
