/**
 * MY WAY — ORIGINAL supplementary content for the Momente A1.1 lessons.
 *
 * IMPORTANT / COPYRIGHT: this is ORIGINAL teaching material authored by MY WAY,
 * written to practise the communicative goals of each A1.1 lesson. It is NOT the
 * original text of the Hueber Momente A1.1 Kursbuch and is NOT reproduced from
 * it. Only the official lesson TITLES (verifiable table of contents) are reused.
 * Every lesson here is classified `original-supplementary` and the UI shows a
 * clear notice that this is supplementary practice, not the book's own content.
 *
 * German is the learning language (never changes); ar/fr/en are the selectable
 * explanation/translation languages. Keyed by the existing curriculum lesson id.
 */

import type { LessonContent } from "./lessonContent";

/* ===================================================================== */
/* Lektion 01 — „Ich heiße Miriam.“ (sich vorstellen, begrüßen)          */
/* ===================================================================== */

const L01: LessonContent = {
  lernziele: [
    { ar: "إلقاء التحية والتوديع بشكل رسمي وغير رسمي.", fr: "Saluer et prendre congé, de façon formelle et informelle.", en: "Greet and say goodbye, formally and informally." },
    { ar: "تقديم النفس وذكر الاسم والبلد ومكان السكن.", fr: "Se présenter : nom, pays et lieu d'habitation.", en: "Introduce yourself: name, country and where you live." },
    { ar: "طرح أسئلة بأدوات الاستفهام Wie / Woher / Wo.", fr: "Poser des questions avec Wie / Woher / Wo.", en: "Ask questions with Wie / Woher / Wo." },
    { ar: "تصريف sein والأفعال المنتظمة في المضارع.", fr: "Conjuguer sein et les verbes réguliers au présent.", en: "Conjugate sein and regular verbs in the present." },
  ],
  wortschatz: [
    { de: "Name", article: "der", plural: "Namen", tr: { ar: "الاسم", fr: "le nom", en: "the name" }, example: { de: "Mein Name ist Miriam.", ar: "اسمي ميريام.", fr: "Je m'appelle Miriam.", en: "My name is Miriam." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Vorname", article: "der", plural: "Vornamen", tr: { ar: "الاسم الأول", fr: "le prénom", en: "the first name" }, example: { de: "Ihr Vorname ist Anna.", ar: "اسمها الأول أنّا.", fr: "Son prénom est Anna.", en: "Her first name is Anna." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Familienname", article: "der", plural: "Familiennamen", tr: { ar: "اسم العائلة", fr: "le nom de famille", en: "the surname" }, example: { de: "Mein Familienname ist Schmidt.", ar: "اسم عائلتي شميت.", fr: "Mon nom de famille est Schmidt.", en: "My surname is Schmidt." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Land", article: "das", plural: "Länder", tr: { ar: "البلد", fr: "le pays", en: "the country" }, example: { de: "Deutschland ist ein Land in Europa.", ar: "ألمانيا بلد في أوروبا.", fr: "L'Allemagne est un pays d'Europe.", en: "Germany is a country in Europe." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Stadt", article: "die", plural: "Städte", tr: { ar: "المدينة", fr: "la ville", en: "the city" }, example: { de: "Berlin ist eine große Stadt.", ar: "برلين مدينة كبيرة.", fr: "Berlin est une grande ville.", en: "Berlin is a big city." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Sprache", article: "die", plural: "Sprachen", tr: { ar: "اللغة", fr: "la langue", en: "the language" }, example: { de: "Ich lerne die deutsche Sprache.", ar: "أتعلّم اللغة الألمانية.", fr: "J'apprends la langue allemande.", en: "I am learning the German language." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Mann", article: "der", plural: "Männer", tr: { ar: "الرجل", fr: "l'homme", en: "the man" }, example: { de: "Der Mann heißt Peter.", ar: "الرجل اسمه بيتر.", fr: "L'homme s'appelle Peter.", en: "The man's name is Peter." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Frau", article: "die", plural: "Frauen", tr: { ar: "المرأة / السيّدة", fr: "la femme / Madame", en: "the woman / Mrs" }, example: { de: "Frau Müller kommt aus Wien.", ar: "السيّدة مولر من فيينّا.", fr: "Madame Müller vient de Vienne.", en: "Mrs Müller comes from Vienna." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Herr", article: "der", plural: "Herren", tr: { ar: "السيّد", fr: "Monsieur", en: "Mr" }, example: { de: "Herr Klein ist Lehrer.", ar: "السيّد كلاين مدرّس.", fr: "Monsieur Klein est enseignant.", en: "Mr Klein is a teacher." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Freund", article: "der", plural: "Freunde", tr: { ar: "الصديق", fr: "l'ami", en: "the friend (m)" }, example: { de: "Das ist mein Freund Karim.", ar: "هذا صديقي كريم.", fr: "C'est mon ami Karim.", en: "This is my friend Karim." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Freundin", article: "die", plural: "Freundinnen", tr: { ar: "الصديقة", fr: "l'amie", en: "the friend (f)" }, example: { de: "Meine Freundin heißt Lena.", ar: "صديقتي اسمها لينا.", fr: "Mon amie s'appelle Lena.", en: "My friend's name is Lena." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kurs", article: "der", plural: "Kurse", tr: { ar: "الدورة / الصفّ", fr: "le cours", en: "the course" }, example: { de: "Der Deutschkurs beginnt um neun.", ar: "دورة الألمانية تبدأ الساعة التاسعة.", fr: "Le cours d'allemand commence à neuf heures.", en: "The German course starts at nine." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Wort", article: "das", plural: "Wörter", tr: { ar: "الكلمة", fr: "le mot", en: "the word" }, example: { de: "Wie schreibt man das Wort?", ar: "كيف تُكتب الكلمة؟", fr: "Comment écrit-on ce mot ?", en: "How do you write the word?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Begrüßung", article: "die", plural: "Begrüßungen", tr: { ar: "التحية", fr: "la salutation", en: "the greeting" }, example: { de: "„Guten Tag“ ist eine Begrüßung.", ar: "«Guten Tag» تحيّة.", fr: "« Guten Tag » est une salutation.", en: "“Guten Tag” is a greeting." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "heißen", tr: { ar: "يُسمّى / اسمه", fr: "s'appeler", en: "to be called" }, example: { de: "Ich heiße Miriam.", ar: "اسمي ميريام.", fr: "Je m'appelle Miriam.", en: "My name is Miriam." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "kommen", tr: { ar: "يأتي (من)", fr: "venir", en: "to come" }, example: { de: "Ich komme aus Tunesien.", ar: "أنا من تونس.", fr: "Je viens de Tunisie.", en: "I come from Tunisia." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "wohnen", tr: { ar: "يسكن", fr: "habiter", en: "to live / reside" }, example: { de: "Wir wohnen in Hamburg.", ar: "نسكن في هامبورغ.", fr: "Nous habitons à Hambourg.", en: "We live in Hamburg." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "sprechen", tr: { ar: "يتكلّم", fr: "parler", en: "to speak" }, example: { de: "Sie spricht drei Sprachen.", ar: "هي تتكلّم ثلاث لغات.", fr: "Elle parle trois langues.", en: "She speaks three languages." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "sein", tr: { ar: "يكون", fr: "être", en: "to be" }, example: { de: "Ich bin Studentin.", ar: "أنا طالبة.", fr: "Je suis étudiante.", en: "I am a student." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "lernen", tr: { ar: "يتعلّم", fr: "apprendre", en: "to learn" }, example: { de: "Wir lernen Deutsch.", ar: "نتعلّم الألمانية.", fr: "Nous apprenons l'allemand.", en: "We are learning German." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "buchstabieren", tr: { ar: "يتهجّى", fr: "épeler", en: "to spell" }, example: { de: "Buchstabieren Sie bitte Ihren Namen.", ar: "تهجَّ اسمك من فضلك.", fr: "Épelez votre nom, s'il vous plaît.", en: "Please spell your name." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "hallo", tr: { ar: "مرحباً", fr: "salut / bonjour", en: "hello" }, example: { de: "Hallo, wie geht's?", ar: "مرحباً، كيف الحال؟", fr: "Salut, ça va ?", en: "Hello, how are you?" }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "tschüss", tr: { ar: "إلى اللقاء (غير رسمي)", fr: "salut (au revoir)", en: "bye" }, example: { de: "Tschüss, bis morgen!", ar: "إلى اللقاء، إلى الغد!", fr: "Salut, à demain !", en: "Bye, see you tomorrow!" }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "willkommen", tr: { ar: "أهلاً وسهلاً", fr: "bienvenue", en: "welcome" }, example: { de: "Herzlich willkommen im Kurs!", ar: "أهلاً بك في الدورة!", fr: "Bienvenue au cours !", en: "Welcome to the course!" }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "gut", tr: { ar: "جيّد / بخير", fr: "bien / bon", en: "good / well" }, example: { de: "Mir geht es gut, danke.", ar: "أنا بخير، شكراً.", fr: "Je vais bien, merci.", en: "I'm well, thanks." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
  ],
  grammatik: [
    {
      title: { ar: "تصريف الفعل في المضارع: sein والأفعال المنتظمة", fr: "Le présent : sein et les verbes réguliers", en: "Present tense: sein and regular verbs" },
      explanation: {
        ar: "في الألمانية تتغيّر نهاية الفعل حسب الفاعل. الفعل sein (يكون) شاذّ ويُحفظ. الأفعال المنتظمة مثل kommen/wohnen تأخذ النهايات: ich -e، du -st، er/sie/es -t، wir -en، ihr -t، sie/Sie -en. انتبه: heißen ← du heißt.",
        fr: "La terminaison du verbe change selon le sujet. sein (être) est irrégulier et se mémorise. Les verbes réguliers (kommen/wohnen) prennent : ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en. Attention : heißen → du heißt.",
        en: "The verb ending changes with the subject. sein (to be) is irregular and memorised. Regular verbs (kommen/wohnen) take: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en. Note: heißen → du heißt.",
      },
      table: {
        headers: ["Pronomen", "sein", "kommen", "heißen"],
        rows: [
          ["ich", "bin", "komme", "heiße"],
          ["du", "bist", "kommst", "heißt"],
          ["er/sie/es", "ist", "kommt", "heißt"],
          ["wir", "sind", "kommen", "heißen"],
          ["ihr", "seid", "kommt", "heißt"],
          ["sie/Sie", "sind", "kommen", "heißen"],
        ],
      },
      examples: [
        { de: "Ich bin Miriam und ich komme aus Österreich.", ar: "أنا ميريام وأنا من النمسا.", fr: "Je suis Miriam et je viens d'Autriche.", en: "I am Miriam and I come from Austria." },
        { de: "Wie heißt du?", ar: "ما اسمك؟", fr: "Comment t'appelles-tu ?", en: "What's your name?" },
        { de: "Wir wohnen in Berlin.", ar: "نسكن في برلين.", fr: "Nous habitons à Berlin.", en: "We live in Berlin." },
      ],
      mistakes: [
        { wrong: "Du kommt aus Köln.", right: "Du kommst aus Köln.", note: { ar: "مع «du» ينتهي الفعل بـ -st.", fr: "Avec « du », le verbe se termine par -st.", en: "With “du” the verb ends in -st." } },
        { wrong: "Ich bin heiße Miriam.", right: "Ich heiße Miriam.", note: { ar: "لا تجمع فعلين؛ فعل واحد مصرَّف.", fr: "Ne combinez pas deux verbes ; un seul verbe conjugué.", en: "Don't combine two verbs; one conjugated verb." } },
      ],
    },
    {
      title: { ar: "أسئلة الاستفهام Wie / Woher / Wo وموضع الفعل", fr: "Questions Wie / Woher / Wo et place du verbe", en: "W-questions Wie / Woher / Wo and verb position" },
      explanation: {
        ar: "في السؤال بأداة استفهام: الأداة أولاً ثم الفعل في المرتبة الثانية. Wie = كيف/ما، Woher = من أين، Wo = أين.",
        fr: "Dans une question en W- : le mot interrogatif d'abord, puis le verbe en 2e position. Wie = comment, Woher = d'où, Wo = où.",
        en: "In a W-question: the question word first, then the verb in 2nd position. Wie = how/what, Woher = from where, Wo = where.",
      },
      examples: [
        { de: "Woher kommen Sie?", ar: "من أين أنت؟", fr: "D'où venez-vous ?", en: "Where do you come from?" },
        { de: "Wo wohnst du?", ar: "أين تسكن؟", fr: "Où habites-tu ?", en: "Where do you live?" },
      ],
      mistakes: [
        { wrong: "Wie du heißt?", right: "Wie heißt du?", note: { ar: "الفعل في المرتبة الثانية بعد أداة السؤال.", fr: "Le verbe est en 2e position après le mot interrogatif.", en: "The verb is in 2nd position after the question word." } },
      ],
    },
    {
      title: { ar: "الرسمي وغير الرسمي: du مقابل Sie", fr: "Formel et informel : du / Sie", en: "Formal and informal: du / Sie" },
      explanation: {
        ar: "نستعمل «du» مع الأصدقاء والعائلة (غير رسمي)، و«Sie» مع الغرباء وفي العمل (رسمي). الفعل يتغيّر تبعاً لذلك.",
        fr: "On utilise « du » avec les amis et la famille (informel) et « Sie » avec les inconnus et au travail (formel). Le verbe change en conséquence.",
        en: "Use “du” with friends and family (informal) and “Sie” with strangers and at work (formal). The verb changes accordingly.",
      },
      examples: [
        { de: "Wie heißt du? (informell)", ar: "ما اسمك؟ (غير رسمي)", fr: "Comment t'appelles-tu ? (informel)", en: "What's your name? (informal)" },
        { de: "Wie heißen Sie? (formell)", ar: "ما اسمك؟ (رسمي)", fr: "Comment vous appelez-vous ? (formel)", en: "What's your name? (formal)" },
      ],
    },
  ],
  redemittel: [
    { de: "Hallo! / Guten Tag!", tr: { ar: "مرحباً! / طاب يومك!", fr: "Salut ! / Bonjour !", en: "Hi! / Good day!" } },
    { de: "Ich heiße … / Mein Name ist …", tr: { ar: "اسمي …", fr: "Je m'appelle … / Mon nom est …", en: "My name is …" } },
    { de: "Wie heißt du? / Wie heißen Sie?", tr: { ar: "ما اسمك؟ (غير رسمي/رسمي)", fr: "Comment t'appelles-tu ? / Comment vous appelez-vous ?", en: "What's your name? (informal/formal)" } },
    { de: "Woher kommst du? / Woher kommen Sie?", tr: { ar: "من أين أنت؟", fr: "D'où viens-tu ? / D'où venez-vous ?", en: "Where are you from?" } },
    { de: "Ich komme aus …", tr: { ar: "أنا من …", fr: "Je viens de …", en: "I come from …" } },
    { de: "Wo wohnst du? – Ich wohne in …", tr: { ar: "أين تسكن؟ – أسكن في …", fr: "Où habites-tu ? – J'habite à …", en: "Where do you live? – I live in …" } },
    { de: "Freut mich!", tr: { ar: "تشرّفت بمعرفتك!", fr: "Enchanté(e) !", en: "Nice to meet you!" } },
    { de: "Auf Wiedersehen! / Tschüss!", tr: { ar: "إلى اللقاء! / باي!", fr: "Au revoir ! / Salut !", en: "Goodbye! / Bye!" } },
  ],
  dialog: [
    { speaker: "Miriam", de: "Hallo! Ich heiße Miriam. Und du?", tr: { ar: "مرحباً! اسمي ميريام. وأنت؟", fr: "Salut ! Je m'appelle Miriam. Et toi ?", en: "Hi! My name is Miriam. And you?" } },
    { speaker: "Karim", de: "Hallo Miriam! Ich bin Karim. Woher kommst du?", tr: { ar: "مرحباً ميريام! أنا كريم. من أين أنت؟", fr: "Salut Miriam ! Je suis Karim. D'où viens-tu ?", en: "Hi Miriam! I'm Karim. Where are you from?" } },
    { speaker: "Miriam", de: "Ich komme aus Österreich, aus Wien. Und du?", tr: { ar: "أنا من النمسا، من فيينّا. وأنت؟", fr: "Je viens d'Autriche, de Vienne. Et toi ?", en: "I'm from Austria, from Vienna. And you?" } },
    { speaker: "Karim", de: "Ich komme aus Tunesien. Jetzt wohne ich in Berlin.", tr: { ar: "أنا من تونس. الآن أسكن في برلين.", fr: "Je viens de Tunisie. Maintenant j'habite à Berlin.", en: "I'm from Tunisia. Now I live in Berlin." } },
    { speaker: "Miriam", de: "Schön! Ich wohne auch in Berlin. Freut mich!", tr: { ar: "جميل! أنا أيضاً أسكن في برلين. تشرّفت!", fr: "Super ! J'habite aussi à Berlin. Enchantée !", en: "Nice! I live in Berlin too. Nice to meet you!" } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Frau Klein", de: "Guten Tag! Mein Name ist Klein. Wie heißen Sie?", tr: { ar: "طاب يومك! اسمي كلاين. ما اسمك؟", fr: "Bonjour ! Je m'appelle Klein. Comment vous appelez-vous ?", en: "Good day! My name is Klein. What's your name?" } },
      { speaker: "Herr Said", de: "Guten Tag, Frau Klein. Ich heiße Omar Said.", tr: { ar: "طاب يومك يا سيّدة كلاين. اسمي عمر سعيد.", fr: "Bonjour, Madame Klein. Je m'appelle Omar Said.", en: "Good day, Mrs Klein. My name is Omar Said." } },
      { speaker: "Frau Klein", de: "Woher kommen Sie, Herr Said?", tr: { ar: "من أين أنت يا سيّد سعيد؟", fr: "D'où venez-vous, Monsieur Said ?", en: "Where are you from, Mr Said?" } },
      { speaker: "Herr Said", de: "Ich komme aus Marokko und wohne in Frankfurt.", tr: { ar: "أنا من المغرب وأسكن في فرانكفورت.", fr: "Je viens du Maroc et j'habite à Francfort.", en: "I come from Morocco and live in Frankfurt." } },
    ],
    questions: [
      { q: { de: "Wie heißt der Mann?", ar: "ما اسم الرجل؟", fr: "Comment s'appelle l'homme ?", en: "What is the man's name?" }, a: { de: "Er heißt Omar Said.", ar: "اسمه عمر سعيد.", fr: "Il s'appelle Omar Said.", en: "His name is Omar Said." } },
      { q: { de: "Woher kommt Herr Said?", ar: "من أين السيّد سعيد؟", fr: "D'où vient Monsieur Said ?", en: "Where is Mr Said from?" }, a: { de: "Er kommt aus Marokko.", ar: "هو من المغرب.", fr: "Il vient du Maroc.", en: "He is from Morocco." } },
    ],
    speaking: [
      { de: "Stellen Sie sich vor: Name, Land, Stadt.", ar: "قدّم نفسك: الاسم، البلد، المدينة.", fr: "Présentez-vous : nom, pays, ville.", en: "Introduce yourself: name, country, city." },
      { de: "Fragen Sie Ihren Partner: „Woher kommst du?“", ar: "اسأل شريكك: «من أين أنت؟»", fr: "Demandez à votre partenaire : « D'où viens-tu ? »", en: "Ask your partner: “Where are you from?”" },
    ],
  },
  lesenSchreiben: {
    text: "Hallo! Ich heiße Nadia und komme aus Algerien. Ich wohne jetzt in München und lerne Deutsch. Ich spreche Arabisch, Französisch und ein bisschen Deutsch. Mein Deutschkurs ist super und meine Freundin Lena kommt aus Polen.",
    textTr: {
      ar: "مرحباً! اسمي نادية وأنا من الجزائر. أسكن الآن في ميونخ وأتعلّم الألمانية. أتكلّم العربية والفرنسية وقليلاً من الألمانية. دورة الألمانية رائعة وصديقتي لينا من بولندا.",
      fr: "Bonjour ! Je m'appelle Nadia et je viens d'Algérie. J'habite maintenant à Munich et j'apprends l'allemand. Je parle arabe, français et un peu allemand. Mon cours d'allemand est super et mon amie Lena vient de Pologne.",
      en: "Hello! My name is Nadia and I come from Algeria. I now live in Munich and I'm learning German. I speak Arabic, French and a little German. My German course is great and my friend Lena comes from Poland.",
    },
    questions: [
      { q: { de: "Woher kommt Nadia?", ar: "من أين نادية؟", fr: "D'où vient Nadia ?", en: "Where is Nadia from?" }, a: { de: "Sie kommt aus Algerien.", ar: "هي من الجزائر.", fr: "Elle vient d'Algérie.", en: "She is from Algeria." } },
      { q: { de: "Wo wohnt Nadia?", ar: "أين تسكن نادية؟", fr: "Où habite Nadia ?", en: "Where does Nadia live?" }, a: { de: "Sie wohnt in München.", ar: "تسكن في ميونخ.", fr: "Elle habite à Munich.", en: "She lives in Munich." } },
    ],
    writingPrompt: { ar: "اكتب 3–4 جُمل تقدّم فيها نفسك (الاسم، البلد، المدينة، اللغات).", fr: "Écrivez 3–4 phrases pour vous présenter (nom, pays, ville, langues).", en: "Write 3–4 sentences introducing yourself (name, country, city, languages)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت التحية والتقديم، والأفعال sein/heißen/kommen/wohnen في المضارع، وأسئلة Wie/Woher/Wo، والفرق بين du وSie.",
      fr: "Vous avez appris à saluer et à vous présenter, les verbes sein/heißen/kommen/wohnen au présent, les questions Wie/Woher/Wo, et la différence du / Sie.",
      en: "You learned greetings and introductions, the verbs sein/heißen/kommen/wohnen in the present, Wie/Woher/Wo questions, and du vs Sie.",
    },
    vocab: ["der Name", "das Land", "die Stadt", "die Sprache", "heißen", "kommen", "wohnen", "sprechen", "sein"],
    grammar: [
      { ar: "sein: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind", fr: "sein : ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind", en: "sein: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind" },
      { ar: "الأفعال المنتظمة: -e, -st, -t, -en, -t, -en", fr: "verbes réguliers : -e, -st, -t, -en, -t, -en", en: "regular verbs: -e, -st, -t, -en, -t, -en" },
      { ar: "سؤال W-: الأداة + الفعل في المرتبة الثانية", fr: "question en W- : mot interrogatif + verbe en 2e position", en: "W-question: question word + verb in 2nd position" },
    ],
    expressions: ["Ich heiße …", "Ich komme aus …", "Ich wohne in …", "Freut mich!"],
  },
  wiederholung: {
    overview: {
      ar: "راجع التصريف وأسئلة الاستفهام قبل الاختبار، وتدرّب على تقديم نفسك بصوت عالٍ.",
      fr: "Révisez la conjugaison et les questions avant le test, et entraînez-vous à vous présenter à voix haute.",
      en: "Review the conjugation and the questions before the test, and practise introducing yourself aloud.",
    },
    points: [
      { de: "ich bin – du bist – er/sie/es ist", ar: "تصريف sein في المفرد.", fr: "sein au singulier.", en: "sein in the singular." },
      { de: "Woher kommst du? – Ich komme aus …", ar: "السؤال عن البلد والجواب عنه.", fr: "Demander et dire le pays.", en: "Asking and giving the country." },
      { de: "du (informell) ↔ Sie (formell)", ar: "اختيار المخاطبة الصحيحة.", fr: "Choisir la bonne forme d'adresse.", en: "Choosing the right form of address." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر التصريف الصحيح.", fr: "Choisissez la bonne forme.", en: "Choose the correct form." }, question: "Woher ___ du?", options: ["kommst", "kommt", "komme"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "أكمل بالفعل sein.", fr: "Complétez avec sein.", en: "Fill in with sein." }, question: "Ich ___ Miriam.", answer: "bin" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الكلمة مع ترجمتها.", fr: "Associez le mot à sa traduction.", en: "Match the word to its translation." },
      pairs: [
        { de: "die Stadt", tr: { ar: "المدينة", fr: "la ville", en: "the city" } },
        { de: "das Land", tr: { ar: "البلد", fr: "le pays", en: "the country" } },
        { de: "die Sprache", tr: { ar: "اللغة", fr: "la langue", en: "the language" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "أي سؤال رسمي؟", fr: "Quelle question est formelle ?", en: "Which question is formal?" }, question: "formell:", options: ["Wie heißen Sie?", "Wie heißt du?", "Wie du heißt?"], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "التصريف مع «wir».", fr: "La forme avec « wir ».", en: "The form with “wir”." }, question: "Wir ___ aus Syrien.", options: ["kommen", "kommt", "kommst"], correct: 0 },
    { id: "t2", type: "mcq", prompt: { ar: "أي أداة استفهام تناسب «Ich wohne in Berlin»؟", fr: "Quel mot interrogatif pour « Ich wohne in Berlin » ?", en: "Which question word fits “Ich wohne in Berlin”?" }, question: "___ wohnst du?", options: ["Wo", "Woher", "Wie"], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "أكمل بالفعل heißen مع «du».", fr: "Complétez avec heißen (du).", en: "Fill in heißen (du)." }, question: "Wie ___ du?", answer: "heißt" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «die Sprache»؟", fr: "Que signifie « die Sprache » ?", en: "What does “die Sprache” mean?" }, question: "die Sprache", options: ["اللغة / la langue / the language", "المدينة / la ville / the city", "الاسم / le nom / the name"], correct: 0 },
    { id: "t5", type: "fill", prompt: { ar: "اكتب جمع der Name.", fr: "Écrivez le pluriel de der Name.", en: "Write the plural of der Name." }, question: "der Name → die ___", answer: "Namen" },
  ],
};

/* ===================================================================== */
/* Lektion 02 — „Was macht ihr beruflich?“ (Berufe, Arbeitsplatz)        */
/* ===================================================================== */

const L02: LessonContent = {
  lernziele: [
    { ar: "السؤال عن المهنة والإجابة عنها.", fr: "Demander et dire la profession.", en: "Ask about and state a profession." },
    { ar: "تسمية أماكن العمل والمهن (مذكّر/مؤنّث).", fr: "Nommer les lieux de travail et les métiers (masculin/féminin).", en: "Name workplaces and jobs (masculine/feminine)." },
    { ar: "استعمال الفعل arbeiten والأداة مع المهنة.", fr: "Utiliser le verbe arbeiten et l'article avec les métiers.", en: "Use the verb arbeiten and the article with jobs." },
    { ar: "مخاطبة الجمع غير الرسمي ihr.", fr: "S'adresser au groupe informel ihr.", en: "Address an informal group with ihr." },
  ],
  wortschatz: [
    { de: "Beruf", article: "der", plural: "Berufe", tr: { ar: "المهنة", fr: "la profession", en: "the profession" }, example: { de: "Was sind Sie von Beruf?", ar: "ما مهنتك؟", fr: "Quelle est votre profession ?", en: "What is your profession?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Arbeit", article: "die", plural: "Arbeiten", tr: { ar: "العمل", fr: "le travail", en: "the work" }, example: { de: "Die Arbeit macht Spaß.", ar: "العمل ممتع.", fr: "Le travail est agréable.", en: "The work is fun." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Arzt", article: "der", plural: "Ärzte", tr: { ar: "طبيب", fr: "le médecin", en: "the doctor (m)" }, example: { de: "Mein Vater ist Arzt.", ar: "أبي طبيب.", fr: "Mon père est médecin.", en: "My father is a doctor." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Ärztin", article: "die", plural: "Ärztinnen", tr: { ar: "طبيبة", fr: "la médecin", en: "the doctor (f)" }, example: { de: "Frau Sommer ist Ärztin.", ar: "السيّدة زومر طبيبة.", fr: "Madame Sommer est médecin.", en: "Mrs Sommer is a doctor." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Zahnarzt", article: "der", plural: "Zahnärzte", tr: { ar: "طبيب أسنان", fr: "le dentiste", en: "the dentist (m)" }, example: { de: "Der Zahnarzt arbeitet in einer Praxis.", ar: "طبيب الأسنان يعمل في عيادة.", fr: "Le dentiste travaille dans un cabinet.", en: "The dentist works in a practice." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Zahnärztin", article: "die", plural: "Zahnärztinnen", tr: { ar: "طبيبة أسنان", fr: "la dentiste", en: "the dentist (f)" }, example: { de: "Sie ist Zahnärztin in Bonn.", ar: "هي طبيبة أسنان في بون.", fr: "Elle est dentiste à Bonn.", en: "She is a dentist in Bonn." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Lehrer", article: "der", plural: "Lehrer", tr: { ar: "معلّم", fr: "l'enseignant", en: "the teacher (m)" }, example: { de: "Der Lehrer heißt Herr Braun.", ar: "المعلّم اسمه السيّد براون.", fr: "L'enseignant s'appelle M. Braun.", en: "The teacher is called Mr Braun." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Lehrerin", article: "die", plural: "Lehrerinnen", tr: { ar: "معلّمة", fr: "l'enseignante", en: "the teacher (f)" }, example: { de: "Meine Lehrerin kommt aus Wien.", ar: "معلّمتي من فيينّا.", fr: "Mon enseignante vient de Vienne.", en: "My teacher comes from Vienna." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Student", article: "der", plural: "Studenten", tr: { ar: "طالب", fr: "l'étudiant", en: "the student (m)" }, example: { de: "Karim ist Student.", ar: "كريم طالب.", fr: "Karim est étudiant.", en: "Karim is a student." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Studentin", article: "die", plural: "Studentinnen", tr: { ar: "طالبة", fr: "l'étudiante", en: "the student (f)" }, example: { de: "Nadia ist Studentin.", ar: "نادية طالبة.", fr: "Nadia est étudiante.", en: "Nadia is a student." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Ingenieur", article: "der", plural: "Ingenieure", tr: { ar: "مهندس", fr: "l'ingénieur", en: "the engineer" }, example: { de: "Er arbeitet als Ingenieur.", ar: "يعمل مهندساً.", fr: "Il travaille comme ingénieur.", en: "He works as an engineer." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Koch", article: "der", plural: "Köche", tr: { ar: "طبّاخ", fr: "le cuisinier", en: "the cook (m)" }, example: { de: "Der Koch macht eine Suppe.", ar: "الطبّاخ يُعِدّ حساءً.", fr: "Le cuisinier prépare une soupe.", en: "The cook makes a soup." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Köchin", article: "die", plural: "Köchinnen", tr: { ar: "طبّاخة", fr: "la cuisinière", en: "the cook (f)" }, example: { de: "Die Köchin arbeitet im Restaurant.", ar: "الطبّاخة تعمل في المطعم.", fr: "La cuisinière travaille au restaurant.", en: "The cook works in the restaurant." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Verkäufer", article: "der", plural: "Verkäufer", tr: { ar: "بائع", fr: "le vendeur", en: "the salesperson (m)" }, example: { de: "Der Verkäufer ist freundlich.", ar: "البائع لطيف.", fr: "Le vendeur est aimable.", en: "The salesperson is friendly." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kellner", article: "der", plural: "Kellner", tr: { ar: "نادل", fr: "le serveur", en: "the waiter" }, example: { de: "Der Kellner bringt den Kaffee.", ar: "النادل يُحضر القهوة.", fr: "Le serveur apporte le café.", en: "The waiter brings the coffee." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Krankenschwester", article: "die", plural: "Krankenschwestern", tr: { ar: "ممرّضة", fr: "l'infirmière", en: "the nurse (f)" }, example: { de: "Die Krankenschwester hilft dem Arzt.", ar: "الممرّضة تساعد الطبيب.", fr: "L'infirmière aide le médecin.", en: "The nurse helps the doctor." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Büro", article: "das", plural: "Büros", tr: { ar: "مكتب", fr: "le bureau", en: "the office" }, example: { de: "Ich arbeite in einem Büro.", ar: "أعمل في مكتب.", fr: "Je travaille dans un bureau.", en: "I work in an office." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Firma", article: "die", plural: "Firmen", tr: { ar: "شركة", fr: "l'entreprise", en: "the company" }, example: { de: "Die Firma ist in Berlin.", ar: "الشركة في برلين.", fr: "L'entreprise est à Berlin.", en: "The company is in Berlin." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Krankenhaus", article: "das", plural: "Krankenhäuser", tr: { ar: "مستشفى", fr: "l'hôpital", en: "the hospital" }, example: { de: "Sie arbeitet im Krankenhaus.", ar: "هي تعمل في المستشفى.", fr: "Elle travaille à l'hôpital.", en: "She works at the hospital." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Schule", article: "die", plural: "Schulen", tr: { ar: "مدرسة", fr: "l'école", en: "the school" }, example: { de: "Der Lehrer geht in die Schule.", ar: "المعلّم يذهب إلى المدرسة.", fr: "L'enseignant va à l'école.", en: "The teacher goes to school." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Chef", article: "der", plural: "Chefs", tr: { ar: "المدير / الرئيس", fr: "le chef / patron", en: "the boss" }, example: { de: "Mein Chef heißt Herr Wolf.", ar: "مديري اسمه السيّد فولف.", fr: "Mon chef s'appelle M. Wolf.", en: "My boss is called Mr Wolf." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kollege", article: "der", plural: "Kollegen", tr: { ar: "زميل", fr: "le collègue", en: "the colleague" }, example: { de: "Mein Kollege ist nett.", ar: "زميلي لطيف.", fr: "Mon collègue est sympa.", en: "My colleague is nice." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "arbeiten", tr: { ar: "يعمل", fr: "travailler", en: "to work" }, example: { de: "Wo arbeitest du?", ar: "أين تعمل؟", fr: "Où travailles-tu ?", en: "Where do you work?" }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "machen", tr: { ar: "يفعل / يصنع", fr: "faire", en: "to do / make" }, example: { de: "Was macht ihr beruflich?", ar: "ماذا تعملون؟", fr: "Que faites-vous comme métier ?", en: "What do you do for a living?" }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "verdienen", tr: { ar: "يكسب (مالاً)", fr: "gagner (de l'argent)", en: "to earn" }, example: { de: "Ein Arzt verdient gut.", ar: "الطبيب يكسب جيّداً.", fr: "Un médecin gagne bien.", en: "A doctor earns well." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
  ],
  grammatik: [
    {
      title: { ar: "المهنة بعد sein بدون أداة + صيغة المؤنّث -in", fr: "Le métier après sein sans article + féminin en -in", en: "Jobs after sein without article + feminine -in" },
      explanation: {
        ar: "عند ذكر المهنة بعد sein لا نستعمل أداة: «Ich bin Arzt». وتُشتقّ صيغة المؤنّث بإضافة -in (أحياناً مع Umlaut): Arzt → Ärztin.",
        fr: "Pour dire un métier après sein, on n'utilise pas d'article : « Ich bin Arzt ». Le féminin se forme en ajoutant -in (parfois avec Umlaut) : Arzt → Ärztin.",
        en: "To state a job after sein, use no article: “Ich bin Arzt”. The feminine is formed by adding -in (sometimes with Umlaut): Arzt → Ärztin.",
      },
      table: {
        headers: ["maskulin", "feminin"],
        rows: [
          ["der Arzt", "die Ärztin"],
          ["der Lehrer", "die Lehrerin"],
          ["der Student", "die Studentin"],
          ["der Koch", "die Köchin"],
          ["der Zahnarzt", "die Zahnärztin"],
        ],
      },
      examples: [
        { de: "Ich bin Lehrerin von Beruf.", ar: "أنا معلّمة.", fr: "Je suis enseignante.", en: "I am a teacher." },
        { de: "Er ist Student.", ar: "هو طالب.", fr: "Il est étudiant.", en: "He is a student." },
      ],
      mistakes: [
        { wrong: "Ich bin ein Arzt.", right: "Ich bin Arzt.", note: { ar: "لا أداة مع المهنة بعد sein.", fr: "Pas d'article avec le métier après sein.", en: "No article with a job after sein." } },
      ],
    },
    {
      title: { ar: "الفعل arbeiten والسؤال Was / Wo", fr: "Le verbe arbeiten et les questions Was / Wo", en: "The verb arbeiten and Was / Wo questions" },
      explanation: {
        ar: "الفعل arbeiten يُضيف -e قبل النهاية مع du/er/ihr لتسهيل النطق: du arbeitest، er arbeitet، ihr arbeitet. نسأل: Was machst du? / Wo arbeitest du?",
        fr: "Le verbe arbeiten ajoute un -e avant la terminaison avec du/er/ihr : du arbeitest, er arbeitet, ihr arbeitet. On demande : Was machst du ? / Wo arbeitest du ?",
        en: "The verb arbeiten adds an -e before the ending with du/er/ihr: du arbeitest, er arbeitet, ihr arbeitet. Ask: Was machst du? / Wo arbeitest du?",
      },
      table: {
        headers: ["Pronomen", "arbeiten", "machen"],
        rows: [
          ["ich", "arbeite", "mache"],
          ["du", "arbeitest", "machst"],
          ["er/sie/es", "arbeitet", "macht"],
          ["wir", "arbeiten", "machen"],
          ["ihr", "arbeitet", "macht"],
          ["sie/Sie", "arbeiten", "machen"],
        ],
      },
      examples: [
        { de: "Wo arbeitest du?", ar: "أين تعمل؟", fr: "Où travailles-tu ?", en: "Where do you work?" },
        { de: "Ich arbeite als Kellner.", ar: "أعمل نادلاً.", fr: "Je travaille comme serveur.", en: "I work as a waiter." },
      ],
      mistakes: [
        { wrong: "Du arbeitst im Büro.", right: "Du arbeitest im Büro.", note: { ar: "نضيف -e: arbeit+est.", fr: "On ajoute -e : arbeit+est.", en: "Add -e: arbeit+est." } },
      ],
    },
    {
      title: { ar: "مخاطبة الجمع غير الرسمي: ihr", fr: "Le groupe informel : ihr", en: "The informal plural: ihr" },
      explanation: {
        ar: "نستعمل ihr لمخاطبة أكثر من شخص نعرفهم جيّداً. الفعل يأخذ النهاية -t: ihr macht, ihr arbeitet, ihr seid.",
        fr: "On utilise ihr pour s'adresser à plusieurs personnes qu'on tutoie. Le verbe prend -t : ihr macht, ihr arbeitet, ihr seid.",
        en: "Use ihr to address several people you're on familiar terms with. The verb takes -t: ihr macht, ihr arbeitet, ihr seid.",
      },
      examples: [
        { de: "Was macht ihr beruflich?", ar: "ماذا تعملون؟", fr: "Que faites-vous comme métier ?", en: "What do you do for a living?" },
        { de: "Seid ihr Studenten?", ar: "هل أنتم طلاب؟", fr: "Êtes-vous étudiants ?", en: "Are you students?" },
      ],
    },
  ],
  redemittel: [
    { de: "Was sind Sie von Beruf?", tr: { ar: "ما مهنتك؟ (رسمي)", fr: "Quelle est votre profession ?", en: "What is your profession?" } },
    { de: "Was machst du beruflich?", tr: { ar: "ماذا تعمل؟ (غير رسمي)", fr: "Que fais-tu comme métier ?", en: "What do you do for a living?" } },
    { de: "Ich bin … von Beruf.", tr: { ar: "مهنتي …", fr: "Je suis … de métier.", en: "I am a … by profession." } },
    { de: "Ich arbeite als …", tr: { ar: "أعمل كـ …", fr: "Je travaille comme …", en: "I work as …" } },
    { de: "Ich arbeite bei … / in …", tr: { ar: "أعمل لدى … / في …", fr: "Je travaille chez … / dans …", en: "I work at … / in …" } },
    { de: "Wo arbeiten Sie?", tr: { ar: "أين تعمل؟", fr: "Où travaillez-vous ?", en: "Where do you work?" } },
    { de: "Meine Arbeit macht Spaß.", tr: { ar: "عملي ممتع.", fr: "Mon travail est agréable.", en: "My work is fun." } },
  ],
  dialog: [
    { speaker: "Lena", de: "Hallo Tom! Was machst du jetzt beruflich?", tr: { ar: "مرحباً توم! ماذا تعمل الآن؟", fr: "Salut Tom ! Que fais-tu comme métier maintenant ?", en: "Hi Tom! What do you do for a living now?" } },
    { speaker: "Tom", de: "Ich bin Koch. Ich arbeite in einem Restaurant. Und du?", tr: { ar: "أنا طبّاخ. أعمل في مطعم. وأنت؟", fr: "Je suis cuisinier. Je travaille dans un restaurant. Et toi ?", en: "I'm a cook. I work in a restaurant. And you?" } },
    { speaker: "Lena", de: "Ich bin Studentin, aber ich arbeite auch als Verkäuferin.", tr: { ar: "أنا طالبة، لكنّي أعمل أيضاً بائعة.", fr: "Je suis étudiante, mais je travaille aussi comme vendeuse.", en: "I'm a student, but I also work as a salesperson." } },
    { speaker: "Tom", de: "Interessant! Macht die Arbeit Spaß?", tr: { ar: "مثير! هل العمل ممتع؟", fr: "Intéressant ! Le travail est-il agréable ?", en: "Interesting! Is the work fun?" } },
    { speaker: "Lena", de: "Ja, die Kollegen sind nett.", tr: { ar: "نعم، الزملاء لطفاء.", fr: "Oui, les collègues sont sympas.", en: "Yes, the colleagues are nice." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Interviewer", de: "Guten Tag! Was sind Sie von Beruf, Frau Sommer?", tr: { ar: "طاب يومك! ما مهنتك يا سيّدة زومر؟", fr: "Bonjour ! Quelle est votre profession, Mme Sommer ?", en: "Good day! What is your profession, Mrs Sommer?" } },
      { speaker: "Frau Sommer", de: "Ich bin Ärztin. Ich arbeite in einem Krankenhaus.", tr: { ar: "أنا طبيبة. أعمل في مستشفى.", fr: "Je suis médecin. Je travaille dans un hôpital.", en: "I'm a doctor. I work in a hospital." } },
      { speaker: "Interviewer", de: "Und Ihr Mann?", tr: { ar: "وزوجك؟", fr: "Et votre mari ?", en: "And your husband?" } },
      { speaker: "Frau Sommer", de: "Er ist Ingenieur und arbeitet bei einer Firma in München.", tr: { ar: "هو مهندس ويعمل لدى شركة في ميونخ.", fr: "Il est ingénieur et travaille dans une entreprise à Munich.", en: "He is an engineer and works at a company in Munich." } },
    ],
    questions: [
      { q: { de: "Was ist Frau Sommer von Beruf?", ar: "ما مهنة السيّدة زومر؟", fr: "Quelle est la profession de Mme Sommer ?", en: "What is Mrs Sommer's profession?" }, a: { de: "Sie ist Ärztin.", ar: "هي طبيبة.", fr: "Elle est médecin.", en: "She is a doctor." } },
      { q: { de: "Wo arbeitet ihr Mann?", ar: "أين يعمل زوجها؟", fr: "Où travaille son mari ?", en: "Where does her husband work?" }, a: { de: "Er arbeitet bei einer Firma in München.", ar: "يعمل لدى شركة في ميونخ.", fr: "Il travaille dans une entreprise à Munich.", en: "He works at a company in Munich." } },
    ],
    speaking: [
      { de: "Fragen Sie: „Was machst du beruflich?“", ar: "اسأل: «ماذا تعمل؟»", fr: "Demandez : « Que fais-tu comme métier ? »", en: "Ask: “What do you do for a living?”" },
      { de: "Sagen Sie Ihren Beruf und Ihren Arbeitsplatz.", ar: "اذكر مهنتك ومكان عملك.", fr: "Dites votre métier et votre lieu de travail.", en: "Say your job and your workplace." },
    ],
  },
  lesenSchreiben: {
    text: "Das ist Herr Yilmaz. Er kommt aus der Türkei und wohnt jetzt in Köln. Herr Yilmaz ist Zahnarzt von Beruf und arbeitet in einer Praxis im Zentrum. Seine Frau ist Lehrerin an einer Schule. Sie haben zwei Kinder. Die Arbeit macht Herrn Yilmaz viel Spaß.",
    textTr: {
      ar: "هذا السيّد يلماز. هو من تركيا ويسكن الآن في كولونيا. السيّد يلماز طبيب أسنان ويعمل في عيادة بالمركز. زوجته معلّمة في مدرسة. لديهما طفلان. عمله يمتّعه كثيراً.",
      fr: "Voici M. Yilmaz. Il vient de Turquie et habite maintenant à Cologne. M. Yilmaz est dentiste et travaille dans un cabinet au centre-ville. Sa femme est enseignante dans une école. Ils ont deux enfants. Son travail lui plaît beaucoup.",
      en: "This is Mr Yilmaz. He comes from Turkey and now lives in Cologne. Mr Yilmaz is a dentist and works in a practice in the centre. His wife is a teacher at a school. They have two children. Mr Yilmaz enjoys his work a lot.",
    },
    questions: [
      { q: { de: "Was ist Herr Yilmaz von Beruf?", ar: "ما مهنة السيّد يلماز؟", fr: "Quel est le métier de M. Yilmaz ?", en: "What is Mr Yilmaz's job?" }, a: { de: "Er ist Zahnarzt.", ar: "هو طبيب أسنان.", fr: "Il est dentiste.", en: "He is a dentist." } },
      { q: { de: "Wo arbeitet seine Frau?", ar: "أين تعمل زوجته؟", fr: "Où travaille sa femme ?", en: "Where does his wife work?" }, a: { de: "Sie arbeitet an einer Schule.", ar: "تعمل في مدرسة.", fr: "Elle travaille dans une école.", en: "She works at a school." } },
    ],
    writingPrompt: { ar: "اكتب 3–4 جُمل عن مهنة شخص تعرفه (المهنة، مكان العمل، البلد).", fr: "Écrivez 3–4 phrases sur le métier d'une personne (métier, lieu de travail, pays).", en: "Write 3–4 sentences about someone's job (profession, workplace, country)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت التحدّث عن المهن وأماكن العمل، والمهنة بعد sein بدون أداة، وصيغة المؤنّث -in، والفعل arbeiten، ومخاطبة ihr.",
      fr: "Vous avez appris à parler des métiers et des lieux de travail, le métier après sein sans article, le féminin en -in, le verbe arbeiten et l'adresse avec ihr.",
      en: "You learned to talk about jobs and workplaces, jobs after sein without an article, the -in feminine, the verb arbeiten, and addressing with ihr.",
    },
    vocab: ["der Beruf", "der Arzt / die Ärztin", "der Lehrer / die Lehrerin", "das Büro", "das Krankenhaus", "arbeiten", "machen"],
    grammar: [
      { ar: "المهنة بعد sein بلا أداة: Ich bin Arzt.", fr: "métier après sein sans article : Ich bin Arzt.", en: "job after sein with no article: Ich bin Arzt." },
      { ar: "المؤنّث: -in (Arzt → Ärztin).", fr: "féminin : -in (Arzt → Ärztin).", en: "feminine: -in (Arzt → Ärztin)." },
      { ar: "arbeiten: du arbeitest, er arbeitet (إضافة -e).", fr: "arbeiten : du arbeitest, er arbeitet (ajout de -e).", en: "arbeiten: du arbeitest, er arbeitet (extra -e)." },
    ],
    expressions: ["Was sind Sie von Beruf?", "Ich arbeite als …", "Wo arbeitest du?"],
  },
  wiederholung: {
    overview: {
      ar: "راجع أسماء المهن (مذكّر/مؤنّث) وتصريف arbeiten، وتدرّب على السؤال عن مهنة زملائك.",
      fr: "Révisez les métiers (masculin/féminin) et la conjugaison de arbeiten, et entraînez-vous à demander le métier.",
      en: "Review job names (masculine/feminine) and the conjugation of arbeiten, and practise asking about jobs.",
    },
    points: [
      { de: "Ich bin Arzt / Ärztin.", ar: "المهنة بلا أداة + المؤنّث.", fr: "métier sans article + féminin.", en: "job without article + feminine." },
      { de: "du arbeitest – er arbeitet", ar: "إضافة -e في arbeiten.", fr: "le -e de arbeiten.", en: "the extra -e in arbeiten." },
      { de: "Was macht ihr beruflich?", ar: "السؤال بصيغة ihr.", fr: "question avec ihr.", en: "question with ihr." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر الصيغة الصحيحة.", fr: "Choisissez la bonne forme.", en: "Choose the correct form." }, question: "Ich bin ___ von Beruf.", options: ["Lehrer", "ein Lehrer", "der Lehrer"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "صرّف arbeiten مع «du».", fr: "Conjuguez arbeiten (du).", en: "Conjugate arbeiten (du)." }, question: "Wo ___ du?", answer: "arbeitest" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق المهنة مع صيغتها المؤنّثة.", fr: "Associez le métier à son féminin.", en: "Match the job to its feminine." },
      pairs: [
        { de: "der Arzt", tr: { ar: "die Ärztin", fr: "die Ärztin", en: "die Ärztin" } },
        { de: "der Koch", tr: { ar: "die Köchin", fr: "die Köchin", en: "die Köchin" } },
        { de: "der Student", tr: { ar: "die Studentin", fr: "die Studentin", en: "die Studentin" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "أين يعمل الطبيب؟", fr: "Où travaille le médecin ?", en: "Where does a doctor work?" }, question: "Der Arzt arbeitet im ___.", options: ["Krankenhaus", "Restaurant", "Büro"], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "الصيغة المؤنّثة لـ der Lehrer.", fr: "Le féminin de der Lehrer.", en: "Feminine of der Lehrer." }, question: "der Lehrer → die ___", options: ["Lehrerin", "Lehrin", "Lehrerine"], correct: 0 },
    { id: "t2", type: "fill", prompt: { ar: "أكمل: المهنة بعد sein.", fr: "Complétez : métier après sein.", en: "Fill in: job after sein." }, question: "Sie ist ___ (Ärztin).", answer: "Ärztin" },
    { id: "t3", type: "mcq", prompt: { ar: "أي سؤال صحيح؟", fr: "Quelle question est correcte ?", en: "Which question is correct?" }, question: "beruflich:", options: ["Was machst du beruflich?", "Was du machst beruflich?", "Beruflich was machst du?"], correct: 0 },
    { id: "t4", type: "fill", prompt: { ar: "صرّف machen مع «ihr».", fr: "Conjuguez machen (ihr).", en: "Conjugate machen (ihr)." }, question: "Was ___ ihr?", answer: "macht" },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «das Büro»؟", fr: "Que signifie « das Büro » ?", en: "What does “das Büro” mean?" }, question: "das Büro", options: ["المكتب / le bureau / the office", "المستشفى / l'hôpital / the hospital", "المدرسة / l'école / the school"], correct: 0 },
  ],
};

/* ===================================================================== */
/* Lektion 03 — „Das ist meine Schwester.“ (Familie, Possessivartikel)   */
/* ===================================================================== */

const L03: LessonContent = {
  lernziele: [
    { ar: "تقديم أفراد العائلة والتحدّث عنهم.", fr: "Présenter et parler des membres de la famille.", en: "Introduce and talk about family members." },
    { ar: "استعمال أدوات الملكية (mein/dein/sein/ihr).", fr: "Utiliser les possessifs (mein/dein/sein/ihr).", en: "Use possessive articles (mein/dein/sein/ihr)." },
    { ar: "التمييز بين das ist و das sind.", fr: "Distinguer das ist et das sind.", en: "Distinguish das ist and das sind." },
    { ar: "وصف الحالة الاجتماعية (ledig/verheiratet).", fr: "Décrire l'état civil (ledig/verheiratet).", en: "Describe marital status (ledig/verheiratet)." },
  ],
  wortschatz: [
    { de: "Familie", article: "die", plural: "Familien", tr: { ar: "العائلة", fr: "la famille", en: "the family" }, example: { de: "Meine Familie ist groß.", ar: "عائلتي كبيرة.", fr: "Ma famille est grande.", en: "My family is big." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Mutter", article: "die", plural: "Mütter", tr: { ar: "الأمّ", fr: "la mère", en: "the mother" }, example: { de: "Meine Mutter heißt Sabine.", ar: "أمّي اسمها زابينه.", fr: "Ma mère s'appelle Sabine.", en: "My mother's name is Sabine." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Vater", article: "der", plural: "Väter", tr: { ar: "الأب", fr: "le père", en: "the father" }, example: { de: "Mein Vater arbeitet viel.", ar: "أبي يعمل كثيراً.", fr: "Mon père travaille beaucoup.", en: "My father works a lot." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Eltern", article: "die", plural: "Eltern", tr: { ar: "الوالدان", fr: "les parents", en: "the parents" }, example: { de: "Meine Eltern wohnen in Wien.", ar: "والداي يسكنان في فيينّا.", fr: "Mes parents habitent à Vienne.", en: "My parents live in Vienna." }, category: { ar: "اسم (جمع)", fr: "nom (pluriel)", en: "noun (plural)" } },
    { de: "Schwester", article: "die", plural: "Schwestern", tr: { ar: "الأخت", fr: "la sœur", en: "the sister" }, example: { de: "Das ist meine Schwester.", ar: "هذه أختي.", fr: "C'est ma sœur.", en: "This is my sister." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Bruder", article: "der", plural: "Brüder", tr: { ar: "الأخ", fr: "le frère", en: "the brother" }, example: { de: "Mein Bruder ist zehn Jahre alt.", ar: "أخي عمره عشر سنوات.", fr: "Mon frère a dix ans.", en: "My brother is ten years old." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Geschwister", article: "die", plural: "Geschwister", tr: { ar: "الإخوة (الأشقّاء)", fr: "les frères et sœurs", en: "the siblings" }, example: { de: "Hast du Geschwister?", ar: "هل لديك إخوة؟", fr: "As-tu des frères et sœurs ?", en: "Do you have siblings?" }, category: { ar: "اسم (جمع)", fr: "nom (pluriel)", en: "noun (plural)" } },
    { de: "Tochter", article: "die", plural: "Töchter", tr: { ar: "الابنة", fr: "la fille", en: "the daughter" }, example: { de: "Ihre Tochter ist Studentin.", ar: "ابنتها طالبة.", fr: "Sa fille est étudiante.", en: "Her daughter is a student." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Sohn", article: "der", plural: "Söhne", tr: { ar: "الابن", fr: "le fils", en: "the son" }, example: { de: "Mein Sohn heißt Leon.", ar: "ابني اسمه ليون.", fr: "Mon fils s'appelle Leon.", en: "My son's name is Leon." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kind", article: "das", plural: "Kinder", tr: { ar: "الطفل", fr: "l'enfant", en: "the child" }, example: { de: "Sie haben drei Kinder.", ar: "لديهم ثلاثة أطفال.", fr: "Ils ont trois enfants.", en: "They have three children." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Oma", article: "die", plural: "Omas", tr: { ar: "الجدّة", fr: "la mamie", en: "the grandma" }, example: { de: "Meine Oma kocht gut.", ar: "جدّتي تطبخ جيّداً.", fr: "Ma mamie cuisine bien.", en: "My grandma cooks well." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Opa", article: "der", plural: "Opas", tr: { ar: "الجدّ", fr: "le papi", en: "the grandpa" }, example: { de: "Mein Opa ist 80 Jahre alt.", ar: "جدّي عمره 80 سنة.", fr: "Mon papi a 80 ans.", en: "My grandpa is 80 years old." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Großmutter", article: "die", plural: "Großmütter", tr: { ar: "الجدّة", fr: "la grand-mère", en: "the grandmother" }, example: { de: "Meine Großmutter wohnt im Dorf.", ar: "جدّتي تسكن في القرية.", fr: "Ma grand-mère habite au village.", en: "My grandmother lives in the village." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Großvater", article: "der", plural: "Großväter", tr: { ar: "الجدّ", fr: "le grand-père", en: "the grandfather" }, example: { de: "Der Großvater liest viel.", ar: "الجدّ يقرأ كثيراً.", fr: "Le grand-père lit beaucoup.", en: "The grandfather reads a lot." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Tante", article: "die", plural: "Tanten", tr: { ar: "العمّة / الخالة", fr: "la tante", en: "the aunt" }, example: { de: "Meine Tante kommt zu Besuch.", ar: "عمّتي تأتي للزيارة.", fr: "Ma tante vient en visite.", en: "My aunt is coming to visit." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Onkel", article: "der", plural: "Onkel", tr: { ar: "العمّ / الخال", fr: "l'oncle", en: "the uncle" }, example: { de: "Mein Onkel wohnt in Hamburg.", ar: "عمّي يسكن في هامبورغ.", fr: "Mon oncle habite à Hambourg.", en: "My uncle lives in Hamburg." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Mann", article: "der", plural: "Männer", tr: { ar: "الزوج", fr: "le mari", en: "the husband" }, example: { de: "Ihr Mann ist Lehrer.", ar: "زوجها معلّم.", fr: "Son mari est enseignant.", en: "Her husband is a teacher." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Frau", article: "die", plural: "Frauen", tr: { ar: "الزوجة", fr: "l'épouse", en: "the wife" }, example: { de: "Seine Frau heißt Maria.", ar: "زوجته اسمها ماريا.", fr: "Sa femme s'appelle Maria.", en: "His wife's name is Maria." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Baby", article: "das", plural: "Babys", tr: { ar: "الرضيع", fr: "le bébé", en: "the baby" }, example: { de: "Das Baby schläft.", ar: "الرضيع نائم.", fr: "Le bébé dort.", en: "The baby is sleeping." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "ledig", tr: { ar: "أعزب / عزباء", fr: "célibataire", en: "single" }, example: { de: "Ich bin ledig.", ar: "أنا أعزب.", fr: "Je suis célibataire.", en: "I am single." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "verheiratet", tr: { ar: "متزوّج", fr: "marié(e)", en: "married" }, example: { de: "Meine Schwester ist verheiratet.", ar: "أختي متزوّجة.", fr: "Ma sœur est mariée.", en: "My sister is married." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "geschieden", tr: { ar: "مطلّق", fr: "divorcé(e)", en: "divorced" }, example: { de: "Er ist geschieden.", ar: "هو مطلّق.", fr: "Il est divorcé.", en: "He is divorced." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "haben", tr: { ar: "يملك / لديه", fr: "avoir", en: "to have" }, example: { de: "Ich habe einen Bruder.", ar: "لديّ أخ.", fr: "J'ai un frère.", en: "I have a brother." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "heiraten", tr: { ar: "يتزوّج", fr: "se marier", en: "to marry" }, example: { de: "Sie heiraten im Sommer.", ar: "سيتزوّجان في الصيف.", fr: "Ils se marient en été.", en: "They are getting married in summer." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "lieben", tr: { ar: "يحبّ", fr: "aimer", en: "to love" }, example: { de: "Ich liebe meine Familie.", ar: "أحبّ عائلتي.", fr: "J'aime ma famille.", en: "I love my family." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
  ],
  grammatik: [
    {
      title: { ar: "أدوات الملكية في الرفع (Nominativ)", fr: "Les possessifs au nominatif", en: "Possessive articles in the nominative" },
      explanation: {
        ar: "تتبع أداة الملكية جنس الاسم: مع المذكّر/المحايد بلا نهاية (mein Bruder, mein Kind)، ومع المؤنّث والجمع تأخذ -e (meine Schwester, meine Eltern). dein=ملكك، sein=ملكه، ihr=ملكها.",
        fr: "Le possessif suit le genre du nom : masculin/neutre sans terminaison (mein Bruder, mein Kind), féminin et pluriel avec -e (meine Schwester, meine Eltern). dein = ton, sein = son (à lui), ihr = son (à elle).",
        en: "The possessive follows the noun's gender: masculine/neuter with no ending (mein Bruder, mein Kind), feminine and plural with -e (meine Schwester, meine Eltern). dein = your, sein = his, ihr = her.",
      },
      table: {
        headers: ["", "maskulin / neutrum", "feminin / Plural"],
        rows: [
          ["ich", "mein (Vater/Kind)", "meine (Mutter/Eltern)"],
          ["du", "dein", "deine"],
          ["er", "sein", "seine"],
          ["sie", "ihr", "ihre"],
        ],
      },
      examples: [
        { de: "Das ist mein Bruder.", ar: "هذا أخي.", fr: "C'est mon frère.", en: "This is my brother." },
        { de: "Das ist meine Schwester.", ar: "هذه أختي.", fr: "C'est ma sœur.", en: "This is my sister." },
        { de: "Ihre Kinder sind klein.", ar: "أطفالها صغار.", fr: "Ses enfants sont petits.", en: "Her children are small." },
      ],
      mistakes: [
        { wrong: "Das ist mein Schwester.", right: "Das ist meine Schwester.", note: { ar: "مع المؤنّث نضيف -e: meine.", fr: "Au féminin, on ajoute -e : meine.", en: "With feminine add -e: meine." } },
      ],
    },
    {
      title: { ar: "das ist / das sind", fr: "das ist / das sind", en: "das ist / das sind" },
      explanation: {
        ar: "نستعمل «Das ist …» للمفرد و«Das sind …» للجمع عند تقديم الأشخاص أو الأشياء.",
        fr: "On utilise « Das ist … » au singulier et « Das sind … » au pluriel pour présenter des personnes ou des choses.",
        en: "Use “Das ist …” for singular and “Das sind …” for plural to introduce people or things.",
      },
      examples: [
        { de: "Das ist meine Mutter.", ar: "هذه أمّي.", fr: "C'est ma mère.", en: "This is my mother." },
        { de: "Das sind meine Eltern.", ar: "هؤلاء والداي.", fr: "Ce sont mes parents.", en: "These are my parents." },
      ],
      mistakes: [
        { wrong: "Das ist meine Eltern.", right: "Das sind meine Eltern.", note: { ar: "مع الجمع نستعمل sind.", fr: "Au pluriel, on utilise sind.", en: "With plural use sind." } },
      ],
    },
    {
      title: { ar: "الفعل haben", fr: "Le verbe haben", en: "The verb haben" },
      explanation: {
        ar: "haben فعل شاذّ مهمّ للتعبير عن الملكية: ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.",
        fr: "haben est un verbe irrégulier important pour la possession : ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.",
        en: "haben is an important irregular verb for possession: ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.",
      },
      table: {
        headers: ["Pronomen", "haben"],
        rows: [
          ["ich", "habe"],
          ["du", "hast"],
          ["er/sie/es", "hat"],
          ["wir", "haben"],
          ["ihr", "habt"],
          ["sie/Sie", "haben"],
        ],
      },
      examples: [
        { de: "Ich habe zwei Schwestern.", ar: "لديّ أختان.", fr: "J'ai deux sœurs.", en: "I have two sisters." },
        { de: "Hast du Geschwister?", ar: "هل لديك إخوة؟", fr: "As-tu des frères et sœurs ?", en: "Do you have siblings?" },
      ],
      mistakes: [
        { wrong: "Du habst einen Bruder.", right: "Du hast einen Bruder.", note: { ar: "الصيغة الصحيحة: du hast.", fr: "La forme correcte : du hast.", en: "Correct form: du hast." } },
      ],
    },
  ],
  redemittel: [
    { de: "Das ist mein/meine …", tr: { ar: "هذا/هذه …", fr: "C'est mon/ma …", en: "This is my …" } },
    { de: "Das sind meine …", tr: { ar: "هؤلاء …", fr: "Ce sont mes …", en: "These are my …" } },
    { de: "Hast du Geschwister?", tr: { ar: "هل لديك إخوة؟", fr: "As-tu des frères et sœurs ?", en: "Do you have siblings?" } },
    { de: "Ich habe einen Bruder / eine Schwester.", tr: { ar: "لديّ أخ / أخت.", fr: "J'ai un frère / une sœur.", en: "I have a brother / a sister." } },
    { de: "Bist du verheiratet? – Nein, ich bin ledig.", tr: { ar: "هل أنت متزوّج؟ – لا، أنا أعزب.", fr: "Es-tu marié ? – Non, je suis célibataire.", en: "Are you married? – No, I'm single." } },
    { de: "Meine Familie wohnt in …", tr: { ar: "عائلتي تسكن في …", fr: "Ma famille habite à …", en: "My family lives in …" } },
  ],
  dialog: [
    { speaker: "Sara", de: "Schau mal, das ist ein Foto von meiner Familie.", tr: { ar: "انظري، هذه صورة لعائلتي.", fr: "Regarde, c'est une photo de ma famille.", en: "Look, this is a photo of my family." } },
    { speaker: "Jan", de: "Schön! Wer ist das?", tr: { ar: "جميلة! من هذا؟", fr: "Jolie ! Qui est-ce ?", en: "Nice! Who is this?" } },
    { speaker: "Sara", de: "Das ist meine Schwester Lena und das sind meine Eltern.", tr: { ar: "هذه أختي لينا وهؤلاء والداي.", fr: "C'est ma sœur Lena et ce sont mes parents.", en: "This is my sister Lena and these are my parents." } },
    { speaker: "Jan", de: "Hast du auch einen Bruder?", tr: { ar: "هل لديك أخ أيضاً؟", fr: "As-tu aussi un frère ?", en: "Do you also have a brother?" } },
    { speaker: "Sara", de: "Ja, mein Bruder heißt Tim. Er ist noch klein.", tr: { ar: "نعم، أخي اسمه تيم. ما زال صغيراً.", fr: "Oui, mon frère s'appelle Tim. Il est encore petit.", en: "Yes, my brother is called Tim. He is still small." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Herr Alt", de: "Frau Berg, haben Sie Kinder?", tr: { ar: "سيّدة بيرغ، هل لديك أطفال؟", fr: "Mme Berg, avez-vous des enfants ?", en: "Mrs Berg, do you have children?" } },
      { speaker: "Frau Berg", de: "Ja, ich habe eine Tochter und einen Sohn.", tr: { ar: "نعم، لديّ ابنة وابن.", fr: "Oui, j'ai une fille et un fils.", en: "Yes, I have a daughter and a son." } },
      { speaker: "Herr Alt", de: "Und sind Sie verheiratet?", tr: { ar: "وهل أنت متزوّجة؟", fr: "Et êtes-vous mariée ?", en: "And are you married?" } },
      { speaker: "Frau Berg", de: "Ja, mein Mann heißt Paul. Meine Eltern wohnen auch bei uns.", tr: { ar: "نعم، زوجي اسمه باول. ووالداي يسكنان معنا أيضاً.", fr: "Oui, mon mari s'appelle Paul. Mes parents habitent aussi chez nous.", en: "Yes, my husband is called Paul. My parents live with us too." } },
    ],
    questions: [
      { q: { de: "Wie viele Kinder hat Frau Berg?", ar: "كم طفلاً لدى السيّدة بيرغ؟", fr: "Combien d'enfants a Mme Berg ?", en: "How many children does Mrs Berg have?" }, a: { de: "Sie hat zwei Kinder.", ar: "لديها طفلان.", fr: "Elle a deux enfants.", en: "She has two children." } },
      { q: { de: "Wie heißt ihr Mann?", ar: "ما اسم زوجها؟", fr: "Comment s'appelle son mari ?", en: "What is her husband's name?" }, a: { de: "Ihr Mann heißt Paul.", ar: "زوجها اسمه باول.", fr: "Son mari s'appelle Paul.", en: "Her husband is called Paul." } },
    ],
    speaking: [
      { de: "Zeigen Sie ein Familienfoto und sagen Sie: „Das ist …“.", ar: "اعرض صورة عائلية وقل: «Das ist …».", fr: "Montrez une photo de famille et dites : « Das ist … ».", en: "Show a family photo and say: “Das ist …”." },
      { de: "Fragen Sie Ihren Partner: „Hast du Geschwister?“", ar: "اسأل شريكك: «هل لديك إخوة؟»", fr: "Demandez : « As-tu des frères et sœurs ? »", en: "Ask your partner: “Do you have siblings?”" },
    ],
  },
  lesenSchreiben: {
    text: "Hallo, ich heiße Amir. Meine Familie ist nicht sehr groß. Ich habe eine Schwester, sie heißt Dina und ist verheiratet. Mein Vater ist Ingenieur und meine Mutter ist Lehrerin. Meine Großeltern wohnen in Marokko. Ich liebe meine Familie sehr.",
    textTr: {
      ar: "مرحباً، اسمي أمير. عائلتي ليست كبيرة جدّاً. لديّ أخت اسمها دينا وهي متزوّجة. أبي مهندس وأمّي معلّمة. جدّاي يسكنان في المغرب. أحبّ عائلتي كثيراً.",
      fr: "Bonjour, je m'appelle Amir. Ma famille n'est pas très grande. J'ai une sœur, elle s'appelle Dina et elle est mariée. Mon père est ingénieur et ma mère est enseignante. Mes grands-parents habitent au Maroc. J'aime beaucoup ma famille.",
      en: "Hello, my name is Amir. My family is not very big. I have a sister, her name is Dina and she is married. My father is an engineer and my mother is a teacher. My grandparents live in Morocco. I love my family very much.",
    },
    questions: [
      { q: { de: "Wie heißt Amirs Schwester?", ar: "ما اسم أخت أمير؟", fr: "Comment s'appelle la sœur d'Amir ?", en: "What is Amir's sister's name?" }, a: { de: "Sie heißt Dina.", ar: "اسمها دينا.", fr: "Elle s'appelle Dina.", en: "Her name is Dina." } },
      { q: { de: "Was ist Amirs Mutter von Beruf?", ar: "ما مهنة أمّ أمير؟", fr: "Quel est le métier de la mère d'Amir ?", en: "What is Amir's mother's job?" }, a: { de: "Sie ist Lehrerin.", ar: "هي معلّمة.", fr: "Elle est enseignante.", en: "She is a teacher." } },
    ],
    writingPrompt: { ar: "اكتب 4 جُمل عن عائلتك مستعملاً mein/meine.", fr: "Écrivez 4 phrases sur votre famille avec mein/meine.", en: "Write 4 sentences about your family using mein/meine." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت أسماء أفراد العائلة، وأدوات الملكية في الرفع، والفرق بين das ist/das sind، وتصريف haben.",
      fr: "Vous avez appris les membres de la famille, les possessifs au nominatif, das ist/das sind et le verbe haben.",
      en: "You learned family members, possessives in the nominative, das ist/das sind, and the verb haben.",
    },
    vocab: ["die Familie", "die Mutter / der Vater", "die Schwester / der Bruder", "die Eltern", "das Kind", "haben"],
    grammar: [
      { ar: "mein (مذكّر/محايد) ↔ meine (مؤنّث/جمع)", fr: "mein (masc./neutre) ↔ meine (fém./pluriel)", en: "mein (masc./neut.) ↔ meine (fem./plural)" },
      { ar: "Das ist (مفرد) ↔ Das sind (جمع)", fr: "Das ist (singulier) ↔ Das sind (pluriel)", en: "Das ist (singular) ↔ Das sind (plural)" },
      { ar: "haben: ich habe, du hast, er hat", fr: "haben : ich habe, du hast, er hat", en: "haben: ich habe, du hast, er hat" },
    ],
    expressions: ["Das ist meine Schwester.", "Ich habe einen Bruder.", "Bist du verheiratet?"],
  },
  wiederholung: {
    overview: {
      ar: "راجع أدوات الملكية وتصريف haben، وتدرّب على وصف عائلتك بصورة.",
      fr: "Révisez les possessifs et haben, et entraînez-vous à décrire votre famille avec une photo.",
      en: "Review the possessives and haben, and practise describing your family with a photo.",
    },
    points: [
      { de: "mein Bruder – meine Schwester", ar: "مطابقة الملكية للجنس.", fr: "accord du possessif au genre.", en: "possessive agreeing with gender." },
      { de: "Das sind meine Eltern.", ar: "الجمع مع sind.", fr: "pluriel avec sind.", en: "plural with sind." },
      { de: "Ich habe – du hast – er hat", ar: "تصريف haben.", fr: "conjugaison de haben.", en: "haben conjugation." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر أداة الملكية الصحيحة.", fr: "Choisissez le bon possessif.", en: "Choose the correct possessive." }, question: "Das ist ___ Schwester.", options: ["meine", "mein", "mein e"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "أكمل: ist أم sind؟", fr: "Complétez : ist ou sind ?", en: "Fill in: ist or sind?" }, question: "Das ___ meine Eltern.", answer: "sind" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الكلمة مع ترجمتها.", fr: "Associez le mot à sa traduction.", en: "Match the word to its translation." },
      pairs: [
        { de: "der Bruder", tr: { ar: "الأخ", fr: "le frère", en: "the brother" } },
        { de: "die Tochter", tr: { ar: "الابنة", fr: "la fille", en: "the daughter" } },
        { de: "die Eltern", tr: { ar: "الوالدان", fr: "les parents", en: "the parents" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "صرّف haben مع «du».", fr: "Conjuguez haben (du).", en: "Conjugate haben (du)." }, question: "___ du Geschwister?", answer: "Hast" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "أداة الملكية مع der Vater.", fr: "Le possessif avec der Vater.", en: "The possessive with der Vater." }, question: "Das ist ___ Vater.", options: ["mein", "meine", "meinen"], correct: 0 },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الصحيح للجمع.", fr: "Choisissez pour le pluriel.", en: "Choose for the plural." }, question: "Das ___ meine Kinder.", options: ["sind", "ist", "bist"], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "صرّف haben مع «er».", fr: "Conjuguez haben (er).", en: "Conjugate haben (er)." }, question: "Er ___ einen Sohn.", answer: "hat" },
    { id: "t4", type: "fill", prompt: { ar: "اكتب جمع das Kind.", fr: "Écrivez le pluriel de das Kind.", en: "Write the plural of das Kind." }, question: "das Kind → die ___", answer: "Kinder" },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «verheiratet»؟", fr: "Que signifie « verheiratet » ?", en: "What does “verheiratet” mean?" }, question: "verheiratet", options: ["متزوّج / marié / married", "أعزب / célibataire / single", "مطلّق / divorcé / divorced"], correct: 0 },
  ],
};

/* ===================================================================== */
/* Lektion 04 — „Das Bild ist so schön.“ (Wohnung, Möbel, Adjektive)     */
/* ===================================================================== */

const L04: LessonContent = {
  lernziele: [
    { ar: "تسمية الغرف والأثاث في البيت.", fr: "Nommer les pièces et les meubles de la maison.", en: "Name rooms and furniture in the home." },
    { ar: "وصف الأشياء بالصفات (كبير، جميل، جديد…).", fr: "Décrire des objets avec des adjectifs (grand, beau, neuf…).", en: "Describe things with adjectives (big, nice, new…)." },
    { ar: "التعبير عن الرأي بـ Wie findest du …?", fr: "Exprimer une opinion avec Wie findest du … ?", en: "Express an opinion with Wie findest du …?" },
    { ar: "استعمال الضمائر er/sie/es للأشياء.", fr: "Utiliser les pronoms er/sie/es pour les objets.", en: "Use the pronouns er/sie/es for objects." },
  ],
  wortschatz: [
    { de: "Bild", article: "das", plural: "Bilder", tr: { ar: "الصورة / اللوحة", fr: "le tableau / l'image", en: "the picture" }, example: { de: "Das Bild ist so schön.", ar: "اللوحة جميلة جدّاً.", fr: "Le tableau est si beau.", en: "The picture is so beautiful." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Wohnung", article: "die", plural: "Wohnungen", tr: { ar: "الشقّة", fr: "l'appartement", en: "the flat" }, example: { de: "Meine Wohnung ist klein.", ar: "شقّتي صغيرة.", fr: "Mon appartement est petit.", en: "My flat is small." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Zimmer", article: "das", plural: "Zimmer", tr: { ar: "الغرفة", fr: "la pièce / chambre", en: "the room" }, example: { de: "Das Zimmer ist hell.", ar: "الغرفة مضيئة.", fr: "La pièce est claire.", en: "The room is bright." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Küche", article: "die", plural: "Küchen", tr: { ar: "المطبخ", fr: "la cuisine", en: "the kitchen" }, example: { de: "Die Küche ist modern.", ar: "المطبخ عصري.", fr: "La cuisine est moderne.", en: "The kitchen is modern." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Tisch", article: "der", plural: "Tische", tr: { ar: "الطاولة", fr: "la table", en: "the table" }, example: { de: "Der Tisch ist neu.", ar: "الطاولة جديدة.", fr: "La table est neuve.", en: "The table is new." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Stuhl", article: "der", plural: "Stühle", tr: { ar: "الكرسي", fr: "la chaise", en: "the chair" }, example: { de: "Der Stuhl ist bequem.", ar: "الكرسي مريح.", fr: "La chaise est confortable.", en: "The chair is comfortable." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Bett", article: "das", plural: "Betten", tr: { ar: "السرير", fr: "le lit", en: "the bed" }, example: { de: "Das Bett ist groß.", ar: "السرير كبير.", fr: "Le lit est grand.", en: "The bed is big." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Schrank", article: "der", plural: "Schränke", tr: { ar: "الخزانة", fr: "l'armoire", en: "the cupboard" }, example: { de: "Der Schrank ist alt.", ar: "الخزانة قديمة.", fr: "L'armoire est vieille.", en: "The cupboard is old." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Sofa", article: "das", plural: "Sofas", tr: { ar: "الأريكة", fr: "le canapé", en: "the sofa" }, example: { de: "Das Sofa ist gemütlich.", ar: "الأريكة مريحة.", fr: "Le canapé est confortable.", en: "The sofa is cosy." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Lampe", article: "die", plural: "Lampen", tr: { ar: "المصباح", fr: "la lampe", en: "the lamp" }, example: { de: "Die Lampe ist modern.", ar: "المصباح عصري.", fr: "La lampe est moderne.", en: "The lamp is modern." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Fenster", article: "das", plural: "Fenster", tr: { ar: "النافذة", fr: "la fenêtre", en: "the window" }, example: { de: "Das Fenster ist offen.", ar: "النافذة مفتوحة.", fr: "La fenêtre est ouverte.", en: "The window is open." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Tür", article: "die", plural: "Türen", tr: { ar: "الباب", fr: "la porte", en: "the door" }, example: { de: "Die Tür ist weiß.", ar: "الباب أبيض.", fr: "La porte est blanche.", en: "The door is white." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Farbe", article: "die", plural: "Farben", tr: { ar: "اللون", fr: "la couleur", en: "the colour" }, example: { de: "Welche Farbe hat das Sofa?", ar: "ما لون الأريكة؟", fr: "De quelle couleur est le canapé ?", en: "What colour is the sofa?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "schön", tr: { ar: "جميل", fr: "beau / joli", en: "beautiful / nice" }, example: { de: "Die Wohnung ist schön.", ar: "الشقّة جميلة.", fr: "L'appartement est joli.", en: "The flat is nice." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "groß", tr: { ar: "كبير", fr: "grand", en: "big" }, example: { de: "Das Haus ist groß.", ar: "البيت كبير.", fr: "La maison est grande.", en: "The house is big." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "klein", tr: { ar: "صغير", fr: "petit", en: "small" }, example: { de: "Das Zimmer ist klein.", ar: "الغرفة صغيرة.", fr: "La pièce est petite.", en: "The room is small." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "neu", tr: { ar: "جديد", fr: "neuf / nouveau", en: "new" }, example: { de: "Der Tisch ist neu.", ar: "الطاولة جديدة.", fr: "La table est neuve.", en: "The table is new." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "alt", tr: { ar: "قديم", fr: "vieux / ancien", en: "old" }, example: { de: "Der Schrank ist alt.", ar: "الخزانة قديمة.", fr: "L'armoire est vieille.", en: "The cupboard is old." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "teuer", tr: { ar: "غالٍ", fr: "cher", en: "expensive" }, example: { de: "Die Lampe ist teuer.", ar: "المصباح غالٍ.", fr: "La lampe est chère.", en: "The lamp is expensive." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "billig", tr: { ar: "رخيص", fr: "bon marché", en: "cheap" }, example: { de: "Der Stuhl ist billig.", ar: "الكرسي رخيص.", fr: "La chaise est bon marché.", en: "The chair is cheap." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "gemütlich", tr: { ar: "مريح / دافئ", fr: "confortable / cosy", en: "cosy" }, example: { de: "Das Wohnzimmer ist gemütlich.", ar: "غرفة الجلوس مريحة.", fr: "Le salon est confortable.", en: "The living room is cosy." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "rot", tr: { ar: "أحمر", fr: "rouge", en: "red" }, example: { de: "Das Sofa ist rot.", ar: "الأريكة حمراء.", fr: "Le canapé est rouge.", en: "The sofa is red." }, category: { ar: "لون", fr: "couleur", en: "colour" } },
    { de: "blau", tr: { ar: "أزرق", fr: "bleu", en: "blue" }, example: { de: "Die Tür ist blau.", ar: "الباب أزرق.", fr: "La porte est bleue.", en: "The door is blue." }, category: { ar: "لون", fr: "couleur", en: "colour" } },
    { de: "grün", tr: { ar: "أخضر", fr: "vert", en: "green" }, example: { de: "Die Lampe ist grün.", ar: "المصباح أخضر.", fr: "La lampe est verte.", en: "The lamp is green." }, category: { ar: "لون", fr: "couleur", en: "colour" } },
    { de: "finden", tr: { ar: "يجد / يرى (رأيه)", fr: "trouver", en: "to find / think" }, example: { de: "Wie findest du das Bild?", ar: "ما رأيك في اللوحة؟", fr: "Comment trouves-tu le tableau ?", en: "What do you think of the picture?" }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "kosten", tr: { ar: "يُكلّف (ثمن)", fr: "coûter", en: "to cost" }, example: { de: "Was kostet der Tisch?", ar: "كم ثمن الطاولة؟", fr: "Combien coûte la table ?", en: "How much does the table cost?" }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
  ],
  grammatik: [
    {
      title: { ar: "الصفة بعد sein (بلا نهاية)", fr: "L'adjectif après sein (sans terminaison)", en: "Adjectives after sein (no ending)" },
      explanation: {
        ar: "عندما تأتي الصفة بعد الفعل sein فإنها لا تأخذ أي نهاية: «Das Bild ist schön». نقوّي المعنى بـ sehr (جدّاً) أو so (هكذا/جدّاً).",
        fr: "Après le verbe sein, l'adjectif ne prend aucune terminaison : « Das Bild ist schön ». On renforce avec sehr (très) ou so (si).",
        en: "After the verb sein, the adjective takes no ending: “Das Bild ist schön”. Intensify with sehr (very) or so (so).",
      },
      table: {
        headers: ["Nomen", "sein", "Adjektiv"],
        rows: [
          ["Das Zimmer", "ist", "groß."],
          ["Die Lampe", "ist", "sehr teuer."],
          ["Das Bild", "ist", "so schön."],
        ],
      },
      examples: [
        { de: "Die Wohnung ist sehr gemütlich.", ar: "الشقّة مريحة جدّاً.", fr: "L'appartement est très confortable.", en: "The flat is very cosy." },
        { de: "Der Stuhl ist nicht teuer.", ar: "الكرسي ليس غالياً.", fr: "La chaise n'est pas chère.", en: "The chair is not expensive." },
      ],
      mistakes: [
        { wrong: "Das ist ein schöne Bild.", right: "Das Bild ist schön.", note: { ar: "بعد sein لا نهاية للصفة.", fr: "Après sein, pas de terminaison.", en: "After sein, no adjective ending." } },
      ],
    },
    {
      title: { ar: "النفي بـ nicht", fr: "La négation avec nicht", en: "Negation with nicht" },
      explanation: {
        ar: "ننفي الصفة أو الجملة بـ nicht، وتأتي nicht قبل الصفة: «Das Zimmer ist nicht groß».",
        fr: "On nie un adjectif ou une phrase avec nicht, placé avant l'adjectif : « Das Zimmer ist nicht groß ».",
        en: "Negate an adjective or sentence with nicht, placed before the adjective: “Das Zimmer ist nicht groß”.",
      },
      examples: [
        { de: "Die Küche ist nicht klein.", ar: "المطبخ ليس صغيراً.", fr: "La cuisine n'est pas petite.", en: "The kitchen is not small." },
        { de: "Das Sofa ist nicht billig.", ar: "الأريكة ليست رخيصة.", fr: "Le canapé n'est pas bon marché.", en: "The sofa is not cheap." },
      ],
      mistakes: [
        { wrong: "Das Zimmer nicht ist groß.", right: "Das Zimmer ist nicht groß.", note: { ar: "nicht بعد الفعل وقبل الصفة.", fr: "nicht après le verbe, avant l'adjectif.", en: "nicht after the verb, before the adjective." } },
      ],
    },
    {
      title: { ar: "ضمائر الأشياء er/sie/es + الفعل finden", fr: "Pronoms er/sie/es + le verbe finden", en: "Object pronouns er/sie/es + the verb finden" },
      explanation: {
        ar: "نعوّض الاسم بضمير حسب أداته: der → er، die → sie، das → es. نسأل عن الرأي: «Wie findest du …?» والجواب بالضمير: «Ich finde ihn/sie/es schön».",
        fr: "On remplace le nom par un pronom selon l'article : der → er, die → sie, das → es. On demande l'avis : « Wie findest du … ? » réponse : « Ich finde … schön ».",
        en: "Replace the noun with a pronoun matching its article: der → er, die → sie, das → es. Ask opinions: “Wie findest du …?” answer: “Ich finde … schön”.",
      },
      table: {
        headers: ["Artikel", "Pronomen"],
        rows: [
          ["der Tisch", "er"],
          ["die Lampe", "sie"],
          ["das Bild", "es"],
        ],
      },
      examples: [
        { de: "Wie findest du die Lampe? – Ich finde sie schön.", ar: "ما رأيك في المصباح؟ – أراه جميلاً.", fr: "Comment trouves-tu la lampe ? – Je la trouve jolie.", en: "What do you think of the lamp? – I think it's nice." },
        { de: "Der Schrank? Ich finde ihn zu alt.", ar: "الخزانة؟ أراها قديمة جدّاً.", fr: "L'armoire ? Je la trouve trop vieille.", en: "The cupboard? I find it too old." },
      ],
    },
  ],
  redemittel: [
    { de: "Wie findest du …?", tr: { ar: "ما رأيك في …؟", fr: "Comment trouves-tu … ?", en: "What do you think of …?" } },
    { de: "Ich finde … schön / gut.", tr: { ar: "أرى … جميلاً / جيّداً.", fr: "Je trouve … beau / bien.", en: "I think … is nice / good." } },
    { de: "Das gefällt mir (nicht).", tr: { ar: "هذا يعجبني (لا يعجبني).", fr: "Ça (ne) me plaît (pas).", en: "I (don't) like that." } },
    { de: "Was kostet …? / Wie teuer ist …?", tr: { ar: "كم ثمن …؟", fr: "Combien coûte … ?", en: "How much is …?" } },
    { de: "Das ist (zu) teuer / billig.", tr: { ar: "هذا غالٍ / رخيص (جدّاً).", fr: "C'est (trop) cher / bon marché.", en: "That's (too) expensive / cheap." } },
    { de: "Welche Farbe hat …?", tr: { ar: "ما لون …؟", fr: "De quelle couleur est … ?", en: "What colour is …?" } },
  ],
  dialog: [
    { speaker: "Mia", de: "Schau, das ist meine neue Wohnung. Wie findest du sie?", tr: { ar: "انظر، هذه شقّتي الجديدة. ما رأيك فيها؟", fr: "Regarde, c'est mon nouvel appartement. Comment le trouves-tu ?", en: "Look, this is my new flat. What do you think of it?" } },
    { speaker: "Ben", de: "Sie ist sehr schön und hell! Ist das Sofa neu?", tr: { ar: "جميلة ومضيئة جدّاً! هل الأريكة جديدة؟", fr: "Il est très beau et clair ! Le canapé est-il neuf ?", en: "It's very nice and bright! Is the sofa new?" } },
    { speaker: "Mia", de: "Ja, aber es war nicht teuer. Ich finde es gemütlich.", tr: { ar: "نعم، لكنّها لم تكن غالية. أراها مريحة.", fr: "Oui, mais il n'était pas cher. Je le trouve confortable.", en: "Yes, but it wasn't expensive. I find it cosy." } },
    { speaker: "Ben", de: "Und das Bild da ist so schön! Welche Farbe ist das?", tr: { ar: "وتلك اللوحة جميلة جدّاً! ما هذا اللون؟", fr: "Et ce tableau est si beau ! Quelle est cette couleur ?", en: "And that picture is so beautiful! What colour is that?" } },
    { speaker: "Mia", de: "Das ist blau und grün. Das Bild kommt aus Marokko.", tr: { ar: "إنها أزرق وأخضر. اللوحة من المغرب.", fr: "C'est bleu et vert. Le tableau vient du Maroc.", en: "It's blue and green. The picture is from Morocco." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Verkäufer", de: "Guten Tag! Der Tisch hier ist sehr modern.", tr: { ar: "طاب يومك! هذه الطاولة عصرية جدّاً.", fr: "Bonjour ! Cette table est très moderne.", en: "Good day! This table here is very modern." } },
      { speaker: "Kundin", de: "Schön. Wie teuer ist der Tisch?", tr: { ar: "جميلة. كم ثمن الطاولة؟", fr: "Jolie. Combien coûte la table ?", en: "Nice. How much is the table?" } },
      { speaker: "Verkäufer", de: "Er kostet 200 Euro. Und die Stühle sind billig.", tr: { ar: "ثمنها 200 يورو. والكراسي رخيصة.", fr: "Elle coûte 200 euros. Et les chaises sont bon marché.", en: "It costs 200 euros. And the chairs are cheap." } },
      { speaker: "Kundin", de: "Gut, ich finde den Tisch schön. Ich nehme ihn.", tr: { ar: "جيّد، أرى الطاولة جميلة. سآخذها.", fr: "Bien, je trouve la table belle. Je la prends.", en: "Good, I think the table is nice. I'll take it." } },
    ],
    questions: [
      { q: { de: "Wie teuer ist der Tisch?", ar: "كم ثمن الطاولة؟", fr: "Combien coûte la table ?", en: "How much is the table?" }, a: { de: "Er kostet 200 Euro.", ar: "ثمنها 200 يورو.", fr: "Elle coûte 200 euros.", en: "It costs 200 euros." } },
      { q: { de: "Wie findet die Kundin den Tisch?", ar: "كيف ترى الزبونة الطاولة؟", fr: "Comment la cliente trouve-t-elle la table ?", en: "How does the customer find the table?" }, a: { de: "Sie findet ihn schön.", ar: "تراها جميلة.", fr: "Elle la trouve belle.", en: "She finds it nice." } },
    ],
    speaking: [
      { de: "Beschreiben Sie Ihr Zimmer: Was ist groß/klein/schön?", ar: "صِف غرفتك: ما الكبير/الصغير/الجميل؟", fr: "Décrivez votre chambre : qu'est-ce qui est grand/petit/beau ?", en: "Describe your room: what is big/small/nice?" },
      { de: "Fragen Sie: „Wie findest du mein Sofa?“", ar: "اسأل: «ما رأيك في أريكتي؟»", fr: "Demandez : « Comment trouves-tu mon canapé ? »", en: "Ask: “What do you think of my sofa?”" },
    ],
  },
  lesenSchreiben: {
    text: "Wohnung zu vermieten! Die Wohnung ist nicht groß, aber sehr gemütlich. Das Wohnzimmer ist hell und hat zwei große Fenster. Die Küche ist klein, aber modern. Das Schlafzimmer ist ruhig. Die Wohnung kostet 600 Euro im Monat. Sie ist perfekt für eine Person.",
    textTr: {
      ar: "شقّة للإيجار! الشقّة ليست كبيرة لكنّها مريحة جدّاً. غرفة الجلوس مضيئة ولها نافذتان كبيرتان. المطبخ صغير لكنّه عصري. غرفة النوم هادئة. إيجار الشقّة 600 يورو شهريّاً. مثالية لشخص واحد.",
      fr: "Appartement à louer ! L'appartement n'est pas grand, mais très confortable. Le salon est clair et a deux grandes fenêtres. La cuisine est petite, mais moderne. La chambre est calme. L'appartement coûte 600 euros par mois. Il est parfait pour une personne.",
      en: "Flat for rent! The flat is not big, but very cosy. The living room is bright and has two large windows. The kitchen is small, but modern. The bedroom is quiet. The flat costs 600 euros a month. It is perfect for one person.",
    },
    questions: [
      { q: { de: "Wie ist die Küche?", ar: "كيف هو المطبخ؟", fr: "Comment est la cuisine ?", en: "What is the kitchen like?" }, a: { de: "Sie ist klein, aber modern.", ar: "صغير لكنّه عصري.", fr: "Elle est petite, mais moderne.", en: "It is small, but modern." } },
      { q: { de: "Was kostet die Wohnung?", ar: "كم إيجار الشقّة؟", fr: "Combien coûte l'appartement ?", en: "How much is the flat?" }, a: { de: "Sie kostet 600 Euro im Monat.", ar: "600 يورو شهريّاً.", fr: "Il coûte 600 euros par mois.", en: "It costs 600 euros a month." } },
    ],
    writingPrompt: { ar: "اكتب 4 جُمل تصف فيها غرفتك أو شقّتك (الحجم، اللون، الأثاث).", fr: "Écrivez 4 phrases décrivant votre chambre ou appartement (taille, couleur, meubles).", en: "Write 4 sentences describing your room or flat (size, colour, furniture)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت أسماء الغرف والأثاث والألوان، والصفة بعد sein، والنفي بـ nicht، وضمائر الأشياء مع finden.",
      fr: "Vous avez appris les pièces, les meubles et les couleurs, l'adjectif après sein, la négation nicht et les pronoms d'objets avec finden.",
      en: "You learned rooms, furniture and colours, adjectives after sein, negation with nicht, and object pronouns with finden.",
    },
    vocab: ["die Wohnung", "das Zimmer", "der Tisch", "das Sofa", "die Lampe", "schön / groß / klein", "finden"],
    grammar: [
      { ar: "الصفة بعد sein بلا نهاية: Das Bild ist schön.", fr: "adjectif après sein sans terminaison : Das Bild ist schön.", en: "adjective after sein with no ending: Das Bild ist schön." },
      { ar: "nicht قبل الصفة: ist nicht groß.", fr: "nicht avant l'adjectif : ist nicht groß.", en: "nicht before the adjective: ist nicht groß." },
      { ar: "der→er, die→sie, das→es", fr: "der→er, die→sie, das→es", en: "der→er, die→sie, das→es" },
    ],
    expressions: ["Wie findest du …?", "Ich finde es schön.", "Was kostet …?"],
  },
  wiederholung: {
    overview: {
      ar: "راجع الصفات والألوان وضمائر الأشياء، وتدرّب على وصف أثاث بيتك وإبداء رأيك.",
      fr: "Révisez les adjectifs, les couleurs et les pronoms d'objets, et décrivez vos meubles en donnant votre avis.",
      en: "Review adjectives, colours and object pronouns, and practise describing your furniture with opinions.",
    },
    points: [
      { de: "Das Sofa ist schön / groß / neu.", ar: "صفة بعد sein.", fr: "adjectif après sein.", en: "adjective after sein." },
      { de: "Ich finde es nicht teuer.", ar: "النفي بـ nicht.", fr: "négation nicht.", en: "negation nicht." },
      { de: "der Tisch → er, die Lampe → sie", ar: "ضمائر الأشياء.", fr: "pronoms d'objets.", en: "object pronouns." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "أكمل الجملة بصفة بعد sein.", fr: "Complétez avec un adjectif après sein.", en: "Complete with an adjective after sein." }, question: "Das Zimmer ist ___.", options: ["groß", "großes", "der groß"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "اكتب ضمير الشيء لـ die Lampe.", fr: "Écrivez le pronom de die Lampe.", en: "Write the pronoun for die Lampe." }, question: "Die Lampe? Ich finde ___ schön.", answer: "sie" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الصفة مع عكسها.", fr: "Associez l'adjectif à son contraire.", en: "Match the adjective to its opposite." },
      pairs: [
        { de: "groß", tr: { ar: "klein", fr: "klein", en: "klein" } },
        { de: "neu", tr: { ar: "alt", fr: "alt", en: "alt" } },
        { de: "teuer", tr: { ar: "billig", fr: "billig", en: "billig" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "أين تأتي nicht؟", fr: "Où se place nicht ?", en: "Where does nicht go?" }, question: "Das Sofa ist ___ teuer.", options: ["nicht", "nein", "kein"], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "الصفة بعد sein.", fr: "L'adjectif après sein.", en: "Adjective after sein." }, question: "Die Küche ist ___.", options: ["modern", "moderne", "modernes"], correct: 0 },
    { id: "t2", type: "fill", prompt: { ar: "ضمير الشيء لـ der Tisch.", fr: "Le pronom de der Tisch.", en: "The pronoun for der Tisch." }, question: "Der Tisch? Ich finde ___ schön.", answer: "ihn" },
    { id: "t3", type: "mcq", prompt: { ar: "أيّ جملة منفيّة صحيحة؟", fr: "Quelle phrase négative est correcte ?", en: "Which negative sentence is correct?" }, question: "negativ:", options: ["Das Bild ist nicht schön.", "Das Bild nicht ist schön.", "Nicht das Bild ist schön."], correct: 0 },
    { id: "t4", type: "fill", prompt: { ar: "اكتب جمع das Fenster.", fr: "Pluriel de das Fenster.", en: "Plural of das Fenster." }, question: "das Fenster → die ___", answer: "Fenster" },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «gemütlich»؟", fr: "Que signifie « gemütlich » ?", en: "What does “gemütlich” mean?" }, question: "gemütlich", options: ["مريح / confortable / cosy", "غالٍ / cher / expensive", "قديم / vieux / old"], correct: 0 },
  ],
};

/* ===================================================================== */
/* Lektion 05 — „Ist das ein Tisch?“ (Ja/Nein-Fragen, ein/kein)          */
/* ===================================================================== */

const L05: LessonContent = {
  lernziele: [
    { ar: "تسمية الأغراض اليومية.", fr: "Nommer les objets du quotidien.", en: "Name everyday objects." },
    { ar: "طرح أسئلة نعم/لا والإجابة بـ ja/nein/doch.", fr: "Poser des questions oui/non et répondre par ja/nein/doch.", en: "Ask yes/no questions and answer with ja/nein/doch." },
    { ar: "استعمال الأداة النكرة ein/eine.", fr: "Utiliser l'article indéfini ein/eine.", en: "Use the indefinite article ein/eine." },
    { ar: "النفي بـ kein/keine.", fr: "La négation avec kein/keine.", en: "Negation with kein/keine." },
  ],
  wortschatz: [
    { de: "Kugelschreiber", article: "der", plural: "Kugelschreiber", tr: { ar: "قلم حبر جافّ", fr: "le stylo", en: "the pen" }, example: { de: "Ist das ein Kugelschreiber?", ar: "هل هذا قلم؟", fr: "Est-ce un stylo ?", en: "Is that a pen?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Bleistift", article: "der", plural: "Bleistifte", tr: { ar: "قلم رصاص", fr: "le crayon", en: "the pencil" }, example: { de: "Der Bleistift ist gelb.", ar: "قلم الرصاص أصفر.", fr: "Le crayon est jaune.", en: "The pencil is yellow." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Buch", article: "das", plural: "Bücher", tr: { ar: "الكتاب", fr: "le livre", en: "the book" }, example: { de: "Das ist ein Buch.", ar: "هذا كتاب.", fr: "C'est un livre.", en: "This is a book." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Heft", article: "das", plural: "Hefte", tr: { ar: "الدفتر", fr: "le cahier", en: "the notebook" }, example: { de: "Mein Heft ist neu.", ar: "دفتري جديد.", fr: "Mon cahier est neuf.", en: "My notebook is new." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Tasche", article: "die", plural: "Taschen", tr: { ar: "الحقيبة", fr: "le sac", en: "the bag" }, example: { de: "Die Tasche ist schwer.", ar: "الحقيبة ثقيلة.", fr: "Le sac est lourd.", en: "The bag is heavy." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Rucksack", article: "der", plural: "Rucksäcke", tr: { ar: "حقيبة الظهر", fr: "le sac à dos", en: "the backpack" }, example: { de: "Der Rucksack ist blau.", ar: "حقيبة الظهر زرقاء.", fr: "Le sac à dos est bleu.", en: "The backpack is blue." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Handy", article: "das", plural: "Handys", tr: { ar: "الهاتف المحمول", fr: "le portable", en: "the mobile phone" }, example: { de: "Ist das dein Handy?", ar: "هل هذا هاتفك؟", fr: "C'est ton portable ?", en: "Is that your mobile?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Computer", article: "der", plural: "Computer", tr: { ar: "الحاسوب", fr: "l'ordinateur", en: "the computer" }, example: { de: "Der Computer ist neu.", ar: "الحاسوب جديد.", fr: "L'ordinateur est neuf.", en: "The computer is new." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Laptop", article: "der", plural: "Laptops", tr: { ar: "الحاسوب المحمول", fr: "le portable (ordinateur)", en: "the laptop" }, example: { de: "Mein Laptop ist klein.", ar: "حاسوبي المحمول صغير.", fr: "Mon ordinateur portable est petit.", en: "My laptop is small." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Brille", article: "die", plural: "Brillen", tr: { ar: "النظّارة", fr: "les lunettes", en: "the glasses" }, example: { de: "Die Brille ist modern.", ar: "النظّارة عصرية.", fr: "Les lunettes sont modernes.", en: "The glasses are modern." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Schlüssel", article: "der", plural: "Schlüssel", tr: { ar: "المفتاح", fr: "la clé", en: "the key" }, example: { de: "Wo ist mein Schlüssel?", ar: "أين مفتاحي؟", fr: "Où est ma clé ?", en: "Where is my key?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Uhr", article: "die", plural: "Uhren", tr: { ar: "الساعة", fr: "la montre / l'horloge", en: "the clock / watch" }, example: { de: "Die Uhr ist kaputt.", ar: "الساعة معطّلة.", fr: "La montre est cassée.", en: "The clock is broken." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Flasche", article: "die", plural: "Flaschen", tr: { ar: "الزجاجة", fr: "la bouteille", en: "the bottle" }, example: { de: "Das ist eine Flasche Wasser.", ar: "هذه زجاجة ماء.", fr: "C'est une bouteille d'eau.", en: "This is a bottle of water." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Schirm", article: "der", plural: "Schirme", tr: { ar: "المظلّة", fr: "le parapluie", en: "the umbrella" }, example: { de: "Ist das ein Schirm?", ar: "هل هذه مظلّة؟", fr: "Est-ce un parapluie ?", en: "Is that an umbrella?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Wörterbuch", article: "das", plural: "Wörterbücher", tr: { ar: "القاموس", fr: "le dictionnaire", en: "the dictionary" }, example: { de: "Ich brauche ein Wörterbuch.", ar: "أحتاج قاموساً.", fr: "J'ai besoin d'un dictionnaire.", en: "I need a dictionary." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Schere", article: "die", plural: "Scheren", tr: { ar: "المقصّ", fr: "les ciseaux", en: "the scissors" }, example: { de: "Das ist keine Schere.", ar: "هذا ليس مقصّاً.", fr: "Ce ne sont pas des ciseaux.", en: "That is not scissors." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Papier", article: "das", plural: "Papiere", tr: { ar: "الورق", fr: "le papier", en: "the paper" }, example: { de: "Hast du Papier?", ar: "هل لديك ورق؟", fr: "As-tu du papier ?", en: "Do you have paper?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "ja", tr: { ar: "نعم", fr: "oui", en: "yes" }, example: { de: "Ist das ein Buch? – Ja.", ar: "هل هذا كتاب؟ – نعم.", fr: "Est-ce un livre ? – Oui.", en: "Is that a book? – Yes." }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "nein", tr: { ar: "لا", fr: "non", en: "no" }, example: { de: "Ist das ein Tisch? – Nein.", ar: "هل هذا طاولة؟ – لا.", fr: "Est-ce une table ? – Non.", en: "Is that a table? – No." }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "doch", tr: { ar: "بلى", fr: "si", en: "yes (to a negative)" }, example: { de: "Das ist kein Kuli? – Doch!", ar: "أليس هذا قلماً؟ – بلى!", fr: "Ce n'est pas un stylo ? – Si !", en: "That's not a pen? – Yes it is!" }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "kein", tr: { ar: "ليس (نفي النكرة)", fr: "pas de / aucun", en: "not a / no" }, example: { de: "Das ist kein Tisch.", ar: "هذا ليس طاولة.", fr: "Ce n'est pas une table.", en: "That is not a table." }, category: { ar: "أداة نفي", fr: "déterminant négatif", en: "negative article" } },
    { de: "brauchen", tr: { ar: "يحتاج", fr: "avoir besoin de", en: "to need" }, example: { de: "Ich brauche einen Kugelschreiber.", ar: "أحتاج قلماً.", fr: "J'ai besoin d'un stylo.", en: "I need a pen." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "kaufen", tr: { ar: "يشتري", fr: "acheter", en: "to buy" }, example: { de: "Ich kaufe ein Heft.", ar: "أشتري دفتراً.", fr: "J'achète un cahier.", en: "I'm buying a notebook." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "suchen", tr: { ar: "يبحث عن", fr: "chercher", en: "to look for" }, example: { de: "Ich suche meinen Schlüssel.", ar: "أبحث عن مفتاحي.", fr: "Je cherche ma clé.", en: "I'm looking for my key." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
  ],
  grammatik: [
    {
      title: { ar: "الأداة النكرة ein / eine (الرفع)", fr: "L'article indéfini ein / eine (nominatif)", en: "The indefinite article ein / eine (nominative)" },
      explanation: {
        ar: "نستعمل ein مع المذكّر والمحايد، وeine مع المؤنّث: ein Tisch، ein Buch، eine Lampe. تُستعمل عند ذكر شيء لأوّل مرّة.",
        fr: "On utilise ein au masculin et neutre, eine au féminin : ein Tisch, ein Buch, eine Lampe. On l'utilise pour mentionner une chose pour la première fois.",
        en: "Use ein for masculine and neuter, eine for feminine: ein Tisch, ein Buch, eine Lampe. Used when mentioning something for the first time.",
      },
      table: {
        headers: ["Genus", "bestimmt", "unbestimmt"],
        rows: [
          ["maskulin", "der Tisch", "ein Tisch"],
          ["neutrum", "das Buch", "ein Buch"],
          ["feminin", "die Lampe", "eine Lampe"],
        ],
      },
      examples: [
        { de: "Das ist ein Rucksack.", ar: "هذه حقيبة ظهر.", fr: "C'est un sac à dos.", en: "This is a backpack." },
        { de: "Das ist eine Flasche.", ar: "هذه زجاجة.", fr: "C'est une bouteille.", en: "This is a bottle." },
      ],
      mistakes: [
        { wrong: "Das ist eine Buch.", right: "Das ist ein Buch.", note: { ar: "das Buch محايد → ein.", fr: "das Buch est neutre → ein.", en: "das Buch is neuter → ein." } },
      ],
    },
    {
      title: { ar: "أسئلة نعم/لا والإجابة بـ ja / nein / doch", fr: "Questions oui/non et réponses ja / nein / doch", en: "Yes/no questions and ja / nein / doch" },
      explanation: {
        ar: "في سؤال نعم/لا يأتي الفعل في المرتبة الأولى: «Ist das ein Tisch?». نجيب بـ ja أو nein. وإذا كان السؤال منفيّاً وأردنا التأكيد الإيجابي نستعمل doch.",
        fr: "Dans une question oui/non, le verbe est en 1re position : « Ist das ein Tisch ? ». On répond par ja ou nein. Pour contredire une question négative, on utilise doch.",
        en: "In a yes/no question the verb comes first: “Ist das ein Tisch?”. Answer with ja or nein. To contradict a negative question, use doch.",
      },
      examples: [
        { de: "Ist das ein Handy? – Ja, das ist ein Handy.", ar: "هل هذا هاتف؟ – نعم.", fr: "Est-ce un portable ? – Oui.", en: "Is that a phone? – Yes." },
        { de: "Ist das kein Buch? – Doch, das ist ein Buch!", ar: "أليس هذا كتاباً؟ – بلى!", fr: "Ce n'est pas un livre ? – Si !", en: "Isn't that a book? – Yes it is!" },
      ],
      mistakes: [
        { wrong: "Das ist ein Tisch? (nur Intonation)", right: "Ist das ein Tisch?", note: { ar: "الفعل أوّلاً في سؤال نعم/لا.", fr: "Le verbe d'abord dans la question oui/non.", en: "Verb first in a yes/no question." } },
      ],
    },
    {
      title: { ar: "النفي بـ kein / keine", fr: "La négation avec kein / keine", en: "Negation with kein / keine" },
      explanation: {
        ar: "ننفي الاسم النكرة بـ kein (مذكّر/محايد) وkeine (مؤنّث/جمع): kein Tisch، kein Buch، keine Lampe. kein = nicht + ein.",
        fr: "On nie un nom indéfini avec kein (masc./neutre) et keine (fém./pluriel) : kein Tisch, kein Buch, keine Lampe. kein = nicht + ein.",
        en: "Negate an indefinite noun with kein (masc./neuter) and keine (fem./plural): kein Tisch, kein Buch, keine Lampe. kein = nicht + ein.",
      },
      table: {
        headers: ["Genus", "positiv", "negativ"],
        rows: [
          ["maskulin", "ein Tisch", "kein Tisch"],
          ["neutrum", "ein Buch", "kein Buch"],
          ["feminin", "eine Lampe", "keine Lampe"],
        ],
      },
      examples: [
        { de: "Das ist kein Bleistift, das ist ein Kugelschreiber.", ar: "هذا ليس قلم رصاص، بل قلم حبر.", fr: "Ce n'est pas un crayon, c'est un stylo.", en: "That's not a pencil, it's a pen." },
        { de: "Das ist keine Uhr.", ar: "هذه ليست ساعة.", fr: "Ce n'est pas une montre.", en: "That is not a clock." },
      ],
      mistakes: [
        { wrong: "Das ist nicht ein Tisch.", right: "Das ist kein Tisch.", note: { ar: "ننفي النكرة بـ kein لا nicht ein.", fr: "On nie l'indéfini avec kein, pas nicht ein.", en: "Negate an indefinite with kein, not nicht ein." } },
      ],
    },
  ],
  redemittel: [
    { de: "Was ist das?", tr: { ar: "ما هذا؟", fr: "Qu'est-ce que c'est ?", en: "What is that?" } },
    { de: "Ist das ein/eine …?", tr: { ar: "هل هذا …؟", fr: "Est-ce un/une … ?", en: "Is that a …?" } },
    { de: "Ja, das ist ein/eine …", tr: { ar: "نعم، هذا …", fr: "Oui, c'est un/une …", en: "Yes, that's a …" } },
    { de: "Nein, das ist kein/keine …", tr: { ar: "لا، هذا ليس …", fr: "Non, ce n'est pas un/une …", en: "No, that's not a …" } },
    { de: "Ich brauche einen/eine/ein …", tr: { ar: "أحتاج …", fr: "J'ai besoin d'un/une …", en: "I need a …" } },
    { de: "Ich suche meinen/meine/mein …", tr: { ar: "أبحث عن …", fr: "Je cherche mon/ma …", en: "I'm looking for my …" } },
  ],
  dialog: [
    { speaker: "Lehrer", de: "Was ist das? Ist das ein Bleistift?", tr: { ar: "ما هذا؟ هل هو قلم رصاص؟", fr: "Qu'est-ce que c'est ? Est-ce un crayon ?", en: "What is that? Is that a pencil?" } },
    { speaker: "Omar", de: "Nein, das ist kein Bleistift. Das ist ein Kugelschreiber.", tr: { ar: "لا، ليس قلم رصاص. إنه قلم حبر.", fr: "Non, ce n'est pas un crayon. C'est un stylo.", en: "No, that's not a pencil. It's a pen." } },
    { speaker: "Lehrer", de: "Gut! Und das hier, ist das eine Uhr?", tr: { ar: "جيّد! وهذا، هل هو ساعة؟", fr: "Bien ! Et ceci, est-ce une montre ?", en: "Good! And this here, is that a clock?" } },
    { speaker: "Omar", de: "Nein, das ist keine Uhr, das ist ein Handy.", tr: { ar: "لا، ليست ساعة، إنه هاتف.", fr: "Non, ce n'est pas une montre, c'est un portable.", en: "No, that's not a clock, it's a phone." } },
    { speaker: "Lehrer", de: "Richtig! Brauchst du ein Wörterbuch?", tr: { ar: "صحيح! هل تحتاج قاموساً؟", fr: "Exact ! As-tu besoin d'un dictionnaire ?", en: "Correct! Do you need a dictionary?" } },
    { speaker: "Omar", de: "Ja, bitte. Ich suche auch einen Kugelschreiber.", tr: { ar: "نعم، من فضلك. أبحث أيضاً عن قلم.", fr: "Oui, s'il vous plaît. Je cherche aussi un stylo.", en: "Yes, please. I'm also looking for a pen." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Anna", de: "Entschuldigung, ist das dein Rucksack?", tr: { ar: "عذراً، هل هذه حقيبتك؟", fr: "Excuse-moi, c'est ton sac à dos ?", en: "Excuse me, is that your backpack?" } },
      { speaker: "Tim", de: "Nein, das ist nicht mein Rucksack. Mein Rucksack ist blau.", tr: { ar: "لا، ليست حقيبتي. حقيبتي زرقاء.", fr: "Non, ce n'est pas mon sac. Mon sac est bleu.", en: "No, that's not my backpack. Mine is blue." } },
      { speaker: "Anna", de: "Und ist das deine Brille?", tr: { ar: "وهل هذه نظّارتك؟", fr: "Et ce sont tes lunettes ?", en: "And are those your glasses?" } },
      { speaker: "Tim", de: "Ja, das ist meine Brille. Danke!", tr: { ar: "نعم، إنها نظّارتي. شكراً!", fr: "Oui, ce sont mes lunettes. Merci !", en: "Yes, those are my glasses. Thanks!" } },
    ],
    questions: [
      { q: { de: "Welche Farbe hat Tims Rucksack?", ar: "ما لون حقيبة تيم؟", fr: "De quelle couleur est le sac de Tim ?", en: "What colour is Tim's backpack?" }, a: { de: "Er ist blau.", ar: "زرقاء.", fr: "Il est bleu.", en: "It is blue." } },
      { q: { de: "Ist die Brille Tims Brille?", ar: "هل النظّارة لتيم؟", fr: "Les lunettes sont-elles à Tim ?", en: "Are the glasses Tim's?" }, a: { de: "Ja, das ist seine Brille.", ar: "نعم، إنها نظّارته.", fr: "Oui, ce sont ses lunettes.", en: "Yes, they are his glasses." } },
    ],
    speaking: [
      { de: "Zeigen Sie einen Gegenstand und fragen Sie: „Ist das ein …?“", ar: "اعرض غرضاً واسأل: «هل هذا …؟»", fr: "Montrez un objet et demandez : « Est-ce un … ? »", en: "Show an object and ask: “Is that a …?”" },
      { de: "Antworten Sie mit „Nein, das ist kein …“.", ar: "أجب بـ «لا، هذا ليس …».", fr: "Répondez par « Non, ce n'est pas un … ».", en: "Answer with “No, that's not a …”." },
    ],
  },
  lesenSchreiben: {
    text: "In meiner Tasche ist viel! Da ist ein Buch, ein Heft und ein Kugelschreiber. Ich habe auch ein Handy und einen Schlüssel. Aber ich habe kein Wörterbuch und keine Brille. Ich suche noch einen Bleistift. Die Tasche ist schwer!",
    textTr: {
      ar: "في حقيبتي أشياء كثيرة! هناك كتاب ودفتر وقلم. لديّ أيضاً هاتف ومفتاح. لكن ليس لديّ قاموس ولا نظّارة. ما زلت أبحث عن قلم رصاص. الحقيبة ثقيلة!",
      fr: "Dans mon sac, il y a beaucoup ! Il y a un livre, un cahier et un stylo. J'ai aussi un portable et une clé. Mais je n'ai pas de dictionnaire ni de lunettes. Je cherche encore un crayon. Le sac est lourd !",
      en: "There's a lot in my bag! There's a book, a notebook and a pen. I also have a phone and a key. But I don't have a dictionary or glasses. I'm still looking for a pencil. The bag is heavy!",
    },
    questions: [
      { q: { de: "Was ist alles in der Tasche?", ar: "ماذا في الحقيبة؟", fr: "Qu'y a-t-il dans le sac ?", en: "What is in the bag?" }, a: { de: "Ein Buch, ein Heft, ein Kugelschreiber, ein Handy und ein Schlüssel.", ar: "كتاب، دفتر، قلم، هاتف ومفتاح.", fr: "Un livre, un cahier, un stylo, un portable et une clé.", en: "A book, a notebook, a pen, a phone and a key." } },
      { q: { de: "Was hat die Person nicht?", ar: "ما الذي لا تملكه؟", fr: "Qu'est-ce que la personne n'a pas ?", en: "What doesn't the person have?" }, a: { de: "Kein Wörterbuch und keine Brille.", ar: "لا قاموس ولا نظّارة.", fr: "Pas de dictionnaire ni de lunettes.", en: "No dictionary and no glasses." } },
    ],
    writingPrompt: { ar: "اكتب 4 جُمل عمّا في حقيبتك مستعملاً ein/eine وkein/keine.", fr: "Écrivez 4 phrases sur le contenu de votre sac avec ein/eine et kein/keine.", en: "Write 4 sentences about what's in your bag using ein/eine and kein/keine." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت أسماء الأغراض، والأداة النكرة ein/eine، وأسئلة نعم/لا مع ja/nein/doch، والنفي بـ kein/keine.",
      fr: "Vous avez appris les objets, l'article indéfini ein/eine, les questions oui/non avec ja/nein/doch et la négation kein/keine.",
      en: "You learned objects, the indefinite article ein/eine, yes/no questions with ja/nein/doch, and negation with kein/keine.",
    },
    vocab: ["der Kugelschreiber", "das Buch", "die Tasche", "das Handy", "der Schlüssel", "brauchen / suchen"],
    grammar: [
      { ar: "ein (مذكّر/محايد) ↔ eine (مؤنّث)", fr: "ein (masc./neutre) ↔ eine (fém.)", en: "ein (masc./neut.) ↔ eine (fem.)" },
      { ar: "سؤال نعم/لا: الفعل أوّلاً", fr: "question oui/non : verbe en 1re position", en: "yes/no question: verb first" },
      { ar: "kein / keine لنفي النكرة", fr: "kein / keine pour nier l'indéfini", en: "kein / keine to negate an indefinite" },
    ],
    expressions: ["Ist das ein …?", "Das ist kein …", "Ich brauche ein …"],
  },
  wiederholung: {
    overview: {
      ar: "راجع ein/eine وkein/keine وأسئلة نعم/لا، وتدرّب على السؤال عن الأغراض ونفيها.",
      fr: "Révisez ein/eine, kein/keine et les questions oui/non ; entraînez-vous à identifier et nier des objets.",
      en: "Review ein/eine, kein/keine and yes/no questions; practise identifying and negating objects.",
    },
    points: [
      { de: "ein Tisch – eine Lampe – ein Buch", ar: "الأداة النكرة حسب الجنس.", fr: "indéfini selon le genre.", en: "indefinite article by gender." },
      { de: "Ist das …? – Ja / Nein / Doch", ar: "الإجابة عن سؤال نعم/لا.", fr: "réponse oui/non.", en: "answering yes/no." },
      { de: "kein Tisch – keine Lampe", ar: "نفي النكرة.", fr: "négation de l'indéfini.", en: "negating the indefinite." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر الأداة النكرة الصحيحة.", fr: "Choisissez le bon article indéfini.", en: "Choose the correct indefinite article." }, question: "Das ist ___ Lampe.", options: ["eine", "ein", "einen"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "انفِ النكرة: kein/keine؟", fr: "Niez l'indéfini : kein/keine ?", en: "Negate: kein/keine?" }, question: "Das ist ___ Uhr.", answer: "keine" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الغرض مع ترجمته.", fr: "Associez l'objet à sa traduction.", en: "Match the object to its translation." },
      pairs: [
        { de: "der Schlüssel", tr: { ar: "المفتاح", fr: "la clé", en: "the key" } },
        { de: "das Buch", tr: { ar: "الكتاب", fr: "le livre", en: "the book" } },
        { de: "die Tasche", tr: { ar: "الحقيبة", fr: "le sac", en: "the bag" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "أكمل سؤال نعم/لا.", fr: "Complétez la question oui/non.", en: "Complete the yes/no question." }, question: "___ das ein Handy?", options: ["Ist", "Das", "Wie"], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "الأداة النكرة مع das Buch.", fr: "L'indéfini avec das Buch.", en: "Indefinite with das Buch." }, question: "Das ist ___ Buch.", options: ["ein", "eine", "einen"], correct: 0 },
    { id: "t2", type: "fill", prompt: { ar: "انفِ: der Tisch.", fr: "Niez : der Tisch.", en: "Negate: der Tisch." }, question: "Das ist ___ Tisch.", answer: "kein" },
    { id: "t3", type: "mcq", prompt: { ar: "الجواب على سؤال منفيّ بالتأكيد.", fr: "Réponse affirmative à une question négative.", en: "Affirmative answer to a negative question." }, question: "Ist das kein Kuli? – ___, das ist ein Kuli!", options: ["Doch", "Ja", "Nein"], correct: 0 },
    { id: "t4", type: "fill", prompt: { ar: "اكتب جمع das Buch.", fr: "Pluriel de das Buch.", en: "Plural of das Buch." }, question: "das Buch → die ___", answer: "Bücher" },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «brauchen»؟", fr: "Que signifie « brauchen » ?", en: "What does “brauchen” mean?" }, question: "brauchen", options: ["يحتاج / avoir besoin / to need", "يشتري / acheter / to buy", "يبحث / chercher / to look for"], correct: 0 },
  ],
};

/* ===================================================================== */
/* Lektion 06 — „Wir haben einen Termin.“ (Akkusativ, Uhrzeit, Wochentage)*/
/* ===================================================================== */

const L06: LessonContent = {
  lernziele: [
    { ar: "تحديد موعد والسؤال عن الوقت.", fr: "Prendre un rendez-vous et demander l'heure.", en: "Make an appointment and ask the time." },
    { ar: "قول الوقت وأيّام الأسبوع وأوقات اليوم.", fr: "Dire l'heure, les jours de la semaine et les moments de la journée.", en: "Tell the time, days of the week and times of day." },
    { ar: "استعمال حالة النصب Akkusativ مع haben.", fr: "Utiliser l'accusatif avec haben.", en: "Use the accusative with haben." },
    { ar: "استعمال حروف الجرّ الزمنية am / um / in.", fr: "Utiliser les prépositions de temps am / um / in.", en: "Use the time prepositions am / um / in." },
  ],
  wortschatz: [
    { de: "Termin", article: "der", plural: "Termine", tr: { ar: "الموعد", fr: "le rendez-vous", en: "the appointment" }, example: { de: "Wir haben einen Termin.", ar: "لدينا موعد.", fr: "Nous avons un rendez-vous.", en: "We have an appointment." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Zeit", article: "die", plural: "Zeiten", tr: { ar: "الوقت", fr: "le temps", en: "the time" }, example: { de: "Hast du Zeit?", ar: "هل لديك وقت؟", fr: "As-tu le temps ?", en: "Do you have time?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Tag", article: "der", plural: "Tage", tr: { ar: "اليوم", fr: "le jour", en: "the day" }, example: { de: "Welcher Tag ist heute?", ar: "أيّ يوم اليوم؟", fr: "Quel jour sommes-nous ?", en: "What day is it today?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Woche", article: "die", plural: "Wochen", tr: { ar: "الأسبوع", fr: "la semaine", en: "the week" }, example: { de: "Die Woche hat sieben Tage.", ar: "الأسبوع سبعة أيّام.", fr: "La semaine a sept jours.", en: "The week has seven days." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Stunde", article: "die", plural: "Stunden", tr: { ar: "الساعة (مدّة)", fr: "l'heure (durée)", en: "the hour" }, example: { de: "Der Kurs dauert zwei Stunden.", ar: "الدورة تستغرق ساعتين.", fr: "Le cours dure deux heures.", en: "The course lasts two hours." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Minute", article: "die", plural: "Minuten", tr: { ar: "الدقيقة", fr: "la minute", en: "the minute" }, example: { de: "Warte fünf Minuten!", ar: "انتظر خمس دقائق!", fr: "Attends cinq minutes !", en: "Wait five minutes!" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Montag", article: "der", plural: "Montage", tr: { ar: "الاثنين", fr: "lundi", en: "Monday" }, example: { de: "Am Montag arbeite ich.", ar: "يوم الاثنين أعمل.", fr: "Lundi, je travaille.", en: "On Monday I work." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Dienstag", article: "der", plural: "Dienstage", tr: { ar: "الثلاثاء", fr: "mardi", en: "Tuesday" }, example: { de: "Der Termin ist am Dienstag.", ar: "الموعد يوم الثلاثاء.", fr: "Le rendez-vous est mardi.", en: "The appointment is on Tuesday." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Mittwoch", article: "der", plural: "Mittwoche", tr: { ar: "الأربعاء", fr: "mercredi", en: "Wednesday" }, example: { de: "Am Mittwoch habe ich frei.", ar: "يوم الأربعاء لديّ إجازة.", fr: "Mercredi, je suis libre.", en: "On Wednesday I'm off." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Donnerstag", article: "der", plural: "Donnerstage", tr: { ar: "الخميس", fr: "jeudi", en: "Thursday" }, example: { de: "Donnerstag ist ein Kurstag.", ar: "الخميس يوم دراسة.", fr: "Jeudi est un jour de cours.", en: "Thursday is a course day." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Freitag", article: "der", plural: "Freitage", tr: { ar: "الجمعة", fr: "vendredi", en: "Friday" }, example: { de: "Am Freitag gehe ich zum Arzt.", ar: "يوم الجمعة أذهب للطبيب.", fr: "Vendredi, je vais chez le médecin.", en: "On Friday I go to the doctor." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Samstag", article: "der", plural: "Samstage", tr: { ar: "السبت", fr: "samedi", en: "Saturday" }, example: { de: "Samstag ist Wochenende.", ar: "السبت عطلة نهاية الأسبوع.", fr: "Samedi, c'est le week-end.", en: "Saturday is the weekend." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Sonntag", article: "der", plural: "Sonntage", tr: { ar: "الأحد", fr: "dimanche", en: "Sunday" }, example: { de: "Am Sonntag schlafe ich lange.", ar: "يوم الأحد أنام طويلاً.", fr: "Dimanche, je dors longtemps.", en: "On Sunday I sleep in." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Morgen", article: "der", plural: "Morgen", tr: { ar: "الصباح", fr: "le matin", en: "the morning" }, example: { de: "Am Morgen trinke ich Kaffee.", ar: "في الصباح أشرب قهوة.", fr: "Le matin, je bois du café.", en: "In the morning I drink coffee." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Nachmittag", article: "der", plural: "Nachmittage", tr: { ar: "بعد الظهر", fr: "l'après-midi", en: "the afternoon" }, example: { de: "Am Nachmittag habe ich Zeit.", ar: "بعد الظهر لديّ وقت.", fr: "L'après-midi, j'ai le temps.", en: "In the afternoon I have time." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Abend", article: "der", plural: "Abende", tr: { ar: "المساء", fr: "le soir", en: "the evening" }, example: { de: "Am Abend sehe ich fern.", ar: "في المساء أشاهد التلفاز.", fr: "Le soir, je regarde la télé.", en: "In the evening I watch TV." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Nacht", article: "die", plural: "Nächte", tr: { ar: "الليل", fr: "la nuit", en: "the night" }, example: { de: "In der Nacht schlafe ich.", ar: "في الليل أنام.", fr: "La nuit, je dors.", en: "At night I sleep." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Arzttermin", article: "der", plural: "Arzttermine", tr: { ar: "موعد طبّي", fr: "le rendez-vous médical", en: "the doctor's appointment" }, example: { de: "Ich habe einen Arzttermin um zehn.", ar: "لديّ موعد طبّي الساعة العاشرة.", fr: "J'ai un rendez-vous médical à dix heures.", en: "I have a doctor's appointment at ten." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "haben", tr: { ar: "يملك / لديه", fr: "avoir", en: "to have" }, example: { de: "Ich habe einen Termin.", ar: "لديّ موعد.", fr: "J'ai un rendez-vous.", en: "I have an appointment." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "beginnen", tr: { ar: "يبدأ", fr: "commencer", en: "to begin" }, example: { de: "Der Kurs beginnt um neun.", ar: "الدورة تبدأ الساعة التاسعة.", fr: "Le cours commence à neuf heures.", en: "The course begins at nine." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "treffen", tr: { ar: "يلتقي / يقابل", fr: "rencontrer", en: "to meet" }, example: { de: "Wir treffen uns am Freitag.", ar: "نلتقي يوم الجمعة.", fr: "On se rencontre vendredi.", en: "We meet on Friday." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "dauern", tr: { ar: "يستغرق / يدوم", fr: "durer", en: "to last" }, example: { de: "Wie lange dauert der Film?", ar: "كم يستغرق الفيلم؟", fr: "Combien de temps dure le film ?", en: "How long does the film last?" }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "heute", tr: { ar: "اليوم", fr: "aujourd'hui", en: "today" }, example: { de: "Heute ist Montag.", ar: "اليوم الاثنين.", fr: "Aujourd'hui, c'est lundi.", en: "Today is Monday." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "morgen", tr: { ar: "غداً", fr: "demain", en: "tomorrow" }, example: { de: "Morgen habe ich frei.", ar: "غداً لديّ إجازة.", fr: "Demain, je suis libre.", en: "Tomorrow I'm off." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "pünktlich", tr: { ar: "في الموعد / دقيق", fr: "ponctuel / à l'heure", en: "on time / punctual" }, example: { de: "Sei bitte pünktlich!", ar: "كن في الموعد من فضلك!", fr: "Sois ponctuel, s'il te plaît !", en: "Please be on time!" }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
  ],
  grammatik: [
    {
      title: { ar: "حالة النصب Akkusativ: der→den، ein→einen", fr: "L'accusatif : der→den, ein→einen", en: "The accusative: der→den, ein→einen" },
      explanation: {
        ar: "بعد أفعال مثل haben/brauchen يأتي المفعول به في حالة النصب. يتغيّر المذكّر فقط: der→den، ein→einen، kein→keinen. أمّا المؤنّث والمحايد والجمع فلا يتغيّرون.",
        fr: "Après des verbes comme haben/brauchen, le complément est à l'accusatif. Seul le masculin change : der→den, ein→einen, kein→keinen. Le féminin, le neutre et le pluriel ne changent pas.",
        en: "After verbs like haben/brauchen the object is in the accusative. Only the masculine changes: der→den, ein→einen, kein→keinen. Feminine, neuter and plural stay the same.",
      },
      table: {
        headers: ["Genus", "Nominativ", "Akkusativ"],
        rows: [
          ["maskulin", "ein Termin", "einen Termin"],
          ["feminin", "eine Stunde", "eine Stunde"],
          ["neutrum", "ein Handy", "ein Handy"],
        ],
      },
      examples: [
        { de: "Ich habe einen Termin.", ar: "لديّ موعد.", fr: "J'ai un rendez-vous.", en: "I have an appointment." },
        { de: "Wir brauchen einen Arzt.", ar: "نحتاج طبيباً.", fr: "Nous avons besoin d'un médecin.", en: "We need a doctor." },
      ],
      mistakes: [
        { wrong: "Ich habe ein Termin.", right: "Ich habe einen Termin.", note: { ar: "المذكّر في النصب: einen.", fr: "Masculin à l'accusatif : einen.", en: "Masculine in accusative: einen." } },
      ],
    },
    {
      title: { ar: "السؤال عن الوقت وقوله", fr: "Demander et dire l'heure", en: "Asking and telling the time" },
      explanation: {
        ar: "نسأل: «Wie spät ist es?» أو «Wie viel Uhr ist es?». نجيب: «Es ist … Uhr». وللموعد: «Um wie viel Uhr?» – «Um … Uhr». غير رسمي: Viertel nach (ربع)، halb (النصف قبل الساعة التالية).",
        fr: "On demande : « Wie spät ist es ? » ou « Wie viel Uhr ist es ? ». Réponse : « Es ist … Uhr ». Pour l'heure d'un rendez-vous : « Um wie viel Uhr ? » – « Um … Uhr ». Familier : Viertel nach, halb.",
        en: "Ask: “Wie spät ist es?” or “Wie viel Uhr ist es?”. Answer: “Es ist … Uhr”. For an appointment: “Um wie viel Uhr?” – “Um … Uhr”. Informal: Viertel nach, halb.",
      },
      table: {
        headers: ["Uhrzeit", "informell"],
        rows: [
          ["9:00", "neun Uhr"],
          ["9:15", "Viertel nach neun"],
          ["9:30", "halb zehn"],
          ["9:45", "Viertel vor zehn"],
        ],
      },
      examples: [
        { de: "Wie spät ist es? – Es ist halb neun.", ar: "كم الساعة؟ – الثامنة والنصف.", fr: "Quelle heure est-il ? – Il est huit heures et demie.", en: "What time is it? – It's half past eight." },
        { de: "Um wie viel Uhr? – Um zehn Uhr.", ar: "في أيّ ساعة؟ – الساعة العاشرة.", fr: "À quelle heure ? – À dix heures.", en: "At what time? – At ten o'clock." },
      ],
      mistakes: [
        { wrong: "Es ist halb neun Uhr.", right: "Es ist halb neun.", note: { ar: "مع halb لا نضيف Uhr.", fr: "Avec halb, pas de Uhr.", en: "With halb, no Uhr." } },
      ],
    },
    {
      title: { ar: "حروف الجرّ الزمنية: am / um / in", fr: "Prépositions de temps : am / um / in", en: "Time prepositions: am / um / in" },
      explanation: {
        ar: "am مع الأيّام وأوقات اليوم: am Montag، am Abend (لكن: in der Nacht). um مع الساعة: um 8 Uhr. in مع المدّة: in zwei Stunden.",
        fr: "am avec les jours et moments de la journée : am Montag, am Abend (mais : in der Nacht). um avec l'heure : um 8 Uhr. in avec une durée : in zwei Stunden.",
        en: "am with days and parts of the day: am Montag, am Abend (but: in der Nacht). um with clock time: um 8 Uhr. in with a duration: in zwei Stunden.",
      },
      examples: [
        { de: "Am Freitag um 15 Uhr habe ich einen Termin.", ar: "يوم الجمعة الساعة 15 لديّ موعد.", fr: "Vendredi à 15 h, j'ai un rendez-vous.", en: "On Friday at 3 p.m. I have an appointment." },
        { de: "In der Nacht ist es ruhig.", ar: "في الليل يكون الهدوء.", fr: "La nuit, c'est calme.", en: "At night it's quiet." },
      ],
      mistakes: [
        { wrong: "In Montag habe ich Zeit.", right: "Am Montag habe ich Zeit.", note: { ar: "مع الأيّام نستعمل am.", fr: "Avec les jours, on utilise am.", en: "With days use am." } },
      ],
    },
  ],
  redemittel: [
    { de: "Hast du am … Zeit?", tr: { ar: "هل لديك وقت يوم …؟", fr: "As-tu du temps le … ?", en: "Do you have time on …?" } },
    { de: "Ich habe einen Termin um … Uhr.", tr: { ar: "لديّ موعد الساعة …", fr: "J'ai un rendez-vous à … heures.", en: "I have an appointment at …" } },
    { de: "Wie spät ist es? / Wie viel Uhr ist es?", tr: { ar: "كم الساعة؟", fr: "Quelle heure est-il ?", en: "What time is it?" } },
    { de: "Um wie viel Uhr …?", tr: { ar: "في أيّ ساعة …؟", fr: "À quelle heure … ?", en: "At what time …?" } },
    { de: "Tut mir leid, ich habe keine Zeit.", tr: { ar: "آسف، ليس لديّ وقت.", fr: "Désolé, je n'ai pas le temps.", en: "Sorry, I don't have time." } },
    { de: "Passt dir Montag um 10 Uhr?", tr: { ar: "هل يناسبك الاثنين الساعة 10؟", fr: "Lundi à 10 h, ça te va ?", en: "Does Monday at 10 work for you?" } },
  ],
  dialog: [
    { speaker: "Praxis", de: "Zahnarztpraxis Dr. Klein, guten Tag!", tr: { ar: "عيادة أسنان د. كلاين، طاب يومك!", fr: "Cabinet dentaire Dr Klein, bonjour !", en: "Dr Klein's dental practice, good day!" } },
    { speaker: "Herr Said", de: "Guten Tag, ich brauche einen Termin.", tr: { ar: "طاب يومك، أحتاج موعداً.", fr: "Bonjour, j'ai besoin d'un rendez-vous.", en: "Good day, I need an appointment." } },
    { speaker: "Praxis", de: "Haben Sie am Mittwoch Zeit? Um 11 Uhr?", tr: { ar: "هل لديك وقت الأربعاء؟ الساعة 11؟", fr: "Avez-vous du temps mercredi ? À 11 h ?", en: "Do you have time on Wednesday? At 11?" } },
    { speaker: "Herr Said", de: "Mittwoch um 11 Uhr passt gut. Wie lange dauert es?", tr: { ar: "الأربعاء الساعة 11 يناسبني. كم يستغرق؟", fr: "Mercredi à 11 h me convient. Combien de temps ça dure ?", en: "Wednesday at 11 works well. How long does it take?" } },
    { speaker: "Praxis", de: "Etwa eine Stunde. Bitte seien Sie pünktlich!", tr: { ar: "نحو ساعة. كن في الموعد من فضلك!", fr: "Environ une heure. Soyez ponctuel, s'il vous plaît !", en: "About an hour. Please be on time!" } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Lisa", de: "Hallo Mark, hast du morgen Zeit?", tr: { ar: "مرحباً مارك، هل لديك وقت غداً؟", fr: "Salut Mark, as-tu du temps demain ?", en: "Hi Mark, do you have time tomorrow?" } },
      { speaker: "Mark", de: "Am Vormittag habe ich einen Termin. Am Nachmittag habe ich Zeit.", tr: { ar: "قبل الظهر لديّ موعد. بعد الظهر لديّ وقت.", fr: "Le matin, j'ai un rendez-vous. L'après-midi, je suis libre.", en: "In the morning I have an appointment. In the afternoon I'm free." } },
      { speaker: "Lisa", de: "Gut, treffen wir uns um 16 Uhr?", tr: { ar: "جيّد، نلتقي الساعة 16؟", fr: "Bien, on se retrouve à 16 h ?", en: "Good, shall we meet at 4 p.m.?" } },
      { speaker: "Mark", de: "Perfekt! Bis morgen um vier.", tr: { ar: "ممتاز! إلى الغد الساعة الرابعة.", fr: "Parfait ! À demain à quatre heures.", en: "Perfect! See you tomorrow at four." } },
    ],
    questions: [
      { q: { de: "Wann hat Mark einen Termin?", ar: "متى لدى مارك موعد؟", fr: "Quand Mark a-t-il un rendez-vous ?", en: "When does Mark have an appointment?" }, a: { de: "Am Vormittag.", ar: "قبل الظهر.", fr: "Le matin.", en: "In the morning." } },
      { q: { de: "Um wie viel Uhr treffen sie sich?", ar: "في أيّ ساعة يلتقيان؟", fr: "À quelle heure se retrouvent-ils ?", en: "At what time do they meet?" }, a: { de: "Um 16 Uhr.", ar: "الساعة 16.", fr: "À 16 h.", en: "At 4 p.m." } },
    ],
    speaking: [
      { de: "Fragen Sie: „Hast du am Samstag Zeit?“", ar: "اسأل: «هل لديك وقت السبت؟»", fr: "Demandez : « As-tu du temps samedi ? »", en: "Ask: “Do you have time on Saturday?”" },
      { de: "Vereinbaren Sie einen Termin mit Tag und Uhrzeit.", ar: "حدّد موعداً باليوم والساعة.", fr: "Fixez un rendez-vous avec jour et heure.", en: "Arrange an appointment with day and time." },
    ],
  },
  lesenSchreiben: {
    text: "Meine Woche ist voll. Am Montag und Mittwoch habe ich einen Deutschkurs um 9 Uhr. Am Dienstag habe ich einen Arzttermin am Nachmittag. Am Freitag treffe ich meine Freundin um 18 Uhr. Das Wochenende habe ich frei. Am Sonntag schlafe ich lange!",
    textTr: {
      ar: "أسبوعي مزدحم. يوم الاثنين والأربعاء لديّ دورة ألمانية الساعة 9. يوم الثلاثاء لديّ موعد طبّي بعد الظهر. يوم الجمعة ألتقي صديقتي الساعة 18. عطلة نهاية الأسبوع إجازة. يوم الأحد أنام طويلاً!",
      fr: "Ma semaine est chargée. Lundi et mercredi, j'ai un cours d'allemand à 9 h. Mardi, j'ai un rendez-vous médical l'après-midi. Vendredi, je retrouve mon amie à 18 h. Le week-end, je suis libre. Dimanche, je dors longtemps !",
      en: "My week is full. On Monday and Wednesday I have a German course at 9. On Tuesday I have a doctor's appointment in the afternoon. On Friday I meet my friend at 6 p.m. At the weekend I'm free. On Sunday I sleep in!",
    },
    questions: [
      { q: { de: "Wann ist der Deutschkurs?", ar: "متى دورة الألمانية؟", fr: "Quand est le cours d'allemand ?", en: "When is the German course?" }, a: { de: "Am Montag und Mittwoch um 9 Uhr.", ar: "الاثنين والأربعاء الساعة 9.", fr: "Lundi et mercredi à 9 h.", en: "On Monday and Wednesday at 9." } },
      { q: { de: "Was macht die Person am Freitag?", ar: "ماذا تفعل يوم الجمعة؟", fr: "Que fait la personne vendredi ?", en: "What does the person do on Friday?" }, a: { de: "Sie trifft ihre Freundin um 18 Uhr.", ar: "تلتقي صديقتها الساعة 18.", fr: "Elle retrouve son amie à 18 h.", en: "She meets her friend at 6 p.m." } },
    ],
    writingPrompt: { ar: "اكتب جدول أسبوعك: 4 جُمل باليوم والساعة والنشاط.", fr: "Écrivez votre emploi du temps : 4 phrases avec jour, heure et activité.", en: "Write your weekly schedule: 4 sentences with day, time and activity." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت تحديد المواعيد، وقول الوقت وأيّام الأسبوع، وحالة النصب مع haben، وحروف الجرّ am/um/in.",
      fr: "Vous avez appris à prendre rendez-vous, dire l'heure et les jours, l'accusatif avec haben et les prépositions am/um/in.",
      en: "You learned to make appointments, tell the time and days, the accusative with haben, and the prepositions am/um/in.",
    },
    vocab: ["der Termin", "die Zeit", "der Montag … der Sonntag", "die Stunde", "um … Uhr", "haben / treffen"],
    grammar: [
      { ar: "Akkusativ: der→den, ein→einen (المذكّر فقط)", fr: "accusatif : der→den, ein→einen (masculin seul)", en: "accusative: der→den, ein→einen (masculine only)" },
      { ar: "Es ist … Uhr / halb / Viertel nach", fr: "Es ist … Uhr / halb / Viertel nach", en: "Es ist … Uhr / halb / Viertel nach" },
      { ar: "am Montag · um 9 Uhr · in der Nacht", fr: "am Montag · um 9 Uhr · in der Nacht", en: "am Montag · um 9 Uhr · in der Nacht" },
    ],
    expressions: ["Ich habe einen Termin.", "Wie spät ist es?", "Hast du am Montag Zeit?"],
  },
  wiederholung: {
    overview: {
      ar: "راجع النصب مع haben والوقت وحروف الجرّ الزمنية، وتدرّب على حجز موعد عبر الهاتف.",
      fr: "Révisez l'accusatif avec haben, l'heure et les prépositions de temps ; entraînez-vous à prendre un rendez-vous au téléphone.",
      en: "Review the accusative with haben, the time and time prepositions; practise booking an appointment by phone.",
    },
    points: [
      { de: "Ich habe einen Termin.", ar: "النصب einen للمذكّر.", fr: "accusatif einen au masculin.", en: "accusative einen for masculine." },
      { de: "Es ist halb zehn. / Viertel nach neun.", ar: "قول الوقت غير الرسمي.", fr: "dire l'heure familière.", en: "informal time telling." },
      { de: "am Freitag um 15 Uhr", ar: "الجمع بين am وum.", fr: "combiner am et um.", en: "combining am and um." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر صيغة النصب الصحيحة.", fr: "Choisissez l'accusatif correct.", en: "Choose the correct accusative." }, question: "Ich habe ___ Termin.", options: ["einen", "ein", "eine"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "أكمل بحرف الجرّ الزمني.", fr: "Complétez avec la préposition de temps.", en: "Fill in the time preposition." }, question: "___ Montag habe ich Zeit.", answer: "Am" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق اليوم مع ترجمته.", fr: "Associez le jour à sa traduction.", en: "Match the day to its translation." },
      pairs: [
        { de: "Montag", tr: { ar: "الاثنين", fr: "lundi", en: "Monday" } },
        { de: "Freitag", tr: { ar: "الجمعة", fr: "vendredi", en: "Friday" } },
        { de: "Sonntag", tr: { ar: "الأحد", fr: "dimanche", en: "Sunday" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "كيف نقول 9:30؟", fr: "Comment dire 9:30 ?", en: "How to say 9:30?" }, question: "9:30 =", options: ["halb zehn", "halb neun", "neun halb"], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "النصب مع brauchen (der Arzt).", fr: "Accusatif avec brauchen (der Arzt).", en: "Accusative with brauchen (der Arzt)." }, question: "Wir brauchen ___ Arzt.", answer: "einen" },
    { id: "t2", type: "mcq", prompt: { ar: "أيّ حرف جرّ مع الساعة؟", fr: "Quelle préposition avec l'heure ?", en: "Which preposition with clock time?" }, question: "___ 10 Uhr habe ich einen Termin.", options: ["Um", "Am", "In"], correct: 0 },
    { id: "t3", type: "mcq", prompt: { ar: "كيف نقول 9:15؟", fr: "Comment dire 9:15 ?", en: "How to say 9:15?" }, question: "9:15 =", options: ["Viertel nach neun", "Viertel vor neun", "halb neun"], correct: 0 },
    { id: "t4", type: "fill", prompt: { ar: "أكمل: in / am مع der Nacht؟", fr: "Complétez : in / am avec der Nacht ?", en: "Fill in: in / am with der Nacht?" }, question: "___ der Nacht schlafe ich.", answer: "In" },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «der Termin»؟", fr: "Que signifie « der Termin » ?", en: "What does “der Termin” mean?" }, question: "der Termin", options: ["الموعد / le rendez-vous / the appointment", "الأسبوع / la semaine / the week", "الساعة / l'heure / the hour"], correct: 0 },
  ],
};

/* ===================================================================== */
/* Lektion 07 — „Sie können super tanzen!“ (können, Hobbys, Satzklammer) */
/* ===================================================================== */

const L07: LessonContent = {
  lernziele: [
    { ar: "التحدّث عن الهوايات وأوقات الفراغ.", fr: "Parler des loisirs et du temps libre.", en: "Talk about hobbies and free time." },
    { ar: "التعبير عن القدرة بالفعل الناقص können.", fr: "Exprimer la capacité avec le modal können.", en: "Express ability with the modal können." },
    { ar: "بناء الجملة بالقوس الفعلي (الفعل الأصلي في النهاية).", fr: "Construire la phrase avec la parenthèse verbale (infinitif à la fin).", en: "Build the sentence bracket (infinitive at the end)." },
    { ar: "استعمال gern للتعبير عن التفضيل.", fr: "Utiliser gern pour exprimer une préférence.", en: "Use gern to express preference." },
  ],
  wortschatz: [
    { de: "Hobby", article: "das", plural: "Hobbys", tr: { ar: "الهواية", fr: "le loisir", en: "the hobby" }, example: { de: "Mein Hobby ist Musik.", ar: "هوايتي الموسيقى.", fr: "Mon loisir, c'est la musique.", en: "My hobby is music." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Freizeit", article: "die", plural: "Freizeiten", tr: { ar: "وقت الفراغ", fr: "le temps libre", en: "free time" }, example: { de: "In der Freizeit lese ich.", ar: "في وقت الفراغ أقرأ.", fr: "Pendant mon temps libre, je lis.", en: "In my free time I read." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Sport", article: "der", plural: "Sportarten", tr: { ar: "الرياضة", fr: "le sport", en: "sport" }, example: { de: "Sport ist gesund.", ar: "الرياضة صحّية.", fr: "Le sport est bon pour la santé.", en: "Sport is healthy." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Musik", article: "die", plural: "Musikrichtungen", tr: { ar: "الموسيقى", fr: "la musique", en: "music" }, example: { de: "Ich höre gern Musik.", ar: "أحبّ سماع الموسيقى.", fr: "J'aime écouter de la musique.", en: "I like listening to music." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Gitarre", article: "die", plural: "Gitarren", tr: { ar: "الغيتار", fr: "la guitare", en: "the guitar" }, example: { de: "Sie spielt Gitarre.", ar: "هي تعزف الغيتار.", fr: "Elle joue de la guitare.", en: "She plays the guitar." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Klavier", article: "das", plural: "Klaviere", tr: { ar: "البيانو", fr: "le piano", en: "the piano" }, example: { de: "Kannst du Klavier spielen?", ar: "هل تعزف البيانو؟", fr: "Sais-tu jouer du piano ?", en: "Can you play the piano?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Fußball", article: "der", plural: "Fußbälle", tr: { ar: "كرة القدم", fr: "le football", en: "football" }, example: { de: "Wir spielen Fußball.", ar: "نلعب كرة القدم.", fr: "Nous jouons au football.", en: "We play football." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Mannschaft", article: "die", plural: "Mannschaften", tr: { ar: "الفريق", fr: "l'équipe", en: "the team" }, example: { de: "Meine Mannschaft ist gut.", ar: "فريقي جيّد.", fr: "Mon équipe est bonne.", en: "My team is good." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "tanzen", tr: { ar: "يرقص", fr: "danser", en: "to dance" }, example: { de: "Sie können super tanzen!", ar: "تستطيعون الرقص ببراعة!", fr: "Vous savez super bien danser !", en: "You can dance really well!" }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "singen", tr: { ar: "يغنّي", fr: "chanter", en: "to sing" }, example: { de: "Er singt gern.", ar: "هو يحبّ الغناء.", fr: "Il aime chanter.", en: "He likes to sing." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "schwimmen", tr: { ar: "يسبح", fr: "nager", en: "to swim" }, example: { de: "Ich kann gut schwimmen.", ar: "أستطيع السباحة جيّداً.", fr: "Je sais bien nager.", en: "I can swim well." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "kochen", tr: { ar: "يطبخ", fr: "cuisiner", en: "to cook" }, example: { de: "Meine Mutter kocht gern.", ar: "أمّي تحبّ الطبخ.", fr: "Ma mère aime cuisiner.", en: "My mother likes to cook." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "malen", tr: { ar: "يرسم", fr: "peindre / dessiner", en: "to paint" }, example: { de: "Das Kind malt ein Bild.", ar: "الطفل يرسم لوحة.", fr: "L'enfant peint un tableau.", en: "The child paints a picture." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "spielen", tr: { ar: "يلعب / يعزف", fr: "jouer", en: "to play" }, example: { de: "Ich spiele Gitarre.", ar: "أعزف الغيتار.", fr: "Je joue de la guitare.", en: "I play the guitar." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "lesen", tr: { ar: "يقرأ", fr: "lire", en: "to read" }, example: { de: "Sie liest ein Buch.", ar: "هي تقرأ كتاباً.", fr: "Elle lit un livre.", en: "She reads a book." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "reisen", tr: { ar: "يسافر", fr: "voyager", en: "to travel" }, example: { de: "Wir reisen gern.", ar: "نحبّ السفر.", fr: "Nous aimons voyager.", en: "We like to travel." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "fotografieren", tr: { ar: "يصوّر", fr: "photographier", en: "to take photos" }, example: { de: "Er fotografiert die Stadt.", ar: "هو يصوّر المدينة.", fr: "Il photographie la ville.", en: "He photographs the city." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "Rad fahren", tr: { ar: "يركب الدرّاجة", fr: "faire du vélo", en: "to ride a bike" }, example: { de: "Am Sonntag fahren wir Rad.", ar: "يوم الأحد نركب الدرّاجة.", fr: "Dimanche, nous faisons du vélo.", en: "On Sunday we ride our bikes." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "können", tr: { ar: "يستطيع / يُحسن", fr: "pouvoir / savoir", en: "can / to be able to" }, example: { de: "Ich kann gut kochen.", ar: "أُحسن الطبخ.", fr: "Je sais bien cuisiner.", en: "I can cook well." }, category: { ar: "فعل ناقص", fr: "verbe modal", en: "modal verb" } },
    { de: "gern", tr: { ar: "بسرور / يحبّ أن", fr: "volontiers / aimer", en: "gladly / to like to" }, example: { de: "Ich tanze gern.", ar: "أحبّ الرقص.", fr: "J'aime danser.", en: "I like to dance." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "super", tr: { ar: "رائع", fr: "super", en: "great" }, example: { de: "Das Konzert war super.", ar: "الحفل كان رائعاً.", fr: "Le concert était super.", en: "The concert was great." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "toll", tr: { ar: "رائع / مذهل", fr: "génial", en: "awesome" }, example: { de: "Deine Idee ist toll!", ar: "فكرتك رائعة!", fr: "Ton idée est géniale !", en: "Your idea is awesome!" }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "schnell", tr: { ar: "سريع", fr: "rapide / vite", en: "fast" }, example: { de: "Er läuft schnell.", ar: "هو يجري بسرعة.", fr: "Il court vite.", en: "He runs fast." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
  ],
  grammatik: [
    {
      title: { ar: "الفعل الناقص können (القدرة)", fr: "Le verbe modal können (la capacité)", en: "The modal verb können (ability)" },
      explanation: {
        ar: "يعبّر können عن القدرة والمهارة. هو فعل ناقص يتغيّر جذره في المفرد: ich kann, du kannst, er/sie/es kann، ثمّ wir können, ihr könnt, sie/Sie können.",
        fr: "können exprime la capacité et le savoir-faire. C'est un modal dont la racine change au singulier : ich kann, du kannst, er/sie/es kann, puis wir können, ihr könnt, sie/Sie können.",
        en: "können expresses ability and skill. It's a modal whose stem changes in the singular: ich kann, du kannst, er/sie/es kann, then wir können, ihr könnt, sie/Sie können.",
      },
      table: {
        headers: ["Pronomen", "können"],
        rows: [
          ["ich", "kann"],
          ["du", "kannst"],
          ["er/sie/es", "kann"],
          ["wir", "können"],
          ["ihr", "könnt"],
          ["sie/Sie", "können"],
        ],
      },
      examples: [
        { de: "Ich kann Klavier spielen.", ar: "أستطيع عزف البيانو.", fr: "Je sais jouer du piano.", en: "I can play the piano." },
        { de: "Könnt ihr schwimmen?", ar: "هل تستطيعون السباحة؟", fr: "Savez-vous nager ?", en: "Can you swim?" },
      ],
      mistakes: [
        { wrong: "Ich kann spielen Klavier.", right: "Ich kann Klavier spielen.", note: { ar: "الفعل الأصلي في نهاية الجملة.", fr: "L'infinitif se place à la fin.", en: "The infinitive goes at the end." } },
      ],
    },
    {
      title: { ar: "القوس الفعلي (Satzklammer)", fr: "La parenthèse verbale (Satzklammer)", en: "The sentence bracket (Satzklammer)" },
      explanation: {
        ar: "مع الأفعال الناقصة: الفعل الناقص في المرتبة الثانية، والفعل الأصلي (المصدر) في نهاية الجملة. ما بينهما يكوّن «قوساً».",
        fr: "Avec les modaux : le modal en 2e position, l'infinitif à la fin de la phrase. Ce qui est au milieu forme une « parenthèse ».",
        en: "With modals: the modal in 2nd position, the main verb (infinitive) at the end. Everything in between forms a “bracket”.",
      },
      table: {
        headers: ["Position 2 (Modal)", "…", "Ende (Infinitiv)"],
        rows: [
          ["Ich kann", "sehr gut", "tanzen."],
          ["Er kann", "heute nicht", "kommen."],
          ["Wir können", "am Samstag", "schwimmen."],
        ],
      },
      examples: [
        { de: "Sie können super tanzen!", ar: "تستطيعون الرقص ببراعة!", fr: "Vous savez super bien danser !", en: "You can dance really well!" },
        { de: "Ich kann heute nicht singen.", ar: "لا أستطيع الغناء اليوم.", fr: "Je ne peux pas chanter aujourd'hui.", en: "I can't sing today." },
      ],
    },
    {
      title: { ar: "التعبير عن التفضيل بـ gern", fr: "Exprimer la préférence avec gern", en: "Expressing preference with gern" },
      explanation: {
        ar: "نضع gern بعد الفعل المصرَّف للتعبير عن أنّنا نحبّ القيام بشيء: «Ich spiele gern Fußball». النفي: nicht gern.",
        fr: "On place gern après le verbe conjugué pour dire qu'on aime faire quelque chose : « Ich spiele gern Fußball ». Négation : nicht gern.",
        en: "Put gern after the conjugated verb to say you like doing something: “Ich spiele gern Fußball”. Negative: nicht gern.",
      },
      examples: [
        { de: "Ich lese gern.", ar: "أحبّ القراءة.", fr: "J'aime lire.", en: "I like reading." },
        { de: "Er kocht nicht gern.", ar: "هو لا يحبّ الطبخ.", fr: "Il n'aime pas cuisiner.", en: "He doesn't like cooking." },
      ],
    },
  ],
  redemittel: [
    { de: "Was machst du gern?", tr: { ar: "ماذا تحبّ أن تفعل؟", fr: "Qu'aimes-tu faire ?", en: "What do you like to do?" } },
    { de: "Mein Hobby ist …", tr: { ar: "هوايتي …", fr: "Mon loisir, c'est …", en: "My hobby is …" } },
    { de: "Ich kann (nicht) gut …", tr: { ar: "أستطيع (لا أستطيع) … جيّداً", fr: "Je sais (ne sais pas) bien …", en: "I can (can't) … well" } },
    { de: "Kannst du …?", tr: { ar: "هل تستطيع …؟", fr: "Sais-tu … ?", en: "Can you …?" } },
    { de: "Ich spiele gern …", tr: { ar: "أحبّ لعب / عزف …", fr: "J'aime jouer … ", en: "I like to play …" } },
    { de: "In der Freizeit …", tr: { ar: "في وقت الفراغ …", fr: "Pendant le temps libre …", en: "In my free time …" } },
  ],
  dialog: [
    { speaker: "Nora", de: "Was machst du gern in der Freizeit?", tr: { ar: "ماذا تحبّ أن تفعل في وقت فراغك؟", fr: "Qu'aimes-tu faire pendant ton temps libre ?", en: "What do you like doing in your free time?" } },
    { speaker: "Felix", de: "Ich spiele gern Fußball und ich kann auch Gitarre spielen. Und du?", tr: { ar: "أحبّ لعب كرة القدم وأستطيع عزف الغيتار أيضاً. وأنت؟", fr: "J'aime jouer au football et je sais aussi jouer de la guitare. Et toi ?", en: "I like playing football and I can also play the guitar. And you?" } },
    { speaker: "Nora", de: "Ich tanze sehr gern. Kannst du tanzen?", tr: { ar: "أحبّ الرقص كثيراً. هل تستطيع الرقص؟", fr: "J'aime beaucoup danser. Sais-tu danser ?", en: "I love dancing. Can you dance?" } },
    { speaker: "Felix", de: "Nein, ich kann nicht gut tanzen. Aber ich kann gut kochen!", tr: { ar: "لا، لا أُحسن الرقص. لكنّي أُحسن الطبخ!", fr: "Non, je ne sais pas bien danser. Mais je sais bien cuisiner !", en: "No, I can't dance well. But I can cook well!" } },
    { speaker: "Nora", de: "Super! Dann kochst du und ich tanze.", tr: { ar: "رائع! إذن أنت تطبخ وأنا أرقص.", fr: "Super ! Alors tu cuisines et je danse.", en: "Great! Then you cook and I'll dance." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Trainer", de: "Hallo Kinder! Wer kann schnell schwimmen?", tr: { ar: "مرحباً أيّها الأطفال! من يستطيع السباحة بسرعة؟", fr: "Bonjour les enfants ! Qui sait nager vite ?", en: "Hello children! Who can swim fast?" } },
      { speaker: "Lina", de: "Ich! Ich kann sehr schnell schwimmen.", tr: { ar: "أنا! أستطيع السباحة بسرعة كبيرة.", fr: "Moi ! Je sais nager très vite.", en: "Me! I can swim very fast." } },
      { speaker: "Trainer", de: "Toll! Und wer kann Fußball spielen?", tr: { ar: "رائع! ومن يستطيع لعب كرة القدم؟", fr: "Génial ! Et qui sait jouer au football ?", en: "Awesome! And who can play football?" } },
      { speaker: "Tom", de: "Wir können Fußball spielen. Unsere Mannschaft ist super!", tr: { ar: "نحن نستطيع لعب كرة القدم. فريقنا رائع!", fr: "Nous savons jouer au football. Notre équipe est super !", en: "We can play football. Our team is great!" } },
    ],
    questions: [
      { q: { de: "Was kann Lina gut?", ar: "ماذا تُحسن لينا؟", fr: "Que sait bien faire Lina ?", en: "What can Lina do well?" }, a: { de: "Sie kann schnell schwimmen.", ar: "تستطيع السباحة بسرعة.", fr: "Elle sait nager vite.", en: "She can swim fast." } },
      { q: { de: "Wie ist Toms Mannschaft?", ar: "كيف هو فريق توم؟", fr: "Comment est l'équipe de Tom ?", en: "How is Tom's team?" }, a: { de: "Sie ist super.", ar: "رائع.", fr: "Elle est super.", en: "It's great." } },
    ],
    speaking: [
      { de: "Sagen Sie drei Hobbys mit „Ich spiele/mache gern …“.", ar: "اذكر ثلاث هوايات بـ «Ich spiele/mache gern …».", fr: "Dites trois loisirs avec « Ich spiele/mache gern … ».", en: "Say three hobbies with “Ich spiele/mache gern …”." },
      { de: "Fragen Sie Ihren Partner: „Kannst du tanzen?“", ar: "اسأل شريكك: «هل تستطيع الرقص؟»", fr: "Demandez : « Sais-tu danser ? »", en: "Ask your partner: “Can you dance?”" },
    ],
  },
  lesenSchreiben: {
    text: "Hallo, ich bin Yusuf. In meiner Freizeit mache ich viel Sport. Ich kann gut schwimmen und spiele in einer Fußballmannschaft. Musik ist auch mein Hobby: Ich kann Gitarre spielen, aber ich kann nicht gut singen. Am Wochenende fahre ich gern Rad und fotografiere die Natur.",
    textTr: {
      ar: "مرحباً، أنا يوسف. في وقت فراغي أمارس الرياضة كثيراً. أُحسن السباحة وألعب في فريق كرة قدم. الموسيقى أيضاً هوايتي: أستطيع عزف الغيتار، لكنّي لا أُحسن الغناء. في عطلة الأسبوع أحبّ ركوب الدرّاجة وتصوير الطبيعة.",
      fr: "Bonjour, je suis Yusuf. Pendant mon temps libre, je fais beaucoup de sport. Je sais bien nager et je joue dans une équipe de football. La musique est aussi mon loisir : je sais jouer de la guitare, mais je ne sais pas bien chanter. Le week-end, j'aime faire du vélo et photographier la nature.",
      en: "Hello, I'm Yusuf. In my free time I do a lot of sport. I can swim well and I play in a football team. Music is also my hobby: I can play the guitar, but I can't sing well. At the weekend I like to ride my bike and photograph nature.",
    },
    questions: [
      { q: { de: "Welchen Sport macht Yusuf?", ar: "أيّ رياضة يمارس يوسف؟", fr: "Quel sport fait Yusuf ?", en: "What sport does Yusuf do?" }, a: { de: "Er schwimmt und spielt Fußball.", ar: "يسبح ويلعب كرة القدم.", fr: "Il nage et joue au football.", en: "He swims and plays football." } },
      { q: { de: "Was kann Yusuf nicht gut?", ar: "ماذا لا يُحسن يوسف؟", fr: "Que ne sait pas bien faire Yusuf ?", en: "What can't Yusuf do well?" }, a: { de: "Er kann nicht gut singen.", ar: "لا يُحسن الغناء.", fr: "Il ne sait pas bien chanter.", en: "He can't sing well." } },
    ],
    writingPrompt: { ar: "اكتب 4 جُمل عن هواياتك مستعملاً können وgern.", fr: "Écrivez 4 phrases sur vos loisirs avec können et gern.", en: "Write 4 sentences about your hobbies using können and gern." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الحديث عن الهوايات، والفعل الناقص können، والقوس الفعلي، والتعبير بـ gern.",
      fr: "Vous avez appris à parler des loisirs, le modal können, la parenthèse verbale et l'emploi de gern.",
      en: "You learned to talk about hobbies, the modal können, the sentence bracket, and using gern.",
    },
    vocab: ["das Hobby", "die Freizeit", "spielen / tanzen / singen", "schwimmen", "können", "gern"],
    grammar: [
      { ar: "können: ich kann, du kannst, er kann …", fr: "können : ich kann, du kannst, er kann …", en: "können: ich kann, du kannst, er kann …" },
      { ar: "القوس الفعلي: المصدر في النهاية", fr: "parenthèse verbale : infinitif à la fin", en: "sentence bracket: infinitive at the end" },
      { ar: "gern بعد الفعل: Ich spiele gern.", fr: "gern après le verbe : Ich spiele gern.", en: "gern after the verb: Ich spiele gern." },
    ],
    expressions: ["Ich kann gut …", "Was machst du gern?", "Mein Hobby ist …"],
  },
  wiederholung: {
    overview: {
      ar: "راجع können والقوس الفعلي وgern، وتدرّب على وصف هواياتك وقدراتك.",
      fr: "Révisez können, la parenthèse verbale et gern ; décrivez vos loisirs et vos capacités.",
      en: "Review können, the sentence bracket and gern; describe your hobbies and abilities.",
    },
    points: [
      { de: "ich kann – du kannst – er kann", ar: "تصريف können.", fr: "conjugaison de können.", en: "können conjugation." },
      { de: "Ich kann gut Klavier spielen.", ar: "المصدر في نهاية الجملة.", fr: "infinitif à la fin.", en: "infinitive at the end." },
      { de: "Ich tanze gern.", ar: "gern للتفضيل.", fr: "gern pour la préférence.", en: "gern for preference." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "صرّف können مع «du».", fr: "Conjuguez können (du).", en: "Conjugate können (du)." }, question: "___ du schwimmen?", options: ["Kannst", "Kann", "Könnt"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "ضع الفعل الأصلي في مكانه.", fr: "Placez l'infinitif correctement.", en: "Place the infinitive correctly." }, question: "Ich kann gut ___ (tanzen).", answer: "tanzen" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الفعل مع ترجمته.", fr: "Associez le verbe à sa traduction.", en: "Match the verb to its translation." },
      pairs: [
        { de: "singen", tr: { ar: "يغنّي", fr: "chanter", en: "to sing" } },
        { de: "schwimmen", tr: { ar: "يسبح", fr: "nager", en: "to swim" } },
        { de: "malen", tr: { ar: "يرسم", fr: "peindre", en: "to paint" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "أين تأتي gern؟", fr: "Où se place gern ?", en: "Where does gern go?" }, question: "Ich ___ gern Fußball.", options: ["spiele", "spielen", "spielt"], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "صرّف können مع «wir».", fr: "Conjuguez können (wir).", en: "Conjugate können (wir)." }, question: "Wir ___ Fußball spielen.", answer: "können" },
    { id: "t2", type: "mcq", prompt: { ar: "أيّ جملة صحيحة؟", fr: "Quelle phrase est correcte ?", en: "Which sentence is correct?" }, question: "Satzklammer:", options: ["Ich kann gut Klavier spielen.", "Ich kann Klavier gut spielen gut.", "Ich kann spielen Klavier."], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "صرّف können مع «er».", fr: "Conjuguez können (er).", en: "Conjugate können (er)." }, question: "Er ___ nicht singen.", answer: "kann" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «die Freizeit»؟", fr: "Que signifie « die Freizeit » ?", en: "What does “die Freizeit” mean?" }, question: "die Freizeit", options: ["وقت الفراغ / le temps libre / free time", "الفريق / l'équipe / the team", "الموسيقى / la musique / music"], correct: 0 },
    { id: "t5", type: "fill", prompt: { ar: "اكتب جمع das Hobby.", fr: "Pluriel de das Hobby.", en: "Plural of das Hobby." }, question: "das Hobby → die ___", answer: "Hobbys" },
  ],
};

/* ===================================================================== */
/* Lektion 08 — „Ich habe leider keine Zeit.“ (müssen, möchten, absagen) */
/* ===================================================================== */

const L08: LessonContent = {
  lernziele: [
    { ar: "دعوة شخص وقبول الدعوة أو الاعتذار عنها.", fr: "Inviter quelqu'un, accepter ou refuser une invitation.", en: "Invite someone, accept or decline an invitation." },
    { ar: "التعبير عن الواجب بالفعل الناقص müssen.", fr: "Exprimer l'obligation avec le modal müssen.", en: "Express obligation with the modal müssen." },
    { ar: "التعبير عن الرغبة المهذّبة بـ möchten.", fr: "Exprimer un souhait poli avec möchten.", en: "Express a polite wish with möchten." },
    { ar: "ذكر سبب الاعتذار بـ leider / keine Zeit.", fr: "Donner une raison avec leider / keine Zeit.", en: "Give a reason with leider / keine Zeit." },
  ],
  wortschatz: [
    { de: "Verabredung", article: "die", plural: "Verabredungen", tr: { ar: "موعد (لقاء)", fr: "le rendez-vous (amical)", en: "the date / meet-up" }, example: { de: "Ich habe eine Verabredung.", ar: "لديّ موعد لقاء.", fr: "J'ai un rendez-vous.", en: "I have a meet-up." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Einladung", article: "die", plural: "Einladungen", tr: { ar: "الدعوة", fr: "l'invitation", en: "the invitation" }, example: { de: "Danke für die Einladung!", ar: "شكراً على الدعوة!", fr: "Merci pour l'invitation !", en: "Thanks for the invitation!" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Party", article: "die", plural: "Partys", tr: { ar: "الحفلة", fr: "la fête", en: "the party" }, example: { de: "Die Party ist am Samstag.", ar: "الحفلة يوم السبت.", fr: "La fête est samedi.", en: "The party is on Saturday." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kino", article: "das", plural: "Kinos", tr: { ar: "السينما", fr: "le cinéma", en: "the cinema" }, example: { de: "Gehen wir ins Kino?", ar: "هل نذهب إلى السينما؟", fr: "On va au cinéma ?", en: "Shall we go to the cinema?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Café", article: "das", plural: "Cafés", tr: { ar: "المقهى", fr: "le café", en: "the café" }, example: { de: "Wir treffen uns im Café.", ar: "نلتقي في المقهى.", fr: "On se retrouve au café.", en: "We meet at the café." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Restaurant", article: "das", plural: "Restaurants", tr: { ar: "المطعم", fr: "le restaurant", en: "the restaurant" }, example: { de: "Das Restaurant ist gut.", ar: "المطعم جيّد.", fr: "Le restaurant est bon.", en: "The restaurant is good." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Idee", article: "die", plural: "Ideen", tr: { ar: "الفكرة", fr: "l'idée", en: "the idea" }, example: { de: "Das ist eine gute Idee!", ar: "هذه فكرة جيّدة!", fr: "C'est une bonne idée !", en: "That's a good idea!" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Lust", article: "die", plural: "Lüste", tr: { ar: "الرغبة", fr: "l'envie", en: "the desire" }, example: { de: "Hast du Lust auf Kino?", ar: "هل لديك رغبة في السينما؟", fr: "As-tu envie d'aller au cinéma ?", en: "Do you fancy the cinema?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "müssen", tr: { ar: "يجب / مُلزَم", fr: "devoir", en: "must / to have to" }, example: { de: "Ich muss leider arbeiten.", ar: "عليّ العمل للأسف.", fr: "Je dois malheureusement travailler.", en: "Unfortunately I have to work." }, category: { ar: "فعل ناقص", fr: "verbe modal", en: "modal verb" } },
    { de: "möchten", tr: { ar: "يودّ / يرغب", fr: "voudrais / aimerais", en: "would like" }, example: { de: "Ich möchte ins Kino gehen.", ar: "أودّ الذهاب إلى السينما.", fr: "Je voudrais aller au cinéma.", en: "I would like to go to the cinema." }, category: { ar: "فعل ناقص", fr: "verbe modal", en: "modal verb" } },
    { de: "einladen", tr: { ar: "يدعو", fr: "inviter", en: "to invite" }, example: { de: "Ich lade dich ein.", ar: "أدعوك.", fr: "Je t'invite.", en: "I invite you." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "besuchen", tr: { ar: "يزور", fr: "rendre visite", en: "to visit" }, example: { de: "Wir besuchen Oma.", ar: "نزور الجدّة.", fr: "On rend visite à mamie.", en: "We visit grandma." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "lernen", tr: { ar: "يذاكر / يتعلّم", fr: "étudier / apprendre", en: "to study / learn" }, example: { de: "Ich muss für den Test lernen.", ar: "عليّ المذاكرة للاختبار.", fr: "Je dois réviser pour le test.", en: "I have to study for the test." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "aufräumen", tr: { ar: "يرتّب", fr: "ranger", en: "to tidy up" }, example: { de: "Ich muss mein Zimmer aufräumen.", ar: "عليّ ترتيب غرفتي.", fr: "Je dois ranger ma chambre.", en: "I have to tidy my room." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "leider", tr: { ar: "للأسف", fr: "malheureusement", en: "unfortunately" }, example: { de: "Ich habe leider keine Zeit.", ar: "للأسف ليس لديّ وقت.", fr: "Malheureusement, je n'ai pas le temps.", en: "Unfortunately I have no time." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "vielleicht", tr: { ar: "ربّما", fr: "peut-être", en: "maybe" }, example: { de: "Vielleicht morgen.", ar: "ربّما غداً.", fr: "Peut-être demain.", en: "Maybe tomorrow." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "zusammen", tr: { ar: "معاً", fr: "ensemble", en: "together" }, example: { de: "Wir gehen zusammen.", ar: "نذهب معاً.", fr: "Nous y allons ensemble.", en: "We go together." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "krank", tr: { ar: "مريض", fr: "malade", en: "sick" }, example: { de: "Ich bin heute krank.", ar: "أنا مريض اليوم.", fr: "Je suis malade aujourd'hui.", en: "I'm sick today." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "müde", tr: { ar: "متعب", fr: "fatigué", en: "tired" }, example: { de: "Ich bin sehr müde.", ar: "أنا متعب جدّاً.", fr: "Je suis très fatigué.", en: "I'm very tired." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "beschäftigt", tr: { ar: "مشغول", fr: "occupé", en: "busy" }, example: { de: "Er ist heute beschäftigt.", ar: "هو مشغول اليوم.", fr: "Il est occupé aujourd'hui.", en: "He is busy today." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "frei", tr: { ar: "حُرّ / إجازة", fr: "libre", en: "free / off" }, example: { de: "Am Sonntag bin ich frei.", ar: "يوم الأحد أنا في إجازة.", fr: "Dimanche, je suis libre.", en: "On Sunday I'm free." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "gern", tr: { ar: "بسرور", fr: "volontiers", en: "gladly" }, example: { de: "Ja, gern!", ar: "نعم، بسرور!", fr: "Oui, volontiers !", en: "Yes, gladly!" }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "zusagen", tr: { ar: "يوافق على الدعوة", fr: "accepter (une invitation)", en: "to accept (an invitation)" }, example: { de: "Ich sage gern zu.", ar: "أوافق بسرور.", fr: "J'accepte volontiers.", en: "I gladly accept." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "absagen", tr: { ar: "يعتذر / يُلغي", fr: "annuler / décliner", en: "to cancel / decline" }, example: { de: "Ich muss leider absagen.", ar: "عليّ الاعتذار للأسف.", fr: "Je dois malheureusement annuler.", en: "Unfortunately I have to cancel." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
  ],
  grammatik: [
    {
      title: { ar: "الفعل الناقص müssen (الواجب)", fr: "Le modal müssen (l'obligation)", en: "The modal müssen (obligation)" },
      explanation: {
        ar: "يعبّر müssen عن الضرورة والواجب. المفرد بجذر مختلف: ich muss, du musst, er/sie/es muss، ثمّ wir müssen, ihr müsst, sie/Sie müssen. المصدر في نهاية الجملة.",
        fr: "müssen exprime la nécessité. Singulier avec racine différente : ich muss, du musst, er/sie/es muss, puis wir müssen, ihr müsst, sie/Sie müssen. Infinitif à la fin.",
        en: "müssen expresses necessity. Singular with a different stem: ich muss, du musst, er/sie/es muss, then wir müssen, ihr müsst, sie/Sie müssen. Infinitive at the end.",
      },
      table: {
        headers: ["Pronomen", "müssen", "möchten"],
        rows: [
          ["ich", "muss", "möchte"],
          ["du", "musst", "möchtest"],
          ["er/sie/es", "muss", "möchte"],
          ["wir", "müssen", "möchten"],
          ["ihr", "müsst", "möchtet"],
          ["sie/Sie", "müssen", "möchten"],
        ],
      },
      examples: [
        { de: "Ich muss heute lernen.", ar: "عليّ المذاكرة اليوم.", fr: "Je dois étudier aujourd'hui.", en: "I have to study today." },
        { de: "Wir müssen das Zimmer aufräumen.", ar: "علينا ترتيب الغرفة.", fr: "Nous devons ranger la chambre.", en: "We have to tidy the room." },
      ],
      mistakes: [
        { wrong: "Ich muss lernen heute.", right: "Ich muss heute lernen.", note: { ar: "المصدر lernen في النهاية.", fr: "L'infinitif lernen à la fin.", en: "The infinitive lernen at the end." } },
      ],
    },
    {
      title: { ar: "الرغبة المهذّبة möchten", fr: "Le souhait poli möchten", en: "The polite wish möchten" },
      explanation: {
        ar: "möchten صيغة مهذّبة للرغبة (أودّ). تُستعمل مع مصدر في النهاية أو مع مفعول به في النصب: «Ich möchte einen Kaffee».",
        fr: "möchten est une forme polie du souhait (je voudrais). Avec un infinitif à la fin ou un COD à l'accusatif : « Ich möchte einen Kaffee ».",
        en: "möchten is a polite wish form (would like). Used with an infinitive at the end or an accusative object: “Ich möchte einen Kaffee”.",
      },
      examples: [
        { de: "Ich möchte ins Kino gehen.", ar: "أودّ الذهاب إلى السينما.", fr: "Je voudrais aller au cinéma.", en: "I would like to go to the cinema." },
        { de: "Möchtest du einen Tee?", ar: "أتودّ شاياً؟", fr: "Voudrais-tu un thé ?", en: "Would you like a tea?" },
      ],
      mistakes: [
        { wrong: "Ich möchte gehen ins Kino.", right: "Ich möchte ins Kino gehen.", note: { ar: "المصدر gehen في النهاية.", fr: "L'infinitif gehen à la fin.", en: "The infinitive gehen at the end." } },
      ],
    },
    {
      title: { ar: "الدعوة والاعتذار (keine Zeit / keine Lust)", fr: "Inviter et refuser (keine Zeit / keine Lust)", en: "Inviting and declining (keine Zeit / keine Lust)" },
      explanation: {
        ar: "للدعوة: «Hast du Lust …?» / «Wollen wir …?». للقبول: «Ja, gern!». للاعتذار نذكر سبباً: «Ich habe leider keine Zeit» أو «Ich muss …».",
        fr: "Pour inviter : « Hast du Lust … ? » / « Wollen wir … ? ». Accepter : « Ja, gern ! ». Refuser avec une raison : « Ich habe leider keine Zeit » ou « Ich muss … ».",
        en: "To invite: “Hast du Lust …?” / “Wollen wir …?”. Accept: “Ja, gern!”. Decline with a reason: “Ich habe leider keine Zeit” or “Ich muss …”.",
      },
      examples: [
        { de: "Hast du Lust auf Kino? – Ja, gern!", ar: "أتريد السينما؟ – نعم، بسرور!", fr: "As-tu envie d'aller au cinéma ? – Oui, volontiers !", en: "Do you fancy the cinema? – Yes, gladly!" },
        { de: "Tut mir leid, ich habe keine Zeit.", ar: "آسف، ليس لديّ وقت.", fr: "Désolé, je n'ai pas le temps.", en: "Sorry, I have no time." },
      ],
    },
  ],
  redemittel: [
    { de: "Hast du Lust auf …? / zu …?", tr: { ar: "هل لديك رغبة في …؟", fr: "As-tu envie de … ?", en: "Do you fancy …?" } },
    { de: "Wollen wir zusammen …?", tr: { ar: "هل نفعل … معاً؟", fr: "On fait … ensemble ?", en: "Shall we … together?" } },
    { de: "Ich möchte gern …", tr: { ar: "أودّ …", fr: "Je voudrais …", en: "I would like to …" } },
    { de: "Ja, gern! / Gute Idee!", tr: { ar: "نعم، بسرور! / فكرة جيّدة!", fr: "Oui, volontiers ! / Bonne idée !", en: "Yes, gladly! / Good idea!" } },
    { de: "Tut mir leid, ich habe leider keine Zeit.", tr: { ar: "آسف، للأسف ليس لديّ وقت.", fr: "Désolé, je n'ai malheureusement pas le temps.", en: "Sorry, unfortunately I have no time." } },
    { de: "Ich muss leider … / Vielleicht später.", tr: { ar: "عليّ للأسف … / ربّما لاحقاً.", fr: "Je dois malheureusement … / Peut-être plus tard.", en: "Unfortunately I have to … / Maybe later." } },
  ],
  dialog: [
    { speaker: "Sophie", de: "Hallo Amir! Wir gehen heute ins Kino. Hast du Lust?", tr: { ar: "مرحباً أمير! سنذهب اليوم إلى السينما. هل تريد؟", fr: "Salut Amir ! On va au cinéma aujourd'hui. Tu as envie ?", en: "Hi Amir! We're going to the cinema today. Do you fancy it?" } },
    { speaker: "Amir", de: "Oh, gute Idee! Aber ich muss leider für einen Test lernen.", tr: { ar: "أوه، فكرة جيّدة! لكن عليّ للأسف المذاكرة لاختبار.", fr: "Oh, bonne idée ! Mais je dois malheureusement réviser pour un test.", en: "Oh, good idea! But unfortunately I have to study for a test." } },
    { speaker: "Sophie", de: "Schade! Und morgen? Möchtest du morgen kommen?", tr: { ar: "للأسف! وغداً؟ أتودّ المجيء غداً؟", fr: "Dommage ! Et demain ? Veux-tu venir demain ?", en: "Too bad! And tomorrow? Would you like to come tomorrow?" } },
    { speaker: "Amir", de: "Morgen habe ich Zeit. Da komme ich gern mit!", tr: { ar: "غداً لديّ وقت. سآتي بسرور!", fr: "Demain, j'ai le temps. Là, je viens volontiers !", en: "Tomorrow I'm free. I'll gladly come then!" } },
    { speaker: "Sophie", de: "Super! Dann treffen wir uns morgen um 19 Uhr.", tr: { ar: "رائع! إذن نلتقي غداً الساعة 19.", fr: "Super ! Alors on se retrouve demain à 19 h.", en: "Great! Then we'll meet tomorrow at 7 p.m." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Jana", de: "Hallo Ben, wollen wir am Samstag zusammen essen gehen?", tr: { ar: "مرحباً بن، هل نذهب معاً لتناول الطعام السبت؟", fr: "Salut Ben, on va manger ensemble samedi ?", en: "Hi Ben, shall we go out to eat together on Saturday?" } },
      { speaker: "Ben", de: "Am Samstag? Tut mir leid, da habe ich keine Zeit. Ich muss arbeiten.", tr: { ar: "السبت؟ آسف، ليس لديّ وقت. عليّ العمل.", fr: "Samedi ? Désolé, je n'ai pas le temps. Je dois travailler.", en: "Saturday? Sorry, I have no time then. I have to work." } },
      { speaker: "Jana", de: "Und am Sonntag? Hast du da Lust?", tr: { ar: "والأحد؟ هل لديك رغبة؟", fr: "Et dimanche ? Tu as envie ?", en: "And on Sunday? Do you fancy it then?" } },
      { speaker: "Ben", de: "Ja, am Sonntag bin ich frei. Das ist eine gute Idee!", tr: { ar: "نعم، الأحد أنا في إجازة. فكرة جيّدة!", fr: "Oui, dimanche je suis libre. C'est une bonne idée !", en: "Yes, on Sunday I'm free. That's a good idea!" } },
    ],
    questions: [
      { q: { de: "Warum kann Ben am Samstag nicht?", ar: "لماذا لا يستطيع بن السبت؟", fr: "Pourquoi Ben ne peut-il pas samedi ?", en: "Why can't Ben on Saturday?" }, a: { de: "Er muss arbeiten.", ar: "عليه العمل.", fr: "Il doit travailler.", en: "He has to work." } },
      { q: { de: "Wann hat Ben Zeit?", ar: "متى لدى بن وقت؟", fr: "Quand Ben a-t-il le temps ?", en: "When is Ben free?" }, a: { de: "Am Sonntag.", ar: "يوم الأحد.", fr: "Dimanche.", en: "On Sunday." } },
    ],
    speaking: [
      { de: "Laden Sie Ihren Partner ein: „Wollen wir …?“", ar: "ادعُ شريكك: «هل نفعل … معاً؟»", fr: "Invitez votre partenaire : « On fait … ? »", en: "Invite your partner: “Shall we …?”" },
      { de: "Sagen Sie höflich ab und geben Sie einen Grund.", ar: "اعتذر بأدب واذكر سبباً.", fr: "Refusez poliment et donnez une raison.", en: "Decline politely and give a reason." },
    ],
  },
  lesenSchreiben: {
    text: "Liebe Mia, danke für die Einladung zur Party am Freitag! Leider kann ich nicht kommen. Ich muss am Freitag arbeiten und am Abend bin ich sehr müde. Vielleicht können wir am Sonntag zusammen einen Kaffee trinken? Ich möchte dich gern sehen. Liebe Grüße, Lena",
    textTr: {
      ar: "عزيزتي ميا، شكراً على دعوة الحفلة يوم الجمعة! للأسف لا أستطيع الحضور. عليّ العمل يوم الجمعة وفي المساء أكون متعبة جدّاً. ربّما نشرب قهوة معاً يوم الأحد؟ أودّ رؤيتك. تحيّاتي، لينا",
      fr: "Chère Mia, merci pour l'invitation à la fête de vendredi ! Malheureusement, je ne peux pas venir. Je dois travailler vendredi et le soir je suis très fatiguée. On pourrait peut-être prendre un café ensemble dimanche ? J'aimerais te voir. Amitiés, Lena",
      en: "Dear Mia, thanks for the invitation to the party on Friday! Unfortunately I can't come. I have to work on Friday and in the evening I'm very tired. Maybe we can have a coffee together on Sunday? I'd like to see you. Best wishes, Lena",
    },
    questions: [
      { q: { de: "Warum kann Lena nicht zur Party kommen?", ar: "لماذا لا تستطيع لينا حضور الحفلة؟", fr: "Pourquoi Lena ne peut-elle pas venir à la fête ?", en: "Why can't Lena come to the party?" }, a: { de: "Sie muss arbeiten und ist müde.", ar: "عليها العمل وهي متعبة.", fr: "Elle doit travailler et elle est fatiguée.", en: "She has to work and is tired." } },
      { q: { de: "Was möchte Lena am Sonntag machen?", ar: "ماذا تودّ لينا فعله الأحد؟", fr: "Que voudrait faire Lena dimanche ?", en: "What does Lena want to do on Sunday?" }, a: { de: "Einen Kaffee trinken.", ar: "شرب قهوة.", fr: "Prendre un café.", en: "Have a coffee." } },
    ],
    writingPrompt: { ar: "اكتب ردّاً قصيراً على دعوة: اعتذر، اذكر سبباً، واقترح وقتاً آخر (4 جُمل).", fr: "Écrivez une courte réponse à une invitation : refusez, donnez une raison, proposez un autre moment (4 phrases).", en: "Write a short reply to an invitation: decline, give a reason, suggest another time (4 sentences)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الدعوة والقبول والاعتذار، والفعل الناقص müssen، وصيغة möchten المهذّبة، وذكر الأسباب بـ leider.",
      fr: "Vous avez appris à inviter, accepter et refuser, le modal müssen, la forme polie möchten et donner des raisons avec leider.",
      en: "You learned to invite, accept and decline, the modal müssen, the polite möchten, and giving reasons with leider.",
    },
    vocab: ["die Einladung", "die Party", "das Kino", "müssen", "möchten", "leider", "keine Zeit"],
    grammar: [
      { ar: "müssen: ich muss, du musst, er muss …", fr: "müssen : ich muss, du musst, er muss …", en: "müssen: ich muss, du musst, er muss …" },
      { ar: "möchten: ich möchte, du möchtest …", fr: "möchten : ich möchte, du möchtest …", en: "möchten: ich möchte, du möchtest …" },
      { ar: "الاعتذار: Ich habe leider keine Zeit.", fr: "refuser : Ich habe leider keine Zeit.", en: "declining: Ich habe leider keine Zeit." },
    ],
    expressions: ["Hast du Lust …?", "Ich möchte …", "Ich muss leider absagen."],
  },
  wiederholung: {
    overview: {
      ar: "راجع müssen وmöchten وعبارات الدعوة/الاعتذار، وتدرّب على دعوة صديق والردّ عليه.",
      fr: "Révisez müssen, möchten et les formules d'invitation/refus ; entraînez-vous à inviter et à répondre.",
      en: "Review müssen, möchten and invitation/declining phrases; practise inviting and responding.",
    },
    points: [
      { de: "ich muss – du musst – er muss", ar: "تصريف müssen.", fr: "conjugaison de müssen.", en: "müssen conjugation." },
      { de: "Ich möchte ins Kino gehen.", ar: "möchten + مصدر في النهاية.", fr: "möchten + infinitif à la fin.", en: "möchten + infinitive at the end." },
      { de: "Ich habe leider keine Zeit.", ar: "اعتذار مهذّب بسبب.", fr: "refus poli avec raison.", en: "polite decline with a reason." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "صرّف müssen مع «ich».", fr: "Conjuguez müssen (ich).", en: "Conjugate müssen (ich)." }, question: "Ich ___ heute arbeiten.", options: ["muss", "musst", "müssen"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "أكمل بـ möchten مع «du».", fr: "Complétez avec möchten (du).", en: "Fill in möchten (du)." }, question: "___ du einen Kaffee?", answer: "Möchtest" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق التعبير مع وظيفته.", fr: "Associez l'expression à sa fonction.", en: "Match the phrase to its function." },
      pairs: [
        { de: "Ja, gern!", tr: { ar: "قبول", fr: "accepter", en: "accept" } },
        { de: "Ich habe keine Zeit.", tr: { ar: "اعتذار", fr: "refuser", en: "decline" } },
        { de: "Hast du Lust?", tr: { ar: "دعوة", fr: "inviter", en: "invite" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "أين يأتي المصدر؟", fr: "Où se place l'infinitif ?", en: "Where does the infinitive go?" }, question: "Ich möchte ins Kino ___.", options: ["gehen", "gehe", "geht"], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "صرّف müssen مع «wir».", fr: "Conjuguez müssen (wir).", en: "Conjugate müssen (wir)." }, question: "Wir ___ lernen.", answer: "müssen" },
    { id: "t2", type: "mcq", prompt: { ar: "أيّ جملة مهذّبة؟", fr: "Quelle phrase est polie ?", en: "Which sentence is polite?" }, question: "höflich:", options: ["Ich möchte einen Tee.", "Ich will Tee jetzt.", "Gib Tee."], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "أكمل الاعتذار.", fr: "Complétez le refus.", en: "Complete the decline." }, question: "Tut mir leid, ich habe leider keine ___.", answer: "Zeit" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «leider»؟", fr: "Que signifie « leider » ?", en: "What does “leider” mean?" }, question: "leider", options: ["للأسف / malheureusement / unfortunately", "ربّما / peut-être / maybe", "معاً / ensemble / together"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "صرّف möchten مع «er».", fr: "Conjuguez möchten (er).", en: "Conjugate möchten (er)." }, question: "Er ___ kommen.", options: ["möchte", "möchtest", "möchten"], correct: 0 },
  ],
};

/* ===================================================================== */
/* Lektion 09 — „Ich mag Hamburger.“ (Essen und Trinken, mögen, essen)   */
/* ===================================================================== */

const L09: LessonContent = {
  lernziele: [
    { ar: "تسمية الأطعمة والمشروبات.", fr: "Nommer les aliments et les boissons.", en: "Name foods and drinks." },
    { ar: "التعبير عن الإعجاب بالطعام بالفعل mögen.", fr: "Exprimer ses goûts alimentaires avec mögen.", en: "Express food preferences with mögen." },
    { ar: "تصريف الفعل الشاذّ essen واستعمال النصب.", fr: "Conjuguer le verbe irrégulier essen et l'accusatif.", en: "Conjugate the irregular verb essen and use the accusative." },
    { ar: "الطلب والتعبير عن التفضيل بـ gern / lieber.", fr: "Commander et exprimer une préférence avec gern / lieber.", en: "Order and express preference with gern / lieber." },
  ],
  wortschatz: [
    { de: "Essen", article: "das", plural: "Essen", tr: { ar: "الطعام", fr: "la nourriture / le repas", en: "food / meal" }, example: { de: "Das Essen schmeckt gut.", ar: "الطعام لذيذ.", fr: "Le repas est bon.", en: "The food tastes good." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Frühstück", article: "das", plural: "Frühstücke", tr: { ar: "الفطور", fr: "le petit-déjeuner", en: "breakfast" }, example: { de: "Zum Frühstück esse ich Brot.", ar: "في الفطور آكل خبزاً.", fr: "Au petit-déjeuner, je mange du pain.", en: "For breakfast I eat bread." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Brot", article: "das", plural: "Brote", tr: { ar: "الخبز", fr: "le pain", en: "the bread" }, example: { de: "Das Brot ist frisch.", ar: "الخبز طازج.", fr: "Le pain est frais.", en: "The bread is fresh." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Brötchen", article: "das", plural: "Brötchen", tr: { ar: "خبز صغير (كعكة)", fr: "le petit pain", en: "the bread roll" }, example: { de: "Ich kaufe zwei Brötchen.", ar: "أشتري كعكتين.", fr: "J'achète deux petits pains.", en: "I buy two rolls." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Käse", article: "der", plural: "Käse", tr: { ar: "الجبن", fr: "le fromage", en: "the cheese" }, example: { de: "Ich mag Käse.", ar: "أحبّ الجبن.", fr: "J'aime le fromage.", en: "I like cheese." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Wurst", article: "die", plural: "Würste", tr: { ar: "النقانق", fr: "la saucisse", en: "the sausage" }, example: { de: "Die Wurst ist lecker.", ar: "النقانق لذيذة.", fr: "La saucisse est délicieuse.", en: "The sausage is tasty." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Ei", article: "das", plural: "Eier", tr: { ar: "البيضة", fr: "l'œuf", en: "the egg" }, example: { de: "Zum Frühstück esse ich ein Ei.", ar: "في الفطور آكل بيضة.", fr: "Au petit-déjeuner, je mange un œuf.", en: "For breakfast I eat an egg." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Apfel", article: "der", plural: "Äpfel", tr: { ar: "التفّاحة", fr: "la pomme", en: "the apple" }, example: { de: "Ein Apfel ist gesund.", ar: "التفّاحة صحّية.", fr: "Une pomme, c'est sain.", en: "An apple is healthy." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Obst", article: "das", plural: "Obstsorten", tr: { ar: "الفاكهة", fr: "les fruits", en: "fruit" }, example: { de: "Ich esse gern Obst.", ar: "أحبّ أكل الفاكهة.", fr: "J'aime manger des fruits.", en: "I like eating fruit." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Gemüse", article: "das", plural: "Gemüsesorten", tr: { ar: "الخُضار", fr: "les légumes", en: "vegetables" }, example: { de: "Gemüse ist gesund.", ar: "الخضار صحّية.", fr: "Les légumes sont sains.", en: "Vegetables are healthy." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Tomate", article: "die", plural: "Tomaten", tr: { ar: "الطماطم", fr: "la tomate", en: "the tomato" }, example: { de: "Die Tomate ist rot.", ar: "الطماطم حمراء.", fr: "La tomate est rouge.", en: "The tomato is red." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kartoffel", article: "die", plural: "Kartoffeln", tr: { ar: "البطاطا", fr: "la pomme de terre", en: "the potato" }, example: { de: "Ich koche Kartoffeln.", ar: "أطبخ البطاطا.", fr: "Je cuisine des pommes de terre.", en: "I'm cooking potatoes." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Reis", article: "der", plural: "Reissorten", tr: { ar: "الأرزّ", fr: "le riz", en: "rice" }, example: { de: "Es gibt Reis mit Gemüse.", ar: "هناك أرزّ مع خضار.", fr: "Il y a du riz avec des légumes.", en: "There is rice with vegetables." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Hamburger", article: "der", plural: "Hamburger", tr: { ar: "الهمبرغر", fr: "le hamburger", en: "the hamburger" }, example: { de: "Ich mag Hamburger.", ar: "أحبّ الهمبرغر.", fr: "J'aime les hamburgers.", en: "I like hamburgers." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Pizza", article: "die", plural: "Pizzas", tr: { ar: "البيتزا", fr: "la pizza", en: "the pizza" }, example: { de: "Magst du Pizza?", ar: "هل تحبّ البيتزا؟", fr: "Aimes-tu la pizza ?", en: "Do you like pizza?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Wasser", article: "das", plural: "Wasser", tr: { ar: "الماء", fr: "l'eau", en: "water" }, example: { de: "Ich trinke viel Wasser.", ar: "أشرب ماءً كثيراً.", fr: "Je bois beaucoup d'eau.", en: "I drink a lot of water." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Milch", article: "die", plural: "Milchsorten", tr: { ar: "الحليب", fr: "le lait", en: "milk" }, example: { de: "Die Milch ist kalt.", ar: "الحليب بارد.", fr: "Le lait est froid.", en: "The milk is cold." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kaffee", article: "der", plural: "Kaffees", tr: { ar: "القهوة", fr: "le café", en: "coffee" }, example: { de: "Möchtest du einen Kaffee?", ar: "أتودّ قهوة؟", fr: "Veux-tu un café ?", en: "Would you like a coffee?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Tee", article: "der", plural: "Tees", tr: { ar: "الشاي", fr: "le thé", en: "tea" }, example: { de: "Ich trinke lieber Tee.", ar: "أفضّل الشاي.", fr: "Je préfère le thé.", en: "I prefer tea." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Saft", article: "der", plural: "Säfte", tr: { ar: "العصير", fr: "le jus", en: "juice" }, example: { de: "Der Saft ist süß.", ar: "العصير حلو.", fr: "Le jus est sucré.", en: "The juice is sweet." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "essen", tr: { ar: "يأكل", fr: "manger", en: "to eat" }, example: { de: "Was isst du gern?", ar: "ماذا تحبّ أن تأكل؟", fr: "Qu'aimes-tu manger ?", en: "What do you like to eat?" }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "trinken", tr: { ar: "يشرب", fr: "boire", en: "to drink" }, example: { de: "Ich trinke Wasser.", ar: "أشرب ماءً.", fr: "Je bois de l'eau.", en: "I drink water." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "mögen", tr: { ar: "يحبّ (شيئاً)", fr: "aimer (qqch)", en: "to like" }, example: { de: "Ich mag keinen Fisch.", ar: "لا أحبّ السمك.", fr: "Je n'aime pas le poisson.", en: "I don't like fish." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "schmecken", tr: { ar: "يكون طعمه", fr: "avoir bon goût", en: "to taste" }, example: { de: "Die Pizza schmeckt super.", ar: "طعم البيتزا رائع.", fr: "La pizza a très bon goût.", en: "The pizza tastes great." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "lecker", tr: { ar: "لذيذ", fr: "délicieux", en: "delicious" }, example: { de: "Das Brot ist lecker.", ar: "الخبز لذيذ.", fr: "Le pain est délicieux.", en: "The bread is delicious." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
  ],
  grammatik: [
    {
      title: { ar: "الفعل mögen (الإعجاب بالطعام)", fr: "Le verbe mögen (les goûts)", en: "The verb mögen (liking)" },
      explanation: {
        ar: "نستعمل mögen للتعبير عن حبّ شيء (غالباً طعام) ويتبعه مفعول به في النصب: «Ich mag Pizza». التصريف: ich mag, du magst, er/sie/es mag, wir mögen, ihr mögt, sie/Sie mögen.",
        fr: "On utilise mögen pour dire qu'on aime quelque chose (souvent un aliment), suivi d'un COD à l'accusatif : « Ich mag Pizza ». Conjugaison : ich mag, du magst, er/sie/es mag, wir mögen, ihr mögt, sie/Sie mögen.",
        en: "Use mögen to say you like something (often food), followed by an accusative object: “Ich mag Pizza”. Conjugation: ich mag, du magst, er/sie/es mag, wir mögen, ihr mögt, sie/Sie mögen.",
      },
      table: {
        headers: ["Pronomen", "mögen"],
        rows: [
          ["ich", "mag"],
          ["du", "magst"],
          ["er/sie/es", "mag"],
          ["wir", "mögen"],
          ["ihr", "mögt"],
          ["sie/Sie", "mögen"],
        ],
      },
      examples: [
        { de: "Ich mag Hamburger.", ar: "أحبّ الهمبرغر.", fr: "J'aime les hamburgers.", en: "I like hamburgers." },
        { de: "Magst du Käse? – Nein, ich mag keinen Käse.", ar: "أتحبّ الجبن؟ – لا، لا أحبّ الجبن.", fr: "Aimes-tu le fromage ? – Non, je n'aime pas le fromage.", en: "Do you like cheese? – No, I don't like cheese." },
      ],
      mistakes: [
        { wrong: "Ich mag essen Pizza.", right: "Ich mag Pizza. / Ich esse gern Pizza.", note: { ar: "mögen يتبعه اسم لا مصدر عادةً.", fr: "mögen est suivi d'un nom, pas d'un infinitif.", en: "mögen is usually followed by a noun, not an infinitive." } },
      ],
    },
    {
      title: { ar: "الفعل الشاذّ essen + النصب", fr: "Le verbe irrégulier essen + accusatif", en: "The irregular verb essen + accusative" },
      explanation: {
        ar: "الفعل essen شاذّ: يتغيّر الجذر e→i في du وer: ich esse, du isst, er/sie/es isst, wir essen, ihr esst, sie/Sie essen. المفعول في النصب: «Ich esse einen Apfel».",
        fr: "Le verbe essen est irrégulier : la racine change e→i à du et er : ich esse, du isst, er/sie/es isst, wir essen, ihr esst, sie/Sie essen. COD à l'accusatif : « Ich esse einen Apfel ».",
        en: "The verb essen is irregular: the stem changes e→i in du and er: ich esse, du isst, er/sie/es isst, wir essen, ihr esst, sie/Sie essen. Accusative object: “Ich esse einen Apfel”.",
      },
      table: {
        headers: ["Pronomen", "essen", "trinken"],
        rows: [
          ["ich", "esse", "trinke"],
          ["du", "isst", "trinkst"],
          ["er/sie/es", "isst", "trinkt"],
          ["wir", "essen", "trinken"],
          ["ihr", "esst", "trinkt"],
          ["sie/Sie", "essen", "trinken"],
        ],
      },
      examples: [
        { de: "Du isst einen Hamburger.", ar: "أنت تأكل همبرغر.", fr: "Tu manges un hamburger.", en: "You eat a hamburger." },
        { de: "Er isst gern Obst.", ar: "هو يحبّ أكل الفاكهة.", fr: "Il aime manger des fruits.", en: "He likes eating fruit." },
      ],
      mistakes: [
        { wrong: "Du esst einen Apfel.", right: "Du isst einen Apfel.", note: { ar: "e→i: du isst.", fr: "e→i : du isst.", en: "e→i: du isst." } },
      ],
    },
    {
      title: { ar: "التفضيل: gern / lieber", fr: "La préférence : gern / lieber", en: "Preference: gern / lieber" },
      explanation: {
        ar: "gern = يحبّ، lieber = يفضّل (مقارنة). «Ich trinke gern Tee, aber lieber Kaffee». للنفي: «Ich mag keinen …».",
        fr: "gern = aimer, lieber = préférer (comparaison). « Ich trinke gern Tee, aber lieber Kaffee ». Négation : « Ich mag keinen … ».",
        en: "gern = like, lieber = prefer (comparison). “Ich trinke gern Tee, aber lieber Kaffee”. Negation: “Ich mag keinen …”.",
      },
      examples: [
        { de: "Ich esse gern Pizza, aber lieber Gemüse.", ar: "أحبّ البيتزا، لكنّي أفضّل الخضار.", fr: "J'aime la pizza, mais je préfère les légumes.", en: "I like pizza, but I prefer vegetables." },
        { de: "Ich mag keinen Fisch.", ar: "لا أحبّ السمك.", fr: "Je n'aime pas le poisson.", en: "I don't like fish." },
      ],
    },
  ],
  redemittel: [
    { de: "Was isst du gern?", tr: { ar: "ماذا تحبّ أن تأكل؟", fr: "Qu'aimes-tu manger ?", en: "What do you like to eat?" } },
    { de: "Ich mag … / Ich mag kein(en) …", tr: { ar: "أحبّ … / لا أحبّ …", fr: "J'aime … / Je n'aime pas …", en: "I like … / I don't like …" } },
    { de: "Ich esse/trinke gern …", tr: { ar: "أحبّ أكل/شرب …", fr: "J'aime manger/boire …", en: "I like to eat/drink …" } },
    { de: "Magst du …?", tr: { ar: "هل تحبّ …؟", fr: "Aimes-tu … ?", en: "Do you like …?" } },
    { de: "Was möchten Sie? – Ich möchte …", tr: { ar: "ماذا تودّ؟ – أودّ …", fr: "Que voudriez-vous ? – Je voudrais …", en: "What would you like? – I'd like …" } },
    { de: "Guten Appetit! / Das schmeckt lecker.", tr: { ar: "بالهناء! / الطعام لذيذ.", fr: "Bon appétit ! / C'est délicieux.", en: "Enjoy your meal! / That tastes delicious." } },
  ],
  dialog: [
    { speaker: "Kellner", de: "Guten Tag! Was möchten Sie essen?", tr: { ar: "طاب يومك! ماذا تودّ أن تأكل؟", fr: "Bonjour ! Que voulez-vous manger ?", en: "Good day! What would you like to eat?" } },
    { speaker: "Dina", de: "Ich möchte eine Pizza, bitte. Ich mag Pizza sehr.", tr: { ar: "أودّ بيتزا من فضلك. أحبّ البيتزا كثيراً.", fr: "Je voudrais une pizza, s'il vous plaît. J'aime beaucoup la pizza.", en: "I'd like a pizza, please. I like pizza a lot." } },
    { speaker: "Kellner", de: "Und zu trinken? Einen Saft oder Wasser?", tr: { ar: "وللشرب؟ عصير أم ماء؟", fr: "Et à boire ? Un jus ou de l'eau ?", en: "And to drink? A juice or water?" } },
    { speaker: "Dina", de: "Wasser, bitte. Ich trinke keinen Saft.", tr: { ar: "ماء من فضلك. لا أشرب العصير.", fr: "De l'eau, s'il vous plaît. Je ne bois pas de jus.", en: "Water, please. I don't drink juice." } },
    { speaker: "Kellner", de: "Sehr gern. Guten Appetit!", tr: { ar: "بكلّ سرور. بالهناء!", fr: "Avec plaisir. Bon appétit !", en: "Of course. Enjoy your meal!" } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Mama", de: "Was möchtest du zum Frühstück, Leo?", tr: { ar: "ماذا تودّ في الفطور يا ليو؟", fr: "Que veux-tu pour le petit-déjeuner, Leo ?", en: "What would you like for breakfast, Leo?" } },
      { speaker: "Leo", de: "Ein Brötchen mit Käse, bitte. Und ich mag kein Ei.", tr: { ar: "كعكة بالجبن من فضلك. ولا أحبّ البيض.", fr: "Un petit pain au fromage, s'il te plaît. Et je n'aime pas les œufs.", en: "A roll with cheese, please. And I don't like egg." } },
      { speaker: "Mama", de: "Gut. Trinkst du Milch oder Saft?", tr: { ar: "جيّد. أتشرب حليباً أم عصيراً؟", fr: "Bien. Tu bois du lait ou du jus ?", en: "Good. Do you drink milk or juice?" } },
      { speaker: "Leo", de: "Milch, bitte. Danke, Mama!", tr: { ar: "حليب من فضلك. شكراً يا أمّي!", fr: "Du lait, s'il te plaît. Merci, maman !", en: "Milk, please. Thanks, Mum!" } },
    ],
    questions: [
      { q: { de: "Was isst Leo zum Frühstück?", ar: "ماذا يأكل ليو في الفطور؟", fr: "Que mange Leo au petit-déjeuner ?", en: "What does Leo eat for breakfast?" }, a: { de: "Ein Brötchen mit Käse.", ar: "كعكة بالجبن.", fr: "Un petit pain au fromage.", en: "A roll with cheese." } },
      { q: { de: "Was mag Leo nicht?", ar: "ماذا لا يحبّ ليو؟", fr: "Qu'est-ce que Leo n'aime pas ?", en: "What doesn't Leo like?" }, a: { de: "Er mag kein Ei.", ar: "لا يحبّ البيض.", fr: "Il n'aime pas les œufs.", en: "He doesn't like egg." } },
    ],
    speaking: [
      { de: "Sagen Sie: „Ich mag … und ich mag kein(en) …“.", ar: "قل: «أحبّ … ولا أحبّ …».", fr: "Dites : « J'aime … et je n'aime pas … ».", en: "Say: “I like … and I don't like …”." },
      { de: "Bestellen Sie im Restaurant Essen und ein Getränk.", ar: "اطلب طعاماً ومشروباً في المطعم.", fr: "Commandez un plat et une boisson au restaurant.", en: "Order food and a drink at the restaurant." },
    ],
  },
  lesenSchreiben: {
    text: "Ich heiße Clara und ich esse sehr gern. Zum Frühstück esse ich Brot mit Käse und trinke Kaffee. Mittags mag ich Reis mit Gemüse oder eine Pizza. Ich esse viel Obst, besonders Äpfel. Fleisch mag ich nicht so gern. Am Abend trinke ich lieber Tee als Saft.",
    textTr: {
      ar: "اسمي كلارا وأحبّ الأكل كثيراً. في الفطور آكل خبزاً بالجبن وأشرب قهوة. ظهراً أحبّ الأرزّ مع الخضار أو بيتزا. آكل فاكهة كثيرة، خاصّة التفّاح. لا أحبّ اللحم كثيراً. مساءً أفضّل الشاي على العصير.",
      fr: "Je m'appelle Clara et j'aime beaucoup manger. Au petit-déjeuner, je mange du pain au fromage et je bois du café. À midi, j'aime le riz aux légumes ou une pizza. Je mange beaucoup de fruits, surtout des pommes. Je n'aime pas trop la viande. Le soir, je préfère le thé au jus.",
      en: "My name is Clara and I love eating. For breakfast I eat bread with cheese and drink coffee. At midday I like rice with vegetables or a pizza. I eat a lot of fruit, especially apples. I don't like meat very much. In the evening I prefer tea to juice.",
    },
    questions: [
      { q: { de: "Was trinkt Clara zum Frühstück?", ar: "ماذا تشرب كلارا في الفطور؟", fr: "Que boit Clara au petit-déjeuner ?", en: "What does Clara drink for breakfast?" }, a: { de: "Sie trinkt Kaffee.", ar: "تشرب قهوة.", fr: "Elle boit du café.", en: "She drinks coffee." } },
      { q: { de: "Was mag Clara nicht so gern?", ar: "ماذا لا تحبّ كلارا كثيراً؟", fr: "Qu'est-ce que Clara n'aime pas trop ?", en: "What doesn't Clara like much?" }, a: { de: "Fleisch.", ar: "اللحم.", fr: "La viande.", en: "Meat." } },
    ],
    writingPrompt: { ar: "اكتب 4 جُمل عن طعامك المفضّل مستعملاً mögen وessen وgern/lieber.", fr: "Écrivez 4 phrases sur vos aliments préférés avec mögen, essen et gern/lieber.", en: "Write 4 sentences about your favourite food using mögen, essen and gern/lieber." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت أسماء الأطعمة والمشروبات، والفعل mögen، والفعل الشاذّ essen، والتفضيل بـ gern/lieber.",
      fr: "Vous avez appris les aliments et boissons, le verbe mögen, le verbe irrégulier essen et la préférence gern/lieber.",
      en: "You learned foods and drinks, the verb mögen, the irregular verb essen, and preference with gern/lieber.",
    },
    vocab: ["das Essen", "das Brot", "das Obst / das Gemüse", "der Kaffee / der Tee", "essen / trinken", "mögen"],
    grammar: [
      { ar: "mögen: ich mag, du magst, er mag …", fr: "mögen : ich mag, du magst, er mag …", en: "mögen: ich mag, du magst, er mag …" },
      { ar: "essen شاذّ: du isst, er isst", fr: "essen irrégulier : du isst, er isst", en: "essen irregular: du isst, er isst" },
      { ar: "gern / lieber للتفضيل", fr: "gern / lieber pour la préférence", en: "gern / lieber for preference" },
    ],
    expressions: ["Ich mag …", "Was isst du gern?", "Guten Appetit!"],
  },
  wiederholung: {
    overview: {
      ar: "راجع mögen وessen والتفضيل، وتدرّب على الطلب في المطعم ووصف طعامك المفضّل.",
      fr: "Révisez mögen, essen et la préférence ; entraînez-vous à commander et à décrire vos goûts.",
      en: "Review mögen, essen and preference; practise ordering and describing your food tastes.",
    },
    points: [
      { de: "ich mag – du magst – er mag", ar: "تصريف mögen.", fr: "conjugaison de mögen.", en: "mögen conjugation." },
      { de: "du isst – er isst", ar: "تغيّر الجذر e→i.", fr: "changement e→i.", en: "stem change e→i." },
      { de: "Ich trinke lieber Tee.", ar: "lieber للتفضيل.", fr: "lieber pour préférer.", en: "lieber for preference." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "صرّف mögen مع «du».", fr: "Conjuguez mögen (du).", en: "Conjugate mögen (du)." }, question: "___ du Pizza?", options: ["Magst", "Mag", "Mögt"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "صرّف essen مع «er».", fr: "Conjuguez essen (er).", en: "Conjugate essen (er)." }, question: "Er ___ einen Apfel.", answer: "isst" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الطعام مع نوعه.", fr: "Associez l'aliment à sa catégorie.", en: "Match the food to its category." },
      pairs: [
        { de: "der Apfel", tr: { ar: "فاكهة (Obst)", fr: "fruit (Obst)", en: "fruit (Obst)" } },
        { de: "die Tomate", tr: { ar: "خُضار (Gemüse)", fr: "légume (Gemüse)", en: "vegetable (Gemüse)" } },
        { de: "der Kaffee", tr: { ar: "مشروب (Getränk)", fr: "boisson (Getränk)", en: "drink (Getränk)" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "انفِ الإعجاب بالطعام.", fr: "Niez le goût.", en: "Negate the liking." }, question: "Ich mag ___ Fisch.", options: ["keinen", "kein", "nicht"], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "صرّف mögen مع «ich».", fr: "Conjuguez mögen (ich).", en: "Conjugate mögen (ich)." }, question: "Ich ___ Hamburger.", answer: "mag" },
    { id: "t2", type: "mcq", prompt: { ar: "صرّف essen مع «du».", fr: "Conjuguez essen (du).", en: "Conjugate essen (du)." }, question: "Du ___ gern Obst.", options: ["isst", "esst", "isse"], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "أكمل بالتفضيل.", fr: "Complétez avec la préférence.", en: "Fill in the preference." }, question: "Ich trinke Tee, aber ___ Kaffee.", answer: "lieber" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «lecker»؟", fr: "Que signifie « lecker » ?", en: "What does “lecker” mean?" }, question: "lecker", options: ["لذيذ / délicieux / delicious", "بارد / froid / cold", "صحّي / sain / healthy"], correct: 0 },
    { id: "t5", type: "fill", prompt: { ar: "اكتب جمع der Apfel.", fr: "Pluriel de der Apfel.", en: "Plural of der Apfel." }, question: "der Apfel → die ___", answer: "Äpfel" },
  ],
};

/* ===================================================================== */
/* Lektion 10 — „Wann kommst du denn an?“ (trennbare Verben, Reise)      */
/* ===================================================================== */

const L10: LessonContent = {
  lernziele: [
    { ar: "تسمية وسائل النقل والتحدّث عن السفر.", fr: "Nommer les moyens de transport et parler du voyage.", en: "Name means of transport and talk about travel." },
    { ar: "استعمال الأفعال المنفصلة (ankommen, abfahren).", fr: "Utiliser les verbes à particule séparable (ankommen, abfahren).", en: "Use separable verbs (ankommen, abfahren)." },
    { ar: "قول الوقت الرسمي (24 ساعة) والسؤال بـ wann.", fr: "Dire l'heure officielle (24 h) et demander avec wann.", en: "Tell official (24-hour) time and ask with wann." },
    { ar: "التعبير عن الوسيلة بـ mit dem / mit der.", fr: "Exprimer le moyen avec mit dem / mit der.", en: "Express the means with mit dem / mit der." },
  ],
  wortschatz: [
    { de: "Zug", article: "der", plural: "Züge", tr: { ar: "القطار", fr: "le train", en: "the train" }, example: { de: "Der Zug fährt um 9 Uhr ab.", ar: "القطار يغادر الساعة 9.", fr: "Le train part à 9 h.", en: "The train departs at 9." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Bus", article: "der", plural: "Busse", tr: { ar: "الحافلة", fr: "le bus", en: "the bus" }, example: { de: "Ich fahre mit dem Bus.", ar: "أذهب بالحافلة.", fr: "Je prends le bus.", en: "I go by bus." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Auto", article: "das", plural: "Autos", tr: { ar: "السيّارة", fr: "la voiture", en: "the car" }, example: { de: "Das Auto ist schnell.", ar: "السيّارة سريعة.", fr: "La voiture est rapide.", en: "The car is fast." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Flugzeug", article: "das", plural: "Flugzeuge", tr: { ar: "الطائرة", fr: "l'avion", en: "the plane" }, example: { de: "Das Flugzeug fliegt nach Rom.", ar: "الطائرة تطير إلى روما.", fr: "L'avion vole vers Rome.", en: "The plane flies to Rome." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Fahrrad", article: "das", plural: "Fahrräder", tr: { ar: "الدرّاجة", fr: "le vélo", en: "the bicycle" }, example: { de: "Ich fahre mit dem Fahrrad.", ar: "أذهب بالدرّاجة.", fr: "Je vais à vélo.", en: "I go by bike." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Bahn", article: "die", plural: "Bahnen", tr: { ar: "القطار / المترو", fr: "le train / métro", en: "the train / rail" }, example: { de: "Wir fahren mit der Bahn.", ar: "نذهب بالقطار.", fr: "Nous prenons le train.", en: "We go by train." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Bahnhof", article: "der", plural: "Bahnhöfe", tr: { ar: "محطّة القطار", fr: "la gare", en: "the train station" }, example: { de: "Der Bahnhof ist im Zentrum.", ar: "المحطّة في المركز.", fr: "La gare est au centre.", en: "The station is in the centre." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Flughafen", article: "der", plural: "Flughäfen", tr: { ar: "المطار", fr: "l'aéroport", en: "the airport" }, example: { de: "Der Flughafen ist groß.", ar: "المطار كبير.", fr: "L'aéroport est grand.", en: "The airport is big." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Haltestelle", article: "die", plural: "Haltestellen", tr: { ar: "الموقف", fr: "l'arrêt", en: "the stop" }, example: { de: "Die Haltestelle ist dort.", ar: "الموقف هناك.", fr: "L'arrêt est là-bas.", en: "The stop is over there." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Fahrkarte", article: "die", plural: "Fahrkarten", tr: { ar: "التذكرة", fr: "le billet", en: "the ticket" }, example: { de: "Ich kaufe eine Fahrkarte.", ar: "أشتري تذكرة.", fr: "J'achète un billet.", en: "I buy a ticket." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Reise", article: "die", plural: "Reisen", tr: { ar: "الرحلة", fr: "le voyage", en: "the trip" }, example: { de: "Gute Reise!", ar: "رحلة سعيدة!", fr: "Bon voyage !", en: "Have a good trip!" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Urlaub", article: "der", plural: "Urlaube", tr: { ar: "الإجازة", fr: "les vacances", en: "the holiday" }, example: { de: "Im Urlaub fahre ich ans Meer.", ar: "في الإجازة أذهب إلى البحر.", fr: "En vacances, je vais à la mer.", en: "On holiday I go to the sea." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "ankommen", tr: { ar: "يصل", fr: "arriver", en: "to arrive" }, example: { de: "Wann kommst du denn an?", ar: "متى تصل إذن؟", fr: "Quand arrives-tu donc ?", en: "So when do you arrive?" }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "abfahren", tr: { ar: "يغادر (بوسيلة)", fr: "partir (en véhicule)", en: "to depart" }, example: { de: "Der Bus fährt um 8 Uhr ab.", ar: "الحافلة تغادر الساعة 8.", fr: "Le bus part à 8 h.", en: "The bus departs at 8." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "einsteigen", tr: { ar: "يركب / يصعد", fr: "monter (dans)", en: "to get on" }, example: { de: "Bitte einsteigen!", ar: "الرجاء الصعود!", fr: "Montez, s'il vous plaît !", en: "Please get on!" }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "aussteigen", tr: { ar: "ينزل / يترجّل", fr: "descendre (de)", en: "to get off" }, example: { de: "Ich steige am Bahnhof aus.", ar: "أنزل عند المحطّة.", fr: "Je descends à la gare.", en: "I get off at the station." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "umsteigen", tr: { ar: "يبدّل الوسيلة", fr: "changer (de transport)", en: "to change (transport)" }, example: { de: "Du musst in Köln umsteigen.", ar: "عليك التبديل في كولونيا.", fr: "Tu dois changer à Cologne.", en: "You have to change in Cologne." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "aufstehen", tr: { ar: "ينهض / يستيقظ", fr: "se lever", en: "to get up" }, example: { de: "Ich stehe um 6 Uhr auf.", ar: "أستيقظ الساعة 6.", fr: "Je me lève à 6 h.", en: "I get up at 6." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "mitkommen", tr: { ar: "يأتي مع", fr: "venir avec", en: "to come along" }, example: { de: "Kommst du mit?", ar: "هل تأتي معي؟", fr: "Tu viens avec ?", en: "Are you coming along?" }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "fahren", tr: { ar: "يذهب (بوسيلة) / يقود", fr: "aller (en véhicule) / conduire", en: "to go (by vehicle) / drive" }, example: { de: "Wir fahren nach Berlin.", ar: "نذهب إلى برلين.", fr: "Nous allons à Berlin.", en: "We go to Berlin." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "wann", tr: { ar: "متى", fr: "quand", en: "when" }, example: { de: "Wann fährt der Zug?", ar: "متى يغادر القطار؟", fr: "Quand part le train ?", en: "When does the train leave?" }, category: { ar: "أداة سؤال", fr: "mot interrogatif", en: "question word" } },
    { de: "zuerst", tr: { ar: "أوّلاً", fr: "d'abord", en: "first" }, example: { de: "Zuerst fahre ich mit dem Bus.", ar: "أوّلاً أذهب بالحافلة.", fr: "D'abord, je prends le bus.", en: "First I take the bus." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "dann", tr: { ar: "ثمّ", fr: "ensuite", en: "then" }, example: { de: "Dann steige ich in den Zug ein.", ar: "ثمّ أركب القطار.", fr: "Ensuite, je monte dans le train.", en: "Then I get on the train." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "pünktlich", tr: { ar: "في الموعد", fr: "à l'heure", en: "on time" }, example: { de: "Der Zug ist pünktlich.", ar: "القطار في موعده.", fr: "Le train est à l'heure.", en: "The train is on time." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
  ],
  grammatik: [
    {
      title: { ar: "الأفعال المنفصلة (trennbare Verben)", fr: "Les verbes à particule séparable", en: "Separable verbs" },
      explanation: {
        ar: "بعض الأفعال لها سابقة تنفصل عند التصريف وتذهب إلى نهاية الجملة: ankommen → «Ich komme um 9 Uhr an». السابقة (an, ab, auf, ein, aus, mit) تحمل التشديد.",
        fr: "Certains verbes ont un préfixe qui se sépare et va à la fin de la phrase : ankommen → « Ich komme um 9 Uhr an ». Le préfixe (an, ab, auf, ein, aus, mit) est accentué.",
        en: "Some verbs have a prefix that splits off and goes to the end of the sentence: ankommen → “Ich komme um 9 Uhr an”. The prefix (an, ab, auf, ein, aus, mit) is stressed.",
      },
      table: {
        headers: ["Infinitiv", "Satz"],
        rows: [
          ["ankommen", "Der Zug kommt um 10 Uhr an."],
          ["abfahren", "Der Bus fährt um 8 Uhr ab."],
          ["aufstehen", "Ich stehe um 6 Uhr auf."],
          ["einsteigen", "Wir steigen in den Zug ein."],
        ],
      },
      examples: [
        { de: "Wann kommst du an?", ar: "متى تصل؟", fr: "Quand arrives-tu ?", en: "When do you arrive?" },
        { de: "Der Zug fährt pünktlich ab.", ar: "القطار يغادر في موعده.", fr: "Le train part à l'heure.", en: "The train departs on time." },
      ],
      mistakes: [
        { wrong: "Ich ankomme um 9 Uhr.", right: "Ich komme um 9 Uhr an.", note: { ar: "السابقة an تذهب للنهاية.", fr: "Le préfixe an va à la fin.", en: "The prefix an goes to the end." } },
      ],
    },
    {
      title: { ar: "وسائل النقل: mit dem / mit der", fr: "Moyens de transport : mit dem / mit der", en: "Means of transport: mit dem / mit der" },
      explanation: {
        ar: "نعبّر عن وسيلة النقل بـ mit + أداة في حالة الجرّ (Dativ): mit dem (مذكّر/محايد) وmit der (مؤنّث). مثال: mit dem Bus، mit dem Auto، mit der Bahn. استثناء: «zu Fuß» (مشياً).",
        fr: "On exprime le moyen de transport avec mit + article au datif : mit dem (masc./neutre), mit der (fém.). Ex. : mit dem Bus, mit dem Auto, mit der Bahn. Exception : « zu Fuß » (à pied).",
        en: "Express the means of transport with mit + article in the dative: mit dem (masc./neuter), mit der (fem.). E.g.: mit dem Bus, mit dem Auto, mit der Bahn. Exception: “zu Fuß” (on foot).",
      },
      table: {
        headers: ["Verkehrsmittel", "mit …"],
        rows: [
          ["der Bus / der Zug", "mit dem Bus / Zug"],
          ["das Auto / das Fahrrad", "mit dem Auto / Fahrrad"],
          ["die Bahn", "mit der Bahn"],
        ],
      },
      examples: [
        { de: "Ich fahre mit dem Fahrrad zur Uni.", ar: "أذهب إلى الجامعة بالدرّاجة.", fr: "Je vais à l'université à vélo.", en: "I go to university by bike." },
        { de: "Sie fährt mit der Bahn nach Hamburg.", ar: "هي تذهب إلى هامبورغ بالقطار.", fr: "Elle va à Hambourg en train.", en: "She goes to Hamburg by train." },
      ],
      mistakes: [
        { wrong: "Ich fahre mit das Auto.", right: "Ich fahre mit dem Auto.", note: { ar: "mit تتطلّب Dativ: dem.", fr: "mit demande le datif : dem.", en: "mit requires the dative: dem." } },
      ],
    },
    {
      title: { ar: "الوقت الرسمي (24 ساعة) + wann", fr: "L'heure officielle (24 h) + wann", en: "Official (24-hour) time + wann" },
      explanation: {
        ar: "في المواعيد الرسمية (قطار، طائرة) نستعمل نظام 24 ساعة: «14:30 → vierzehn Uhr dreißig». نسأل عن الوقت بـ «Wann …?» أو «Um wie viel Uhr …?».",
        fr: "Pour les horaires officiels (train, avion), on utilise le format 24 h : « 14:30 → vierzehn Uhr dreißig ». On demande avec « Wann … ? » ou « Um wie viel Uhr … ? ».",
        en: "For official schedules (train, plane) use the 24-hour format: “14:30 → vierzehn Uhr dreißig”. Ask with “Wann …?” or “Um wie viel Uhr …?”.",
      },
      examples: [
        { de: "Der Zug fährt um 14:30 Uhr ab.", ar: "القطار يغادر الساعة 14:30.", fr: "Le train part à 14 h 30.", en: "The train departs at 2:30 p.m." },
        { de: "Wann kommt das Flugzeug an? – Um 18:15 Uhr.", ar: "متى تصل الطائرة؟ – الساعة 18:15.", fr: "Quand l'avion arrive-t-il ? – À 18 h 15.", en: "When does the plane arrive? – At 6:15 p.m." },
      ],
    },
  ],
  redemittel: [
    { de: "Wann fährt der Zug/Bus ab?", tr: { ar: "متى يغادر القطار/الحافلة؟", fr: "Quand part le train/bus ?", en: "When does the train/bus leave?" } },
    { de: "Wann kommst du an?", tr: { ar: "متى تصل؟", fr: "Quand arrives-tu ?", en: "When do you arrive?" } },
    { de: "Ich fahre mit dem … / mit der …", tr: { ar: "أذهب بـ …", fr: "Je vais en/à …", en: "I go by …" } },
    { de: "Ich muss in … umsteigen.", tr: { ar: "عليّ التبديل في …", fr: "Je dois changer à …", en: "I have to change in …" } },
    { de: "Eine Fahrkarte nach …, bitte.", tr: { ar: "تذكرة إلى …، من فضلك.", fr: "Un billet pour …, s'il vous plaît.", en: "A ticket to …, please." } },
    { de: "Gute Reise!", tr: { ar: "رحلة سعيدة!", fr: "Bon voyage !", en: "Have a good trip!" } },
  ],
  dialog: [
    { speaker: "Reisende", de: "Entschuldigung, wann fährt der Zug nach Hamburg ab?", tr: { ar: "عذراً، متى يغادر القطار إلى هامبورغ؟", fr: "Excusez-moi, quand part le train pour Hambourg ?", en: "Excuse me, when does the train to Hamburg depart?" } },
    { speaker: "Beamter", de: "Um 14:30 Uhr, Gleis 3. Sie kommen um 18 Uhr an.", tr: { ar: "الساعة 14:30، الرصيف 3. تصل الساعة 18.", fr: "À 14 h 30, voie 3. Vous arrivez à 18 h.", en: "At 2:30 p.m., platform 3. You arrive at 6 p.m." } },
    { speaker: "Reisende", de: "Muss ich umsteigen?", tr: { ar: "هل عليّ التبديل؟", fr: "Dois-je changer ?", en: "Do I have to change?" } },
    { speaker: "Beamter", de: "Ja, in Hannover. Dort steigen Sie um.", tr: { ar: "نعم، في هانوفر. هناك تبدّل.", fr: "Oui, à Hanovre. Là, vous changez.", en: "Yes, in Hanover. You change there." } },
    { speaker: "Reisende", de: "Danke! Eine Fahrkarte nach Hamburg, bitte.", tr: { ar: "شكراً! تذكرة إلى هامبورغ من فضلك.", fr: "Merci ! Un billet pour Hambourg, s'il vous plaît.", en: "Thanks! A ticket to Hamburg, please." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Paul", de: "Wie kommst du morgen zur Arbeit?", tr: { ar: "كيف تذهب غداً إلى العمل؟", fr: "Comment vas-tu au travail demain ?", en: "How do you get to work tomorrow?" } },
      { speaker: "Eva", de: "Zuerst fahre ich mit dem Bus, dann steige ich in die Bahn um.", tr: { ar: "أوّلاً أذهب بالحافلة، ثمّ أبدّل إلى القطار.", fr: "D'abord je prends le bus, puis je change pour le train.", en: "First I take the bus, then I change to the train." } },
      { speaker: "Paul", de: "Und wann stehst du auf?", tr: { ar: "ومتى تستيقظين؟", fr: "Et à quelle heure te lèves-tu ?", en: "And when do you get up?" } },
      { speaker: "Eva", de: "Ich stehe um 6 Uhr auf und komme um 8 Uhr an.", tr: { ar: "أستيقظ الساعة 6 وأصل الساعة 8.", fr: "Je me lève à 6 h et j'arrive à 8 h.", en: "I get up at 6 and arrive at 8." } },
    ],
    questions: [
      { q: { de: "Wie fährt Eva zur Arbeit?", ar: "كيف تذهب إيفا للعمل؟", fr: "Comment Eva va-t-elle au travail ?", en: "How does Eva get to work?" }, a: { de: "Mit dem Bus und mit der Bahn.", ar: "بالحافلة وبالقطار.", fr: "En bus et en train.", en: "By bus and by train." } },
      { q: { de: "Wann steht Eva auf?", ar: "متى تستيقظ إيفا؟", fr: "Quand Eva se lève-t-elle ?", en: "When does Eva get up?" }, a: { de: "Um 6 Uhr.", ar: "الساعة 6.", fr: "À 6 h.", en: "At 6." } },
    ],
    speaking: [
      { de: "Erklären Sie Ihren Weg: „Zuerst …, dann …“.", ar: "اشرح طريقك: «أوّلاً …، ثمّ …».", fr: "Expliquez votre trajet : « D'abord …, ensuite … ».", en: "Explain your route: “First …, then …”." },
      { de: "Fragen Sie: „Wann fährt der nächste Zug ab?“", ar: "اسأل: «متى يغادر القطار التالي؟»", fr: "Demandez : « Quand part le prochain train ? »", en: "Ask: “When does the next train leave?”" },
    ],
  },
  lesenSchreiben: {
    text: "Morgen fahre ich nach München. Zuerst stehe ich um 5 Uhr auf. Dann fahre ich mit dem Bus zum Bahnhof. Der Zug fährt um 6:45 Uhr ab. In Nürnberg steige ich um. Um 10 Uhr komme ich in München an. Meine Freundin holt mich am Bahnhof ab. Ich freue mich auf die Reise!",
    textTr: {
      ar: "غداً أذهب إلى ميونخ. أوّلاً أستيقظ الساعة 5. ثمّ أذهب بالحافلة إلى المحطّة. القطار يغادر الساعة 6:45. في نورنبرغ أبدّل. الساعة 10 أصل إلى ميونخ. صديقتي تأتي لاصطحابي من المحطّة. أنا متحمّس للرحلة!",
      fr: "Demain, je vais à Munich. D'abord, je me lève à 5 h. Ensuite, je prends le bus jusqu'à la gare. Le train part à 6 h 45. À Nuremberg, je change. À 10 h, j'arrive à Munich. Mon amie vient me chercher à la gare. J'ai hâte de faire ce voyage !",
      en: "Tomorrow I'm going to Munich. First I get up at 5. Then I take the bus to the station. The train departs at 6:45. In Nuremberg I change. At 10 I arrive in Munich. My friend picks me up at the station. I'm looking forward to the trip!",
    },
    questions: [
      { q: { de: "Wann fährt der Zug ab?", ar: "متى يغادر القطار؟", fr: "Quand part le train ?", en: "When does the train leave?" }, a: { de: "Um 6:45 Uhr.", ar: "الساعة 6:45.", fr: "À 6 h 45.", en: "At 6:45." } },
      { q: { de: "Wo steigt die Person um?", ar: "أين تبدّل؟", fr: "Où change la personne ?", en: "Where does the person change?" }, a: { de: "In Nürnberg.", ar: "في نورنبرغ.", fr: "À Nuremberg.", en: "In Nuremberg." } },
    ],
    writingPrompt: { ar: "اكتب خطّة رحلة بـ 4 جُمل مستعملاً zuerst/dann وأفعالاً منفصلة.", fr: "Écrivez un plan de voyage en 4 phrases avec zuerst/dann et des verbes séparables.", en: "Write a 4-sentence travel plan using zuerst/dann and separable verbs." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت وسائل النقل والسفر، والأفعال المنفصلة، و mit dem/der، والوقت الرسمي.",
      fr: "Vous avez appris les transports et le voyage, les verbes séparables, mit dem/der et l'heure officielle.",
      en: "You learned transport and travel, separable verbs, mit dem/der, and official time.",
    },
    vocab: ["der Zug / der Bus", "das Flugzeug", "der Bahnhof", "die Fahrkarte", "ankommen / abfahren", "umsteigen"],
    grammar: [
      { ar: "الفعل المنفصل: السابقة في النهاية", fr: "verbe séparable : préfixe à la fin", en: "separable verb: prefix at the end" },
      { ar: "mit dem Bus / mit der Bahn", fr: "mit dem Bus / mit der Bahn", en: "mit dem Bus / mit der Bahn" },
      { ar: "الوقت الرسمي: 14:30 = vierzehn Uhr dreißig", fr: "heure officielle : 14 h 30", en: "official time: 14:30" },
    ],
    expressions: ["Wann kommst du an?", "Der Zug fährt um … ab.", "Ich fahre mit dem Bus."],
  },
  wiederholung: {
    overview: {
      ar: "راجع الأفعال المنفصلة ووسائل النقل والوقت الرسمي، وتدرّب على شرح رحلتك اليومية.",
      fr: "Révisez les verbes séparables, les transports et l'heure officielle ; décrivez votre trajet quotidien.",
      en: "Review separable verbs, transport and official time; describe your daily journey.",
    },
    points: [
      { de: "Ich komme um 9 Uhr an.", ar: "السابقة an في النهاية.", fr: "le préfixe an à la fin.", en: "the prefix an at the end." },
      { de: "mit dem Zug / mit der Bahn", ar: "وسيلة النقل مع mit + Dativ.", fr: "moyen de transport avec mit + datif.", en: "transport with mit + dative." },
      { de: "Der Zug fährt um 14:30 ab.", ar: "الوقت الرسمي 24 ساعة.", fr: "l'heure officielle sur 24 h.", en: "24-hour official time." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "ضع الفعل المنفصل بشكل صحيح.", fr: "Placez correctement le verbe séparable.", en: "Place the separable verb correctly." }, question: "Der Zug ___ um 9 Uhr ___.", options: ["fährt … ab", "abfährt … —", "ab … fährt"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "أكمل: mit dem / mit der.", fr: "Complétez : mit dem / mit der.", en: "Fill in: mit dem / mit der." }, question: "Ich fahre ___ Bahn.", answer: "mit der" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الفعل مع معناه.", fr: "Associez le verbe à son sens.", en: "Match the verb to its meaning." },
      pairs: [
        { de: "ankommen", tr: { ar: "يصل", fr: "arriver", en: "to arrive" } },
        { de: "abfahren", tr: { ar: "يغادر", fr: "partir", en: "to depart" } },
        { de: "umsteigen", tr: { ar: "يبدّل", fr: "changer", en: "to change" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "أيّ وسيلة مؤنّثة (mit der)؟", fr: "Quel moyen est féminin (mit der) ?", en: "Which means is feminine (mit der)?" }, question: "mit der ___", options: ["Bahn", "Bus", "Auto"], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "صرّف aufstehen مع «ich».", fr: "Conjuguez aufstehen (ich).", en: "Conjugate aufstehen (ich)." }, question: "Ich ___ um 6 Uhr ___ (aufstehen).", answer: "stehe … auf" },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الصحيح.", fr: "Choisissez correctement.", en: "Choose correctly." }, question: "Wir fahren ___ Auto.", options: ["mit dem", "mit der", "mit das"], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "أكمل بالفعل المنفصل.", fr: "Complétez le verbe séparable.", en: "Complete the separable verb." }, question: "Wann ___ du ___ (ankommen)?", answer: "kommst … an" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «der Bahnhof»؟", fr: "Que signifie « der Bahnhof » ?", en: "What does “der Bahnhof” mean?" }, question: "der Bahnhof", options: ["محطّة القطار / la gare / the train station", "المطار / l'aéroport / the airport", "الموقف / l'arrêt / the stop"], correct: 0 },
    { id: "t5", type: "fill", prompt: { ar: "اكتب جمع der Zug.", fr: "Pluriel de der Zug.", en: "Plural of der Zug." }, question: "der Zug → die ___", answer: "Züge" },
  ],
};

/* ===================================================================== */
/* Lektion 11 — „Was haben Sie gestern gemacht?“ (Perfekt mit haben)     */
/* ===================================================================== */

const L11: LessonContent = {
  lernziele: [
    { ar: "التحدّث عن الماضي القريب بزمن Perfekt مع haben.", fr: "Parler du passé récent avec le Perfekt (haben).", en: "Talk about the recent past with the Perfekt (haben)." },
    { ar: "تكوين اسم المفعول Partizip II (منتظم وشاذّ).", fr: "Former le participe II (régulier et irrégulier).", en: "Form the past participle (regular and irregular)." },
    { ar: "استعمال ظروف الزمن الماضي (gestern، letzte Woche).", fr: "Utiliser les adverbes du passé (gestern, letzte Woche).", en: "Use past-time adverbs (gestern, letzte Woche)." },
    { ar: "رواية أنشطة يوم أو عطلة.", fr: "Raconter les activités d'une journée ou d'un week-end.", en: "Report the activities of a day or weekend." },
  ],
  wortschatz: [
    { de: "gestern", tr: { ar: "أمس", fr: "hier", en: "yesterday" }, example: { de: "Gestern habe ich gearbeitet.", ar: "أمس عملت.", fr: "Hier, j'ai travaillé.", en: "Yesterday I worked." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "vorgestern", tr: { ar: "أول أمس", fr: "avant-hier", en: "the day before yesterday" }, example: { de: "Vorgestern war Montag.", ar: "أول أمس كان الاثنين.", fr: "Avant-hier, c'était lundi.", en: "The day before yesterday was Monday." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "Wochenende", article: "das", plural: "Wochenenden", tr: { ar: "عطلة نهاية الأسبوع", fr: "le week-end", en: "the weekend" }, example: { de: "Am Wochenende habe ich Fußball gespielt.", ar: "في العطلة لعبت كرة القدم.", fr: "Le week-end, j'ai joué au football.", en: "At the weekend I played football." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Film", article: "der", plural: "Filme", tr: { ar: "الفيلم", fr: "le film", en: "the film" }, example: { de: "Ich habe einen Film gesehen.", ar: "شاهدت فيلماً.", fr: "J'ai vu un film.", en: "I watched a film." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Konzert", article: "das", plural: "Konzerte", tr: { ar: "الحفل الموسيقي", fr: "le concert", en: "the concert" }, example: { de: "Das Konzert hat lange gedauert.", ar: "الحفل دام طويلاً.", fr: "Le concert a duré longtemps.", en: "The concert lasted a long time." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Hausaufgabe", article: "die", plural: "Hausaufgaben", tr: { ar: "الواجب المنزلي", fr: "le devoir", en: "the homework" }, example: { de: "Ich habe die Hausaufgaben gemacht.", ar: "أنجزت الواجبات.", fr: "J'ai fait les devoirs.", en: "I did the homework." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "machen", tr: { ar: "يفعل → فعل (gemacht)", fr: "faire → fait", en: "to do → done" }, example: { de: "Was hast du gemacht?", ar: "ماذا فعلت؟", fr: "Qu'as-tu fait ?", en: "What did you do?" }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "spielen", tr: { ar: "يلعب → لعب (gespielt)", fr: "jouer → joué", en: "to play → played" }, example: { de: "Er hat Gitarre gespielt.", ar: "عزف الغيتار.", fr: "Il a joué de la guitare.", en: "He played the guitar." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "kaufen", tr: { ar: "يشتري → اشترى (gekauft)", fr: "acheter → acheté", en: "to buy → bought" }, example: { de: "Ich habe Brot gekauft.", ar: "اشتريت خبزاً.", fr: "J'ai acheté du pain.", en: "I bought bread." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "lernen", tr: { ar: "يذاكر → ذاكر (gelernt)", fr: "apprendre → appris", en: "to learn → learned" }, example: { de: "Wir haben Deutsch gelernt.", ar: "تعلّمنا الألمانية.", fr: "Nous avons appris l'allemand.", en: "We learned German." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "arbeiten", tr: { ar: "يعمل → عمل (gearbeitet)", fr: "travailler → travaillé", en: "to work → worked" }, example: { de: "Sie hat viel gearbeitet.", ar: "عملت كثيراً.", fr: "Elle a beaucoup travaillé.", en: "She worked a lot." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "kochen", tr: { ar: "يطبخ → طبخ (gekocht)", fr: "cuisiner → cuisiné", en: "to cook → cooked" }, example: { de: "Ich habe Suppe gekocht.", ar: "طبخت حساءً.", fr: "J'ai cuisiné une soupe.", en: "I cooked soup." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "hören", tr: { ar: "يسمع → سمع (gehört)", fr: "écouter → écouté", en: "to listen → listened" }, example: { de: "Wir haben Musik gehört.", ar: "سمعنا الموسيقى.", fr: "Nous avons écouté de la musique.", en: "We listened to music." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "essen", tr: { ar: "يأكل → أكل (gegessen)", fr: "manger → mangé", en: "to eat → eaten" }, example: { de: "Ich habe eine Pizza gegessen.", ar: "أكلت بيتزا.", fr: "J'ai mangé une pizza.", en: "I ate a pizza." }, category: { ar: "فعل شاذّ", fr: "verbe irrégulier", en: "irregular verb" } },
    { de: "trinken", tr: { ar: "يشرب → شرب (getrunken)", fr: "boire → bu", en: "to drink → drunk" }, example: { de: "Er hat Kaffee getrunken.", ar: "شرب قهوة.", fr: "Il a bu du café.", en: "He drank coffee." }, category: { ar: "فعل شاذّ", fr: "verbe irrégulier", en: "irregular verb" } },
    { de: "sehen", tr: { ar: "يرى → رأى (gesehen)", fr: "voir → vu", en: "to see → seen" }, example: { de: "Ich habe einen Film gesehen.", ar: "شاهدت فيلماً.", fr: "J'ai vu un film.", en: "I saw a film." }, category: { ar: "فعل شاذّ", fr: "verbe irrégulier", en: "irregular verb" } },
    { de: "lesen", tr: { ar: "يقرأ → قرأ (gelesen)", fr: "lire → lu", en: "to read → read" }, example: { de: "Sie hat ein Buch gelesen.", ar: "قرأت كتاباً.", fr: "Elle a lu un livre.", en: "She read a book." }, category: { ar: "فعل شاذّ", fr: "verbe irrégulier", en: "irregular verb" } },
    { de: "treffen", tr: { ar: "يقابل → قابل (getroffen)", fr: "rencontrer → rencontré", en: "to meet → met" }, example: { de: "Ich habe meine Freunde getroffen.", ar: "قابلت أصدقائي.", fr: "J'ai rencontré mes amis.", en: "I met my friends." }, category: { ar: "فعل شاذّ", fr: "verbe irrégulier", en: "irregular verb" } },
    { de: "schreiben", tr: { ar: "يكتب → كتب (geschrieben)", fr: "écrire → écrit", en: "to write → written" }, example: { de: "Er hat eine E-Mail geschrieben.", ar: "كتب بريداً إلكترونياً.", fr: "Il a écrit un e-mail.", en: "He wrote an email." }, category: { ar: "فعل شاذّ", fr: "verbe irrégulier", en: "irregular verb" } },
    { de: "fotografieren", tr: { ar: "يصوّر → صوّر (fotografiert)", fr: "photographier → photographié", en: "to photograph → photographed" }, example: { de: "Ich habe viel fotografiert.", ar: "صوّرت كثيراً.", fr: "J'ai beaucoup photographié.", en: "I took a lot of photos." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "besuchen", tr: { ar: "يزور → زار (besucht)", fr: "visiter → visité", en: "to visit → visited" }, example: { de: "Wir haben Oma besucht.", ar: "زرنا الجدّة.", fr: "Nous avons rendu visite à mamie.", en: "We visited grandma." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "letzte Woche", tr: { ar: "الأسبوع الماضي", fr: "la semaine dernière", en: "last week" }, example: { de: "Letzte Woche habe ich gearbeitet.", ar: "الأسبوع الماضي عملت.", fr: "La semaine dernière, j'ai travaillé.", en: "Last week I worked." }, category: { ar: "تعبير زمني", fr: "expression de temps", en: "time expression" } },
    { de: "schon", tr: { ar: "بالفعل", fr: "déjà", en: "already" }, example: { de: "Ich habe schon gegessen.", ar: "أكلت بالفعل.", fr: "J'ai déjà mangé.", en: "I've already eaten." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
  ],
  grammatik: [
    {
      title: { ar: "زمن Perfekt مع haben", fr: "Le Perfekt avec haben", en: "The Perfekt with haben" },
      explanation: {
        ar: "نعبّر عن الماضي في الكلام بزمن Perfekt: haben مصرَّف في المرتبة الثانية + اسم المفعول (Partizip II) في نهاية الجملة. «Ich habe Fußball gespielt».",
        fr: "On exprime le passé à l'oral avec le Perfekt : haben conjugué en 2e position + participe II à la fin. « Ich habe Fußball gespielt ».",
        en: "The spoken past is the Perfekt: conjugated haben in 2nd position + past participle at the end. “Ich habe Fußball gespielt”.",
      },
      table: {
        headers: ["Subjekt", "haben", "… + Partizip II"],
        rows: [
          ["Ich", "habe", "gestern gearbeitet."],
          ["Du", "hast", "Musik gehört."],
          ["Er/Sie", "hat", "einen Film gesehen."],
          ["Wir", "haben", "Deutsch gelernt."],
        ],
      },
      examples: [
        { de: "Was hast du gestern gemacht?", ar: "ماذا فعلت أمس؟", fr: "Qu'as-tu fait hier ?", en: "What did you do yesterday?" },
        { de: "Wir haben eine Pizza gegessen.", ar: "أكلنا بيتزا.", fr: "Nous avons mangé une pizza.", en: "We ate a pizza." },
      ],
      mistakes: [
        { wrong: "Ich habe gespielt Fußball.", right: "Ich habe Fußball gespielt.", note: { ar: "اسم المفعول في نهاية الجملة.", fr: "Le participe II à la fin.", en: "The participle at the end." } },
      ],
    },
    {
      title: { ar: "اسم المفعول المنتظم: ge- … -t", fr: "Participe II régulier : ge- … -t", en: "Regular participle: ge- … -t" },
      explanation: {
        ar: "الأفعال المنتظمة: ge + جذر + t (machen→gemacht, spielen→gespielt). إذا انتهى الجذر بـ -t/-d نضيف -et (arbeiten→gearbeitet). أفعال -ieren بلا ge- (fotografieren→fotografiert). والأفعال التي تبدأ بـ be-/ver- بلا ge- (besuchen→besucht).",
        fr: "Verbes réguliers : ge + radical + t (machen→gemacht). Si le radical finit par -t/-d : -et (arbeiten→gearbeitet). Verbes en -ieren sans ge- (fotografieren→fotografiert). Verbes en be-/ver- sans ge- (besuchen→besucht).",
        en: "Regular verbs: ge + stem + t (machen→gemacht). If the stem ends in -t/-d: -et (arbeiten→gearbeitet). -ieren verbs take no ge- (fotografieren→fotografiert). be-/ver- verbs take no ge- (besuchen→besucht).",
      },
      table: {
        headers: ["Infinitiv", "Partizip II"],
        rows: [
          ["machen", "gemacht"],
          ["kaufen", "gekauft"],
          ["arbeiten", "gearbeitet"],
          ["fotografieren", "fotografiert"],
          ["besuchen", "besucht"],
        ],
      },
      examples: [
        { de: "Ich habe die Stadt fotografiert.", ar: "صوّرت المدينة.", fr: "J'ai photographié la ville.", en: "I photographed the city." },
        { de: "Sie hat ihre Oma besucht.", ar: "زارت جدّتها.", fr: "Elle a rendu visite à sa mamie.", en: "She visited her grandma." },
      ],
      mistakes: [
        { wrong: "Ich habe getelefoniert … gefotografiert.", right: "Ich habe telefoniert / fotografiert.", note: { ar: "أفعال -ieren بلا ge-.", fr: "Les verbes en -ieren sans ge-.", en: "-ieren verbs take no ge-." } },
      ],
    },
    {
      title: { ar: "اسم المفعول الشاذّ: ge- … -en", fr: "Participe II irrégulier : ge- … -en", en: "Irregular participle: ge- … -en" },
      explanation: {
        ar: "كثير من الأفعال الشائعة شاذّة وتنتهي بـ -en وغالباً مع تغيّر الجذر؛ يجب حفظها: essen→gegessen, trinken→getrunken, lesen→gelesen, sehen→gesehen, schreiben→geschrieben, treffen→getroffen.",
        fr: "Beaucoup de verbes fréquents sont irréguliers, en -en souvent avec changement de radical ; à mémoriser : essen→gegessen, trinken→getrunken, lesen→gelesen, sehen→gesehen, schreiben→geschrieben, treffen→getroffen.",
        en: "Many common verbs are irregular, ending in -en often with a stem change; memorise them: essen→gegessen, trinken→getrunken, lesen→gelesen, sehen→gesehen, schreiben→geschrieben, treffen→getroffen.",
      },
      table: {
        headers: ["Infinitiv", "Partizip II (haben)"],
        rows: [
          ["essen", "gegessen"],
          ["trinken", "getrunken"],
          ["lesen", "gelesen"],
          ["sehen", "gesehen"],
          ["treffen", "getroffen"],
        ],
      },
      examples: [
        { de: "Ich habe ein Buch gelesen.", ar: "قرأت كتاباً.", fr: "J'ai lu un livre.", en: "I read a book." },
        { de: "Wir haben Freunde getroffen.", ar: "قابلنا أصدقاء.", fr: "Nous avons rencontré des amis.", en: "We met friends." },
      ],
    },
  ],
  redemittel: [
    { de: "Was hast du gestern gemacht?", tr: { ar: "ماذا فعلت أمس؟", fr: "Qu'as-tu fait hier ?", en: "What did you do yesterday?" } },
    { de: "Gestern habe ich …", tr: { ar: "أمس … (فعلت)", fr: "Hier, j'ai …", en: "Yesterday I …" } },
    { de: "Am Wochenende habe ich …", tr: { ar: "في العطلة … (فعلت)", fr: "Le week-end, j'ai …", en: "At the weekend I …" } },
    { de: "Hast du schon … gegessen/gesehen?", tr: { ar: "هل أكلت/شاهدت … بالفعل؟", fr: "As-tu déjà mangé/vu … ?", en: "Have you already eaten/seen …?" } },
    { de: "Und dann? / Was noch?", tr: { ar: "ثمّ ماذا؟ / ماذا أيضاً؟", fr: "Et ensuite ? / Quoi d'autre ?", en: "And then? / What else?" } },
    { de: "Das war schön / interessant.", tr: { ar: "كان ذلك جميلاً / مثيراً.", fr: "C'était bien / intéressant.", en: "That was nice / interesting." } },
  ],
  dialog: [
    { speaker: "Tom", de: "Hallo Sara! Was hast du am Wochenende gemacht?", tr: { ar: "مرحباً سارة! ماذا فعلت في العطلة؟", fr: "Salut Sara ! Qu'as-tu fait le week-end ?", en: "Hi Sara! What did you do at the weekend?" } },
    { speaker: "Sara", de: "Ich habe einen Film gesehen und viel gelesen. Und du?", tr: { ar: "شاهدت فيلماً وقرأت كثيراً. وأنت؟", fr: "J'ai vu un film et beaucoup lu. Et toi ?", en: "I watched a film and read a lot. And you?" } },
    { speaker: "Tom", de: "Ich habe Fußball gespielt und am Abend Freunde getroffen.", tr: { ar: "لعبت كرة القدم وقابلت أصدقاء في المساء.", fr: "J'ai joué au football et rencontré des amis le soir.", en: "I played football and met friends in the evening." } },
    { speaker: "Sara", de: "Schön! Habt ihr auch zusammen gegessen?", tr: { ar: "جميل! هل أكلتم معاً أيضاً؟", fr: "Super ! Avez-vous aussi mangé ensemble ?", en: "Nice! Did you also eat together?" } },
    { speaker: "Tom", de: "Ja, wir haben Pizza gegessen. Das war toll!", tr: { ar: "نعم، أكلنا بيتزا. كان رائعاً!", fr: "Oui, on a mangé une pizza. C'était génial !", en: "Yes, we ate pizza. It was great!" } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Reporter", de: "Frau Lang, was haben Sie gestern gemacht?", tr: { ar: "سيّدة لانغ، ماذا فعلت أمس؟", fr: "Mme Lang, qu'avez-vous fait hier ?", en: "Mrs Lang, what did you do yesterday?" } },
      { speaker: "Frau Lang", de: "Ich habe bis 14 Uhr gearbeitet und dann eingekauft.", tr: { ar: "عملت حتى الساعة 14 ثمّ تسوّقت.", fr: "J'ai travaillé jusqu'à 14 h, puis j'ai fait des courses.", en: "I worked until 2 p.m. and then went shopping." } },
      { speaker: "Reporter", de: "Und am Abend?", tr: { ar: "وفي المساء؟", fr: "Et le soir ?", en: "And in the evening?" } },
      { speaker: "Frau Lang", de: "Am Abend habe ich gekocht und Musik gehört.", tr: { ar: "في المساء طبخت وسمعت الموسيقى.", fr: "Le soir, j'ai cuisiné et écouté de la musique.", en: "In the evening I cooked and listened to music." } },
    ],
    questions: [
      { q: { de: "Bis wann hat Frau Lang gearbeitet?", ar: "حتى متى عملت السيّدة لانغ؟", fr: "Jusqu'à quand Mme Lang a-t-elle travaillé ?", en: "Until when did Mrs Lang work?" }, a: { de: "Bis 14 Uhr.", ar: "حتى الساعة 14.", fr: "Jusqu'à 14 h.", en: "Until 2 p.m." } },
      { q: { de: "Was hat sie am Abend gemacht?", ar: "ماذا فعلت في المساء؟", fr: "Qu'a-t-elle fait le soir ?", en: "What did she do in the evening?" }, a: { de: "Sie hat gekocht und Musik gehört.", ar: "طبخت وسمعت الموسيقى.", fr: "Elle a cuisiné et écouté de la musique.", en: "She cooked and listened to music." } },
    ],
    speaking: [
      { de: "Erzählen Sie: „Gestern habe ich …“ (drei Aktivitäten).", ar: "احكِ: «أمس فعلت …» (ثلاثة أنشطة).", fr: "Racontez : « Hier, j'ai … » (trois activités).", en: "Tell: “Yesterday I …” (three activities)." },
      { de: "Fragen Sie Ihren Partner nach dem Wochenende.", ar: "اسأل شريكك عن عطلته.", fr: "Interrogez votre partenaire sur son week-end.", en: "Ask your partner about the weekend." },
    ],
  },
  lesenSchreiben: {
    text: "Liebes Tagebuch, gestern war ein toller Tag! Am Morgen habe ich lange geschlafen. Dann habe ich mit meiner Schwester gefrühstückt. Am Nachmittag haben wir die Stadt besucht und viel fotografiert. Am Abend habe ich einen Film gesehen und eine Freundin getroffen. Wir haben zusammen gegessen und gelacht.",
    textTr: {
      ar: "عزيزي اليوميّات، أمس كان يوماً رائعاً! في الصباح نمت طويلاً. ثمّ تناولت الفطور مع أختي. بعد الظهر زرنا المدينة وصوّرنا كثيراً. في المساء شاهدت فيلماً وقابلت صديقة. أكلنا معاً وضحكنا.",
      fr: "Cher journal, hier était une super journée ! Le matin, j'ai dormi longtemps. Ensuite, j'ai pris le petit-déjeuner avec ma sœur. L'après-midi, nous avons visité la ville et beaucoup photographié. Le soir, j'ai vu un film et rencontré une amie. Nous avons mangé ensemble et ri.",
      en: "Dear diary, yesterday was a great day! In the morning I slept in. Then I had breakfast with my sister. In the afternoon we visited the city and took lots of photos. In the evening I watched a film and met a friend. We ate together and laughed.",
    },
    questions: [
      { q: { de: "Was hat die Person am Nachmittag gemacht?", ar: "ماذا فعلت بعد الظهر؟", fr: "Qu'a fait la personne l'après-midi ?", en: "What did the person do in the afternoon?" }, a: { de: "Sie hat die Stadt besucht und fotografiert.", ar: "زارت المدينة وصوّرت.", fr: "Elle a visité la ville et photographié.", en: "She visited the city and took photos." } },
      { q: { de: "Mit wem hat sie gefrühstückt?", ar: "مع من تناولت الفطور؟", fr: "Avec qui a-t-elle déjeuné ?", en: "Who did she have breakfast with?" }, a: { de: "Mit ihrer Schwester.", ar: "مع أختها.", fr: "Avec sa sœur.", en: "With her sister." } },
    ],
    writingPrompt: { ar: "اكتب 4 جُمل عمّا فعلته أمس بزمن Perfekt (haben).", fr: "Écrivez 4 phrases sur ce que vous avez fait hier au Perfekt (haben).", en: "Write 4 sentences about what you did yesterday in the Perfekt (haben)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت زمن Perfekt مع haben، وتكوين اسم المفعول المنتظم والشاذّ، وظروف الزمن الماضي.",
      fr: "Vous avez appris le Perfekt avec haben, le participe II régulier et irrégulier, et les adverbes du passé.",
      en: "You learned the Perfekt with haben, regular and irregular participles, and past-time adverbs.",
    },
    vocab: ["gestern", "das Wochenende", "gemacht / gespielt / gekauft", "gegessen / getrunken / gesehen", "treffen → getroffen"],
    grammar: [
      { ar: "Perfekt: haben + Partizip II في النهاية", fr: "Perfekt : haben + participe II à la fin", en: "Perfekt: haben + participle at the end" },
      { ar: "منتظم: ge- + جذر + -t", fr: "régulier : ge- + radical + -t", en: "regular: ge- + stem + -t" },
      { ar: "شاذّ: ge- … -en (gegessen, gesehen)", fr: "irrégulier : ge- … -en (gegessen, gesehen)", en: "irregular: ge- … -en (gegessen, gesehen)" },
    ],
    expressions: ["Was hast du gemacht?", "Gestern habe ich …", "Das war toll!"],
  },
  wiederholung: {
    overview: {
      ar: "راجع تكوين Perfekt مع haben واسم المفعول، وتدرّب على رواية يومك أمس.",
      fr: "Révisez la formation du Perfekt avec haben et le participe II ; racontez votre journée d'hier.",
      en: "Review forming the Perfekt with haben and the participle; practise telling about yesterday.",
    },
    points: [
      { de: "Ich habe gearbeitet.", ar: "haben + Partizip II.", fr: "haben + participe II.", en: "haben + participle." },
      { de: "machen → gemacht, kaufen → gekauft", ar: "اسم المفعول المنتظم.", fr: "participe régulier.", en: "regular participle." },
      { de: "essen → gegessen, sehen → gesehen", ar: "اسم المفعول الشاذّ.", fr: "participe irrégulier.", en: "irregular participle." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر صيغة haben الصحيحة.", fr: "Choisissez la bonne forme de haben.", en: "Choose the correct form of haben." }, question: "Was ___ du gestern gemacht?", options: ["hast", "habe", "habt"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "اكتب اسم المفعول لـ spielen.", fr: "Écrivez le participe II de spielen.", en: "Write the participle of spielen." }, question: "Ich habe Fußball ___.", answer: "gespielt" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق المصدر مع اسم المفعول.", fr: "Associez l'infinitif au participe II.", en: "Match the infinitive to the participle." },
      pairs: [
        { de: "essen", tr: { ar: "gegessen", fr: "gegessen", en: "gegessen" } },
        { de: "sehen", tr: { ar: "gesehen", fr: "gesehen", en: "gesehen" } },
        { de: "kaufen", tr: { ar: "gekauft", fr: "gekauft", en: "gekauft" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "اكتب اسم المفعول لـ trinken.", fr: "Participe II de trinken.", en: "Participle of trinken." }, question: "Er hat Kaffee ___.", answer: "getrunken" },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "أكمل بـ haben + Partizip II (arbeiten).", fr: "Complétez avec haben + participe II (arbeiten).", en: "Fill in haben + participle (arbeiten)." }, question: "Sie ___ viel ___ (arbeiten).", answer: "hat … gearbeitet" },
    { id: "t2", type: "mcq", prompt: { ar: "أيّ جملة صحيحة في Perfekt؟", fr: "Quelle phrase est correcte au Perfekt ?", en: "Which Perfekt sentence is correct?" }, question: "Perfekt:", options: ["Ich habe ein Buch gelesen.", "Ich habe gelesen ein Buch.", "Ich gelesen habe ein Buch."], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "اسم المفعول لـ machen.", fr: "Participe II de machen.", en: "Participle of machen." }, question: "Was hast du ___? (machen)", answer: "gemacht" },
    { id: "t4", type: "mcq", prompt: { ar: "أيّ اسم مفعول صحيح لـ besuchen؟", fr: "Participe II correct de besuchen ?", en: "Correct participle of besuchen?" }, question: "besuchen →", options: ["besucht", "gebesucht", "besuchen"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «gestern»؟", fr: "Que signifie « gestern » ?", en: "What does “gestern” mean?" }, question: "gestern", options: ["أمس / hier / yesterday", "غداً / demain / tomorrow", "اليوم / aujourd'hui / today"], correct: 0 },
  ],
};

/* ===================================================================== */
/* Lektion 12 — „Im Frühling bin ich nach Hamburg gefahren.“             */
/*              (Perfekt mit sein, Jahreszeiten, Monate, Reisen)         */
/* ===================================================================== */

const L12: LessonContent = {
  lernziele: [
    { ar: "التحدّث عن السفر في الماضي بزمن Perfekt مع sein.", fr: "Parler d'un voyage passé avec le Perfekt (sein).", en: "Talk about a past trip with the Perfekt (sein)." },
    { ar: "تسمية الفصول والأشهر.", fr: "Nommer les saisons et les mois.", en: "Name seasons and months." },
    { ar: "استعمال أفعال الحركة مع sein (fahren, gehen, fliegen).", fr: "Utiliser les verbes de mouvement avec sein (fahren, gehen, fliegen).", en: "Use movement verbs with sein (fahren, gehen, fliegen)." },
    { ar: "ذكر الوجهة والزمن (nach …، im Sommer).", fr: "Indiquer la destination et le moment (nach …, im Sommer).", en: "State destination and time (nach …, im Sommer)." },
  ],
  wortschatz: [
    { de: "Frühling", article: "der", plural: "Frühlinge", tr: { ar: "الربيع", fr: "le printemps", en: "spring" }, example: { de: "Im Frühling ist es schön.", ar: "في الربيع يكون الجوّ جميلاً.", fr: "Au printemps, il fait beau.", en: "In spring the weather is nice." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Sommer", article: "der", plural: "Sommer", tr: { ar: "الصيف", fr: "l'été", en: "summer" }, example: { de: "Im Sommer fahre ich ans Meer.", ar: "في الصيف أذهب إلى البحر.", fr: "En été, je vais à la mer.", en: "In summer I go to the sea." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Herbst", article: "der", plural: "Herbste", tr: { ar: "الخريف", fr: "l'automne", en: "autumn" }, example: { de: "Im Herbst ist es windig.", ar: "في الخريف تهبّ الرياح.", fr: "En automne, il y a du vent.", en: "In autumn it's windy." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Winter", article: "der", plural: "Winter", tr: { ar: "الشتاء", fr: "l'hiver", en: "winter" }, example: { de: "Im Winter ist es kalt.", ar: "في الشتاء يكون البرد.", fr: "En hiver, il fait froid.", en: "In winter it's cold." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Jahreszeit", article: "die", plural: "Jahreszeiten", tr: { ar: "الفصل (من فصول السنة)", fr: "la saison", en: "the season" }, example: { de: "Es gibt vier Jahreszeiten.", ar: "هناك أربعة فصول.", fr: "Il y a quatre saisons.", en: "There are four seasons." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Monat", article: "der", plural: "Monate", tr: { ar: "الشهر", fr: "le mois", en: "the month" }, example: { de: "Der Monat Mai ist schön.", ar: "شهر مايو جميل.", fr: "Le mois de mai est beau.", en: "The month of May is lovely." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Jahr", article: "das", plural: "Jahre", tr: { ar: "السنة", fr: "l'année", en: "the year" }, example: { de: "Das Jahr hat zwölf Monate.", ar: "السنة اثنا عشر شهراً.", fr: "L'année a douze mois.", en: "The year has twelve months." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Meer", article: "das", plural: "Meere", tr: { ar: "البحر", fr: "la mer", en: "the sea" }, example: { de: "Wir waren am Meer.", ar: "كنّا على البحر.", fr: "Nous étions à la mer.", en: "We were at the sea." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Berg", article: "der", plural: "Berge", tr: { ar: "الجبل", fr: "la montagne", en: "the mountain" }, example: { de: "Im Winter fahren wir in die Berge.", ar: "في الشتاء نذهب إلى الجبال.", fr: "En hiver, nous allons à la montagne.", en: "In winter we go to the mountains." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "See", article: "der", plural: "Seen", tr: { ar: "البحيرة", fr: "le lac", en: "the lake" }, example: { de: "Der See ist ruhig.", ar: "البحيرة هادئة.", fr: "Le lac est calme.", en: "The lake is calm." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Strand", article: "der", plural: "Strände", tr: { ar: "الشاطئ", fr: "la plage", en: "the beach" }, example: { de: "Am Strand ist es warm.", ar: "على الشاطئ يكون الجوّ دافئاً.", fr: "À la plage, il fait chaud.", en: "At the beach it's warm." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Ausflug", article: "der", plural: "Ausflüge", tr: { ar: "النزهة / الرحلة", fr: "l'excursion", en: "the excursion" }, example: { de: "Wir haben einen Ausflug gemacht.", ar: "قمنا بنزهة.", fr: "Nous avons fait une excursion.", en: "We went on an excursion." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "fahren", tr: { ar: "يذهب (بوسيلة) → ذهب (gefahren)", fr: "aller (en véhicule) → allé", en: "to go (by vehicle) → went" }, example: { de: "Ich bin nach Hamburg gefahren.", ar: "ذهبت إلى هامبورغ.", fr: "Je suis allé à Hambourg.", en: "I went to Hamburg." }, category: { ar: "فعل حركة", fr: "verbe de mouvement", en: "movement verb" } },
    { de: "gehen", tr: { ar: "يمشي / يذهب → ذهب (gegangen)", fr: "aller (à pied) → allé", en: "to go (on foot) → went" }, example: { de: "Wir sind ins Kino gegangen.", ar: "ذهبنا إلى السينما.", fr: "Nous sommes allés au cinéma.", en: "We went to the cinema." }, category: { ar: "فعل حركة", fr: "verbe de mouvement", en: "movement verb" } },
    { de: "fliegen", tr: { ar: "يطير / يسافر جوّاً → طار (geflogen)", fr: "voler → s'est envolé", en: "to fly → flew" }, example: { de: "Sie ist nach Rom geflogen.", ar: "سافرت جوّاً إلى روما.", fr: "Elle s'est envolée pour Rome.", en: "She flew to Rome." }, category: { ar: "فعل حركة", fr: "verbe de mouvement", en: "movement verb" } },
    { de: "kommen", tr: { ar: "يأتي → أتى (gekommen)", fr: "venir → venu", en: "to come → came" }, example: { de: "Er ist spät gekommen.", ar: "أتى متأخّراً.", fr: "Il est venu tard.", en: "He came late." }, category: { ar: "فعل حركة", fr: "verbe de mouvement", en: "movement verb" } },
    { de: "bleiben", tr: { ar: "يبقى → بقي (geblieben)", fr: "rester → resté", en: "to stay → stayed" }, example: { de: "Ich bin zu Hause geblieben.", ar: "بقيت في البيت.", fr: "Je suis resté à la maison.", en: "I stayed at home." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "reisen", tr: { ar: "يسافر → سافر (gereist)", fr: "voyager → voyagé", en: "to travel → travelled" }, example: { de: "Wir sind nach Italien gereist.", ar: "سافرنا إلى إيطاليا.", fr: "Nous avons voyagé en Italie.", en: "We travelled to Italy." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "wandern", tr: { ar: "يتنزّه سيراً → تنزّه (gewandert)", fr: "randonner → randonné", en: "to hike → hiked" }, example: { de: "Im Sommer sind wir gewandert.", ar: "في الصيف تنزّهنا سيراً.", fr: "En été, nous avons randonné.", en: "In summer we went hiking." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "schwimmen", tr: { ar: "يسبح → سبح (geschwommen)", fr: "nager → nagé", en: "to swim → swum" }, example: { de: "Ich bin im Meer geschwommen.", ar: "سبحت في البحر.", fr: "J'ai nagé dans la mer.", en: "I swam in the sea." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "nach", tr: { ar: "إلى (مدينة/بلد)", fr: "à / vers (ville/pays)", en: "to (city/country)" }, example: { de: "Ich fahre nach Berlin.", ar: "أذهب إلى برلين.", fr: "Je vais à Berlin.", en: "I'm going to Berlin." }, category: { ar: "حرف جرّ", fr: "préposition", en: "preposition" } },
    { de: "warm", tr: { ar: "دافئ", fr: "chaud", en: "warm" }, example: { de: "Im Sommer ist es warm.", ar: "في الصيف يكون دافئاً.", fr: "En été, il fait chaud.", en: "In summer it's warm." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "kalt", tr: { ar: "بارد", fr: "froid", en: "cold" }, example: { de: "Im Winter ist es kalt.", ar: "في الشتاء يكون بارداً.", fr: "En hiver, il fait froid.", en: "In winter it's cold." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "letztes Jahr", tr: { ar: "العام الماضي", fr: "l'année dernière", en: "last year" }, example: { de: "Letztes Jahr bin ich nach Spanien gereist.", ar: "العام الماضي سافرت إلى إسبانيا.", fr: "L'année dernière, j'ai voyagé en Espagne.", en: "Last year I travelled to Spain." }, category: { ar: "تعبير زمني", fr: "expression de temps", en: "time expression" } },
  ],
  grammatik: [
    {
      title: { ar: "زمن Perfekt مع sein (أفعال الحركة)", fr: "Le Perfekt avec sein (verbes de mouvement)", en: "The Perfekt with sein (movement verbs)" },
      explanation: {
        ar: "أفعال الحركة والانتقال من مكان لآخر (fahren, gehen, fliegen, kommen, reisen) تكوّن الـ Perfekt بـ sein لا haben: «Ich bin nach Hamburg gefahren». وكذلك bleiben (بقي) مع sein استثناءً.",
        fr: "Les verbes de mouvement / de déplacement (fahren, gehen, fliegen, kommen, reisen) forment le Perfekt avec sein, pas haben : « Ich bin nach Hamburg gefahren ». De même bleiben (rester) avec sein (exception).",
        en: "Verbs of movement / change of place (fahren, gehen, fliegen, kommen, reisen) form the Perfekt with sein, not haben: “Ich bin nach Hamburg gefahren”. Also bleiben (to stay) uses sein (exception).",
      },
      table: {
        headers: ["Subjekt", "sein", "… + Partizip II"],
        rows: [
          ["Ich", "bin", "nach Hamburg gefahren."],
          ["Du", "bist", "ins Kino gegangen."],
          ["Er/Sie", "ist", "nach Rom geflogen."],
          ["Wir", "sind", "zu Hause geblieben."],
        ],
      },
      examples: [
        { de: "Im Frühling bin ich nach Hamburg gefahren.", ar: "في الربيع ذهبت إلى هامبورغ.", fr: "Au printemps, je suis allé à Hambourg.", en: "In spring I went to Hamburg." },
        { de: "Wir sind in die Berge gefahren.", ar: "ذهبنا إلى الجبال.", fr: "Nous sommes allés à la montagne.", en: "We went to the mountains." },
      ],
      mistakes: [
        { wrong: "Ich habe nach Hamburg gefahren.", right: "Ich bin nach Hamburg gefahren.", note: { ar: "أفعال الحركة مع sein.", fr: "Les verbes de mouvement avec sein.", en: "Movement verbs use sein." } },
      ],
    },
    {
      title: { ar: "اسم المفعول لأفعال الحركة", fr: "Participe II des verbes de mouvement", en: "Participle of movement verbs" },
      explanation: {
        ar: "معظم أفعال الحركة شاذّة وتنتهي بـ -en: gefahren, gegangen, geflogen, gekommen, geblieben, geschwommen. أمّا reisen وwandern فمنتظمان: gereist, gewandert (ومع ذلك مع sein).",
        fr: "La plupart des verbes de mouvement sont irréguliers en -en : gefahren, gegangen, geflogen, gekommen, geblieben, geschwommen. reisen et wandern sont réguliers : gereist, gewandert (mais avec sein).",
        en: "Most movement verbs are irregular in -en: gefahren, gegangen, geflogen, gekommen, geblieben, geschwommen. reisen and wandern are regular: gereist, gewandert (still with sein).",
      },
      table: {
        headers: ["Infinitiv", "Partizip II (sein)"],
        rows: [
          ["fahren", "gefahren"],
          ["gehen", "gegangen"],
          ["fliegen", "geflogen"],
          ["kommen", "gekommen"],
          ["reisen", "gereist"],
        ],
      },
      examples: [
        { de: "Sie ist nach Paris geflogen.", ar: "سافرت جوّاً إلى باريس.", fr: "Elle s'est envolée pour Paris.", en: "She flew to Paris." },
        { de: "Ich bin im See geschwommen.", ar: "سبحت في البحيرة.", fr: "J'ai nagé dans le lac.", en: "I swam in the lake." },
      ],
    },
    {
      title: { ar: "الفصول والأشهر مع im", fr: "Saisons et mois avec im", en: "Seasons and months with im" },
      explanation: {
        ar: "نستعمل im مع الفصول والأشهر: im Frühling، im Sommer، im Januar. وللوجهة نستعمل nach مع المدن والبلدان: nach Hamburg، nach Italien.",
        fr: "On utilise im avec les saisons et les mois : im Frühling, im Sommer, im Januar. Pour la destination, nach avec villes et pays : nach Hambourg, nach Italie.",
        en: "Use im with seasons and months: im Frühling, im Sommer, im Januar. For destination use nach with cities and countries: nach Hamburg, nach Italy.",
      },
      examples: [
        { de: "Im Winter sind wir in die Berge gefahren.", ar: "في الشتاء ذهبنا إلى الجبال.", fr: "En hiver, nous sommes allés à la montagne.", en: "In winter we went to the mountains." },
        { de: "Im August bin ich nach Tunesien geflogen.", ar: "في أغسطس سافرت جوّاً إلى تونس.", fr: "En août, je me suis envolé pour la Tunisie.", en: "In August I flew to Tunisia." },
      ],
      mistakes: [
        { wrong: "In Sommer fahre ich ans Meer.", right: "Im Sommer fahre ich ans Meer.", note: { ar: "مع الفصول نستعمل im (= in dem).", fr: "Avec les saisons, on utilise im (= in dem).", en: "With seasons use im (= in dem)." } },
      ],
    },
  ],
  redemittel: [
    { de: "Wohin bist du gefahren/geflogen?", tr: { ar: "إلى أين ذهبت/سافرت؟", fr: "Où es-tu allé / parti ?", en: "Where did you go / fly to?" } },
    { de: "Ich bin nach … gefahren.", tr: { ar: "ذهبت إلى …", fr: "Je suis allé à …", en: "I went to …" } },
    { de: "Im Sommer / Winter bin ich …", tr: { ar: "في الصيف / الشتاء … (ذهبت)", fr: "En été / en hiver, je suis …", en: "In summer / winter I …" } },
    { de: "Wie war der Urlaub? – Er war super!", tr: { ar: "كيف كانت الإجازة؟ – كانت رائعة!", fr: "Comment étaient les vacances ? – Super !", en: "How was the holiday? – It was great!" } },
    { de: "Wir sind … geblieben / gewandert / geschwommen.", tr: { ar: "بقينا / تنزّهنا / سبحنا …", fr: "Nous sommes restés / avons randonné / nagé …", en: "We stayed / hiked / swam …" } },
    { de: "Das Wetter war warm / kalt.", tr: { ar: "كان الطقس دافئاً / بارداً.", fr: "Le temps était chaud / froid.", en: "The weather was warm / cold." } },
  ],
  dialog: [
    { speaker: "Hana", de: "Wohin bist du im Urlaub gefahren?", tr: { ar: "إلى أين ذهبت في الإجازة؟", fr: "Où es-tu allé en vacances ?", en: "Where did you go on holiday?" } },
    { speaker: "Ali", de: "Im Frühling bin ich nach Hamburg gefahren. Und du?", tr: { ar: "في الربيع ذهبت إلى هامبورغ. وأنت؟", fr: "Au printemps, je suis allé à Hambourg. Et toi ?", en: "In spring I went to Hamburg. And you?" } },
    { speaker: "Hana", de: "Ich bin nach Spanien geflogen. Wir sind viel am Strand geschwommen.", tr: { ar: "سافرت جوّاً إلى إسبانيا. سبحنا كثيراً على الشاطئ.", fr: "Je me suis envolée pour l'Espagne. Nous avons beaucoup nagé à la plage.", en: "I flew to Spain. We swam a lot at the beach." } },
    { speaker: "Ali", de: "Toll! In Hamburg war es leider kalt. Wir sind oft im Café geblieben.", tr: { ar: "رائع! في هامبورغ كان بارداً للأسف. بقينا كثيراً في المقهى.", fr: "Génial ! À Hambourg, il faisait malheureusement froid. On est souvent restés au café.", en: "Great! In Hamburg it was unfortunately cold. We often stayed in the café." } },
    { speaker: "Hana", de: "Aber die Stadt ist schön, oder?", tr: { ar: "لكن المدينة جميلة، أليس كذلك؟", fr: "Mais la ville est belle, non ?", en: "But the city is beautiful, isn't it?" } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Lehrer", de: "Wohin seid ihr letztes Jahr gereist?", tr: { ar: "إلى أين سافرتم العام الماضي؟", fr: "Où avez-vous voyagé l'année dernière ?", en: "Where did you travel last year?" } },
      { speaker: "Nora", de: "Wir sind im Sommer nach Italien gefahren und viel gewandert.", tr: { ar: "في الصيف ذهبنا إلى إيطاليا وتنزّهنا كثيراً.", fr: "En été, nous sommes allés en Italie et avons beaucoup randonné.", en: "In summer we went to Italy and hiked a lot." } },
      { speaker: "Lehrer", de: "Und im Winter?", tr: { ar: "وفي الشتاء؟", fr: "Et en hiver ?", en: "And in winter?" } },
      { speaker: "Nora", de: "Im Winter bin ich in die Berge gefahren. Dort ist es sehr kalt gewesen.", tr: { ar: "في الشتاء ذهبت إلى الجبال. كان الجوّ بارداً جدّاً هناك.", fr: "En hiver, je suis allée à la montagne. Là-bas, il a fait très froid.", en: "In winter I went to the mountains. It was very cold there." } },
    ],
    questions: [
      { q: { de: "Wohin ist Nora im Sommer gefahren?", ar: "إلى أين ذهبت نورا في الصيف؟", fr: "Où est allée Nora en été ?", en: "Where did Nora go in summer?" }, a: { de: "Nach Italien.", ar: "إلى إيطاليا.", fr: "En Italie.", en: "To Italy." } },
      { q: { de: "Wie war das Wetter in den Bergen?", ar: "كيف كان الطقس في الجبال؟", fr: "Comment était le temps à la montagne ?", en: "How was the weather in the mountains?" }, a: { de: "Es war sehr kalt.", ar: "كان بارداً جدّاً.", fr: "Il a fait très froid.", en: "It was very cold." } },
    ],
    speaking: [
      { de: "Erzählen Sie: „Im … bin ich nach … gefahren/geflogen.“", ar: "احكِ: «في … ذهبت/سافرت إلى …».", fr: "Racontez : « En …, je suis allé à … ».", en: "Tell: “In … I went / flew to …”." },
      { de: "Fragen Sie: „Wohin bist du im Urlaub gefahren?“", ar: "اسأل: «إلى أين ذهبت في الإجازة؟»", fr: "Demandez : « Où es-tu allé en vacances ? »", en: "Ask: “Where did you go on holiday?”" },
    ],
  },
  lesenSchreiben: {
    text: "Letztes Jahr habe ich viel gemacht. Im Frühling bin ich nach Hamburg gefahren und habe die Stadt besucht. Im Sommer bin ich mit der Familie ans Meer gefahren; wir sind jeden Tag geschwommen. Im Herbst bin ich in die Berge gewandert und im Winter bin ich zu Hause geblieben. Es war ein schönes Jahr!",
    textTr: {
      ar: "العام الماضي فعلت الكثير. في الربيع ذهبت إلى هامبورغ وزرت المدينة. في الصيف ذهبت مع العائلة إلى البحر؛ سبحنا كلّ يوم. في الخريف تنزّهت في الجبال، وفي الشتاء بقيت في البيت. كانت سنة جميلة!",
      fr: "L'année dernière, j'ai fait beaucoup de choses. Au printemps, je suis allé à Hambourg et j'ai visité la ville. En été, je suis allé à la mer avec la famille ; nous avons nagé tous les jours. En automne, j'ai randonné à la montagne et en hiver je suis resté à la maison. C'était une belle année !",
      en: "Last year I did a lot. In spring I went to Hamburg and visited the city. In summer I went to the sea with my family; we swam every day. In autumn I hiked in the mountains and in winter I stayed at home. It was a lovely year!",
    },
    questions: [
      { q: { de: "Wohin ist die Person im Frühling gefahren?", ar: "إلى أين ذهبت في الربيع؟", fr: "Où est allée la personne au printemps ?", en: "Where did the person go in spring?" }, a: { de: "Nach Hamburg.", ar: "إلى هامبورغ.", fr: "À Hambourg.", en: "To Hamburg." } },
      { q: { de: "Was hat die Person im Winter gemacht?", ar: "ماذا فعلت في الشتاء؟", fr: "Qu'a fait la personne en hiver ?", en: "What did the person do in winter?" }, a: { de: "Sie ist zu Hause geblieben.", ar: "بقيت في البيت.", fr: "Elle est restée à la maison.", en: "She stayed at home." } },
    ],
    writingPrompt: { ar: "اكتب 4 جُمل عن رحلة قمت بها بزمن Perfekt مع sein (الفصل، الوجهة، الأنشطة).", fr: "Écrivez 4 phrases sur un voyage au Perfekt avec sein (saison, destination, activités).", en: "Write 4 sentences about a trip in the Perfekt with sein (season, destination, activities)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت زمن Perfekt مع sein لأفعال الحركة، والفصول والأشهر، وذكر الوجهة بـ nach والزمن بـ im.",
      fr: "Vous avez appris le Perfekt avec sein pour les verbes de mouvement, les saisons et mois, la destination avec nach et le moment avec im.",
      en: "You learned the Perfekt with sein for movement verbs, seasons and months, destination with nach, and time with im.",
    },
    vocab: ["der Frühling / Sommer / Herbst / Winter", "der Monat", "das Meer / der Berg", "gefahren / geflogen / gegangen", "nach …"],
    grammar: [
      { ar: "أفعال الحركة: Perfekt مع sein", fr: "verbes de mouvement : Perfekt avec sein", en: "movement verbs: Perfekt with sein" },
      { ar: "gefahren, gegangen, geflogen, gekommen, geblieben", fr: "gefahren, gegangen, geflogen, gekommen, geblieben", en: "gefahren, gegangen, geflogen, gekommen, geblieben" },
      { ar: "im Sommer · nach Hamburg", fr: "im Sommer · nach Hamburg", en: "im Sommer · nach Hamburg" },
    ],
    expressions: ["Ich bin nach … gefahren.", "Im Sommer …", "Wie war der Urlaub?"],
  },
  wiederholung: {
    overview: {
      ar: "راجع Perfekt مع sein وأفعال الحركة والفصول، وتدرّب على رواية رحلة ماضية.",
      fr: "Révisez le Perfekt avec sein, les verbes de mouvement et les saisons ; racontez un voyage passé.",
      en: "Review the Perfekt with sein, movement verbs and seasons; narrate a past trip.",
    },
    points: [
      { de: "Ich bin nach Hamburg gefahren.", ar: "الحركة مع sein.", fr: "mouvement avec sein.", en: "movement with sein." },
      { de: "fahren → gefahren, gehen → gegangen", ar: "اسم المفعول للحركة.", fr: "participe de mouvement.", en: "movement participle." },
      { de: "im Frühling / im Winter", ar: "الفصول مع im.", fr: "saisons avec im.", en: "seasons with im." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "haben أم sein؟", fr: "haben ou sein ?", en: "haben or sein?" }, question: "Ich ___ nach Berlin gefahren.", options: ["bin", "habe", "hat"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "اكتب اسم المفعول لـ fliegen.", fr: "Participe II de fliegen.", en: "Participle of fliegen." }, question: "Sie ist nach Rom ___.", answer: "geflogen" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق المصدر مع اسم المفعول.", fr: "Associez l'infinitif au participe II.", en: "Match the infinitive to the participle." },
      pairs: [
        { de: "fahren", tr: { ar: "gefahren", fr: "gefahren", en: "gefahren" } },
        { de: "gehen", tr: { ar: "gegangen", fr: "gegangen", en: "gegangen" } },
        { de: "bleiben", tr: { ar: "geblieben", fr: "geblieben", en: "geblieben" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل بـ im مع الفصل.", fr: "Complétez avec im + saison.", en: "Fill in im + season." }, question: "___ Sommer fahre ich ans Meer.", answer: "Im" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر الفعل المساعد الصحيح.", fr: "Choisissez l'auxiliaire correct.", en: "Choose the correct auxiliary." }, question: "Wir ___ ins Kino gegangen.", options: ["sind", "haben", "seid"], correct: 0 },
    { id: "t2", type: "fill", prompt: { ar: "اسم المفعول لـ fahren.", fr: "Participe II de fahren.", en: "Participle of fahren." }, question: "Ich bin nach Hamburg ___.", answer: "gefahren" },
    { id: "t3", type: "mcq", prompt: { ar: "أيّ جملة صحيحة؟", fr: "Quelle phrase est correcte ?", en: "Which sentence is correct?" }, question: "Perfekt (sein):", options: ["Im Winter bin ich geblieben.", "Im Winter habe ich geblieben.", "Im Winter ich bin geblieben."], correct: 0 },
    { id: "t4", type: "fill", prompt: { ar: "أكمل: in / im مع Frühling.", fr: "Complétez : in / im avec Frühling.", en: "Fill in: in / im with Frühling." }, question: "___ Frühling bin ich gereist.", answer: "Im" },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «der Sommer»؟", fr: "Que signifie « der Sommer » ?", en: "What does “der Sommer” mean?" }, question: "der Sommer", options: ["الصيف / l'été / summer", "الشتاء / l'hiver / winter", "الخريف / l'automne / autumn"], correct: 0 },
  ],
};

/** Original A1.1 lesson content, keyed by the existing curriculum lesson id. */
export const MOMENTE_A11_CONTENT: Record<string, LessonContent> = {
  "momente-a1-1-l01": L01,
  "momente-a1-1-l02": L02,
  "momente-a1-1-l03": L03,
  "momente-a1-1-l04": L04,
  "momente-a1-1-l05": L05,
  "momente-a1-1-l06": L06,
  "momente-a1-1-l07": L07,
  "momente-a1-1-l08": L08,
  "momente-a1-1-l09": L09,
  "momente-a1-1-l10": L10,
  "momente-a1-1-l11": L11,
  "momente-a1-1-l12": L12,
};
