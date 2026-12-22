/**
 * Dental clinical cases (Phase 3) — READ-ONLY.
 *
 * Normalizes the EXISTING authored `CLINICAL_CASES` (simulated teaching cases,
 * not real patients) into a locale-resolved shape for the Clinical Case
 * Simulator. The diagnostic question's card id matches the dental source
 * (`dental:clinical:<qid>`) so answers feed the same engine records.
 */
import { CLINICAL_CASES } from "@/lib/dental/academy";
import type { ExpLocale, RecallChoice } from "../types";

export interface CaseBlock {
  heading: string;
  body?: string;
}

export interface ClinicalCaseView {
  id: string;
  group: string;
  difficulty: "easy" | "medium" | "hard";
  title: string;
  presentation: CaseBlock[];
  questionCardId: string;
  stem: string;
  choices: RecallChoice[];
  plan: CaseBlock[];
  references: string[];
}

export function clinicalCases(locale: ExpLocale): ClinicalCaseView[] {
  return CLINICAL_CASES.map((c) => ({
    id: c.id,
    group: c.group,
    difficulty: c.difficulty,
    title: c.title[locale],
    presentation: c.presentation.map((b) => ({
      heading: b.heading[locale],
      body: b.body?.[locale],
    })),
    questionCardId: `dental:clinical:${c.question.id}`,
    stem: c.question.stem[locale],
    choices: c.question.options.map((o) => ({
      text: o.text[locale],
      correct: o.correct,
      explain: o.explain[locale],
    })),
    plan: c.plan.map((b) => ({
      heading: b.heading[locale],
      body: b.body?.[locale],
    })),
    references: c.references ?? [],
  }));
}
