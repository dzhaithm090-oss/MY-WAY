/**
 * Content import + verification schema for the Deutsch Academy content manager.
 *
 * The user imports authorized lesson material as a structured JSON "content
 * pack"; this module validates it (pure, testable) and merges imported lessons
 * into the curriculum catalog. Nothing is invented here: imported lessons keep
 * the classification / verification the author set, so Momente-verified,
 * original and AI-generated material stay clearly distinguished.
 */

import {
  baseBooks,
  isAwaiting,
  type Book,
  type Classification,
  type VerificationStatus,
  type CurriculumLesson,
  type CurriculumUnit,
  type ContentMeta,
} from "./curriculum";
import type { Localized3 } from "./content";
import type { LessonContent } from "./lessonContent";

const CLASSIFICATIONS: Classification[] = [
  "verified-momente",
  "original-supplementary",
  "ai-generated",
  "awaiting-source",
];
const VERIFICATIONS: VerificationStatus[] = ["verified", "unverified", "awaiting-source"];

export interface ImportedLesson {
  id: string;
  bookId: string;
  unitId: string;
  unitTitle?: Localized3;
  order?: number;
  title: { de: string } & Localized3;
  classification: Classification;
  verification: VerificationStatus;
  sourceBook?: string;
  edition?: string;
  note?: string;
  /**
   * The full, typed lesson content the D2/D3 engine renders (4 languages).
   * When present and valid, the lesson becomes genuinely studiable; when
   * omitted, the lesson imports as structure/metadata only.
   */
  content?: LessonContent;
  /** Legacy opaque payload (kept for backward compatibility; prefer `content`). */
  sections?: Record<string, unknown>;
}

export interface ImportedLessonRecord extends ImportedLesson {
  updatedAt: string;
}

export interface ContentPack {
  version: 1;
  lessons: ImportedLesson[];
}

export interface ValidationResult {
  ok: boolean;
  errors: string[];
  pack?: ContentPack;
}

function knownBookIds(): Set<string> {
  return new Set(baseBooks().map((b) => b.id));
}

function isLocalized3(v: unknown): v is Localized3 {
  const o = v as Record<string, unknown> | null;
  return !!o && typeof o.ar === "string" && typeof o.fr === "string" && typeof o.en === "string";
}

/** {de} & Localized3 — a German line plus its three translations. */
function isExampleText(v: unknown): boolean {
  const o = v as Record<string, unknown> | null;
  return !!o && typeof o.de === "string" && isLocalized3(o);
}

function nonEmptyStr(v: unknown): boolean {
  return typeof v === "string" && v.trim().length > 0;
}

/** Validate the exercises of a section (uebungen / lektionstest). */
function validateExercises(raw: unknown, at: string, errors: string[]): void {
  if (!Array.isArray(raw)) {
    errors.push(`${at}: must be an array.`);
    return;
  }
  raw.forEach((e, i) => {
    const o = e as Record<string, unknown>;
    const a = `${at}[${i}]`;
    if (!nonEmptyStr(o.id)) errors.push(`${a}.id: required.`);
    if (!isLocalized3(o.prompt)) errors.push(`${a}.prompt: needs ar + fr + en.`);
    if (o.type === "mcq") {
      if (!Array.isArray(o.options) || o.options.length < 2) errors.push(`${a}.options: need ≥ 2.`);
      if (typeof o.correct !== "number") errors.push(`${a}.correct: index required.`);
    } else if (o.type === "fill") {
      if (!nonEmptyStr(o.answer)) errors.push(`${a}.answer: required.`);
    } else if (o.type === "match") {
      if (!Array.isArray(o.pairs) || o.pairs.length === 0) errors.push(`${a}.pairs: required.`);
      else (o.pairs as unknown[]).forEach((p, pi) => {
        const pr = p as Record<string, unknown>;
        if (!nonEmptyStr(pr.de) || !isLocalized3(pr.tr)) errors.push(`${a}.pairs[${pi}]: needs de + tr{ar,fr,en}.`);
      });
    } else {
      errors.push(`${a}.type: must be "mcq", "fill" or "match".`);
    }
  });
}

/**
 * Validate a rich lesson-content payload against the engine's shape, so an
 * imported lesson is only accepted if it can actually render in 4 languages.
 */
