/**
 * Deutsch Academy — MY WAY *original supplementary* learning content.
 *
 * IMPORTANT: this is NOT Hueber Momente material. It is original, MA-VIE-authored
 * supplementary content (the "Lektionen ergänzen" section), kept deliberately
 * separate from the official Momente curriculum (see `curriculum.ts`). All German
 * is real; `ar` / `fr` / `en` are the Arabic / French / English support translations.
 */

export type GermanLevel = "A1" | "A2" | "B1" | "B2";
export const GERMAN_LEVELS: GermanLevel[] = ["A1", "A2", "B1", "B2"];

export type Article = "der" | "die" | "das";

/** The three support languages carried by every content string. */
export type Localized3 = { ar: string; fr: string; en: string };

export interface Vocab {
  id: string;
  de: string;
  article?: Article;
  plural?: string;
  ar: string;
  fr: string;
  en: string;
  example: string;
}

export interface GrammarPoint {
  id: string;
  level: GermanLevel;
  title: { ar: string; fr: string; en: string };
  explanation: { ar: string; fr: string; en: string };
  examples: { de: string; ar: string; fr: string; en: string }[];
}

export interface DialogueLine {
  speaker: string;
  de: string;
  ar: string;
  fr: string;
  en: string;
}

export interface Expression {
  de: string;
  ar: string;
  fr: string;
  en: string;
}

export interface Lesson {
  id: string;
  unitId: string;
  level: GermanLevel;
  title: { de: string; ar: string; fr: string; en: string };
  vocab: Vocab[];
  grammar: GrammarPoint[];
  expressions: Expression[];
  dialogue: DialogueLine[];
}

export interface Unit {
  id: string;
  level: GermanLevel;
  title: { ar: string; fr: string; en: string };
  lessonIds: string[];
}

/* ------------------------------ Lessons ------------------------------- */

