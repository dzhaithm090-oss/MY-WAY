import { describe, it, expect } from "vitest";
import { getCards, clinicalCases } from "./sources";
import { germanCards } from "./sources/german";
import { dentalCards } from "./sources/dental";

describe("german source (read-only from existing vocab)", () => {
  it("produces cards with prompt, answer and a domain-prefixed id", () => {
    const cards = germanCards("fr");
    expect(cards.length).toBeGreaterThan(0);
    expect(cards.some((c) => c.id.startsWith("german:vocab:"))).toBe(true);
    for (const c of cards) {
      expect(c.domain).toBe("german");
      expect(c.id.startsWith("german:")).toBe(true);
      // Listening/image cards intentionally have no visible prompt (audio/emoji);
      // they must instead carry media. All others show a text prompt.
      if (c.kind === "listening" || c.kind === "imageVocab") {
        expect(c.media?.ttsText || c.media?.emoji).toBeTruthy();
      } else {
        expect(c.prompt.length).toBeGreaterThan(0);
      }
      expect(c.answer.length).toBeGreaterThan(0);
    }
  });
  it("translates the answer with the chosen locale", () => {
    const fr = germanCards("fr");
    const ar = germanCards("ar");
    // Same cards, same ids, but answers differ by locale.
    expect(fr.length).toBe(ar.length);
    const anyDifferent = fr.some((c, i) => c.answer !== ar[i].answer);
    expect(anyDifferent).toBe(true);
  });
});

describe("dental source (read-only from existing MCQ bank + cases)", () => {
  it("produces MCQ cards, each with exactly one correct choice", () => {
    const cards = dentalCards("fr");
    expect(cards.length).toBeGreaterThan(0);
    for (const c of cards) {
      expect(c.domain).toBe("dental");
      expect(c.choices && c.choices.length).toBeGreaterThan(0);
      const correct = (c.choices ?? []).filter((o) => o.correct);
      expect(correct.length).toBe(1);
      expect(c.answer).toBe(correct[0].text);
    }
  });
});

describe("locale-stable card identity (enables in-place re-localisation)", () => {
  // The hub re-localises a running session by mapping each card to its new-
  // locale version by id, keeping order. That is only safe if getCards returns
  // the same ids in the same order for every locale.
  it("returns the same id sequence across locales for both domains", () => {
    for (const domain of ["german", "dental"] as const) {
      const ar = getCards(domain, "ar").map((c) => c.id);
      const fr = getCards(domain, "fr").map((c) => c.id);
      const en = getCards(domain, "en").map((c) => c.id);
      expect(fr).toEqual(ar);
      expect(en).toEqual(ar);
    }
  });
});

describe("domain separation at the source", () => {
  it("never mixes domains", () => {
    expect(getCards("german", "fr").every((c) => c.domain === "german")).toBe(true);
    expect(getCards("dental", "fr").every((c) => c.domain === "dental")).toBe(true);
  });
});

describe("german grammar cards (Phase 3)", () => {
  it("adds real grammar example cards alongside vocab", () => {
    const cards = germanCards("fr");
    expect(cards.some((c) => c.kind === "grammar" && c.id.startsWith("german:grammar:"))).toBe(true);
    expect(cards.some((c) => c.kind === "vocab")).toBe(true);
  });
});

describe("dental clinical cases (Phase 3)", () => {
  it("exposes clinical-question cards in the dental source", () => {
    expect(dentalCards("fr").some((c) => c.kind === "clinical" && c.id.startsWith("dental:clinical:"))).toBe(true);
  });
  it("normalises authored cases with a single correct diagnosis and a plan", () => {
    const cases = clinicalCases("fr");
    expect(cases.length).toBeGreaterThan(0);
    for (const cse of cases) {
      expect(cse.presentation.length).toBeGreaterThan(0);
      expect(cse.plan.length).toBeGreaterThan(0);
      expect(cse.choices.filter((o) => o.correct).length).toBe(1);
      expect(cse.questionCardId.startsWith("dental:clinical:")).toBe(true);
    }
  });
});