export function validateLessonContent(raw: unknown, at: string, errors: string[]): void {
  const c = raw as Record<string, unknown> | null;
  if (!c || typeof c !== "object") {
    errors.push(`${at}: must be an object.`);
    return;
  }

  if (!Array.isArray(c.lernziele) || c.lernziele.length === 0 || !c.lernziele.every(isLocalized3)) {
    errors.push(`${at}.lernziele: non-empty array of {ar,fr,en}.`);
  }

  if (!Array.isArray(c.wortschatz) || c.wortschatz.length === 0) {
    errors.push(`${at}.wortschatz: non-empty array.`);
  } else {
    (c.wortschatz as unknown[]).forEach((v, i) => {
      const o = v as Record<string, unknown>;
      if (!nonEmptyStr(o.de)) errors.push(`${at}.wortschatz[${i}].de: required.`);
      if (!isLocalized3(o.tr)) errors.push(`${at}.wortschatz[${i}].tr: needs ar + fr + en.`);
      if (!isExampleText(o.example)) errors.push(`${at}.wortschatz[${i}].example: needs de + ar + fr + en.`);
    });
  }

  if (!Array.isArray(c.grammatik)) {
    errors.push(`${at}.grammatik: array required (may be empty).`);
  } else {
    (c.grammatik as unknown[]).forEach((g, i) => {
      const o = g as Record<string, unknown>;
      if (!isLocalized3(o.title)) errors.push(`${at}.grammatik[${i}].title: needs ar + fr + en.`);
      if (!isLocalized3(o.explanation)) errors.push(`${at}.grammatik[${i}].explanation: needs ar + fr + en.`);
      if (!Array.isArray(o.examples)) errors.push(`${at}.grammatik[${i}].examples: array required.`);
    });
  }

  if (!Array.isArray(c.redemittel)) {
    errors.push(`${at}.redemittel: array required (may be empty).`);
  } else {
    (c.redemittel as unknown[]).forEach((r, i) => {
      const o = r as Record<string, unknown>;
      if (!nonEmptyStr(o.de) || !isLocalized3(o.tr)) errors.push(`${at}.redemittel[${i}]: needs de + tr{ar,fr,en}.`);
    });
  }

  if (!Array.isArray(c.dialog)) {
    errors.push(`${at}.dialog: array required (may be empty).`);
  } else {
    (c.dialog as unknown[]).forEach((d, i) => {
      const o = d as Record<string, unknown>;
      if (!nonEmptyStr(o.speaker) || !nonEmptyStr(o.de) || !isLocalized3(o.tr)) {
        errors.push(`${at}.dialog[${i}]: needs speaker + de + tr{ar,fr,en}.`);
      }
    });
  }

  const z = c.zusammenfassung as Record<string, unknown> | undefined;
  if (!z || !isLocalized3(z.overview) || !Array.isArray(z.vocab) || !Array.isArray(z.grammar) || !Array.isArray(z.expressions)) {
    errors.push(`${at}.zusammenfassung: needs overview{ar,fr,en} + vocab[] + grammar[] + expressions[].`);
  }

  if (c.wiederholung !== undefined) {
    const w = c.wiederholung as Record<string, unknown>;
    if (!isLocalized3(w.overview) || !Array.isArray(w.points) || !w.points.every(isExampleText)) {
      errors.push(`${at}.wiederholung (optional): needs overview{ar,fr,en} + points[] of {de,ar,fr,en}.`);
    }
  }

  validateExercises(c.uebungen, `${at}.uebungen`, errors);
  validateExercises(c.lektionstest, `${at}.lektionstest`, errors);
}

