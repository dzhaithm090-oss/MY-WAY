/**
 * German domain source (Phase 1) — READ-ONLY.
 *
 * Derives recall cards from the EXISTING German vocabulary content
 * (`allVocab()`). It only reads; it never writes to or mutates any German
 * store, progress, SRS or content.
 */
import { allVocab, vocabByLevel, GERMAN_LEVELS } from "@/lib/german/content";
import type { DomainSource, RecallCard, ExpLocale } from "../types";
import { germanGrammarCards } from "./germanGrammar";
import { germanMediaCards } from "./germanMedia";
import { instruction } from "./instructions";

/** Map each vocab id to its CEFR level, for meaningful knowledge-map groups. */
function levelById(): Map<string, string> {
  const m = new Map<string, string>();
  for (const level of GERMAN_LEVELS) {
    for (const v of vocabByLevel(level)) m.set(v.id, level);
  }
  return m;
}

export function germanVocabCards(locale: ExpLocale): RecallCard[] {
  const levels = levelById();
  return allVocab().map((v) => {
    const answer = v[locale];
    const article = v.article ? `${v.article} ` : "";
    return {
      id: `german:vocab:${v.id}`,
      domain: "german" as const,
      kind: "vocab" as const,
      group: levels.get(v.id) ?? "vocab",
      instruction: instruction("word", locale),
      prompt: `${article}${v.de}`,
      answer,
      explanation: v.example || undefined,
    };
  });
}

/** All German cards: real vocabulary + grammar + media modalities (read-only). */
export function germanCards(locale: ExpLocale): RecallCard[] {
  return [...germanVocabCards(locale), ...germanGrammarCards(locale), ...germanMediaCards(locale)];
}

export const germanSource: DomainSource = {
  domain: "german",
  cards: germanCards,
};
