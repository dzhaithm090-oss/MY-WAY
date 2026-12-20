/**
 * Rich lesson content for curriculum lessons (D2) — the data the lesson
 * display engine renders. German is the learning language and never changes;
 * `ar/fr/en` are selectable explanation/translation languages.
 *
 * CLASSIFICATION: everything here is ORIGINAL, MA-VIE-authored supplementary
 * content, NOT reproduced from Hueber Momente or any official exam. It is
 * labelled `original-supplementary` and awaits the learner's review.
 */

import type { Article, Localized3 } from "./content";
import { MOMENTE_A11_CONTENT } from "./momenteA11";
import { MOMENTE_A12_CONTENT } from "./momenteA12";
import { MOMENTE_A21_CONTENT } from "./momenteA21";
import { MOMENTE_A22_CONTENT } from "./momenteA22";

export type T3 = Localized3; // { ar; fr; en }
export type ExampleText = { de: string } & T3;

export interface CVocab {
  de: string;
  article?: Article;
  plural?: string;
  tr: T3;
  example: ExampleText;
  category?: T3;
}

export interface CGrammarTable {
  headers: string[];
  rows: string[][];
}
export interface CMistake {
  wrong: string;
  right: string;
  note: T3;
}
export interface CGrammar {
  title: T3;
  explanation: T3;
  table?: CGrammarTable;
  examples: ExampleText[];
  mistakes?: CMistake[];
}

export interface CLine {
  speaker: string;
  de: string;
  tr: T3;
}
export interface CExpr {
  de: string;
  tr: T3;
}
export interface CQA {
  q: ExampleText;
  a: ExampleText;
}
export interface CListening {
  lines: CLine[];
  questions?: CQA[];
  speaking?: ExampleText[];
}
export interface CReading {
  text: string;
  textTr: T3;
  questions: CQA[];
  writingPrompt?: T3;
}
export interface CSummary {
  overview: T3;
  vocab: string[];
  grammar: T3[];
  expressions: string[];
}

/** Optional "Wiederholung" (recap) section: a short overview + review points. */
export interface CWiederholung {
  overview: T3;
  points: ExampleText[];
}

export interface CExercise {
  id: string;
  type: "mcq" | "fill" | "match";
  prompt: T3;
  /** mcq/fill: the German sentence or question (fill may contain "___"). */
  question?: string;
  options?: string[];
  correct?: number;
  /** fill: expected answer (German, case-insensitive compare). */
  answer?: string;
  /** match: German term ↔ its translation. */
  pairs?: { de: string; tr: T3 }[];
}

export interface CClinicalCase {
  title: T3;
  scenario: ExampleText;
  dialog?: CLine[];
}

export interface LessonContent {
  lernziele: T3[];
  wortschatz: CVocab[];
  grammatik: CGrammar[];
  redemittel: CExpr[];
  dialog: CLine[];
  hoerenSprechen?: CListening;
  lesenSchreiben?: CReading;
  zusammenfassung: CSummary;
  /** Optional recap of the lesson / preceding material. */
  wiederholung?: CWiederholung;
  uebungen: CExercise[];
  lektionstest: CExercise[];
  klinischerFall?: CClinicalCase;
}

/* ----------------- Sample lesson: Der Mund und die Zähne ---------------- */

