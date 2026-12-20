/**
 * Deutsch Academy — curriculum architecture (D1).
 *
 * The learning path is built primarily around the official **Hueber Momente**
 * course (volumes A1.1 … B1.2) plus a separate **Goethe B2** preparation track
 * and the MA-VIE **"Lektionen ergänzen"** supplementary section.
 *
 * COPYRIGHT / INTEGRITY: no Momente lesson titles or textbook content are
 * invented here. Momente volumes are seeded as typed containers with a clear
 * `awaiting-source` status; their real units/lessons are added only from
 * authorized material the user imports via the content manager. Every content
 * block carries source metadata + a classification so verified Momente material,
 * original supplementary material and AI-generated material never get confused.
 */

import { UNITS, LESSONS, type Localized3, type Lesson } from "./content";
import { getLessonContent, type LessonContent } from "./lessonContent";

/** Momente half-volumes + the B2 prep track + the supplementary section. */
export type CourseLevel =
  | "A1.1"
  | "A1.2"
  | "A2.1"
  | "A2.2"
  | "B1.1"
  | "B1.2"
  | "B2"
  | "fachsprache"
  | "ergaenzen";

export const MOMENTE_LEVELS: CourseLevel[] = [
  "A1.1",
  "A1.2",
  "A2.1",
  "A2.2",
  "B1.1",
  "B1.2",
];

/** How a block of content is sourced — shown in the UI, never faked. */
export type Classification =
  | "verified-momente"
  | "original-supplementary"
  | "ai-generated"
  | "awaiting-source";

export type VerificationStatus = "verified" | "unverified" | "awaiting-source";

export type SupportLang = "ar" | "fr" | "en";

export interface ContentMeta {
  /** e.g. "Hueber Momente A1.1". */
  sourceBook?: string;
  edition?: string;
  level: CourseLevel;
  unit?: string;
  lesson?: string;
  classification: Classification;
  verification: VerificationStatus;
  /** Free note, e.g. what source material is still required. */
  note?: string;
}

/** The agreed 10-section structure every lesson follows (content filled in D2). */
export type LessonSectionKey =
  | "lernziele"
  | "wortschatz"
  | "grammatik"
  | "redemittel"
  | "dialog"
  | "hoeren-sprechen"
  | "lesen-schreiben"
  | "zusammenfassung"
  | "uebungen"
  | "lektionstest";

export const LESSON_SECTIONS: LessonSectionKey[] = [
  "lernziele",
  "wortschatz",
  "grammatik",
  "redemittel",
  "dialog",
  "hoeren-sprechen",
  "lesen-schreiben",
  "zusammenfassung",
  "uebungen",
  "lektionstest",
];

/** Optional extra section for clinical cases (dental track). */
export const CLINICAL_SECTION = "klinischer-fall" as const;

export interface CurriculumLesson {
  id: string;
  bookId: string;
  unitId: string;
  order: number;
  /** null while the lesson is a verified-source placeholder (awaiting import). */
  title: ({ de: string } & Localized3) | null;
  /** Links to a built-in supplementary lesson in `content.ts`, when applicable. */
  supplementaryLessonId?: string;
  /** Lesson additionally includes a clinical-case section. */
  clinical?: boolean;
  /**
   * The full renderable lesson content, when available — attached from the
   * authored code registry (`lessonContent.ts`) in `baseBooks`, or from an
   * imported pack in `buildCatalog`. Absent = a structure-only shell.
   */
  content?: LessonContent;
  meta: ContentMeta;
}

export interface CurriculumUnit {
  id: string;
  bookId: string;
  order: number;
  title: Localized3 | null;
  lessons: CurriculumLesson[];
  meta: ContentMeta;
}

export interface Book {
  id: string;
  level: CourseLevel;
  title: { de: string } & Localized3;
  subtitle?: Localized3;
  order: number;
  isMomente: boolean;
  units: CurriculumUnit[];
  meta: ContentMeta;
}

/* --------------------------- Momente skeleton -------------------------- */

/**
 * Official Momente A1.1 structure — Kursbuch, Hueber Verlag, 2020 edition,
 * ISBN 978-3-19-001791-1. The 4 modules and 12 lesson TITLES below are verbatim
 * from the book's official table of contents (verifiable bibliographic data, not
 * reproduced textbook content). The ar/fr/en strings are a meaning gloss of each
 * title; the German title never changes. Each lesson's actual teaching CONTENT
 * stays `awaiting-source` until the learner imports their licensed material via
 * the content manager — no Hueber content is authored or reproduced in code.
 */
const MOMENTE_A11_EDITION = "Kursbuch 2020 · ISBN 978-3-19-001791-1";

interface MomenteModule {
  id: string;
  de: string;
  title: Localized3;
  lessons: ({ de: string } & Localized3)[];
}