export const LESSONS: Lesson[] = [
  {
    id: "a1-begruessung",
    unitId: "a1u1",
    level: "A1",
    title: { de: "Begrüßung", ar: "التحية", fr: "Les salutations", en: "Greetings" },
    vocab: [
      { id: "v-hallo", de: "Hallo", ar: "مرحباً", fr: "Bonjour / Salut", en: "Hello / Hi", example: "Hallo, wie geht's?" },
      { id: "v-morgen", de: "Morgen", article: "der", plural: "Morgen", ar: "الصباح", fr: "le matin", en: "morning", example: "Guten Morgen!" },
      { id: "v-tag", de: "Tag", article: "der", plural: "Tage", ar: "النهار / اليوم", fr: "le jour", en: "day", example: "Guten Tag!" },
      { id: "v-abend", de: "Abend", article: "der", plural: "Abende", ar: "المساء", fr: "le soir", en: "evening", example: "Guten Abend!" },
      { id: "v-nacht", de: "Nacht", article: "die", plural: "Nächte", ar: "الليل", fr: "la nuit", en: "night", example: "Gute Nacht!" },
      { id: "v-tschuss", de: "Tschüss", ar: "إلى اللقاء", fr: "Salut (au revoir)", en: "Bye", example: "Tschüss, bis bald!" },
    ],
    grammar: [
      {
        id: "g-du-sie",
        level: "A1",
        title: { ar: "du مقابل Sie", fr: "du et Sie", en: "du vs. Sie" },
        explanation: {
          ar: "نستعمل «du» للمخاطبة غير الرسمية (الأصدقاء والعائلة) و«Sie» للمخاطبة الرسمية (الغرباء والعمل).",
          fr: "On utilise « du » dans un cadre informel (amis, famille) et « Sie » dans un cadre formel (inconnus, travail).",
          en: "Use “du” informally (friends, family) and “Sie” formally (strangers, work).",
        },
        examples: [
          { de: "Wie geht es dir?", ar: "كيف حالك؟ (غير رسمي)", fr: "Comment vas-tu ? (informel)", en: "How are you? (informal)" },
          { de: "Wie geht es Ihnen?", ar: "كيف حالك؟ (رسمي)", fr: "Comment allez-vous ? (formel)", en: "How are you? (formal)" },
        ],
      },
    ],
    expressions: [
      { de: "Wie geht's?", ar: "كيف الحال؟", fr: "Comment ça va ?", en: "How are you?" },
      { de: "Danke, gut.", ar: "بخير، شكراً.", fr: "Bien, merci.", en: "Fine, thanks." },
      { de: "Bis bald!", ar: "إلى اللقاء قريباً!", fr: "À bientôt !", en: "See you soon!" },
    ],
    dialogue: [
      { speaker: "Anna", de: "Hallo! Guten Morgen.", ar: "مرحباً! صباح الخير.", fr: "Salut ! Bonjour.", en: "Hi! Good morning." },
      { speaker: "Ben", de: "Guten Morgen! Wie geht's?", ar: "صباح الخير! كيف الحال؟", fr: "Bonjour ! Comment ça va ?", en: "Good morning! How are you?" },
      { speaker: "Anna", de: "Danke, gut. Und dir?", ar: "بخير، شكراً. وأنت؟", fr: "Bien, merci. Et toi ?", en: "Fine, thanks. And you?" },
      { speaker: "Ben", de: "Auch gut. Bis bald!", ar: "بخير أيضاً. إلى اللقاء!", fr: "Bien aussi. À bientôt !", en: "Good too. See you soon!" },
    ],
  },
  {
    id: "a1-vorstellung",
    unitId: "a1u1",
    level: "A1",
    title: { de: "Sich vorstellen", ar: "التعريف بالنفس", fr: "Se présenter", en: "Introducing yourself" },
    vocab: [
      { id: "v-name", de: "Name", article: "der", plural: "Namen", ar: "الاسم", fr: "le nom", en: "name", example: "Mein Name ist Lena." },
      { id: "v-land", de: "Land", article: "das", plural: "Länder", ar: "البلد", fr: "le pays", en: "country", example: "Aus welchem Land kommst du?" },
      { id: "v-sprache", de: "Sprache", article: "die", plural: "Sprachen", ar: "اللغة", fr: "la langue", en: "language", example: "Ich lerne die deutsche Sprache." },
      { id: "v-wohnen", de: "wohnen", ar: "يسكن", fr: "habiter", en: "to live / reside", example: "Ich wohne in Berlin." },
      { id: "v-heissen", de: "heißen", ar: "يُدعى / اسمه", fr: "s'appeler", en: "to be called", example: "Ich heiße Omar." },
      { id: "v-kommen", de: "kommen", ar: "يأتي / قادم من", fr: "venir", en: "to come", example: "Ich komme aus Tunesien." },
    ],
    grammar: [
      {
        id: "g-verb-present",
        level: "A1",
        title: { ar: "تصريف الفعل في المضارع", fr: "Le présent des verbes", en: "Present-tense verb endings" },
        explanation: {
          ar: "يتغيّر آخر الفعل حسب الضمير: ich -e، du -st، er/sie/es -t. مثال: wohnen ← ich wohne, du wohnst, er wohnt.",
          fr: "La terminaison du verbe change selon le pronom : ich -e, du -st, er/sie/es -t. Ex. : wohnen → ich wohne, du wohnst, er wohnt.",
          en: "The verb ending changes with the pronoun: ich -e, du -st, er/sie/es -t. E.g. wohnen → ich wohne, du wohnst, er wohnt.",
        },
        examples: [
          { de: "Ich wohne in Wien.", ar: "أسكن في فيينا.", fr: "J'habite à Vienne.", en: "I live in Vienna." },
          { de: "Du kommst aus Marokko.", ar: "أنت قادم من المغرب.", fr: "Tu viens du Maroc.", en: "You come from Morocco." },
        ],
      },
    ],
    expressions: [
      { de: "Ich heiße …", ar: "اسمي …", fr: "Je m'appelle …", en: "My name is …" },
      { de: "Ich komme aus …", ar: "أنا من …", fr: "Je viens de …", en: "I come from …" },
      { de: "Freut mich!", ar: "سعيد بلقائك!", fr: "Enchanté !", en: "Nice to meet you!" },
    ],
    dialogue: [
      { speaker: "Lena", de: "Hallo, ich heiße Lena. Und du?", ar: "مرحباً، اسمي لينا. وأنت؟", fr: "Bonjour, je m'appelle Lena. Et toi ?", en: "Hi, my name is Lena. And you?" },
      { speaker: "Omar", de: "Ich heiße Omar. Ich komme aus Tunesien.", ar: "اسمي عمر. أنا من تونس.", fr: "Je m'appelle Omar. Je viens de Tunisie.", en: "My name is Omar. I come from Tunisia." },
      { speaker: "Lena", de: "Freut mich! Wo wohnst du?", ar: "سعيدة بلقائك! أين تسكن؟", fr: "Enchantée ! Où habites-tu ?", en: "Nice to meet you! Where do you live?" },
      { speaker: "Omar", de: "Ich wohne jetzt in Berlin.", ar: "أسكن الآن في برلين.", fr: "J'habite maintenant à Berlin.", en: "I live in Berlin now." },
    ],
  },
  {
    id: "a1-familie",
    unitId: "a1u2",
    level: "A1",
    title: { de: "Familie", ar: "العائلة", fr: "La famille", en: "Family" },
    vocab: [
      { id: "v-vater", de: "Vater", article: "der", plural: "Väter", ar: "الأب", fr: "le père", en: "father", example: "Mein Vater heißt Karl." },
      { id: "v-mutter", de: "Mutter", article: "die", plural: "Mütter", ar: "الأم", fr: "la mère", en: "mother", example: "Meine Mutter ist Lehrerin." },
      { id: "v-bruder", de: "Bruder", article: "der", plural: "Brüder", ar: "الأخ", fr: "le frère", en: "brother", example: "Ich habe einen Bruder." },
      { id: "v-schwester", de: "Schwester", article: "die", plural: "Schwestern", ar: "الأخت", fr: "la sœur", en: "sister", example: "Meine Schwester ist klein." },
      { id: "v-kind", de: "Kind", article: "das", plural: "Kinder", ar: "الطفل", fr: "l'enfant", en: "child", example: "Das Kind spielt." },
      { id: "v-familie", de: "Familie", article: "die", plural: "Familien", ar: "العائلة", fr: "la famille", en: "family", example: "Meine Familie ist groß." },
    ],
    grammar: [
      {
        id: "g-possessiv",
        level: "A1",
        title: { ar: "ضمائر الملكية (mein/meine)", fr: "Les possessifs (mein/meine)", en: "Possessives (mein/meine)" },
        explanation: {
          ar: "«mein» مع المذكّر والمحايد، و«meine» مع المؤنّث والجمع. مثال: mein Vater، meine Mutter.",
          fr: "« mein » avec le masculin/neutre, « meine » avec le féminin et le pluriel. Ex. : mein Vater, meine Mutter.",
          en: "“mein” with masculine/neuter, “meine” with feminine and plural. E.g. mein Vater, meine Mutter.",
        },
        examples: [
          { de: "Das ist mein Bruder.", ar: "هذا أخي.", fr: "C'est mon frère.", en: "This is my brother." },
          { de: "Das ist meine Schwester.", ar: "هذه أختي.", fr: "C'est ma sœur.", en: "This is my sister." },
        ],
      },
    ],
    expressions: [
      { de: "Ich habe einen Bruder.", ar: "لديّ أخ.", fr: "J'ai un frère.", en: "I have a brother." },
      { de: "Wir sind vier Personen.", ar: "نحن أربعة أشخاص.", fr: "Nous sommes quatre.", en: "We are four people." },
      { de: "Das ist meine Familie.", ar: "هذه عائلتي.", fr: "Voici ma famille.", en: "This is my family." },
    ],
    dialogue: [
      { speaker: "Sara", de: "Hast du Geschwister?", ar: "هل لديك إخوة؟", fr: "As-tu des frères et sœurs ?", en: "Do you have siblings?" },
      { speaker: "Tim", de: "Ja, ich habe einen Bruder und eine Schwester.", ar: "نعم، لديّ أخ وأخت.", fr: "Oui, j'ai un frère et une sœur.", en: "Yes, I have a brother and a sister." },
      { speaker: "Sara", de: "Wie groß ist deine Familie?", ar: "كم عدد أفراد عائلتك؟", fr: "Ta famille est de quelle taille ?", en: "How big is your family?" },
      { speaker: "Tim", de: "Wir sind fünf Personen.", ar: "نحن خمسة أشخاص.", fr: "Nous sommes cinq.", en: "We are five people." },
    ],
  },
  {
    id: "a2-tagesablauf",
    unitId: "a2u1",
    level: "A2",
    title: { de: "Tagesablauf", ar: "الروتين اليومي", fr: "La journée type", en: "Daily routine" },
    vocab: [
      { id: "v-aufstehen", de: "aufstehen", ar: "يستيقظ / ينهض", fr: "se lever", en: "to get up", example: "Ich stehe um 7 Uhr auf." },
      { id: "v-fruehstueck", de: "Frühstück", article: "das", plural: "Frühstücke", ar: "الفطور", fr: "le petit-déjeuner", en: "breakfast", example: "Das Frühstück ist um acht." },
      { id: "v-arbeit", de: "Arbeit", article: "die", plural: "Arbeiten", ar: "العمل", fr: "le travail", en: "work", example: "Ich fahre zur Arbeit." },
      { id: "v-mittag", de: "Mittag", article: "der", plural: "Mittage", ar: "الظهر", fr: "midi", en: "noon / midday", example: "Am Mittag esse ich." },
      { id: "v-schlafen", de: "schlafen", ar: "ينام", fr: "dormir", en: "to sleep", example: "Ich schlafe um 23 Uhr." },
      { id: "v-spaet", de: "spät", ar: "متأخّر", fr: "tard", en: "late", example: "Es ist schon spät." },
    ],
    grammar: [
      {
        id: "g-trennbare",
        level: "A2",
        title: { ar: "الأفعال المنفصلة", fr: "Les verbes à particule séparable", en: "Separable verbs" },
        explanation: {
          ar: "بعض الأفعال تنفصل بادئتها وتذهب إلى آخر الجملة. مثال: aufstehen ← Ich stehe um 7 Uhr auf.",
          fr: "Certains verbes ont une particule qui se place en fin de phrase. Ex. : aufstehen → Ich stehe um 7 Uhr auf.",
          en: "Some verbs have a prefix that moves to the end of the sentence. E.g. aufstehen → Ich stehe um 7 Uhr auf.",
        },
        examples: [
          { de: "Ich stehe früh auf.", ar: "أستيقظ باكراً.", fr: "Je me lève tôt.", en: "I get up early." },
          { de: "Er kauft Brot ein.", ar: "يشتري الخبز.", fr: "Il achète du pain.", en: "He buys bread." },
        ],
      },
    ],
    expressions: [
      { de: "Um wie viel Uhr …?", ar: "في أيّ ساعة …؟", fr: "À quelle heure … ?", en: "At what time … ?" },
      { de: "Zuerst … dann …", ar: "أولاً … ثمّ …", fr: "D'abord … ensuite …", en: "First … then …" },
      { de: "Jeden Tag", ar: "كلّ يوم", fr: "Chaque jour", en: "Every day" },
    ],
    dialogue: [
      { speaker: "Nora", de: "Wann stehst du auf?", ar: "متى تستيقظ؟", fr: "À quelle heure te lèves-tu ?", en: "When do you get up?" },
      { speaker: "Jan", de: "Ich stehe um sechs Uhr auf.", ar: "أستيقظ في السادسة.", fr: "Je me lève à six heures.", en: "I get up at six." },
      { speaker: "Nora", de: "Und wann schläfst du?", ar: "ومتى تنام؟", fr: "Et quand dors-tu ?", en: "And when do you sleep?" },
      { speaker: "Jan", de: "Meistens um elf Uhr.", ar: "غالباً في الحادية عشرة.", fr: "En général à onze heures.", en: "Usually at eleven." },
    ],
  },
  {
    id: "a2-einkaufen",
    unitId: "a2u1",
    level: "A2",
    title: { de: "Einkaufen", ar: "التسوّق", fr: "Les courses", en: "Shopping" },
    vocab: [
      { id: "v-geschaeft", de: "Geschäft", article: "das", plural: "Geschäfte", ar: "المتجر", fr: "le magasin", en: "shop / store", example: "Das Geschäft ist offen." },
      { id: "v-preis", de: "Preis", article: "der", plural: "Preise", ar: "السعر", fr: "le prix", en: "price", example: "Der Preis ist gut." },
      { id: "v-geld", de: "Geld", article: "das", ar: "المال", fr: "l'argent", en: "money", example: "Ich habe kein Geld dabei." },
      { id: "v-kaufen", de: "kaufen", ar: "يشتري", fr: "acheter", en: "to buy", example: "Ich kaufe Obst." },
      { id: "v-teuer", de: "teuer", ar: "غالٍ", fr: "cher", en: "expensive", example: "Das ist zu teuer." },
      { id: "v-billig", de: "billig", ar: "رخيص", fr: "bon marché", en: "cheap", example: "Das Brot ist billig." },
    ],
    grammar: [
      {
        id: "g-akkusativ",
        level: "A2",
        title: { ar: "حالة المفعول (Akkusativ)", fr: "L'accusatif", en: "The accusative case" },
        explanation: {
          ar: "بعد أفعال مثل kaufen/haben تتغيّر أداة المذكّر من der إلى den. مثال: Ich kaufe den Apfel.",
          fr: "Après des verbes comme kaufen/haben, l'article masculin passe de der à den. Ex. : Ich kaufe den Apfel.",
          en: "After verbs like kaufen/haben, the masculine article changes from der to den. E.g. Ich kaufe den Apfel.",
        },
        examples: [
          { de: "Ich kaufe den Käse.", ar: "أشتري الجبن.", fr: "J'achète le fromage.", en: "I buy the cheese." },
          { de: "Hast du das Geld?", ar: "هل معك المال؟", fr: "As-tu l'argent ?", en: "Do you have the money?" },
        ],
      },
    ],
    expressions: [
      { de: "Was kostet das?", ar: "كم سعر هذا؟", fr: "Combien ça coûte ?", en: "How much is this?" },
      { de: "Ich nehme das.", ar: "سآخذ هذا.", fr: "Je prends ça.", en: "I'll take this." },
      { de: "Zahlen, bitte.", ar: "الحساب، من فضلك.", fr: "L'addition, s'il vous plaît.", en: "The bill, please." },
    ],
    dialogue: [
      { speaker: "Verkäufer", de: "Kann ich Ihnen helfen?", ar: "هل أستطيع مساعدتك؟", fr: "Puis-je vous aider ?", en: "Can I help you?" },
      { speaker: "Kunde", de: "Ja, was kostet das Brot?", ar: "نعم، كم سعر الخبز؟", fr: "Oui, combien coûte le pain ?", en: "Yes, how much is the bread?" },
      { speaker: "Verkäufer", de: "Einen Euro zwanzig.", ar: "يورو وعشرون سنتاً.", fr: "Un euro vingt.", en: "One euro twenty." },
      { speaker: "Kunde", de: "Gut, ich nehme das.", ar: "حسناً، سآخذه.", fr: "Bien, je le prends.", en: "Good, I'll take it." },
    ],
  },
  {
    id: "b1-beruf",
    unitId: "b1u1",
    level: "B1",
    title: { de: "Beruf & Arbeit", ar: "المهنة والعمل", fr: "Métier & travail", en: "Job & work" },
    vocab: [
      { id: "v-beruf", de: "Beruf", article: "der", plural: "Berufe", ar: "المهنة", fr: "le métier", en: "profession", example: "Was sind Sie von Beruf?" },
      { id: "v-erfahrung", de: "Erfahrung", article: "die", plural: "Erfahrungen", ar: "الخبرة", fr: "l'expérience", en: "experience", example: "Ich habe viel Erfahrung." },
      { id: "v-bewerbung", de: "Bewerbung", article: "die", plural: "Bewerbungen", ar: "طلب التوظيف", fr: "la candidature", en: "job application", example: "Ich schreibe eine Bewerbung." },
      { id: "v-kollege", de: "Kollege", article: "der", plural: "Kollegen", ar: "الزميل", fr: "le collègue", en: "colleague", example: "Mein Kollege hilft mir." },
      { id: "v-verdienen", de: "verdienen", ar: "يكسب / يربح", fr: "gagner (de l'argent)", en: "to earn", example: "Sie verdient gut." },
      { id: "v-sicher", de: "sicher", ar: "آمن / مؤكّد", fr: "sûr / sécurisé", en: "safe / secure", example: "Der Job ist sicher." },
    ],
    grammar: [
      {
        id: "g-perfekt",
        level: "B1",
        title: { ar: "الماضي المركّب (Perfekt)", fr: "Le passé composé (Perfekt)", en: "The present perfect (Perfekt)" },
        explanation: {
          ar: "نكوّن الماضي بـ haben/sein + التصريف الثالث (Partizip II). مثال: Ich habe gearbeitet.",
          fr: "On forme le passé avec haben/sein + participe passé (Partizip II). Ex. : Ich habe gearbeitet.",
          en: "Form the past with haben/sein + past participle (Partizip II). E.g. Ich habe gearbeitet.",
        },
        examples: [
          { de: "Ich habe drei Jahre gearbeitet.", ar: "عملتُ ثلاث سنوات.", fr: "J'ai travaillé trois ans.", en: "I worked for three years." },
          { de: "Sie ist nach Köln gefahren.", ar: "سافرت إلى كولونيا.", fr: "Elle est allée à Cologne.", en: "She went to Cologne." },
        ],
      },
    ],
    expressions: [
      { de: "Ich arbeite als …", ar: "أعمل كـ …", fr: "Je travaille comme …", en: "I work as …" },
      { de: "Ich habe Erfahrung in …", ar: "لديّ خبرة في …", fr: "J'ai de l'expérience en …", en: "I have experience in …" },
      { de: "Ich interessiere mich für …", ar: "أهتمّ بـ …", fr: "Je m'intéresse à …", en: "I'm interested in …" },
    ],
    dialogue: [
      { speaker: "Chefin", de: "Was sind Sie von Beruf?", ar: "ما مهنتك؟", fr: "Quel est votre métier ?", en: "What is your profession?" },
      { speaker: "Bewerber", de: "Ich bin Krankenpfleger.", ar: "أنا ممرّض.", fr: "Je suis infirmier.", en: "I am a nurse." },
      { speaker: "Chefin", de: "Haben Sie Erfahrung?", ar: "هل لديك خبرة؟", fr: "Avez-vous de l'expérience ?", en: "Do you have experience?" },
      { speaker: "Bewerber", de: "Ja, ich habe fünf Jahre gearbeitet.", ar: "نعم، عملتُ خمس سنوات.", fr: "Oui, j'ai travaillé cinq ans.", en: "Yes, I worked for five years." },
    ],
  },
  {
    id: "b2-umwelt",
    unitId: "b2u1",
    level: "B2",
    title: { de: "Umwelt & Meinung", ar: "البيئة وإبداء الرأي", fr: "Environnement & opinion", en: "Environment & opinion" },
    vocab: [
      { id: "v-umwelt", de: "Umwelt", article: "die", ar: "البيئة", fr: "l'environnement", en: "environment", example: "Wir müssen die Umwelt schützen." },
      { id: "v-klima", de: "Klima", article: "das", ar: "المناخ", fr: "le climat", en: "climate", example: "Das Klima verändert sich." },
      { id: "v-nachhaltig", de: "nachhaltig", ar: "مستدام", fr: "durable", en: "sustainable", example: "Wir leben nachhaltig." },
      { id: "v-verantwortung", de: "Verantwortung", article: "die", ar: "المسؤولية", fr: "la responsabilité", en: "responsibility", example: "Jeder trägt Verantwortung." },
      { id: "v-vermeiden", de: "vermeiden", ar: "يتجنّب", fr: "éviter", en: "to avoid", example: "Wir vermeiden Plastik." },
      { id: "v-deshalb", de: "deshalb", ar: "لذلك", fr: "c'est pourquoi", en: "therefore", example: "Es regnet, deshalb bleibe ich zu Hause." },
    ],
    grammar: [
      {
        id: "g-konnektoren",
        level: "B2",
        title: { ar: "أدوات الربط (deshalb, weil, obwohl)", fr: "Les connecteurs (deshalb, weil, obwohl)", en: "Connectors (deshalb, weil, obwohl)" },
        explanation: {
          ar: "تربط الجُمل وتُعبّر عن السبب والنتيجة والتنازل. «weil» و«obwohl» ترسلان الفعل إلى آخر الجملة.",
          fr: "Ils relient les phrases (cause, conséquence, concession). « weil » et « obwohl » rejettent le verbe à la fin.",
          en: "They link clauses (cause, consequence, concession). “weil” and “obwohl” send the verb to the end.",
        },
        examples: [
          { de: "Ich recycle, weil es wichtig ist.", ar: "أعيد التدوير لأنه مهمّ.", fr: "Je recycle parce que c'est important.", en: "I recycle because it is important." },
          { de: "Obwohl es teuer ist, kaufe ich Bio.", ar: "رغم أنه غالٍ، أشتري المنتجات العضوية.", fr: "Bien que ce soit cher, j'achète bio.", en: "Although it is expensive, I buy organic." },
        ],
      },
    ],
    expressions: [
      { de: "Meiner Meinung nach …", ar: "في رأيي …", fr: "À mon avis …", en: "In my opinion …" },
      { de: "Einerseits … andererseits …", ar: "من ناحية … ومن ناحية أخرى …", fr: "D'une part … d'autre part …", en: "On the one hand … on the other …" },
      { de: "Ich bin der Ansicht, dass …", ar: "أرى أنّ …", fr: "Je pense que …", en: "I take the view that …" },
    ],
    dialogue: [
      { speaker: "Mia", de: "Was hältst du vom Klimaschutz?", ar: "ما رأيك في حماية المناخ؟", fr: "Que penses-tu de la protection du climat ?", en: "What do you think about climate protection?" },
      { speaker: "Paul", de: "Meiner Meinung nach ist er sehr wichtig.", ar: "في رأيي هو مهمّ جداً.", fr: "À mon avis, c'est très important.", en: "In my opinion it is very important." },
      { speaker: "Mia", de: "Was machst du konkret?", ar: "ماذا تفعل عملياً؟", fr: "Que fais-tu concrètement ?", en: "What do you do concretely?" },
      { speaker: "Paul", de: "Ich vermeide Plastik und fahre Rad.", ar: "أتجنّب البلاستيك وأركب الدرّاجة.", fr: "J'évite le plastique et je fais du vélo.", en: "I avoid plastic and ride a bike." },
    ],
  },
];

