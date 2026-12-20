import { describe, it, expect } from "vitest";
import {
  LESSONS,
  UNITS,
  GERMAN_LEVELS,
  allVocab,
  allGrammar,
  getLesson,
  listAllLessonIds,
  TOTAL_LESSONS,
  TOTAL_VOCAB,
} from "./content";

describe("german content integrity", () => {
  it("has unique lesson ids and every level represented", () => {
    const ids = LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const level of GERMAN_LEVELS) {
      expect(LESSONS.some((l) => l.level === level)).toBe(true);
    }
    expect(TOTAL_LESSONS).toBe(LESSONS.length);
    expect(listAllLessonIds()).toHaveLength(LESSONS.length);
  });

  it("every lesson is well-formed (vocab, grammar, dialogue, translations)", () => {
    for (const l of LESSONS) {
      expect(l.vocab.length).toBeGreaterThan(0);
      expect(l.grammar.length).toBeGreaterThan(0);
      expect(l.dialogue.length).toBeGreaterThan(0);
      expect(l.title.de && l.title.ar && l.title.fr && l.title.en).toBeTruthy();
      for (const v of l.vocab) {
        expect(v.de && v.ar && v.fr && v.en && v.example).toBeTruthy();
      }
      for (const g of l.grammar) {
        expect(g.examples.length).toBeGreaterThan(0);
      }
    }
  });

  it("has globally-unique vocab ids", () => {
    const ids = allVocab().map((v) => v.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(TOTAL_VOCAB).toBe(ids.length);
  });

  it("every unit references existing lessons", () => {
    for (const u of UNITS) {
      for (const lid of u.lessonIds) {
        expect(getLesson(lid)).toBeDefined();
      }
    }
  });

  it("de-duplicates grammar points across lessons", () => {
    const ids = allGrammar().map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