const MOMENTE_A11_MODULES: MomenteModule[] = [
  {
    id: "modul-1",
    de: "Modul 1",
    title: { ar: "الوحدة 1", fr: "Module 1", en: "Module 1" },
    lessons: [
      { de: "Ich heiße Miriam.", ar: "اسمي ميريام.", fr: "Je m'appelle Miriam.", en: "My name is Miriam." },
      { de: "Was macht ihr beruflich?", ar: "ما مهنتكم؟", fr: "Quel métier faites-vous ?", en: "What do you do for a living?" },
      { de: "Das ist meine Schwester.", ar: "هذه أختي.", fr: "C'est ma sœur.", en: "This is my sister." },
    ],
  },
  {
    id: "modul-2",
    de: "Modul 2",
    title: { ar: "الوحدة 2", fr: "Module 2", en: "Module 2" },
    lessons: [
      { de: "Das Bild ist so schön.", ar: "الصورة جميلة جداً.", fr: "L'image est si belle.", en: "The picture is so beautiful." },
      { de: "Ist das ein Tisch?", ar: "هل هذه طاولة؟", fr: "Est-ce une table ?", en: "Is that a table?" },
      { de: "Wir haben einen Termin.", ar: "لدينا موعد.", fr: "Nous avons un rendez-vous.", en: "We have an appointment." },
    ],
  },
  {
    id: "modul-3",
    de: "Modul 3",
    title: { ar: "الوحدة 3", fr: "Module 3", en: "Module 3" },
    lessons: [
      { de: "Sie können super tanzen!", ar: "تجيدين الرقص بامتياز!", fr: "Vous savez très bien danser !", en: "You can dance really well!" },
      { de: "Ich habe leider keine Zeit.", ar: "للأسف ليس لديّ وقت.", fr: "Je n'ai malheureusement pas le temps.", en: "Unfortunately I have no time." },
      { de: "Ich mag Hamburger.", ar: "أحبّ الهمبرغر.", fr: "J'aime les hamburgers.", en: "I like hamburgers." },
    ],
  },
  {
    id: "modul-4",
    de: "Modul 4",
    title: { ar: "الوحدة 4", fr: "Module 4", en: "Module 4" },
    lessons: [
      { de: "Wann kommst du denn an?", ar: "متى تصل إذن؟", fr: "Quand arrives-tu donc ?", en: "So when do you arrive?" },
      { de: "Was haben Sie gestern gemacht?", ar: "ماذا فعلتَ أمس؟", fr: "Qu'avez-vous fait hier ?", en: "What did you do yesterday?" },
      { de: "Im Frühling bin ich nach Hamburg gefahren.", ar: "في الربيع سافرتُ إلى هامبورغ.", fr: "Au printemps, je suis allé à Hambourg.", en: "In spring I went to Hamburg." },
    ],
  },
];

/**
 * A1.2 — OFFICIAL Hueber Momente A1.2 table of contents: Module 5–8,
 * Lektion 13–24, with the publisher's verbatim lesson titles and topics.
 * Only the titles/topics are the official ToC; all lesson CONTENT authored in
 * momenteA12.ts is ORIGINAL MA-VIE material (classified original-supplementary,
 * never attributed to Hueber), exactly as for A1.1.
 */
const MOMENTE_A12_MODULES: MomenteModule[] = [
  {
    id: "modul-5",
    de: "Modul 5",
    title: { ar: "الوحدة 5", fr: "Module 5", en: "Module 5" },
    lessons: [
      { de: "Berlin gefällt mir.", ar: "برلين تعجبني. (في المدينة)", fr: "Berlin me plaît. (En ville)", en: "I like Berlin. (In the city)" },
      { de: "Vor dem Kaufhaus nach rechts.", ar: "أمام المتجر إلى اليمين. (وصف الطريق)", fr: "Devant le grand magasin, à droite. (Décrire le chemin)", en: "In front of the department store, to the right. (Giving directions)" },
      { de: "Ich finde ihr Zimmer schön.", ar: "أجد غرفتها جميلة. (السكن)", fr: "Je trouve sa chambre belle. (Le logement)", en: "I find her room nice. (Living)" },
    ],
  },
  {
    id: "modul-6",
    de: "Modul 6",
    title: { ar: "الوحدة 6", fr: "Module 6", en: "Module 6" },
    lessons: [
      { de: "Wir haben hier ein Problem.", ar: "لدينا مشكلة هنا. (المواعيد)", fr: "Nous avons un problème ici. (Les rendez-vous)", en: "We have a problem here. (Appointments)" },
      { de: "Ich will … werden.", ar: "أريد أن أصبح … (الخطط والرغبات)", fr: "Je veux devenir … (Projets et souhaits)", en: "I want to become … (Plans and wishes)" },
      { de: "Ich soll diese Übung machen.", ar: "عليّ أن أقوم بهذا التمرين. (الصحّة والمرض)", fr: "Je dois faire cet exercice. (Santé et maladie)", en: "I'm supposed to do this exercise. (Health and illness)" },
    ],
  },
  {
    id: "modul-7",
    de: "Modul 7",
    title: { ar: "الوحدة 7", fr: "Module 7", en: "Module 7" },
    lessons: [
      { de: "Jetzt sei doch nicht gleich sauer!", ar: "لا تغضب فوراً! (في المنزل)", fr: "Ne te fâche pas tout de suite ! (À la maison)", en: "Now don't get annoyed right away! (In the household)" },
      { de: "Das Team sieht sehr sympathisch aus!", ar: "يبدو الفريق لطيفاً جدّاً! (المظهر والطباع)", fr: "L'équipe a l'air très sympathique ! (Apparence et caractère)", en: "The team looks very likeable! (Appearance and character)" },
      { de: "Darf man das?", ar: "هل يُسمح بذلك؟ (القواعد)", fr: "Est-ce permis ? (Les règles)", en: "Is that allowed? (Rules)" },
    ],
  },
  {
    id: "modul-8",
    de: "Modul 8",
    title: { ar: "الوحدة 8", fr: "Module 8", en: "Module 8" },
    lessons: [
      { de: "Mehr, mehr, mehr?", ar: "أكثر، أكثر، أكثر؟ (الملابس)", fr: "Plus, plus, plus ? (Les vêtements)", en: "More, more, more? (Clothing)" },
      { de: "Es regnet. Na und?", ar: "إنها تمطر. وماذا في ذلك؟ (الطقس)", fr: "Il pleut. Et alors ? (La météo)", en: "It's raining. So what? (Weather)" },
      { de: "Der erste Oktober war mein Glückstag!", ar: "الأوّل من أكتوبر كان يوم حظّي! (الأعياد والاحتفالات)", fr: "Le premier octobre était mon jour de chance ! (Fêtes et célébrations)", en: "The first of October was my lucky day! (Festivals and celebrations)" },
    ],
  },
];

