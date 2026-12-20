import { describe, it, expect } from "vitest";
import {
  validateContentPack,
  parseContentPack,
  buildCatalog,
  sampleContentPack,
  type ContentPack,
  type ImportedLesson,
} from "./importSchema";
import { lessonCount, isAwaiting } from "./curriculum";
import { LESSONS } from "./content";

// Fills the official A1.1 shell l01 in modul-1 (same ids as the code structure).
const goodLesson: ImportedLesson = {
  id: "momente-a1-1-l01",
  bookId: "momente-a1-1",
  unitId: "momente-a1-1-modul-1",
  unitTitle: { ar: "الوحدة 1", fr: "Module 1", en: "Module 1" },
  order: 0,
  title: { de: "Hallo!", ar: "مرحباً", fr: "Bonjour", en: "Hello" },
  classification: "verified-momente",
  verification: "verified",
};

describe("validateContentPack", () => {
  it("accepts the sample template", () => {
    expect(validateContentPack(sampleContentPack()).ok).toBe(true);
  });

  it("accepts a well-formed pack", () => {
    const r = validateContentPack({ version: 1, lessons: [goodLesson] });
    expect(r.ok).toBe(true);
    expect(r.pack?.lessons).toHaveLength(1);
  });

  it("rejects a wrong version and an empty lessons array", () => {
    expect(validateContentPack({ version: 2, lessons: [goodLesson] }).ok).toBe(false);
    expect(validateContentPack({ version: 1, lessons: [] }).ok).toBe(false);
  });

  it("rejects unknown bookId, bad classification and incomplete title", () => {
    expect(validateContentPack({ version: 1, lessons: [{ ...goodLesson, bookId: "nope" }] }).ok).toBe(false);
    expect(validateContentPack({ version: 1, lessons: [{ ...goodLesson, classification: "x" }] }).ok).toBe(false);
    const noEn = { ...goodLesson, title: { de: "x", ar: "x", fr: "x" } };
    expect(validateContentPack({ version: 1, lessons: [noEn] }).ok).toBe(false);
  });

  it("rejects duplicate ids", () => {
    const r = validateContentPack({ version: 1, lessons: [goodLesson, goodLesson] });
    expect(r.ok).toBe(false);
    expect(r.errors.some((e) => e.includes("duplicate"))).toBe(true);
  });

  it("parseContentPack reports invalid JSON", () => {
    expect(parseContentPack("{not json").ok).toBe(false);
    expect(parseContentPack(JSON.stringify(sampleContentPack())).ok).toBe(true);
  });
});

describe("buildCatalog", () => {
  it("leaves the base catalog unchanged with no imports", () => {
    const erg = buildCatalog([]).find((b) => b.id === "ergaenzen")!;
    expect(lessonCount(erg)).toBe(LESSONS.length);
  });

  it("fills an A1.1 shell in place (no duplicate) and lifts awaiting-source", () => {
    const pack: ContentPack = { version: 1, lessons: [goodLesson] };
    const books = buildCatalog(pack.lessons);
    const a11 = books.find((b) => b.id === "momente-a1-1")!;
    expect(lessonCount(a11)).toBe(12); // 12 official shells, one now filled — not 13
    expect(isAwaiting(a11.meta)).toBe(false); // verified import lifts the book
    const unit = a11.units.find((u) => u.id === "momente-a1-1-modul-1")!;
    expect(unit.title?.en).toBe("Module 1");
    expect(unit.lessons[0].id).toBe("momente-a1-1-l01");
    expect(unit.lessons[0].title?.de).toBe("Hallo!"); // shell title replaced by import
  });
});
