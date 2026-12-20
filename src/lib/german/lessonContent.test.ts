import { describe, it, expect } from "vitest";
import { LESSON_CONTENT, getLessonContent, hasLessonContent, lessonContentIds } from "./lessonContent";
import { baseBooks } from "./curriculum";

const LANGS = ["ar", "fr", "en"] as const;

function assert3<T extends Record<(typeof LANGS)[number], string>>(o: T) {
  for (const l of LANGS) {
    expect(typeof o[l]).toBe("string");
    expect(o[l].length).toBeGreaterThan(0);
  }
}

describe("curriculum lesson content (D2)", () => {
  it("exposes the sample dental lesson, keyed by its curriculum id", () => {
    expect(lessonContentIds()).toContain("zahnmedizin-anatomie-mund");
    expect(hasLessonContent("zahnmedizin-anatomie-mund")).toBe(true);
    expect(hasLessonContent("does-not-exist")).toBe(false);
  });

  it("every authored lesson id matches a real curriculum lesson", () => {
    const allLessonIds = new Set(
      baseBooks().flatMap((b) => b.units.flatMap((u) => u.lessons.map((l) => l.id))),
    );
    for (const id of lessonContentIds()) {
      expect(allLessonIds.has(id)).toBe(true);
    }
  });

  it("the sample lesson has all 10 sections with well-formed content", () => {
    const c = getLessonContent("zahnmedizin-anatomie-mund")!;
    expect(c.lernziele.length).toBeGreaterThanOrEqual(3);
    c.lernziele.forEach(assert3);

    expect(c.wortschatz.length).toBeGreaterThanOrEqual(8);
    for (const v of c.wortschatz) {
      expect(v.de.length).toBeGreaterThan(0);
      assert3(v.tr);
      expect(v.example.de.length).toBeGreaterThan(0);
      assert3(v.example);
    }

    expect(c.grammatik.length).toBeGreaterThan(0);
    for (const g of c.grammatik) {
      assert3(g.title);
      assert3(g.explanation);
      expect(g.examples.length).toBeGreaterThan(0);
    }

    expect(c.redemittel.length).toBeGreaterThan(0);
    expect(c.dialog.length).toBeGreaterThan(0);
    expect(c.hoerenSprechen).toBeTruthy();
    expect(c.lesenSchreiben).toBeTruthy();
    expect(c.zusammenfassung.vocab.length).toBeGreaterThan(0);
  });

  it("exercises and the lesson test are answerable (have a defined solution)", () => {
    const c = getLessonContent("zahnmedizin-anatomie-mund")!;
    for (const ex of [...c.uebungen, ...c.lektionstest]) {
      assert3(ex.prompt);
      if (ex.type === "mcq") {
        expect(ex.options && ex.options.length).toBeGreaterThanOrEqual(2);
        expect(ex.correct).toBeGreaterThanOrEqual(0);
        expect(ex.correct!).toBeLessThan(ex.options!.length);
      } else if (ex.type === "fill") {
        expect(ex.answer && ex.answer.length).toBeGreaterThan(0);
      } else if (ex.type === "match") {
        expect(ex.pairs && ex.pairs.length).toBeGreaterThan(0);
        ex.pairs!.forEach((p) => assert3(p.tr));
      }
    }
  });

  it("holds exactly the registered lessons (no stray keys)", () => {
    expect(Object.keys(LESSON_CONTENT).sort()).toEqual(lessonContentIds().sort());
  });
});