/**
 * A2.1 — OFFICIAL Hueber Momente A2.1 table of contents: Module 1–4,
 * Lektion 01–12 (ISBN 978-3-19-001792-8), publisher's verbatim titles +
 * themes. Titles/themes are the official ToC; all lesson CONTENT authored in
 * momenteA21.ts is ORIGINAL MA-VIE material (original-supplementary).
 */
const MOMENTE_A21_MODULES: MomenteModule[] = [
  {
    id: "modul-1",
    de: "Modul 1",
    title: { ar: "الوحدة 1", fr: "Module 1", en: "Module 1" },
    lessons: [
      { de: "Mein Vater Vittorio war der Erste hier!", ar: "أبي فيتّوريو كان أوّل من جاء هنا! (ذكريات الطفولة والعائلة)", fr: "Mon père Vittorio était le premier ici ! (Souvenirs d'enfance et histoires de famille)", en: "My father Vittorio was the first one here! (Childhood memories and family stories)" },
      { de: "Weil meine Arbeit wirklich wichtig ist.", ar: "لأنّ عملي مهمّ حقّاً. (المهنة — بورتريه مهني)", fr: "Parce que mon travail est vraiment important. (Métier — portrait professionnel)", en: "Because my work is really important. (Job — professional profile)" },
      { de: "Unsere WG fehlt mir.", ar: "يفتقدني سكننا المشترك. (الانتقال)", fr: "Notre colocation me manque. (Déménagement)", en: "I miss our shared flat. (Moving house)" },
    ],
  },
  {
    id: "modul-2",
    de: "Modul 2",
    title: { ar: "الوحدة 2", fr: "Module 2", en: "Module 2" },
    lessons: [
      { de: "Deshalb haben wir jetzt sehr viel Arbeit.", ar: "لذلك لدينا الآن عمل كثير جدّاً. (المهنة — يوم العمل)", fr: "C'est pourquoi nous avons beaucoup de travail. (Métier — quotidien professionnel)", en: "That's why we now have a lot of work. (Job — working day)" },
      { de: "Das macht bestimmt Spaß!", ar: "هذا سيكون ممتعاً بالتأكيد! (الفعاليات)", fr: "Ça va sûrement être amusant ! (Événements)", en: "That'll surely be fun! (Events)" },
      { de: "Du solltest mehr trainieren.", ar: "ينبغي أن تتدرّب أكثر. (الرياضة واللياقة)", fr: "Tu devrais t'entraîner davantage. (Sport et fitness)", en: "You should train more. (Sport and fitness)" },
    ],
  },
  {
    id: "modul-3",
    de: "Modul 3",
    title: { ar: "الوحدة 3", fr: "Module 3", en: "Module 3" },
    lessons: [
      { de: "Super, dass es da auch Pizza gibt!", ar: "رائع أنّ هناك بيتزا أيضاً! (الوجبات الخفيفة وخدمة التوصيل)", fr: "Super qu'il y ait aussi de la pizza ! (Snack et service de livraison)", en: "Great that there's pizza too! (Snack bar and delivery service)" },
      { de: "Wenn ich tanze, vergesse ich alles!", ar: "عندما أرقص أنسى كلّ شيء! (المهنة — استراحة الغداء)", fr: "Quand je danse, j'oublie tout ! (Métier — pause déjeuner)", en: "When I dance, I forget everything! (Job — lunch break)" },
      { de: "Nicht schon wieder!", ar: "ليس مجدّداً! (العادات)", fr: "Pas encore ! (Habitudes)", en: "Not again! (Habits)" },
    ],
  },
  {
    id: "modul-4",
    de: "Modul 4",
    title: { ar: "الوحدة 4", fr: "Module 4", en: "Module 4" },
    lessons: [
      { de: "Auf keinen Fall! Ohne mich!", ar: "بأيّ حال من الأحوال لا! بدوني! (التنقّل في المدينة)", fr: "En aucun cas ! Sans moi ! (Mobilité en ville)", en: "No way! Without me! (Mobility in the city)" },
      { de: "Da wäre ich jetzt auch gern mit dabei!", ar: "كم أتمنّى لو كنت هناك أيضاً الآن! (العطلة والسفر)", fr: "J'aimerais bien y être aussi maintenant ! (Vacances et voyages)", en: "I'd love to be there too right now! (Holidays and travel)" },
      { de: "Kopf hoch!", ar: "ارفع رأسك / شدّ حيلك! (المهنة — السنة الاجتماعية التطوّعية)", fr: "Courage ! (Métier — année sociale volontaire)", en: "Chin up! (Job — voluntary social year)" },
    ],
  },
];

