import { describe, it, expect } from "vitest";
import {
  collectCards,
  cardsForBook,
  deriveLessonMastery,
  trackStats,
  lessonHasContent,
  percent,
  mistakeId,
} from "./learning";
import { baseBooks } from "./curriculum";
import type { GermanTestResult } from "@/lib/db/types";

function result(lessonId: string, kind: GermanTestResult["kind"], score: number, total: number): GermanTestResult {
  return { id: `${lessonId}-${kind}-${score}`, lessonId, kind, score, total, createdAt: new Date().toISOString() };
}

describe("learning — unified card pool", () => {
  const catalog = baseBooks();
  const cards = collectCards(catalog);

  it("collects cards from supplementary lessons AND the authored dental sample", () => {
    expect(cards.length).toBeGreaterThan(0);
    // authored sample lesson contributes namespaced cards
    const sample = cards.filter((c) => c.lessonId === "zahnmedizin-anatomie-mund");
    expect(sample.length).toBeGreaterThanOrEqual(8);
    expect(sample.every((c) => c.id.startsWith("zahnmedizin-anatomie-mund::"))).toBe(true);
    expect(sample.every((c) => c.tr.ar && c.tr.fr && c.tr.en)).toBe(true);
  });

  it("gives every card a non-empty German front and a book id", () => {
    for (const c of cards) {
      expect(c.de.length).toBeGreaterThan(0);
      expect(c.bookId.length).toBeGreaterThan(0);
    }
  });

  it("produces unique card ids (no collisions across sources)", () => {
    const ids = cards.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("filters cards by book", () => {
    const dental = cardsForBook(catalog, "zahnmedizin");
    expect(dental.length).toBeGreaterThan(0);
    expect(dental.every((c) => c.bookId === "zahnmedizin")).toBe(true);
  });

  it("knows which lessons are playable", () => {
    const zahn = catalog.find((b) => b.id === "zahnmedizin")!;
    const mund = zahn.units.flatMap((u) => u.lessons).find((l) => l.id === "zahnmedizin-anatomie-mund")!;
    expect(lessonHasContent(mund)).toBe(true);
    const shell = zahn.units.flatMap((u) => u.lessons).find((l) => l.id !== "zahnmedizin-anatomie-mund")!;
    expect(lessonHasContent(shell)).toBe(false);
  });
});

describe("learning — mastery", () => {
  it("percent rounds and guards divide-by-zero", () => {
    expect(percent(9, 10)).toBe(90);
    expect(percent(0, 0)).toBe(0);
  });

  it("escalates none → started → practiced → mastered", () => {
    expect(deriveLessonMastery("L", false, []).level).toBe("none");
    expect(deriveLessonMastery("L", true, []).level).toBe("started");
    expect(deriveLessonMastery("L", true, [result("L", "test", 5, 10)]).level).toBe("practiced");
    expect(deriveLessonMastery("L", true, [result("L", "test", 9, 10)]).level).toBe("mastered");
  });

  it("takes the best graded attempt and ignores other lessons", () => {
    const results = [result("L", "test", 4, 10), result("L", "exam", 10, 10), result("OTHER", "test", 0, 10)];
    const m = deriveLessonMastery("L", true, results);
    expect(m.bestPct).toBe(100);
    expect(m.attempts).toBe(2);
    expect(m.level).toBe("mastered");
  });

  it("summarizes a whole track by playable/completed/mastered", () => {
    const zahn = baseBooks().find((b) => b.id === "zahnmedizin")!;
    const completed = new Set<string>(["zahnmedizin-anatomie-mund"]);
    const results = [result("zahnmedizin-anatomie-mund", "test", 10, 10)];
    const s = trackStats(zahn, completed, results);
    expect(s.playable).toBe(1); // only the sample has content
    expect(s.completed).toBe(1);
    expect(s.mastered).toBe(1);
    expect(s.masteredPct).toBe(100);
  });
});

describe("learning — mistake id", () => {
  it("is stable per lesson+item", () => {
    expect(mistakeId("L", "ex1")).toBe("L:ex1");
  });
});
