import { describe, it, expect } from "vitest";
import { DENTAL_FACTS, FACT_CATEGORIES, CATEGORY_LABELS, factOfTheDay, pickRandomIndex, factMatches, triText } from "./facts";

describe("dental facts data", () => {
  it("ships a real starter collection with unique ids and trilingual text", () => {
    expect(DENTAL_FACTS.length).toBeGreaterThanOrEqual(15);
    const ids = new Set(DENTAL_FACTS.map((f) => f.id));
    expect(ids.size).toBe(DENTAL_FACTS.length);
    for (const f of DENTAL_FACTS) {
      expect(f.title.fr && f.title.ar && f.title.en).toBeTruthy();
      expect(f.body.fr && f.body.ar && f.body.en).toBeTruthy();
      expect(FACT_CATEGORIES).toContain(f.category);
      expect(CATEGORY_LABELS[f.category]).toBeDefined();
    }
  });

  it("French strings contain no Arabic characters (no language mixing)", () => {
    const arabic = /[\u0600-\u06FF]/;
    for (const f of DENTAL_FACTS) {
      expect(arabic.test(f.title.fr)).toBe(false);
      expect(arabic.test(f.body.fr)).toBe(false);
    }
  });
});

describe("factOfTheDay", () => {
  it("is deterministic per date and in range", () => {
    const a = factOfTheDay("2026-12-21");
    const b = factOfTheDay("2026-12-21");
    expect(a.id).toBe(b.id);
    expect(DENTAL_FACTS).toContain(a);
  });

  it("varies across dates (not all identical)", () => {
    const ids = new Set(
      ["2026-01-01", "2026-02-15", "2026-06-30", "2026-09-09", "2026-12-25"].map((k) => factOfTheDay(k).id),
    );
    expect(ids.size).toBeGreaterThan(1);
  });
});

describe("pickRandomIndex", () => {
  it("avoids already-seen indices until the pool is exhausted", () => {
    const seen = new Set([0, 1]);
    const next = pickRandomIndex(4, seen, () => 0); // first unseen is index 2
    expect(next).toBe(2);
  });

  it("falls back to the full range when everything is seen", () => {
    const seen = new Set([0, 1, 2]);
    const next = pickRandomIndex(3, seen, () => 0);
    expect(next).toBe(0);
  });
});

describe("factMatches", () => {
  it("matches title/body text in the active locale and ignores empty query", () => {
    const f = DENTAL_FACTS[0];
    expect(factMatches(f, "", "fr")).toBe(true);
    const word = triText(f.title, "fr").split(" ")[0];
    expect(factMatches(f, word, "fr")).toBe(true);
    expect(factMatches(f, "zzzznotpresent", "fr")).toBe(false);
  });
});
