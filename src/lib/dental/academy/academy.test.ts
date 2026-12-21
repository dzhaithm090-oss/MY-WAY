import { describe, it, expect } from "vitest";
import { ACADEMY_MODULES, CLINICAL_CASES, EXAM_MCQS, DOC_LESSONS, DOC_GROUPS } from "./index";
import { SPECIALTIES } from "./specialties";
import { ENDODONTICS } from "./endodontics";
import { FIXED_PROSTHO } from "./fixedprostho";
import { PROTOCOLS } from "./protocols";
import { entryMatches, triText, type Entry, type Tri } from "./types";
import type { DocLesson } from "./documents";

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

/** All French-designated strings of a document lesson (model.fr included). */
function docFrStrings(d: DocLesson): string[] {
  const out: string[] = [d.title.fr, d.scenario.fr, d.model.fr];
  const L = d.learn;
  out.push(L.purpose.fr, L.whenUsed.fr, L.whoWrites.fr);
  for (const arr of [L.components, L.order, L.mistakes, L.terminology]) for (const x of arr) out.push(x.fr);
  for (const f of d.fields) out.push(f.label.fr, f.hint.fr);
  for (const s of d.safety ?? []) out.push(s.fr);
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

  it("ships the expected module sizes", () => {
    expect(SPECIALTIES.entries.length).toBe(16);
    expect(PROTOCOLS.entries.length).toBe(12);
    expect(ENDODONTICS.entries.length).toBe(21);
    expect(FIXED_PROSTHO.entries.length).toBe(21);
  });

  it("the deep curricula are registered and keyed", () => {
    expect(ACADEMY_MODULES.endodontics).toBe(ENDODONTICS);
    expect(ACADEMY_MODULES["fixed-prostho"]).toBe(FIXED_PROSTHO);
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

describe("document learning module (educational only)", () => {
  it("has 13 lessons with unique ids and valid groups", () => {
    expect(DOC_LESSONS.length).toBe(13);
    const ids = new Set(DOC_LESSONS.map((d) => d.id));
    expect(ids.size).toBe(DOC_LESSONS.length);
    const groups = new Set(DOC_GROUPS.map((g) => g.key));
    for (const d of DOC_LESSONS) expect(groups.has(d.group)).toBe(true);
  });

  it("every lesson carries a complete LEARN / MODEL / PRACTICE structure", () => {
    for (const d of DOC_LESSONS) {
      expect(hasTri(d.title)).toBe(true);
      expect(hasTri(d.scenario)).toBe(true);
      const L = d.learn;
      for (const tri of [L.purpose, L.whenUsed, L.whoWrites]) expect(hasTri(tri)).toBe(true);
      for (const arr of [L.components, L.order, L.mistakes, L.terminology]) expect(arr.length).toBeGreaterThan(0);
      expect(d.fields.length).toBeGreaterThan(0);
      for (const f of d.fields) {
        expect(hasTri(f.label)).toBe(true);
        expect(hasTri(f.hint)).toBe(true);
      }
      expect(d.model.fr.length).toBeGreaterThan(0);
      expect(d.model.ar.length).toBeGreaterThan(0);
    }
  });

  it("prescription lessons include medication safety checks", () => {
    for (const d of DOC_LESSONS.filter((x) => x.group === "prescription")) {
      expect((d.safety ?? []).length).toBeGreaterThan(0);
    }
  });

  it("French strings of documents never contain Arabic (no language mixing)", () => {
    for (const d of DOC_LESSONS) for (const s of docFrStrings(d)) expect(ARABIC.test(s)).toBe(false);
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
