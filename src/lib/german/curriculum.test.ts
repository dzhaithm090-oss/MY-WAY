import { describe, it, expect } from "vitest";
import {
  baseBooks,
  momenteBooks,
  listBooks,
  lessonCount,
  isAwaiting,
  MOMENTE_LEVELS,
} from "./curriculum";
import { LESSONS } from "./content";

describe("curriculum skeleton", () => {
  it("has the 6 Momente volumes + Goethe B2 + Zahnmedizin + ergänzen", () => {
    const books = baseBooks();
    expect(books).toHaveLength(MOMENTE_LEVELS.length + 3);
    expect(momenteBooks()).toHaveLength(6);
    expect(books.find((b) => b.id === "goethe-b2")).toBeDefined();
    expect(books.find((b) => b.id === "zahnmedizin")).toBeDefined();
    expect(books.find((b) => b.id === "ergaenzen")).toBeDefined();
  });

  it("seeds the dental-German track with 13 specialized units + lesson shells (awaiting-source)", () => {
    const z = baseBooks().find((b) => b.id === "zahnmedizin")!;
    expect(z.isMomente).toBe(false);
    expect(z.level).toBe("fachsprache");
    expect(z.units).toHaveLength(13);
    expect(lessonCount(z)).toBeGreaterThan(0); // lesson shells present...
    expect(isAwaiting(z.meta)).toBe(true); // ...but content still awaiting source
    const unitIds = z.units.map((u) => u.id);
    expect(unitIds).toContain("zahnmedizin-anatomie");
    expect(unitIds).toContain("zahnmedizin-radiologie");
    expect(unitIds).toContain("zahnmedizin-notfaelle");
    expect(unitIds).toContain("zahnmedizin-fachkommunikation");
    expect(unitIds).toContain("zahnmedizin-praxisalltag");
    // every lesson shell has a title and awaiting-source verification
    for (const u of z.units) {
      for (const l of u.lessons) {
        expect(l.title).not.toBeNull();
        expect(l.meta.verification).toBe("awaiting-source");
      }
    }
  });

  it("gives every book a unique id", () => {
    const ids = listBooks().map((b) => b.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("seeds Momente volumes; A1.1, A1.2, A2.1 and A2.2 carry structure + original content, later volumes still bare", () => {
    // Volumes with an authored module/lesson structure from the official Hueber
    // ToC (A1.1, A1.2, A2.1, A2.2). Once a shell is filled the container flips to
    // original-supplementary; later volumes remain bare awaiting-source shells.
    const withStructure = new Set(["momente-a1-1", "momente-a1-2", "momente-a2-1", "momente-a2-2"]);
    for (const b of momenteBooks()) {
      if (withStructure.has(b.id)) {
        expect(b.meta.classification).toBe("original-supplementary");
        expect(lessonCount(b)).toBe(12);
      } else {
        expect(isAwaiting(b.meta)).toBe(true);
        expect(lessonCount(b)).toBe(0);
      }
    }
  });

  it("seeds Momente A1.1 with 4 modules + 12 official lesson titles (shells filled as content lands)", () => {
    const a11 = baseBooks().find((b) => b.id === "momente-a1-1")!;
    expect(a11.isMomente).toBe(true);
    expect(a11.level).toBe("A1.1");
    expect(a11.units.map((u) => u.id)).toEqual([
      "momente-a1-1-modul-1",
      "momente-a1-1-modul-2",
      "momente-a1-1-modul-3",
      "momente-a1-1-modul-4",
    ]);
    const lessons = a11.units.flatMap((u) => u.lessons);
    expect(lessons.map((l) => l.id)).toEqual(
      Array.from({ length: 12 }, (_, i) => `momente-a1-1-l${String(i + 1).padStart(2, "0")}`),
    );
    // exact official titles, verbatim and in order
    expect(lessons[0].title!.de).toBe("Ich heiße Miriam.");
    expect(lessons[2].title!.de).toBe("Das ist meine Schwester.");
    expect(lessons[8].title!.de).toBe("Ich mag Hamburger.");
    expect(lessons[11].title!.de).toBe("Im Frühling bin ich nach Hamburg gefahren.");
    // every lesson is titled and source-tagged; a filled shell carries original
    // content (never attributed to Hueber), an unfilled one stays awaiting-source.
    for (const l of lessons) {
      expect(l.title).not.toBeNull();
      expect(l.meta.edition).toContain("978-3-19-001791-1");
      if (l.content) {
        expect(l.meta.classification).toBe("original-supplementary");
        expect(l.meta.verification).toBe("unverified");
      } else {
        expect(l.meta.verification).toBe("awaiting-source");
      }
    }
    // Lektion 01 is authored and playable; it is NOT the book's original text
    const l01 = lessons[0];
    expect(l01.content).toBeTruthy();
    expect(l01.content!.wortschatz.length).toBeGreaterThanOrEqual(20);
    expect(l01.meta.classification).toBe("original-supplementary");
  });

  it("maps the 7 supplementary lessons into the ergänzen book as verified", () => {
    const erg = baseBooks().find((b) => b.id === "ergaenzen")!;
    expect(lessonCount(erg)).toBe(LESSONS.length);
    const allLessons = erg.units.flatMap((u) => u.lessons);
    for (const l of allLessons) {
      expect(l.meta.classification).toBe("original-supplementary");
      expect(l.meta.verification).toBe("verified");
      expect(l.supplementaryLessonId).toBeTruthy();
      expect(l.title).not.toBeNull();
    }
  });

  it("gives the Goethe B2 track the four skills + grammar + vocab units", () => {
    const b2 = baseBooks().find((b) => b.id === "goethe-b2")!;
    expect(b2.isMomente).toBe(false);
    expect(b2.units.map((u) => u.id)).toEqual([
      "goethe-b2-lesen",
      "goethe-b2-hoeren",
      "goethe-b2-schreiben",
      "goethe-b2-sprechen",
      "goethe-b2-grammatik",
      "goethe-b2-wortschatz",
    ]);
  });
});
