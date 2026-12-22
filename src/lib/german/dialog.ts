/**
 * Pure helpers for the German AI Dialog (three conversation modes).
 *
 * INTEGRITY: these functions only ever expose a lesson's REAL authored content
 * (`lesson.content`) and its verifiable title/topic. They never fabricate
 * Momente/textbook material — a lesson with no `content` yields a title-only
 * descriptor, and the prompt then tells the model to stay general.
 */
import type { Book, CurriculumLesson } from "./curriculum";
import type { SupportLang } from "./curriculum";

export interface LessonDescriptor {
  id: string;
  /** German title (never translated) + the gloss in the explanation language. */
  titleDe: string;
  titleGloss: string;
  /** True when real authored content was serialized into `block`. */
  hasContent: boolean;
  /** Compact material block for the system prompt (empty when no content). */
  block: string;
}

const clip = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

/**
 * Build a compact, prompt-ready descriptor of a lesson, using only real content.
 * `lang` selects the explanation language for glosses.
 */
export function describeLessonForPrompt(lesson: CurriculumLesson, lang: SupportLang): LessonDescriptor {
  const titleDe = lesson.title?.de ?? lesson.id;
  const titleGloss = lesson.title?.[lang] ?? "";
  const c = lesson.content;
  if (!c) {
    return { id: lesson.id, titleDe, titleGloss, hasContent: false, block: "" };
  }

  const parts: string[] = [`Lektion: "${titleDe}"${titleGloss ? ` (${titleGloss})` : ""}`];

  if (c.wortschatz?.length) {
    const items = c.wortschatz
      .slice(0, 16)
      .map((v) => {
        const art = v.article ? `${v.article} ` : "";
        return `${art}${v.de} — ${v.tr?.[lang] ?? ""}`.trim();
      });
    parts.push("Wortschatz:\n" + items.join("\n"));
  }

  if (c.grammatik?.length) {
    const g = c.grammatik
      .slice(0, 4)
      .map((gr) => `- ${gr.title?.[lang] ?? ""}: ${clip(gr.explanation?.[lang] ?? "", 160)}`);
    parts.push("Grammatik:\n" + g.join("\n"));
  }

  if (c.redemittel?.length) {
    const r = c.redemittel.slice(0, 12).map((e) => `${e.de} — ${e.tr?.[lang] ?? ""}`.trim());
    parts.push("Redemittel:\n" + r.join("\n"));
  }

  if (c.zusammenfassung?.overview?.[lang]) {
    parts.push("Überblick: " + clip(c.zusammenfassung.overview[lang], 240));
  }

  return { id: lesson.id, titleDe, titleGloss, hasContent: true, block: parts.join("\n\n") };
}

/* --------------------------- automatic selection ----------------------- */

export interface AutoPlanItem {
  lesson: CurriculumLesson;
  kind: "review" | "new";
}

/** All lessons that carry real authored content, in curriculum order. */
export function flattenContentLessons(books: Book[], momenteOnly = true): CurriculumLesson[] {
  const out: CurriculumLesson[] = [];
  const sortedBooks = [...books].filter((b) => (momenteOnly ? b.isMomente : true)).sort((a, b) => a.order - b.order);
  for (const book of sortedBooks) {
    for (const unit of [...book.units].sort((a, b) => a.order - b.order)) {
      for (const lesson of [...unit.lessons].sort((a, b) => a.order - b.order)) {
        if (lesson.content) out.push(lesson);
      }
    }
  }
  return out;
}

/**
 * Choose lessons for the AUTOMATIC mode from real progress: a couple of
 * completed lessons to review, then the next not-yet-completed lessons to
 * introduce. Only lessons with real content are eligible (never invented).
 */
export function pickAutoLessons(
  books: Book[],
  completedIds: Set<string>,
  max = 5,
): AutoPlanItem[] {
  const lessons = flattenContentLessons(books, true);
  if (lessons.length === 0) return [];

  const firstNewIdx = lessons.findIndex((l) => !completedIds.has(l.id));

  // All completed → review the most recent ones.
  if (firstNewIdx === -1) {
    return lessons.slice(-max).map((lesson) => ({ lesson, kind: "review" as const }));
  }

  const reviews = lessons
    .slice(0, firstNewIdx)
    .filter((l) => completedIds.has(l.id))
    .slice(-2)
    .map((lesson) => ({ lesson, kind: "review" as const }));

  const news = lessons
    .slice(firstNewIdx, firstNewIdx + Math.max(1, max - reviews.length))
    .map((lesson) => ({ lesson, kind: "new" as const }));

  return [...reviews, ...news];
}
