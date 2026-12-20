import { describe, it, expect, beforeEach } from "vitest";
import {
  validateContentPack,
  validateLessonContent,
  buildCatalog,
  type ContentPack,
  type ImportedLesson,
} from "./importSchema";
import { collectCards, lessonHasContent } from "./learning";
import { lessonCount } from "./curriculum";
import { db } from "@/lib/db/database";
import { importContentPack, listImportedLessons } from "@/lib/repositories/germanContentRepository";

/** A valid, studiable imported Momente A1.1 lesson (demo, original-supplementary). */
const richLesson: ImportedLesson = {
  id: "momente-a1-1-l01",
  bookId: "momente-a1-1",
  unitId: "momente-a1-1-modul-1",
  unitTitle: { ar: "الوحدة 1", fr: "Module 1", en: "Module 1" },
  order: 0,
  title: { de: "Begrüßung", ar: "التحية", fr: "Salutation", en: "Greeting" },
  classification: "original-supplementary",
  verification: "unverified",
  content: {
    lernziele: [{ ar: "التحية", fr: "Saluer", en: "Greet" }],
    wortschatz: [
      { de: "Haus", article: "das", tr: { ar: "البيت", fr: "la maison", en: "the house" }, example: { de: "Das Haus ist groß.", ar: "البيت كبير.", fr: "La maison est grande.", en: "The house is big." } },
    ],
    grammatik: [{ title: { ar: "الأداة", fr: "L'article", en: "The article" }, explanation: { ar: "der/die/das", fr: "der/die/das", en: "der/die/das" }, examples: [] }],
    redemittel: [{ de: "Guten Tag!", tr: { ar: "طاب يومك", fr: "Bonjour", en: "Good day" } }],
    dialog: [{ speaker: "A", de: "Hallo!", tr: { ar: "مرحبا", fr: "Salut", en: "Hi" } }],
    zusammenfassung: { overview: { ar: "ملخّص", fr: "Résumé", en: "Summary" }, vocab: ["das Haus"], grammar: [], expressions: ["Guten Tag!"] },
    uebungen: [{ id: "u1", type: "mcq", prompt: { ar: "اختر", fr: "Choisir", en: "Choose" }, question: "___ Haus", options: ["der", "die", "das"], correct: 2 }],
    lektionstest: [{ id: "t1", type: "mcq", prompt: { ar: "اختر", fr: "Choisir", en: "Choose" }, question: "___ Haus", options: ["der", "die", "das"], correct: 2 }],
  },
};

describe("validateLessonContent", () => {
  it("accepts a well-formed rich lesson", () => {
    expect(validateContentPack({ version: 1, lessons: [richLesson] }).ok).toBe(true);
  });

  it("rejects content missing required 4-language fields", () => {
    const errors: string[] = [];
    validateLessonContent({ lernziele: [], wortschatz: [], grammatik: [], redemittel: [], dialog: [], zusammenfassung: {}, uebungen: [], lektionstest: [] }, "c", errors);
    expect(errors.length).toBeGreaterThan(0);
  });

  it("rejects a vocab item without translations", () => {
    const bad = { ...richLesson, content: { ...richLesson.content!, wortschatz: [{ de: "Haus" }] } };
    expect(validateContentPack({ version: 1, lessons: [bad] }).ok).toBe(false);
  });

  it("rejects an mcq exercise without a correct index", () => {
    const bad = {
      ...richLesson,
      content: { ...richLesson.content!, uebungen: [{ id: "x", type: "mcq", prompt: { ar: "a", fr: "a", en: "a" }, options: ["a", "b"] }] },
    };
    expect(validateContentPack({ version: 1, lessons: [bad] }).ok).toBe(false);
  });
});

describe("buildCatalog — imported content bridge", () => {
  it("attaches rich content so the lesson becomes playable", () => {
    const books = buildCatalog([richLesson]);
    const a11 = books.find((b) => b.id === "momente-a1-1")!;
    const lesson = a11.units.flatMap((u) => u.lessons).find((l) => l.id === richLesson.id)!;
    expect(lesson.content).toBeTruthy();
    expect(lessonHasContent(lesson)).toBe(true);
    expect(lessonCount(a11)).toBe(12); // fills shell l01 in place — 12 official lessons
  });

  it("feeds imported vocabulary into the cross-track flashcard pool", () => {
    const cards = collectCards(buildCatalog([richLesson]));
    const mine = cards.filter((c) => c.lessonId === richLesson.id);
    expect(mine.length).toBe(1);
    expect(mine[0].de).toBe("Haus");
    expect(mine[0].tr.fr).toBe("la maison");
    expect(mine[0].bookId).toBe("momente-a1-1");
  });

  it("de-duplicates: the same lesson id yields exactly one entry (update, not duplicate)", () => {
    const updated: ImportedLesson = { ...richLesson, title: { de: "Begrüßung (v2)", ar: "ت", fr: "s", en: "g" } };
    const books = buildCatalog([richLesson, updated]);
    const a11 = books.find((b) => b.id === "momente-a1-1")!;
    expect(lessonCount(a11)).toBe(12); // same id fills one shell — no duplicate
    const lesson = a11.units.flatMap((u) => u.lessons).find((l) => l.id === richLesson.id)!;
    expect(lesson.title?.de).toBe("Begrüßung (v2)"); // last write wins
  });
});

describe("importContentPack — idempotent persistence", () => {
  beforeEach(async () => {
    await db.germanImportedLessons.clear();
    await db.outbox.clear();
  });

  it("re-importing the same lesson id does not create duplicates", async () => {
    const pack: ContentPack = { version: 1, lessons: [richLesson] };
    await importContentPack(pack);
    await importContentPack(pack);
    const rows = await listImportedLessons();
    expect(rows).toHaveLength(1); // bulkPut keyed by id
    expect(rows[0].content).toBeTruthy();
  });
});
