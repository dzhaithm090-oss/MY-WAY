import { describe, it, expect } from "vitest";
import { describeLessonForPrompt, pickAutoLessons, flattenContentLessons } from "./dialog";
import type { Book, CurriculumLesson } from "./curriculum";
import type { LessonContent } from "./lessonContent";

const meta = { level: "A1.1", classification: "original-supplementary", verification: "verified" } as const;

function sampleContent(): LessonContent {
  return {
    lernziele: [],
    wortschatz: [
      { de: "Haus", article: "das", tr: { ar: "بيت", fr: "maison", en: "house" }, example: { de: "", ar: "", fr: "", en: "" } },
    ],
    grammatik: [
      { title: { ar: "", fr: "Articles", en: "" }, explanation: { ar: "", fr: "Les articles définis", en: "" }, examples: [] },
    ],
    redemittel: [{ de: "Guten Tag", tr: { ar: "", fr: "Bonjour", en: "" } }],
    dialog: [],
    zusammenfassung: { overview: { ar: "", fr: "Résumé de la leçon", en: "" }, vocab: [], grammar: [], expressions: [] },
    uebungen: [],
    lektionstest: [],
  };
}

function lesson(id: string, order: number, content?: LessonContent): CurriculumLesson {
  return {
    id,
    bookId: "b",
    unitId: "u",
    order,
    title: { de: `Titel ${id}`, ar: `ar ${id}`, fr: `fr ${id}`, en: `en ${id}` },
    content,
    meta: { ...meta },
  } as CurriculumLesson;
}

function book(id: string, isMomente: boolean, order: number, lessons: CurriculumLesson[]): Book {
  return {
    id,
    level: "A1.1",
    title: { de: id, ar: id, fr: id, en: id },
    order,
    isMomente,
    units: [{ id: "u", bookId: id, order: 0, title: null, lessons, meta: { ...meta } }],
    meta: { ...meta },
  } as Book;
}

describe("describeLessonForPrompt", () => {
  it("serializes only real content and the title/topic", () => {
    const d = describeLessonForPrompt(lesson("l1", 0, sampleContent()), "fr");
    expect(d.hasContent).toBe(true);
    expect(d.titleDe).toBe("Titel l1");
    expect(d.block).toContain("Haus");
    expect(d.block).toContain("maison");
    expect(d.block).toContain("Articles");
    expect(d.block).toContain("Guten Tag");
    expect(d.block).toContain("Résumé de la leçon");
  });

  it("returns a title-only descriptor when the lesson has no content (never invents)", () => {
    const d = describeLessonForPrompt(lesson("l9", 0), "fr");
    expect(d.hasContent).toBe(false);
    expect(d.block).toBe("");
    expect(d.titleDe).toBe("Titel l9");
  });
});

describe("pickAutoLessons", () => {
  const books = [
    book("momente-a1-1", true, 0, [
      lesson("l1", 0, sampleContent()),
      lesson("l2", 1, sampleContent()),
      lesson("l3", 2, sampleContent()),
      lesson("lx", 3), // no content -> ignored
    ]),
    book("goethe", false, 1, [lesson("g1", 0, sampleContent())]), // non-momente -> ignored
  ];

  it("only considers Momente lessons that have real content", () => {
    const flat = flattenContentLessons(books, true);
    expect(flat.map((l) => l.id)).toEqual(["l1", "l2", "l3"]);
  });

  it("reviews a completed lesson and introduces the next new one", () => {
    const plan = pickAutoLessons(books, new Set(["l1"]));
    expect(plan.find((p) => p.lesson.id === "l1")?.kind).toBe("review");
    expect(plan.find((p) => p.lesson.id === "l2")?.kind).toBe("new");
    expect(plan.some((p) => p.lesson.id === "l3" && p.kind === "new")).toBe(true);
  });

  it("falls back to reviewing recent lessons when all are completed", () => {
    const plan = pickAutoLessons(books, new Set(["l1", "l2", "l3"]));
    expect(plan.length).toBeGreaterThan(0);
    expect(plan.every((p) => p.kind === "review")).toBe(true);
  });

  it("returns an empty plan when no lesson has content", () => {
    const empty = [book("m", true, 0, [lesson("a", 0), lesson("b", 1)])];
    expect(pickAutoLessons(empty, new Set())).toEqual([]);
  });
});
