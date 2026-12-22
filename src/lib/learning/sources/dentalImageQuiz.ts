/**
 * Dental image-quiz items — ORIGINAL assets only.
 *
 * These use Unicode emoji (original visual assets, no licensing issue) and
 * FACTUAL anatomy / FDI tooth-numbering knowledge. No real patient images, no
 * fabricated radiographic findings. Real radiographs / clinical photographs
 * would require a licensed source and can be added later via `imageUrl`
 * (see README); until then this covers identification and numbering only.
 */
import type { ExpLocale } from "../types";

type Tri = { fr: string; ar: string; en: string };

interface ImageQuizItemRaw {
  id: string;
  group: string;
  emoji?: string;
  imageUrl?: string;
  stem: Tri;
  options: { text: Tri; correct: boolean }[];
  explanation?: Tri;
}

export interface ImageQuizItem {
  id: string;
  group: string;
  emoji?: string;
  imageUrl?: string;
  stem: string;
  options: { text: string; correct: boolean }[];
  explanation?: string;
}

const ITEMS: ImageQuizItemRaw[] = [
  {
    id: "anatomy-tooth",
    group: "Anatomie",
    emoji: "🦷",
    stem: { fr: "Quel organe est représenté ?", ar: "ما العضو الممثَّل؟", en: "Which organ is shown?" },
    options: [
      { text: { fr: "Une dent", ar: "سنّ", en: "A tooth" }, correct: true },
      { text: { fr: "Un os long", ar: "عظم طويل", en: "A long bone" }, correct: false },
      { text: { fr: "Une articulation", ar: "مفصل", en: "A joint" }, correct: false },
    ],
  },
  {
    id: "fdi-36",
    group: "Numérotation FDI",
    emoji: "🔢",
    stem: {
      fr: "Système FDI : à quel quadrant appartient la dent 36 ?",
      ar: "نظام FDI: إلى أيّ ربع تنتمي السنّ 36؟",
      en: "FDI system: which quadrant does tooth 36 belong to?",
    },
    options: [
      { text: { fr: "Inférieur gauche (Q3)", ar: "السفلي الأيسر (Q3)", en: "Lower left (Q3)" }, correct: true },
      { text: { fr: "Supérieur droit (Q1)", ar: "العلوي الأيمن (Q1)", en: "Upper right (Q1)" }, correct: false },
      { text: { fr: "Supérieur gauche (Q2)", ar: "العلوي الأيسر (Q2)", en: "Upper left (Q2)" }, correct: false },
      { text: { fr: "Inférieur droit (Q4)", ar: "السفلي الأيمن (Q4)", en: "Lower right (Q4)" }, correct: false },
    ],
    explanation: {
      fr: "Le premier chiffre (3) désigne le quadrant inférieur gauche ; le second (6) la première molaire.",
      ar: "الرقم الأول (3) يدلّ على الربع السفلي الأيسر، والثاني (6) على الرحى الأولى.",
      en: "The first digit (3) is the lower-left quadrant; the second (6) is the first molar.",
    },
  },
  {
    id: "fdi-11",
    group: "Numérotation FDI",
    emoji: "🔢",
    stem: { fr: "Quelle est la dent 11 (FDI) ?", ar: "ما هي السنّ 11 (FDI)؟", en: "What is tooth 11 (FDI)?" },
    options: [
      { text: { fr: "Incisive centrale sup. droite", ar: "القاطعة المركزية العلوية اليمنى", en: "Upper right central incisor" }, correct: true },
      { text: { fr: "Canine sup. gauche", ar: "الناب العلوي الأيسر", en: "Upper left canine" }, correct: false },
      { text: { fr: "Incisive centrale inf. gauche", ar: "القاطعة المركزية السفلية اليسرى", en: "Lower left central incisor" }, correct: false },
    ],
  },
  {
    id: "count-primary",
    group: "Anatomie",
    emoji: "👶",
    stem: {
      fr: "Combien de dents compte une denture temporaire complète ?",
      ar: "كم عدد الأسنان في الأسنان اللبنية الكاملة؟",
      en: "How many teeth are in a complete primary dentition?",
    },
    options: [
      { text: { fr: "20", ar: "20", en: "20" }, correct: true },
      { text: { fr: "28", ar: "28", en: "28" }, correct: false },
      { text: { fr: "32", ar: "32", en: "32" }, correct: false },
    ],
  },
  {
    id: "count-permanent",
    group: "Anatomie",
    emoji: "🦷",
    stem: {
      fr: "Combien de dents compte une denture permanente complète (dents de sagesse incluses) ?",
      ar: "كم عدد الأسنان الدائمة الكاملة (مع أضراس العقل)؟",
      en: "How many teeth are in a complete permanent dentition (including wisdom teeth)?",
    },
    options: [
      { text: { fr: "32", ar: "32", en: "32" }, correct: true },
      { text: { fr: "28", ar: "28", en: "28" }, correct: false },
      { text: { fr: "30", ar: "30", en: "30" }, correct: false },
    ],
  },
  {
    id: "instrument-probe",
    group: "Instruments",
    emoji: "🪝",
    stem: {
      fr: "Quel instrument sert à explorer les sillons et détecter une cavité ?",
      ar: "أيّ أداة تُستعمل لاستكشاف الشقوق وكشف التسوّس؟",
      en: "Which instrument is used to explore grooves and detect a cavity?",
    },
    options: [
      { text: { fr: "La sonde (explorer)", ar: "المسبار (السوندة)", en: "The dental explorer (probe)" }, correct: true },
      { text: { fr: "Le miroir", ar: "المرآة", en: "The mouth mirror" }, correct: false },
      { text: { fr: "Le davier", ar: "الكلّابة (الملقط)", en: "The extraction forceps" }, correct: false },
    ],
  },
];

export function dentalImageQuiz(locale: ExpLocale): ImageQuizItem[] {
  return ITEMS.map((it) => ({
    id: it.id,
    group: it.group,
    emoji: it.emoji,
    imageUrl: it.imageUrl,
    stem: it.stem[locale],
    options: it.options.map((o) => ({ text: o.text[locale], correct: o.correct })),
    explanation: it.explanation?.[locale],
  }));
}
