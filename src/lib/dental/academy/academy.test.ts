import { describe, it, expect } from "vitest";
import { ACADEMY_MODULES, CLINICAL_CASES, EXAM_MCQS, DOC_TEMPLATES } from "./index";
import { SPECIALTIES } from "./specialties";
import { PROTOCOLS } from "./protocols";
import { entryMatches, triText, type Entry, type Tri } from "./types";

const ARABIC = /[\u0600-\u06FF]/;

function frStrings(e: Entry): string[] {
  const out: string[] = [e.title.fr];
  if (e.subtitle) out.push(e.subtitle.fr);
  for (const tg of e.tags ?? []) out.push(tg.fr);
  for (const b of e.blocks) {
    out.push(b.heading.fr);
    if (b.body) out.push(b.body.fr);
    for (const bu of b.bullets ?? []) out.push(bu.fr);
  }
  return out;
}

function hasTri(t: Tri): boolean {
  return Boolean(t.fr && t.ar && t.en);
}

describe("academy modules integrity", () => {
  it("every module has entries with unique ids and complete trilingual titles", () => {
    for (const mod of Object.values(ACADEMY_MODULES)) {
      expect(mod.entries.length).toBeGreaterThan(0);
      const ids = new Set(mod.entries.map((e) => e.id));
      expect(ids.size).toBe(mod.entries.length);
      for (const e of mod.entries) {
        expect(hasTri(e.title)).toBe(true);
        expect(e.blocks.length).toBeGreaterThan(0);
      }
    }
  });

  it("French strings never contain Arabic characters (no language mixing)", () => {
    for (const mod of Object.values(ACADEMY_MODULES)) {
      for (const e of mod.entries) {
        for (const s of frStrings(e)) expect(ARABIC.test(s)).toBe(false);
      }
    }
  });

  it("ids are globally unique across all generic modules", () => {
    const all = Object.values(ACADEMY_MODULES).flatMap((m) => m.entries.map((e) => e.id));
    expect(new Set(all).size).toBe(all.length);
  });

  it("ships 16 specialties and 12 protocols", () => {
    expect(SPECIALTIES.entries.length).toBe(16);
    expect(PROTOCOLS.entries.length).toBe(12);
  });

  it("entries whose module declares groups use a declared group key", () => {
    for (const mod of Object.values(ACADEMY_MODULES)) {
      if (!mod.groups) continue;
      const keys = new Set(mod.groups.map((g) => g.key));
      for (const e of mod.entries) if (e.group) expect(keys.has(e.group)).toBe(true);
    }
  });
});

describe("clinical cases & exam", () => {
  it("each clinical case has exactly one correct option and explanations", () => {
    for (const c of CLINICAL_CASES) {
      const correct = c.question.options.filter((o) => o.correct);
      expect(correct.length).toBe(1);
      for (const o of c.question.options) expect(hasTri(o.explain)).toBe(true);
      expect(c.presentation.length).toBeGreaterThan(0);
      expect(c.plan.length).toBeGreaterThan(0);
    }
  });

  it("each exam MCQ has one correct answer and >= 2 options", () => {
    const ids = new Set(EXAM_MCQS.map((m) => m.id));
    expect(ids.size).toBe(EXAM_MCQS.length);
    for (const m of EXAM_MCQS) {
      expect(m.options.length).toBeGreaterThanOrEqual(2);
      expect(m.options.filter((o) => o.correct).length).toBe(1);
    }
  });
});

describe("document templates", () => {
  it("every {{placeholder}} in the body maps to a declared field (fr & ar)", () => {
    for (const d of DOC_TEMPLATES) {
      const fieldKeys = new Set(d.fields.map((f) => f.key));
      for (const body of [d.body.fr, d.body.ar]) {
        const used = [...body.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]);
        expect(used.length).toBeGreaterThan(0);
        for (const k of used) expect(fieldKeys.has(k)).toBe(true);
      }
    }
  });
});

describe("search helpers", () => {
  it("entryMatches finds locale text and ignores empty query", () => {
    const e = SPECIALTIES.entries[0];
    expect(entryMatches(e, "", "fr")).toBe(true);
    const word = triText(e.title, "fr").split(" ")[0];
    expect(entryMatches(e, word, "fr")).toBe(true);
    expect(entryMatches(e, "zzzznotpresent", "fr")).toBe(false);
  });
});
