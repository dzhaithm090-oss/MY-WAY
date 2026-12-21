/**
 * Shared Learning Engine — mistakes bridge (Phase 1).
 *
 * The engine's own mistakes live in the isolated `learnMistakes` table. This
 * module additionally exposes a strictly READ-ONLY projection of the EXISTING
 * German mistakes so a future unified notebook can display them WITHOUT ever
 * modifying the original `germanMistakes` records.
 */
import { listAllMistakes } from "@/lib/repositories/germanLearningRepository";
import { listMistakes } from "@/lib/repositories/learningRepository";
import type { LearnMistake } from "@/lib/db/types";

export interface MistakeView {
  id: string;
  domain: "german" | "dental";
  origin: "engine" | "academy";
  question: string;
  given: string;
  correct: string;
  explanation?: string;
  resolved: boolean;
}

/** READ-ONLY view of the existing German academy mistakes. Never writes. */
export async function readExistingGermanMistakes(): Promise<MistakeView[]> {
  const rows = await listAllMistakes();
  return rows.map((m) => ({
    id: `academy:${m.id}`,
    domain: "german",
    origin: "academy",
    question: m.promptDe,
    given: m.givenAnswer,
    correct: m.correctAnswer,
    resolved: m.resolved === 1,
  }));
}

function toView(m: LearnMistake): MistakeView {
  return {
    id: m.id,
    domain: m.domain,
    origin: "engine",
    question: m.question,
    given: m.given,
    correct: m.correct,
    explanation: m.explanation,
    resolved: m.reviewState === "mastered",
  };
}

/** The engine's own mistakes for a domain (isolated table). */
export async function listEngineMistakes(domain: "german" | "dental"): Promise<MistakeView[]> {
  const rows = await listMistakes(domain);
  return rows.map(toView);
}

/** Weak points = engine mistakes not yet mastered, for a domain. */
export async function weakPoints(domain: "german" | "dental"): Promise<MistakeView[]> {
  const rows = await listMistakes(domain);
  return rows.filter((m) => m.reviewState !== "mastered").map(toView);
}