/**
 * A2.2 — OFFICIAL Hueber Momente A2.2 table of contents: Modul 5–8,
 * Lektion 13–24 (ISBN 978-3-19-201792-6), publisher's verbatim titles +
 * themes. Titles/themes are the official ToC; all lesson CONTENT authored in
 * momenteA22.ts is ORIGINAL MA-VIE material (original-supplementary).
 */
const MOMENTE_A22_MODULES: MomenteModule[] = [
  {
    id: "modul-5",
    de: "Modul 5",
    title: { ar: "الوحدة 5", fr: "Module 5", en: "Module 5" },
    lessons: [
      { de: "Schön, dass du da bist!", ar: "جميل أنّك هنا! (الدعوات الخاصّة)", fr: "Content que tu sois là ! (Invitations privées)", en: "Nice that you're here! (Private invitations)" },
      { de: "Moment, ich helfe Ihnen.", ar: "لحظة، سأساعدك. (السكن)", fr: "Un instant, je vous aide. (Habiter)", en: "One moment, I'll help you. (Living / housing)" },
      { de: "Ich drück’ die Daumen!", ar: "أتمنّى لك التوفيق! (المهنة — أوّل يوم عمل)", fr: "Je croise les doigts ! (Métier — premier jour de travail)", en: "I'll keep my fingers crossed! (Job — the first day at work)" },
    ],
  },
  {
    id: "modul-6",
    de: "Modul 6",
    title: { ar: "الوحدة 6", fr: "Module 6", en: "Module 6" },
    lessons: [
      { de: "Ich hab’ mich so geärgert!", ar: "لقد انزعجت كثيراً! (المسلسلات والأفلام وما شابه)", fr: "Je me suis tellement énervé ! (Séries, films & Cie)", en: "I got so annoyed! (Series, films & co.)" },
      { de: "Teamarbeit", ar: "العمل الجماعي (المهنة — العمل ضمن فريق)", fr: "Travail d'équipe (Métier — travailler en équipe)", en: "Teamwork (Job — working in a team)" },
      { de: "Muss nur noch schnell ...", ar: "عليّ فقط بسرعة … (عادات استخدام الوسائط)", fr: "Je dois juste vite… (Habitudes médiatiques)", en: "I just quickly have to … (Media habits)" },
    ],
  },
  {
    id: "modul-7",
    de: "Modul 7",
    title: { ar: "الوحدة 7", fr: "Module 7", en: "Module 7" },
    lessons: [
      { de: "Wann hast du zum ersten Mal ...?", ar: "متى … لأوّل مرّة؟ (تجارب الحياة)", fr: "Quand as-tu pour la première fois… ? (Expériences de vie)", en: "When did you first …? (Life experiences)" },
      { de: "Ich hab’ alles richtig gemacht!", ar: "لقد فعلت كلّ شيء صحيحاً! (المهنة — التغيّرات المهنية)", fr: "J'ai tout fait correctement ! (Métier — changements professionnels)", en: "I did everything right! (Job — career changes)" },
      { de: "Tun und Lassen", ar: "الفعل والترك (الالتزام والمشاركة)", fr: "Faire et ne pas faire (Engagement)", en: "Doing and not doing (Commitment)" },
    ],
  },
  {
    id: "modul-8",
    de: "Modul 8",
    title: { ar: "الوحدة 8", fr: "Module 8", en: "Module 8" },
    lessons: [
      { de: "Was ist ein gutes Leben?", ar: "ما هي الحياة الجيّدة؟ (الأمنيات والأحلام)", fr: "Qu'est-ce qu'une bonne vie ? (Souhaits et rêves)", en: "What is a good life? (Wishes and dreams)" },
      { de: "Am Anfang war der kleine Elefant.", ar: "في البداية كان الفيل الصغير. (المهنة — الشركات العائلية)", fr: "Au début, il y avait le petit éléphant. (Métier — entreprise familiale)", en: "In the beginning there was the little elephant. (Job — family business)" },
      { de: "Die Lichter werden ausgemacht ...", ar: "تُطفَأ الأضواء … (البدايات الجديدة)", fr: "Les lumières s'éteignent… (Nouveaux départs)", en: "The lights are switched off … (New beginnings)" },
    ],
  },
];

interface MomenteLevelDef {
  /** Honest provenance label shown on badges. */
  sourceBook: string;
  edition: string;
  modules: MomenteModule[];
  /** Lesson number the volume starts at (A1.1→1, A1.2→13). */
  startNumber: number;
  /** true when titles come from the verifiable official Hueber ToC. */
  officialTitles: boolean;
}