const DER_MUND_UND_DIE_ZAEHNE: LessonContent = {
  lernziele: [
    { ar: "تسمية أجزاء الفم والأسنان بالألمانية.", fr: "Nommer les parties de la bouche et des dents en allemand.", en: "Name the parts of the mouth and teeth in German." },
    { ar: "استخدام أداة التعريف والجمع الصحيحين لمصطلحات الفم.", fr: "Utiliser le bon article et le pluriel des termes buccaux.", en: "Use the correct article and plural for mouth terms." },
    { ar: "فهم جُمل بسيطة أثناء فحص الفم.", fr: "Comprendre des phrases simples lors de l'examen buccal.", en: "Understand simple sentences during an oral examination." },
  ],
  wortschatz: [
    { de: "Mund", article: "der", plural: "Münder", tr: { ar: "الفم", fr: "la bouche", en: "the mouth" }, example: { de: "Bitte öffnen Sie den Mund.", ar: "افتح فمك من فضلك.", fr: "Ouvrez la bouche, s'il vous plaît.", en: "Please open your mouth." } },
    { de: "Zahn", article: "der", plural: "Zähne", tr: { ar: "السنّ", fr: "la dent", en: "the tooth" }, example: { de: "Der Zahn tut weh.", ar: "السنّ يؤلم.", fr: "La dent fait mal.", en: "The tooth hurts." } },
    { de: "Zahnfleisch", article: "das", tr: { ar: "اللثة", fr: "la gencive", en: "the gum" }, example: { de: "Das Zahnfleisch ist entzündet.", ar: "اللثة ملتهبة.", fr: "La gencive est enflammée.", en: "The gum is inflamed." } },
    { de: "Kiefer", article: "der", plural: "Kiefer", tr: { ar: "الفكّ", fr: "la mâchoire", en: "the jaw" }, example: { de: "Der obere Kiefer heißt Oberkiefer.", ar: "الفكّ العلوي يُسمّى Oberkiefer.", fr: "La mâchoire supérieure s'appelle Oberkiefer.", en: "The upper jaw is called Oberkiefer." } },
    { de: "Zunge", article: "die", plural: "Zungen", tr: { ar: "اللسان", fr: "la langue", en: "the tongue" }, example: { de: "Die Zunge hilft beim Sprechen.", ar: "اللسان يساعد على الكلام.", fr: "La langue aide à parler.", en: "The tongue helps with speaking." } },
    { de: "Gaumen", article: "der", plural: "Gaumen", tr: { ar: "سقف الفم (الحنك)", fr: "le palais", en: "the palate" }, example: { de: "Der Gaumen ist oben im Mund.", ar: "الحنك في أعلى الفم.", fr: "Le palais est en haut de la bouche.", en: "The palate is at the top of the mouth." } },
    { de: "Lippe", article: "die", plural: "Lippen", tr: { ar: "الشفة", fr: "la lèvre", en: "the lip" }, example: { de: "Die Lippen sind trocken.", ar: "الشفتان جافّتان.", fr: "Les lèvres sont sèches.", en: "The lips are dry." } },
    { de: "Wange", article: "die", plural: "Wangen", tr: { ar: "الخدّ", fr: "la joue", en: "the cheek" }, example: { de: "Die Wange ist geschwollen.", ar: "الخدّ منتفخ.", fr: "La joue est gonflée.", en: "The cheek is swollen." } },
    { de: "Speichel", article: "der", tr: { ar: "اللعاب", fr: "la salive", en: "saliva" }, example: { de: "Der Speichel schützt die Zähne.", ar: "اللعاب يحمي الأسنان.", fr: "La salive protège les dents.", en: "Saliva protects the teeth." } },
    { de: "Backenzahn", article: "der", plural: "Backenzähne", tr: { ar: "الضرس", fr: "la molaire", en: "the molar" }, example: { de: "Der Backenzahn ist hinten.", ar: "الضرس في الخلف.", fr: "La molaire est à l'arrière.", en: "The molar is at the back." } },
  ],
  grammatik: [
    {
      title: { ar: "أداة التعريف والجمع للأسماء", fr: "Article défini et pluriel des noms", en: "Definite article & plural of nouns" },
      explanation: {
        ar: "لكل اسم ألماني جنس: مذكّر (der) أو مؤنّث (die) أو محايد (das). في الجمع تصبح الأداة دائماً «die». احفظ الاسم مع أداته وجمعه معاً.",
        fr: "Chaque nom allemand a un genre : masculin (der), féminin (die) ou neutre (das). Au pluriel, l'article est toujours « die ». Mémorisez le nom avec son article et son pluriel.",
        en: "Every German noun has a gender: masculine (der), feminine (die) or neuter (das). In the plural the article is always “die”. Learn each noun with its article and plural.",
      },
      table: {
        headers: ["Genus", "Artikel", "Beispiel"],
        rows: [
          ["maskulin", "der", "der Zahn"],
          ["feminin", "die", "die Zunge"],
          ["neutral", "das", "das Zahnfleisch"],
          ["Plural", "die", "die Zähne"],
        ],
      },
      examples: [
        { de: "Der Zahn tut weh.", ar: "السنّ يؤلم.", fr: "La dent fait mal.", en: "The tooth hurts." },
        { de: "Die Zähne sind gesund.", ar: "الأسنان سليمة.", fr: "Les dents sont saines.", en: "The teeth are healthy." },
      ],
      mistakes: [
        { wrong: "die Zahn", right: "der Zahn", note: { ar: "«Zahn» مذكّر، فالأداة der.", fr: "« Zahn » est masculin → der.", en: "“Zahn” is masculine → der." } },
        { wrong: "der Zunge", right: "die Zunge", note: { ar: "«Zunge» مؤنّث، فالأداة die.", fr: "« Zunge » est féminin → die.", en: "“Zunge” is feminine → die." } },
      ],
    },
  ],
  redemittel: [
    { de: "Bitte öffnen Sie den Mund.", tr: { ar: "افتح فمك من فضلك.", fr: "Ouvrez la bouche, s'il vous plaît.", en: "Please open your mouth." } },
    { de: "Wo tut es weh?", tr: { ar: "أين يؤلمك؟", fr: "Où avez-vous mal ?", en: "Where does it hurt?" } },
    { de: "Zeigen Sie mir den Zahn.", tr: { ar: "أرني السنّ.", fr: "Montrez-moi la dent.", en: "Show me the tooth." } },
  ],
  dialog: [
    { speaker: "Zahnärztin", de: "Guten Tag! Bitte öffnen Sie den Mund.", tr: { ar: "يومك سعيد! افتح فمك من فضلك.", fr: "Bonjour ! Ouvrez la bouche, s'il vous plaît.", en: "Hello! Please open your mouth." } },
    { speaker: "Patient", de: "Hier, dieser Zahn tut weh.", tr: { ar: "هنا، هذا السنّ يؤلمني.", fr: "Ici, cette dent me fait mal.", en: "Here, this tooth hurts." } },
    { speaker: "Zahnärztin", de: "Welcher Zahn? Oben oder unten?", tr: { ar: "أيّ سنّ؟ في الأعلى أم الأسفل؟", fr: "Quelle dent ? En haut ou en bas ?", en: "Which tooth? Upper or lower?" } },
    { speaker: "Patient", de: "Oben, der Backenzahn.", tr: { ar: "في الأعلى، الضرس.", fr: "En haut, la molaire.", en: "Upper, the molar." } },
    { speaker: "Zahnärztin", de: "Ich sehe. Das Zahnfleisch ist auch entzündet.", tr: { ar: "أرى. اللثة ملتهبة أيضاً.", fr: "Je vois. La gencive est aussi enflammée.", en: "I see. The gum is inflamed too." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Zahnärztin", de: "Bitte öffnen Sie den Mund und zeigen Sie mir den Zahn.", tr: { ar: "افتح فمك وأرني السنّ.", fr: "Ouvrez la bouche et montrez-moi la dent.", en: "Open your mouth and show me the tooth." } },
    ],
    questions: [
      { q: { de: "Welcher Zahn tut weh?", ar: "أيّ سنّ يؤلم؟", fr: "Quelle dent fait mal ?", en: "Which tooth hurts?" }, a: { de: "Der obere Backenzahn.", ar: "الضرس العلوي.", fr: "La molaire supérieure.", en: "The upper molar." } },
    ],
    speaking: [
      { de: "Bitte öffnen Sie den Mund.", ar: "كرّر: افتح فمك من فضلك.", fr: "Répétez : ouvrez la bouche.", en: "Repeat: please open your mouth." },
      { de: "Wo tut es weh?", ar: "كرّر: أين يؤلمك؟", fr: "Répétez : où avez-vous mal ?", en: "Repeat: where does it hurt?" },
    ],
  },
  lesenSchreiben: {
    text: "Der Mund ist wichtig für das Essen und das Sprechen. Im Mund sind die Zähne, die Zunge und das Zahnfleisch. Der Zahnarzt untersucht den Mund und die Zähne.",
    textTr: {
      ar: "الفم مهمّ للأكل والكلام. في الفم توجد الأسنان واللسان واللثة. يفحص طبيب الأسنان الفم والأسنان.",
      fr: "La bouche est importante pour manger et parler. Dans la bouche se trouvent les dents, la langue et la gencive. Le dentiste examine la bouche et les dents.",
      en: "The mouth is important for eating and speaking. In the mouth are the teeth, the tongue and the gum. The dentist examines the mouth and the teeth.",
    },
    questions: [
      { q: { de: "Was ist im Mund?", ar: "ماذا يوجد في الفم؟", fr: "Qu'y a-t-il dans la bouche ?", en: "What is in the mouth?" }, a: { de: "Die Zähne, die Zunge und das Zahnfleisch.", ar: "الأسنان واللسان واللثة.", fr: "Les dents, la langue et la gencive.", en: "The teeth, the tongue and the gum." } },
      { q: { de: "Wer untersucht den Mund?", ar: "من يفحص الفم؟", fr: "Qui examine la bouche ?", en: "Who examines the mouth?" }, a: { de: "Der Zahnarzt.", ar: "طبيب الأسنان.", fr: "Le dentiste.", en: "The dentist." } },
    ],
    writingPrompt: { ar: "اكتب 3 جُمل تصف فيها آخر زيارة لطبيب الأسنان.", fr: "Écrivez 3 phrases décrivant votre dernière visite chez le dentiste.", en: "Write 3 sentences describing your last dental visit." },
  },
  zusammenfassung: {
    overview: {
      ar: "في هذا الدرس تعلّمت أجزاء الفم والأسنان بالألمانية مع أدوات التعريف والجمع، وبعض العبارات المستخدمة أثناء الفحص.",
      fr: "Dans cette leçon, vous avez appris les parties de la bouche et des dents avec leurs articles et pluriels, et quelques expressions d'examen.",
      en: "In this lesson you learned the parts of the mouth and teeth with their articles and plurals, and some examination phrases.",
    },
    vocab: ["der Mund", "der Zahn", "das Zahnfleisch", "der Kiefer", "die Zunge", "der Gaumen", "die Lippe", "die Wange", "der Speichel", "der Backenzahn"],
    grammar: [
      { ar: "der (مذكّر) / die (مؤنّث) / das (محايد)؛ الجمع دائماً die.", fr: "der (m) / die (f) / das (n) ; pluriel toujours die.", en: "der (m) / die (f) / das (n); plural always die." },
    ],
    expressions: ["Bitte öffnen Sie den Mund.", "Wo tut es weh?", "Zeigen Sie mir den Zahn."],
  },
  uebungen: [
    { id: "ex1", type: "mcq", prompt: { ar: "اختر الأداة الصحيحة.", fr: "Choisissez le bon article.", en: "Choose the correct article." }, question: "___ Zunge", options: ["der", "die", "das"], correct: 1 },
    { id: "ex2", type: "fill", prompt: { ar: "املأ الفراغ بالكلمة الناقصة.", fr: "Complétez la phrase.", en: "Fill in the blank." }, question: "Bitte öffnen Sie den ___.", answer: "Mund" },
    {
      id: "ex3",
      type: "match",
      prompt: { ar: "طابِق الكلمة مع ترجمتها.", fr: "Associez le mot à sa traduction.", en: "Match the word to its translation." },
      pairs: [
        { de: "der Zahn", tr: { ar: "السنّ", fr: "la dent", en: "the tooth" } },
        { de: "die Zunge", tr: { ar: "اللسان", fr: "la langue", en: "the tongue" } },
        { de: "das Zahnfleisch", tr: { ar: "اللثة", fr: "la gencive", en: "the gum" } },
      ],
    },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "الأداة الصحيحة؟", fr: "Le bon article ?", en: "Correct article?" }, question: "___ Zahn", options: ["der", "die", "das"], correct: 0 },
    { id: "t2", type: "mcq", prompt: { ar: "ما معنى das Zahnfleisch؟", fr: "Que signifie das Zahnfleisch ?", en: "What does das Zahnfleisch mean?" }, question: "das Zahnfleisch", options: ["اللثة / la gencive / the gum", "اللسان / la langue / the tongue", "الشفة / la lèvre / the lip"], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "أكمل الجملة.", fr: "Complétez.", en: "Complete." }, question: "Der ___ tut weh. (molar)", answer: "Backenzahn" },
    { id: "t4", type: "mcq", prompt: { ar: "جمع der Zahn؟", fr: "Pluriel de der Zahn ?", en: "Plural of der Zahn?" }, question: "der Zahn →", options: ["die Zähne", "die Zahnen", "die Zähner"], correct: 0 },
  ],
};

/* ------------------------------ Registry ------------------------------ */

/** Authored lesson content, keyed by curriculum lesson id. */
export const LESSON_CONTENT: Record<string, LessonContent> = {
  ...MOMENTE_A11_CONTENT,
  ...MOMENTE_A12_CONTENT,
  ...MOMENTE_A21_CONTENT,
  ...MOMENTE_A22_CONTENT,
  "zahnmedizin-anatomie-mund": DER_MUND_UND_DIE_ZAEHNE,
};

export function getLessonContent(lessonId: string): LessonContent | undefined {
  return LESSON_CONTENT[lessonId];
}

export function hasLessonContent(lessonId: string): boolean {
  return lessonId in LESSON_CONTENT;
}

export function lessonContentIds(): string[] {
  return Object.keys(LESSON_CONTENT);
}
