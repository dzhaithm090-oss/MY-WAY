/**
 * Shared Learning Engine — core domain-agnostic types (Phase 1).
 *
 * The engine is shared CODE only. Data stays split by `domain`, and every card
 * a source produces is READ-ONLY: it is derived from existing academy content
 * and never written back. The engine's own records live exclusively in the
 * isolated Phase-0 `learn*` tables.
 */
import type { LearnDomain } from "@/lib/db/types";

export type { LearnDomain };

/** The explanation locales the engine understands (matches the academies). */
export type ExpLocale = "ar" | "fr" | "en";

/** One multiple-choice option in a normalized card. */
export interface RecallChoice {
  text: string;
  correct: boolean;
  explain?: string;
}

/**
 * A normalized, read-only learnable unit produced by a domain source from
 * existing academy content. `id` is stable and domain-prefixed so it can serve
 * as the engine's `sourceId` without ever mutating the origin.
 */
export interface RecallCard {
  id: string;
  domain: LearnDomain;
  kind: "vocab" | "mcq" | "clinical" | "grammar" | "listening" | "reading" | "imageVocab";
  /** Topic / specialty / level, used for filtering and the knowledge map. */
  group: string;
  prompt: string;
  /**
   * Optional task instruction (consigne) in the explanation language, telling
   * the learner exactly what to do — explain this word / the underlined word /
   * the whole sentence — so the exercise is unambiguous and the correction
   * matches the task.
   */
  instruction?: string;
  /** Optional word within `prompt` to underline (e.g. the target word). */
  highlight?: string;
  /** The canonical correct answer as text (for vocab + MCQ grading). */
  answer: string;
  choices?: RecallChoice[];
  explanation?: string;
  reference?: string;
  /**
   * Optional media the card renders. `ttsText` is spoken via the browser's
   * built-in SpeechSynthesis (no audio files shipped); `emoji` is an original
   * visual asset; `imageUrl` is for externally-supplied licensed images.
   */
  media?: { ttsText?: string; ttsLang?: string; emoji?: string; imageUrl?: string };
}

/** A read-only source of learnable cards for exactly one domain. */
export interface DomainSource {
  domain: LearnDomain;
  cards(locale: ExpLocale): RecallCard[];
}
