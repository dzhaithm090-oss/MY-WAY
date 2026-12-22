/**
 * German grammar source (Phase 3) — READ-ONLY.
 *
 * Turns the EXISTING grammar content (`allGrammar()`) into translate-the-example
 * recall cards, so grammar flows through the same Active Recall / SRS / Daily /
 * Knowledge Map machinery as vocabulary. It only reads existing content.
 */
import { allGrammar } from "@/lib/german/content";
import type { RecallCard, ExpLocale } from "../types";
import { instruction } from "./instructions";

export function germanGrammarCards(locale: ExpLocale): RecallCard[] {
  const out: RecallCard[] = [];
  for (const gp of allGrammar()) {
    gp.examples.forEach((ex, i) => {
      if (!ex.de || !ex[locale]) return;
      out.push({
        id: `german:grammar:${gp.id}:${i}`,
        domain: "german",
        kind: "grammar",
        group: gp.level,
        instruction: instruction("wholeSentence", locale),
        prompt: ex.de,
        answer: ex[locale],
        explanation: `${gp.title[locale]} — ${gp.explanation[locale]}`,
      });
    });
  }
  return out;
}