/**
 * Per-level structure registry. A1.1 and A1.2 use the verifiable official
 * Hueber ToC (titles only); all lesson CONTENT is original-supplementary.
 */
const MOMENTE_LEVEL_DEFS: Partial<Record<CourseLevel, MomenteLevelDef>> = {
  "A1.1": {
    sourceBook: "Hueber Momente A1.1 – Kursbuch",
    edition: MOMENTE_A11_EDITION,
    modules: MOMENTE_A11_MODULES,
    startNumber: 1,
    officialTitles: true,
  },
  "A1.2": {
    sourceBook: "Hueber Momente A1.2 – Kursbuch",
    edition: "Kursbuch · Hueber Verlag",
    modules: MOMENTE_A12_MODULES,
    startNumber: 13,
    officialTitles: true,
  },
  "A2.1": {
    sourceBook: "Hueber Momente A2.1 – Kursbuch",
    edition: "Kursbuch · ISBN 978-3-19-001792-8",
    modules: MOMENTE_A21_MODULES,
    startNumber: 1,
    officialTitles: true,
  },
  "A2.2": {
    sourceBook: "Hueber Momente A2.2 – Kursbuch",
    edition: "Kursbuch · ISBN 978-3-19-201792-6",
    modules: MOMENTE_A22_MODULES,
    startNumber: 13,
    officialTitles: true,
  },
};

/** Build a Momente volume's units (modules × lessons) as awaiting-source shells. */
function momenteUnits(bookId: string, level: CourseLevel, def: MomenteLevelDef): CurriculumUnit[] {
  let n = def.startNumber - 1;
  return def.modules.map((m, mi) => {
    const unitMeta: ContentMeta = {
      sourceBook: def.sourceBook,
      edition: def.edition,
      level,
      unit: m.de,
      classification: "awaiting-source",
      verification: "awaiting-source",
    };
    return {
      id: `${bookId}-${m.id}`,
      bookId,
      order: mi,
      title: m.title,
      meta: unitMeta,
      lessons: m.lessons.map((lt, li) => {
        n += 1;
        const num = String(n).padStart(2, "0");
        return {
          id: `${bookId}-l${num}`,
          bookId,
          unitId: `${bookId}-${m.id}`,
          order: li,
          title: lt,
          meta: { ...unitMeta, lesson: `l${num}` },
        };
      }),
    };
  });
}

function momenteBook(level: CourseLevel, order: number): Book {
  const id = `momente-${level.toLowerCase().replace(".", "-")}`;
  const def = MOMENTE_LEVEL_DEFS[level];
  const meta: ContentMeta = {
    sourceBook: def ? def.sourceBook : `Hueber Momente ${level}`,
    edition: def ? def.edition : "Hueber Verlag",
    level,
    classification: "awaiting-source",
    verification: "awaiting-source",
  };
  return {
    id,
    level,
    title: { de: `Momente ${level}`, ar: `مومينته ${level}`, fr: `Momente ${level}`, en: `Momente ${level}` },
    order,
    isMomente: true,
    units: def ? momenteUnits(id, level, def) : [],
    meta,
  };
}

/* ------------------------- Goethe B2 prep track ------------------------ */

const B2_SKILLS: { id: string; title: { de: string } & Localized3 }[] = [
  { id: "lesen", title: { de: "Lesen", ar: "القراءة", fr: "Compréhension écrite", en: "Reading" } },
  { id: "hoeren", title: { de: "Hören", ar: "الاستماع", fr: "Compréhension orale", en: "Listening" } },
  { id: "schreiben", title: { de: "Schreiben", ar: "الكتابة", fr: "Expression écrite", en: "Writing" } },
  { id: "sprechen", title: { de: "Sprechen", ar: "التحدّث", fr: "Expression orale", en: "Speaking" } },
  { id: "grammatik", title: { de: "Grammatik", ar: "القواعد", fr: "Grammaire", en: "Grammar" } },
  { id: "wortschatz", title: { de: "Wortschatz", ar: "المفردات", fr: "Vocabulaire", en: "Vocabulary" } },
];

function goetheB2Book(order: number): Book {
  const meta: ContentMeta = {
    sourceBook: "Goethe-Zertifikat B2 (Vorbereitung)",
    level: "B2",
    classification: "original-supplementary",
    verification: "awaiting-source",
  };
  return {
    id: "goethe-b2",
    level: "B2",
    title: { de: "Goethe B2 Vorbereitung", ar: "تحضير Goethe B2", fr: "Préparation Goethe B2", en: "Goethe B2 Preparation" },
    subtitle: { ar: "مسار متقدّم للتحضير للامتحان", fr: "Parcours avancé de préparation à l'examen", en: "Advanced exam-preparation track" },
    order,
    isMomente: false,
    units: B2_SKILLS.map((s, i) => ({
      id: `goethe-b2-${s.id}`,
      bookId: "goethe-b2",
      order: i,
      title: { ar: s.title.ar, fr: s.title.fr, en: s.title.en },
      lessons: [],
      meta: { ...meta, unit: s.title.de },
    })),
    meta,
  };
}