/* ------------------------------- Units -------------------------------- */

export const UNITS: Unit[] = [
  { id: "a1u1", level: "A1", title: { ar: "اللقاءات الأولى", fr: "Premiers contacts", en: "First contacts" }, lessonIds: ["a1-begruessung", "a1-vorstellung"] },
  { id: "a1u2", level: "A1", title: { ar: "العائلة", fr: "La famille", en: "Family" }, lessonIds: ["a1-familie"] },
  { id: "a2u1", level: "A2", title: { ar: "الحياة اليومية", fr: "La vie quotidienne", en: "Daily life" }, lessonIds: ["a2-tagesablauf", "a2-einkaufen"] },
  { id: "b1u1", level: "B1", title: { ar: "العمل والمهنة", fr: "Travail & métier", en: "Work & profession" }, lessonIds: ["b1-beruf"] },
  { id: "b2u1", level: "B2", title: { ar: "البيئة والرأي", fr: "Environnement & opinion", en: "Environment & opinion" }, lessonIds: ["b2-umwelt"] },
];

/* ------------------------------ Helpers ------------------------------- */

export function getLesson(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

export function getUnit(id: string): Unit | undefined {
  return UNITS.find((u) => u.id === id);
}

export function unitsByLevel(level: GermanLevel): Unit[] {
  return UNITS.filter((u) => u.level === level);
}

export function lessonsByLevel(level: GermanLevel): Lesson[] {
  return LESSONS.filter((l) => l.level === level);
}

export function listAllLessonIds(): string[] {
  return LESSONS.map((l) => l.id);
}

export function allVocab(): Vocab[] {
  return LESSONS.flatMap((l) => l.vocab);
}

export function vocabByLevel(level: GermanLevel): Vocab[] {
  return lessonsByLevel(level).flatMap((l) => l.vocab);
}

export function getVocab(id: string): Vocab | undefined {
  return allVocab().find((v) => v.id === id);
}

/** All grammar points, de-duplicated by id, in level order. */
export function allGrammar(): GrammarPoint[] {
  const seen = new Set<string>();
  const out: GrammarPoint[] = [];
  for (const level of GERMAN_LEVELS) {
    for (const lesson of lessonsByLevel(level)) {
      for (const g of lesson.grammar) {
        if (!seen.has(g.id)) {
          seen.add(g.id);
          out.push(g);
        }
      }
    }
  }
  return out;
}

export const TOTAL_LESSONS = LESSONS.length;
export const TOTAL_VOCAB = allVocab().length;
