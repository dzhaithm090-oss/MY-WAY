/**
 * Per-exercise instructions (consignes) in the explanation language.
 *
 * Each German exercise states exactly what the learner must do, so there is no
 * ambiguity between explaining a single word and explaining a whole sentence.
 * The card's expected `answer` is set to match its instruction.
 */
import type { ExpLocale } from "../types";

type Tri = { ar: string; fr: string; en: string };

export const INSTRUCTION: Record<"word" | "listenWord" | "underlinedWord" | "wholeSentence", Tri> = {
  word: {
    fr: "Explique ce mot",
    ar: "اشرح هذه الكلمة",
    en: "Explain this word",
  },
  listenWord: {
    fr: "Écoute, puis explique ce mot",
    ar: "استمع ثمّ اشرح هذه الكلمة",
    en: "Listen, then explain this word",
  },
  underlinedWord: {
    fr: "Explique le mot souligné",
    ar: "اشرح الكلمة التي تحتها خط",
    en: "Explain the underlined word",
  },
  wholeSentence: {
    fr: "Explique et traduis toute la phrase",
    ar: "اشرح وترجم الجملة كاملة",
    en: "Explain and translate the whole sentence",
  },
};

export function instruction(key: keyof typeof INSTRUCTION, locale: ExpLocale): string {
  return INSTRUCTION[key][locale];
}
