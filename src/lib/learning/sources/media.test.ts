import { describe, it, expect } from "vitest";
import { germanListeningCards, germanReadingCards, germanImageVocabCards } from "./germanMedia";
import { germanCards } from "./german";
import { dentalImageQuiz } from "./dentalImageQuiz";

describe("German media source", () => {
  it("listening cards carry TTS media and no visible prompt", () => {
    const cards = germanListeningCards("fr");
    expect(cards.length).toBeGreaterThan(0);
    for (const c of cards) {
      expect(c.kind).toBe("listening");
      expect(c.id.startsWith("german:listening:")).toBe(true);
      expect(c.media?.ttsText).toBeTruthy();
      expect(c.media?.ttsLang).toBe("de-DE");
      expect(c.prompt).toBe("");
      expect(c.answer.length).toBeGreaterThan(0);
    }
  });

  it("reading cards show a real German sentence as the prompt", () => {
    const cards = germanReadingCards("ar");
    expect(cards.length).toBeGreaterThan(0);
    for (const c of cards) {
      expect(c.kind).toBe("reading");
      expect(c.prompt.length).toBeGreaterThan(0);
      expect(c.answer.length).toBeGreaterThan(0);
    }
  });

  it("image-vocab cards carry an emoji and ask for the German word", () => {
    const cards = germanImageVocabCards();
    expect(cards.length).toBeGreaterThan(0);
    for (const c of cards) {
      expect(c.kind).toBe("imageVocab");
      expect(c.media?.emoji).toBeTruthy();
      expect(c.answer.length).toBeGreaterThan(0);
    }
  });

  it("germanCards() includes every media modality", () => {
    const kinds = new Set(germanCards("fr").map((c) => c.kind));
    expect(kinds.has("listening")).toBe(true);
    expect(kinds.has("reading")).toBe(true);
    expect(kinds.has("imageVocab")).toBe(true);
    expect(kinds.has("vocab")).toBe(true);
  });
});

describe("Dental image quiz", () => {
  it("localizes and has exactly one correct option per item", () => {
    for (const locale of ["ar", "fr", "en"] as const) {
      const items = dentalImageQuiz(locale);
      expect(items.length).toBeGreaterThan(0);
      for (const it of items) {
        expect(it.stem.length).toBeGreaterThan(0);
        expect(it.options.filter((o) => o.correct).length).toBe(1);
        expect(it.emoji || it.imageUrl).toBeTruthy();
      }
    }
  });
});
