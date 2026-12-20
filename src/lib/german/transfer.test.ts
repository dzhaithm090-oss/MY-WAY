import { describe, it, expect } from "vitest";
import {
  buildContentExport,
  buildFullBackup,
  validateBackup,
  diffLessons,
  lessonContentEqual,
  lessonsToWrite,
  mergeNewer,
  mergeUnion,
  BACKUP_SCHEMA,
  type GermanProgressBundle,
} from "./transfer";
import type { ImportedLesson, ImportedLessonRecord } from "./importSchema";

const lesson: ImportedLesson = {
  id: "momente-a1-1-u1-l1",
  bookId: "momente-a1-1",
  unitId: "modul-1",
  order: 0,
  title: { de: "Begrüßung", ar: "التحية", fr: "Salutation", en: "Greeting" },
  classification: "original-supplementary",
  verification: "unverified",
  content: {
    lernziele: [{ ar: "a", fr: "a", en: "a" }],
    wortschatz: [
      { de: "Haus", tr: { ar: "البيت", fr: "la maison", en: "the house" }, example: { de: "Das Haus.", ar: "a", fr: "a", en: "a" } },
    ],
    grammatik: [{ title: { ar: "a", fr: "a", en: "a" }, explanation: { ar: "a", fr: "a", en: "a" }, examples: [] }],
    redemittel: [{ de: "Hallo!", tr: { ar: "a", fr: "a", en: "a" } }],
    dialog: [{ speaker: "A", de: "Hallo!", tr: { ar: "a", fr: "a", en: "a" } }],
    zusammenfassung: { overview: { ar: "a", fr: "a", en: "a" }, vocab: [], grammar: [], expressions: [] },
    uebungen: [{ id: "u1", type: "mcq", prompt: { ar: "a", fr: "a", en: "a" }, options: ["a", "b"], correct: 1 }],
    lektionstest: [{ id: "t1", type: "mcq", prompt: { ar: "a", fr: "a", en: "a" }, options: ["a", "b"], correct: 0 }],
  },
};
const record: ImportedLessonRecord = { ...lesson, updatedAt: "2026-01-01T00:00:00.000Z" };

const emptyProgress: GermanProgressBundle = {
  lessonProgress: [],
  vocabProgress: [],
  testResults: [],
  mistakes: [],
  notes: [],
};

describe("export builders", () => {
  it("buildContentExport strips updatedAt and is a v1 pack", () => {
    const pack = buildContentExport([record]);
    expect(pack.version).toBe(1);
    expect(pack.lessons).toHaveLength(1);
    expect("updatedAt" in pack.lessons[0]).toBe(false);
  });

  it("buildFullBackup wraps content + progress", () => {
    const b = buildFullBackup([record], emptyProgress, "2026-02-02T00:00:00.000Z");
    expect(b.schema).toBe(BACKUP_SCHEMA);
    expect(b.version).toBe(1);
    expect(b.content).toHaveLength(1);
    expect(b.progress).toBe(emptyProgress);
  });
});

describe("validateBackup", () => {
  it("accepts a well-formed backup", () => {
    const b = buildFullBackup([record], emptyProgress, "x");
    expect(validateBackup(b).ok).toBe(true);
  });

  it("rejects a wrong schema or version", () => {
    expect(validateBackup({ schema: "nope", version: 1, content: [] }).ok).toBe(false);
    expect(validateBackup({ schema: BACKUP_SCHEMA, version: 2, content: [] }).ok).toBe(false);
  });

  it("rejects invalid content via the pack validator", () => {
    const bad = { schema: BACKUP_SCHEMA, version: 1, content: [{ ...lesson, bookId: "nope" }] };
    expect(validateBackup(bad).ok).toBe(false);
  });

  it("rejects a progress record without an id", () => {
    const bad = {
      schema: BACKUP_SCHEMA,
      version: 1,
      content: [],
      progress: { ...emptyProgress, notes: [{ scope: "x", text: "y" }] },
    };
    expect(validateBackup(bad).ok).toBe(false);
  });

  it("accepts content-only (empty content allowed in a backup)", () => {
    expect(validateBackup({ schema: BACKUP_SCHEMA, version: 1, content: [] }).ok).toBe(true);
  });
});

describe("diffLessons & conflict policy", () => {
  it("classifies new / identical / conflict", () => {
    const identical = diffLessons([lesson], [record]); // same content, record just has updatedAt
    expect(identical[0].status).toBe("identical");

    const neu = diffLessons([lesson], []);
    expect(neu[0].status).toBe("new");

    const changed: ImportedLesson = { ...lesson, title: { ...lesson.title, de: "Anders" } };
    const conflict = diffLessons([changed], [record]);
    expect(conflict[0].status).toBe("conflict");
  });

  it("lessonContentEqual ignores updatedAt", () => {
    expect(lessonContentEqual(lesson, record)).toBe(true);
  });

  it("lessonsToWrite: new always, conflict only on explicit replace", () => {
    const changed: ImportedLesson = { ...lesson, title: { ...lesson.title, de: "Anders" } };
    const diff = diffLessons([changed], [record]);
    expect(lessonsToWrite(diff, {})).toHaveLength(0); // default keep
    expect(lessonsToWrite(diff, { [changed.id]: "replace" })).toHaveLength(1);
  });
});

describe("mergeNewer (updatedAt conflicts)", () => {
  const E = (id: string, updatedAt?: string, v = "old") => ({ id, updatedAt, v });

  it("adds incoming-only records", () => {
    const { merged, toPut } = mergeNewer([E("a", "1")], [E("b", "1")]);
    expect(merged).toHaveLength(2);
    expect(toPut.map((x) => x.id)).toEqual(["b"]);
  });

  it("takes the strictly-newer incoming", () => {
    const { toPut } = mergeNewer([E("a", "2026-01-01", "old")], [E("a", "2026-06-01", "new")]);
    expect(toPut).toHaveLength(1);
    expect(toPut[0].v).toBe("new");
  });

  it("keeps existing on equal updatedAt", () => {
    const { toPut } = mergeNewer([E("a", "2026-01-01", "old")], [E("a", "2026-01-01", "new")]);
    expect(toPut).toHaveLength(0);
  });

  it("keeps existing when incoming has no updatedAt", () => {
    const { toPut } = mergeNewer([E("a", "2026-01-01", "old")], [E("a", undefined, "new")]);
    expect(toPut).toHaveLength(0);
  });

  it("takes incoming when only incoming has a timestamp", () => {
    const { toPut } = mergeNewer([E("a", undefined, "old")], [E("a", "2026-01-01", "new")]);
    expect(toPut).toHaveLength(1);
    expect(toPut[0].v).toBe("new");
  });

  it("keeps existing when both lack updatedAt", () => {
    const { toPut } = mergeNewer([E("a", undefined, "old")], [E("a", undefined, "new")]);
    expect(toPut).toHaveLength(0);
  });
});

describe("mergeUnion (append-only, no updatedAt)", () => {
  it("adds only ids not already present", () => {
    const { merged, toPut } = mergeUnion([{ id: "a" }], [{ id: "a" }, { id: "b" }]);
    expect(toPut.map((x) => x.id)).toEqual(["b"]);
    expect(merged).toHaveLength(2);
  });
});