/** Validate an already-parsed object as a content pack. */
export function validateContentPack(raw: unknown): ValidationResult {
  const errors: string[] = [];
  const o = raw as Record<string, unknown> | null;

  if (!o || typeof o !== "object") {
    return { ok: false, errors: ["Pack must be a JSON object."] };
  }
  if (o.version !== 1) errors.push("Unsupported or missing `version` (expected 1).");
  if (!Array.isArray(o.lessons) || o.lessons.length === 0) {
    errors.push("`lessons` must be a non-empty array.");
    return { ok: false, errors };
  }

  const books = knownBookIds();
  const ids = new Set<string>();

  (o.lessons as unknown[]).forEach((rawLesson, i) => {
    const l = rawLesson as Record<string, unknown>;
    const at = `lessons[${i}]`;
    if (typeof l.id !== "string" || !l.id.trim()) errors.push(`${at}: missing \`id\`.`);
    else if (ids.has(l.id)) errors.push(`${at}: duplicate id "${l.id}".`);
    else ids.add(l.id);

    if (typeof l.bookId !== "string" || !books.has(l.bookId)) {
      errors.push(`${at}: \`bookId\` must be one of: ${[...books].join(", ")}.`);
    }
    if (typeof l.unitId !== "string" || !l.unitId.trim()) errors.push(`${at}: missing \`unitId\`.`);

    const title = l.title as Record<string, unknown> | undefined;
    if (!title || typeof title.de !== "string" || !isLocalized3(title)) {
      errors.push(`${at}: \`title\` needs de + ar + fr + en strings.`);
    }
    if (!CLASSIFICATIONS.includes(l.classification as Classification)) {
      errors.push(`${at}: \`classification\` must be one of: ${CLASSIFICATIONS.join(", ")}.`);
    }
    if (!VERIFICATIONS.includes(l.verification as VerificationStatus)) {
      errors.push(`${at}: \`verification\` must be one of: ${VERIFICATIONS.join(", ")}.`);
    }
    if (l.unitTitle !== undefined && !isLocalized3(l.unitTitle)) {
      errors.push(`${at}: \`unitTitle\` (optional) needs ar + fr + en strings.`);
    }
    if (l.content !== undefined) {
      validateLessonContent(l.content, `${at}.content`, errors);
    }
  });

  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, errors: [], pack: o as unknown as ContentPack };
}

/** Parse a JSON string then validate it. */
export function parseContentPack(text: string): ValidationResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, errors: ["Invalid JSON."] };
  }
  return validateContentPack(parsed);
}

/** Merge imported lessons into the base curriculum, returning a fresh catalog. */
export function buildCatalog(imported: ImportedLesson[]): Book[] {
  const books = baseBooks();
  const byBook = new Map<string, ImportedLesson[]>();
  for (const l of imported) {
    const list = byBook.get(l.bookId) ?? [];
    list.push(l);
    byBook.set(l.bookId, list);
  }

  for (const book of books) {
    const adds = byBook.get(book.id);
    if (!adds || adds.length === 0) continue;

    const unitById = new Map<string, CurriculumUnit>(book.units.map((u) => [u.id, u]));

    adds
      .slice()
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .forEach((l) => {
        let unit = unitById.get(l.unitId);
        if (!unit) {
          const unitMeta: ContentMeta = {
            sourceBook: l.sourceBook ?? book.meta.sourceBook,
            edition: l.edition ?? book.meta.edition,
            level: book.level,
            unit: l.unitId,
            classification: l.classification,
            verification: l.verification,
          };
          unit = {
            id: l.unitId,
            bookId: book.id,
            order: book.units.length,
            title: l.unitTitle ?? null,
            lessons: [],
            meta: unitMeta,
          };
          unitById.set(l.unitId, unit);
          book.units.push(unit);
        }
        const meta: ContentMeta = {
          sourceBook: l.sourceBook ?? book.meta.sourceBook,
          edition: l.edition ?? book.meta.edition,
          level: book.level,
          unit: l.unitId,
          lesson: l.id,
          classification: l.classification,
          verification: l.verification,
          note: l.note,
        };
        const lesson: CurriculumLesson = {
          id: l.id,
          bookId: book.id,
          unitId: l.unitId,
          order: l.order ?? unit.lessons.length,
          title: l.title,
          meta,
          content: l.content,
        };
        // Duplicate detection: a lesson id already present in the unit (an
        // existing shell, or a re-import) is REPLACED, never duplicated — so
        // re-importing or updating a lesson keeps exactly one entry.
        const existingIdx = unit.lessons.findIndex((x) => x.id === l.id);
        if (existingIdx >= 0) unit.lessons[existingIdx] = lesson;
        else unit.lessons.push(lesson);
      });

    // Book now holds imported content: lift it out of pure "awaiting-source".
    if (isAwaiting(book.meta)) {
      const anyVerified = adds.some((l) => l.verification === "verified");
      book.meta = {
        ...book.meta,
        classification: anyVerified ? "verified-momente" : book.meta.classification,
        verification: anyVerified ? "verified" : "unverified",
      };
    }
  }

  return books;
}

