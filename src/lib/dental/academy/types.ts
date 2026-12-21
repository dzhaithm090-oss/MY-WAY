/**
 * Shared, data-driven model for the Dental Academy knowledge modules.
 * Every module is trilingual (fr/ar/en) and rendered in the active locale
 * (ar/fr; en carried for completeness). Content is normalized into Entry/Block
 * so a single generic renderer serves most modules (specialties, protocols,
 * pharmacology, instruments, materials, radiology, library, formations).
 */

import { triText, type Tri } from "@/lib/dental/facts";

export type { Tri };
export { triText };

/** One titled block of an entry: free body and/or a bullet list. */
export interface Block {
  heading: Tri;
  body?: Tri;
  bullets?: Tri[];
  /** Render bullets as an ordered (numbered) list — used for procedure steps. */
  ordered?: boolean;
}

/** A single knowledge entry (a specialty, a protocol, a drug, an instrument…). */
export interface Entry {
  id: string;
  title: Tri;
  subtitle?: Tri;
  /** Short chips shown on the card and detail (e.g. family, difficulty). */
  tags?: Tri[];
  /** Stable grouping key for filter chips (e.g. drug family, specialty). */
  group?: string;
  blocks: Block[];
  references?: string[];
}

export interface AcademyModule {
  key: string;
  name: Tri;
  /** Optional one-line description shown under the list title. */
  blurb?: Tri;
  entries: Entry[];
  /** Optional ordered list of group keys for filter chips. */
  groups?: { key: string; label: Tri }[];
}

const lc = (s: string) => s.toLowerCase();

/** Full-text match over an entry's title/subtitle/tags/blocks in a locale. */
export function entryMatches(e: Entry, query: string, locale: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const parts: string[] = [triText(e.title, locale)];
  if (e.subtitle) parts.push(triText(e.subtitle, locale));
  for (const tg of e.tags ?? []) parts.push(triText(tg, locale));
  for (const b of e.blocks) {
    parts.push(triText(b.heading, locale));
    if (b.body) parts.push(triText(b.body, locale));
    for (const bu of b.bullets ?? []) parts.push(triText(bu, locale));
  }
  return lc(parts.join(" ")).includes(q);
}

/* ----------------------- interactive MCQ (cases/exam) ----------------------- */

export interface McqOption {
  text: Tri;
  correct: boolean;
  /** Why this option is right/wrong. */
  explain: Tri;
}

export interface Mcq {
  id: string;
  /** Specialty / topic group for filtering. */
  group: string;
  difficulty: "easy" | "medium" | "hard";
  stem: Tri;
  options: McqOption[];
  reference?: string;
}

/** A full interactive clinical case: context blocks, a diagnostic MCQ, plan. */
export interface ClinicalCase {
  id: string;
  group: string;
  difficulty: "easy" | "medium" | "hard";
  title: Tri;
  presentation: Block[];
  question: Mcq;
  plan: Block[];
  references?: string[];
}
