/**
 * Dental domain source (Phase 1) — READ-ONLY.
 *
 * Derives recall cards from the EXISTING dental academy MCQ bank and the
 * diagnostic question embedded in each clinical case. It only reads; it never
 * writes to or mutates any dental store, favourite, card or content.
 */
import { EXAM_MCQS, CLINICAL_CASES } from "@/lib/dental/academy";
import type { Mcq } from "@/lib/dental/academy/types";
import type { DomainSource, RecallCard, ExpLocale } from "../types";

function cardFromMcq(q: Mcq, locale: ExpLocale, kind: "mcq" | "clinical"): RecallCard {
  const choices = q.options.map((o) => ({
    text: o.text[locale],
    correct: o.correct,
    explain: o.explain[locale],
  }));
  const answer = choices.find((c) => c.correct)?.text ?? "";
  return {
    id: `dental:${kind}:${q.id}`,
    domain: "dental",
    kind,
    group: q.group,
    prompt: q.stem[locale],
    answer,
    choices,
    explanation: choices.find((c) => c.correct)?.explain,
    reference: q.reference,
  };
}

export function dentalCards(locale: ExpLocale): RecallCard[] {
  const mcqs = EXAM_MCQS.map((q) => cardFromMcq(q, locale, "mcq"));
  const cases = CLINICAL_CASES.map((c) => cardFromMcq(c.question, locale, "clinical"));
  return [...mcqs, ...cases];
}

export const dentalSource: DomainSource = {
  domain: "dental",
  cards: dentalCards,
};