/* ---------------- Medizinisches Deutsch – Zahnmedizin ------------------ */

/**
 * Specialized dental-German track (Fachsprache), a third independent path
 * alongside Momente and Goethe B2. The unit taxonomy below is the learner's
 * requested pedagogical structure (not copyrighted textbook content); the
 * actual lessons stay `awaiting-source` until authored/verified material is
 * added — clinical accuracy must not be invented.
 */
type L3 = { de: string } & Localized3;
interface ZahnLesson {
  id: string;
  title: L3;
  clinical?: boolean;
}
interface ZahnUnit {
  id: string;
  title: L3;
  lessons: ZahnLesson[];
}

/**
 * Approved dental-German unit + lesson taxonomy (13 units). Titles are the
 * learner's agreed pedagogical structure; lessons are shells only — their
 * section content stays `awaiting-source` until authored/verified in D2.
 */
const ZAHN_CURRICULUM: ZahnUnit[] = [
  {
    id: "anatomie",
    title: { de: "Anatomie & Terminologie", ar: "التشريح والمصطلحات السنية", fr: "Anatomie & terminologie", en: "Anatomy & terminology" },
    lessons: [
      { id: "mund", title: { de: "Der Mund und die Zähne", ar: "الفم والأسنان", fr: "La bouche et les dents", en: "The mouth and teeth" } },
      { id: "aufbau", title: { de: "Zahnarten & Zahnaufbau", ar: "أنواع السنّ وبنيته", fr: "Types et structure des dents", en: "Tooth types & structure" } },
      { id: "fdi", title: { de: "Zahnschema (FDI)", ar: "ترقيم الأسنان (FDI)", fr: "Schéma dentaire (FDI)", en: "Tooth notation (FDI)" } },
    ],
  },
  {
    id: "diagnose",
    title: { de: "Krankheiten & Diagnose", ar: "الأمراض والتشخيص", fr: "Maladies & diagnostic", en: "Diseases & diagnosis" },
    lessons: [
      { id: "karies", title: { de: "Karies & Zahnschmerzen", ar: "التسوّس وألم الأسنان", fr: "Caries & douleurs dentaires", en: "Caries & toothache" }, clinical: true },
      { id: "parodontal", title: { de: "Zahnfleisch- & Parodontalerkrankungen", ar: "أمراض اللثة والدواعم", fr: "Maladies gingivales & parodontales", en: "Gum & periodontal diseases" } },
      { id: "diagnose", title: { de: "Diagnose stellen", ar: "وضع التشخيص", fr: "Poser le diagnostic", en: "Making a diagnosis" } },
    ],
  },
  {
    id: "kommunikation",
    title: { de: "Kommunikation mit Patienten", ar: "التواصل مع المرضى", fr: "Communication avec les patients", en: "Patient communication" },
    lessons: [
      { id: "empfang", title: { de: "Empfang & Terminvergabe", ar: "الاستقبال والمواعيد", fr: "Accueil & rendez-vous", en: "Reception & appointments" } },
      { id: "aufklaerung", title: { de: "Aufklärung & Einverständnis", ar: "الشرح والموافقة المستنيرة", fr: "Information & consentement", en: "Information & consent" } },
      { id: "angst", title: { de: "Angstpatienten beruhigen", ar: "طمأنة المريض القلِق", fr: "Rassurer les patients anxieux", en: "Reassuring anxious patients" }, clinical: true },
    ],
  },
  {
    id: "anamnese",
    title: { de: "Anamnese", ar: "أخذ التاريخ الطبي", fr: "Anamnèse", en: "Medical history taking" },
    lessons: [
      { id: "allgemein", title: { de: "Allgemeine Anamnese", ar: "التاريخ الطبي العام", fr: "Anamnèse générale", en: "General history" } },
      { id: "bogen", title: { de: "Der Anamnesebogen", ar: "استمارة التاريخ الطبي", fr: "Le questionnaire médical", en: "The medical questionnaire" }, clinical: true },
    ],
  },
  {
    id: "untersuchung",
    title: { de: "Klinische Untersuchung", ar: "الفحص السريري", fr: "Examen clinique", en: "Clinical examination" },
    lessons: [
      { id: "ablauf", title: { de: "Untersuchungsablauf", ar: "سير الفحص", fr: "Déroulement de l'examen", en: "Examination procedure" } },
      { id: "befund", title: { de: "Befund dokumentieren", ar: "توثيق النتيجة", fr: "Documenter le bilan", en: "Documenting findings" } },
    ],
  },
  {
    id: "behandlung",
    title: { de: "Behandlungen", ar: "العلاجات", fr: "Traitements", en: "Treatments" },
    lessons: [
      { id: "fuellung", title: { de: "Füllungstherapie", ar: "علاج الحشو", fr: "Traitement par obturation", en: "Filling therapy" }, clinical: true },
      { id: "endo", title: { de: "Wurzelbehandlung (Endodontie)", ar: "علاج الجذور", fr: "Traitement de racine", en: "Root canal treatment" }, clinical: true },
      { id: "extraktion", title: { de: "Extraktion & Chirurgie", ar: "الخلع والجراحة", fr: "Extraction & chirurgie", en: "Extraction & surgery" }, clinical: true },
      { id: "prothetik", title: { de: "Prothetik & Implantate", ar: "التعويضات والزرعات", fr: "Prothèses & implants", en: "Prosthetics & implants" } },
    ],
  },
  {
    id: "instrumente",
    title: { de: "Instrumente & Materialien", ar: "الأدوات والمواد السنية", fr: "Instruments & matériaux", en: "Instruments & materials" },
    lessons: [
      { id: "instrumente", title: { de: "Zahnärztliche Instrumente", ar: "الأدوات السنّية", fr: "Instruments dentaires", en: "Dental instruments" } },
      { id: "materialien", title: { de: "Zahnmedizinische Materialien", ar: "المواد السنّية", fr: "Matériaux dentaires", en: "Dental materials" } },
    ],
  },
  {
    id: "radiologie",
    title: { de: "Radiologie (Röntgen)", ar: "الأشعة", fr: "Radiologie", en: "Radiology" },
    lessons: [
      { id: "aufnahmen", title: { de: "Röntgenaufnahmen", ar: "أنواع الأشعة", fr: "Radiographies", en: "X-ray images" } },
      { id: "befund", title: { de: "Befund am Röntgenbild", ar: "قراءة الصورة الشعاعية", fr: "Lecture radiographique", en: "Reading X-rays" } },
    ],
  },
  {
    id: "medikamente",
    title: { de: "Medikamente", ar: "الأدوية", fr: "Médicaments", en: "Medications" },
    lessons: [
      { id: "schmerz", title: { de: "Schmerzmittel & Antibiotika", ar: "المسكّنات والمضادات الحيوية", fr: "Antalgiques & antibiotiques", en: "Painkillers & antibiotics" } },
      { id: "rezept", title: { de: "Lokalanästhetika & Rezept", ar: "التخدير الموضعي والوصفة", fr: "Anesthésiques & ordonnance", en: "Anesthetics & prescription" } },
    ],
  },
  {
    id: "berichte",
    title: { de: "Medizinische Berichte & Befunde", ar: "التقارير الطبية والنتائج", fr: "Comptes rendus médicaux", en: "Medical reports" },
    lessons: [
      { id: "dokumentation", title: { de: "Befund & Dokumentation schreiben", ar: "كتابة التقرير والتوثيق", fr: "Rédiger un compte rendu", en: "Writing findings" } },
      { id: "ueberweisung", title: { de: "Überweisung & Arztbrief", ar: "الإحالة والخطاب الطبي", fr: "Lettre d'orientation", en: "Referral & medical letter" } },
    ],
  },
  {
    id: "notfaelle",
    title: { de: "Zahnmedizinische Notfälle", ar: "طوارئ طب الأسنان", fr: "Urgences dentaires", en: "Dental emergencies" },
    lessons: [
      { id: "akut", title: { de: "Akute Schmerzen & Schwellung", ar: "ألم وتورّم حادّ", fr: "Douleur & gonflement aigus", en: "Acute pain & swelling" }, clinical: true },
      { id: "trauma", title: { de: "Zahnunfall & Trauma", ar: "رضوض الأسنان", fr: "Traumatisme dentaire", en: "Dental trauma" }, clinical: true },
      { id: "blutung", title: { de: "Blutung & Notfallmanagement", ar: "النزيف وإدارة الطوارئ", fr: "Hémorragie & gestion d'urgence", en: "Bleeding & emergency management" }, clinical: true },
    ],
  },
  {
    id: "fachkommunikation",
    title: { de: "Endodontie & Prothetik – Fachkommunikation", ar: "علاج الجذور والتعويضات – تواصل تخصّصي", fr: "Endodontie & prothèse – communication spécialisée", en: "Endodontics & prosthetics – specialized communication" },
    lessons: [
      { id: "endo-fach", title: { de: "Endodontie – Fachgespräch", ar: "علاج الجذور – حوار تخصّصي", fr: "Endodontie – échange spécialisé", en: "Endodontics – professional talk" } },
      { id: "prothetik-beratung", title: { de: "Prothetik – Beratung & Planung", ar: "التعويضات – استشارة وتخطيط", fr: "Prothèse – conseil & planification", en: "Prosthetics – consultation & planning" } },
      { id: "labor", title: { de: "Laborkommunikation", ar: "التواصل مع المخبر السنّي", fr: "Communication avec le laboratoire", en: "Lab communication" } },
    ],
  },
  {
    id: "praxisalltag",
    title: { de: "Kommunikation im deutschen Praxisalltag", ar: "التواصل في العيادة الألمانية اليومي", fr: "Communication au quotidien du cabinet", en: "Communication in German practice daily life" },
    lessons: [
      { id: "empfang-telefon", title: { de: "Am Empfang & am Telefon", ar: "الاستقبال والهاتف", fr: "À l'accueil & au téléphone", en: "Reception & phone" } },
      { id: "team", title: { de: "Team & Kollegen", ar: "الفريق والزملاء", fr: "Équipe & collègues", en: "Team & colleagues" } },
      { id: "abrechnung", title: { de: "Abrechnung & Formalitäten", ar: "الفوترة والإجراءات الإدارية", fr: "Facturation & formalités", en: "Billing & formalities" } },
    ],
  },
];

