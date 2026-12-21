import { describe, it, expect } from "vitest";
import { getCards } from "./sources";
import { germanCards } from "./sources/german";
import { dentalCards } from "./sources/dental";

describe("german source (read-only from existing vocab)", () => {
  it("produces vocab cards with prompt, answer and a domain-prefixed id", () => {
    const cards = germanCards("fr");
    expect(cards.length).toBeGreaterThan(0);
    for (const c of cards) {
      expect(c.domain).toBe("german");
      expect(c.id.startsWith("german:vocab:")).toBe(true);
      expect(c.prompt.length).toBeGreaterThan(0);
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

describe("domain separation at the source", () => {
  it("never mixes domains", () => {
    expect(getCards("german", "fr").every((c) => c.domain === "german")).toBe(true);
    expect(getCards("dental", "fr").every((c) => c.domain === "dental")).toBe(true);
  });
});