/**
 * A minimal, VALID example pack for the "download template" action. It is
 * deliberately labelled `original-supplementary` with neutral demo words — it
 * is a SHAPE GUIDE, not Hueber content. When importing licensed Momente, the
 * author replaces the title/content and sets `classification: verified-momente`.
 * Imported as-is it produces one genuinely studiable demo lesson in A1.1.
 */
export function sampleContentPack(): ContentPack {
  return {
    version: 1,
    lessons: [
      {
        id: "momente-a1-1-demo",
        bookId: "momente-a1-1",
        unitId: "modul-1",
        unitTitle: { ar: "الوحدة 1", fr: "Module 1", en: "Module 1" },
        order: 0,
        title: { de: "Beispiel-Lektion (Vorlage)", ar: "درس تجريبي (قالب)", fr: "Leçon d'exemple (modèle)", en: "Demo lesson (template)" },
        classification: "original-supplementary",
        verification: "unverified",
        sourceBook: "MY WAY – Import-Vorlage",
        note: "Template demo content — replace with licensed source material.",
        content: {
          lernziele: [
            { ar: "التعرّف على بنية الدرس المستورَد.", fr: "Découvrir la structure d'une leçon importée.", en: "Learn the structure of an imported lesson." },
          ],
          wortschatz: [
            { de: "Haus", article: "das", plural: "Häuser", tr: { ar: "البيت", fr: "la maison", en: "the house" }, example: { de: "Das Haus ist groß.", ar: "البيت كبير.", fr: "La maison est grande.", en: "The house is big." } },
            { de: "Tisch", article: "der", plural: "Tische", tr: { ar: "الطاولة", fr: "la table", en: "the table" }, example: { de: "Der Tisch ist neu.", ar: "الطاولة جديدة.", fr: "La table est neuve.", en: "The table is new." } },
          ],
          grammatik: [
            {
              title: { ar: "أداة التعريف المعرّفة", fr: "L'article défini", en: "The definite article" },
              explanation: { ar: "der (مذكّر) / die (مؤنّث) / das (محايد).", fr: "der (m) / die (f) / das (n).", en: "der (m) / die (f) / das (n)." },
              examples: [{ de: "Das Haus ist groß.", ar: "البيت كبير.", fr: "La maison est grande.", en: "The house is big." }],
            },
          ],
          redemittel: [
            { de: "Guten Tag!", tr: { ar: "طاب يومك!", fr: "Bonjour !", en: "Good day!" } },
          ],
          dialog: [
            { speaker: "A", de: "Guten Tag!", tr: { ar: "طاب يومك!", fr: "Bonjour !", en: "Good day!" } },
            { speaker: "B", de: "Hallo! Wie geht es Ihnen?", tr: { ar: "مرحباً! كيف حالك؟", fr: "Bonjour ! Comment allez-vous ?", en: "Hello! How are you?" } },
          ],
          zusammenfassung: {
            overview: { ar: "مفردات وأداة التعريف وتحية بسيطة.", fr: "Vocabulaire, article défini et salutation simple.", en: "Vocabulary, the definite article and a simple greeting." },
            vocab: ["das Haus", "der Tisch"],
            grammar: [{ ar: "der / die / das", fr: "der / die / das", en: "der / die / das" }],
            expressions: ["Guten Tag!"],
          },
          uebungen: [
            { id: "demo-ex1", type: "mcq", prompt: { ar: "اختر الأداة الصحيحة.", fr: "Choisissez le bon article.", en: "Choose the correct article." }, question: "___ Haus", options: ["der", "die", "das"], correct: 2 },
          ],
          lektionstest: [
            { id: "demo-t1", type: "mcq", prompt: { ar: "الأداة الصحيحة؟", fr: "Le bon article ?", en: "Correct article?" }, question: "___ Tisch", options: ["der", "die", "das"], correct: 0 },
          ],
        },
      },
    ],
  };
}