function zahnmedizinBook(order: number): Book {
  const meta: ContentMeta = {
    sourceBook: "Medizinisches Deutsch – Zahnmedizin",
    level: "fachsprache",
    classification: "original-supplementary",
    verification: "awaiting-source",
  };
  return {
    id: "zahnmedizin",
    level: "fachsprache",
    title: { de: "Medizinisches Deutsch – Zahnmedizin", ar: "الألمانية الطبية – طب الأسنان", fr: "Allemand médical – dentisterie", en: "Medical German – Dentistry" },
    subtitle: { ar: "لغة ألمانية متخصّصة لطب الأسنان", fr: "Allemand spécialisé pour la dentisterie", en: "Specialized German for dentistry" },
    order,
    isMomente: false,
    units: ZAHN_CURRICULUM.map((u, i) => {
      const unitMeta: ContentMeta = { ...meta, unit: u.title.de };
      return {
        id: `zahnmedizin-${u.id}`,
        bookId: "zahnmedizin",
        order: i,
        title: { ar: u.title.ar, fr: u.title.fr, en: u.title.en },
        meta: unitMeta,
        lessons: u.lessons.map((l, j) => ({
          id: `zahnmedizin-${u.id}-${l.id}`,
          bookId: "zahnmedizin",
          unitId: `zahnmedizin-${u.id}`,
          order: j,
          title: l.title,
          clinical: l.clinical,
          meta: { ...unitMeta, lesson: `${u.id}-${l.id}` },
        })),
      };
    }),
    meta,
  };
}

