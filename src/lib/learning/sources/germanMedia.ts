/**
 * German media source — READ-ONLY, derived from EXISTING vocab content.
 *
 * Adds three real training modalities without shipping any licensed asset:
 *  - Listening (Hörverstehen): the German word is spoken with the browser's
 *    built-in SpeechSynthesis (no audio files); the learner types the meaning.
 *  - Reading (Leseverstehen): a real German example sentence is shown as text;
 *    the learner gives the meaning of the target word in context.
 *  - Image vocabulary: an original Unicode emoji stands in for the word (no
 *    copyrighted imagery); the learner types the German word.
 *
 * All answers are graded against existing, authored translations — nothing is
 * fabricated. SpeechSynthesis support is detected at runtime by the UI; where
 * it is missing, the spoken text is shown instead.
 */
import { allVocab, vocabByLevel, GERMAN_LEVELS } from "@/lib/german/content";
import type { RecallCard, ExpLocale } from "../types";
import { instruction } from "./instructions";

/** Original emoji assets mapped to German lemmas that exist in the content. */
const EMOJI_BY_DE: Record<string, string> = {
  Apfel: "🍎", Arzt: "🩺", Auto: "🚗", Baby: "👶", Bahnhof: "🚉", Bein: "🦵",
  Bett: "🛏️", Brot: "🍞", Buch: "📖", Ei: "🥚", Fahrrad: "🚲", Familie: "👨‍👩‍👧‍👦",
  Fenster: "🪟", Flugzeug: "✈️", Frau: "👩", Geld: "💶", Hand: "✋", Haus: "🏠",
  Hotel: "🏨", Kaffee: "☕", Kind: "🧒", Kopf: "🧑", Mann: "👨", Milch: "🥛",
  Mund: "👄", Pizza: "🍕", Schlüssel: "🔑", Schule: "🏫", Sonne: "☀️", Stadt: "🏙️",
  Stuhl: "🪑", Tee: "🍵", Tisch: "🍽️", Tür: "🚪", Uhr: "🕒", Wasser: "💧",
  Zahn: "🦷", Zug: "🚆",
};

function levelById(): Map<string, string> {
  const m = new Map<string, string>();
  for (const level of GERMAN_LEVELS) for (const v of vocabByLevel(level)) m.set(v.id, level);
  return m;
}

export function germanListeningCards(locale: ExpLocale): RecallCard[] {
  const levels = levelById();
  return allVocab().map((v) => {
    const spoken = `${v.article ? v.article + " " : ""}${v.de}`;
    return {
      id: `german:listening:${v.id}`,
      domain: "german" as const,
      kind: "listening" as const,
      group: levels.get(v.id) ?? "vocab",
      instruction: instruction("listenWord", locale),
      prompt: "", // intentionally empty: the learner must listen, not read.
      answer: v[locale],
      explanation: spoken + (v.example ? ` — ${v.example}` : ""),
      media: { ttsText: spoken, ttsLang: "de-DE" },
    };
  });
}

export function germanReadingCards(locale: ExpLocale): RecallCard[] {
  const levels = levelById();
  return allVocab()
    .filter((v) => Boolean(v.example))
    .map((v) => {
      // Only ask to explain the "underlined" word when the word actually occurs
      // in the sentence; otherwise fall back to "explain this word" (no mismatch).
      const occurs = v.example.toLowerCase().includes(v.de.toLowerCase());
      return {
        id: `german:reading:${v.id}`,
        domain: "german" as const,
        kind: "reading" as const,
        group: levels.get(v.id) ?? "vocab",
        instruction: instruction(occurs ? "underlinedWord" : "word", locale),
        prompt: v.example,
        highlight: occurs ? v.de : undefined,
        answer: v[locale],
        explanation: `${v.article ? v.article + " " : ""}${v.de}`,
      };
    });
}

export function germanImageVocabCards(): RecallCard[] {
  const levels = levelById();
  return allVocab()
    .filter((v) => EMOJI_BY_DE[v.de])
    .map((v) => ({
      id: `german:image:${v.id}`,
      domain: "german" as const,
      kind: "imageVocab" as const,
      group: levels.get(v.id) ?? "vocab",
      prompt: "",
      answer: v.de,
      explanation: `${v.article ? v.article + " " : ""}${v.de} — ${v.en}`,
      media: { emoji: EMOJI_BY_DE[v.de] },
    }));
}

export function germanMediaCards(locale: ExpLocale): RecallCard[] {
  return [...germanListeningCards(locale), ...germanReadingCards(locale), ...germanImageVocabCards()];
}