/* --------------------- Supplementary ("ergänzen") ---------------------- */

function ergaenzenBook(order: number): Book {
  const meta: ContentMeta = {
    sourceBook: "MY WAY – Lektionen ergänzen",
    level: "ergaenzen",
    classification: "original-supplementary",
    verification: "verified",
  };
  const units: CurriculumUnit[] = UNITS.map((u, i) => {
    const unitMeta: ContentMeta = { ...meta, unit: u.id };
    const lessons: CurriculumLesson[] = [];
    u.lessonIds.forEach((lid, j) => {
      const lesson: Lesson | undefined = LESSONS.find((l) => l.id === lid);
      if (!lesson) return;
      lessons.push({
        id: `erg-${lid}`,
        bookId: "ergaenzen",
        unitId: `erg-${u.id}`,
        order: j,
        title: lesson.title,
        supplementaryLessonId: lesson.id,
        meta: { ...unitMeta, lesson: lesson.id },
      });
    });
    return {
      id: `erg-${u.id}`,
      bookId: "ergaenzen",
      order: i,
      title: u.title,
      meta: unitMeta,
      lessons,
    };
  });
  return {
    id: "ergaenzen",
    level: "ergaenzen",
    title: { de: "Lektionen ergänzen", ar: "دروس تكميلية", fr: "Leçons complémentaires", en: "Supplementary lessons" },
    subtitle: { ar: "محتوى MY WAY أصلي، منفصل عن Momente", fr: "Contenu original MY WAY, distinct de Momente", en: "Original MY WAY content, separate from Momente" },
    order,
    isMomente: false,
    units,
    meta,
  };
}

/** Fresh base catalog (no imported content). New objects each call (no mutation). */
export function baseBooks(): Book[] {
  const momente = MOMENTE_LEVELS.map((lv, i) => momenteBook(lv, i));
  const n = momente.length;
  const books = [
    ...momente,
    goetheB2Book(n),
    zahnmedizinBook(n + 1),
    ergaenzenBook(n + 2),
  ];
  // Attach authored code content (lessonContent.ts) to any matching lesson,
  // so the dental sample and future code lessons render without a separate
  // registry lookup. Imported content is attached later in buildCatalog.
  for (const book of books) {
    let bookGotContent = false;
    for (const unit of book.units) {
      for (const lesson of unit.lessons) {
        if (!lesson.content) {
          const authored = getLessonContent(lesson.id);
          if (authored) {
            lesson.content = authored;
            bookGotContent = true;
            // A filled shell is MA-VIE original supplementary content, never the
            // book's own text — relabel so the UI can show it honestly.
            if (lesson.meta.classification === "awaiting-source") {
              lesson.meta = { ...lesson.meta, classification: "original-supplementary", verification: "unverified" };
            }
          }
        }
      }
    }
    // A Momente volume that now carries original content is no longer a bare
    // awaiting-source shell: mark the container so its badge is truthful.
    if (bookGotContent && book.isMomente && book.meta.classification === "awaiting-source") {
      book.meta = { ...book.meta, classification: "original-supplementary", verification: "unverified" };
    }
  }
  return books;
}

/* ------------------------------ Helpers ------------------------------- */

export function listBooks(): Book[] {
  return baseBooks();
}

export function momenteBooks(): Book[] {
  return baseBooks().filter((b) => b.isMomente);
}

export function lessonCount(book: Book): number {
  return book.units.reduce((n, u) => n + u.lessons.length, 0);
}

export function isAwaiting(meta: ContentMeta): boolean {
  return meta.verification === "awaiting-source" || meta.classification === "awaiting-source";
}
