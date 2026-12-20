/**
 * MY WAY — lesson content for the Hueber Momente A2.2 level (Modul 5–8,
 * Lektion 13–24, ISBN 978-3-19-201792-6).
 *
 * PROVENANCE / COPYRIGHT: the lesson TITLES, THEMES and per-lesson GRAMMAR
 * OBJECTIVES follow the official Hueber Momente A2.2 table of contents /
 * Inhaltsverzeichnis (supplied by the user). All lesson CONTENT below —
 * vocabulary, grammar explanations, dialogs, texts and exercises — is ORIGINAL
 * teaching material authored by MY WAY. It is NOT the Hueber Kursbuch text; it
 * is classified `original-supplementary` and the UI shows a clear "not Hueber's
 * original text" notice. Nothing here is presented as an official Hueber
 * recording or verbatim textbook content.
 *
 * German is the learning language; ar/fr/en are the explanation languages.
 * Keyed by the curriculum lesson id (momente-a2-2-lNN, NN = 13…24).
 */

import type { LessonContent } from "./lessonContent";

/* ===================================================================== */
/* A2.2 · Lektion 13 — „Schön, dass du da bist!“ (Private Einladungen)   */
/* Grammatik: Verben mit Dativ + Akkusativ · Stellung Dativ/Akkusativ      */
/* ===================================================================== */

const L13: LessonContent = {
  lernziele: [
    { ar: "توجيه دعوة خاصّة واستقبال الضيوف.", fr: "Inviter en privé et accueillir des invités.", en: "Give a private invitation and welcome guests." },
    { ar: "استعمال أفعال تأخذ مفعولين: Dativ + Akkusativ.", fr: "Utiliser les verbes à double complément : datif + accusatif.", en: "Use verbs with two objects: dative + accusative." },
    { ar: "ترتيب المفعولين (الاسم والضمير).", fr: "Ordonner les deux compléments (noms et pronoms).", en: "Order the two objects (nouns and pronouns)." },
    { ar: "تسمية التوابل والأواني وأطباق الطعام والمذاقات.", fr: "Nommer épices, couverts, vaisselle et saveurs.", en: "Name spices, cutlery, crockery and tastes." },
  ],
  wortschatz: [
    { de: "Einladung", article: "die", plural: "Einladungen", tr: { ar: "الدعوة", fr: "l'invitation", en: "the invitation" }, example: { de: "Danke für die Einladung!", ar: "شكراً على الدعوة!", fr: "Merci pour l'invitation !", en: "Thanks for the invitation!" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Gastgeber", article: "der", plural: "Gastgeber", tr: { ar: "المضيف", fr: "l'hôte", en: "the host" }, example: { de: "Der Gastgeber begrüßt die Gäste.", ar: "يرحّب المضيف بالضيوف.", fr: "L'hôte accueille les invités.", en: "The host welcomes the guests." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Gast", article: "der", plural: "Gäste", tr: { ar: "الضيف", fr: "l'invité", en: "the guest" }, example: { de: "Wir haben heute Abend Gäste.", ar: "لدينا الليلة ضيوف.", fr: "Nous avons des invités ce soir.", en: "We have guests this evening." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Gewürz", article: "das", plural: "Gewürze", tr: { ar: "التابل / البهار", fr: "l'épice", en: "the spice" }, example: { de: "Welche Gewürze brauchst du?", ar: "أيّ توابل تحتاج؟", fr: "De quelles épices as-tu besoin ?", en: "Which spices do you need?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Salz", article: "das", plural: "—", tr: { ar: "الملح", fr: "le sel", en: "salt" }, example: { de: "Gibst du mir bitte das Salz?", ar: "هل تعطيني الملح من فضلك؟", fr: "Tu me passes le sel, s'il te plaît ?", en: "Could you pass me the salt?" }, category: { ar: "تابل", fr: "épice", en: "spice" } },
    { de: "Pfeffer", article: "der", plural: "—", tr: { ar: "الفلفل", fr: "le poivre", en: "pepper" }, example: { de: "Die Suppe braucht mehr Pfeffer.", ar: "الحساء يحتاج فلفلاً أكثر.", fr: "La soupe a besoin de plus de poivre.", en: "The soup needs more pepper." }, category: { ar: "تابل", fr: "épice", en: "spice" } },
    { de: "Zucker", article: "der", plural: "—", tr: { ar: "السكّر", fr: "le sucre", en: "sugar" }, example: { de: "Nimmst du Zucker in den Kaffee?", ar: "هل تضع سكّراً في القهوة؟", fr: "Tu mets du sucre dans le café ?", en: "Do you take sugar in your coffee?" }, category: { ar: "تابل", fr: "épice", en: "spice" } },
    { de: "Gabel", article: "die", plural: "Gabeln", tr: { ar: "الشوكة", fr: "la fourchette", en: "the fork" }, example: { de: "Die Gabel liegt links.", ar: "الشوكة على اليسار.", fr: "La fourchette est à gauche.", en: "The fork is on the left." }, category: { ar: "أدوات مائدة", fr: "couvert", en: "cutlery" } },
    { de: "Messer", article: "das", plural: "Messer", tr: { ar: "السكّين", fr: "le couteau", en: "the knife" }, example: { de: "Gibst du mir das Messer?", ar: "هل تعطيني السكّين؟", fr: "Tu me passes le couteau ?", en: "Could you pass me the knife?" }, category: { ar: "أدوات مائدة", fr: "couvert", en: "cutlery" } },
    { de: "Löffel", article: "der", plural: "Löffel", tr: { ar: "الملعقة", fr: "la cuillère", en: "the spoon" }, example: { de: "Für die Suppe braucht man einen Löffel.", ar: "للحساء نحتاج ملعقة.", fr: "Pour la soupe, il faut une cuillère.", en: "You need a spoon for the soup." }, category: { ar: "أدوات مائدة", fr: "couvert", en: "cutlery" } },
    { de: "Teller", article: "der", plural: "Teller", tr: { ar: "الطبق", fr: "l'assiette", en: "the plate" }, example: { de: "Stell die Teller auf den Tisch.", ar: "ضع الأطباق على الطاولة.", fr: "Mets les assiettes sur la table.", en: "Put the plates on the table." }, category: { ar: "أواني", fr: "vaisselle", en: "crockery" } },
    { de: "Glas", article: "das", plural: "Gläser", tr: { ar: "الكوب الزجاجي", fr: "le verre", en: "the glass" }, example: { de: "Ich hole noch ein Glas.", ar: "سأُحضر كوباً آخر.", fr: "Je vais chercher un verre de plus.", en: "I'll get another glass." }, category: { ar: "أواني", fr: "vaisselle", en: "crockery" } },
    { de: "Tasse", article: "die", plural: "Tassen", tr: { ar: "الفنجان", fr: "la tasse", en: "the cup" }, example: { de: "Möchtest du eine Tasse Tee?", ar: "أتريد فنجان شاي؟", fr: "Veux-tu une tasse de thé ?", en: "Would you like a cup of tea?" }, category: { ar: "أواني", fr: "vaisselle", en: "crockery" } },
    { de: "Schüssel", article: "die", plural: "Schüsseln", tr: { ar: "الوعاء / السلطانية", fr: "le saladier / le bol", en: "the bowl" }, example: { de: "Der Salat ist in der Schüssel.", ar: "السلطة في الوعاء.", fr: "La salade est dans le saladier.", en: "The salad is in the bowl." }, category: { ar: "أواني", fr: "vaisselle", en: "crockery" } },
    { de: "süß", tr: { ar: "حلو", fr: "sucré", en: "sweet" }, example: { de: "Der Nachtisch ist sehr süß.", ar: "الحلوى حلوة جدّاً.", fr: "Le dessert est très sucré.", en: "The dessert is very sweet." }, category: { ar: "مذاق", fr: "saveur", en: "taste" } },
    { de: "salzig", tr: { ar: "مالح", fr: "salé", en: "salty" }, example: { de: "Die Suppe ist zu salzig.", ar: "الحساء مالح جدّاً.", fr: "La soupe est trop salée.", en: "The soup is too salty." }, category: { ar: "مذاق", fr: "saveur", en: "taste" } },
    { de: "sauer", tr: { ar: "حامض", fr: "acide / aigre", en: "sour" }, example: { de: "Die Zitrone ist sauer.", ar: "الليمون حامض.", fr: "Le citron est acide.", en: "The lemon is sour." }, category: { ar: "مذاق", fr: "saveur", en: "taste" } },
    { de: "scharf", tr: { ar: "حارّ (توابل)", fr: "épicé / piquant", en: "spicy" }, example: { de: "Ich mag das Essen scharf.", ar: "أحبّ الطعام حارّاً.", fr: "J'aime la nourriture épicée.", en: "I like the food spicy." }, category: { ar: "مذاق", fr: "saveur", en: "taste" } },
    { de: "mitbringen", tr: { ar: "يُحضر معه", fr: "apporter", en: "to bring along" }, example: { de: "Ich bringe dir einen Kuchen mit.", ar: "سأُحضر لك كعكة.", fr: "Je t'apporte un gâteau.", en: "I'll bring you a cake." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "empfehlen", tr: { ar: "يوصي / ينصح بـ", fr: "recommander", en: "to recommend" }, example: { de: "Ich empfehle dir den Nachtisch.", ar: "أنصحك بالحلوى.", fr: "Je te recommande le dessert.", en: "I recommend the dessert to you." }, category: { ar: "فعل + Dat+Akk", fr: "verbe + datif+acc.", en: "verb + dat.+acc." } },
    { de: "schenken", tr: { ar: "يُهدي", fr: "offrir", en: "to give (a gift)" }, example: { de: "Wir schenken den Gastgebern Blumen.", ar: "نُهدي المضيفين أزهاراً.", fr: "Nous offrons des fleurs aux hôtes.", en: "We give the hosts flowers." }, category: { ar: "فعل + Dat+Akk", fr: "verbe + datif+acc.", en: "verb + dat.+acc." } },
    { de: "reichen", tr: { ar: "يناول / يمرّر", fr: "passer / tendre", en: "to pass" }, example: { de: "Reichst du mir bitte das Brot?", ar: "هل تناولني الخبز من فضلك؟", fr: "Tu me passes le pain, s'il te plaît ?", en: "Could you pass me the bread?" }, category: { ar: "فعل + Dat+Akk", fr: "verbe + datif+acc.", en: "verb + dat.+acc." } },
  ],
  grammatik: [
    {
      title: { ar: "أفعال تأخذ مفعولين: Dativ (لِمَن؟) + Akkusativ (ماذا؟)", fr: "Verbes à double complément : datif (à qui ?) + accusatif (quoi ?)", en: "Verbs with two objects: dative (to whom?) + accusative (what?)" },
      explanation: {
        ar: "أفعال كثيرة تأخذ مفعولاً في الـ Dativ (الشخص) ومفعولاً في الـ Akkusativ (الشيء): geben, schenken, bringen, zeigen, empfehlen, reichen. نسأل: wem? (Dativ) وwas? (Akkusativ). مثال: «Ich gebe dem Gast (Dat) einen Teller (Akk)».",
        fr: "Beaucoup de verbes régissent un datif (la personne) et un accusatif (la chose) : geben, schenken, bringen, zeigen, empfehlen, reichen. Questions : wem ? (datif) et was ? (accusatif). Ex. : « Ich gebe dem Gast (dat.) einen Teller (acc.) ».",
        en: "Many verbs take a dative (the person) and an accusative (the thing): geben, schenken, bringen, zeigen, empfehlen, reichen. Ask: wem? (dative) and was? (accusative). E.g.: “Ich gebe dem Gast (dat.) einen Teller (acc.)”.",
      },
      table: {
        headers: ["Verb", "wem? (Dativ)", "was? (Akkusativ)"],
        rows: [
          ["geben", "dem Kind", "den Löffel"],
          ["schenken", "der Gastgeberin", "Blumen"],
          ["empfehlen", "dem Gast", "den Nachtisch"],
        ],
      },
      examples: [
        { de: "Ich schenke der Gastgeberin eine Flasche Wein.", ar: "أُهدي المضيفة زجاجة نبيذ.", fr: "J'offre à l'hôtesse une bouteille de vin.", en: "I give the hostess a bottle of wine." },
        { de: "Reichst du mir bitte das Salz?", ar: "هل تناولني الملح من فضلك؟", fr: "Tu me passes le sel, s'il te plaît ?", en: "Could you pass me the salt?" },
      ],
      mistakes: [
        { wrong: "Ich gebe den Gast einen Teller.", right: "Ich gebe dem Gast einen Teller.", note: { ar: "الشخص في الـ Dativ: dem Gast.", fr: "La personne au datif : dem Gast.", en: "The person is dative: dem Gast." } },
      ],
    },
    {
      title: { ar: "الترتيب مع اسمين: Dativ قبل Akkusativ", fr: "Ordre avec deux noms : datif avant accusatif", en: "Order with two nouns: dative before accusative" },
      explanation: {
        ar: "عندما يكون المفعولان اسمين، يأتي الـ Dativ قبل الـ Akkusativ: «Ich gebe dem Gast den Teller». (شخص ثمّ شيء.)",
        fr: "Quand les deux compléments sont des noms, le datif précède l'accusatif : « Ich gebe dem Gast den Teller » (la personne puis la chose).",
        en: "When both objects are nouns, the dative comes before the accusative: “Ich gebe dem Gast den Teller” (person then thing).",
      },
      table: {
        headers: ["Subjekt + Verb", "Dativ (Nomen)", "Akkusativ (Nomen)"],
        rows: [
          ["Ich bringe", "dem Gastgeber", "einen Kuchen."],
          ["Sie zeigt", "den Gästen", "die Wohnung."],
        ],
      },
      examples: [
        { de: "Der Kellner empfiehlt den Gästen das Tagesmenü.", ar: "يوصي النادل الضيوف بقائمة اليوم.", fr: "Le serveur recommande aux clients le menu du jour.", en: "The waiter recommends the guests the daily menu." },
        { de: "Ich bringe meiner Freundin einen Kuchen mit.", ar: "أُحضر لصديقتي كعكة.", fr: "J'apporte un gâteau à mon amie.", en: "I bring my friend a cake." },
      ],
      mistakes: [
        { wrong: "Ich gebe den Teller dem Gast.", right: "Ich gebe dem Gast den Teller.", note: { ar: "اسمان: Dativ قبل Akkusativ.", fr: "Deux noms : datif avant accusatif.", en: "Two nouns: dative before accusative." } },
      ],
    },
    {
      title: { ar: "الترتيب مع الضمائر: Akkusativ-Pronomen أوّلاً", fr: "Ordre avec pronoms : pronom accusatif d'abord", en: "Order with pronouns: accusative pronoun first" },
      explanation: {
        ar: "إذا كان أحد المفعولين ضميراً، يأتي الضمير قبل الاسم. وإذا كان الاثنان ضميرين، يأتي ضمير الـ Akkusativ قبل ضمير الـ Dativ: «Ich gebe es dir». (عكس قاعدة الاسمين.)",
        fr: "Si un complément est un pronom, il précède le nom. Si les deux sont des pronoms, le pronom accusatif précède le datif : « Ich gebe es dir » (l'inverse de la règle des noms).",
        en: "If one object is a pronoun, the pronoun comes before the noun. If both are pronouns, the accusative pronoun comes before the dative: “Ich gebe es dir” (the opposite of the noun rule).",
      },
      table: {
        headers: ["Fall", "Beispiel"],
        rows: [
          ["Pronomen + Nomen", "Ich gebe ihm den Teller."],
          ["Pronomen + Nomen", "Ich gebe es dem Gast."],
          ["Pronomen + Pronomen", "Ich gebe es ihm. (Akk vor Dat)"],
        ],
      },
      examples: [
        { de: "Hast du den Wein? – Ja, ich bringe ihn dir gleich.", ar: "هل لديك النبيذ؟ – نعم، سأُحضره لك حالاً.", fr: "Tu as le vin ? – Oui, je te l'apporte tout de suite.", en: "Do you have the wine? – Yes, I'll bring it to you right away." },
        { de: "Das Rezept ist super – ich schicke es dir.", ar: "الوصفة رائعة — سأُرسلها لك.", fr: "La recette est super – je te l'envoie.", en: "The recipe is great – I'll send it to you." },
      ],
      mistakes: [
        { wrong: "Ich gebe dir es.", right: "Ich gebe es dir.", note: { ar: "ضميران: Akkusativ (es) قبل Dativ (dir).", fr: "Deux pronoms : accusatif (es) avant datif (dir).", en: "Two pronouns: accusative (es) before dative (dir)." } },
      ],
    },
  ],
  redemittel: [
    { de: "Schön, dass du da bist! / Herzlich willkommen!", tr: { ar: "جميل أنّك هنا! / أهلاً وسهلاً!", fr: "Content que tu sois là ! / Bienvenue !", en: "Nice that you're here! / Welcome!" } },
    { de: "Komm rein! Mach es dir gemütlich.", tr: { ar: "تفضّل بالدخول! اجعل نفسك مرتاحاً.", fr: "Entre ! Mets-toi à l'aise.", en: "Come in! Make yourself comfortable." } },
    { de: "Kann ich dir etwas zu trinken anbieten?", tr: { ar: "هل أقدّم لك شيئاً للشرب؟", fr: "Puis-je t'offrir quelque chose à boire ?", en: "Can I offer you something to drink?" } },
    { de: "Reichst du mir bitte das Salz / den Pfeffer?", tr: { ar: "هل تناولني الملح / الفلفل من فضلك؟", fr: "Tu me passes le sel / le poivre ?", en: "Could you pass me the salt / pepper?" } },
    { de: "Das schmeckt wirklich lecker!", tr: { ar: "طعمه لذيذ حقّاً!", fr: "C'est vraiment délicieux !", en: "This tastes really delicious!" } },
    { de: "Danke für die Einladung. Ich bringe euch etwas mit.", tr: { ar: "شكراً على الدعوة. سأُحضر لكم شيئاً.", fr: "Merci pour l'invitation. Je vous apporte quelque chose.", en: "Thanks for the invitation. I'll bring you something." } },
  ],
  dialog: [
    { speaker: "Katja", de: "Hallo Samir, schön, dass du da bist! Komm rein.", tr: { ar: "مرحباً سمير، جميل أنّك هنا! تفضّل بالدخول.", fr: "Salut Samir, content que tu sois là ! Entre.", en: "Hi Samir, nice that you're here! Come in." } },
    { speaker: "Samir", de: "Danke für die Einladung! Ich habe euch einen Kuchen mitgebracht.", tr: { ar: "شكراً على الدعوة! أحضرت لكم كعكة.", fr: "Merci pour l'invitation ! Je vous ai apporté un gâteau.", en: "Thanks for the invitation! I brought you a cake." } },
    { speaker: "Katja", de: "Wie lieb! Den stelle ich gleich in die Küche. Möchtest du etwas trinken?", tr: { ar: "ما ألطفك! سأضعها حالاً في المطبخ. أتريد شيئاً للشرب؟", fr: "Comme c'est gentil ! Je le mets tout de suite à la cuisine. Tu veux boire quelque chose ?", en: "How kind! I'll put it in the kitchen. Would you like a drink?" } },
    { speaker: "Samir", de: "Gern ein Wasser. Kann ich dir in der Küche helfen?", tr: { ar: "ماء من فضلك. هل أساعدك في المطبخ؟", fr: "Un verre d'eau, volontiers. Je peux t'aider en cuisine ?", en: "A water, please. Can I help you in the kitchen?" } },
    { speaker: "Katja", de: "Ja, reichst du mir bitte die Teller und die Gabeln?", tr: { ar: "نعم، هل تناولني الأطباق والشوك من فضلك؟", fr: "Oui, tu me passes les assiettes et les fourchettes ?", en: "Yes, could you pass me the plates and forks?" } },
    { speaker: "Samir", de: "Klar, ich gebe sie dir. Und das Essen riecht schon super!", tr: { ar: "طبعاً، سأناولها لك. والطعام رائحته رائعة بالفعل!", fr: "Bien sûr, je te les donne. Et ça sent déjà super bon !", en: "Sure, I'll give them to you. And the food already smells great!" } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Gastgeberin", de: "Guten Abend und herzlich willkommen! Schön, dass ihr alle da seid.", tr: { ar: "مساء الخير وأهلاً وسهلاً! جميل أنّكم جميعاً هنا.", fr: "Bonsoir et bienvenue ! Content que vous soyez tous là.", en: "Good evening and welcome! Nice that you're all here." } },
      { speaker: "Gast", de: "Vielen Dank! Wir haben dir eine Flasche Wein mitgebracht.", tr: { ar: "شكراً جزيلاً! أحضرنا لك زجاجة نبيذ.", fr: "Merci beaucoup ! Nous t'avons apporté une bouteille de vin.", en: "Thank you! We brought you a bottle of wine." } },
      { speaker: "Gastgeberin", de: "Oh, wie nett! Setzt euch bitte. Das Essen ist gleich fertig.", tr: { ar: "آه، ما ألطفكم! تفضّلوا بالجلوس. الطعام سيجهز حالاً.", fr: "Oh, comme c'est gentil ! Asseyez-vous. Le repas est bientôt prêt.", en: "Oh, how nice! Please sit down. The food is almost ready." } },
      { speaker: "Gast", de: "Es riecht wunderbar. Was hast du gekocht?", tr: { ar: "الرائحة رائعة. ماذا طبخت؟", fr: "Ça sent merveilleusement bon. Qu'as-tu cuisiné ?", en: "It smells wonderful. What did you cook?" } },
    ],
    questions: [
      { q: { de: "Was bringt der Gast mit?", ar: "ماذا يُحضر الضيف؟", fr: "Qu'apporte l'invité ?", en: "What does the guest bring?" }, a: { de: "Eine Flasche Wein.", ar: "زجاجة نبيذ.", fr: "Une bouteille de vin.", en: "A bottle of wine." } },
      { q: { de: "Was sagt die Gastgeberin zur Begrüßung?", ar: "ماذا تقول المضيفة للترحيب؟", fr: "Que dit l'hôtesse pour accueillir ?", en: "What does the host say to welcome them?" }, a: { de: "Schön, dass ihr da seid.", ar: "جميل أنّكم هنا.", fr: "Content que vous soyez là.", en: "Nice that you're here." } },
    ],
    speaking: [
      { de: "Begrüßen Sie einen Gast und bieten Sie etwas an.", ar: "رحّب بضيف وقدّم له شيئاً.", fr: "Accueillez un invité et offrez-lui quelque chose.", en: "Welcome a guest and offer something." },
      { de: "Bitten Sie höflich: „Reichst du mir bitte …?“", ar: "اطلب بأدب: «هل تناولني …؟».", fr: "Demandez poliment : « Tu me passes… ? ».", en: "Ask politely: “Could you pass me …?”" },
    ],
  },
  lesenSchreiben: {
    text: "Am Samstag hatten wir Freunde zum Essen eingeladen. Ich habe schon am Nachmittag angefangen zu kochen. Zuerst habe ich den Tisch gedeckt: Teller, Gläser, Gabeln, Messer und Löffel für alle. Unsere Gäste haben uns Blumen und eine Flasche Wein mitgebracht – wie lieb! Das Essen war ein großer Erfolg, nur die Suppe war ein bisschen zu salzig. Zum Nachtisch gab es einen süßen Kuchen. Ein Gast hat mir sogar das Rezept abgefragt, und ich habe es ihm gern gegeben. Es war ein wirklich schöner Abend.",
    textTr: {
      ar: "يوم السبت دعونا أصدقاء للعشاء. بدأت الطبخ منذ العصر. أوّلاً جهّزت الطاولة: أطباق وأكواب وشوك وسكاكين وملاعق للجميع. أحضر لنا ضيوفنا أزهاراً وزجاجة نبيذ — ما ألطفهم! كان الطعام نجاحاً كبيراً، فقط الحساء كان مالحاً قليلاً. للحلوى كانت هناك كعكة حلوة. سألني أحد الضيوف حتى عن الوصفة، وأعطيته إيّاها بسرور. كانت أمسية جميلة حقّاً.",
      fr: "Samedi, nous avions invité des amis à dîner. J'ai commencé à cuisiner dès l'après-midi. D'abord, j'ai mis la table : assiettes, verres, fourchettes, couteaux et cuillères pour tout le monde. Nos invités nous ont apporté des fleurs et une bouteille de vin – comme c'est gentil ! Le repas a été un grand succès, seule la soupe était un peu trop salée. Au dessert, il y avait un gâteau sucré. Un invité m'a même demandé la recette, et je la lui ai donnée volontiers. C'était vraiment une belle soirée.",
      en: "On Saturday we had invited friends over for dinner. I started cooking in the afternoon. First I set the table: plates, glasses, forks, knives and spoons for everyone. Our guests brought us flowers and a bottle of wine – how kind! The meal was a great success, only the soup was a little too salty. For dessert there was a sweet cake. One guest even asked me for the recipe, and I gladly gave it to him. It was a really lovely evening.",
    },
    questions: [
      { q: { de: "Was haben die Gäste mitgebracht?", ar: "ماذا أحضر الضيوف؟", fr: "Qu'ont apporté les invités ?", en: "What did the guests bring?" }, a: { de: "Blumen und eine Flasche Wein.", ar: "أزهاراً وزجاجة نبيذ.", fr: "Des fleurs et une bouteille de vin.", en: "Flowers and a bottle of wine." } },
      { q: { de: "Was war ein bisschen zu salzig?", ar: "ما الذي كان مالحاً قليلاً؟", fr: "Qu'est-ce qui était un peu trop salé ?", en: "What was a little too salty?" }, a: { de: "Die Suppe.", ar: "الحساء.", fr: "La soupe.", en: "The soup." } },
    ],
    writingPrompt: { ar: "اكتب عن أمسية دعوت فيها ضيوفاً (أفعال Dat+Akk: geben/bringen/schenken).", fr: "Écrivez sur une soirée où vous avez reçu des invités (verbes dat.+acc. : geben/bringen/schenken).", en: "Write about an evening you hosted guests (dat.+acc. verbs: geben/bringen/schenken)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الدعوة واستقبال الضيوف، وأفعال المفعولين Dativ+Akkusativ وترتيبهما، ومفردات المائدة والمذاقات.",
      fr: "Vous avez appris à inviter et accueillir, les verbes à datif + accusatif et leur ordre, le vocabulaire de la table et les saveurs.",
      en: "You learned to invite and host, verbs with dative + accusative and their order, and table/taste vocabulary.",
    },
    vocab: ["die Einladung / der Gast / der Gastgeber", "das Gewürz / das Salz / der Pfeffer / der Zucker", "die Gabel / das Messer / der Löffel / der Teller / das Glas", "süß / salzig / sauer / scharf", "geben / bringen / schenken / empfehlen / reichen"],
    grammar: [
      { ar: "أفعال + Dativ (wem?) + Akkusativ (was?)", fr: "verbes + datif (wem ?) + accusatif (was ?)", en: "verbs + dative (wem?) + accusative (was?)" },
      { ar: "اسمان: Dativ قبل Akkusativ", fr: "deux noms : datif avant accusatif", en: "two nouns: dative before accusative" },
      { ar: "ضميران: Akkusativ قبل Dativ (es dir)", fr: "deux pronoms : accusatif avant datif (es dir)", en: "two pronouns: accusative before dative (es dir)" },
    ],
    expressions: ["Schön, dass du da bist!", "Reichst du mir bitte …?", "Danke für die Einladung."],
  },
  wiederholung: {
    overview: {
      ar: "راجع أفعال المفعولين وترتيب Dativ/Akkusativ (أسماء وضمائر)، وتدرّب على حوار دعوة.",
      fr: "Révisez les verbes à double complément et l'ordre datif/accusatif (noms et pronoms) ; jouez une invitation.",
      en: "Review two-object verbs and dative/accusative order (nouns and pronouns); role-play an invitation.",
    },
    points: [
      { de: "Ich gebe dem Gast den Teller.", ar: "اسمان: Dativ قبل Akkusativ.", fr: "deux noms : datif avant accusatif.", en: "two nouns: dative before accusative." },
      { de: "Ich gebe es dir.", ar: "ضميران: Akkusativ قبل Dativ.", fr: "deux pronoms : accusatif avant datif.", en: "two pronouns: accusative before dative." },
      { de: "Reichst du mir das Salz?", ar: "ضمير + اسم.", fr: "pronom + nom.", en: "pronoun + noun." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر ترتيب الاسمين الصحيح.", fr: "Choisissez le bon ordre (deux noms).", en: "Choose the correct order (two nouns)." }, question: "Ich bringe ___", options: ["dem Gast den Kuchen.", "den Kuchen dem Gast.", "der Gast den Kuchen."], correct: 0 },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر ترتيب الضميرين الصحيح.", fr: "Choisissez le bon ordre (deux pronoms).", en: "Choose the correct order (two pronouns)." }, question: "Hast du das Rezept? – Ja, ich gebe ___", options: ["es dir.", "dir es.", "dich es."], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق أداة المائدة مع ترجمتها.", fr: "Associez le couvert à sa traduction.", en: "Match the cutlery to its translation." },
      pairs: [
        { de: "die Gabel", tr: { ar: "الشوكة", fr: "la fourchette", en: "the fork" } },
        { de: "das Messer", tr: { ar: "السكّين", fr: "le couteau", en: "the knife" } },
        { de: "der Löffel", tr: { ar: "الملعقة", fr: "la cuillère", en: "the spoon" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل أداة الـ Dativ (الشخص).", fr: "Complétez l'article datif (la personne).", en: "Fill in the dative article (the person)." }, question: "Ich schenke ___ Gastgeberin Blumen. (die)", answer: "der" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر الجملة الصحيحة (اسمان).", fr: "Choisissez la phrase correcte (deux noms).", en: "Choose the correct sentence (two nouns)." }, question: "richtig:", options: ["Ich gebe dem Kind den Löffel.", "Ich gebe den Löffel dem Kind das.", "Ich gebe das Kind den Löffel."], correct: 0 },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الترتيب الصحيح (ضميران).", fr: "Choisissez le bon ordre (deux pronoms).", en: "Choose the correct order (two pronouns)." }, question: "Ich schicke ___", options: ["es dir.", "dir es.", "es dich."], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "أكمل فعل التقديم للضيف (أنصحك بـ).", fr: "Complétez le verbe (je te recommande).", en: "Fill in the verb (I recommend to you)." }, question: "Ich ___ dir den Nachtisch. (empfehlen)", answer: "empfehle" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «salzig»؟", fr: "Que signifie « salzig » ?", en: "What does “salzig” mean?" }, question: "salzig", options: ["مالح / salé / salty", "حلو / sucré / sweet", "حامض / acide / sour"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «der Teller»؟", fr: "Que signifie « der Teller » ?", en: "What does “der Teller” mean?" }, question: "der Teller", options: ["الطبق / l'assiette / the plate", "الكوب / le verre / the glass", "الوعاء / le bol / the bowl"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.2 · Lektion 14 — „Moment, ich helfe Ihnen.“ (Wohnen)               */
/* Grammatik: Adjektivdeklination nach definitem Artikel                   */
/* ===================================================================== */

const L14: LessonContent = {
  lernziele: [
    { ar: "وصف البيت والأثاث وتقديم المساعدة.", fr: "Décrire le logement et les meubles, proposer son aide.", en: "Describe the home and furniture, and offer help." },
    { ar: "صرف الصفة بعد أداة التعريف (Nominativ/Akkusativ/Dativ).", fr: "Décliner l'adjectif après l'article défini (nom./acc./dat.).", en: "Decline the adjective after the definite article (nom./acc./dat.)." },
    { ar: "تسمية الغرف والأثاث وكلّ ما يتعلّق بالبيت.", fr: "Nommer les pièces, les meubles et tout ce qui touche à la maison.", en: "Name rooms, furniture and everything around the house." },
    { ar: "طلب المساعدة وعرضها بأدب.", fr: "Demander et offrir de l'aide poliment.", en: "Ask for and offer help politely." },
  ],
  wortschatz: [
    { de: "Wohnung", article: "die", plural: "Wohnungen", tr: { ar: "الشقّة", fr: "l'appartement", en: "the flat" }, example: { de: "Die neue Wohnung ist hell.", ar: "الشقّة الجديدة مضيئة.", fr: "Le nouvel appartement est lumineux.", en: "The new flat is bright." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Zimmer", article: "das", plural: "Zimmer", tr: { ar: "الغرفة", fr: "la pièce / la chambre", en: "the room" }, example: { de: "Das große Zimmer ist das Wohnzimmer.", ar: "الغرفة الكبيرة هي غرفة الجلوس.", fr: "La grande pièce est le salon.", en: "The big room is the living room." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Küche", article: "die", plural: "Küchen", tr: { ar: "المطبخ", fr: "la cuisine", en: "the kitchen" }, example: { de: "Die moderne Küche ist praktisch.", ar: "المطبخ العصري عملي.", fr: "La cuisine moderne est pratique.", en: "The modern kitchen is practical." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Möbel", article: "die", plural: "Möbel", tr: { ar: "الأثاث", fr: "les meubles", en: "the furniture" }, example: { de: "Die alten Möbel sind schwer.", ar: "الأثاث القديم ثقيل.", fr: "Les vieux meubles sont lourds.", en: "The old furniture is heavy." }, category: { ar: "اسم (جمع)", fr: "nom (pluriel)", en: "noun (plural)" } },
    { de: "Schrank", article: "der", plural: "Schränke", tr: { ar: "الخزانة", fr: "l'armoire", en: "the cupboard / wardrobe" }, example: { de: "Der große Schrank steht im Schlafzimmer.", ar: "الخزانة الكبيرة في غرفة النوم.", fr: "La grande armoire est dans la chambre.", en: "The big wardrobe is in the bedroom." }, category: { ar: "أثاث", fr: "meuble", en: "furniture" } },
    { de: "Sofa", article: "das", plural: "Sofas", tr: { ar: "الأريكة", fr: "le canapé", en: "the sofa" }, example: { de: "Das bequeme Sofa ist neu.", ar: "الأريكة المريحة جديدة.", fr: "Le canapé confortable est neuf.", en: "The comfortable sofa is new." }, category: { ar: "أثاث", fr: "meuble", en: "furniture" } },
    { de: "Lampe", article: "die", plural: "Lampen", tr: { ar: "المصباح", fr: "la lampe", en: "the lamp" }, example: { de: "Die kleine Lampe steht auf dem Tisch.", ar: "المصباح الصغير على الطاولة.", fr: "La petite lampe est sur la table.", en: "The small lamp is on the table." }, category: { ar: "أثاث", fr: "meuble", en: "furniture" } },
    { de: "Teppich", article: "der", plural: "Teppiche", tr: { ar: "السجّادة", fr: "le tapis", en: "the carpet" }, example: { de: "Der bunte Teppich gefällt mir.", ar: "السجّادة الملوّنة تعجبني.", fr: "Le tapis coloré me plaît.", en: "I like the colourful carpet." }, category: { ar: "أثاث", fr: "meuble", en: "furniture" } },
    { de: "Balkon", article: "der", plural: "Balkone", tr: { ar: "الشرفة / البلكون", fr: "le balcon", en: "the balcony" }, example: { de: "Der sonnige Balkon ist groß.", ar: "الشرفة المشمسة كبيرة.", fr: "Le balcon ensoleillé est grand.", en: "The sunny balcony is big." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Keller", article: "der", plural: "Keller", tr: { ar: "القبو", fr: "la cave", en: "the cellar" }, example: { de: "Im dunklen Keller ist es kühl.", ar: "في القبو المظلم الجوّ بارد.", fr: "Dans la cave sombre, il fait frais.", en: "It's cool in the dark cellar." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Miete", article: "die", plural: "Mieten", tr: { ar: "الإيجار", fr: "le loyer", en: "the rent" }, example: { de: "Die Miete ist leider hoch.", ar: "الإيجار للأسف مرتفع.", fr: "Le loyer est malheureusement élevé.", en: "The rent is unfortunately high." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Nachbar", article: "der", plural: "Nachbarn", tr: { ar: "الجار", fr: "le voisin", en: "the neighbour" }, example: { de: "Der nette Nachbar hilft uns.", ar: "الجار اللطيف يساعدنا.", fr: "Le voisin sympathique nous aide.", en: "The nice neighbour helps us." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "umziehen", tr: { ar: "ينتقل (سكناً)", fr: "déménager", en: "to move house" }, example: { de: "Wir ziehen nächste Woche um.", ar: "ننتقل الأسبوع القادم.", fr: "Nous déménageons la semaine prochaine.", en: "We're moving next week." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "aufbauen", tr: { ar: "يركّب / يبني", fr: "monter / assembler", en: "to assemble" }, example: { de: "Ich baue den neuen Schrank auf.", ar: "أركّب الخزانة الجديدة.", fr: "Je monte la nouvelle armoire.", en: "I'm assembling the new wardrobe." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "tragen", tr: { ar: "يحمل", fr: "porter", en: "to carry" }, example: { de: "Kannst du das schwere Sofa tragen?", ar: "هل يمكنك حمل الأريكة الثقيلة؟", fr: "Peux-tu porter le canapé lourd ?", en: "Can you carry the heavy sofa?" }, category: { ar: "فعل قويّ", fr: "verbe fort", en: "strong verb" } },
    { de: "hell", tr: { ar: "مضيء / فاتح", fr: "clair / lumineux", en: "bright" }, example: { de: "Das helle Zimmer ist schön.", ar: "الغرفة المضيئة جميلة.", fr: "La pièce lumineuse est belle.", en: "The bright room is nice." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "gemütlich", tr: { ar: "مريح / دافئ الأجواء", fr: "confortable / cosy", en: "cosy" }, example: { de: "Das gemütliche Wohnzimmer gefällt mir.", ar: "غرفة الجلوس المريحة تعجبني.", fr: "Le salon cosy me plaît.", en: "I like the cosy living room." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "praktisch", tr: { ar: "عملي", fr: "pratique", en: "practical" }, example: { de: "Die praktische Küche ist klein, aber gut.", ar: "المطبخ العملي صغير لكنه جيّد.", fr: "La cuisine pratique est petite mais bien.", en: "The practical kitchen is small but good." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "schwer", tr: { ar: "ثقيل", fr: "lourd", en: "heavy" }, example: { de: "Der schwere Tisch ist aus Holz.", ar: "الطاولة الثقيلة من خشب.", fr: "La table lourde est en bois.", en: "The heavy table is made of wood." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "der Umzug", tr: { ar: "الانتقال", fr: "le déménagement", en: "the move" }, example: { de: "Der Umzug war anstrengend.", ar: "كان الانتقال مُجهِداً.", fr: "Le déménagement était fatigant.", en: "The move was exhausting." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "der Vermieter", tr: { ar: "المالك / المؤجّر", fr: "le propriétaire (bailleur)", en: "the landlord" }, example: { de: "Der Vermieter wohnt im Erdgeschoss.", ar: "المالك يسكن في الطابق الأرضي.", fr: "Le propriétaire habite au rez-de-chaussée.", en: "The landlord lives on the ground floor." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
  ],
  grammatik: [
    {
      title: { ar: "صرف الصفة بعد أداة التعريف — Nominativ", fr: "Déclinaison de l'adjectif après l'article défini — nominatif", en: "Adjective after the definite article — nominative" },
      explanation: {
        ar: "بعد أداة التعريف (der/die/das) تأخذ الصفة في الـ Nominativ النهاية -e للمفرد، و-en للجمع: der helle Raum، die neue Lampe، das große Zimmer، die alten Möbel. (الأداة تحمل علامة الجنس، فالصفة تأخذ نهاية «ضعيفة».)",
        fr: "Après l'article défini (der/die/das), l'adjectif prend au nominatif -e au singulier et -en au pluriel : der helle Raum, die neue Lampe, das große Zimmer, die alten Möbel. (L'article porte la marque du genre ; l'adjectif prend donc une terminaison « faible ».)",
        en: "After the definite article (der/die/das), the adjective takes -e in the singular and -en in the plural in the nominative: der helle Raum, die neue Lampe, das große Zimmer, die alten Möbel. (The article shows the gender, so the adjective takes a “weak” ending.)",
      },
      table: {
        headers: ["Genus", "Nominativ"],
        rows: [
          ["maskulin", "der große Schrank"],
          ["feminin", "die neue Lampe"],
          ["neutrum", "das helle Zimmer"],
          ["Plural", "die alten Möbel"],
        ],
      },
      examples: [
        { de: "Die moderne Küche gefällt mir sehr.", ar: "المطبخ العصري يعجبني كثيراً.", fr: "La cuisine moderne me plaît beaucoup.", en: "I really like the modern kitchen." },
        { de: "Das gemütliche Wohnzimmer hat einen Balkon.", ar: "غرفة الجلوس المريحة لها شرفة.", fr: "Le salon cosy a un balcon.", en: "The cosy living room has a balcony." },
      ],
      mistakes: [
        { wrong: "der große Schrank → der großer Schrank", right: "der große Schrank", note: { ar: "بعد der في Nominativ النهاية -e.", fr: "Après der au nominatif : -e.", en: "After der in the nominative: -e." } },
      ],
    },
    {
      title: { ar: "صرف الصفة بعد أداة التعريف — Akkusativ", fr: "Déclinaison après l'article défini — accusatif", en: "Adjective after the definite article — accusative" },
      explanation: {
        ar: "في الـ Akkusativ يتغيّر المذكّر فقط: der→den والصفة تأخذ -en: «Ich sehe den großen Schrank». المؤنّث والمحايد والجمع كما في الـ Nominativ (die neue Lampe، das helle Zimmer، die alten Möbel).",
        fr: "À l'accusatif, seul le masculin change : der→den et l'adjectif prend -en : « Ich sehe den großen Schrank ». Féminin, neutre et pluriel comme au nominatif.",
        en: "In the accusative only the masculine changes: der→den and the adjective takes -en: “Ich sehe den großen Schrank”. Feminine, neuter and plural as in the nominative.",
      },
      table: {
        headers: ["Genus", "Akkusativ"],
        rows: [
          ["maskulin", "den großen Schrank"],
          ["feminin", "die neue Lampe"],
          ["neutrum", "das helle Zimmer"],
          ["Plural", "die alten Möbel"],
        ],
      },
      examples: [
        { de: "Wir stellen den großen Tisch in die Küche.", ar: "نضع الطاولة الكبيرة في المطبخ.", fr: "Nous mettons la grande table dans la cuisine.", en: "We put the big table in the kitchen." },
        { de: "Ich mag das bequeme Sofa.", ar: "أحبّ الأريكة المريحة.", fr: "J'aime le canapé confortable.", en: "I like the comfortable sofa." },
      ],
      mistakes: [
        { wrong: "Ich sehe der große Schrank.", right: "Ich sehe den großen Schrank.", note: { ar: "المذكّر في النصب: den + -en.", fr: "Masculin à l'accusatif : den + -en.", en: "Masculine accusative: den + -en." } },
      ],
    },
    {
      title: { ar: "صرف الصفة بعد أداة التعريف — Dativ", fr: "Déclinaison après l'article défini — datif", en: "Adjective after the definite article — dative" },
      explanation: {
        ar: "في الـ Dativ تأخذ الصفة دائماً -en، والأداة: dem (مذكّر/محايد)، der (مؤنّث)، den (جمع، +n على الاسم): im großen Schrank، in der neuen Küche، mit den alten Möbeln.",
        fr: "Au datif, l'adjectif prend toujours -en, et l'article : dem (masc./neutre), der (fém.), den (pluriel, +n au nom) : im großen Schrank, in der neuen Küche, mit den alten Möbeln.",
        en: "In the dative the adjective always takes -en, and the article: dem (masc./neut.), der (fem.), den (plural, +n on the noun): im großen Schrank, in der neuen Küche, mit den alten Möbeln.",
      },
      table: {
        headers: ["Genus", "Dativ"],
        rows: [
          ["maskulin/neutrum", "dem großen Schrank / Zimmer"],
          ["feminin", "der neuen Küche"],
          ["Plural", "den alten Möbeln"],
        ],
      },
      examples: [
        { de: "Die Lampe steht auf dem kleinen Tisch.", ar: "المصباح على الطاولة الصغيرة.", fr: "La lampe est sur la petite table.", en: "The lamp is on the small table." },
        { de: "In der neuen Wohnung gibt es einen Balkon.", ar: "في الشقّة الجديدة توجد شرفة.", fr: "Dans le nouvel appartement, il y a un balcon.", en: "In the new flat there's a balcony." },
      ],
      mistakes: [
        { wrong: "auf dem klein Tisch", right: "auf dem kleinen Tisch", note: { ar: "في الـ Dativ الصفة -en دائماً.", fr: "Au datif, l'adjectif toujours -en.", en: "In the dative the adjective is always -en." } },
      ],
    },
  ],
  redemittel: [
    { de: "Moment, ich helfe Ihnen / dir.", tr: { ar: "لحظة، سأساعدك.", fr: "Un instant, je vous / t'aide.", en: "One moment, I'll help you." } },
    { de: "Kann ich Ihnen helfen? / Brauchst du Hilfe?", tr: { ar: "هل أساعدك؟ / هل تحتاج مساعدة؟", fr: "Puis-je vous aider ? / As-tu besoin d'aide ?", en: "Can I help you? / Do you need help?" } },
    { de: "Könntest du mir kurz helfen, das zu tragen?", tr: { ar: "هل يمكنك مساعدتي قليلاً في حمل هذا؟", fr: "Pourrais-tu m'aider à porter ça ?", en: "Could you help me carry this?" } },
    { de: "Wo soll ich den Schrank / das Sofa hinstellen?", tr: { ar: "أين أضع الخزانة / الأريكة؟", fr: "Où dois-je mettre l'armoire / le canapé ?", en: "Where should I put the wardrobe / sofa?" } },
    { de: "Die Wohnung ist hell / gemütlich / praktisch.", tr: { ar: "الشقّة مضيئة / مريحة / عملية.", fr: "L'appartement est clair / cosy / pratique.", en: "The flat is bright / cosy / practical." } },
    { de: "Vielen Dank für deine Hilfe!", tr: { ar: "شكراً جزيلاً على مساعدتك!", fr: "Merci beaucoup pour ton aide !", en: "Thank you so much for your help!" } },
  ],
  dialog: [
    { speaker: "Herr Ott", de: "Entschuldigung, die Kiste ist so schwer …", tr: { ar: "المعذرة، الصندوق ثقيل جدّاً …", fr: "Excusez-moi, le carton est si lourd…", en: "Excuse me, the box is so heavy …" } },
    { speaker: "Nachbarin", de: "Moment, ich helfe Ihnen. Wohin soll die Kiste?", tr: { ar: "لحظة، سأساعدك. إلى أين الصندوق؟", fr: "Un instant, je vous aide. Où va le carton ?", en: "One moment, I'll help you. Where does the box go?" } },
    { speaker: "Herr Ott", de: "In die neue Wohnung, in das große Zimmer links.", tr: { ar: "إلى الشقّة الجديدة، إلى الغرفة الكبيرة على اليسار.", fr: "Dans le nouvel appartement, dans la grande pièce à gauche.", en: "Into the new flat, into the big room on the left." } },
    { speaker: "Nachbarin", de: "Schön hell hier! Und der Balkon ist toll.", tr: { ar: "مضيئة جميلة هنا! والشرفة رائعة.", fr: "C'est bien lumineux ici ! Et le balcon est super.", en: "Nice and bright here! And the balcony is great." } },
    { speaker: "Herr Ott", de: "Ja. Nur den schweren Schrank kann ich nicht allein aufbauen.", tr: { ar: "نعم. فقط الخزانة الثقيلة لا أستطيع تركيبها وحدي.", fr: "Oui. Seulement, je ne peux pas monter seul la lourde armoire.", en: "Yes. Only I can't assemble the heavy wardrobe alone." } },
    { speaker: "Nachbarin", de: "Kein Problem, das machen wir zusammen. Willkommen im Haus!", tr: { ar: "لا مشكلة، سنفعل ذلك معاً. أهلاً بك في العمارة!", fr: "Pas de souci, on le fait ensemble. Bienvenue dans l'immeuble !", en: "No problem, we'll do it together. Welcome to the building!" } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Maklerin", de: "Hier ist das Wohnzimmer – schön groß und hell.", tr: { ar: "هذه غرفة الجلوس — كبيرة ومضيئة.", fr: "Voici le salon – bien grand et lumineux.", en: "Here's the living room – nice and big and bright." } },
      { speaker: "Interessent", de: "Und die Küche? Ist die moderne Küche inklusive?", tr: { ar: "والمطبخ؟ هل المطبخ العصري مشمول؟", fr: "Et la cuisine ? La cuisine moderne est-elle incluse ?", en: "And the kitchen? Is the modern kitchen included?" } },
      { speaker: "Maklerin", de: "Ja. Es gibt auch einen kleinen Keller und einen sonnigen Balkon.", tr: { ar: "نعم. يوجد أيضاً قبو صغير وشرفة مشمسة.", fr: "Oui. Il y a aussi une petite cave et un balcon ensoleillé.", en: "Yes. There's also a small cellar and a sunny balcony." } },
      { speaker: "Interessent", de: "Sehr gut. Wie hoch ist die monatliche Miete?", tr: { ar: "جيّد جدّاً. كم الإيجار الشهري؟", fr: "Très bien. À combien s'élève le loyer mensuel ?", en: "Very good. How high is the monthly rent?" } },
    ],
    questions: [
      { q: { de: "Wie ist das Wohnzimmer?", ar: "كيف غرفة الجلوس؟", fr: "Comment est le salon ?", en: "What's the living room like?" }, a: { de: "Groß und hell.", ar: "كبيرة ومضيئة.", fr: "Grand et lumineux.", en: "Big and bright." } },
      { q: { de: "Was gibt es außer den Zimmern noch?", ar: "ماذا يوجد غير الغرف؟", fr: "Qu'y a-t-il en plus des pièces ?", en: "What else is there besides the rooms?" }, a: { de: "Einen Keller und einen Balkon.", ar: "قبو وشرفة.", fr: "Une cave et un balcon.", en: "A cellar and a balcony." } },
    ],
    speaking: [
      { de: "Beschreiben Sie Ihre Wohnung mit Adjektiven (der/die/das + Adjektiv).", ar: "صِف شقّتك بصفات (der/die/das + صفة).", fr: "Décrivez votre logement avec des adjectifs (der/die/das + adjectif).", en: "Describe your flat with adjectives (der/die/das + adjective)." },
      { de: "Bieten Sie einem Nachbarn Hilfe an.", ar: "اعرض المساعدة على جار.", fr: "Proposez votre aide à un voisin.", en: "Offer a neighbour help." },
    ],
  },
  lesenSchreiben: {
    text: "Letzte Woche sind wir in die neue Wohnung umgezogen. Sie ist nicht sehr groß, aber sehr gemütlich. Das helle Wohnzimmer hat einen sonnigen Balkon, und die moderne Küche ist klein, aber praktisch. Am schwersten war der Umzug selbst: Wir mussten das schwere Sofa und den großen Schrank in den dritten Stock tragen. Zum Glück hat uns der nette Nachbar geholfen. Er hat sogar den neuen Schrank mit uns aufgebaut. Jetzt stehen die alten Möbel in den neuen Zimmern, und wir fühlen uns schon fast zu Hause.",
    textTr: {
      ar: "الأسبوع الماضي انتقلنا إلى الشقّة الجديدة. ليست كبيرة جدّاً، لكنّها مريحة جدّاً. غرفة الجلوس المضيئة لها شرفة مشمسة، والمطبخ العصري صغير لكنه عملي. كان الأصعب هو الانتقال نفسه: اضطررنا لحمل الأريكة الثقيلة والخزانة الكبيرة إلى الطابق الثالث. لحسن الحظّ ساعدنا الجار اللطيف. حتى أنه ركّب معنا الخزانة الجديدة. الآن الأثاث القديم في الغرف الجديدة، ونشعر تقريباً وكأننا في بيتنا.",
      fr: "La semaine dernière, nous avons emménagé dans le nouvel appartement. Il n'est pas très grand, mais très cosy. Le salon lumineux a un balcon ensoleillé, et la cuisine moderne est petite mais pratique. Le plus dur a été le déménagement lui-même : nous avons dû porter le lourd canapé et la grande armoire au troisième étage. Heureusement, le voisin sympathique nous a aidés. Il a même monté la nouvelle armoire avec nous. Maintenant, les vieux meubles sont dans les nouvelles pièces, et nous nous sentons presque déjà chez nous.",
      en: "Last week we moved into the new flat. It's not very big, but very cosy. The bright living room has a sunny balcony, and the modern kitchen is small but practical. The hardest part was the move itself: we had to carry the heavy sofa and the big wardrobe up to the third floor. Luckily the nice neighbour helped us. He even assembled the new wardrobe with us. Now the old furniture is in the new rooms, and we almost feel at home already.",
    },
    questions: [
      { q: { de: "Wie ist die neue Wohnung?", ar: "كيف الشقّة الجديدة؟", fr: "Comment est le nouvel appartement ?", en: "What's the new flat like?" }, a: { de: "Nicht groß, aber gemütlich.", ar: "ليست كبيرة لكنها مريحة.", fr: "Pas grand, mais cosy.", en: "Not big, but cosy." } },
      { q: { de: "Wer hat beim Umzug geholfen?", ar: "من ساعد في الانتقال؟", fr: "Qui a aidé au déménagement ?", en: "Who helped with the move?" }, a: { de: "Der nette Nachbar.", ar: "الجار اللطيف.", fr: "Le voisin sympathique.", en: "The nice neighbour." } },
    ],
    writingPrompt: { ar: "صِف شقّتك في 5 جُمل مستعملاً صفات بعد der/die/das (Nom/Akk/Dativ).", fr: "Décrivez votre appartement en 5 phrases avec des adjectifs après der/die/das (nom./acc./dat.).", en: "Describe your flat in 5 sentences using adjectives after der/die/das (nom./acc./dat.)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت وصف البيت والأثاث وتقديم المساعدة، وصرف الصفة بعد أداة التعريف في الحالات الثلاث.",
      fr: "Vous avez appris à décrire le logement et à aider, et la déclinaison de l'adjectif après l'article défini dans les trois cas.",
      en: "You learned to describe the home and offer help, and the adjective declension after the definite article in all three cases.",
    },
    vocab: ["die Wohnung / das Zimmer / die Küche / der Balkon", "der Schrank / das Sofa / die Lampe / der Teppich", "umziehen / aufbauen / tragen / helfen", "hell / gemütlich / praktisch / schwer", "die Miete / der Vermieter / der Nachbar"],
    grammar: [
      { ar: "Nominativ: der helle / die neue / das große / die alten (-e/-en)", fr: "nominatif : der helle / die neue / das große / die alten", en: "nominative: der helle / die neue / das große / die alten" },
      { ar: "Akkusativ: nur maskulin den + -en", fr: "accusatif : seul masculin den + -en", en: "accusative: only masculine den + -en" },
      { ar: "Dativ: dem/der/den + Adjektiv -en", fr: "datif : dem/der/den + adjectif -en", en: "dative: dem/der/den + adjective -en" },
    ],
    expressions: ["Moment, ich helfe Ihnen.", "Kann ich dir helfen?", "Die Wohnung ist hell."],
  },
  wiederholung: {
    overview: {
      ar: "راجع نهايات الصفة بعد der/die/das في Nominativ/Akkusativ/Dativ، وتدرّب على وصف بيت.",
      fr: "Révisez les terminaisons de l'adjectif après der/die/das aux trois cas ; décrivez un logement.",
      en: "Review adjective endings after der/die/das in all three cases; describe a home.",
    },
    points: [
      { de: "der große Schrank (Nom)", ar: "-e بعد der.", fr: "-e après der.", en: "-e after der." },
      { de: "den großen Schrank (Akk)", ar: "المذكّر -en في النصب.", fr: "masculin -en à l'accusatif.", en: "masculine -en in accusative." },
      { de: "auf dem großen Tisch (Dat)", ar: "-en في الـ Dativ.", fr: "-en au datif.", en: "-en in the dative." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "fill", prompt: { ar: "أكمل نهاية الصفة (Nom, maskulin).", fr: "Complétez la terminaison (nom., masc.).", en: "Fill in the ending (nom., masc.)." }, question: "Der groß___ Schrank ist neu.", answer: "e" },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر النصب الصحيح (maskulin).", fr: "Choisissez l'accusatif (masc.).", en: "Choose the accusative (masc.)." }, question: "Wir stellen ___ großen Tisch in die Küche.", options: ["den", "der", "dem"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق قطعة الأثاث مع ترجمتها.", fr: "Associez le meuble à sa traduction.", en: "Match the furniture to its translation." },
      pairs: [
        { de: "der Schrank", tr: { ar: "الخزانة", fr: "l'armoire", en: "the wardrobe" } },
        { de: "das Sofa", tr: { ar: "الأريكة", fr: "le canapé", en: "the sofa" } },
        { de: "der Teppich", tr: { ar: "السجّادة", fr: "le tapis", en: "the carpet" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل نهاية الصفة (Dativ).", fr: "Complétez la terminaison (datif).", en: "Fill in the ending (dative)." }, question: "Die Lampe steht auf dem klein___ Tisch.", answer: "en" },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "أكمل نهاية الصفة (Nom, feminin).", fr: "Complétez la terminaison (nom., fém.).", en: "Fill in the ending (nom., fem.)." }, question: "Die neu___ Küche ist modern.", answer: "e" },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الجملة الصحيحة (Akkusativ).", fr: "Choisissez la phrase correcte (accusatif).", en: "Choose the correct sentence (accusative)." }, question: "richtig:", options: ["Ich mag den großen Balkon.", "Ich mag der große Balkon.", "Ich mag dem großen Balkon."], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "أكمل نهاية الصفة (Dativ, Plural).", fr: "Complétez (datif, pluriel).", en: "Fill in (dative, plural)." }, question: "Mit den alt___ Möbeln sieht es gut aus.", answer: "en" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «gemütlich»؟", fr: "Que signifie « gemütlich » ?", en: "What does “gemütlich” mean?" }, question: "gemütlich", options: ["مريح / cosy / cosy", "ثقيل / lourd / heavy", "مضيء / lumineux / bright"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «der Keller»؟", fr: "Que signifie « der Keller » ?", en: "What does “der Keller” mean?" }, question: "der Keller", options: ["القبو / la cave / the cellar", "الشرفة / le balcon / the balcony", "المطبخ / la cuisine / the kitchen"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.2 · Lektion 15 — „Ich drück’ die Daumen!“ (Beruf – erster Arbeitstag)*/
/* Grammatik: Adjektiv nach unbestimmtem/Negativ-/Possessivartikel · -ig    */
/* ===================================================================== */

const L15: LessonContent = {
  lernziele: [
    { ar: "الحديث عن أوّل يوم عمل وتمنّي التوفيق.", fr: "Parler du premier jour de travail et souhaiter bonne chance.", en: "Talk about the first day at work and wish good luck." },
    { ar: "صرف الصفة بعد أداة النكرة (ein/eine).", fr: "Décliner l'adjectif après l'article indéfini (ein/eine).", en: "Decline the adjective after the indefinite article (ein/eine)." },
    { ar: "صرف الصفة بعد أداة النفي والملكية (kein/mein…).", fr: "Décliner après l'article négatif et possessif (kein/mein…).", en: "Decline after the negative and possessive article (kein/mein…)." },
    { ar: "تكوين صفات من أسماء بـ -ig.", fr: "Former des adjectifs à partir de noms avec -ig.", en: "Form adjectives from nouns with -ig." },
  ],
  wortschatz: [
    { de: "Arbeitstag", article: "der", plural: "Arbeitstage", tr: { ar: "يوم العمل", fr: "la journée de travail", en: "the working day" }, example: { de: "Mein erster Arbeitstag war aufregend.", ar: "كان أوّل يوم عمل لي مثيراً.", fr: "Mon premier jour de travail était excitant.", en: "My first working day was exciting." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kollege", article: "der", plural: "Kollegen", tr: { ar: "الزميل", fr: "le collègue", en: "the colleague" }, example: { de: "Ich habe nette Kollegen.", ar: "لديّ زملاء لطفاء.", fr: "J'ai des collègues sympas.", en: "I have nice colleagues." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Chefin", article: "die", plural: "Chefinnen", tr: { ar: "المديرة", fr: "la cheffe", en: "the boss (female)" }, example: { de: "Meine neue Chefin ist freundlich.", ar: "مديرتي الجديدة ودودة.", fr: "Ma nouvelle cheffe est aimable.", en: "My new boss is friendly." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Abteilung", article: "die", plural: "Abteilungen", tr: { ar: "القسم", fr: "le service / département", en: "the department" }, example: { de: "Ich arbeite in einer kleinen Abteilung.", ar: "أعمل في قسم صغير.", fr: "Je travaille dans un petit service.", en: "I work in a small department." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Aufgabe", article: "die", plural: "Aufgaben", tr: { ar: "المهمّة", fr: "la tâche", en: "the task" }, example: { de: "Ich habe eine wichtige Aufgabe bekommen.", ar: "حصلت على مهمّة مهمّة.", fr: "J'ai reçu une tâche importante.", en: "I got an important task." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Einarbeitung", article: "die", plural: "—", tr: { ar: "فترة التدريب والتأقلم", fr: "la formation initiale / l'intégration", en: "the onboarding" }, example: { de: "Die Einarbeitung dauert zwei Wochen.", ar: "تستمرّ فترة التأقلم أسبوعين.", fr: "L'intégration dure deux semaines.", en: "The onboarding takes two weeks." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Vertrag", article: "der", plural: "Verträge", tr: { ar: "العقد", fr: "le contrat", en: "the contract" }, example: { de: "Ich habe einen neuen Vertrag unterschrieben.", ar: "وقّعت عقداً جديداً.", fr: "J'ai signé un nouveau contrat.", en: "I signed a new contract." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "sich vorstellen", tr: { ar: "يعرّف بنفسه", fr: "se présenter", en: "to introduce oneself" }, example: { de: "Ich stelle mich den Kollegen vor.", ar: "أعرّف بنفسي للزملاء.", fr: "Je me présente aux collègues.", en: "I introduce myself to the colleagues." }, category: { ar: "فعل انعكاسي منفصل", fr: "verbe pronominal séparable", en: "separable reflexive verb" } },
    { de: "sich kümmern", tr: { ar: "يعتني بـ", fr: "s'occuper de", en: "to take care of" }, example: { de: "Ein Kollege kümmert sich um mich.", ar: "زميل يعتني بي.", fr: "Un collègue s'occupe de moi.", en: "A colleague takes care of me." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "nervös", tr: { ar: "متوتّر", fr: "nerveux", en: "nervous" }, example: { de: "Am ersten Tag war ich nervös.", ar: "في اليوم الأوّل كنت متوتّراً.", fr: "Le premier jour, j'étais nerveux.", en: "On the first day I was nervous." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "freundlich", tr: { ar: "ودود / لطيف", fr: "aimable", en: "friendly" }, example: { de: "Das ist ein freundliches Team.", ar: "هذا فريق ودود.", fr: "C'est une équipe aimable.", en: "That's a friendly team." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "aufregend", tr: { ar: "مثير", fr: "excitant", en: "exciting" }, example: { de: "Es war ein aufregender Tag.", ar: "كان يوماً مثيراً.", fr: "C'était une journée excitante.", en: "It was an exciting day." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "ruhig", tr: { ar: "هادئ", fr: "calme", en: "calm" }, example: { de: "Bleib ruhig, alles wird gut!", ar: "ابقَ هادئاً، كلّ شيء سيكون جيّداً!", fr: "Reste calme, tout ira bien !", en: "Stay calm, everything will be fine!" }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "hungrig", tr: { ar: "جائع", fr: "affamé", en: "hungry" }, example: { de: "In der Pause war ich hungrig.", ar: "في الاستراحة كنت جائعاً.", fr: "À la pause, j'étais affamé.", en: "At the break I was hungry." }, category: { ar: "صفة (Nomen+-ig)", fr: "adjectif (nom+-ig)", en: "adjective (noun+-ig)" } },
    { de: "lustig", tr: { ar: "مرح / مُضحِك", fr: "drôle / amusant", en: "funny" }, example: { de: "Ein Kollege ist sehr lustig.", ar: "أحد الزملاء مرح جدّاً.", fr: "Un collègue est très drôle.", en: "One colleague is very funny." }, category: { ar: "صفة (Nomen+-ig)", fr: "adjectif (nom+-ig)", en: "adjective (noun+-ig)" } },
    { de: "der Daumen", tr: { ar: "الإبهام", fr: "le pouce", en: "the thumb" }, example: { de: "Ich drücke dir die Daumen!", ar: "أتمنّى لك التوفيق!", fr: "Je croise les doigts pour toi !", en: "I'll keep my fingers crossed for you!" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "sich freuen", tr: { ar: "يفرح", fr: "se réjouir", en: "to be glad" }, example: { de: "Ich freue mich auf die neue Stelle.", ar: "أتطلّع بفرح إلى الوظيفة الجديدة.", fr: "Je me réjouis du nouveau poste.", en: "I'm looking forward to the new job." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "schaffen", tr: { ar: "ينجح في / يتدبّر", fr: "y arriver", en: "to manage" }, example: { de: "Du schaffst das bestimmt!", ar: "ستنجح في ذلك بالتأكيد!", fr: "Tu vas sûrement y arriver !", en: "You'll definitely manage it!" }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "die Stelle", tr: { ar: "الوظيفة / المنصب", fr: "le poste", en: "the position" }, example: { de: "Sie hat eine neue Stelle gefunden.", ar: "وجدت وظيفة جديدة.", fr: "Elle a trouvé un nouveau poste.", en: "She found a new position." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "der Erfolg", tr: { ar: "النجاح", fr: "le succès", en: "the success" }, example: { de: "Viel Erfolg am neuen Arbeitsplatz!", ar: "بالتوفيق في العمل الجديد!", fr: "Bon succès au nouveau travail !", en: "Good luck at the new job!" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
  ],
  grammatik: [
    {
      title: { ar: "الصفة بعد أداة النكرة (ein/eine)", fr: "L'adjectif après l'article indéfini (ein/eine)", en: "The adjective after the indefinite article (ein/eine)" },
      explanation: {
        ar: "أداة النكرة لا تُظهر الجنس دائماً، فالصفة تحمل العلامة: ein netter Kollege (mask Nom)، eine wichtige Aufgabe (fem)، ein freundliches Team (neut). في النصب يتغيّر المذكّر: einen netten Kollegen.",
        fr: "L'article indéfini ne marque pas toujours le genre ; l'adjectif le porte : ein netter Kollege (masc. nom.), eine wichtige Aufgabe (fém.), ein freundliches Team (neutre). À l'accusatif le masculin change : einen netten Kollegen.",
        en: "The indefinite article doesn't always show gender, so the adjective carries it: ein netter Kollege (masc. nom.), eine wichtige Aufgabe (fem.), ein freundliches Team (neut.). In the accusative the masculine changes: einen netten Kollegen.",
      },
      table: {
        headers: ["Genus", "Nominativ", "Akkusativ"],
        rows: [
          ["maskulin", "ein netter Kollege", "einen netten Kollegen"],
          ["feminin", "eine wichtige Aufgabe", "eine wichtige Aufgabe"],
          ["neutrum", "ein freundliches Team", "ein freundliches Team"],
        ],
      },
      examples: [
        { de: "Ich habe einen netten Kollegen kennengelernt.", ar: "تعرّفت على زميل لطيف.", fr: "J'ai fait la connaissance d'un collègue sympa.", en: "I got to know a nice colleague." },
        { de: "Das ist eine wichtige Aufgabe.", ar: "هذه مهمّة مهمّة.", fr: "C'est une tâche importante.", en: "That's an important task." },
      ],
      mistakes: [
        { wrong: "ein nett Kollege", right: "ein netter Kollege", note: { ar: "الصفة تحمل علامة المذكّر: -er.", fr: "L'adjectif porte la marque masc. : -er.", en: "The adjective carries the masculine ending: -er." } },
      ],
    },
    {
      title: { ar: "الصفة بعد أداة النفي والملكية (kein/mein…)", fr: "L'adjectif après l'article négatif/possessif (kein/mein…)", en: "The adjective after the negative/possessive article (kein/mein…)" },
      explanation: {
        ar: "kein وضمائر الملكية (mein, dein, sein…) تأخذ الصفة بعدها نفس نهايات ein في المفرد: mein neuer Job، keine große Firma، sein freundliches Team. في الجمع تأخذ الصفة -en: meine neuen Kollegen.",
        fr: "kein et les possessifs (mein, dein, sein…) donnent à l'adjectif les mêmes terminaisons que ein au singulier : mein neuer Job, keine große Firma, sein freundliches Team. Au pluriel : -en : meine neuen Kollegen.",
        en: "kein and the possessives (mein, dein, sein…) give the adjective the same endings as ein in the singular: mein neuer Job, keine große Firma, sein freundliches Team. In the plural: -en: meine neuen Kollegen.",
      },
      table: {
        headers: ["Artikel", "Beispiel"],
        rows: [
          ["mein (mask Nom)", "mein neuer Job"],
          ["keine (fem)", "keine große Firma"],
          ["meine (Plural)", "meine neuen Kollegen"],
        ],
      },
      examples: [
        { de: "Mein neuer Arbeitstag beginnt um acht.", ar: "يوم عملي الجديد يبدأ في الثامنة.", fr: "Ma nouvelle journée de travail commence à huit heures.", en: "My new working day starts at eight." },
        { de: "Ich kenne meine neuen Kollegen noch nicht gut.", ar: "لا أعرف زملائي الجدد جيّداً بعد.", fr: "Je ne connais pas encore bien mes nouveaux collègues.", en: "I don't know my new colleagues well yet." },
      ],
      mistakes: [
        { wrong: "mein neues Job", right: "mein neuer Job", note: { ar: "Job مذكّر → mein neuer Job.", fr: "Job est masculin → mein neuer Job.", en: "Job is masculine → mein neuer Job." } },
      ],
    },
    {
      title: { ar: "تكوين الصفات من الأسماء بـ -ig", fr: "Former des adjectifs avec -ig (nom → adjectif)", en: "Forming adjectives with -ig (noun → adjective)" },
      explanation: {
        ar: "نكوّن صفات من أسماء بإضافة -ig: der Hunger→hungrig، der Durst→durstig، die Ruhe→ruhig، der Wind→windig، der Spaß→spaßig، die Lust→lustig. المعنى: «لديه/يتميّز بـ …».",
        fr: "On forme des adjectifs à partir de noms avec -ig : der Hunger→hungrig, der Durst→durstig, die Ruhe→ruhig, der Wind→windig, die Lust→lustig. Sens : « qui a / caractérisé par … ».",
        en: "Form adjectives from nouns with -ig: der Hunger→hungrig, der Durst→durstig, die Ruhe→ruhig, der Wind→windig, die Lust→lustig. Meaning: “having / characterised by …”.",
      },
      table: {
        headers: ["Nomen", "Adjektiv (+ -ig)"],
        rows: [
          ["der Hunger", "hungrig"],
          ["der Durst", "durstig"],
          ["die Ruhe", "ruhig"],
          ["der Wind", "windig"],
        ],
      },
      examples: [
        { de: "Nach der Arbeit war ich hungrig und durstig.", ar: "بعد العمل كنت جائعاً وعطشاً.", fr: "Après le travail, j'étais affamé et assoiffé.", en: "After work I was hungry and thirsty." },
        { de: "Bleib ruhig – du schaffst das!", ar: "ابقَ هادئاً — ستنجح!", fr: "Reste calme – tu vas y arriver !", en: "Stay calm – you'll manage!" },
      ],
    },
  ],
  redemittel: [
    { de: "Ich drücke dir die Daumen!", tr: { ar: "أتمنّى لك التوفيق!", fr: "Je croise les doigts pour toi !", en: "I'll keep my fingers crossed for you!" } },
    { de: "Viel Erfolg / Viel Glück am ersten Tag!", tr: { ar: "بالتوفيق / حظّاً سعيداً في اليوم الأوّل!", fr: "Bon succès / bonne chance pour le premier jour !", en: "Good luck on the first day!" } },
    { de: "Darf ich mich kurz vorstellen? Ich bin …", tr: { ar: "اسمحوا لي أن أعرّف بنفسي باختصار؟ أنا …", fr: "Puis-je me présenter brièvement ? Je suis…", en: "May I briefly introduce myself? I'm …" } },
    { de: "Ich bin ein bisschen nervös, aber ich freue mich.", tr: { ar: "أنا متوتّر قليلاً، لكنّي متحمّس.", fr: "Je suis un peu nerveux, mais je me réjouis.", en: "I'm a little nervous, but I'm looking forward to it." } },
    { de: "Wenn du Fragen hast, melde dich einfach.", tr: { ar: "إن كان لديك أسئلة، تواصل ببساطة.", fr: "Si tu as des questions, fais-moi signe.", en: "If you have questions, just get in touch." } },
    { de: "Du schaffst das bestimmt!", tr: { ar: "ستنجح في ذلك بالتأكيد!", fr: "Tu vas sûrement y arriver !", en: "You'll definitely manage it!" } },
  ],
  dialog: [
    { speaker: "Leyla", de: "Morgen ist mein erster Arbeitstag. Ich bin so nervös!", tr: { ar: "غداً أوّل يوم عمل لي. أنا متوتّرة جدّاً!", fr: "Demain, c'est mon premier jour de travail. Je suis si nerveuse !", en: "Tomorrow is my first working day. I'm so nervous!" } },
    { speaker: "Tom", de: "Keine Sorge, du schaffst das! Ich drücke dir die Daumen.", tr: { ar: "لا تقلقي، ستنجحين! أتمنّى لك التوفيق.", fr: "Pas de souci, tu vas y arriver ! Je croise les doigts.", en: "No worries, you'll manage! I'll keep my fingers crossed." } },
    { speaker: "Leyla", de: "Hoffentlich sind die Kollegen nett.", tr: { ar: "آمل أن يكون الزملاء لطفاء.", fr: "J'espère que les collègues sont sympas.", en: "I hope the colleagues are nice." } },
    { speaker: "Tom", de: "Bestimmt. Stell dich einfach freundlich vor. Ein guter erster Eindruck hilft.", tr: { ar: "بالتأكيد. عرّفي بنفسك بودّ ببساطة. انطباع أوّل جيّد يساعد.", fr: "Sûrement. Présente-toi simplement avec amabilité. Une bonne première impression aide.", en: "Surely. Just introduce yourself in a friendly way. A good first impression helps." } },
    { speaker: "Leyla", de: "Stimmt. Und wenn ich eine schwierige Aufgabe bekomme?", tr: { ar: "صحيح. وإن حصلت على مهمّة صعبة؟", fr: "C'est vrai. Et si je reçois une tâche difficile ?", en: "True. And if I get a difficult task?" } },
    { speaker: "Tom", de: "Bleib ruhig und frag deine Chefin. Am Anfang ist das völlig normal.", tr: { ar: "ابقَي هادئة واسألي مديرتك. في البداية هذا طبيعي تماماً.", fr: "Reste calme et demande à ta cheffe. Au début, c'est tout à fait normal.", en: "Stay calm and ask your boss. At the start that's completely normal." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Chefin", de: "Herzlich willkommen im Team! Darf ich Ihnen die Abteilung zeigen?", tr: { ar: "أهلاً بك في الفريق! اسمح لي أن أُريك القسم؟", fr: "Bienvenue dans l'équipe ! Puis-je vous montrer le service ?", en: "Welcome to the team! May I show you the department?" } },
      { speaker: "Neuer", de: "Ja, gern. Ich bin ein bisschen nervös, ehrlich gesagt.", tr: { ar: "نعم، بسرور. أنا متوتّر قليلاً، بصراحة.", fr: "Oui, volontiers. Je suis un peu nerveux, pour être honnête.", en: "Yes, gladly. I'm a little nervous, to be honest." } },
      { speaker: "Chefin", de: "Das ist ganz normal. Ein netter Kollege kümmert sich die erste Woche um Sie.", tr: { ar: "هذا طبيعي تماماً. زميل لطيف سيعتني بك الأسبوع الأوّل.", fr: "C'est tout à fait normal. Un collègue sympa s'occupera de vous la première semaine.", en: "That's completely normal. A nice colleague will take care of you the first week." } },
      { speaker: "Neuer", de: "Danke, das beruhigt mich. Ich freue mich auf die Arbeit.", tr: { ar: "شكراً، هذا يطمئنني. أتطلّع إلى العمل.", fr: "Merci, ça me rassure. Je me réjouis du travail.", en: "Thanks, that reassures me. I'm looking forward to the work." } },
    ],
    questions: [
      { q: { de: "Wie fühlt sich der neue Mitarbeiter?", ar: "كيف يشعر الموظّف الجديد؟", fr: "Comment se sent le nouvel employé ?", en: "How does the new employee feel?" }, a: { de: "Ein bisschen nervös.", ar: "متوتّراً قليلاً.", fr: "Un peu nerveux.", en: "A little nervous." } },
      { q: { de: "Wer kümmert sich die erste Woche um ihn?", ar: "من يعتني به الأسبوع الأوّل؟", fr: "Qui s'occupe de lui la première semaine ?", en: "Who takes care of him the first week?" }, a: { de: "Ein netter Kollege.", ar: "زميل لطيف.", fr: "Un collègue sympa.", en: "A nice colleague." } },
    ],
    speaking: [
      { de: "Stellen Sie sich an einem neuen Arbeitsplatz vor.", ar: "عرّف بنفسك في مكان عمل جديد.", fr: "Présentez-vous à un nouveau poste.", en: "Introduce yourself at a new workplace." },
      { de: "Wünschen Sie jemandem viel Erfolg (Ich drücke dir die Daumen!).", ar: "تمنَّ لأحدهم التوفيق (Ich drücke dir die Daumen!).", fr: "Souhaitez bonne chance à quelqu'un.", en: "Wish someone good luck." },
    ],
  },
  lesenSchreiben: {
    text: "Heute war mein erster Arbeitstag, und ich war ziemlich nervös. Meine neue Chefin hat mich freundlich begrüßt und mir die ganze Abteilung gezeigt. Ich habe einen netten Kollegen kennengelernt, der sich diese Woche um mich kümmert. Am Anfang hatte ich keine große Aufgabe, nur ein paar kleine Sachen zum Kennenlernen. In der Mittagspause war ich hungrig, und ein lustiger Kollege hat mir die Kantine gezeigt. Am Ende des Tages war ich zwar müde, aber auch glücklich. Meine Freundin hatte mir vorher geschrieben: „Ich drück' dir die Daumen!“ – und es hat geklappt.",
    textTr: {
      ar: "اليوم كان أوّل يوم عمل لي، وكنت متوتّراً إلى حدّ ما. رحّبت بي مديرتي الجديدة بودّ وأرَتني القسم كلّه. تعرّفت على زميل لطيف يعتني بي هذا الأسبوع. في البداية لم تكن لديّ مهمّة كبيرة، فقط بعض الأمور الصغيرة للتعرّف. في استراحة الغداء كنت جائعاً، وأرَني زميل مرح المقصف. في نهاية اليوم كنت متعباً لكن سعيداً أيضاً. كانت صديقتي قد كتبت لي قبلها: «أتمنّى لك التوفيق!» — ونجح الأمر.",
      fr: "Aujourd'hui, c'était mon premier jour de travail, et j'étais assez nerveux. Ma nouvelle cheffe m'a accueilli aimablement et m'a montré tout le service. J'ai fait la connaissance d'un collègue sympa qui s'occupe de moi cette semaine. Au début, je n'avais pas de grande tâche, juste quelques petites choses pour me familiariser. À la pause déjeuner, j'étais affamé, et un collègue drôle m'a montré la cantine. À la fin de la journée, j'étais fatigué mais aussi heureux. Mon amie m'avait écrit avant : « Je croise les doigts pour toi ! » – et ça a marché.",
      en: "Today was my first working day, and I was quite nervous. My new boss welcomed me in a friendly way and showed me the whole department. I got to know a nice colleague who's taking care of me this week. At the start I didn't have a big task, just a few small things to get familiar. At the lunch break I was hungry, and a funny colleague showed me the canteen. At the end of the day I was tired but also happy. My friend had written to me beforehand: “I'll keep my fingers crossed for you!” – and it worked out.",
    },
    questions: [
      { q: { de: "Wie hat die Chefin den neuen Mitarbeiter begrüßt?", ar: "كيف رحّبت المديرة بالموظّف الجديد؟", fr: "Comment la cheffe a-t-elle accueilli le nouvel employé ?", en: "How did the boss welcome the new employee?" }, a: { de: "Freundlich.", ar: "بودّ.", fr: "Aimablement.", en: "In a friendly way." } },
      { q: { de: "Wie war er am Ende des Tages?", ar: "كيف كان في نهاية اليوم؟", fr: "Comment était-il à la fin de la journée ?", en: "How was he at the end of the day?" }, a: { de: "Müde, aber glücklich.", ar: "متعباً لكن سعيداً.", fr: "Fatigué mais heureux.", en: "Tired but happy." } },
    ],
    writingPrompt: { ar: "اكتب عن أوّل يوم عمل (صفات بعد ein/mein/kein + صفة بـ -ig).", fr: "Écrivez sur un premier jour de travail (adjectifs après ein/mein/kein + adjectif en -ig).", en: "Write about a first day at work (adjectives after ein/mein/kein + an -ig adjective)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الحديث عن أوّل يوم عمل، وصرف الصفة بعد ein/kein/mein، وتكوين صفات بـ -ig.",
      fr: "Vous avez appris à parler du premier jour de travail, la déclinaison après ein/kein/mein et les adjectifs en -ig.",
      en: "You learned to talk about the first day at work, adjective declension after ein/kein/mein, and -ig adjectives.",
    },
    vocab: ["der Arbeitstag / die Abteilung / die Stelle / der Vertrag", "der Kollege / die Chefin / die Aufgabe", "sich vorstellen / sich kümmern / schaffen", "nervös / freundlich / aufregend / ruhig", "hungrig / durstig / lustig (Nomen + -ig)"],
    grammar: [
      { ar: "ein netter / eine wichtige / ein freundliches (+ Akk einen …en)", fr: "ein netter / eine wichtige / ein freundliches (+ acc. einen …en)", en: "ein netter / eine wichtige / ein freundliches (+ acc. einen …en)" },
      { ar: "kein/mein + صفة بنهايات ein", fr: "kein/mein + adjectif (terminaisons de ein)", en: "kein/mein + adjective (ein endings)" },
      { ar: "Nomen + -ig: Hunger→hungrig, Ruhe→ruhig", fr: "nom + -ig : Hunger→hungrig, Ruhe→ruhig", en: "noun + -ig: Hunger→hungrig, Ruhe→ruhig" },
    ],
    expressions: ["Ich drücke dir die Daumen!", "Darf ich mich vorstellen?", "Du schaffst das!"],
  },
  wiederholung: {
    overview: {
      ar: "راجع الصفة بعد ein/kein/mein وتكوين -ig، وتدرّب على تقديم نفسك في عمل جديد.",
      fr: "Révisez l'adjectif après ein/kein/mein et la formation en -ig ; présentez-vous à un nouveau travail.",
      en: "Review the adjective after ein/kein/mein and -ig formation; introduce yourself at a new job.",
    },
    points: [
      { de: "ein netter Kollege / einen netten Kollegen", ar: "النكرة Nom/Akk.", fr: "indéfini nom./acc.", en: "indefinite nom./acc." },
      { de: "mein neuer Job / keine große Firma", ar: "kein/mein مثل ein.", fr: "kein/mein comme ein.", en: "kein/mein like ein." },
      { de: "Hunger → hungrig", ar: "تكوين -ig.", fr: "formation en -ig.", en: "-ig formation." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "fill", prompt: { ar: "أكمل نهاية الصفة (ein, mask Nom).", fr: "Complétez (ein, masc. nom.).", en: "Fill in (ein, masc. nom.)." }, question: "Ich habe ein___ netten Kollegen. (einen)", answer: "en" },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر الصحيح (mein + Job مذكّر).", fr: "Choisissez (mein + Job masc.).", en: "Choose (mein + Job masc.)." }, question: "___ neuer Job beginnt morgen.", options: ["Mein", "Meine", "Meinen"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الاسم مع الصفة بـ -ig.", fr: "Associez le nom à l'adjectif en -ig.", en: "Match the noun to its -ig adjective." },
      pairs: [
        { de: "der Hunger", tr: { ar: "hungrig", fr: "hungrig", en: "hungrig" } },
        { de: "die Ruhe", tr: { ar: "ruhig", fr: "ruhig", en: "ruhig" } },
        { de: "der Durst", tr: { ar: "durstig", fr: "durstig", en: "durstig" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "اختر النصب الصحيح (ein, maskulin).", fr: "Choisissez l'accusatif (ein, masc.).", en: "Choose the accusative (ein, masc.)." }, question: "Ich habe ___ netten Kollegen kennengelernt.", options: ["einen", "ein", "einem"], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "أكمل نهاية الصفة (eine, fem).", fr: "Complétez (eine, fém.).", en: "Fill in (eine, fem.)." }, question: "Das ist eine wichtig___ Aufgabe.", answer: "e" },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الصحيح (kein + Firma مؤنّث).", fr: "Choisissez (kein + Firma fém.).", en: "Choose (kein + Firma fem.)." }, question: "Das ist ___ große Firma.", options: ["keine", "kein", "keinen"], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "كوّن صفة بـ -ig من der Hunger.", fr: "Formez l'adjectif en -ig de der Hunger.", en: "Form the -ig adjective from der Hunger." }, question: "Nach der Arbeit war ich ___. (Hunger)", answer: "hungrig" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «Ich drücke dir die Daumen»؟", fr: "Que signifie « Ich drücke dir die Daumen » ?", en: "What does “Ich drücke dir die Daumen” mean?" }, question: "Ich drücke dir die Daumen!", options: ["أتمنّى لك التوفيق / je croise les doigts / fingers crossed", "آسف جدّاً / je suis désolé / so sorry", "شكراً جزيلاً / merci beaucoup / thank you"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «die Abteilung»؟", fr: "Que signifie « die Abteilung » ?", en: "What does “die Abteilung” mean?" }, question: "die Abteilung", options: ["القسم / le service / the department", "العقد / le contrat / the contract", "الوظيفة / le poste / the position"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.2 · Lektion 16 — „Ich hab’ mich so geärgert!“ (Serien, Filme & Co.) */
/* Grammatik: Reflexive Verben (Akk/Dat) · reflexiv + Präposition          */
/* ===================================================================== */

const L16: LessonContent = {
  lernziele: [
    { ar: "التحدّث عن المسلسلات والأفلام والتعبير عن المشاعر.", fr: "Parler de séries et de films et exprimer des émotions.", en: "Talk about series and films and express emotions." },
    { ar: "استعمال الأفعال الانعكاسية مع ضمير الـ Akkusativ.", fr: "Utiliser les verbes pronominaux avec pronom à l'accusatif.", en: "Use reflexive verbs with the accusative pronoun." },
    { ar: "استعمال الضمير الانعكاسي في الـ Dativ.", fr: "Utiliser le pronom réfléchi au datif.", en: "Use the reflexive pronoun in the dative." },
    { ar: "ربط الأفعال الانعكاسية بحروف الجرّ (sich ärgern über …).", fr: "Associer les verbes pronominaux aux prépositions (sich ärgern über …).", en: "Link reflexive verbs to prepositions (sich ärgern über …)." },
  ],
  wortschatz: [
    { de: "Serie", article: "die", plural: "Serien", tr: { ar: "المسلسل", fr: "la série", en: "the series" }, example: { de: "Ich schaue gern Serien.", ar: "أحبّ مشاهدة المسلسلات.", fr: "J'aime regarder des séries.", en: "I like watching series." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Film", article: "der", plural: "Filme", tr: { ar: "الفيلم", fr: "le film", en: "the film" }, example: { de: "Der Film war spannend.", ar: "كان الفيلم مشوّقاً.", fr: "Le film était captivant.", en: "The film was exciting." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Folge", article: "die", plural: "Folgen", tr: { ar: "الحلقة", fr: "l'épisode", en: "the episode" }, example: { de: "Die letzte Folge war traurig.", ar: "الحلقة الأخيرة كانت حزينة.", fr: "Le dernier épisode était triste.", en: "The last episode was sad." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Staffel", article: "die", plural: "Staffeln", tr: { ar: "الموسم", fr: "la saison", en: "the season" }, example: { de: "Die neue Staffel beginnt bald.", ar: "الموسم الجديد يبدأ قريباً.", fr: "La nouvelle saison commence bientôt.", en: "The new season starts soon." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Krimi", article: "der", plural: "Krimis", tr: { ar: "الفيلم البوليسي", fr: "le polar", en: "the crime story" }, example: { de: "Am Sonntag läuft ein Krimi.", ar: "يوم الأحد يُعرض فيلم بوليسي.", fr: "Dimanche, il y a un polar.", en: "On Sunday there's a crime drama." }, category: { ar: "نوع", fr: "genre", en: "genre" } },
    { de: "Komödie", article: "die", plural: "Komödien", tr: { ar: "الكوميديا", fr: "la comédie", en: "the comedy" }, example: { de: "Ich mag Komödien.", ar: "أحبّ الأفلام الكوميدية.", fr: "J'aime les comédies.", en: "I like comedies." }, category: { ar: "نوع", fr: "genre", en: "genre" } },
    { de: "Streamingdienst", article: "der", plural: "Streamingdienste", tr: { ar: "خدمة البثّ", fr: "le service de streaming", en: "the streaming service" }, example: { de: "Wir nutzen einen Streamingdienst.", ar: "نستخدم خدمة بثّ.", fr: "Nous utilisons un service de streaming.", en: "We use a streaming service." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Sendung", article: "die", plural: "Sendungen", tr: { ar: "البرنامج", fr: "l'émission", en: "the show" }, example: { de: "Diese Sendung ist sehr beliebt.", ar: "هذا البرنامج محبوب جدّاً.", fr: "Cette émission est très populaire.", en: "This show is very popular." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Schauspieler", article: "der", plural: "Schauspieler", tr: { ar: "الممثّل", fr: "l'acteur", en: "the actor" }, example: { de: "Der Schauspieler ist bekannt.", ar: "الممثّل معروف.", fr: "L'acteur est connu.", en: "The actor is well known." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "sich ärgern", tr: { ar: "ينزعج / يغضب", fr: "s'énerver", en: "to get annoyed" }, example: { de: "Ich ärgere mich über das Ende.", ar: "أنزعج من النهاية.", fr: "Je m'énerve à cause de la fin.", en: "I'm annoyed about the ending." }, category: { ar: "فعل انعكاسي + über", fr: "pronominal + über", en: "reflexive + über" } },
    { de: "sich freuen", tr: { ar: "يفرح", fr: "se réjouir", en: "to be glad" }, example: { de: "Ich freue mich auf die neue Staffel.", ar: "أتطلّع بفرح إلى الموسم الجديد.", fr: "Je me réjouis de la nouvelle saison.", en: "I'm looking forward to the new season." }, category: { ar: "فعل انعكاسي + auf/über", fr: "pronominal + auf/über", en: "reflexive + auf/über" } },
    { de: "sich interessieren", tr: { ar: "يهتمّ بـ", fr: "s'intéresser à", en: "to be interested in" }, example: { de: "Ich interessiere mich für Krimis.", ar: "أهتمّ بالأفلام البوليسية.", fr: "Je m'intéresse aux polars.", en: "I'm interested in crime stories." }, category: { ar: "فعل انعكاسي + für", fr: "pronominal + für", en: "reflexive + für" } },
    { de: "sich aufregen", tr: { ar: "يثور / ينفعل", fr: "s'emporter", en: "to get worked up" }, example: { de: "Reg dich nicht so auf!", ar: "لا تنفعل هكذا!", fr: "Ne t'emporte pas comme ça !", en: "Don't get so worked up!" }, category: { ar: "فعل انعكاسي منفصل", fr: "pronominal séparable", en: "separable reflexive" } },
    { de: "sich entspannen", tr: { ar: "يسترخي", fr: "se détendre", en: "to relax" }, example: { de: "Abends entspanne ich mich vor dem Fernseher.", ar: "مساءً أسترخي أمام التلفاز.", fr: "Le soir, je me détends devant la télé.", en: "In the evening I relax in front of the TV." }, category: { ar: "فعل انعكاسي", fr: "pronominal", en: "reflexive" } },
    { de: "sich ansehen", tr: { ar: "يشاهد (لنفسه)", fr: "regarder (se)", en: "to watch (sth)" }, example: { de: "Ich sehe mir heute einen Film an.", ar: "سأشاهد فيلماً اليوم.", fr: "Je me regarde un film aujourd'hui.", en: "I'm watching a film today." }, category: { ar: "فعل انعكاسي Dativ", fr: "pronominal datif", en: "dative reflexive" } },
    { de: "spannend", tr: { ar: "مشوّق / مثير", fr: "captivant", en: "exciting / gripping" }, example: { de: "Die Serie ist total spannend.", ar: "المسلسل مشوّق تماماً.", fr: "La série est totalement captivante.", en: "The series is totally gripping." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "langweilig", tr: { ar: "مملّ", fr: "ennuyeux", en: "boring" }, example: { de: "Der Film war langweilig.", ar: "كان الفيلم مملّاً.", fr: "Le film était ennuyeux.", en: "The film was boring." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "traurig", tr: { ar: "حزين", fr: "triste", en: "sad" }, example: { de: "Das Ende war traurig.", ar: "كانت النهاية حزينة.", fr: "La fin était triste.", en: "The ending was sad." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "fernsehen", tr: { ar: "يشاهد التلفاز", fr: "regarder la télé", en: "to watch TV" }, example: { de: "Am Abend sehe ich fern.", ar: "في المساء أشاهد التلفاز.", fr: "Le soir, je regarde la télé.", en: "In the evening I watch TV." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "die Werbung", tr: { ar: "الإعلان", fr: "la publicité", en: "the advertising" }, example: { de: "Die Werbung nervt mich.", ar: "الإعلان يزعجني.", fr: "La publicité m'agace.", en: "The ads annoy me." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "die Handlung", tr: { ar: "الحبكة / الأحداث", fr: "l'intrigue", en: "the plot" }, example: { de: "Die Handlung ist kompliziert.", ar: "الحبكة معقّدة.", fr: "L'intrigue est compliquée.", en: "The plot is complicated." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
  ],
  grammatik: [
    {
      title: { ar: "الأفعال الانعكاسية مع ضمير الـ Akkusativ", fr: "Les verbes pronominaux avec pronom à l'accusatif", en: "Reflexive verbs with the accusative pronoun" },
      explanation: {
        ar: "الفعل الانعكاسي يحتاج ضميراً انعكاسياً يعود على الفاعل: mich, dich, sich, uns, euch, sich. مثل: sich freuen, sich ärgern, sich entspannen. «Ich freue mich»، «Er ärgert sich». الضمير يأتي عادةً بعد الفعل مباشرةً.",
        fr: "Le verbe pronominal exige un pronom réfléchi qui renvoie au sujet : mich, dich, sich, uns, euch, sich. Ex. : sich freuen, sich ärgern, sich entspannen. « Ich freue mich », « Er ärgert sich ». Le pronom suit en général directement le verbe.",
        en: "A reflexive verb needs a reflexive pronoun referring to the subject: mich, dich, sich, uns, euch, sich. E.g.: sich freuen, sich ärgern, sich entspannen. “Ich freue mich”, “Er ärgert sich”. The pronoun usually comes right after the verb.",
      },
      table: {
        headers: ["Person", "Reflexivpronomen (Akk)", "Beispiel"],
        rows: [
          ["ich", "mich", "Ich ärgere mich."],
          ["du", "dich", "Du freust dich."],
          ["er/sie/es", "sich", "Er entspannt sich."],
          ["wir / ihr / sie", "uns / euch / sich", "Wir freuen uns."],
        ],
      },
      examples: [
        { de: "Ich habe mich so über die Werbung geärgert!", ar: "لقد انزعجت كثيراً من الإعلان!", fr: "Je me suis tellement énervé à cause de la pub !", en: "I got so annoyed about the ads!" },
        { de: "Nach der Arbeit entspanne ich mich vor dem Fernseher.", ar: "بعد العمل أسترخي أمام التلفاز.", fr: "Après le travail, je me détends devant la télé.", en: "After work I relax in front of the TV." },
      ],
      mistakes: [
        { wrong: "Ich freue.", right: "Ich freue mich.", note: { ar: "الفعل الانعكاسي يلزمه ضمير انعكاسي.", fr: "Le verbe pronominal exige un pronom réfléchi.", en: "A reflexive verb needs its reflexive pronoun." } },
      ],
    },
    {
      title: { ar: "الضمير الانعكاسي في الـ Dativ", fr: "Le pronom réfléchi au datif", en: "The reflexive pronoun in the dative" },
      explanation: {
        ar: "عندما يوجد مفعول به (Akkusativ) آخر في الجملة، يأتي الضمير الانعكاسي في الـ Dativ: mir, dir, sich, uns, euch, sich. مثل: «Ich sehe mir einen Film an»، «Ich stelle mir das schön vor». يختلف ضمير الـ ich/du فقط (mir/dir).",
        fr: "Quand la phrase a déjà un complément d'objet (accusatif), le pronom réfléchi passe au datif : mir, dir, sich, uns, euch, sich. Ex. : « Ich sehe mir einen Film an », « Ich stelle mir das schön vor ». Seuls ich/du changent (mir/dir).",
        en: "When the sentence already has an accusative object, the reflexive pronoun is in the dative: mir, dir, sich, uns, euch, sich. E.g.: “Ich sehe mir einen Film an”, “Ich stelle mir das schön vor”. Only ich/du change (mir/dir).",
      },
      table: {
        headers: ["Person", "Dativ", "Beispiel"],
        rows: [
          ["ich", "mir", "Ich sehe mir die Folge an."],
          ["du", "dir", "Du siehst dir den Film an."],
          ["er/sie/es", "sich", "Sie sieht sich die Serie an."],
        ],
      },
      examples: [
        { de: "Ich sehe mir am Wochenende die ganze Staffel an.", ar: "سأشاهد الموسم كلّه في عطلة نهاية الأسبوع.", fr: "Je me regarde toute la saison ce week-end.", en: "I'm watching the whole season this weekend." },
        { de: "Kannst du dir das vorstellen?", ar: "هل تستطيع تخيّل ذلك؟", fr: "Peux-tu te l'imaginer ?", en: "Can you imagine that?" },
      ],
      mistakes: [
        { wrong: "Ich sehe mich einen Film an.", right: "Ich sehe mir einen Film an.", note: { ar: "مع مفعول Akkusativ (einen Film) الضمير الانعكاسي Dativ: mir.", fr: "Avec un objet accusatif (einen Film), le réfléchi passe au datif : mir.", en: "With an accusative object (einen Film), the reflexive is dative: mir." } },
      ],
    },
    {
      title: { ar: "أفعال انعكاسية مع حرف جرّ ثابت", fr: "Verbes pronominaux à préposition fixe", en: "Reflexive verbs with a fixed preposition" },
      explanation: {
        ar: "كثير من الأفعال الانعكاسية ترتبط بحرف جرّ ثابت: sich ärgern über + Akk، sich freuen auf/über + Akk، sich interessieren für + Akk، sich aufregen über + Akk. يُحفظ الحرف مع الفعل.",
        fr: "Beaucoup de verbes pronominaux ont une préposition fixe : sich ärgern über + acc., sich freuen auf/über + acc., sich interessieren für + acc., sich aufregen über + acc. On apprend la préposition avec le verbe.",
        en: "Many reflexive verbs have a fixed preposition: sich ärgern über + acc., sich freuen auf/über + acc., sich interessieren für + acc., sich aufregen über + acc. Learn the preposition with the verb.",
      },
      table: {
        headers: ["Verb + Präposition", "Kasus", "Beispiel"],
        rows: [
          ["sich ärgern über", "Akkusativ", "über den Film"],
          ["sich freuen auf", "Akkusativ", "auf die Folge"],
          ["sich interessieren für", "Akkusativ", "für Serien"],
        ],
      },
      examples: [
        { de: "Ich interessiere mich sehr für Dokumentationen.", ar: "أهتمّ كثيراً بالأفلام الوثائقية.", fr: "Je m'intéresse beaucoup aux documentaires.", en: "I'm very interested in documentaries." },
        { de: "Freust du dich auf die neue Folge?", ar: "هل تتطلّع إلى الحلقة الجديدة؟", fr: "Tu te réjouis du nouvel épisode ?", en: "Are you looking forward to the new episode?" },
      ],
      mistakes: [
        { wrong: "Ich interessiere mich auf Serien.", right: "Ich interessiere mich für Serien.", note: { ar: "sich interessieren يلزمه für.", fr: "sich interessieren exige für.", en: "sich interessieren requires für." } },
      ],
    },
  ],
  redemittel: [
    { de: "Ich hab' mich so geärgert!", tr: { ar: "لقد انزعجت كثيراً!", fr: "Je me suis tellement énervé !", en: "I got so annoyed!" } },
    { de: "Die Serie finde ich total spannend / langweilig.", tr: { ar: "أجد المسلسل مشوّقاً تماماً / مملّاً.", fr: "Je trouve la série très captivante / ennuyeuse.", en: "I find the series really gripping / boring." } },
    { de: "Worum geht es in der Folge?", tr: { ar: "عمّ تدور الحلقة؟", fr: "De quoi parle l'épisode ?", en: "What's the episode about?" } },
    { de: "Ich freue mich schon auf die nächste Staffel.", tr: { ar: "أتطلّع بفرح إلى الموسم القادم.", fr: "Je me réjouis déjà de la prochaine saison.", en: "I'm already looking forward to the next season." } },
    { de: "Reg dich nicht auf, es ist nur ein Film!", tr: { ar: "لا تنفعل، إنّه مجرّد فيلم!", fr: "Ne t'emporte pas, ce n'est qu'un film !", en: "Don't get worked up, it's just a film!" } },
    { de: "Kannst du mir die Serie empfehlen?", tr: { ar: "هل يمكنك أن تنصحني بالمسلسل؟", fr: "Peux-tu me recommander la série ?", en: "Can you recommend the series to me?" } },
  ],
  dialog: [
    { speaker: "Nora", de: "Hast du gestern die letzte Folge gesehen? Ich hab' mich so geärgert!", tr: { ar: "هل شاهدت الحلقة الأخيرة أمس؟ لقد انزعجت كثيراً!", fr: "Tu as vu le dernier épisode hier ? Je me suis tellement énervée !", en: "Did you watch the last episode yesterday? I got so annoyed!" } },
    { speaker: "Ben", de: "Worüber hast du dich denn geärgert?", tr: { ar: "ممّ انزعجت إذن؟", fr: "À propos de quoi t'es-tu énervée ?", en: "What did you get annoyed about?" } },
    { speaker: "Nora", de: "Über das Ende! Es war so traurig und unlogisch.", tr: { ar: "من النهاية! كانت حزينة وغير منطقية جدّاً.", fr: "À propos de la fin ! C'était si triste et illogique.", en: "About the ending! It was so sad and illogical." } },
    { speaker: "Ben", de: "Reg dich nicht auf. Dafür freue ich mich schon auf die neue Staffel.", tr: { ar: "لا تنفعلي. في المقابل أنا متحمّس للموسم الجديد.", fr: "Ne t'emporte pas. En revanche, je me réjouis de la nouvelle saison.", en: "Don't get worked up. On the other hand, I'm looking forward to the new season." } },
    { speaker: "Nora", de: "Ich auch. Heute Abend sehe ich mir zur Entspannung eine Komödie an.", tr: { ar: "وأنا أيضاً. الليلة سأشاهد كوميديا للاسترخاء.", fr: "Moi aussi. Ce soir, je me regarde une comédie pour me détendre.", en: "Me too. Tonight I'll watch a comedy to relax." } },
    { speaker: "Ben", de: "Gute Idee. Interessierst du dich eigentlich auch für Krimis?", tr: { ar: "فكرة جيّدة. هل تهتمّين أيضاً بالأفلام البوليسية؟", fr: "Bonne idée. T'intéresses-tu aussi aux polars, au fait ?", en: "Good idea. Are you actually into crime stories too?" } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Moderator", de: "Welche Serie können Sie unseren Hörern empfehlen?", tr: { ar: "أيّ مسلسل تنصح به مستمعينا؟", fr: "Quelle série pouvez-vous recommander à nos auditeurs ?", en: "Which series can you recommend to our listeners?" } },
      { speaker: "Gast", de: "Einen spannenden Krimi. Ich interessiere mich sehr für die Handlung.", tr: { ar: "فيلماً بوليسياً مشوّقاً. أهتمّ كثيراً بالحبكة.", fr: "Un polar captivant. Je m'intéresse beaucoup à l'intrigue.", en: "A gripping crime series. I'm very interested in the plot." } },
      { speaker: "Moderator", de: "Und worüber ärgern Sie sich beim Fernsehen?", tr: { ar: "وممّ تنزعج عند مشاهدة التلفاز؟", fr: "Et qu'est-ce qui vous énerve en regardant la télé ?", en: "And what annoys you when watching TV?" } },
      { speaker: "Gast", de: "Über die Werbung! Die regt mich jedes Mal auf.", tr: { ar: "من الإعلانات! تثير غضبي في كلّ مرّة.", fr: "La publicité ! Ça m'énerve à chaque fois.", en: "The ads! They get me worked up every time." } },
    ],
    questions: [
      { q: { de: "Wofür interessiert sich der Gast?", ar: "بماذا يهتمّ الضيف؟", fr: "À quoi s'intéresse l'invité ?", en: "What is the guest interested in?" }, a: { de: "Für die Handlung.", ar: "بالحبكة.", fr: "À l'intrigue.", en: "In the plot." } },
      { q: { de: "Worüber ärgert er sich?", ar: "ممّ ينزعج؟", fr: "Qu'est-ce qui l'énerve ?", en: "What annoys him?" }, a: { de: "Über die Werbung.", ar: "من الإعلانات.", fr: "La publicité.", en: "The ads." } },
    ],
    speaking: [
      { de: "Erzählen Sie von einer Serie und Ihren Gefühlen (sich freuen / sich ärgern über).", ar: "تحدّث عن مسلسل ومشاعرك (sich freuen / sich ärgern über).", fr: "Parlez d'une série et de vos émotions (sich freuen / sich ärgern über).", en: "Talk about a series and your feelings (sich freuen / sich ärgern über)." },
      { de: "Fragen Sie: „Wofür interessierst du dich?“", ar: "اسأل: «بماذا تهتمّ؟».", fr: "Demandez : « À quoi t'intéresses-tu ? ».", en: "Ask: “What are you interested in?”" },
    ],
  },
  lesenSchreiben: {
    text: "Früher habe ich kaum ferngesehen, aber seit einem Jahr interessiere ich mich sehr für Serien. Besonders Krimis finde ich spannend. Am Wochenende sehe ich mir manchmal die ganze Staffel an – das ist meine Art, mich zu entspannen. Letzte Woche habe ich mich allerdings richtig geärgert: Mein Lieblingskrimi hatte ein total unlogisches Ende. Mein Bruder hat gesagt: „Reg dich nicht auf, es ist nur eine Serie!“ Er hat natürlich recht. Trotzdem freue ich mich schon auf die nächste Staffel. Und über die lange Werbung dazwischen ärgere ich mich jedes Mal.",
    textTr: {
      ar: "سابقاً كنت بالكاد أشاهد التلفاز، لكن منذ سنة أهتمّ كثيراً بالمسلسلات. أجد الأفلام البوليسية مشوّقة بوجه خاصّ. في عطلة نهاية الأسبوع أشاهد أحياناً الموسم كلّه — هذه طريقتي في الاسترخاء. الأسبوع الماضي انزعجت فعلاً: كان لفيلمي البوليسي المفضّل نهاية غير منطقية تماماً. قال أخي: «لا تنفعل، إنّه مجرّد مسلسل!» وهو محقّ طبعاً. ومع ذلك أتطلّع إلى الموسم القادم. ومن الإعلانات الطويلة بينها أنزعج في كلّ مرّة.",
      fr: "Avant, je ne regardais presque pas la télé, mais depuis un an, je m'intéresse beaucoup aux séries. Je trouve les polars particulièrement captivants. Le week-end, je me regarde parfois toute la saison – c'est ma façon de me détendre. La semaine dernière, je me suis pourtant vraiment énervé : mon polar préféré avait une fin totalement illogique. Mon frère a dit : « Ne t'emporte pas, ce n'est qu'une série ! » Il a raison, bien sûr. Malgré tout, je me réjouis déjà de la prochaine saison. Et la longue publicité entre les épisodes m'énerve à chaque fois.",
      en: "I used to hardly watch TV, but for a year now I've been very interested in series. I find crime dramas especially gripping. At the weekend I sometimes watch the whole season – that's my way of relaxing. Last week, though, I got really annoyed: my favourite crime series had a totally illogical ending. My brother said: “Don't get worked up, it's just a series!” He's right, of course. Even so, I'm already looking forward to the next season. And the long ads in between annoy me every time.",
    },
    questions: [
      { q: { de: "Wofür interessiert sich die Person seit einem Jahr?", ar: "بماذا تهتمّ الشخصية منذ سنة؟", fr: "À quoi s'intéresse la personne depuis un an ?", en: "What has the person been interested in for a year?" }, a: { de: "Für Serien.", ar: "بالمسلسلات.", fr: "Aux séries.", en: "In series." } },
      { q: { de: "Worüber hat sie sich geärgert?", ar: "ممّ انزعجت؟", fr: "Qu'est-ce qui l'a énervée ?", en: "What did she get annoyed about?" }, a: { de: "Über das unlogische Ende.", ar: "من النهاية غير المنطقية.", fr: "La fin illogique.", en: "The illogical ending." } },
    ],
    writingPrompt: { ar: "اكتب عن مسلسل/فيلم أعجبك أو أزعجك (أفعال انعكاسية + حرف جرّ).", fr: "Écrivez sur une série/un film qui vous a plu ou énervé (verbes pronominaux + préposition).", en: "Write about a series/film you liked or that annoyed you (reflexive verbs + preposition)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت التحدّث عن المسلسلات والأفلام والمشاعر، والأفعال الانعكاسية في Akkusativ وDativ، وربطها بحروف الجرّ.",
      fr: "Vous avez appris à parler de séries/films et d'émotions, les verbes pronominaux à l'accusatif et au datif, et leurs prépositions.",
      en: "You learned to talk about series/films and feelings, reflexive verbs in the accusative and dative, and their prepositions.",
    },
    vocab: ["die Serie / der Film / die Folge / die Staffel", "der Krimi / die Komödie / der Streamingdienst", "sich ärgern / sich freuen / sich interessieren / sich aufregen", "sich entspannen / sich ansehen / fernsehen", "spannend / langweilig / traurig"],
    grammar: [
      { ar: "Akk-Reflexivpronomen: mich/dich/sich/uns/euch/sich", fr: "réfléchi acc. : mich/dich/sich/uns/euch/sich", en: "accusative reflexive: mich/dich/sich/uns/euch/sich" },
      { ar: "Dativ-Reflexiv mit Akk-Objekt: mir/dir/sich", fr: "réfléchi datif avec objet acc. : mir/dir/sich", en: "dative reflexive with an acc. object: mir/dir/sich" },
      { ar: "sich ärgern über / sich freuen auf / sich interessieren für (+ Akk)", fr: "sich ärgern über / sich freuen auf / sich interessieren für (+ acc.)", en: "sich ärgern über / sich freuen auf / sich interessieren für (+ acc.)" },
    ],
    expressions: ["Ich hab' mich so geärgert!", "Worüber ärgerst du dich?", "Ich freue mich auf …"],
  },
  wiederholung: {
    overview: {
      ar: "راجع ضمائر الانعكاس (Akk/Dat) والأفعال الانعكاسية بحروف الجرّ، وتدرّب على وصف مشاعرك تجاه مسلسل.",
      fr: "Révisez les pronoms réfléchis (acc./dat.) et les verbes pronominaux à préposition ; décrivez vos émotions face à une série.",
      en: "Review reflexive pronouns (acc./dat.) and reflexive verbs with prepositions; describe your feelings about a series.",
    },
    points: [
      { de: "Ich freue mich. (Akk)", ar: "ضمير انعكاسي Akkusativ.", fr: "pronom réfléchi accusatif.", en: "accusative reflexive pronoun." },
      { de: "Ich sehe mir den Film an. (Dat)", ar: "Dativ مع مفعول Akkusativ.", fr: "datif avec objet accusatif.", en: "dative with an accusative object." },
      { de: "Ich ärgere mich über das Ende.", ar: "فعل انعكاسي + über + Akk.", fr: "pronominal + über + acc.", en: "reflexive + über + acc." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "fill", prompt: { ar: "أكمل ضمير الانعكاس (ich, Akk).", fr: "Complétez le pronom réfléchi (ich, acc.).", en: "Fill in the reflexive pronoun (ich, acc.)." }, question: "Ich freue ___ auf die neue Folge.", answer: "mich" },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر حرف الجرّ الصحيح.", fr: "Choisissez la bonne préposition.", en: "Choose the correct preposition." }, question: "Ich interessiere mich ___ Krimis.", options: ["für", "auf", "über"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الفعل الانعكاسي مع معناه.", fr: "Associez le verbe pronominal à son sens.", en: "Match the reflexive verb to its meaning." },
      pairs: [
        { de: "sich ärgern", tr: { ar: "ينزعج", fr: "s'énerver", en: "to get annoyed" } },
        { de: "sich freuen", tr: { ar: "يفرح", fr: "se réjouir", en: "to be glad" } },
        { de: "sich entspannen", tr: { ar: "يسترخي", fr: "se détendre", en: "to relax" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل ضمير الانعكاس (ich, Dativ مع مفعول).", fr: "Complétez le réfléchi (ich, datif avec objet).", en: "Fill in the reflexive (ich, dative with object)." }, question: "Ich sehe ___ den Film an.", answer: "mir" },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "أكمل ضمير الانعكاس (er, Akk).", fr: "Complétez (er, acc.).", en: "Fill in (er, acc.)." }, question: "Er ärgert ___ über die Werbung.", answer: "sich" },
    { id: "t2", type: "mcq", prompt: { ar: "اختر حرف الجرّ مع sich freuen (مستقبل).", fr: "Choisissez la préposition (sich freuen, futur).", en: "Choose the preposition (sich freuen, future)." }, question: "Ich freue mich ___ die nächste Staffel.", options: ["auf", "für", "an"], correct: 0 },
    { id: "t3", type: "mcq", prompt: { ar: "اختر الجملة الصحيحة (Dativ-Reflexiv).", fr: "Choisissez la phrase correcte (réfléchi datif).", en: "Choose the correct sentence (dative reflexive)." }, question: "richtig:", options: ["Ich sehe mir eine Serie an.", "Ich sehe mich eine Serie an.", "Ich sehe mein eine Serie an."], correct: 0 },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «spannend»؟", fr: "Que signifie « spannend » ?", en: "What does “spannend” mean?" }, question: "spannend", options: ["مشوّق / captivant / gripping", "مملّ / ennuyeux / boring", "حزين / triste / sad"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «die Folge»؟", fr: "Que signifie « die Folge » ?", en: "What does “die Folge” mean?" }, question: "die Folge", options: ["الحلقة / l'épisode / the episode", "الموسم / la saison / the season", "البرنامج / l'émission / the show"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.2 · Lektion 17 — „Teamarbeit“ (Beruf – im Team arbeiten)           */
/* Grammatik: Verben/Adjektive + Präposition · Frage-/Pronominaladverbien   */
/* ===================================================================== */

const L17: LessonContent = {
  lernziele: [
    { ar: "الحديث عن العمل الجماعي والتعاون في الفريق.", fr: "Parler du travail en équipe et de la coopération.", en: "Talk about teamwork and cooperation." },
    { ar: "استعمال أفعال وصفات وتعابير بحرف جرّ ثابت.", fr: "Utiliser verbes, adjectifs et expressions à préposition fixe.", en: "Use verbs, adjectives and expressions with a fixed preposition." },
    { ar: "السؤال بـ Wo(r)+حرف الجرّ والإجابة بـ Da(r)+حرف الجرّ.", fr: "Interroger avec Wo(r)+préposition et répondre avec Da(r)+préposition.", en: "Ask with Wo(r)+preposition and answer with Da(r)+preposition." },
    { ar: "التمييز بين السؤال عن شخص وعن شيء.", fr: "Distinguer la question sur une personne et sur une chose.", en: "Distinguish asking about a person vs. a thing." },
  ],
  wortschatz: [
    { de: "Teamarbeit", article: "die", plural: "—", tr: { ar: "العمل الجماعي", fr: "le travail d'équipe", en: "teamwork" }, example: { de: "Teamarbeit ist bei uns wichtig.", ar: "العمل الجماعي مهمّ عندنا.", fr: "Le travail d'équipe est important chez nous.", en: "Teamwork is important here." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Team", article: "das", plural: "Teams", tr: { ar: "الفريق", fr: "l'équipe", en: "the team" }, example: { de: "Unser Team ist klein, aber stark.", ar: "فريقنا صغير لكنه قويّ.", fr: "Notre équipe est petite mais forte.", en: "Our team is small but strong." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kollegin", article: "die", plural: "Kolleginnen", tr: { ar: "الزميلة", fr: "la collègue", en: "the colleague (female)" }, example: { de: "Meine Kollegin hilft mir oft.", ar: "زميلتي تساعدني كثيراً.", fr: "Ma collègue m'aide souvent.", en: "My colleague often helps me." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Projekt", article: "das", plural: "Projekte", tr: { ar: "المشروع", fr: "le projet", en: "the project" }, example: { de: "Wir arbeiten an einem neuen Projekt.", ar: "نعمل على مشروع جديد.", fr: "Nous travaillons sur un nouveau projet.", en: "We're working on a new project." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Besprechung", article: "die", plural: "Besprechungen", tr: { ar: "الاجتماع", fr: "la réunion", en: "the meeting" }, example: { de: "Die Besprechung dauert eine Stunde.", ar: "يستمرّ الاجتماع ساعة.", fr: "La réunion dure une heure.", en: "The meeting lasts an hour." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Lösung", article: "die", plural: "Lösungen", tr: { ar: "الحلّ", fr: "la solution", en: "the solution" }, example: { de: "Wir suchen gemeinsam eine Lösung.", ar: "نبحث معاً عن حلّ.", fr: "Nous cherchons ensemble une solution.", en: "We're looking for a solution together." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Aufgabe", article: "die", plural: "Aufgaben", tr: { ar: "المهمّة", fr: "la tâche", en: "the task" }, example: { de: "Jeder übernimmt eine Aufgabe.", ar: "كلّ واحد يتولّى مهمّة.", fr: "Chacun prend en charge une tâche.", en: "Everyone takes on a task." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "sich kümmern", tr: { ar: "يعتني بـ", fr: "s'occuper de", en: "to take care of" }, example: { de: "Ich kümmere mich um die Technik.", ar: "أعتني بالجانب التقني.", fr: "Je m'occupe de la technique.", en: "I take care of the technical side." }, category: { ar: "فعل + um + Akk", fr: "verbe + um + acc.", en: "verb + um + acc." } },
    { de: "warten", tr: { ar: "ينتظر", fr: "attendre", en: "to wait" }, example: { de: "Wir warten auf deine Antwort.", ar: "ننتظر جوابك.", fr: "Nous attendons ta réponse.", en: "We're waiting for your answer." }, category: { ar: "فعل + auf + Akk", fr: "verbe + auf + acc.", en: "verb + auf + acc." } },
    { de: "sich verlassen", tr: { ar: "يعتمد على", fr: "compter sur", en: "to rely on" }, example: { de: "Ich verlasse mich auf mein Team.", ar: "أعتمد على فريقي.", fr: "Je compte sur mon équipe.", en: "I rely on my team." }, category: { ar: "فعل + auf + Akk", fr: "verbe + auf + acc.", en: "verb + auf + acc." } },
    { de: "gehören", tr: { ar: "ينتمي إلى", fr: "faire partie de", en: "to belong to" }, example: { de: "Das gehört zu meinen Aufgaben.", ar: "هذا من مهامّي.", fr: "Cela fait partie de mes tâches.", en: "That's part of my tasks." }, category: { ar: "فعل + zu + Dat", fr: "verbe + zu + dat.", en: "verb + zu + dat." } },
    { de: "teilnehmen", tr: { ar: "يشارك في", fr: "participer à", en: "to take part in" }, example: { de: "Ich nehme an der Besprechung teil.", ar: "أشارك في الاجتماع.", fr: "Je participe à la réunion.", en: "I take part in the meeting." }, category: { ar: "فعل + an + Dat", fr: "verbe + an + dat.", en: "verb + an + dat." } },
    { de: "zufrieden", tr: { ar: "راضٍ", fr: "satisfait", en: "satisfied" }, example: { de: "Die Chefin ist mit uns zufrieden.", ar: "المديرة راضية عنّا.", fr: "La cheffe est satisfaite de nous.", en: "The boss is satisfied with us." }, category: { ar: "صفة + mit + Dat", fr: "adjectif + mit + dat.", en: "adjective + mit + dat." } },
    { de: "stolz", tr: { ar: "فخور بـ", fr: "fier de", en: "proud of" }, example: { de: "Wir sind stolz auf das Ergebnis.", ar: "نحن فخورون بالنتيجة.", fr: "Nous sommes fiers du résultat.", en: "We're proud of the result." }, category: { ar: "صفة + auf + Akk", fr: "adjectif + auf + acc.", en: "adjective + auf + acc." } },
    { de: "verantwortlich", tr: { ar: "مسؤول عن", fr: "responsable de", en: "responsible for" }, example: { de: "Wer ist für das Projekt verantwortlich?", ar: "من المسؤول عن المشروع؟", fr: "Qui est responsable du projet ?", en: "Who is responsible for the project?" }, category: { ar: "صفة + für + Akk", fr: "adjectif + für + acc.", en: "adjective + für + acc." } },
    { de: "sich einigen", tr: { ar: "يتّفق", fr: "se mettre d'accord", en: "to agree" }, example: { de: "Wir einigen uns auf einen Termin.", ar: "نتّفق على موعد.", fr: "Nous nous mettons d'accord sur une date.", en: "We agree on a date." }, category: { ar: "فعل + auf + Akk", fr: "verbe + auf + acc.", en: "verb + auf + acc." } },
    { de: "der Streit", tr: { ar: "الخلاف", fr: "la dispute", en: "the dispute" }, example: { de: "Im Team gibt es selten Streit.", ar: "نادراً ما يحدث خلاف في الفريق.", fr: "Il y a rarement des disputes dans l'équipe.", en: "There's rarely a dispute in the team." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "zuverlässig", tr: { ar: "موثوق", fr: "fiable", en: "reliable" }, example: { de: "Er ist ein zuverlässiger Kollege.", ar: "هو زميل موثوق.", fr: "C'est un collègue fiable.", en: "He's a reliable colleague." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "gemeinsam", tr: { ar: "معاً / مشترك", fr: "ensemble / commun", en: "together / joint" }, example: { de: "Wir lösen das Problem gemeinsam.", ar: "نحلّ المشكلة معاً.", fr: "Nous résolvons le problème ensemble.", en: "We solve the problem together." }, category: { ar: "ظرف/صفة", fr: "adverbe/adjectif", en: "adverb/adjective" } },
    { de: "sich bedanken", tr: { ar: "يشكر", fr: "remercier", en: "to thank" }, example: { de: "Ich bedanke mich bei meinem Team.", ar: "أشكر فريقي.", fr: "Je remercie mon équipe.", en: "I thank my team." }, category: { ar: "فعل + bei + Dat", fr: "verbe + bei + dat.", en: "verb + bei + dat." } },
  ],
  grammatik: [
    {
      title: { ar: "أفعال بحرف جرّ ثابت", fr: "Verbes à préposition fixe", en: "Verbs with a fixed preposition" },
      explanation: {
        ar: "كثير من الأفعال تلزمها حروف جرّ محدّدة، ويحدّد الحرف الحالة: warten auf + Akk، sich verlassen auf + Akk، teilnehmen an + Dat، gehören zu + Dat، sich kümmern um + Akk. يُحفظ الفعل مع حرفه وحالته.",
        fr: "Beaucoup de verbes exigent une préposition précise, qui impose le cas : warten auf + acc., sich verlassen auf + acc., teilnehmen an + dat., gehören zu + dat., sich kümmern um + acc. On apprend le verbe avec sa préposition et son cas.",
        en: "Many verbs require a specific preposition, which fixes the case: warten auf + acc., sich verlassen auf + acc., teilnehmen an + dat., gehören zu + dat., sich kümmern um + acc. Learn the verb with its preposition and case.",
      },
      table: {
        headers: ["Verb + Präposition", "Kasus"],
        rows: [
          ["warten auf", "Akkusativ"],
          ["teilnehmen an", "Dativ"],
          ["sich kümmern um", "Akkusativ"],
          ["gehören zu", "Dativ"],
        ],
      },
      examples: [
        { de: "Wir warten auf die Entscheidung der Chefin.", ar: "ننتظر قرار المديرة.", fr: "Nous attendons la décision de la cheffe.", en: "We're waiting for the boss's decision." },
        { de: "Alle nehmen an der Besprechung teil.", ar: "الجميع يشاركون في الاجتماع.", fr: "Tous participent à la réunion.", en: "Everyone takes part in the meeting." },
      ],
      mistakes: [
        { wrong: "Ich warte auf dich. → Ich warte für dich.", right: "Ich warte auf dich.", note: { ar: "warten يلزمه auf + Akk.", fr: "warten exige auf + acc.", en: "warten requires auf + acc." } },
      ],
    },
    {
      title: { ar: "صفات وتعابير بحرف جرّ ثابت", fr: "Adjectifs et expressions à préposition fixe", en: "Adjectives and expressions with a fixed preposition" },
      explanation: {
        ar: "صفات كثيرة تُستعمل مع حرف جرّ ثابت: zufrieden mit + Dat، stolz auf + Akk، verantwortlich für + Akk، freundlich zu + Dat. تُحفظ مثل الأفعال.",
        fr: "De nombreux adjectifs s'emploient avec une préposition fixe : zufrieden mit + dat., stolz auf + acc., verantwortlich für + acc., freundlich zu + dat. On les apprend comme les verbes.",
        en: "Many adjectives take a fixed preposition: zufrieden mit + dat., stolz auf + acc., verantwortlich für + acc., freundlich zu + dat. Learn them like the verbs.",
      },
      table: {
        headers: ["Adjektiv + Präposition", "Kasus"],
        rows: [
          ["zufrieden mit", "Dativ"],
          ["stolz auf", "Akkusativ"],
          ["verantwortlich für", "Akkusativ"],
        ],
      },
      examples: [
        { de: "Ich bin mit der Teamarbeit sehr zufrieden.", ar: "أنا راضٍ جدّاً عن العمل الجماعي.", fr: "Je suis très satisfait du travail d'équipe.", en: "I'm very satisfied with the teamwork." },
        { de: "Wir sind stolz auf unser Ergebnis.", ar: "نحن فخورون بنتيجتنا.", fr: "Nous sommes fiers de notre résultat.", en: "We're proud of our result." },
      ],
      mistakes: [
        { wrong: "stolz für", right: "stolz auf", note: { ar: "stolz يلزمه auf + Akk.", fr: "stolz exige auf + acc.", en: "stolz requires auf + acc." } },
      ],
    },
    {
      title: { ar: "أدوات الاستفهام والضمائر: Wo(r)+Präp / Da(r)+Präp", fr: "Interrogatifs et pronoms : Wo(r)+prép / Da(r)+prép", en: "Question words and pronouns: Wo(r)+prep / Da(r)+prep" },
      explanation: {
        ar: "للسؤال عن شيء: Wo + حرف الجرّ (Worauf? Worüber? Womit?)، وإذا بدأ الحرف بحرف علّة نُدخل r: Worauf, Woran. للإجابة عن شيء: Da + حرف الجرّ (Darauf, Darüber, Damit). أمّا للسؤال/الإجابة عن شخص فنستعمل حرف الجرّ + wen/wem أو الضمير: Auf wen? – Auf ihn.",
        fr: "Pour une chose : Wo + préposition (Worauf ? Worüber ? Womit ?), avec un r si la préposition commence par une voyelle (Worauf, Woran). Réponse (chose) : Da + préposition (Darauf, Darüber, Damit). Pour une personne : préposition + wen/wem, réponse préposition + pronom : Auf wen ? – Auf ihn.",
        en: "For a thing: Wo + preposition (Worauf? Worüber? Womit?), inserting r before a vowel (Worauf, Woran). Answer (thing): Da + preposition (Darauf, Darüber, Damit). For a person: preposition + wen/wem, answer preposition + pronoun: Auf wen? – Auf ihn.",
      },
      table: {
        headers: ["", "Sache", "Person"],
        rows: [
          ["Frage", "Worauf wartest du?", "Auf wen wartest du?"],
          ["Antwort", "Darauf (auf das Ergebnis).", "Auf ihn (auf den Chef)."],
          ["Beispiel", "Womit arbeitest du?", "Mit wem arbeitest du?"],
        ],
      },
      examples: [
        { de: "Worüber habt ihr in der Besprechung gesprochen?", ar: "عمّ تحدّثتم في الاجتماع؟", fr: "De quoi avez-vous parlé en réunion ?", en: "What did you talk about in the meeting?" },
        { de: "Auf wen können wir uns verlassen? – Auf dich!", ar: "على من نستطيع الاعتماد؟ – عليك!", fr: "Sur qui pouvons-nous compter ? – Sur toi !", en: "Who can we rely on? – On you!" },
      ],
      mistakes: [
        { wrong: "Über was sprecht ihr?", right: "Worüber sprecht ihr?", note: { ar: "للشيء نستعمل Wo(r)+Präp، لا „über was“.", fr: "Pour une chose : Wo(r)+prép, pas « über was ».", en: "For a thing use Wo(r)+prep, not “über was”." } },
      ],
    },
  ],
  redemittel: [
    { de: "Worauf müssen wir uns einigen?", tr: { ar: "علام يجب أن نتّفق؟", fr: "Sur quoi devons-nous nous mettre d'accord ?", en: "What do we need to agree on?" } },
    { de: "Ich kümmere mich um …, und du übernimmst …", tr: { ar: "أنا أعتني بـ…، وأنت تتولّى …", fr: "Je m'occupe de…, et tu prends en charge…", en: "I'll take care of …, and you take on …" } },
    { de: "Darauf kannst du dich verlassen.", tr: { ar: "يمكنك الاعتماد على ذلك.", fr: "Tu peux compter là-dessus.", en: "You can rely on that." } },
    { de: "Ich bin mit dem Ergebnis sehr zufrieden.", tr: { ar: "أنا راضٍ جدّاً عن النتيجة.", fr: "Je suis très satisfait du résultat.", en: "I'm very satisfied with the result." } },
    { de: "Lass uns gemeinsam eine Lösung finden.", tr: { ar: "لنجد حلّاً معاً.", fr: "Trouvons une solution ensemble.", en: "Let's find a solution together." } },
    { de: "Vielen Dank – darauf bin ich stolz!", tr: { ar: "شكراً جزيلاً — أنا فخور بذلك!", fr: "Merci beaucoup – j'en suis fier !", en: "Thanks a lot – I'm proud of that!" } },
  ],
  dialog: [
    { speaker: "Teamleiter", de: "Wir starten morgen das neue Projekt. Worum sollen wir uns zuerst kümmern?", tr: { ar: "نبدأ المشروع الجديد غداً. بماذا نعتني أوّلاً؟", fr: "Nous lançons le nouveau projet demain. De quoi devons-nous nous occuper d'abord ?", en: "We start the new project tomorrow. What should we take care of first?" } },
    { speaker: "Sara", de: "Ich kümmere mich um den Zeitplan. Darauf kannst du dich verlassen.", tr: { ar: "أنا أعتني بالجدول الزمني. يمكنك الاعتماد على ذلك.", fr: "Je m'occupe du planning. Tu peux compter là-dessus.", en: "I'll take care of the schedule. You can rely on that." } },
    { speaker: "Teamleiter", de: "Super. Und wer nimmt an der Besprechung mit dem Kunden teil?", tr: { ar: "رائع. ومن يشارك في الاجتماع مع العميل؟", fr: "Super. Et qui participe à la réunion avec le client ?", en: "Great. And who takes part in the meeting with the client?" } },
    { speaker: "Malik", de: "Ich. Ich bin für den Kontakt mit dem Kunden verantwortlich.", tr: { ar: "أنا. أنا المسؤول عن التواصل مع العميل.", fr: "Moi. Je suis responsable du contact avec le client.", en: "I am. I'm responsible for the contact with the client." } },
    { speaker: "Sara", de: "Worüber müssen wir uns heute noch einigen?", tr: { ar: "علام يجب أن نتّفق اليوم أيضاً؟", fr: "Sur quoi devons-nous encore nous mettre d'accord aujourd'hui ?", en: "What else do we need to agree on today?" } },
    { speaker: "Teamleiter", de: "Nur auf die Aufgabenverteilung. Dann sind wir fertig – gute Teamarbeit!", tr: { ar: "فقط على توزيع المهامّ. ثمّ ننتهي — عمل جماعي جيّد!", fr: "Seulement sur la répartition des tâches. Ensuite, c'est bon – bon travail d'équipe !", en: "Only on the task distribution. Then we're done – good teamwork!" } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Chefin", de: "Ich bin mit eurer Teamarbeit sehr zufrieden. Worauf seid ihr besonders stolz?", tr: { ar: "أنا راضية جدّاً عن عملكم الجماعي. بماذا تفتخرون خصوصاً؟", fr: "Je suis très satisfaite de votre travail d'équipe. De quoi êtes-vous particulièrement fiers ?", en: "I'm very satisfied with your teamwork. What are you especially proud of?" } },
      { speaker: "Mitarbeiter", de: "Auf die Lösung! Wir haben uns schnell geeinigt.", tr: { ar: "بالحلّ! اتّفقنا بسرعة.", fr: "De la solution ! Nous nous sommes mis d'accord vite.", en: "Of the solution! We agreed quickly." } },
      { speaker: "Chefin", de: "Und worum müsst ihr euch nächste Woche kümmern?", tr: { ar: "وبماذا عليكم الاعتناء الأسبوع القادم؟", fr: "Et de quoi devez-vous vous occuper la semaine prochaine ?", en: "And what do you have to take care of next week?" } },
      { speaker: "Mitarbeiter", de: "Um die Präsentation. Darauf bereiten wir uns schon vor.", tr: { ar: "بالعرض التقديمي. نستعدّ له بالفعل.", fr: "De la présentation. Nous nous y préparons déjà.", en: "The presentation. We're already preparing for it." } },
    ],
    questions: [
      { q: { de: "Worauf ist das Team stolz?", ar: "بماذا يفتخر الفريق؟", fr: "De quoi l'équipe est-elle fière ?", en: "What is the team proud of?" }, a: { de: "Auf die Lösung.", ar: "بالحلّ.", fr: "De la solution.", en: "Of the solution." } },
      { q: { de: "Worum müssen sie sich kümmern?", ar: "بماذا عليهم الاعتناء؟", fr: "De quoi doivent-ils s'occuper ?", en: "What do they have to take care of?" }, a: { de: "Um die Präsentation.", ar: "بالعرض التقديمي.", fr: "De la présentation.", en: "The presentation." } },
    ],
    speaking: [
      { de: "Verteilen Sie Aufgaben im Team (sich kümmern um, verantwortlich für).", ar: "وزّع المهامّ في الفريق (sich kümmern um, verantwortlich für).", fr: "Répartissez les tâches dans l'équipe (sich kümmern um, verantwortlich für).", en: "Distribute tasks in the team (sich kümmern um, verantwortlich für)." },
      { de: "Fragen Sie mit Worauf / Worüber / Auf wen.", ar: "اسأل بـ Worauf / Worüber / Auf wen.", fr: "Posez des questions avec Worauf / Worüber / Auf wen.", en: "Ask with Worauf / Worüber / Auf wen." },
    ],
  },
  lesenSchreiben: {
    text: "In meiner Firma arbeiten wir viel im Team, und ich mag das sehr. Jeder kümmert sich um bestimmte Aufgaben, aber bei Problemen suchen wir gemeinsam eine Lösung. Wichtig ist, dass man sich auf die Kolleginnen und Kollegen verlassen kann. In der wöchentlichen Besprechung sprechen wir darüber, woran wir gerade arbeiten und worauf wir uns einigen müssen. Natürlich gibt es manchmal Streit, aber wir bleiben freundlich zueinander. Am Ende eines Projekts bin ich immer stolz auf das Ergebnis – und ich bedanke mich bei allen für die gute Zusammenarbeit.",
    textTr: {
      ar: "في شركتي نعمل كثيراً ضمن فريق، وأحبّ ذلك كثيراً. كلّ واحد يعتني بمهامّ محدّدة، لكن عند المشاكل نبحث معاً عن حلّ. المهمّ أن يستطيع المرء الاعتماد على الزملاء والزميلات. في الاجتماع الأسبوعي نتحدّث عمّا نعمل عليه حالياً وعلام يجب أن نتّفق. طبعاً يحدث خلاف أحياناً، لكننا نبقى ودودين مع بعضنا. في نهاية كلّ مشروع أكون دائماً فخوراً بالنتيجة — وأشكر الجميع على التعاون الجيّد.",
      fr: "Dans mon entreprise, nous travaillons beaucoup en équipe, et j'aime beaucoup ça. Chacun s'occupe de tâches précises, mais en cas de problème, nous cherchons ensemble une solution. L'important, c'est de pouvoir compter sur les collègues. Lors de la réunion hebdomadaire, nous parlons de ce sur quoi nous travaillons et de ce sur quoi nous devons nous mettre d'accord. Bien sûr, il y a parfois des disputes, mais nous restons aimables les uns envers les autres. À la fin d'un projet, je suis toujours fier du résultat – et je remercie tout le monde pour la bonne collaboration.",
      en: "At my company we work a lot in a team, and I really like it. Everyone takes care of certain tasks, but when there are problems we look for a solution together. The important thing is that you can rely on your colleagues. In the weekly meeting we talk about what we're working on and what we need to agree on. Of course there's sometimes a dispute, but we stay friendly to each other. At the end of a project I'm always proud of the result – and I thank everyone for the good cooperation.",
    },
    questions: [
      { q: { de: "Was ist bei der Teamarbeit wichtig?", ar: "ما المهمّ في العمل الجماعي؟", fr: "Qu'est-ce qui est important dans le travail d'équipe ?", en: "What's important in teamwork?" }, a: { de: "Dass man sich auf die Kollegen verlassen kann.", ar: "أن يستطيع المرء الاعتماد على الزملاء.", fr: "Pouvoir compter sur les collègues.", en: "That you can rely on your colleagues." } },
      { q: { de: "Worauf ist die Person am Ende stolz?", ar: "بماذا تفتخر الشخصية في النهاية؟", fr: "De quoi la personne est-elle fière à la fin ?", en: "What is the person proud of at the end?" }, a: { de: "Auf das Ergebnis.", ar: "بالنتيجة.", fr: "Du résultat.", en: "Of the result." } },
    ],
    writingPrompt: { ar: "اكتب عن العمل ضمن فريق (أفعال/صفات بحرف جرّ + Worauf/Darauf).", fr: "Écrivez sur le travail en équipe (verbes/adjectifs à préposition + Worauf/Darauf).", en: "Write about working in a team (verbs/adjectives with prepositions + Worauf/Darauf)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الحديث عن العمل الجماعي، والأفعال والصفات بحرف جرّ ثابت، وأدوات Wo(r)/Da(r) للسؤال عن الأشياء.",
      fr: "Vous avez appris à parler du travail d'équipe, les verbes/adjectifs à préposition fixe et les Wo(r)/Da(r) pour les choses.",
      en: "You learned to talk about teamwork, verbs/adjectives with fixed prepositions, and Wo(r)/Da(r) for things.",
    },
    vocab: ["die Teamarbeit / das Team / das Projekt / die Besprechung", "die Lösung / die Aufgabe / der Streit", "warten auf / teilnehmen an / sich kümmern um / gehören zu", "zufrieden mit / stolz auf / verantwortlich für", "zuverlässig / gemeinsam"],
    grammar: [
      { ar: "Verb + Präposition (warten auf+Akk, teilnehmen an+Dat)", fr: "verbe + préposition (warten auf+acc., teilnehmen an+dat.)", en: "verb + preposition (warten auf+acc., teilnehmen an+dat.)" },
      { ar: "Adjektiv + Präposition (zufrieden mit, stolz auf)", fr: "adjectif + préposition (zufrieden mit, stolz auf)", en: "adjective + preposition (zufrieden mit, stolz auf)" },
      { ar: "Sache: Wo(r)+Präp / Da(r)+Präp · Person: Präp+wen/wem", fr: "chose : Wo(r)+prép / Da(r)+prép · personne : prép+wen/wem", en: "thing: Wo(r)+prep / Da(r)+prep · person: prep+wen/wem" },
    ],
    expressions: ["Worauf müssen wir uns einigen?", "Darauf kannst du dich verlassen.", "Ich bin stolz auf …"],
  },
  wiederholung: {
    overview: {
      ar: "راجع الأفعال والصفات بحروف الجرّ وأدوات Wo(r)/Da(r)، وتدرّب على توزيع مهامّ في فريق.",
      fr: "Révisez les verbes/adjectifs à préposition et Wo(r)/Da(r) ; répartissez des tâches en équipe.",
      en: "Review verbs/adjectives with prepositions and Wo(r)/Da(r); distribute tasks in a team.",
    },
    points: [
      { de: "Wir warten auf die Lösung.", ar: "warten auf + Akk.", fr: "warten auf + acc.", en: "warten auf + acc." },
      { de: "Worauf wartest du? – Darauf.", ar: "شيء: Wo(r)/Da(r).", fr: "chose : Wo(r)/Da(r).", en: "thing: Wo(r)/Da(r)." },
      { de: "Auf wen wartest du? – Auf ihn.", ar: "شخص: Präp + Pronomen.", fr: "personne : prép + pronom.", en: "person: prep + pronoun." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر حرف الجرّ الصحيح (warten).", fr: "Choisissez la préposition (warten).", en: "Choose the preposition (warten)." }, question: "Wir warten ___ das Ergebnis.", options: ["auf", "an", "für"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "أكمل أداة السؤال عن شيء (über).", fr: "Complétez l'interrogatif (chose, über).", en: "Fill in the question word (thing, über)." }, question: "___ sprecht ihr? – Über das Projekt.", answer: "Worüber" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الفعل/الصفة مع حرف جرّه.", fr: "Associez le verbe/adjectif à sa préposition.", en: "Match the verb/adjective to its preposition." },
      pairs: [
        { de: "teilnehmen …", tr: { ar: "an (+ Dativ)", fr: "an (+ datif)", en: "an (+ dative)" } },
        { de: "stolz …", tr: { ar: "auf (+ Akkusativ)", fr: "auf (+ accusatif)", en: "auf (+ accusative)" } },
        { de: "zufrieden …", tr: { ar: "mit (+ Dativ)", fr: "mit (+ datif)", en: "mit (+ dative)" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "اختر الإجابة عن شخص.", fr: "Choisissez la réponse (personne).", en: "Choose the answer (person)." }, question: "Auf wen verlässt du dich? – ___", options: ["Auf ihn.", "Darauf.", "Worauf."], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر حرف الجرّ (teilnehmen).", fr: "Choisissez la préposition (teilnehmen).", en: "Choose the preposition (teilnehmen)." }, question: "Ich nehme ___ der Besprechung teil.", options: ["an", "auf", "für"], correct: 0 },
    { id: "t2", type: "fill", prompt: { ar: "أكمل أداة السؤال عن شيء (auf).", fr: "Complétez l'interrogatif (chose, auf).", en: "Fill in the question word (thing, auf)." }, question: "___ müssen wir uns einigen? – Auf den Termin.", answer: "Worauf" },
    { id: "t3", type: "mcq", prompt: { ar: "اختر حرف الجرّ (stolz).", fr: "Choisissez la préposition (stolz).", en: "Choose the preposition (stolz)." }, question: "Wir sind stolz ___ das Ergebnis.", options: ["auf", "über", "für"], correct: 0 },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «die Lösung»؟", fr: "Que signifie « die Lösung » ?", en: "What does “die Lösung” mean?" }, question: "die Lösung", options: ["الحلّ / la solution / the solution", "المهمّة / la tâche / the task", "الخلاف / la dispute / the dispute"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «zuverlässig»؟", fr: "Que signifie « zuverlässig » ?", en: "What does “zuverlässig” mean?" }, question: "zuverlässig", options: ["موثوق / fiable / reliable", "فخور / fier / proud", "راضٍ / satisfait / satisfied"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.2 · Lektion 18 — „Muss nur noch schnell ...“ (Mediengewohnheiten)   */
/* Grammatik: Konnektor trotzdem (+ Kontrast obwohl / deshalb)             */
/* ===================================================================== */

const L18: LessonContent = {
  lernziele: [
    { ar: "التحدّث عن عادات استخدام الوسائط والإنترنت.", fr: "Parler des habitudes médiatiques et d'Internet.", en: "Talk about media and internet habits." },
    { ar: "استعمال الرابط trotzdem للتعبير عن التعارض.", fr: "Utiliser le connecteur trotzdem pour exprimer la concession.", en: "Use the connector trotzdem to express concession." },
    { ar: "التمييز بين deshalb (السبب) وtrotzdem (رغم ذلك).", fr: "Distinguer deshalb (cause) et trotzdem (malgré cela).", en: "Distinguish deshalb (reason) and trotzdem (despite that)." },
    { ar: "استعمال obwohl في الجملة الثانوية.", fr: "Utiliser obwohl dans la subordonnée.", en: "Use obwohl in a subordinate clause." },
  ],
  wortschatz: [
    { de: "Smartphone", article: "das", plural: "Smartphones", tr: { ar: "الهاتف الذكي", fr: "le smartphone", en: "the smartphone" }, example: { de: "Ich benutze mein Smartphone ständig.", ar: "أستخدم هاتفي الذكي باستمرار.", fr: "J'utilise mon smartphone en permanence.", en: "I use my smartphone constantly." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "App", article: "die", plural: "Apps", tr: { ar: "التطبيق", fr: "l'application", en: "the app" }, example: { de: "Diese App ist sehr praktisch.", ar: "هذا التطبيق عملي جدّاً.", fr: "Cette application est très pratique.", en: "This app is very practical." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Nachricht", article: "die", plural: "Nachrichten", tr: { ar: "الرسالة / الخبر", fr: "le message / la nouvelle", en: "the message / news" }, example: { de: "Ich schreibe dir gleich eine Nachricht.", ar: "سأكتب لك رسالة حالاً.", fr: "Je t'écris un message tout de suite.", en: "I'll write you a message right away." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Bildschirm", article: "der", plural: "Bildschirme", tr: { ar: "الشاشة", fr: "l'écran", en: "the screen" }, example: { de: "Ich sitze zu lange vor dem Bildschirm.", ar: "أجلس وقتاً طويلاً أمام الشاشة.", fr: "Je reste trop longtemps devant l'écran.", en: "I sit in front of the screen too long." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "soziales Netzwerk", article: "das", plural: "sozialen Netzwerke", tr: { ar: "الشبكة الاجتماعية", fr: "le réseau social", en: "the social network" }, example: { de: "Viele Jugendliche sind in sozialen Netzwerken aktiv.", ar: "كثير من الشباب نشيطون في الشبكات الاجتماعية.", fr: "Beaucoup de jeunes sont actifs sur les réseaux sociaux.", en: "Many young people are active on social networks." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "surfen", tr: { ar: "يتصفّح الإنترنت", fr: "surfer", en: "to surf (the net)" }, example: { de: "Abends surfe ich im Internet.", ar: "مساءً أتصفّح الإنترنت.", fr: "Le soir, je surfe sur Internet.", en: "In the evening I surf the internet." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "posten", tr: { ar: "ينشر (منشوراً)", fr: "poster / publier", en: "to post" }, example: { de: "Sie postet jeden Tag ein Foto.", ar: "تنشر صورة كلّ يوم.", fr: "Elle poste une photo chaque jour.", en: "She posts a photo every day." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "herunterladen", tr: { ar: "يُنزّل / يُحمّل", fr: "télécharger", en: "to download" }, example: { de: "Ich lade die App schnell herunter.", ar: "سأُنزّل التطبيق بسرعة.", fr: "Je télécharge vite l'application.", en: "I'll quickly download the app." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "scrollen", tr: { ar: "يمرّر (الشاشة)", fr: "faire défiler", en: "to scroll" }, example: { de: "Ich scrolle oft stundenlang.", ar: "كثيراً ما أمرّر ساعات.", fr: "Je fais souvent défiler pendant des heures.", en: "I often scroll for hours." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "ausschalten", tr: { ar: "يُطفئ", fr: "éteindre", en: "to switch off" }, example: { de: "Nachts schalte ich das Handy aus.", ar: "ليلاً أطفئ الهاتف.", fr: "La nuit, j'éteins le portable.", en: "At night I switch off the phone." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "online", tr: { ar: "متّصل / على الإنترنت", fr: "en ligne", en: "online" }, example: { de: "Ich bin fast immer online.", ar: "أنا متّصل دائماً تقريباً.", fr: "Je suis presque toujours en ligne.", en: "I'm online almost all the time." }, category: { ar: "ظرف/صفة", fr: "adverbe/adjectif", en: "adverb/adjective" } },
    { de: "ständig", tr: { ar: "باستمرار / دائماً", fr: "constamment", en: "constantly" }, example: { de: "Mein Handy klingelt ständig.", ar: "هاتفي يرنّ باستمرار.", fr: "Mon portable sonne constamment.", en: "My phone rings constantly." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "die Gewohnheit", tr: { ar: "العادة", fr: "l'habitude", en: "the habit" }, example: { de: "Das ist eine schlechte Gewohnheit.", ar: "هذه عادة سيّئة.", fr: "C'est une mauvaise habitude.", en: "That's a bad habit." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "der Akku", tr: { ar: "البطّارية", fr: "la batterie", en: "the battery" }, example: { de: "Mein Akku ist fast leer.", ar: "بطّاريتي شبه فارغة.", fr: "Ma batterie est presque vide.", en: "My battery is almost empty." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "die Pause", tr: { ar: "الاستراحة", fr: "la pause", en: "the break" }, example: { de: "Ich mache eine Handy-Pause.", ar: "آخذ استراحة من الهاتف.", fr: "Je fais une pause de portable.", en: "I take a phone break." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "sich konzentrieren", tr: { ar: "يركّز", fr: "se concentrer", en: "to concentrate" }, example: { de: "Mit dem Handy kann ich mich nicht konzentrieren.", ar: "مع الهاتف لا أستطيع التركيز.", fr: "Avec le portable, je ne peux pas me concentrer.", en: "With the phone I can't concentrate." }, category: { ar: "فعل انعكاسي + auf", fr: "pronominal + auf", en: "reflexive + auf" } },
    { de: "nützlich", tr: { ar: "مفيد", fr: "utile", en: "useful" }, example: { de: "Das Internet ist sehr nützlich.", ar: "الإنترنت مفيد جدّاً.", fr: "Internet est très utile.", en: "The internet is very useful." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "abhängig", tr: { ar: "مُدمِن / معتمد", fr: "dépendant / accro", en: "addicted / dependent" }, example: { de: "Viele sind vom Handy abhängig.", ar: "كثيرون مدمنون على الهاتف.", fr: "Beaucoup sont accros au portable.", en: "Many are addicted to their phone." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "erledigen", tr: { ar: "يُنجز", fr: "régler / faire", en: "to get done" }, example: { de: "Ich muss nur noch schnell etwas erledigen.", ar: "عليّ فقط إنجاز شيء بسرعة.", fr: "Je dois juste vite régler quelque chose.", en: "I just quickly have to get something done." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
  ],
  grammatik: [
    {
      title: { ar: "الرابط trotzdem (رغم ذلك)", fr: "Le connecteur trotzdem (malgré cela)", en: "The connector trotzdem (nevertheless)" },
      explanation: {
        ar: "trotzdem يعبّر عن نتيجة غير متوقّعة/تعارض. هو ظرف رابط، فعندما يبدأ الجملة يأتي الفعل بعده مباشرةً (المرتبة الثانية): «Das Handy stört. Trotzdem benutze ich es ständig». يمكن أيضاً وضعه بعد الفاعل: «Ich benutze es trotzdem».",
        fr: "trotzdem exprime une conséquence inattendue/une concession. C'est un adverbe connecteur : en tête de phrase, le verbe le suit directement (2e position) : « Das Handy stört. Trotzdem benutze ich es ständig ». On peut aussi le placer après le sujet : « Ich benutze es trotzdem ».",
        en: "trotzdem expresses an unexpected result/concession. It's a connecting adverb: at the start of a clause the verb comes right after it (2nd position): “Das Handy stört. Trotzdem benutze ich es ständig.” It can also come after the subject: “Ich benutze es trotzdem.”",
      },
      table: {
        headers: ["Position", "Beispiel"],
        rows: [
          ["Anfang (Verb folgt)", "Trotzdem bin ich oft online."],
          ["nach dem Subjekt", "Ich bin trotzdem oft online."],
        ],
      },
      examples: [
        { de: "Der Akku ist fast leer. Trotzdem schaue ich noch kurz aufs Handy.", ar: "البطّارية شبه فارغة. ومع ذلك أنظر إلى الهاتف قليلاً.", fr: "La batterie est presque vide. Malgré tout, je regarde encore le portable.", en: "The battery is almost empty. Even so, I check the phone briefly." },
        { de: "Ich weiß, es ist spät. Trotzdem scrolle ich weiter.", ar: "أعلم أنّ الوقت متأخّر. ومع ذلك أواصل التمرير.", fr: "Je sais qu'il est tard. Malgré tout, je continue à faire défiler.", en: "I know it's late. Even so, I keep scrolling." },
      ],
      mistakes: [
        { wrong: "Trotzdem ich bin müde, …", right: "Ich bin müde. Trotzdem …", note: { ar: "trotzdem ظرف رابط: الفعل في المرتبة الثانية بعده.", fr: "trotzdem est un adverbe : verbe en 2e position après lui.", en: "trotzdem is an adverb: verb in 2nd position after it." } },
      ],
    },
    {
      title: { ar: "trotzdem مقابل deshalb", fr: "trotzdem vs deshalb", en: "trotzdem vs deshalb" },
      explanation: {
        ar: "deshalb يُظهر نتيجة منطقية متوقّعة من السبب، أمّا trotzdem فيُظهر نتيجة معاكسة للمتوقّع. كلاهما يأخذ الفعل في المرتبة الثانية. مثال: «Das Handy stört – deshalb schalte ich es aus» (نتيجة متوقّعة) مقابل «Das Handy stört – trotzdem benutze ich es» (معاكسة).",
        fr: "deshalb exprime une conséquence logique attendue de la cause ; trotzdem une conséquence contraire à l'attente. Les deux mettent le verbe en 2e position. Ex. : « Das Handy stört – deshalb schalte ich es aus » (attendu) vs « Das Handy stört – trotzdem benutze ich es » (contraire).",
        en: "deshalb marks an expected logical consequence of the cause; trotzdem a result contrary to expectation. Both put the verb in 2nd position. E.g.: “Das Handy stört – deshalb schalte ich es aus” (expected) vs “Das Handy stört – trotzdem benutze ich es” (contrary).",
      },
      table: {
        headers: ["Konnektor", "Bedeutung", "Beispiel"],
        rows: [
          ["deshalb", "erwartete Folge", "Es ist spät, deshalb gehe ich schlafen."],
          ["trotzdem", "unerwartete Folge", "Es ist spät, trotzdem bleibe ich online."],
        ],
      },
      examples: [
        { de: "Ich bin müde, deshalb schalte ich das Handy aus.", ar: "أنا متعب، لذلك أطفئ الهاتف.", fr: "Je suis fatigué, donc j'éteins le portable.", en: "I'm tired, so I switch off the phone." },
        { de: "Ich bin müde, trotzdem schaue ich noch Serien.", ar: "أنا متعب، ومع ذلك أشاهد المسلسلات.", fr: "Je suis fatigué, malgré tout je regarde encore des séries.", en: "I'm tired, but I still watch series." },
      ],
      mistakes: [
        { wrong: "Es ist spät, trotzdem ich gehe schlafen.", right: "Es ist spät, trotzdem gehe ich schlafen.", note: { ar: "بعد trotzdem الفعل مباشرةً.", fr: "Après trotzdem, le verbe directement.", en: "After trotzdem, the verb comes directly." } },
      ],
    },
    {
      title: { ar: "obwohl في الجملة الثانوية", fr: "obwohl dans la subordonnée", en: "obwohl in the subordinate clause" },
      explanation: {
        ar: "obwohl (مع أنّ) أداة ربط ثانوية تُدخل جملة تابعة يأتي فيها الفعل في النهاية: «Ich benutze das Handy, obwohl der Akku leer ist». المعنى قريب من trotzdem، لكن التركيب مختلف (فعل في آخر الجملة الثانوية).",
        fr: "obwohl (bien que) est une conjonction de subordination : le verbe va à la fin : « Ich benutze das Handy, obwohl der Akku leer ist ». Sens proche de trotzdem, mais structure différente (verbe à la fin de la subordonnée).",
        en: "obwohl (although) is a subordinating conjunction: the verb goes to the end: “Ich benutze das Handy, obwohl der Akku leer ist.” Meaning close to trotzdem, but different structure (verb at the end of the subordinate clause).",
      },
      table: {
        headers: ["Konnektor", "Satzbau", "Verbposition"],
        rows: [
          ["obwohl", "Nebensatz", "Verb am Ende"],
          ["trotzdem", "Hauptsatz (Adverb)", "Verb an Position 2"],
        ],
      },
      examples: [
        { de: "Obwohl ich müde bin, bleibe ich online.", ar: "مع أنّي متعب، أبقى متّصلاً.", fr: "Bien que je sois fatigué, je reste en ligne.", en: "Although I'm tired, I stay online." },
        { de: "Ich schaue aufs Handy, obwohl ich mich konzentrieren muss.", ar: "أنظر إلى الهاتف مع أنّ عليّ التركيز.", fr: "Je regarde le portable, bien que je doive me concentrer.", en: "I look at the phone, although I have to concentrate." },
      ],
      mistakes: [
        { wrong: "Obwohl ich bin müde, …", right: "Obwohl ich müde bin, …", note: { ar: "obwohl: الفعل في آخر الجملة الثانوية.", fr: "obwohl : verbe à la fin de la subordonnée.", en: "obwohl: verb at the end of the subordinate clause." } },
      ],
    },
  ],
  redemittel: [
    { de: "Muss nur noch schnell etwas erledigen / nachschauen.", tr: { ar: "عليّ فقط إنجاز/التحقّق من شيء بسرعة.", fr: "Je dois juste vite régler/vérifier quelque chose.", en: "I just quickly have to get/check something." } },
    { de: "Ich bin fast ständig online.", tr: { ar: "أنا متّصل باستمرار تقريباً.", fr: "Je suis presque constamment en ligne.", en: "I'm online almost constantly." } },
    { de: "Das Handy stört, trotzdem benutze ich es oft.", tr: { ar: "الهاتف يزعج، ومع ذلك أستخدمه كثيراً.", fr: "Le portable dérange, malgré tout je l'utilise souvent.", en: "The phone disturbs, but I still use it a lot." } },
    { de: "Ich sollte öfter eine Handy-Pause machen.", tr: { ar: "عليّ أخذ استراحة من الهاتف أكثر.", fr: "Je devrais faire plus souvent une pause de portable.", en: "I should take a phone break more often." } },
    { de: "Obwohl es spät ist, scrolle ich weiter.", tr: { ar: "مع أنّ الوقت متأخّر، أواصل التمرير.", fr: "Bien qu'il soit tard, je continue à faire défiler.", en: "Although it's late, I keep scrolling." } },
    { de: "Das Internet ist nützlich, aber man kann abhängig werden.", tr: { ar: "الإنترنت مفيد، لكن يمكن أن يصبح المرء مدمناً.", fr: "Internet est utile, mais on peut devenir accro.", en: "The internet is useful, but you can become addicted." } },
  ],
  dialog: [
    { speaker: "Mama", de: "Jonas, das Essen ist fertig! Kommst du?", tr: { ar: "يوناس، الطعام جاهز! هل ستأتي؟", fr: "Jonas, le repas est prêt ! Tu viens ?", en: "Jonas, dinner's ready! Are you coming?" } },
    { speaker: "Jonas", de: "Moment, ich muss nur noch schnell eine Nachricht schreiben.", tr: { ar: "لحظة، عليّ فقط كتابة رسالة بسرعة.", fr: "Un instant, je dois juste vite écrire un message.", en: "One sec, I just quickly have to write a message." } },
    { speaker: "Mama", de: "Du sagst das jeden Abend. Dein Akku ist fast leer!", tr: { ar: "تقول ذلك كلّ مساء. بطّاريتك شبه فارغة!", fr: "Tu dis ça tous les soirs. Ta batterie est presque vide !", en: "You say that every evening. Your battery is almost empty!" } },
    { speaker: "Jonas", de: "Ich weiß, trotzdem schaue ich kurz, ob jemand geantwortet hat.", tr: { ar: "أعلم، ومع ذلك أنظر قليلاً إن ردّ أحد.", fr: "Je sais, malgré tout je regarde vite si quelqu'un a répondu.", en: "I know, but I'll still quickly check if someone replied." } },
    { speaker: "Mama", de: "Obwohl das Essen kalt wird? Leg das Handy weg, bitte.", tr: { ar: "مع أنّ الطعام سيبرد؟ ضع الهاتف جانباً من فضلك.", fr: "Bien que le repas refroidisse ? Pose le portable, s'il te plaît.", en: "Although the food's getting cold? Put the phone away, please." } },
    { speaker: "Jonas", de: "Okay, du hast recht. Ich schalte es aus und mache eine Pause.", tr: { ar: "حسناً، أنتِ محقّة. سأطفئه وآخذ استراحة.", fr: "D'accord, tu as raison. Je l'éteins et je fais une pause.", en: "Okay, you're right. I'll switch it off and take a break." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Reporterin", de: "Wie viele Stunden sind Sie täglich online?", tr: { ar: "كم ساعة تكون متّصلاً يومياً؟", fr: "Combien d'heures êtes-vous en ligne par jour ?", en: "How many hours are you online daily?" } },
      { speaker: "Passant", de: "Ehrlich? Bestimmt vier Stunden. Ich weiß, das ist viel.", tr: { ar: "بصراحة؟ أربع ساعات بالتأكيد. أعلم أنّ ذلك كثير.", fr: "Honnêtement ? Sûrement quatre heures. Je sais, c'est beaucoup.", en: "Honestly? Definitely four hours. I know that's a lot." } },
      { speaker: "Reporterin", de: "Und möchten Sie das ändern?", tr: { ar: "وهل تريد تغيير ذلك؟", fr: "Et voudriez-vous changer cela ?", en: "And would you like to change that?" } },
      { speaker: "Passant", de: "Ja, trotzdem schaffe ich es nicht. Das Smartphone ist einfach praktisch.", tr: { ar: "نعم، ومع ذلك لا أنجح. الهاتف ببساطة عملي.", fr: "Oui, malgré tout je n'y arrive pas. Le smartphone est simplement pratique.", en: "Yes, but I still don't manage. The smartphone is just practical." } },
    ],
    questions: [
      { q: { de: "Wie lange ist der Passant online?", ar: "كم مدّة اتّصال المارّ؟", fr: "Combien de temps le passant est-il en ligne ?", en: "How long is the passer-by online?" }, a: { de: "Etwa vier Stunden.", ar: "نحو أربع ساعات.", fr: "Environ quatre heures.", en: "About four hours." } },
      { q: { de: "Warum ändert er es nicht?", ar: "لماذا لا يغيّر ذلك؟", fr: "Pourquoi ne change-t-il pas ?", en: "Why doesn't he change it?" }, a: { de: "Das Smartphone ist praktisch.", ar: "الهاتف عملي.", fr: "Le smartphone est pratique.", en: "The smartphone is practical." } },
    ],
    speaking: [
      { de: "Beschreiben Sie Ihre Mediengewohnheiten mit trotzdem / deshalb.", ar: "صِف عاداتك الإعلامية بـ trotzdem / deshalb.", fr: "Décrivez vos habitudes médiatiques avec trotzdem / deshalb.", en: "Describe your media habits with trotzdem / deshalb." },
      { de: "Bilden Sie Sätze mit obwohl.", ar: "كوّن جُملاً بـ obwohl.", fr: "Formez des phrases avec obwohl.", en: "Make sentences with obwohl." },
    ],
  },
  lesenSchreiben: {
    text: "Mein Smartphone ist mein ständiger Begleiter. Morgens schaue ich als Erstes auf den Bildschirm, und abends lege ich es als Letztes weg. Ich weiß, dass das keine gute Gewohnheit ist. Trotzdem schaffe ich es selten, eine längere Pause zu machen. Das Internet ist natürlich sehr nützlich: Ich erledige damit Einkäufe, lese Nachrichten und bleibe mit Freunden in Kontakt. Aber obwohl ich das weiß, scrolle ich oft stundenlang durch soziale Netzwerke, ohne wirklich etwas zu tun. Deshalb möchte ich das Handy abends öfter ausschalten – damit ich mich besser konzentrieren und entspannen kann.",
    textTr: {
      ar: "هاتفي الذكي رفيقي الدائم. صباحاً أوّل ما أنظر إليه هو الشاشة، ومساءً آخر ما أضعه جانباً. أعلم أنّ هذه ليست عادة جيّدة. ومع ذلك نادراً ما أنجح في أخذ استراحة أطول. الإنترنت طبعاً مفيد جدّاً: أنجز به المشتريات وأقرأ الأخبار وأبقى على تواصل مع الأصدقاء. لكن مع أنّي أعلم ذلك، كثيراً ما أمرّر ساعات في الشبكات الاجتماعية دون أن أفعل شيئاً فعلاً. لذلك أريد أن أطفئ الهاتف مساءً أكثر — لأتمكّن من التركيز والاسترخاء بشكل أفضل.",
      fr: "Mon smartphone est mon compagnon permanent. Le matin, je regarde l'écran en premier, et le soir, je le pose en dernier. Je sais que ce n'est pas une bonne habitude. Malgré tout, je parviens rarement à faire une longue pause. Internet est bien sûr très utile : j'y fais mes achats, je lis les nouvelles et je reste en contact avec mes amis. Mais bien que je le sache, je fais souvent défiler les réseaux sociaux pendant des heures sans vraiment rien faire. C'est pourquoi je veux éteindre le portable plus souvent le soir – pour mieux pouvoir me concentrer et me détendre.",
      en: "My smartphone is my constant companion. In the morning I look at the screen first, and in the evening I put it down last. I know that's not a good habit. Even so, I rarely manage to take a longer break. The internet is of course very useful: I do my shopping with it, read the news and stay in touch with friends. But although I know that, I often scroll through social networks for hours without really doing anything. That's why I want to switch off the phone more often in the evening – so I can concentrate and relax better.",
    },
    questions: [
      { q: { de: "Warum ist das Smartphone nützlich?", ar: "لماذا الهاتف مفيد؟", fr: "Pourquoi le smartphone est-il utile ?", en: "Why is the smartphone useful?" }, a: { de: "Für Einkäufe, Nachrichten und Kontakt.", ar: "للمشتريات والأخبار والتواصل.", fr: "Pour les achats, les nouvelles et le contact.", en: "For shopping, news and contact." } },
      { q: { de: "Was möchte die Person ändern?", ar: "ما الذي تريد الشخصية تغييره؟", fr: "Que veut changer la personne ?", en: "What does the person want to change?" }, a: { de: "Das Handy abends öfter ausschalten.", ar: "إطفاء الهاتف مساءً أكثر.", fr: "Éteindre le portable plus souvent le soir.", en: "Switch off the phone more often in the evening." } },
    ],
    writingPrompt: { ar: "اكتب عن عاداتك مع الهاتف/الإنترنت مستعملاً trotzdem وobwohl وdeshalb.", fr: "Écrivez sur vos habitudes avec le portable/Internet en utilisant trotzdem, obwohl et deshalb.", en: "Write about your phone/internet habits using trotzdem, obwohl and deshalb." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت التحدّث عن عادات الوسائط، والرابط trotzdem والفرق بينه وبين deshalb، وأداة obwohl.",
      fr: "Vous avez appris à parler des habitudes médiatiques, le connecteur trotzdem face à deshalb, et obwohl.",
      en: "You learned to talk about media habits, the connector trotzdem vs deshalb, and obwohl.",
    },
    vocab: ["das Smartphone / die App / die Nachricht / der Bildschirm", "surfen / posten / herunterladen / scrollen / ausschalten", "online / ständig / abhängig / nützlich", "die Gewohnheit / die Pause / der Akku", "sich konzentrieren / erledigen"],
    grammar: [
      { ar: "trotzdem: ظرف رابط، الفعل في المرتبة الثانية", fr: "trotzdem : adverbe connecteur, verbe en 2e position", en: "trotzdem: connecting adverb, verb in 2nd position" },
      { ar: "deshalb (نتيجة متوقّعة) مقابل trotzdem (نتيجة معاكسة)", fr: "deshalb (conséquence attendue) vs trotzdem (contraire)", en: "deshalb (expected result) vs trotzdem (contrary)" },
      { ar: "obwohl: جملة ثانوية، الفعل في النهاية", fr: "obwohl : subordonnée, verbe à la fin", en: "obwohl: subordinate clause, verb at the end" },
    ],
    expressions: ["Muss nur noch schnell …", "Trotzdem benutze ich es.", "Obwohl es spät ist, …"],
  },
  wiederholung: {
    overview: {
      ar: "راجع ترتيب الجملة مع trotzdem/deshalb (المرتبة الثانية) وobwohl (الفعل في النهاية)، وتدرّب على وصف عاداتك.",
      fr: "Révisez l'ordre avec trotzdem/deshalb (2e position) et obwohl (verbe à la fin) ; décrivez vos habitudes.",
      en: "Review word order with trotzdem/deshalb (2nd position) and obwohl (verb final); describe your habits.",
    },
    points: [
      { de: "…, trotzdem bin ich online.", ar: "الفعل مباشرةً بعد trotzdem.", fr: "verbe juste après trotzdem.", en: "verb right after trotzdem." },
      { de: "…, deshalb schalte ich es aus.", ar: "نتيجة متوقّعة، الفعل المرتبة الثانية.", fr: "conséquence attendue, verbe 2e position.", en: "expected result, verb 2nd." },
      { de: "Obwohl es spät ist, …", ar: "obwohl: الفعل في النهاية.", fr: "obwohl : verbe à la fin.", en: "obwohl: verb at the end." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر الترتيب الصحيح بعد trotzdem.", fr: "Choisissez l'ordre après trotzdem.", en: "Choose the order after trotzdem." }, question: "Der Akku ist leer. Trotzdem ___", options: ["schaue ich aufs Handy.", "ich schaue aufs Handy.", "ich aufs Handy schaue."], correct: 0 },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر الرابط المناسب (نتيجة متوقّعة).", fr: "Choisissez le connecteur (conséquence attendue).", en: "Choose the connector (expected result)." }, question: "Ich bin müde, ___ gehe ich schlafen.", options: ["deshalb", "trotzdem", "obwohl"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الفعل مع ترجمته.", fr: "Associez le verbe à sa traduction.", en: "Match the verb to its translation." },
      pairs: [
        { de: "herunterladen", tr: { ar: "يُنزّل", fr: "télécharger", en: "to download" } },
        { de: "scrollen", tr: { ar: "يمرّر", fr: "faire défiler", en: "to scroll" } },
        { de: "ausschalten", tr: { ar: "يُطفئ", fr: "éteindre", en: "to switch off" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل بالأداة الثانوية (مع أنّ) والفعل في النهاية.", fr: "Complétez avec la subordonnée (bien que), verbe à la fin.", en: "Complete with the subordinator (although), verb at end." }, question: "___ es spät ist, bleibe ich online. (obwohl)", answer: "Obwohl" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر الجملة الصحيحة مع trotzdem.", fr: "Choisissez la phrase correcte avec trotzdem.", en: "Choose the correct sentence with trotzdem." }, question: "richtig:", options: ["Es ist spät, trotzdem scrolle ich weiter.", "Es ist spät, trotzdem ich scrolle weiter.", "Es ist spät, trotzdem weiter ich scrolle."], correct: 0 },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الرابط المناسب (نتيجة معاكسة).", fr: "Choisissez le connecteur (conséquence contraire).", en: "Choose the connector (contrary result)." }, question: "Der Akku ist leer, ___ benutze ich das Handy.", options: ["trotzdem", "deshalb", "weil"], correct: 0 },
    { id: "t3", type: "mcq", prompt: { ar: "اختر الجملة الصحيحة مع obwohl.", fr: "Choisissez la phrase correcte avec obwohl.", en: "Choose the correct sentence with obwohl." }, question: "richtig:", options: ["Obwohl ich müde bin, bleibe ich online.", "Obwohl ich bin müde, bleibe ich online.", "Obwohl bin ich müde, bleibe ich online."], correct: 0 },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «abhängig»؟", fr: "Que signifie « abhängig » ?", en: "What does “abhängig” mean?" }, question: "abhängig", options: ["مدمن / accro / addicted", "مفيد / utile / useful", "دائم / constant / constant"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «die Gewohnheit»؟", fr: "Que signifie « die Gewohnheit » ?", en: "What does “die Gewohnheit” mean?" }, question: "die Gewohnheit", options: ["العادة / l'habitude / the habit", "الاستراحة / la pause / the break", "الشاشة / l'écran / the screen"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.2 · Lektion 19 — „Wann hast du zum ersten Mal ...?“ (Lebenserfahrungen)*/
/* Grammatik: Präteritum der Modalverben                                   */
/* ===================================================================== */

const L19: LessonContent = {
  lernziele: [
    { ar: "الحديث عن تجارب الحياة والأحداث المهمّة في الماضي.", fr: "Parler d'expériences de vie et d'événements importants du passé.", en: "Talk about life experiences and important past events." },
    { ar: "تكوين الماضي البسيط (Präteritum) للأفعال الناقصة.", fr: "Former le prétérit des verbes de modalité.", en: "Form the simple past (Präteritum) of modal verbs." },
    { ar: "سرد ما كان المرء يستطيع/يريد/يجب عليه فعله.", fr: "Raconter ce qu'on pouvait/voulait/devait faire.", en: "Narrate what one could/wanted to/had to do." },
    { ar: "طرح أسئلة عن «المرّة الأولى».", fr: "Poser des questions sur « la première fois ».", en: "Ask questions about “the first time”." },
  ],
  wortschatz: [
    { de: "Erfahrung", article: "die", plural: "Erfahrungen", tr: { ar: "التجربة / الخبرة", fr: "l'expérience", en: "the experience" }, example: { de: "Das war eine wichtige Erfahrung.", ar: "كانت تلك تجربة مهمّة.", fr: "C'était une expérience importante.", en: "That was an important experience." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Ereignis", article: "das", plural: "Ereignisse", tr: { ar: "الحدث", fr: "l'événement", en: "the event" }, example: { de: "Die Hochzeit war ein schönes Ereignis.", ar: "كان الزفاف حدثاً جميلاً.", fr: "Le mariage était un bel événement.", en: "The wedding was a lovely event." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Geburt", article: "die", plural: "Geburten", tr: { ar: "الولادة", fr: "la naissance", en: "the birth" }, example: { de: "Die Geburt meiner Tochter war unvergesslich.", ar: "كانت ولادة ابنتي لا تُنسى.", fr: "La naissance de ma fille était inoubliable.", en: "The birth of my daughter was unforgettable." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Hochzeit", article: "die", plural: "Hochzeiten", tr: { ar: "الزفاف", fr: "le mariage", en: "the wedding" }, example: { de: "Unsere Hochzeit war im Sommer.", ar: "كان زفافنا في الصيف.", fr: "Notre mariage était en été.", en: "Our wedding was in summer." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Abschluss", article: "der", plural: "Abschlüsse", tr: { ar: "شهادة التخرّج", fr: "le diplôme", en: "the graduation / degree" }, example: { de: "Nach dem Abschluss habe ich gearbeitet.", ar: "بعد التخرّج عملت.", fr: "Après le diplôme, j'ai travaillé.", en: "After graduation I worked." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Führerschein", article: "der", plural: "Führerscheine", tr: { ar: "رخصة القيادة", fr: "le permis de conduire", en: "the driving licence" }, example: { de: "Mit 18 habe ich meinen Führerschein gemacht.", ar: "في الثامنة عشرة حصلت على رخصة القيادة.", fr: "À 18 ans, j'ai passé mon permis.", en: "At 18 I got my driving licence." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "zum ersten Mal", tr: { ar: "لأوّل مرّة", fr: "pour la première fois", en: "for the first time" }, example: { de: "Wann warst du zum ersten Mal im Ausland?", ar: "متى كنت في الخارج لأوّل مرّة؟", fr: "Quand as-tu été à l'étranger pour la première fois ?", en: "When were you abroad for the first time?" }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "umziehen", tr: { ar: "ينتقل (سكناً)", fr: "déménager", en: "to move house" }, example: { de: "Mit 20 zog ich in eine andere Stadt.", ar: "في العشرين انتقلت إلى مدينة أخرى.", fr: "À 20 ans, j'ai déménagé dans une autre ville.", en: "At 20 I moved to another city." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "erleben", tr: { ar: "يعيش (تجربة)", fr: "vivre / connaître", en: "to experience" }, example: { de: "Ich habe viel Schönes erlebt.", ar: "عشت أشياء جميلة كثيرة.", fr: "J'ai vécu beaucoup de belles choses.", en: "I've experienced a lot of nice things." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "sich verlieben", tr: { ar: "يقع في الحبّ", fr: "tomber amoureux", en: "to fall in love" }, example: { de: "Mit 17 verliebte ich mich zum ersten Mal.", ar: "في السابعة عشرة وقعت في الحبّ لأوّل مرّة.", fr: "À 17 ans, je suis tombé amoureux pour la première fois.", en: "At 17 I fell in love for the first time." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "der Moment", tr: { ar: "اللحظة", fr: "le moment", en: "the moment" }, example: { de: "Das war ein besonderer Moment.", ar: "كانت لحظة مميّزة.", fr: "C'était un moment particulier.", en: "That was a special moment." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "stolz", tr: { ar: "فخور", fr: "fier", en: "proud" }, example: { de: "Meine Eltern waren sehr stolz.", ar: "كان والديّ فخورين جدّاً.", fr: "Mes parents étaient très fiers.", en: "My parents were very proud." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "aufgeregt", tr: { ar: "متحمّس / متوتّر", fr: "excité / ému", en: "excited / nervous" }, example: { de: "Vor der Prüfung war ich aufgeregt.", ar: "قبل الامتحان كنت متوتّراً.", fr: "Avant l'examen, j'étais ému.", en: "Before the exam I was nervous." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "unvergesslich", tr: { ar: "لا يُنسى", fr: "inoubliable", en: "unforgettable" }, example: { de: "Die Reise war unvergesslich.", ar: "كانت الرحلة لا تُنسى.", fr: "Le voyage était inoubliable.", en: "The trip was unforgettable." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "damals", tr: { ar: "آنذاك / في ذلك الوقت", fr: "à l'époque", en: "back then" }, example: { de: "Damals konnte ich noch nicht Auto fahren.", ar: "آنذاك لم أكن أستطيع القيادة بعد.", fr: "À l'époque, je ne savais pas encore conduire.", en: "Back then I couldn't drive yet." }, category: { ar: "ظرف زمان", fr: "adverbe de temps", en: "time adverb" } },
    { de: "die Kindheit", tr: { ar: "الطفولة", fr: "l'enfance", en: "childhood" }, example: { de: "In meiner Kindheit wohnten wir auf dem Land.", ar: "في طفولتي كنّا نسكن في الريف.", fr: "Dans mon enfance, nous habitions à la campagne.", en: "In my childhood we lived in the countryside." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "die Entscheidung", tr: { ar: "القرار", fr: "la décision", en: "the decision" }, example: { de: "Das war die beste Entscheidung meines Lebens.", ar: "كان أفضل قرار في حياتي.", fr: "C'était la meilleure décision de ma vie.", en: "That was the best decision of my life." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "schaffen", tr: { ar: "ينجح في / يحقّق", fr: "réussir", en: "to manage / achieve" }, example: { de: "Ich wollte es schaffen – und ich schaffte es.", ar: "أردت أن أنجح — ونجحت.", fr: "Je voulais y arriver – et j'y suis arrivé.", en: "I wanted to manage it – and I did." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "der Umzug", tr: { ar: "الانتقال", fr: "le déménagement", en: "the move" }, example: { de: "Der Umzug war ein großer Schritt.", ar: "كان الانتقال خطوة كبيرة.", fr: "Le déménagement était un grand pas.", en: "The move was a big step." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "die Reise", tr: { ar: "الرحلة", fr: "le voyage", en: "the trip" }, example: { de: "Meine erste Reise ohne Eltern war aufregend.", ar: "كانت رحلتي الأولى دون والديّ مثيرة.", fr: "Mon premier voyage sans mes parents était excitant.", en: "My first trip without my parents was exciting." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
  ],
  grammatik: [
    {
      title: { ar: "الماضي البسيط للأفعال الناقصة — التكوين", fr: "Le prétérit des verbes de modalité — formation", en: "Simple past of modal verbs — formation" },
      explanation: {
        ar: "تُصرَّف الأفعال الناقصة في الماضي البسيط بإضافة -te إلى الجذر، مع فقدان الـ Umlaut: können→konnte، müssen→musste، dürfen→durfte، wollen→wollte، sollen→sollte، mögen→mochte. نهايات الأشخاص: ich/er -te، du -test، wir/sie -ten، ihr -tet.",
        fr: "Les verbes de modalité se conjuguent au prétérit avec -te sur le radical, en perdant l'Umlaut : können→konnte, müssen→musste, dürfen→durfte, wollen→wollte, sollen→sollte, mögen→mochte. Terminaisons : ich/er -te, du -test, wir/sie -ten, ihr -tet.",
        en: "Modal verbs form the Präteritum with -te on the stem and lose the umlaut: können→konnte, müssen→musste, dürfen→durfte, wollen→wollte, sollen→sollte, mögen→mochte. Endings: ich/er -te, du -test, wir/sie -ten, ihr -tet.",
      },
      table: {
        headers: ["Infinitiv", "Präteritum (ich/er)", "Beispiel"],
        rows: [
          ["können", "konnte", "Ich konnte schwimmen."],
          ["müssen", "musste", "Ich musste arbeiten."],
          ["wollen", "wollte", "Er wollte reisen."],
          ["dürfen", "durfte", "Sie durfte ausgehen."],
          ["mögen", "mochte", "Ich mochte das nicht."],
        ],
      },
      examples: [
        { de: "Mit sechs Jahren konnte ich schon lesen.", ar: "في السادسة كنت أعرف القراءة.", fr: "À six ans, je savais déjà lire.", en: "At six I could already read." },
        { de: "Nach der Schule musste ich sofort arbeiten.", ar: "بعد المدرسة اضطررت للعمل فوراً.", fr: "Après l'école, j'ai dû travailler tout de suite.", en: "After school I had to work right away." },
      ],
      mistakes: [
        { wrong: "Ich könnte schwimmen (Vergangenheit).", right: "Ich konnte schwimmen.", note: { ar: "الماضي konnte بلا Umlaut؛ könnte معناه «ربّما» (Konjunktiv).", fr: "Le prétérit est konnte (sans Umlaut) ; könnte = conditionnel.", en: "Past is konnte (no umlaut); könnte means “could” (conditional)." } },
      ],
    },
    {
      title: { ar: "موضع الفعل الناقص والمصدر في الماضي", fr: "Place du modal et de l'infinitif au passé", en: "Position of the modal and the infinitive in the past" },
      explanation: {
        ar: "كما في المضارع: الفعل الناقص المصرَّف في المرتبة الثانية، والمصدر في نهاية الجملة: «Ich wollte damals Ärztin werden». في السؤال: «Wann konntest du zum ersten Mal Fahrrad fahren?».",
        fr: "Comme au présent : le modal conjugué en 2e position, l'infinitif en fin de phrase : « Ich wollte damals Ärztin werden ». Question : « Wann konntest du zum ersten Mal Fahrrad fahren ? ».",
        en: "As in the present: the conjugated modal in 2nd position, the infinitive at the end: “Ich wollte damals Ärztin werden.” Question: “Wann konntest du zum ersten Mal Fahrrad fahren?”",
      },
      table: {
        headers: ["Position 2 (Modal)", "… Satzmitte …", "Ende (Infinitiv)"],
        rows: [
          ["Ich wollte", "damals Ärztin", "werden."],
          ["Er musste", "als Kind viel", "helfen."],
        ],
      },
      examples: [
        { de: "Als Kind wollte ich Pilot werden.", ar: "في طفولتي أردت أن أصبح طيّاراً.", fr: "Enfant, je voulais devenir pilote.", en: "As a child I wanted to become a pilot." },
        { de: "Wann durftest du zum ersten Mal allein verreisen?", ar: "متى سُمح لك بالسفر وحدك لأوّل مرّة؟", fr: "Quand as-tu pu voyager seul pour la première fois ?", en: "When were you first allowed to travel alone?" },
      ],
      mistakes: [
        { wrong: "Ich wollte werden Ärztin.", right: "Ich wollte Ärztin werden.", note: { ar: "المصدر في نهاية الجملة.", fr: "L'infinitif en fin de phrase.", en: "The infinitive goes to the end." } },
      ],
    },
    {
      title: { ar: "Präteritum أم Perfekt؟", fr: "Prétérit ou parfait ?", en: "Präteritum or Perfekt?" },
      explanation: {
        ar: "في المحادثة نروي معظم الأفعال بالـ Perfekt، لكن الأفعال الناقصة وsein/haben تُفضَّل بالـ Präteritum حتى في الكلام: «Ich wollte …»، «Ich war …»، «Ich hatte …». هذا أطبع وأسهل من «Ich habe … gewollt».",
        fr: "À l'oral, on raconte la plupart des verbes au parfait, mais les verbes de modalité et sein/haben se mettent de préférence au prétérit, même à l'oral : « Ich wollte … », « Ich war … », « Ich hatte … ». C'est plus naturel que « Ich habe … gewollt ».",
        en: "In conversation most verbs use the Perfekt, but modal verbs and sein/haben prefer the Präteritum even in speech: “Ich wollte …”, “Ich war …”, “Ich hatte …”. That's more natural than “Ich habe … gewollt”.",
      },
      table: {
        headers: ["Verb", "gesprochen bevorzugt", "Beispiel"],
        rows: [
          ["Modalverben", "Präteritum", "Ich konnte nicht kommen."],
          ["sein / haben", "Präteritum", "Ich war müde. / Ich hatte Zeit."],
          ["andere Verben", "Perfekt", "Ich habe gearbeitet."],
        ],
      },
      examples: [
        { de: "Ich hatte als Kind einen Hund und war sehr glücklich.", ar: "كان لديّ كلب في طفولتي وكنت سعيداً جدّاً.", fr: "Enfant, j'avais un chien et j'étais très heureux.", en: "As a child I had a dog and was very happy." },
        { de: "Ich konnte gestern leider nicht kommen.", ar: "للأسف لم أستطع المجيء أمس.", fr: "Je n'ai malheureusement pas pu venir hier.", en: "Unfortunately I couldn't come yesterday." },
      ],
    },
  ],
  redemittel: [
    { de: "Wann hast du zum ersten Mal …?", tr: { ar: "متى … لأوّل مرّة؟", fr: "Quand as-tu pour la première fois… ?", en: "When did you first …?" } },
    { de: "Als ich … Jahre alt war, …", tr: { ar: "عندما كان عمري … سنة، …", fr: "Quand j'avais… ans, …", en: "When I was … years old, …" } },
    { de: "Damals konnte / musste / wollte ich …", tr: { ar: "آنذاك كنت أستطيع / يجب عليّ / أريد …", fr: "À l'époque, je pouvais / devais / voulais …", en: "Back then I could / had to / wanted to …" } },
    { de: "Das war ein unvergesslicher Moment.", tr: { ar: "كانت لحظة لا تُنسى.", fr: "C'était un moment inoubliable.", en: "That was an unforgettable moment." } },
    { de: "Ich war damals sehr aufgeregt / stolz.", tr: { ar: "كنت آنذاك متوتّراً / فخوراً جدّاً.", fr: "J'étais alors très ému / fier.", en: "I was very nervous / proud back then." } },
    { de: "Das hat mein Leben verändert.", tr: { ar: "لقد غيّر ذلك حياتي.", fr: "Cela a changé ma vie.", en: "That changed my life." } },
  ],
  dialog: [
    { speaker: "Amir", de: "Wann hast du eigentlich zum ersten Mal im Ausland gelebt?", tr: { ar: "متى عشت في الخارج لأوّل مرّة في الواقع؟", fr: "Quand as-tu vécu à l'étranger pour la première fois, au fait ?", en: "When did you actually first live abroad?" } },
    { speaker: "Lena", de: "Mit 19. Ich wollte unbedingt eine andere Kultur erleben.", tr: { ar: "في التاسعة عشرة. كنت أريد بشدّة أن أعيش ثقافة أخرى.", fr: "À 19 ans. Je voulais absolument découvrir une autre culture.", en: "At 19. I really wanted to experience another culture." } },
    { speaker: "Amir", de: "Konntest du damals schon gut Englisch?", tr: { ar: "هل كنت تتقن الإنجليزية آنذاك؟", fr: "Savais-tu déjà bien l'anglais à l'époque ?", en: "Could you already speak English well back then?" } },
    { speaker: "Lena", de: "Nein, gar nicht! Am Anfang musste ich viel mit Händen und Füßen reden.", tr: { ar: "لا، أبداً! في البداية اضطررت للكلام كثيراً بالإشارات.", fr: "Non, pas du tout ! Au début, je devais beaucoup parler avec les mains.", en: "No, not at all! At first I had to talk a lot with gestures." } },
    { speaker: "Amir", de: "Und, war es eine gute Entscheidung?", tr: { ar: "وهل كان قراراً جيّداً؟", fr: "Et, était-ce une bonne décision ?", en: "And was it a good decision?" } },
    { speaker: "Lena", de: "Auf jeden Fall. Das war eine unvergessliche Erfahrung – sie hat mein Leben verändert.", tr: { ar: "بالتأكيد. كانت تجربة لا تُنسى — غيّرت حياتي.", fr: "Absolument. C'était une expérience inoubliable – elle a changé ma vie.", en: "Definitely. It was an unforgettable experience – it changed my life." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Interviewerin", de: "Was war ein besonders wichtiges Ereignis in Ihrem Leben?", tr: { ar: "ما الحدث المهمّ جدّاً في حياتك؟", fr: "Quel a été un événement particulièrement important dans votre vie ?", en: "What was a particularly important event in your life?" } },
      { speaker: "Herr Bauer", de: "Die Geburt meines Sohnes. Ich war so aufgeregt, dass ich kaum schlafen konnte.", tr: { ar: "ولادة ابني. كنت متحمّساً لدرجة أنّي بالكاد استطعت النوم.", fr: "La naissance de mon fils. J'étais si ému que je pouvais à peine dormir.", en: "The birth of my son. I was so excited I could barely sleep." } },
      { speaker: "Interviewerin", de: "Mussten Sie damals viel umstellen?", tr: { ar: "هل اضطررت لتغيير أمور كثيرة آنذاك؟", fr: "Avez-vous dû beaucoup changer à l'époque ?", en: "Did you have to change a lot back then?" } },
      { speaker: "Herr Bauer", de: "Ja. Ich wollte mehr Zeit für die Familie und arbeitete deshalb weniger.", tr: { ar: "نعم. أردت وقتاً أكثر للعائلة فعملت أقلّ.", fr: "Oui. Je voulais plus de temps pour la famille, donc je travaillais moins.", en: "Yes. I wanted more time for the family, so I worked less." } },
    ],
    questions: [
      { q: { de: "Welches Ereignis war für Herrn Bauer wichtig?", ar: "أيّ حدث كان مهمّاً للسيّد باور؟", fr: "Quel événement était important pour M. Bauer ?", en: "Which event was important for Mr Bauer?" }, a: { de: "Die Geburt seines Sohnes.", ar: "ولادة ابنه.", fr: "La naissance de son fils.", en: "The birth of his son." } },
      { q: { de: "Was wollte er danach?", ar: "ماذا أراد بعد ذلك؟", fr: "Que voulait-il ensuite ?", en: "What did he want afterwards?" }, a: { de: "Mehr Zeit für die Familie.", ar: "وقتاً أكثر للعائلة.", fr: "Plus de temps pour la famille.", en: "More time for the family." } },
    ],
    speaking: [
      { de: "Erzählen Sie von einem ersten Mal (Präteritum der Modalverben).", ar: "احكِ عن «مرّة أولى» (ماضي الأفعال الناقصة).", fr: "Racontez une première fois (prétérit des modaux).", en: "Tell about a first time (modal verbs in the past)." },
      { de: "Fragen Sie: „Wann konntest du zum ersten Mal …?“", ar: "اسأل: «متى استطعت … لأوّل مرّة؟».", fr: "Demandez : « Quand as-tu pu… pour la première fois ? ».", en: "Ask: “When could you first …?”" },
    ],
  },
  lesenSchreiben: {
    text: "Ein wichtiges Ereignis in meinem Leben war mein erster Umzug in eine große Stadt. Ich war damals 18 und gerade mit der Schule fertig. Ich wollte unbedingt selbstständig sein, aber am Anfang konnte ich das nicht gut: Ich musste alles allein organisieren, kochen, putzen und mein Geld einteilen. Meine Eltern durften mir nur manchmal helfen, denn ich wollte es wirklich selbst schaffen. In den ersten Wochen war ich oft müde und ein bisschen traurig. Trotzdem war es die beste Entscheidung meines Lebens, denn ich lernte sehr viel über mich selbst. Heute denke ich gern an diese aufregende Zeit zurück.",
    textTr: {
      ar: "من الأحداث المهمّة في حياتي أوّل انتقال لي إلى مدينة كبيرة. كان عمري آنذاك 18 وكنت قد أنهيت المدرسة للتوّ. أردت بشدّة أن أكون مستقلّاً، لكنّي في البداية لم أُحسن ذلك: اضطررت لتنظيم كلّ شيء وحدي، الطبخ والتنظيف وتدبير مالي. سُمح لوالديّ بمساعدتي أحياناً فقط، لأنّي أردت فعلاً أن أنجح بنفسي. في الأسابيع الأولى كنت متعباً وحزيناً قليلاً في الغالب. ومع ذلك كان أفضل قرار في حياتي، لأنّي تعلّمت الكثير عن نفسي. اليوم أتذكّر بسرور ذلك الوقت المثير.",
      fr: "Un événement important de ma vie a été mon premier déménagement dans une grande ville. J'avais alors 18 ans et je venais de finir l'école. Je voulais absolument être indépendant, mais au début je n'y arrivais pas bien : je devais tout organiser seul, cuisiner, nettoyer et gérer mon argent. Mes parents ne pouvaient m'aider que parfois, car je voulais vraiment y arriver seul. Les premières semaines, j'étais souvent fatigué et un peu triste. Malgré tout, ça a été la meilleure décision de ma vie, car j'ai beaucoup appris sur moi-même. Aujourd'hui, je repense avec plaisir à cette période excitante.",
      en: "An important event in my life was my first move to a big city. I was 18 then and had just finished school. I really wanted to be independent, but at first I couldn't do it well: I had to organise everything alone, cook, clean and budget my money. My parents were only allowed to help me sometimes, because I really wanted to manage it myself. In the first weeks I was often tired and a bit sad. Even so, it was the best decision of my life, because I learned a lot about myself. Today I like to look back on that exciting time.",
    },
    questions: [
      { q: { de: "Wie alt war die Person beim Umzug?", ar: "كم كان عمر الشخصية عند الانتقال؟", fr: "Quel âge avait la personne lors du déménagement ?", en: "How old was the person at the move?" }, a: { de: "18 Jahre.", ar: "18 سنة.", fr: "18 ans.", en: "18 years old." } },
      { q: { de: "Warum war es die beste Entscheidung?", ar: "لماذا كان أفضل قرار؟", fr: "Pourquoi était-ce la meilleure décision ?", en: "Why was it the best decision?" }, a: { de: "Sie lernte viel über sich selbst.", ar: "تعلّمت الكثير عن نفسها.", fr: "Elle a beaucoup appris sur elle-même.", en: "She learned a lot about herself." } },
    ],
    writingPrompt: { ar: "اكتب عن حدث مهمّ في حياتك مستعملاً ماضي الأفعال الناقصة (konnte/musste/wollte …).", fr: "Écrivez sur un événement important de votre vie avec le prétérit des modaux (konnte/musste/wollte …).", en: "Write about an important event in your life using the modal past (konnte/musste/wollte …)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت سرد تجارب الحياة والماضي البسيط للأفعال الناقصة، ومتى نفضّل Präteritum على Perfekt.",
      fr: "Vous avez appris à raconter des expériences de vie, le prétérit des modaux, et quand préférer le prétérit au parfait.",
      en: "You learned to narrate life experiences, the modal-verb Präteritum, and when to prefer Präteritum over Perfekt.",
    },
    vocab: ["die Erfahrung / das Ereignis / der Moment", "die Geburt / die Hochzeit / der Abschluss / der Führerschein", "zum ersten Mal / damals / in der Kindheit", "erleben / sich verlieben / umziehen / schaffen", "stolz / aufgeregt / unvergesslich"],
    grammar: [
      { ar: "konnte/musste/wollte/durfte/sollte/mochte (bilden mit -te, kein Umlaut)", fr: "konnte/musste/wollte/durfte/sollte/mochte (-te, sans Umlaut)", en: "konnte/musste/wollte/durfte/sollte/mochte (-te, no umlaut)" },
      { ar: "Modal في المرتبة الثانية، المصدر في النهاية", fr: "modal en 2e position, infinitif à la fin", en: "modal in 2nd position, infinitive at the end" },
      { ar: "Modalverben + sein/haben: Präteritum auch gesprochen", fr: "modaux + sein/haben : prétérit même à l'oral", en: "modals + sein/haben: Präteritum even when spoken" },
    ],
    expressions: ["Wann hast du zum ersten Mal …?", "Damals konnte ich …", "Das war unvergesslich."],
  },
  wiederholung: {
    overview: {
      ar: "راجع صيغ konnte/musste/wollte …، وموضع المصدر، وتدرّب على سرد تجربة حياتية.",
      fr: "Révisez konnte/musste/wollte …, la place de l'infinitif ; racontez une expérience de vie.",
      en: "Review konnte/musste/wollte …, the infinitive position; narrate a life experience.",
    },
    points: [
      { de: "Ich konnte / musste / wollte …", ar: "ماضي الأفعال الناقصة بلا Umlaut.", fr: "prétérit des modaux sans Umlaut.", en: "modal past without umlaut." },
      { de: "Ich wollte Ärztin werden.", ar: "المصدر في النهاية.", fr: "infinitif à la fin.", en: "infinitive at the end." },
      { de: "Ich war müde / hatte Zeit.", ar: "sein/haben بالـ Präteritum.", fr: "sein/haben au prétérit.", en: "sein/haben in the Präteritum." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "fill", prompt: { ar: "اكتب ماضي können (ich).", fr: "Écrivez le prétérit de können (ich).", en: "Write the past of können (ich)." }, question: "Mit sechs ___ ich schon lesen. (können)", answer: "konnte" },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر الماضي الصحيح (müssen, ich).", fr: "Choisissez le prétérit (müssen, ich).", en: "Choose the past (müssen, ich)." }, question: "Nach der Schule ___ ich arbeiten.", options: ["musste", "müsste", "muss"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق المصدر مع ماضيه.", fr: "Associez l'infinitif à son prétérit.", en: "Match the infinitive to its past." },
      pairs: [
        { de: "wollen", tr: { ar: "wollte", fr: "wollte", en: "wollte" } },
        { de: "dürfen", tr: { ar: "durfte", fr: "durfte", en: "durfte" } },
        { de: "mögen", tr: { ar: "mochte", fr: "mochte", en: "mochte" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل بالماضي (wollen, er).", fr: "Complétez au prétérit (wollen, er).", en: "Fill in the past (wollen, er)." }, question: "Als Kind ___ er Pilot werden. (wollen)", answer: "wollte" },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "اكتب ماضي dürfen (ich).", fr: "Écrivez le prétérit de dürfen (ich).", en: "Write the past of dürfen (ich)." }, question: "Mit 18 ___ ich allein verreisen. (dürfen)", answer: "durfte" },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الجملة الصحيحة (ترتيب).", fr: "Choisissez la phrase correcte (ordre).", en: "Choose the correct sentence (order)." }, question: "richtig:", options: ["Ich wollte Ärztin werden.", "Ich wollte werden Ärztin.", "Ich werden wollte Ärztin."], correct: 0 },
    { id: "t3", type: "mcq", prompt: { ar: "أيّهما يُفضَّل في الكلام للماضي؟", fr: "Lequel préfère-t-on à l'oral au passé ?", en: "Which is preferred in spoken past?" }, question: "gesprochen:", options: ["Ich war müde.", "Ich bin müde gewesen (immer).", "Ich habe müde gewesen."], correct: 0 },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «unvergesslich»؟", fr: "Que signifie « unvergesslich » ?", en: "What does “unvergesslich” mean?" }, question: "unvergesslich", options: ["لا يُنسى / inoubliable / unforgettable", "متوتّر / ému / nervous", "فخور / fier / proud"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «die Geburt»؟", fr: "Que signifie « die Geburt » ?", en: "What does “die Geburt” mean?" }, question: "die Geburt", options: ["الولادة / la naissance / the birth", "الزفاف / le mariage / the wedding", "القرار / la décision / the decision"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.2 · Lektion 20 — „Ich hab’ alles richtig gemacht!“ (berufliche Veränderungen)*/
/* Grammatik: lokale Präpositionen (Dat/Akk) · Wortbildung Verb → Nomen +-er*/
/* ===================================================================== */

const L20: LessonContent = {
  lernziele: [
    { ar: "وصف الطريق والأماكن والتغيّرات المهنية.", fr: "Décrire un chemin, des lieux et des changements professionnels.", en: "Describe a route, places and career changes." },
    { ar: "استعمال حروف جرّ المكان مع الـ Dativ (an … vorbei, gegenüber von).", fr: "Utiliser les prépositions de lieu + datif (an … vorbei, gegenüber von).", en: "Use local prepositions + dative (an … vorbei, gegenüber von)." },
    { ar: "استعمال حروف جرّ المكان مع الـ Akkusativ (durch, um … herum).", fr: "Utiliser les prépositions de lieu + accusatif (durch, um … herum).", en: "Use local prepositions + accusative (durch, um … herum)." },
    { ar: "تكوين أسماء المهن من الأفعال بـ -er.", fr: "Former des noms de métiers à partir de verbes avec -er.", en: "Form job nouns from verbs with -er." },
  ],
  wortschatz: [
    { de: "Bewerbung", article: "die", plural: "Bewerbungen", tr: { ar: "طلب التوظيف", fr: "la candidature", en: "the application" }, example: { de: "Ich habe eine Bewerbung geschrieben.", ar: "كتبت طلب توظيف.", fr: "J'ai écrit une candidature.", en: "I wrote an application." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Lebenslauf", article: "der", plural: "Lebensläufe", tr: { ar: "السيرة الذاتية", fr: "le CV", en: "the CV" }, example: { de: "Der Lebenslauf muss aktuell sein.", ar: "يجب أن تكون السيرة الذاتية محدّثة.", fr: "Le CV doit être à jour.", en: "The CV must be up to date." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Vorstellungsgespräch", article: "das", plural: "Vorstellungsgespräche", tr: { ar: "مقابلة العمل", fr: "l'entretien d'embauche", en: "the job interview" }, example: { de: "Das Vorstellungsgespräch lief gut.", ar: "سارت مقابلة العمل جيّداً.", fr: "L'entretien d'embauche s'est bien passé.", en: "The job interview went well." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Gehalt", article: "das", plural: "Gehälter", tr: { ar: "الراتب", fr: "le salaire", en: "the salary" }, example: { de: "Das Gehalt ist in Ordnung.", ar: "الراتب مقبول.", fr: "Le salaire est correct.", en: "The salary is okay." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "kündigen", tr: { ar: "يستقيل / يُنهي العقد", fr: "démissionner / résilier", en: "to quit / give notice" }, example: { de: "Sie hat ihren Job gekündigt.", ar: "استقالت من وظيفتها.", fr: "Elle a démissionné de son poste.", en: "She quit her job." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "wechseln", tr: { ar: "يغيّر / يبدّل", fr: "changer", en: "to switch" }, example: { de: "Ich möchte die Stelle wechseln.", ar: "أريد تغيير الوظيفة.", fr: "Je veux changer de poste.", en: "I want to switch jobs." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "sich bewerben", tr: { ar: "يتقدّم (لوظيفة)", fr: "postuler", en: "to apply" }, example: { de: "Ich bewerbe mich bei einer Firma.", ar: "أتقدّم إلى شركة.", fr: "Je postule dans une entreprise.", en: "I'm applying to a company." }, category: { ar: "فعل انعكاسي + bei/um", fr: "pronominal + bei/um", en: "reflexive + bei/um" } },
    { de: "vorbei", tr: { ar: "مروراً بـ / بجانب", fr: "devant (en passant)", en: "past" }, example: { de: "Ich gehe an der Bäckerei vorbei.", ar: "أمرّ بجانب المخبز.", fr: "Je passe devant la boulangerie.", en: "I walk past the bakery." }, category: { ar: "ظرف/حرف", fr: "adverbe/prép.", en: "adverb/prep." } },
    { de: "gegenüber", tr: { ar: "مقابل / قُبالة", fr: "en face de", en: "opposite" }, example: { de: "Die Firma ist gegenüber dem Bahnhof.", ar: "الشركة مقابل المحطّة.", fr: "L'entreprise est en face de la gare.", en: "The company is opposite the station." }, category: { ar: "حرف جرّ + Dativ", fr: "préposition + datif", en: "preposition + dative" } },
    { de: "durch", tr: { ar: "عبر / خلال", fr: "à travers", en: "through" }, example: { de: "Ich gehe durch den Park zur Arbeit.", ar: "أمرّ عبر الحديقة إلى العمل.", fr: "Je traverse le parc pour aller au travail.", en: "I go through the park to work." }, category: { ar: "حرف جرّ + Akkusativ", fr: "préposition + accusatif", en: "preposition + accusative" } },
    { de: "um … herum", tr: { ar: "حول", fr: "autour de", en: "around" }, example: { de: "Wir gehen um das Gebäude herum.", ar: "نسير حول المبنى.", fr: "Nous contournons le bâtiment.", en: "We walk around the building." }, category: { ar: "حرف جرّ + Akkusativ", fr: "préposition + accusatif", en: "preposition + accusative" } },
    { de: "der Arbeitgeber", tr: { ar: "صاحب العمل", fr: "l'employeur", en: "the employer" }, example: { de: "Mein neuer Arbeitgeber ist sehr fair.", ar: "صاحب عملي الجديد عادل جدّاً.", fr: "Mon nouvel employeur est très juste.", en: "My new employer is very fair." }, category: { ar: "اسم (Verb→-er)", fr: "nom (verbe→-er)", en: "noun (verb→-er)" } },
    { de: "der Mitarbeiter", tr: { ar: "الموظّف / الزميل", fr: "l'employé / le collaborateur", en: "the employee" }, example: { de: "Die Firma hat 50 Mitarbeiter.", ar: "لدى الشركة 50 موظّفاً.", fr: "L'entreprise a 50 employés.", en: "The company has 50 employees." }, category: { ar: "اسم (Verb→-er)", fr: "nom (verbe→-er)", en: "noun (verb→-er)" } },
    { de: "die Beförderung", tr: { ar: "الترقية", fr: "la promotion", en: "the promotion" }, example: { de: "Ich habe eine Beförderung bekommen.", ar: "حصلت على ترقية.", fr: "J'ai obtenu une promotion.", en: "I got a promotion." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "selbstständig", tr: { ar: "مستقلّ / يعمل لحسابه", fr: "indépendant / à son compte", en: "self-employed" }, example: { de: "Seit einem Jahr bin ich selbstständig.", ar: "منذ سنة أعمل لحسابي.", fr: "Depuis un an, je suis à mon compte.", en: "I've been self-employed for a year." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "zufrieden", tr: { ar: "راضٍ", fr: "satisfait", en: "satisfied" }, example: { de: "Ich bin mit dem Wechsel zufrieden.", ar: "أنا راضٍ عن التغيير.", fr: "Je suis satisfait du changement.", en: "I'm satisfied with the change." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "die Veränderung", tr: { ar: "التغيير", fr: "le changement", en: "the change" }, example: { de: "Eine berufliche Veränderung tut gut.", ar: "التغيير المهني مفيد.", fr: "Un changement professionnel fait du bien.", en: "A career change does you good." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "der Weg", tr: { ar: "الطريق", fr: "le chemin", en: "the way" }, example: { de: "Der Weg zur Arbeit dauert 20 Minuten.", ar: "الطريق إلى العمل يستغرق 20 دقيقة.", fr: "Le chemin du travail dure 20 minutes.", en: "The way to work takes 20 minutes." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "die Ecke", tr: { ar: "الزاوية / الركن", fr: "le coin", en: "the corner" }, example: { de: "An der Ecke biegst du links ab.", ar: "عند الزاوية تنعطف يساراً.", fr: "Au coin, tu tournes à gauche.", en: "At the corner you turn left." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "erfolgreich", tr: { ar: "ناجح", fr: "qui a du succès", en: "successful" }, example: { de: "Das Vorstellungsgespräch war erfolgreich.", ar: "كانت المقابلة ناجحة.", fr: "L'entretien a été un succès.", en: "The interview was successful." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
  ],
  grammatik: [
    {
      title: { ar: "حروف جرّ المكان مع الـ Dativ: an … vorbei, gegenüber (von)", fr: "Prépositions de lieu + datif : an … vorbei, gegenüber (von)", en: "Local prepositions + dative: an … vorbei, gegenüber (von)" },
      explanation: {
        ar: "«an + Dativ … vorbei» تعني «مروراً بجانب»: «Ich gehe an der Post vorbei». «gegenüber + Dativ» (أو gegenüber von + Dativ) تعني «مقابل»: «gegenüber dem Bahnhof / gegenüber von dem Bahnhof».",
        fr: "« an + datif … vorbei » signifie « en passant devant » : « Ich gehe an der Post vorbei ». « gegenüber + datif » (ou gegenüber von + datif) signifie « en face de » : « gegenüber dem Bahnhof / gegenüber von dem Bahnhof ».",
        en: "“an + dative … vorbei” means “past”: “Ich gehe an der Post vorbei.” “gegenüber + dative” (or gegenüber von + dative) means “opposite”: “gegenüber dem Bahnhof / gegenüber von dem Bahnhof.”",
      },
      table: {
        headers: ["Präposition", "Kasus", "Beispiel"],
        rows: [
          ["an … vorbei", "Dativ", "an der Schule vorbei"],
          ["gegenüber", "Dativ", "gegenüber dem Park"],
          ["gegenüber von", "Dativ", "gegenüber von der Bank"],
        ],
      },
      examples: [
        { de: "Geh an der Apotheke vorbei, dann siehst du die Firma.", ar: "امرّ بجانب الصيدلية، ثمّ ترى الشركة.", fr: "Passe devant la pharmacie, puis tu vois l'entreprise.", en: "Go past the pharmacy, then you'll see the company." },
        { de: "Mein Büro ist gegenüber dem Bahnhof.", ar: "مكتبي مقابل المحطّة.", fr: "Mon bureau est en face de la gare.", en: "My office is opposite the station." },
      ],
      mistakes: [
        { wrong: "gegenüber den Bahnhof", right: "gegenüber dem Bahnhof", note: { ar: "gegenüber يلزمه Dativ.", fr: "gegenüber exige le datif.", en: "gegenüber requires the dative." } },
      ],
    },
    {
      title: { ar: "حروف جرّ المكان مع الـ Akkusativ: durch, um … herum", fr: "Prépositions de lieu + accusatif : durch, um … herum", en: "Local prepositions + accusative: durch, um … herum" },
      explanation: {
        ar: "«durch + Akkusativ» تعني «عبر/خلال»: «durch den Park». «um + Akkusativ … herum» تعني «حول»: «um das Gebäude herum». كلاهما يأخذ الـ Akkusativ.",
        fr: "« durch + accusatif » = « à travers » : « durch den Park ». « um + accusatif … herum » = « autour de » : « um das Gebäude herum ». Les deux régissent l'accusatif.",
        en: "“durch + accusative” = “through”: “durch den Park.” “um + accusative … herum” = “around”: “um das Gebäude herum.” Both take the accusative.",
      },
      table: {
        headers: ["Präposition", "Kasus", "Beispiel"],
        rows: [
          ["durch", "Akkusativ", "durch den Park"],
          ["um … herum", "Akkusativ", "um das Haus herum"],
        ],
      },
      examples: [
        { de: "Ich fahre jeden Morgen durch die Stadt zur Arbeit.", ar: "أقود كلّ صباح عبر المدينة إلى العمل.", fr: "Chaque matin, je traverse la ville pour aller au travail.", en: "Every morning I drive through the city to work." },
        { de: "Der Bus fährt um den Platz herum.", ar: "تسير الحافلة حول الساحة.", fr: "Le bus contourne la place.", en: "The bus goes around the square." },
      ],
      mistakes: [
        { wrong: "durch dem Park", right: "durch den Park", note: { ar: "durch يلزمه Akkusativ.", fr: "durch exige l'accusatif.", en: "durch requires the accusative." } },
      ],
    },
    {
      title: { ar: "تكوين الأسماء من الأفعال بـ -er", fr: "Former des noms à partir de verbes avec -er", en: "Forming nouns from verbs with -er" },
      explanation: {
        ar: "نكوّن اسم الفاعل/المهنة من جذر الفعل + -er: arbeiten→der Arbeiter، lehren→der Lehrer، fahren→der Fahrer، backen→der Bäcker، mit·arbeiten→der Mitarbeiter. المؤنّث بإضافة -in (die Lehrerin). كلّها مذكّر وجمعها بلا تغيير غالباً.",
        fr: "On forme le nom d'agent/de métier à partir du radical du verbe + -er : arbeiten→der Arbeiter, lehren→der Lehrer, fahren→der Fahrer, backen→der Bäcker, mitarbeiten→der Mitarbeiter. Féminin en -in (die Lehrerin). Tous masculins, pluriel souvent invariable.",
        en: "Form the agent/job noun from the verb stem + -er: arbeiten→der Arbeiter, lehren→der Lehrer, fahren→der Fahrer, backen→der Bäcker, mitarbeiten→der Mitarbeiter. Feminine adds -in (die Lehrerin). All masculine, plural often unchanged.",
      },
      table: {
        headers: ["Verb", "Nomen (+ -er)"],
        rows: [
          ["arbeiten", "der Arbeiter"],
          ["fahren", "der Fahrer"],
          ["lehren", "der Lehrer"],
          ["mitarbeiten", "der Mitarbeiter"],
        ],
      },
      examples: [
        { de: "Mein neuer Arbeitgeber sucht einen Fahrer.", ar: "صاحب عملي الجديد يبحث عن سائق.", fr: "Mon nouvel employeur cherche un chauffeur.", en: "My new employer is looking for a driver." },
        { de: "Die Firma hat viele zufriedene Mitarbeiter.", ar: "لدى الشركة موظّفون راضون كثيرون.", fr: "L'entreprise a beaucoup d'employés satisfaits.", en: "The company has many satisfied employees." },
      ],
    },
  ],
  redemittel: [
    { de: "Ich habe mich bei einer neuen Firma beworben.", tr: { ar: "تقدّمت إلى شركة جديدة.", fr: "J'ai postulé dans une nouvelle entreprise.", en: "I applied to a new company." } },
    { de: "Ich möchte die Stelle / den Beruf wechseln.", tr: { ar: "أريد تغيير الوظيفة / المهنة.", fr: "Je veux changer de poste / de métier.", en: "I want to change jobs / profession." } },
    { de: "Geh an der Ecke vorbei, das Büro ist gegenüber dem Park.", tr: { ar: "امرّ عند الزاوية، المكتب مقابل الحديقة.", fr: "Passe au coin, le bureau est en face du parc.", en: "Go past the corner, the office is opposite the park." } },
    { de: "Das Vorstellungsgespräch war erfolgreich.", tr: { ar: "كانت مقابلة العمل ناجحة.", fr: "L'entretien a été un succès.", en: "The job interview was successful." } },
    { de: "Ich bin mit der Veränderung sehr zufrieden.", tr: { ar: "أنا راضٍ جدّاً عن التغيير.", fr: "Je suis très satisfait du changement.", en: "I'm very satisfied with the change." } },
    { de: "Ich habe alles richtig gemacht!", tr: { ar: "لقد فعلت كلّ شيء صحيحاً!", fr: "J'ai tout fait correctement !", en: "I did everything right!" } },
  ],
  dialog: [
    { speaker: "Dana", de: "Du strahlst ja! Wie war das Vorstellungsgespräch?", tr: { ar: "وجهك مشرق! كيف كانت مقابلة العمل؟", fr: "Tu rayonnes ! Comment s'est passé l'entretien ?", en: "You're glowing! How was the job interview?" } },
    { speaker: "Timo", de: "Super! Ich glaube, ich habe alles richtig gemacht.", tr: { ar: "رائعة! أظنّ أنّي فعلت كلّ شيء صحيحاً.", fr: "Super ! Je crois que j'ai tout fait correctement.", en: "Great! I think I did everything right." } },
    { speaker: "Dana", de: "Wo ist die Firma eigentlich?", tr: { ar: "أين الشركة في الواقع؟", fr: "Où est l'entreprise, au fait ?", en: "Where's the company actually?" } },
    { speaker: "Timo", de: "Ganz einfach: Du gehst an der Post vorbei, und sie ist gegenüber dem kleinen Park.", tr: { ar: "بكلّ بساطة: تمرّ بجانب مكتب البريد، وهي مقابل الحديقة الصغيرة.", fr: "Très simple : tu passes devant la poste, et elle est en face du petit parc.", en: "Very simple: you go past the post office, and it's opposite the little park." } },
    { speaker: "Dana", de: "Und warum hast du überhaupt gewechselt?", tr: { ar: "ولماذا غيّرت أصلاً؟", fr: "Et pourquoi as-tu changé, au fond ?", en: "And why did you switch in the first place?" } },
    { speaker: "Timo", de: "Ich wollte mehr Verantwortung. Beim alten Arbeitgeber gab es keine Beförderung.", tr: { ar: "أردت مسؤولية أكبر. عند صاحب العمل القديم لم تكن هناك ترقية.", fr: "Je voulais plus de responsabilités. Chez l'ancien employeur, il n'y avait pas de promotion.", en: "I wanted more responsibility. At my old employer there was no promotion." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Beraterin", de: "Sie möchten sich beruflich verändern. Was ist Ihnen wichtig?", tr: { ar: "تريد تغييراً مهنياً. ما المهمّ بالنسبة لك؟", fr: "Vous voulez changer professionnellement. Qu'est-ce qui compte pour vous ?", en: "You want a career change. What's important to you?" } },
      { speaker: "Kunde", de: "Ein besseres Gehalt und ein netterer Arbeitgeber.", tr: { ar: "راتب أفضل وصاحب عمل ألطف.", fr: "Un meilleur salaire et un employeur plus sympa.", en: "A better salary and a nicer employer." } },
      { speaker: "Beraterin", de: "Haben Sie schon einen aktuellen Lebenslauf?", tr: { ar: "هل لديك سيرة ذاتية محدّثة؟", fr: "Avez-vous déjà un CV à jour ?", en: "Do you already have an up-to-date CV?" } },
      { speaker: "Kunde", de: "Ja. Ich habe mich diese Woche schon bei drei Firmen beworben.", tr: { ar: "نعم. تقدّمت هذا الأسبوع إلى ثلاث شركات.", fr: "Oui. Cette semaine, j'ai déjà postulé dans trois entreprises.", en: "Yes. This week I've already applied to three companies." } },
    ],
    questions: [
      { q: { de: "Was ist dem Kunden wichtig?", ar: "ما المهمّ للعميل؟", fr: "Qu'est-ce qui compte pour le client ?", en: "What's important to the client?" }, a: { de: "Gehalt und Arbeitgeber.", ar: "الراتب وصاحب العمل.", fr: "Le salaire et l'employeur.", en: "Salary and employer." } },
      { q: { de: "Bei wie vielen Firmen hat er sich beworben?", ar: "كم شركة تقدّم إليها؟", fr: "Dans combien d'entreprises a-t-il postulé ?", en: "How many companies did he apply to?" }, a: { de: "Bei drei.", ar: "ثلاث.", fr: "Trois.", en: "Three." } },
    ],
    speaking: [
      { de: "Beschreiben Sie den Weg zu Ihrer Arbeit (an … vorbei, durch, gegenüber).", ar: "صِف الطريق إلى عملك (an … vorbei, durch, gegenüber).", fr: "Décrivez le chemin vers votre travail (an … vorbei, durch, gegenüber).", en: "Describe the way to your work (an … vorbei, durch, gegenüber)." },
      { de: "Erzählen Sie von einer beruflichen Veränderung.", ar: "احكِ عن تغيير مهني.", fr: "Racontez un changement professionnel.", en: "Tell about a career change." },
    ],
  },
  lesenSchreiben: {
    text: "Letztes Jahr habe ich eine große berufliche Veränderung gewagt. Ich war bei meinem alten Arbeitgeber nicht mehr zufrieden, denn es gab wenig Gehalt und keine Beförderung. Also habe ich meinen Lebenslauf aktualisiert und mich bei mehreren Firmen beworben. Nach drei Vorstellungsgesprächen bekam ich eine Zusage. Meine neue Firma liegt sehr günstig: Ich gehe nur an der Bäckerei vorbei und durch den kleinen Park, dann bin ich da. Das Büro ist genau gegenüber dem Park. Die Mitarbeiter sind freundlich, und mein neuer Arbeitgeber ist fair. Heute weiß ich: Ich habe alles richtig gemacht.",
    textTr: {
      ar: "العام الماضي خُضت تغييراً مهنياً كبيراً. لم أعد راضياً عند صاحب عملي القديم، لأنّ الراتب كان قليلاً ولا ترقية. فحدّثت سيرتي الذاتية وتقدّمت إلى عدّة شركات. بعد ثلاث مقابلات حصلت على قبول. شركتي الجديدة في موقع مريح جدّاً: أمرّ فقط بجانب المخبز وعبر الحديقة الصغيرة، ثمّ أصل. المكتب مقابل الحديقة تماماً. الموظّفون ودودون، وصاحب عملي الجديد عادل. اليوم أعلم: لقد فعلت كلّ شيء صحيحاً.",
      fr: "L'an dernier, j'ai osé un grand changement professionnel. Je n'étais plus satisfait chez mon ancien employeur, car le salaire était faible et il n'y avait pas de promotion. J'ai donc actualisé mon CV et postulé dans plusieurs entreprises. Après trois entretiens, j'ai reçu une réponse positive. Ma nouvelle entreprise est très bien située : je passe juste devant la boulangerie et à travers le petit parc, et j'y suis. Le bureau est juste en face du parc. Les employés sont sympathiques et mon nouvel employeur est juste. Aujourd'hui, je le sais : j'ai tout fait correctement.",
      en: "Last year I dared a big career change. I was no longer satisfied at my old employer, because the salary was low and there was no promotion. So I updated my CV and applied to several companies. After three interviews I got an offer. My new company is very conveniently located: I just go past the bakery and through the little park, and I'm there. The office is right opposite the park. The employees are friendly and my new employer is fair. Today I know: I did everything right.",
    },
    questions: [
      { q: { de: "Warum war die Person unzufrieden?", ar: "لماذا كانت الشخصية غير راضية؟", fr: "Pourquoi la personne était-elle insatisfaite ?", en: "Why was the person dissatisfied?" }, a: { de: "Wenig Gehalt, keine Beförderung.", ar: "راتب قليل، لا ترقية.", fr: "Peu de salaire, pas de promotion.", en: "Low salary, no promotion." } },
      { q: { de: "Wo liegt das neue Büro?", ar: "أين المكتب الجديد؟", fr: "Où se trouve le nouveau bureau ?", en: "Where is the new office?" }, a: { de: "Gegenüber dem Park.", ar: "مقابل الحديقة.", fr: "En face du parc.", en: "Opposite the park." } },
    ],
    writingPrompt: { ar: "اكتب عن تغيير مهني وصِف الطريق إلى العمل (an … vorbei, durch, gegenüber + مهن بـ -er).", fr: "Écrivez sur un changement professionnel et décrivez le chemin (an … vorbei, durch, gegenüber + métiers en -er).", en: "Write about a career change and describe the route (an … vorbei, durch, gegenüber + -er job nouns)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الحديث عن التغيّرات المهنية ووصف الطريق، وحروف جرّ المكان (Dat/Akk)، وتكوين المهن بـ -er.",
      fr: "Vous avez appris à parler de changements professionnels, décrire un chemin, les prépositions de lieu (dat./acc.) et les métiers en -er.",
      en: "You learned to talk about career changes, describe a route, local prepositions (dat./acc.), and -er job nouns.",
    },
    vocab: ["die Bewerbung / der Lebenslauf / das Vorstellungsgespräch", "kündigen / wechseln / sich bewerben", "an … vorbei / gegenüber / durch / um … herum", "der Arbeitgeber / der Mitarbeiter / der Fahrer (Verb+-er)", "das Gehalt / die Beförderung / die Veränderung"],
    grammar: [
      { ar: "Dativ: an … vorbei, gegenüber (von)", fr: "datif : an … vorbei, gegenüber (von)", en: "dative: an … vorbei, gegenüber (von)" },
      { ar: "Akkusativ: durch, um … herum", fr: "accusatif : durch, um … herum", en: "accusative: durch, um … herum" },
      { ar: "Verb + -er → Nomen (arbeiten→Arbeiter)", fr: "verbe + -er → nom (arbeiten→Arbeiter)", en: "verb + -er → noun (arbeiten→Arbeiter)" },
    ],
    expressions: ["Ich habe mich beworben.", "Geh an … vorbei.", "Ich habe alles richtig gemacht!"],
  },
  wiederholung: {
    overview: {
      ar: "راجع حروف جرّ المكان وحالاتها وتكوين -er، وتدرّب على وصف الطريق وتغيير مهني.",
      fr: "Révisez les prépositions de lieu et leurs cas, la formation en -er ; décrivez un chemin et un changement.",
      en: "Review local prepositions and their cases, -er formation; describe a route and a career change.",
    },
    points: [
      { de: "an der Post vorbei / gegenüber dem Park", ar: "Dativ.", fr: "datif.", en: "dative." },
      { de: "durch den Park / um das Haus herum", ar: "Akkusativ.", fr: "accusatif.", en: "accusative." },
      { de: "arbeiten → der Arbeiter", ar: "تكوين -er.", fr: "formation en -er.", en: "-er formation." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر الحالة الصحيحة (gegenüber).", fr: "Choisissez le cas (gegenüber).", en: "Choose the case (gegenüber)." }, question: "Das Büro ist gegenüber ___ Bahnhof.", options: ["dem", "den", "der"], correct: 0 },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر الحالة الصحيحة (durch).", fr: "Choisissez le cas (durch).", en: "Choose the case (durch)." }, question: "Ich gehe durch ___ Park.", options: ["den", "dem", "der"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الفعل مع اسم المهنة بـ -er.", fr: "Associez le verbe au nom en -er.", en: "Match the verb to its -er noun." },
      pairs: [
        { de: "arbeiten", tr: { ar: "der Arbeiter", fr: "der Arbeiter", en: "der Arbeiter" } },
        { de: "fahren", tr: { ar: "der Fahrer", fr: "der Fahrer", en: "der Fahrer" } },
        { de: "lehren", tr: { ar: "der Lehrer", fr: "der Lehrer", en: "der Lehrer" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل بـ vorbei (مروراً بالمخبز).", fr: "Complétez avec vorbei (devant la boulangerie).", en: "Fill in with vorbei (past the bakery)." }, question: "Ich gehe an der Bäckerei ___.", answer: "vorbei" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر الحالة (um … herum).", fr: "Choisissez le cas (um … herum).", en: "Choose the case (um … herum)." }, question: "Wir gehen um ___ Gebäude herum.", options: ["das", "dem", "des"], correct: 0 },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الحالة (an … vorbei).", fr: "Choisissez le cas (an … vorbei).", en: "Choose the case (an … vorbei)." }, question: "Geh an ___ Schule vorbei.", options: ["der", "die", "den"], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "كوّن اسم المهنة من fahren (+ -er).", fr: "Formez le nom de métier de fahren (+ -er).", en: "Form the job noun from fahren (+ -er)." }, question: "Die Firma sucht einen ___. (fahren)", answer: "Fahrer" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «der Lebenslauf»؟", fr: "Que signifie « der Lebenslauf » ?", en: "What does “der Lebenslauf” mean?" }, question: "der Lebenslauf", options: ["السيرة الذاتية / le CV / the CV", "الراتب / le salaire / the salary", "الترقية / la promotion / the promotion"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «kündigen»؟", fr: "Que signifie « kündigen » ?", en: "What does “kündigen” mean?" }, question: "kündigen", options: ["يستقيل / démissionner / to quit", "يتقدّم / postuler / to apply", "يغيّر / changer / to switch"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.2 · Lektion 21 — „Tun und Lassen“ (Engagement · nachhaltig leben)   */
/* Grammatik: Verb lassen                                                  */
/* ===================================================================== */

const L21: LessonContent = {
  lernziele: [
    { ar: "التحدّث عن الالتزام والعيش المستدام وحماية البيئة.", fr: "Parler d'engagement, de vie durable et de protection de l'environnement.", en: "Talk about commitment, sustainable living and protecting the environment." },
    { ar: "استعمال الفعل lassen بمعنى «يسمح/يترك».", fr: "Utiliser le verbe lassen au sens de « laisser/permettre ».", en: "Use the verb lassen meaning “to let/allow”." },
    { ar: "استعمال lassen بمعنى «يُكلّف بعمل شيء».", fr: "Utiliser lassen au sens de « faire faire quelque chose ».", en: "Use lassen meaning “to have something done”." },
    { ar: "صرف lassen والماضي المركّب بالمصدر المزدوج.", fr: "Conjuguer lassen et le parfait à double infinitif.", en: "Conjugate lassen and the double-infinitive perfect." },
  ],
  wortschatz: [
    { de: "Umwelt", article: "die", plural: "—", tr: { ar: "البيئة", fr: "l'environnement", en: "the environment" }, example: { de: "Wir müssen die Umwelt schützen.", ar: "علينا حماية البيئة.", fr: "Nous devons protéger l'environnement.", en: "We must protect the environment." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Müll", article: "der", plural: "—", tr: { ar: "النفايات / القمامة", fr: "les déchets", en: "the rubbish" }, example: { de: "Wir trennen den Müll.", ar: "نفرز النفايات.", fr: "Nous trions les déchets.", en: "We separate the rubbish." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Plastik", article: "das", plural: "—", tr: { ar: "البلاستيك", fr: "le plastique", en: "plastic" }, example: { de: "Ich vermeide Plastik.", ar: "أتجنّب البلاستيك.", fr: "J'évite le plastique.", en: "I avoid plastic." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Energie", article: "die", plural: "Energien", tr: { ar: "الطاقة", fr: "l'énergie", en: "energy" }, example: { de: "So sparen wir Energie.", ar: "هكذا نوفّر الطاقة.", fr: "Ainsi, nous économisons de l'énergie.", en: "This way we save energy." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "trennen", tr: { ar: "يفصل / يفرز", fr: "trier / séparer", en: "to separate" }, example: { de: "Trennst du den Müll richtig?", ar: "هل تفرز النفايات بشكل صحيح؟", fr: "Tries-tu correctement les déchets ?", en: "Do you separate the rubbish properly?" }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "recyceln", tr: { ar: "يعيد التدوير", fr: "recycler", en: "to recycle" }, example: { de: "Papier kann man recyceln.", ar: "يمكن إعادة تدوير الورق.", fr: "On peut recycler le papier.", en: "Paper can be recycled." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "sparen", tr: { ar: "يوفّر / يدّخر", fr: "économiser", en: "to save" }, example: { de: "Wir sparen Wasser und Strom.", ar: "نوفّر الماء والكهرباء.", fr: "Nous économisons l'eau et l'électricité.", en: "We save water and electricity." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "verzichten", tr: { ar: "يتخلّى عن / يستغني", fr: "renoncer à", en: "to do without" }, example: { de: "Ich verzichte auf das Auto.", ar: "أستغني عن السيّارة.", fr: "Je renonce à la voiture.", en: "I do without the car." }, category: { ar: "فعل + auf + Akk", fr: "verbe + auf + acc.", en: "verb + auf + acc." } },
    { de: "sich engagieren", tr: { ar: "يلتزم / يشارك بفاعلية", fr: "s'engager", en: "to get involved" }, example: { de: "Sie engagiert sich für die Umwelt.", ar: "تلتزم من أجل البيئة.", fr: "Elle s'engage pour l'environnement.", en: "She's active for the environment." }, category: { ar: "فعل انعكاسي + für", fr: "pronominal + für", en: "reflexive + für" } },
    { de: "spenden", tr: { ar: "يتبرّع", fr: "faire un don", en: "to donate" }, example: { de: "Wir spenden für ein Projekt.", ar: "نتبرّع لمشروع.", fr: "Nous faisons un don pour un projet.", en: "We donate to a project." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "das Ehrenamt", tr: { ar: "العمل التطوّعي", fr: "le bénévolat", en: "the voluntary work" }, example: { de: "Er macht ein Ehrenamt im Tierheim.", ar: "يقوم بعمل تطوّعي في ملجأ الحيوانات.", fr: "Il fait du bénévolat au refuge.", en: "He does voluntary work at the animal shelter." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "nachhaltig", tr: { ar: "مستدام", fr: "durable", en: "sustainable" }, example: { de: "Wir leben möglichst nachhaltig.", ar: "نعيش باستدامة قدر الإمكان.", fr: "Nous vivons le plus durablement possible.", en: "We live as sustainably as possible." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "umweltfreundlich", tr: { ar: "صديق للبيئة", fr: "écologique", en: "eco-friendly" }, example: { de: "Das Rad ist umweltfreundlich.", ar: "الدرّاجة صديقة للبيئة.", fr: "Le vélo est écologique.", en: "The bike is eco-friendly." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "reparieren lassen", tr: { ar: "يُصلِّح (يُكلّف بالإصلاح)", fr: "faire réparer", en: "to have (sth) repaired" }, example: { de: "Ich lasse mein Fahrrad reparieren.", ar: "أُصلِّح درّاجتي (عند مختصّ).", fr: "Je fais réparer mon vélo.", en: "I have my bike repaired." }, category: { ar: "تعبير مع lassen", fr: "expression avec lassen", en: "lassen expression" } },
    { de: "wegwerfen", tr: { ar: "يرمي", fr: "jeter", en: "to throw away" }, example: { de: "Wirf das nicht weg, man kann es reparieren!", ar: "لا ترمِ هذا، يمكن إصلاحه!", fr: "Ne jette pas ça, on peut le réparer !", en: "Don't throw that away, it can be repaired!" }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "der Beitrag", tr: { ar: "المساهمة", fr: "la contribution", en: "the contribution" }, example: { de: "Jeder kann einen Beitrag leisten.", ar: "يستطيع كلّ واحد تقديم مساهمة.", fr: "Chacun peut apporter sa contribution.", en: "Everyone can make a contribution." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "die Verantwortung", tr: { ar: "المسؤولية", fr: "la responsabilité", en: "the responsibility" }, example: { de: "Wir tragen Verantwortung für die Natur.", ar: "نتحمّل المسؤولية تجاه الطبيعة.", fr: "Nous portons une responsabilité envers la nature.", en: "We bear responsibility for nature." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "vermeiden", tr: { ar: "يتجنّب", fr: "éviter", en: "to avoid" }, example: { de: "Man sollte Müll vermeiden.", ar: "ينبغي تجنّب النفايات.", fr: "On devrait éviter les déchets.", en: "You should avoid waste." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "gebraucht", tr: { ar: "مستعمل", fr: "d'occasion", en: "second-hand" }, example: { de: "Ich kaufe oft gebrauchte Kleidung.", ar: "كثيراً ما أشتري ملابس مستعملة.", fr: "J'achète souvent des vêtements d'occasion.", en: "I often buy second-hand clothes." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
  ],
  grammatik: [
    {
      title: { ar: "lassen بمعنى «يسمح / يترك»", fr: "lassen au sens de « laisser / permettre »", en: "lassen meaning “to let / allow”" },
      explanation: {
        ar: "lassen + مفعول + مصدر = يسمح/يترك شخصاً يفعل شيئاً: «Ich lasse die Kinder draußen spielen» (أترك الأطفال يلعبون). lassen فعل قويّ: ich lasse, du lässt, er lässt. المصدر الثاني في نهاية الجملة.",
        fr: "lassen + complément + infinitif = laisser/permettre à qqn de faire qqch : « Ich lasse die Kinder draußen spielen ». lassen est fort : ich lasse, du lässt, er lässt. Le second infinitif en fin de phrase.",
        en: "lassen + object + infinitive = to let/allow someone to do something: “Ich lasse die Kinder draußen spielen.” lassen is a strong verb: ich lasse, du lässt, er lässt. The second infinitive goes at the end.",
      },
      table: {
        headers: ["Person", "lassen", "Beispiel"],
        rows: [
          ["ich", "lasse", "Ich lasse dich entscheiden."],
          ["du", "lässt", "Du lässt mich warten."],
          ["er/sie/es", "lässt", "Sie lässt die Kinder spielen."],
        ],
      },
      examples: [
        { de: "Lass mich bitte in Ruhe arbeiten!", ar: "دعني أعمل بهدوء من فضلك!", fr: "Laisse-moi travailler tranquillement, s'il te plaît !", en: "Please let me work in peace!" },
        { de: "Meine Eltern lassen mich selbst entscheiden.", ar: "والداي يتركانني أقرّر بنفسي.", fr: "Mes parents me laissent décider moi-même.", en: "My parents let me decide for myself." },
      ],
      mistakes: [
        { wrong: "Ich lasse die Kinder zu spielen.", right: "Ich lasse die Kinder spielen.", note: { ar: "بعد lassen مصدر بلا zu.", fr: "Après lassen, infinitif sans zu.", en: "After lassen, infinitive without zu." } },
      ],
    },
    {
      title: { ar: "lassen بمعنى «يُكلّف بعمل شيء» (etwas machen lassen)", fr: "lassen au sens de « faire faire » (etwas machen lassen)", en: "lassen meaning “to have something done”" },
      explanation: {
        ar: "lassen + مفعول + مصدر تعني أيضاً أنّ المرء لا يفعل الأمر بنفسه بل يُكلّف به غيره: «Ich lasse mein Fahrrad reparieren» (أُكلّف بإصلاح درّاجتي). مفيد للاستدامة: «Ich lasse Dinge reparieren, statt sie wegzuwerfen».",
        fr: "lassen + complément + infinitif signifie aussi qu'on ne fait pas soi-même mais qu'on fait faire : « Ich lasse mein Fahrrad reparieren » (je fais réparer mon vélo). Utile pour la durabilité : « Ich lasse Dinge reparieren, statt sie wegzuwerfen ».",
        en: "lassen + object + infinitive can also mean you don't do it yourself but have it done: “Ich lasse mein Fahrrad reparieren” (I have my bike repaired). Useful for sustainability: “Ich lasse Dinge reparieren, statt sie wegzuwerfen.”",
      },
      table: {
        headers: ["selbst tun", "machen lassen"],
        rows: [
          ["Ich repariere das Rad.", "Ich lasse das Rad reparieren."],
          ["Ich schneide die Haare.", "Ich lasse mir die Haare schneiden."],
        ],
      },
      examples: [
        { de: "Statt es wegzuwerfen, lasse ich das Handy reparieren.", ar: "بدل أن أرميه، أُكلّف بإصلاح الهاتف.", fr: "Au lieu de le jeter, je fais réparer le portable.", en: "Instead of throwing it away, I have the phone repaired." },
        { de: "Wir lassen das alte Sofa abholen und spenden es.", ar: "نطلب استلام الأريكة القديمة ونتبرّع بها.", fr: "Nous faisons enlever le vieux canapé et le donnons.", en: "We have the old sofa collected and donate it." },
      ],
    },
    {
      title: { ar: "lassen في الماضي المركّب (المصدر المزدوج)", fr: "lassen au parfait (double infinitif)", en: "lassen in the perfect (double infinitive)" },
      explanation: {
        ar: "في الـ Perfekt مع مصدر آخر، لا نستعمل gelassen بل المصدر المزدوج: haben + Infinitiv + lassen: «Ich habe das Rad reparieren lassen». (أمّا lassen وحده: «Ich habe die Tür offen gelassen».)",
        fr: "Au parfait avec un autre infinitif, on n'utilise pas gelassen mais le double infinitif : haben + infinitif + lassen : « Ich habe das Rad reparieren lassen ». (lassen seul : « Ich habe die Tür offen gelassen ».)",
        en: "In the Perfekt with another infinitive, don't use gelassen but the double infinitive: haben + infinitive + lassen: “Ich habe das Rad reparieren lassen.” (lassen alone: “Ich habe die Tür offen gelassen.”)",
      },
      table: {
        headers: ["Form", "Beispiel"],
        rows: [
          ["mit Infinitiv (Doppelinfinitiv)", "Ich habe es reparieren lassen."],
          ["lassen allein", "Ich habe die Tür offen gelassen."],
        ],
      },
      examples: [
        { de: "Ich habe meine Schuhe reparieren lassen, statt neue zu kaufen.", ar: "أصلحت حذائي (عند مختصّ) بدل شراء جديد.", fr: "J'ai fait réparer mes chaussures au lieu d'en acheter de nouvelles.", en: "I had my shoes repaired instead of buying new ones." },
        { de: "Wir haben die Kinder im Garten spielen lassen.", ar: "تركنا الأطفال يلعبون في الحديقة.", fr: "Nous avons laissé les enfants jouer dans le jardin.", en: "We let the children play in the garden." },
      ],
      mistakes: [
        { wrong: "Ich habe das Rad reparieren gelassen.", right: "Ich habe das Rad reparieren lassen.", note: { ar: "مع مصدر آخر: Doppelinfinitiv (… reparieren lassen).", fr: "Avec un autre infinitif : double infinitif (… reparieren lassen).", en: "With another infinitive: double infinitive (… reparieren lassen)." } },
      ],
    },
  ],
  redemittel: [
    { de: "Jeder kann einen Beitrag zum Umweltschutz leisten.", tr: { ar: "يستطيع كلّ واحد المساهمة في حماية البيئة.", fr: "Chacun peut contribuer à la protection de l'environnement.", en: "Everyone can contribute to protecting the environment." } },
    { de: "Ich lasse kaputte Dinge reparieren, statt sie wegzuwerfen.", tr: { ar: "أُصلِّح الأشياء المعطوبة بدل أن أرميها.", fr: "Je fais réparer les objets cassés au lieu de les jeter.", en: "I have broken things repaired instead of throwing them away." } },
    { de: "Wir sollten Plastik vermeiden und Müll trennen.", tr: { ar: "علينا تجنّب البلاستيك وفرز النفايات.", fr: "Nous devrions éviter le plastique et trier les déchets.", en: "We should avoid plastic and separate rubbish." } },
    { de: "Ich engagiere mich ehrenamtlich für …", tr: { ar: "أتطوّع من أجل …", fr: "Je m'engage bénévolement pour…", en: "I volunteer for …" } },
    { de: "Lass uns gemeinsam etwas verändern!", tr: { ar: "لنغيّر شيئاً معاً!", fr: "Changeons quelque chose ensemble !", en: "Let's change something together!" } },
    { de: "Das ist umweltfreundlicher und nachhaltiger.", tr: { ar: "هذا أصدق للبيئة وأكثر استدامة.", fr: "C'est plus écologique et plus durable.", en: "That's more eco-friendly and sustainable." } },
  ],
  dialog: [
    { speaker: "Yara", de: "Dein altes Handy ist kaputt? Wirf es nicht weg!", tr: { ar: "هاتفك القديم معطوب؟ لا ترميه!", fr: "Ton vieux portable est cassé ? Ne le jette pas !", en: "Your old phone is broken? Don't throw it away!" } },
    { speaker: "Leo", de: "Und was soll ich damit machen?", tr: { ar: "وماذا أفعل به؟", fr: "Et qu'est-ce que je dois en faire ?", en: "And what should I do with it?" } },
    { speaker: "Yara", de: "Lass es reparieren! Das ist viel nachhaltiger als ein neues zu kaufen.", tr: { ar: "أصلِحه (عند مختصّ)! هذا أكثر استدامة من شراء جديد.", fr: "Fais-le réparer ! C'est bien plus durable que d'en acheter un neuf.", en: "Have it repaired! That's much more sustainable than buying a new one." } },
    { speaker: "Leo", de: "Stimmt. Ich lasse zu oft Dinge einfach wegwerfen.", tr: { ar: "صحيح. كثيراً ما أدع الأشياء تُرمى ببساطة.", fr: "C'est vrai. Trop souvent, je laisse simplement jeter les choses.", en: "True. Too often I just let things get thrown away." } },
    { speaker: "Yara", de: "Ich engagiere mich übrigens in einem Repair-Café. Komm doch mal mit!", tr: { ar: "بالمناسبة أنا أتطوّع في «مقهى الإصلاح». تعال معي مرّة!", fr: "Au fait, je m'engage dans un Repair-Café. Viens donc une fois !", en: "By the way, I volunteer at a repair café. Come along sometime!" } },
    { speaker: "Leo", de: "Gute Idee. So kann jeder einen kleinen Beitrag leisten.", tr: { ar: "فكرة جيّدة. هكذا يستطيع كلّ واحد تقديم مساهمة صغيرة.", fr: "Bonne idée. Ainsi, chacun peut apporter une petite contribution.", en: "Good idea. That way everyone can make a small contribution." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Moderatorin", de: "Was tun Sie persönlich für die Umwelt?", tr: { ar: "ماذا تفعل شخصياً من أجل البيئة؟", fr: "Que faites-vous personnellement pour l'environnement ?", en: "What do you personally do for the environment?" } },
      { speaker: "Hörer", de: "Ich trenne den Müll und verzichte oft auf das Auto.", tr: { ar: "أفرز النفايات وأستغني كثيراً عن السيّارة.", fr: "Je trie les déchets et je renonce souvent à la voiture.", en: "I separate the rubbish and often do without the car." } },
      { speaker: "Moderatorin", de: "Und kaufen Sie viel Neues?", tr: { ar: "وهل تشتري أشياء جديدة كثيرة؟", fr: "Et achetez-vous beaucoup de neuf ?", en: "And do you buy a lot of new things?" } },
      { speaker: "Hörer", de: "Nein. Ich lasse Kaputtes reparieren und kaufe oft gebraucht.", tr: { ar: "لا. أُصلِّح المعطوب وأشتري مستعملاً كثيراً.", fr: "Non. Je fais réparer ce qui est cassé et j'achète souvent d'occasion.", en: "No. I have broken things repaired and often buy second-hand." } },
    ],
    questions: [
      { q: { de: "Worauf verzichtet der Hörer oft?", ar: "عمّ يستغني المستمع كثيراً؟", fr: "À quoi le auditeur renonce-t-il souvent ?", en: "What does the listener often do without?" }, a: { de: "Auf das Auto.", ar: "عن السيّارة.", fr: "À la voiture.", en: "The car." } },
      { q: { de: "Was macht er mit kaputten Dingen?", ar: "ماذا يفعل بالأشياء المعطوبة؟", fr: "Que fait-il des objets cassés ?", en: "What does he do with broken things?" }, a: { de: "Er lässt sie reparieren.", ar: "يُصلِّحها (عند مختصّ).", fr: "Il les fait réparer.", en: "He has them repaired." } },
    ],
    speaking: [
      { de: "Sagen Sie, was Sie tun und was Sie lassen (lassen + Infinitiv).", ar: "قل ما تفعله وما تتركه (lassen + مصدر).", fr: "Dites ce que vous faites et ce que vous laissez (lassen + infinitif).", en: "Say what you do and what you leave to others (lassen + infinitive)." },
      { de: "Machen Sie Vorschläge für nachhaltiges Leben.", ar: "قدّم اقتراحات للعيش المستدام.", fr: "Faites des propositions pour vivre durablement.", en: "Make suggestions for sustainable living." },
    ],
  },
  lesenSchreiben: {
    text: "Seit einiger Zeit versuche ich, nachhaltiger zu leben. Das ist gar nicht so schwer, wenn man ein paar Gewohnheiten ändert. Ich trenne konsequent den Müll, vermeide Plastik und verzichte so oft wie möglich auf das Auto. Besonders wichtig finde ich: Dinge nicht gleich wegwerfen. Mein altes Fahrrad zum Beispiel habe ich reparieren lassen, statt ein neues zu kaufen. Außerdem engagiere ich mich in einem Repair-Café, wo wir kaputte Geräte gemeinsam reparieren. Natürlich kann ich nicht die ganze Welt retten, aber ich bin überzeugt: Jeder kann einen kleinen Beitrag leisten. Und wenn viele Menschen mitmachen, verändern wir gemeinsam viel.",
    textTr: {
      ar: "منذ فترة أحاول أن أعيش بشكل أكثر استدامة. الأمر ليس صعباً إن غيّر المرء بعض العادات. أفرز النفايات بانتظام، وأتجنّب البلاستيك، وأستغني عن السيّارة قدر الإمكان. أجد المهمّ خصوصاً: عدم رمي الأشياء فوراً. درّاجتي القديمة مثلاً أصلحتها (عند مختصّ) بدل شراء جديدة. كما أتطوّع في «مقهى إصلاح» نُصلِح فيه معاً الأجهزة المعطوبة. طبعاً لا أستطيع إنقاذ العالم كلّه، لكنّي مقتنع: يستطيع كلّ واحد تقديم مساهمة صغيرة. وإن شارك كثيرون، نغيّر معاً الكثير.",
      fr: "Depuis quelque temps, j'essaie de vivre plus durablement. Ce n'est pas si difficile si l'on change quelques habitudes. Je trie systématiquement les déchets, j'évite le plastique et je renonce le plus souvent possible à la voiture. Je trouve particulièrement important de ne pas jeter les choses tout de suite. Mon vieux vélo, par exemple, je l'ai fait réparer au lieu d'en acheter un neuf. De plus, je m'engage dans un Repair-Café, où nous réparons ensemble des appareils cassés. Bien sûr, je ne peux pas sauver le monde entier, mais j'en suis convaincu : chacun peut apporter une petite contribution. Et si beaucoup de gens participent, nous changeons beaucoup ensemble.",
      en: "For some time now I've been trying to live more sustainably. It's not that hard if you change a few habits. I consistently separate the rubbish, avoid plastic and do without the car as often as possible. I find it especially important not to throw things away immediately. My old bike, for example, I had repaired instead of buying a new one. I also volunteer at a repair café, where we repair broken devices together. Of course I can't save the whole world, but I'm convinced: everyone can make a small contribution. And if many people join in, together we change a lot.",
    },
    questions: [
      { q: { de: "Was hat die Person mit dem alten Fahrrad gemacht?", ar: "ماذا فعلت الشخصية بالدرّاجة القديمة؟", fr: "Qu'a fait la personne de son vieux vélo ?", en: "What did the person do with the old bike?" }, a: { de: "Sie hat es reparieren lassen.", ar: "أصلحتها (عند مختصّ).", fr: "Elle l'a fait réparer.", en: "She had it repaired." } },
      { q: { de: "Wo engagiert sie sich?", ar: "أين تتطوّع؟", fr: "Où s'engage-t-elle ?", en: "Where does she volunteer?" }, a: { de: "In einem Repair-Café.", ar: "في «مقهى إصلاح».", fr: "Dans un Repair-Café.", en: "At a repair café." } },
    ],
    writingPrompt: { ar: "اكتب عمّا تفعله للبيئة مستعملاً lassen (reparieren lassen …) والمفردات المستدامة.", fr: "Écrivez ce que vous faites pour l'environnement avec lassen (reparieren lassen …) et le vocabulaire durable.", en: "Write about what you do for the environment using lassen (reparieren lassen …) and sustainability vocabulary." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الحديث عن الالتزام والعيش المستدام، والفعل lassen بمعنييه وماضيه المركّب بالمصدر المزدوج.",
      fr: "Vous avez appris à parler d'engagement et de vie durable, et le verbe lassen (deux sens) avec son double infinitif.",
      en: "You learned to talk about commitment and sustainable living, and the verb lassen (two meanings) with its double infinitive.",
    },
    vocab: ["die Umwelt / der Müll / das Plastik / die Energie", "trennen / recyceln / sparen / verzichten auf / vermeiden", "sich engagieren / spenden / das Ehrenamt", "nachhaltig / umweltfreundlich / gebraucht", "lassen (reparieren lassen) / wegwerfen"],
    grammar: [
      { ar: "lassen = يسمح/يترك (+ Infinitiv ohne zu)", fr: "lassen = laisser/permettre (+ infinitif sans zu)", en: "lassen = to let/allow (+ infinitive without zu)" },
      { ar: "lassen = يُكلّف بعمل شيء (etwas machen lassen)", fr: "lassen = faire faire (etwas machen lassen)", en: "lassen = to have sth done (etwas machen lassen)" },
      { ar: "Perfekt: Doppelinfinitiv (habe … reparieren lassen)", fr: "parfait : double infinitif (habe … reparieren lassen)", en: "perfect: double infinitive (habe … reparieren lassen)" },
    ],
    expressions: ["Lass es reparieren!", "Jeder kann einen Beitrag leisten.", "Lass uns etwas verändern!"],
  },
  wiederholung: {
    overview: {
      ar: "راجع معنيَي lassen والماضي المركّب بالمصدر المزدوج، وتدرّب على اقتراحات مستدامة.",
      fr: "Révisez les deux sens de lassen et le parfait à double infinitif ; proposez des idées durables.",
      en: "Review the two meanings of lassen and the double-infinitive perfect; suggest sustainable ideas.",
    },
    points: [
      { de: "Ich lasse die Kinder spielen.", ar: "lassen = يسمح/يترك.", fr: "lassen = laisser.", en: "lassen = to let." },
      { de: "Ich lasse das Rad reparieren.", ar: "lassen = يُكلّف بالعمل.", fr: "lassen = faire faire.", en: "lassen = have it done." },
      { de: "Ich habe es reparieren lassen.", ar: "Perfekt: Doppelinfinitiv.", fr: "parfait : double infinitif.", en: "perfect: double infinitive." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "fill", prompt: { ar: "صرّف lassen (du).", fr: "Conjuguez lassen (du).", en: "Conjugate lassen (du)." }, question: "Du ___ mich immer warten.", answer: "lässt" },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر الصحيح (lassen + مصدر).", fr: "Choisissez (lassen + infinitif).", en: "Choose (lassen + infinitive)." }, question: "Ich lasse mein Rad ___.", options: ["reparieren", "zu reparieren", "repariert"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الفعل البيئي مع معناه.", fr: "Associez le verbe écologique à son sens.", en: "Match the eco verb to its meaning." },
      pairs: [
        { de: "trennen", tr: { ar: "يفرز", fr: "trier", en: "to separate" } },
        { de: "sparen", tr: { ar: "يوفّر", fr: "économiser", en: "to save" } },
        { de: "vermeiden", tr: { ar: "يتجنّب", fr: "éviter", en: "to avoid" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "اختر الماضي المركّب الصحيح.", fr: "Choisissez le parfait correct.", en: "Choose the correct perfect." }, question: "Ich habe das Handy ___.", options: ["reparieren lassen", "reparieren gelassen", "gelassen reparieren"], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "صرّف lassen (er).", fr: "Conjuguez lassen (er).", en: "Conjugate lassen (er)." }, question: "Er ___ die Kinder im Garten spielen.", answer: "lässt" },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الجملة الصحيحة (يُكلّف بالإصلاح).", fr: "Choisissez (faire réparer).", en: "Choose (have it repaired)." }, question: "richtig:", options: ["Ich lasse die Schuhe reparieren.", "Ich lasse die Schuhe zu reparieren.", "Ich lasse reparieren die Schuhe."], correct: 0 },
    { id: "t3", type: "mcq", prompt: { ar: "اختر الماضي المركّب الصحيح.", fr: "Choisissez le parfait correct.", en: "Choose the correct perfect." }, question: "Wir haben das Sofa abholen ___.", options: ["lassen", "gelassen", "lässt"], correct: 0 },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «nachhaltig»؟", fr: "Que signifie « nachhaltig » ?", en: "What does “nachhaltig” mean?" }, question: "nachhaltig", options: ["مستدام / durable / sustainable", "مستعمل / d'occasion / second-hand", "صديق للبيئة / écologique / eco-friendly"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «verzichten auf»؟", fr: "Que signifie « verzichten auf » ?", en: "What does “verzichten auf” mean?" }, question: "verzichten auf", options: ["يستغني عن / renoncer à / to do without", "يتبرّع / faire un don / to donate", "يفرز / trier / to separate"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.2 · Lektion 22 — „Was ist ein gutes Leben?“ (Wünsche und Träume)   */
/* Grammatik: Relativsätze im Nominativ und Akkusativ                      */
/* ===================================================================== */

const L22: LessonContent = {
  lernziele: [
    { ar: "التحدّث عن الأمنيات والأحلام وما هي الحياة الجيّدة.", fr: "Parler de souhaits, de rêves et de ce qu'est une bonne vie.", en: "Talk about wishes, dreams and what a good life is." },
    { ar: "تكوين الجمل الوصفية (Relativsätze) في الـ Nominativ.", fr: "Former des propositions relatives au nominatif.", en: "Form relative clauses in the nominative." },
    { ar: "تكوين الجمل الوصفية في الـ Akkusativ.", fr: "Former des propositions relatives à l'accusatif.", en: "Form relative clauses in the accusative." },
    { ar: "التعبير عن المشاعر بالصفات المناسبة.", fr: "Exprimer des émotions avec les adjectifs appropriés.", en: "Express feelings with the right adjectives." },
  ],
  wortschatz: [
    { de: "Wunsch", article: "der", plural: "Wünsche", tr: { ar: "الأمنية", fr: "le souhait", en: "the wish" }, example: { de: "Mein größter Wunsch ist Gesundheit.", ar: "أكبر أمنياتي هي الصحّة.", fr: "Mon plus grand souhait, c'est la santé.", en: "My biggest wish is health." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Traum", article: "der", plural: "Träume", tr: { ar: "الحلم", fr: "le rêve", en: "the dream" }, example: { de: "Reisen ist mein großer Traum.", ar: "السفر حلمي الكبير.", fr: "Voyager est mon grand rêve.", en: "Travelling is my big dream." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Ziel", article: "das", plural: "Ziele", tr: { ar: "الهدف", fr: "l'objectif", en: "the goal" }, example: { de: "Ich habe ein klares Ziel.", ar: "لديّ هدف واضح.", fr: "J'ai un objectif clair.", en: "I have a clear goal." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Hoffnung", article: "die", plural: "Hoffnungen", tr: { ar: "الأمل", fr: "l'espoir", en: "the hope" }, example: { de: "Ich habe die Hoffnung nicht verloren.", ar: "لم أفقد الأمل.", fr: "Je n'ai pas perdu espoir.", en: "I haven't lost hope." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Gesundheit", article: "die", plural: "—", tr: { ar: "الصحّة", fr: "la santé", en: "health" }, example: { de: "Gesundheit ist das Wichtigste.", ar: "الصحّة هي الأهمّ.", fr: "La santé est le plus important.", en: "Health is the most important thing." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "sich wünschen", tr: { ar: "يتمنّى", fr: "souhaiter", en: "to wish" }, example: { de: "Ich wünsche mir mehr Zeit.", ar: "أتمنّى وقتاً أكثر.", fr: "Je me souhaite plus de temps.", en: "I wish for more time." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "träumen", tr: { ar: "يحلم بـ", fr: "rêver de", en: "to dream of" }, example: { de: "Sie träumt von einem eigenen Haus.", ar: "تحلم ببيت خاصّ.", fr: "Elle rêve d'une maison à elle.", en: "She dreams of her own house." }, category: { ar: "فعل + von + Dativ", fr: "verbe + von + datif", en: "verb + von + dative" } },
    { de: "erfüllen", tr: { ar: "يُحقّق", fr: "réaliser / exaucer", en: "to fulfil" }, example: { de: "Ich möchte mir einen Traum erfüllen.", ar: "أريد تحقيق حلم لي.", fr: "Je veux réaliser un rêve.", en: "I want to fulfil a dream." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "glücklich", tr: { ar: "سعيد", fr: "heureux", en: "happy" }, example: { de: "Ein Mensch, der zufrieden ist, ist glücklich.", ar: "الإنسان الراضي سعيد.", fr: "Une personne satisfaite est heureuse.", en: "A person who is content is happy." }, category: { ar: "صفة (شعور)", fr: "adjectif (émotion)", en: "adjective (feeling)" } },
    { de: "dankbar", tr: { ar: "ممتنّ", fr: "reconnaissant", en: "grateful" }, example: { de: "Ich bin dankbar für meine Familie.", ar: "أنا ممتنّ لعائلتي.", fr: "Je suis reconnaissant pour ma famille.", en: "I'm grateful for my family." }, category: { ar: "صفة (شعور)", fr: "adjectif (émotion)", en: "adjective (feeling)" } },
    { de: "zufrieden", tr: { ar: "راضٍ", fr: "satisfait", en: "content" }, example: { de: "Ich bin mit meinem Leben zufrieden.", ar: "أنا راضٍ عن حياتي.", fr: "Je suis satisfait de ma vie.", en: "I'm content with my life." }, category: { ar: "صفة (شعور)", fr: "adjectif (émotion)", en: "adjective (feeling)" } },
    { de: "enttäuscht", tr: { ar: "خائب الأمل", fr: "déçu", en: "disappointed" }, example: { de: "Ich war enttäuscht, aber ich gebe nicht auf.", ar: "كنت خائب الأمل، لكنّي لا أستسلم.", fr: "J'étais déçu, mais je n'abandonne pas.", en: "I was disappointed, but I don't give up." }, category: { ar: "صفة (شعور)", fr: "adjectif (émotion)", en: "adjective (feeling)" } },
    { de: "hoffnungsvoll", tr: { ar: "مفعم بالأمل", fr: "plein d'espoir", en: "hopeful" }, example: { de: "Ich blicke hoffnungsvoll in die Zukunft.", ar: "أنظر إلى المستقبل بأمل.", fr: "Je regarde l'avenir avec espoir.", en: "I look to the future hopefully." }, category: { ar: "صفة (شعور)", fr: "adjectif (émotion)", en: "adjective (feeling)" } },
    { de: "die Zukunft", tr: { ar: "المستقبل", fr: "l'avenir", en: "the future" }, example: { de: "Ich denke oft an die Zukunft.", ar: "كثيراً ما أفكّر في المستقبل.", fr: "Je pense souvent à l'avenir.", en: "I often think about the future." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "die Freiheit", tr: { ar: "الحرّية", fr: "la liberté", en: "freedom" }, example: { de: "Freiheit ist mir sehr wichtig.", ar: "الحرّية مهمّة جدّاً لي.", fr: "La liberté est très importante pour moi.", en: "Freedom is very important to me." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "die Liebe", tr: { ar: "الحبّ", fr: "l'amour", en: "love" }, example: { de: "Ein Leben ohne Liebe ist leer.", ar: "حياة بلا حبّ فارغة.", fr: "Une vie sans amour est vide.", en: "A life without love is empty." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "wichtig", tr: { ar: "مهمّ", fr: "important", en: "important" }, example: { de: "Das ist das Wichtigste für mich.", ar: "هذا الأهمّ بالنسبة لي.", fr: "C'est le plus important pour moi.", en: "That's the most important thing for me." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "erreichen", tr: { ar: "يبلغ / يحقّق", fr: "atteindre", en: "to reach / achieve" }, example: { de: "Ich möchte meine Ziele erreichen.", ar: "أريد بلوغ أهدافي.", fr: "Je veux atteindre mes objectifs.", en: "I want to reach my goals." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "zufrieden sein mit", tr: { ar: "يكون راضياً عن", fr: "être satisfait de", en: "to be satisfied with" }, example: { de: "Bist du mit dir zufrieden?", ar: "هل أنت راضٍ عن نفسك؟", fr: "Es-tu satisfait de toi ?", en: "Are you satisfied with yourself?" }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "der Sinn", tr: { ar: "المعنى", fr: "le sens", en: "the meaning" }, example: { de: "Jeder sucht den Sinn im Leben.", ar: "كلّ واحد يبحث عن معنى الحياة.", fr: "Chacun cherche le sens de la vie.", en: "Everyone looks for meaning in life." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
  ],
  grammatik: [
    {
      title: { ar: "الجملة الوصفية في الـ Nominativ", fr: "La proposition relative au nominatif", en: "The relative clause in the nominative" },
      explanation: {
        ar: "الجملة الوصفية تصف اسماً وتبدأ بضمير وصل (der/die/das/die)، والفعل في نهايتها. في الـ Nominativ يكون الاسم الموصوف هو فاعل الجملة الوصفية: «Ein Freund, der mir hilft». ضمير الوصل يطابق الاسم في الجنس والعدد.",
        fr: "La relative décrit un nom, commence par un pronom relatif (der/die/das/die), verbe à la fin. Au nominatif, le nom décrit est le sujet de la relative : « Ein Freund, der mir hilft ». Le pronom relatif s'accorde en genre et nombre.",
        en: "A relative clause describes a noun, begins with a relative pronoun (der/die/das/die), verb at the end. In the nominative the described noun is the subject of the relative clause: “Ein Freund, der mir hilft.” The relative pronoun agrees in gender and number.",
      },
      table: {
        headers: ["Bezugswort", "Relativpronomen (Nom)", "Beispiel"],
        rows: [
          ["der Freund", "der", "der Freund, der mir hilft"],
          ["die Freundin", "die", "die Freundin, die immer lacht"],
          ["das Kind", "das", "das Kind, das gern spielt"],
          ["die Leute", "die", "die Leute, die glücklich sind"],
        ],
      },
      examples: [
        { de: "Ein gutes Leben ist ein Leben, das Sinn hat.", ar: "الحياة الجيّدة حياة لها معنى.", fr: "Une bonne vie est une vie qui a du sens.", en: "A good life is a life that has meaning." },
        { de: "Ich mag Menschen, die dankbar sind.", ar: "أحبّ الناس الممتنّين.", fr: "J'aime les gens qui sont reconnaissants.", en: "I like people who are grateful." },
      ],
      mistakes: [
        { wrong: "der Freund, der hilft mir", right: "der Freund, der mir hilft", note: { ar: "الفعل في نهاية الجملة الوصفية.", fr: "Le verbe à la fin de la relative.", en: "The verb goes at the end of the relative clause." } },
      ],
    },
    {
      title: { ar: "الجملة الوصفية في الـ Akkusativ", fr: "La proposition relative à l'accusatif", en: "The relative clause in the accusative" },
      explanation: {
        ar: "إذا كان الاسم الموصوف مفعولاً به داخل الجملة الوصفية، نستعمل ضمير الوصل في الـ Akkusativ: den/die/das/die. المذكّر فقط يتغيّر (der→den): «Der Traum, den ich habe». الجنس والعدد من الاسم، والحالة من دوره في الجملة الوصفية.",
        fr: "Si le nom décrit est complément d'objet dans la relative, on met le pronom relatif à l'accusatif : den/die/das/die. Seul le masculin change (der→den) : « Der Traum, den ich habe ». Genre/nombre viennent du nom, le cas de son rôle dans la relative.",
        en: "If the described noun is the object inside the relative clause, use the accusative relative pronoun: den/die/das/die. Only the masculine changes (der→den): “Der Traum, den ich habe.” Gender/number come from the noun, the case from its role in the relative clause.",
      },
      table: {
        headers: ["Bezugswort", "Relativpronomen (Akk)", "Beispiel"],
        rows: [
          ["der Traum", "den", "der Traum, den ich habe"],
          ["die Hoffnung", "die", "die Hoffnung, die ich nie verliere"],
          ["das Ziel", "das", "das Ziel, das ich erreichen will"],
          ["die Wünsche", "die", "die Wünsche, die ich mir erfülle"],
        ],
      },
      examples: [
        { de: "Das ist der Wunsch, den ich mir erfüllen möchte.", ar: "هذه الأمنية التي أريد تحقيقها.", fr: "C'est le souhait que je veux réaliser.", en: "That's the wish I want to fulfil." },
        { de: "Freiheit ist ein Ziel, das viele Menschen suchen.", ar: "الحرّية هدف يبحث عنه كثيرون.", fr: "La liberté est un but que beaucoup cherchent.", en: "Freedom is a goal that many people seek." },
      ],
      mistakes: [
        { wrong: "der Traum, der ich habe", right: "der Traum, den ich habe", note: { ar: "هنا مفعول به: المذكّر den.", fr: "Ici objet : masculin den.", en: "Object here: masculine den." } },
      ],
    },
    {
      title: { ar: "اختيار ضمير الوصل: الجنس/العدد من الاسم، الحالة من الدور", fr: "Choisir le pronom relatif : genre/nombre du nom, cas du rôle", en: "Choosing the relative pronoun: gender/number from the noun, case from the role" },
      explanation: {
        ar: "قاعدة ذهبية: الجنس والعدد يأتيان من الاسم الموصوف، والحالة (Nominativ/Akkusativ) تأتي من دور الضمير داخل الجملة الوصفية (فاعل أم مفعول). الفعل دائماً في النهاية، وتُفصل الجملة الوصفية بفاصلة.",
        fr: "Règle d'or : le genre et le nombre viennent du nom décrit ; le cas (nominatif/accusatif) vient du rôle du pronom dans la relative (sujet ou objet). Le verbe toujours à la fin, relative séparée par une virgule.",
        en: "Golden rule: gender and number come from the described noun; the case (nominative/accusative) comes from the pronoun's role in the relative clause (subject or object). Verb always at the end, relative clause set off by a comma.",
      },
      table: {
        headers: ["", "Nominativ", "Akkusativ"],
        rows: [
          ["maskulin", "der", "den"],
          ["feminin", "die", "die"],
          ["neutrum", "das", "das"],
          ["Plural", "die", "die"],
        ],
      },
      examples: [
        { de: "Der Mann, der dort steht, ist mein Vater. (Nom)", ar: "الرجل الواقف هناك هو أبي. (فاعل)", fr: "L'homme qui est là est mon père. (sujet)", en: "The man who stands there is my father. (subject)" },
        { de: "Der Mann, den du siehst, ist mein Vater. (Akk)", ar: "الرجل الذي تراه هو أبي. (مفعول)", fr: "L'homme que tu vois est mon père. (objet)", en: "The man whom you see is my father. (object)" },
      ],
    },
  ],
  redemittel: [
    { de: "Für mich ist ein gutes Leben ein Leben, das …", tr: { ar: "بالنسبة لي الحياة الجيّدة حياة …", fr: "Pour moi, une bonne vie est une vie qui…", en: "For me a good life is a life that …" } },
    { de: "Mein größter Wunsch / Traum ist …", tr: { ar: "أكبر أمنياتي / أحلامي هي …", fr: "Mon plus grand souhait / rêve est…", en: "My biggest wish / dream is …" } },
    { de: "Ich träume von … / Ich wünsche mir …", tr: { ar: "أحلم بـ … / أتمنّى …", fr: "Je rêve de… / Je me souhaite…", en: "I dream of … / I wish for …" } },
    { de: "Am wichtigsten sind mir Gesundheit und Familie.", tr: { ar: "الأهمّ بالنسبة لي الصحّة والعائلة.", fr: "Le plus important pour moi, c'est la santé et la famille.", en: "Most important to me are health and family." } },
    { de: "Ich bin dankbar für das, was ich habe.", tr: { ar: "أنا ممتنّ لما أملك.", fr: "Je suis reconnaissant pour ce que j'ai.", en: "I'm grateful for what I have." } },
    { de: "Ich hoffe, dass ich meine Ziele erreiche.", tr: { ar: "آمل أن أبلغ أهدافي.", fr: "J'espère atteindre mes objectifs.", en: "I hope I reach my goals." } },
  ],
  dialog: [
    { speaker: "Rana", de: "Sag mal, was ist für dich ein gutes Leben?", tr: { ar: "قل لي، ما هي الحياة الجيّدة بالنسبة لك؟", fr: "Dis-moi, qu'est-ce qu'une bonne vie pour toi ?", en: "Tell me, what's a good life for you?" } },
    { speaker: "Felix", de: "Ein Leben, das Sinn hat – mit Menschen, die ich liebe.", tr: { ar: "حياة لها معنى — مع أناس أحبّهم.", fr: "Une vie qui a du sens – avec des gens que j'aime.", en: "A life that has meaning – with people whom I love." } },
    { speaker: "Rana", de: "Und hast du einen Traum, den du dir unbedingt erfüllen willst?", tr: { ar: "وهل لديك حلم تريد تحقيقه بالتأكيد؟", fr: "Et as-tu un rêve que tu veux absolument réaliser ?", en: "And do you have a dream you definitely want to fulfil?" } },
    { speaker: "Felix", de: "Ja, ein Projekt, das anderen Menschen hilft. Das wäre mein größter Wunsch.", tr: { ar: "نعم، مشروع يساعد الآخرين. ستكون تلك أكبر أمنياتي.", fr: "Oui, un projet qui aide les autres. Ce serait mon plus grand souhait.", en: "Yes, a project that helps other people. That would be my biggest wish." } },
    { speaker: "Rana", de: "Schön. Ich wünsche mir vor allem Gesundheit und ein bisschen Freiheit.", tr: { ar: "جميل. أنا أتمنّى قبل كلّ شيء الصحّة وقليلاً من الحرّية.", fr: "C'est beau. Moi, je souhaite surtout la santé et un peu de liberté.", en: "Lovely. I mainly wish for health and a bit of freedom." } },
    { speaker: "Felix", de: "Dann sind wir beide Menschen, die wissen, was wirklich zählt.", tr: { ar: "إذن نحن الاثنان أناس يعرفون ما يهمّ فعلاً.", fr: "Alors nous sommes deux personnes qui savent ce qui compte vraiment.", en: "Then we're both people who know what really counts." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Umfrage", de: "Was ist der Wunsch, den Sie sich am meisten erfüllen möchten?", tr: { ar: "ما الأمنية التي تريد تحقيقها أكثر؟", fr: "Quel est le souhait que vous aimeriez le plus réaliser ?", en: "What is the wish you'd most like to fulfil?" } },
      { speaker: "Frau A", de: "Ein Haus, das genug Platz für die ganze Familie hat.", tr: { ar: "بيت فيه مساحة كافية للعائلة كلّها.", fr: "Une maison qui a assez de place pour toute la famille.", en: "A house that has enough room for the whole family." } },
      { speaker: "Umfrage", de: "Und gibt es ein Ziel, das Sie dieses Jahr erreichen wollen?", tr: { ar: "وهل هناك هدف تريد بلوغه هذا العام؟", fr: "Et y a-t-il un objectif que vous voulez atteindre cette année ?", en: "And is there a goal you want to reach this year?" } },
      { speaker: "Frau A", de: "Ja, eine Ausbildung, die mir eine gute Zukunft gibt.", tr: { ar: "نعم، تدريب مهني يمنحني مستقبلاً جيّداً.", fr: "Oui, une formation qui me donne un bon avenir.", en: "Yes, a training that gives me a good future." } },
    ],
    questions: [
      { q: { de: "Was für ein Haus wünscht sich Frau A?", ar: "أيّ بيت تتمنّى السيّدة أ؟", fr: "Quelle maison souhaite Mme A ?", en: "What kind of house does Ms A wish for?" }, a: { de: "Ein Haus, das genug Platz hat.", ar: "بيت فيه مساحة كافية.", fr: "Une maison qui a assez de place.", en: "A house that has enough room." } },
      { q: { de: "Welches Ziel hat sie?", ar: "ما هدفها؟", fr: "Quel est son objectif ?", en: "What goal does she have?" }, a: { de: "Eine Ausbildung, die ihr eine Zukunft gibt.", ar: "تدريب يمنحها مستقبلاً.", fr: "Une formation qui lui donne un avenir.", en: "A training that gives her a future." } },
    ],
    speaking: [
      { de: "Beschreiben Sie ein gutes Leben mit Relativsätzen (…, das …).", ar: "صِف الحياة الجيّدة بجمل وصفية (…, das …).", fr: "Décrivez une bonne vie avec des relatives (…, das …).", en: "Describe a good life using relative clauses (…, das …)." },
      { de: "Nennen Sie einen Traum, den Sie haben.", ar: "اذكر حلماً لديك.", fr: "Nommez un rêve que vous avez.", en: "Name a dream you have." },
    ],
  },
  lesenSchreiben: {
    text: "Was ist eigentlich ein gutes Leben? Diese Frage, die sich viele Menschen stellen, hat keine einfache Antwort. Für den einen ist es Geld, für den anderen die Freiheit, die er jeden Tag spürt. Für mich bedeutet ein gutes Leben vor allem, Menschen zu haben, die ich liebe und auf die ich mich verlassen kann. Natürlich habe ich auch Träume, die ich mir eines Tages erfüllen möchte: eine Reise, die mich um die ganze Welt führt, und ein Beruf, der mir Sinn gibt. Aber das Wichtigste ist die Gesundheit, die man leider oft erst dann schätzt, wenn sie fehlt. Am Ende bin ich dankbar für das, was ich schon habe.",
    textTr: {
      ar: "ما هي الحياة الجيّدة في الواقع؟ هذا السؤال الذي يطرحه كثيرون لا جواب بسيط له. بالنسبة لأحدهم هو المال، وللآخر الحرّية التي يشعر بها كلّ يوم. بالنسبة لي تعني الحياة الجيّدة قبل كلّ شيء أن يكون لديّ أناس أحبّهم وأستطيع الاعتماد عليهم. طبعاً لديّ أيضاً أحلام أريد تحقيقها يوماً ما: رحلة تأخذني حول العالم كلّه، ومهنة تمنحني معنى. لكن الأهمّ هو الصحّة التي للأسف كثيراً ما نقدّرها فقط حين تغيب. في النهاية أنا ممتنّ لما أملك بالفعل.",
      fr: "Qu'est-ce qu'une bonne vie, au fond ? Cette question, que beaucoup de gens se posent, n'a pas de réponse simple. Pour l'un, c'est l'argent, pour l'autre la liberté qu'il ressent chaque jour. Pour moi, une bonne vie signifie surtout avoir des gens que j'aime et sur qui je peux compter. Bien sûr, j'ai aussi des rêves que je voudrais réaliser un jour : un voyage qui me conduit autour du monde, et un métier qui me donne du sens. Mais le plus important, c'est la santé, que l'on n'apprécie malheureusement souvent que lorsqu'elle manque. Au final, je suis reconnaissant pour ce que j'ai déjà.",
      en: "What actually is a good life? This question, which many people ask themselves, has no simple answer. For one it's money, for another the freedom he feels every day. For me a good life mainly means having people whom I love and on whom I can rely. Of course I also have dreams that I'd like to fulfil one day: a trip that takes me around the whole world, and a job that gives me meaning. But the most important thing is health, which people unfortunately often only appreciate when it's missing. In the end I'm grateful for what I already have.",
    },
    questions: [
      { q: { de: "Was bedeutet für den Autor ein gutes Leben?", ar: "ماذا تعني الحياة الجيّدة للكاتب؟", fr: "Que signifie une bonne vie pour l'auteur ?", en: "What does a good life mean to the author?" }, a: { de: "Menschen, die er liebt, zu haben.", ar: "أن يكون لديه أناس يحبّهم.", fr: "Avoir des gens qu'il aime.", en: "Having people whom he loves." } },
      { q: { de: "Was ist laut Text das Wichtigste?", ar: "ما الأهمّ حسب النصّ؟", fr: "Qu'est-ce qui est le plus important selon le texte ?", en: "What is the most important thing according to the text?" }, a: { de: "Die Gesundheit.", ar: "الصحّة.", fr: "La santé.", en: "Health." } },
    ],
    writingPrompt: { ar: "اكتب عن حياتك الجيّدة وأحلامك مستعملاً جملاً وصفية (…, der/den/die/das …).", fr: "Écrivez sur votre bonne vie et vos rêves avec des relatives (…, der/den/die/das …).", en: "Write about your good life and dreams using relative clauses (…, der/den/die/das …)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت التحدّث عن الأمنيات والأحلام والحياة الجيّدة، والجمل الوصفية في Nominativ وAkkusativ.",
      fr: "Vous avez appris à parler de souhaits, de rêves et de la bonne vie, et les relatives au nominatif et à l'accusatif.",
      en: "You learned to talk about wishes, dreams and the good life, and relative clauses in the nominative and accusative.",
    },
    vocab: ["der Wunsch / der Traum / das Ziel / die Hoffnung", "sich wünschen / träumen von / erfüllen / erreichen", "glücklich / zufrieden / dankbar / enttäuscht / hoffnungsvoll", "die Zukunft / die Freiheit / die Liebe / der Sinn", "die Gesundheit"],
    grammar: [
      { ar: "Nominativ: der/die/das/die (فاعل الجملة الوصفية)", fr: "nominatif : der/die/das/die (sujet de la relative)", en: "nominative: der/die/das/die (subject of the relative clause)" },
      { ar: "Akkusativ: den/die/das/die (مفعول الجملة الوصفية)", fr: "accusatif : den/die/das/die (objet de la relative)", en: "accusative: den/die/das/die (object of the relative clause)" },
      { ar: "الجنس/العدد من الاسم، الحالة من الدور، الفعل في النهاية", fr: "genre/nombre du nom, cas du rôle, verbe à la fin", en: "gender/number from the noun, case from the role, verb at the end" },
    ],
    expressions: ["ein Leben, das …", "ein Traum, den ich habe", "Ich wünsche mir …"],
  },
  wiederholung: {
    overview: {
      ar: "راجع ضمائر الوصل (Nom/Akk) وموضع الفعل في الجملة الوصفية، وتدرّب على وصف أحلامك.",
      fr: "Révisez les pronoms relatifs (nom./acc.) et la place du verbe dans la relative ; décrivez vos rêves.",
      en: "Review relative pronouns (nom./acc.) and the verb position in the relative clause; describe your dreams.",
    },
    points: [
      { de: "ein Freund, der hilft (Nom)", ar: "فاعل: der/die/das/die.", fr: "sujet : der/die/das/die.", en: "subject: der/die/das/die." },
      { de: "ein Traum, den ich habe (Akk)", ar: "مفعول: المذكّر den.", fr: "objet : masculin den.", en: "object: masculine den." },
      { de: "…, das Sinn hat.", ar: "الفعل في نهاية الجملة الوصفية.", fr: "verbe à la fin de la relative.", en: "verb at the end of the relative clause." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر ضمير الوصل (maskulin, Nom).", fr: "Choisissez le relatif (masc., nom.).", en: "Choose the relative pronoun (masc., nom.)." }, question: "Ein Freund, ___ mir hilft.", options: ["der", "den", "das"], correct: 0 },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر ضمير الوصل (maskulin, Akk).", fr: "Choisissez le relatif (masc., acc.).", en: "Choose the relative pronoun (masc., acc.)." }, question: "Der Traum, ___ ich habe, …", options: ["den", "der", "dem"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الصفة (الشعور) مع ترجمتها.", fr: "Associez l'adjectif (émotion) à sa traduction.", en: "Match the feeling adjective to its translation." },
      pairs: [
        { de: "dankbar", tr: { ar: "ممتنّ", fr: "reconnaissant", en: "grateful" } },
        { de: "enttäuscht", tr: { ar: "خائب الأمل", fr: "déçu", en: "disappointed" } },
        { de: "zufrieden", tr: { ar: "راضٍ", fr: "satisfait", en: "content" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل ضمير الوصل (neutrum, Akk).", fr: "Complétez le relatif (neutre, acc.).", en: "Fill in the relative pronoun (neuter, acc.)." }, question: "Das Ziel, ___ ich erreichen will, ist klar.", answer: "das" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر ضمير الوصل (feminin, Nom).", fr: "Choisissez le relatif (fém., nom.).", en: "Choose the relative pronoun (fem., nom.)." }, question: "Die Freundin, ___ immer lacht, …", options: ["die", "der", "das"], correct: 0 },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الجملة الصحيحة (الفعل في النهاية).", fr: "Choisissez la phrase correcte (verbe à la fin).", en: "Choose the correct sentence (verb final)." }, question: "richtig:", options: ["Ein Leben, das Sinn hat.", "Ein Leben, das hat Sinn.", "Ein Leben, hat das Sinn."], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "أكمل ضمير الوصل (maskulin, Akk).", fr: "Complétez le relatif (masc., acc.).", en: "Fill in the relative pronoun (masc., acc.)." }, question: "Der Wunsch, ___ ich mir erfülle, …", answer: "den" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «dankbar»؟", fr: "Que signifie « dankbar » ?", en: "What does “dankbar” mean?" }, question: "dankbar", options: ["ممتنّ / reconnaissant / grateful", "خائب / déçu / disappointed", "سعيد / heureux / happy"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «der Traum»؟", fr: "Que signifie « der Traum » ?", en: "What does “der Traum” mean?" }, question: "der Traum", options: ["الحلم / le rêve / the dream", "الهدف / l'objectif / the goal", "الأمل / l'espoir / the hope"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.2 · Lektion 23 — „Am Anfang war der kleine Elefant.“ (Familienunternehmen)*/
/* Grammatik: n-Deklination · Präteritum regelm. + unregelm. Verben        */
/* ===================================================================== */

const L23: LessonContent = {
  lernziele: [
    { ar: "سرد قصّة شركة عائلية وتاريخ مهني.", fr: "Raconter l'histoire d'une entreprise familiale et un parcours professionnel.", en: "Tell the story of a family business and a career path." },
    { ar: "استعمال n-Deklination للأسماء المذكّرة الضعيفة.", fr: "Utiliser la déclinaison en -n des masculins faibles.", en: "Use the n-declension of weak masculine nouns." },
    { ar: "تكوين الماضي البسيط للأفعال المنتظمة.", fr: "Former le prétérit des verbes réguliers.", en: "Form the simple past of regular verbs." },
    { ar: "تكوين الماضي البسيط للأفعال غير المنتظمة.", fr: "Former le prétérit des verbes irréguliers.", en: "Form the simple past of irregular verbs." },
  ],
  wortschatz: [
    { de: "Familienunternehmen", article: "das", plural: "Familienunternehmen", tr: { ar: "الشركة العائلية", fr: "l'entreprise familiale", en: "the family business" }, example: { de: "Das Familienunternehmen ist 50 Jahre alt.", ar: "عمر الشركة العائلية 50 سنة.", fr: "L'entreprise familiale a 50 ans.", en: "The family business is 50 years old." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Gründer", article: "der", plural: "Gründer", tr: { ar: "المؤسّس", fr: "le fondateur", en: "the founder" }, example: { de: "Der Gründer war mein Großvater.", ar: "كان المؤسّس جدّي.", fr: "Le fondateur était mon grand-père.", en: "The founder was my grandfather." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Ausbildung", article: "die", plural: "Ausbildungen", tr: { ar: "التدريب المهني", fr: "la formation", en: "the apprenticeship / training" }, example: { de: "Ich mache eine Ausbildung zum Bäcker.", ar: "أتدرّب لأصبح خبّازاً.", fr: "Je fais une formation de boulanger.", en: "I'm training to be a baker." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Lehre", article: "die", plural: "Lehren", tr: { ar: "التلمذة المهنية", fr: "l'apprentissage", en: "the apprenticeship" }, example: { de: "Er begann eine Lehre im Betrieb.", ar: "بدأ تلمذة مهنية في المنشأة.", fr: "Il a commencé un apprentissage dans l'entreprise.", en: "He began an apprenticeship in the firm." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Betrieb", article: "der", plural: "Betriebe", tr: { ar: "المنشأة / المعمل", fr: "l'entreprise / l'exploitation", en: "the business / firm" }, example: { de: "Der Betrieb wuchs schnell.", ar: "نمت المنشأة بسرعة.", fr: "L'entreprise a grandi vite.", en: "The firm grew quickly." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kunde", article: "der", plural: "Kunden", tr: { ar: "الزبون", fr: "le client", en: "the customer" }, example: { de: "Wir kennen jeden Kunden persönlich.", ar: "نعرف كلّ زبون شخصياً.", fr: "Nous connaissons chaque client personnellement.", en: "We know every customer personally." }, category: { ar: "اسم (n-Deklination)", fr: "nom (déclinaison -n)", en: "noun (n-declension)" } },
    { de: "Kollege", article: "der", plural: "Kollegen", tr: { ar: "الزميل", fr: "le collègue", en: "the colleague" }, example: { de: "Ich half meinem Kollegen oft.", ar: "ساعدت زميلي كثيراً.", fr: "J'aidais souvent mon collègue.", en: "I often helped my colleague." }, category: { ar: "اسم (n-Deklination)", fr: "nom (déclinaison -n)", en: "noun (n-declension)" } },
    { de: "Mensch", article: "der", plural: "Menschen", tr: { ar: "الإنسان", fr: "l'être humain", en: "the person / human" }, example: { de: "Der Chef war ein guter Mensch.", ar: "كان المدير إنساناً طيّباً.", fr: "Le patron était un homme bon.", en: "The boss was a good person." }, category: { ar: "اسم (n-Deklination)", fr: "nom (déclinaison -n)", en: "noun (n-declension)" } },
    { de: "Lehrling", article: "der", plural: "Lehrlinge", tr: { ar: "المتدرّب", fr: "l'apprenti", en: "the apprentice" }, example: { de: "Als Lehrling lernte ich viel.", ar: "كمتدرّب تعلّمت الكثير.", fr: "Comme apprenti, j'ai beaucoup appris.", en: "As an apprentice I learned a lot." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "gründen", tr: { ar: "يؤسّس", fr: "fonder", en: "to found" }, example: { de: "Mein Opa gründete die Firma 1970.", ar: "أسّس جدّي الشركة عام 1970.", fr: "Mon grand-père a fondé l'entreprise en 1970.", en: "My grandpa founded the company in 1970." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "übernehmen", tr: { ar: "يتولّى / يستلم", fr: "reprendre", en: "to take over" }, example: { de: "Später übernahm mein Vater den Betrieb.", ar: "لاحقاً تولّى أبي المنشأة.", fr: "Plus tard, mon père a repris l'entreprise.", en: "Later my father took over the firm." }, category: { ar: "فعل غير منتظم", fr: "verbe irrégulier", en: "irregular verb" } },
    { de: "wachsen", tr: { ar: "ينمو / يكبر", fr: "grandir / croître", en: "to grow" }, example: { de: "Die Firma wuchs jedes Jahr.", ar: "نمت الشركة كلّ عام.", fr: "L'entreprise grandissait chaque année.", en: "The company grew every year." }, category: { ar: "فعل غير منتظم", fr: "verbe irrégulier", en: "irregular verb" } },
    { de: "verkaufen", tr: { ar: "يبيع", fr: "vendre", en: "to sell" }, example: { de: "Wir verkauften zuerst nur Spielzeug.", ar: "في البداية بعنا ألعاباً فقط.", fr: "Au début, nous ne vendions que des jouets.", en: "At first we only sold toys." }, category: { ar: "فعل منتظم", fr: "verbe régulier", en: "regular verb" } },
    { de: "der Erfolg", tr: { ar: "النجاح", fr: "le succès", en: "the success" }, example: { de: "Der Erfolg kam langsam.", ar: "جاء النجاح ببطء.", fr: "Le succès est venu lentement.", en: "The success came slowly." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "die Tradition", tr: { ar: "التقليد / العُرف", fr: "la tradition", en: "the tradition" }, example: { de: "Qualität ist bei uns Tradition.", ar: "الجودة عندنا تقليد.", fr: "La qualité est une tradition chez nous.", en: "Quality is a tradition with us." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "die Generation", tr: { ar: "الجيل", fr: "la génération", en: "the generation" }, example: { de: "Jetzt führt die dritte Generation die Firma.", ar: "الآن يدير الجيل الثالث الشركة.", fr: "Maintenant, la troisième génération dirige l'entreprise.", en: "Now the third generation runs the company." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "führen", tr: { ar: "يقود / يدير", fr: "diriger", en: "to run / lead" }, example: { de: "Heute führe ich den Betrieb.", ar: "اليوم أدير المنشأة.", fr: "Aujourd'hui, je dirige l'entreprise.", en: "Today I run the firm." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "die Prüfung", tr: { ar: "الامتحان", fr: "l'examen", en: "the exam" }, example: { de: "Nach der Ausbildung kam die Prüfung.", ar: "بعد التدريب جاء الامتحان.", fr: "Après la formation est venu l'examen.", en: "After the training came the exam." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "stolz", tr: { ar: "فخور", fr: "fier", en: "proud" }, example: { de: "Wir sind stolz auf unsere Geschichte.", ar: "نحن فخورون بتاريخنا.", fr: "Nous sommes fiers de notre histoire.", en: "We're proud of our history." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "damals", tr: { ar: "آنذاك", fr: "à l'époque", en: "back then" }, example: { de: "Damals gab es nur drei Mitarbeiter.", ar: "آنذاك كان هناك ثلاثة موظّفين فقط.", fr: "À l'époque, il n'y avait que trois employés.", en: "Back then there were only three employees." }, category: { ar: "ظرف زمان", fr: "adverbe de temps", en: "time adverb" } },
  ],
  grammatik: [
    {
      title: { ar: "n-Deklination (الأسماء المذكّرة الضعيفة)", fr: "La déclinaison en -n (masculins faibles)", en: "The n-declension (weak masculine nouns)" },
      explanation: {
        ar: "بعض الأسماء المذكّرة تأخذ -(e)n في كلّ الحالات ما عدا الـ Nominativ المفرد: der Kunde → den/dem/des Kunden، der Junge, der Mensch, der Kollege, der Student, der Nachbar. غالباً أسماء أشخاص/كائنات تنتهي بـ -e أو كلمات أجنبية (Student).",
        fr: "Certains masculins prennent -(e)n à tous les cas sauf le nominatif singulier : der Kunde → den/dem/des Kunden, der Junge, der Mensch, der Kollege, der Student, der Nachbar. Souvent des noms de personnes en -e ou des mots étrangers (Student).",
        en: "Some masculine nouns take -(e)n in all cases except the nominative singular: der Kunde → den/dem/des Kunden, der Junge, der Mensch, der Kollege, der Student, der Nachbar. Often nouns for people ending in -e or foreign words (Student).",
      },
      table: {
        headers: ["Kasus", "der Kunde", "der Mensch"],
        rows: [
          ["Nominativ", "der Kunde", "der Mensch"],
          ["Akkusativ", "den Kunden", "den Menschen"],
          ["Dativ", "dem Kunden", "dem Menschen"],
        ],
      },
      examples: [
        { de: "Ich half dem Kunden bei der Auswahl.", ar: "ساعدت الزبون في الاختيار.", fr: "J'ai aidé le client à choisir.", en: "I helped the customer choose." },
        { de: "Wir behandeln jeden Menschen mit Respekt.", ar: "نعامل كلّ إنسان باحترام.", fr: "Nous traitons chaque personne avec respect.", en: "We treat every person with respect." },
      ],
      mistakes: [
        { wrong: "Ich sehe den Kunde.", right: "Ich sehe den Kunden.", note: { ar: "في الـ Akkusativ: den Kunden (+n).", fr: "À l'accusatif : den Kunden (+n).", en: "In the accusative: den Kunden (+n)." } },
      ],
    },
    {
      title: { ar: "الماضي البسيط للأفعال المنتظمة", fr: "Le prétérit des verbes réguliers", en: "Simple past of regular verbs" },
      explanation: {
        ar: "الأفعال المنتظمة تُكوّن الماضي البسيط بإضافة -te إلى الجذر: machen→machte، kaufen→kaufte، führen→führte. بعد d/t نُدخل -ete: arbeiten→arbeitete. النهايات: ich/er -te، du -test، wir/sie -ten، ihr -tet.",
        fr: "Les verbes réguliers forment le prétérit avec -te sur le radical : machen→machte, kaufen→kaufte, führen→führte. Après d/t, on insère -ete : arbeiten→arbeitete. Terminaisons : ich/er -te, du -test, wir/sie -ten, ihr -tet.",
        en: "Regular verbs form the past with -te on the stem: machen→machte, kaufen→kaufte, führen→führte. After d/t insert -ete: arbeiten→arbeitete. Endings: ich/er -te, du -test, wir/sie -ten, ihr -tet.",
      },
      table: {
        headers: ["Infinitiv", "Präteritum (ich/er)", "Beispiel"],
        rows: [
          ["machen", "machte", "Er machte eine Lehre."],
          ["kaufen", "kaufte", "Sie kaufte den Betrieb."],
          ["arbeiten", "arbeitete", "Ich arbeitete dort."],
        ],
      },
      examples: [
        { de: "Mein Großvater kaufte 1970 ein kleines Geschäft.", ar: "اشترى جدّي عام 1970 متجراً صغيراً.", fr: "Mon grand-père a acheté un petit magasin en 1970.", en: "My grandfather bought a small shop in 1970." },
        { de: "Wir arbeiteten damals Tag und Nacht.", ar: "كنّا نعمل آنذاك ليل نهار.", fr: "Nous travaillions alors jour et nuit.", en: "Back then we worked day and night." },
      ],
      mistakes: [
        { wrong: "er arbeitte", right: "er arbeitete", note: { ar: "بعد t نُدخل -ete: arbeitete.", fr: "Après t, on insère -ete : arbeitete.", en: "After t insert -ete: arbeitete." } },
      ],
    },
    {
      title: { ar: "الماضي البسيط للأفعال غير المنتظمة", fr: "Le prétérit des verbes irréguliers", en: "Simple past of irregular verbs" },
      explanation: {
        ar: "الأفعال غير المنتظمة تغيّر حرف العلّة في الجذر (Ablaut) ولا تأخذ -te: gehen→ging، kommen→kam، nehmen→nahm، fahren→fuhr، geben→gab، wachsen→wuchs، übernehmen→übernahm. ich/er بلا نهاية، du -st، wir/sie -en.",
        fr: "Les verbes irréguliers changent la voyelle du radical (ablaut) et ne prennent pas -te : gehen→ging, kommen→kam, nehmen→nahm, fahren→fuhr, geben→gab, wachsen→wuchs, übernehmen→übernahm. ich/er sans terminaison, du -st, wir/sie -en.",
        en: "Irregular verbs change the stem vowel (ablaut) and take no -te: gehen→ging, kommen→kam, nehmen→nahm, fahren→fuhr, geben→gab, wachsen→wuchs, übernehmen→übernahm. ich/er no ending, du -st, wir/sie -en.",
      },
      table: {
        headers: ["Infinitiv", "Präteritum (ich/er)", "Beispiel"],
        rows: [
          ["gehen", "ging", "Er ging zur Schule."],
          ["kommen", "kam", "Der Erfolg kam langsam."],
          ["übernehmen", "übernahm", "Mein Vater übernahm die Firma."],
          ["wachsen", "wuchs", "Der Betrieb wuchs schnell."],
        ],
      },
      examples: [
        { de: "Am Anfang gab es nur ein kleines Geschäft.", ar: "في البداية كان هناك متجر صغير فقط.", fr: "Au début, il n'y avait qu'un petit magasin.", en: "At the beginning there was only a small shop." },
        { de: "1995 übernahm meine Mutter das Familienunternehmen.", ar: "عام 1995 تولّت أمّي الشركة العائلية.", fr: "En 1995, ma mère a repris l'entreprise familiale.", en: "In 1995 my mother took over the family business." },
      ],
      mistakes: [
        { wrong: "er gingte", right: "er ging", note: { ar: "الفعل غير المنتظم بلا -te: ging.", fr: "Verbe irrégulier sans -te : ging.", en: "Irregular verb without -te: ging." } },
      ],
    },
  ],
  redemittel: [
    { de: "Am Anfang war …", tr: { ar: "في البداية كان …", fr: "Au début, il y avait…", en: "In the beginning there was …" } },
    { de: "Mein Großvater / Vater gründete die Firma …", tr: { ar: "أسّس جدّي / أبي الشركة …", fr: "Mon grand-père / père a fondé l'entreprise…", en: "My grandfather / father founded the company …" } },
    { de: "Später übernahm … den Betrieb.", tr: { ar: "لاحقاً تولّى … المنشأة.", fr: "Plus tard, … a repris l'entreprise.", en: "Later … took over the firm." } },
    { de: "Ich machte eine Ausbildung / Lehre als …", tr: { ar: "تدرّبت كـ …", fr: "J'ai fait une formation / un apprentissage de…", en: "I did training / an apprenticeship as …" } },
    { de: "Heute führt die … Generation das Unternehmen.", tr: { ar: "اليوم يدير الجيل الـ … الشركة.", fr: "Aujourd'hui, la … génération dirige l'entreprise.", en: "Today the … generation runs the company." } },
    { de: "Wir sind stolz auf unsere Tradition.", tr: { ar: "نحن فخورون بتقاليدنا.", fr: "Nous sommes fiers de notre tradition.", en: "We're proud of our tradition." } },
  ],
  dialog: [
    { speaker: "Journalistin", de: "Wie fing die Geschichte Ihres Unternehmens an?", tr: { ar: "كيف بدأت قصّة شركتكم؟", fr: "Comment a commencé l'histoire de votre entreprise ?", en: "How did your company's story begin?" } },
    { speaker: "Frau Klein", de: "Am Anfang war ein kleiner Laden. Mein Großvater gründete ihn 1962.", tr: { ar: "في البداية كان متجر صغير. أسّسه جدّي عام 1962.", fr: "Au début, il y avait un petit magasin. Mon grand-père l'a fondé en 1962.", en: "In the beginning there was a small shop. My grandfather founded it in 1962." } },
    { speaker: "Journalistin", de: "Und wie ging es weiter?", tr: { ar: "وكيف استمرّ الأمر؟", fr: "Et comment ça a continué ?", en: "And how did it continue?" } },
    { speaker: "Frau Klein", de: "Der Betrieb wuchs, und mein Vater übernahm ihn später. Ich half schon als Kind mit.", tr: { ar: "نمت المنشأة، وتولّاها أبي لاحقاً. ساعدت منذ طفولتي.", fr: "L'entreprise a grandi, et mon père l'a repris plus tard. J'aidais déjà enfant.", en: "The firm grew, and my father took it over later. I helped out even as a child." } },
    { speaker: "Journalistin", de: "Kannten Sie damals schon jeden Kunden?", tr: { ar: "هل كنتم تعرفون آنذاك كلّ زبون؟", fr: "Connaissiez-vous déjà chaque client à l'époque ?", en: "Did you already know every customer back then?" } },
    { speaker: "Frau Klein", de: "Ja, fast. Für uns war und ist jeder Kunde ein wichtiger Mensch.", tr: { ar: "نعم، تقريباً. بالنسبة لنا كان ولا يزال كلّ زبون إنساناً مهمّاً.", fr: "Oui, presque. Pour nous, chaque client était et reste une personne importante.", en: "Yes, almost. For us every customer was and is an important person." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Moderator", de: "Ihr Unternehmen ist über 60 Jahre alt. Was war der Anfang?", tr: { ar: "شركتكم عمرها أكثر من 60 سنة. ما كانت البداية؟", fr: "Votre entreprise a plus de 60 ans. Quel était le début ?", en: "Your company is over 60 years old. What was the beginning?" } },
      { speaker: "Herr Adam", de: "Mein Vater kaufte einen kleinen Laden und verkaufte dort Spielzeug.", tr: { ar: "اشترى أبي متجراً صغيراً وباع فيه ألعاباً.", fr: "Mon père a acheté un petit magasin et y vendait des jouets.", en: "My father bought a small shop and sold toys there." } },
      { speaker: "Moderator", de: "Und wann kam der große Erfolg?", tr: { ar: "ومتى جاء النجاح الكبير؟", fr: "Et quand est venu le grand succès ?", en: "And when did the big success come?" } },
      { speaker: "Herr Adam", de: "Langsam. Wir arbeiteten hart, und der Betrieb wuchs Jahr für Jahr.", tr: { ar: "ببطء. عملنا بجدّ، ونمت المنشأة عاماً بعد عام.", fr: "Lentement. Nous travaillions dur, et l'entreprise grandissait année après année.", en: "Slowly. We worked hard, and the firm grew year after year." } },
    ],
    questions: [
      { q: { de: "Was verkaufte der Vater zuerst?", ar: "ماذا باع الأب أوّلاً؟", fr: "Que vendait le père au début ?", en: "What did the father sell at first?" }, a: { de: "Spielzeug.", ar: "ألعاباً.", fr: "Des jouets.", en: "Toys." } },
      { q: { de: "Wie kam der Erfolg?", ar: "كيف جاء النجاح؟", fr: "Comment est venu le succès ?", en: "How did the success come?" }, a: { de: "Langsam, durch harte Arbeit.", ar: "ببطء، بالعمل الجادّ.", fr: "Lentement, par un travail acharné.", en: "Slowly, through hard work." } },
    ],
    speaking: [
      { de: "Erzählen Sie die Geschichte eines Betriebs im Präteritum.", ar: "احكِ قصّة منشأة بالماضي البسيط.", fr: "Racontez l'histoire d'une entreprise au prétérit.", en: "Tell the story of a business in the Präteritum." },
      { de: "Verwenden Sie n-Deklination (den Kunden, dem Menschen).", ar: "استعمل n-Deklination (den Kunden, dem Menschen).", fr: "Utilisez la déclinaison en -n (den Kunden, dem Menschen).", en: "Use the n-declension (den Kunden, dem Menschen)." },
    ],
  },
  lesenSchreiben: {
    text: "Am Anfang war der kleine Elefant – ein Plüschtier, das mein Großvater 1962 in seinem winzigen Laden verkaufte. Damals arbeitete er allein und kannte jeden Kunden mit Namen. Der Laden wuchs langsam, und in den achtziger Jahren übernahm mein Vater den Betrieb. Ich selbst machte nach der Schule eine Ausbildung im eigenen Unternehmen und half schon früh meinen Kollegen. Natürlich gab es auch schwere Zeiten, aber wir hielten als Familie zusammen. Heute führe ich das Familienunternehmen in dritter Generation. Wir verkaufen immer noch Spielzeug, und für jeden Menschen, der zu uns kommt, nehmen wir uns Zeit. Darauf bin ich wirklich stolz.",
    textTr: {
      ar: "في البداية كان الفيل الصغير — دمية قطيفة باعها جدّي عام 1962 في متجره الصغير جدّاً. آنذاك عمل وحده وعرف كلّ زبون بالاسم. نما المتجر ببطء، وفي الثمانينيات تولّى أبي المنشأة. أنا نفسي تدرّبت بعد المدرسة في الشركة الخاصّة وساعدت زملائي مبكّراً. طبعاً كانت هناك أوقات صعبة أيضاً، لكننا تماسكنا كعائلة. اليوم أدير الشركة العائلية في الجيل الثالث. لا نزال نبيع الألعاب، ولكلّ إنسان يأتي إلينا نخصّص وقتاً. أنا فخور بذلك حقّاً.",
      fr: "Au début, il y avait le petit éléphant – une peluche que mon grand-père vendait en 1962 dans son minuscule magasin. À l'époque, il travaillait seul et connaissait chaque client par son nom. Le magasin a grandi lentement, et dans les années quatre-vingt, mon père a repris l'entreprise. Moi-même, après l'école, j'ai fait une formation dans notre propre entreprise et j'aidais tôt mes collègues. Bien sûr, il y a eu aussi des moments difficiles, mais nous avons tenu bon en famille. Aujourd'hui, je dirige l'entreprise familiale à la troisième génération. Nous vendons toujours des jouets, et pour chaque personne qui vient chez nous, nous prenons le temps. J'en suis vraiment fier.",
      en: "In the beginning there was the little elephant – a soft toy that my grandfather sold in 1962 in his tiny shop. Back then he worked alone and knew every customer by name. The shop grew slowly, and in the eighties my father took over the business. I myself did training in our own company after school and helped my colleagues early on. Of course there were hard times too, but we stuck together as a family. Today I run the family business in the third generation. We still sell toys, and for every person who comes to us we take time. I'm really proud of that.",
    },
    questions: [
      { q: { de: "Was verkaufte der Großvater 1962?", ar: "ماذا باع الجدّ عام 1962؟", fr: "Que vendait le grand-père en 1962 ?", en: "What did the grandfather sell in 1962?" }, a: { de: "Einen kleinen Plüsch-Elefanten.", ar: "فيلاً صغيراً من القطيفة.", fr: "Un petit éléphant en peluche.", en: "A little plush elephant." } },
      { q: { de: "In welcher Generation führt der Autor die Firma?", ar: "في أيّ جيل يدير الكاتب الشركة؟", fr: "À quelle génération l'auteur dirige-t-il l'entreprise ?", en: "In which generation does the author run the company?" }, a: { de: "In der dritten.", ar: "في الثالث.", fr: "À la troisième.", en: "In the third." } },
    ],
    writingPrompt: { ar: "اكتب قصّة شركة/عائلة بالماضي البسيط (منتظم + غير منتظم) مع n-Deklination.", fr: "Écrivez l'histoire d'une entreprise/famille au prétérit (réguliers + irréguliers) avec déclinaison en -n.", en: "Write the story of a business/family in the Präteritum (regular + irregular) with the n-declension." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت سرد قصّة شركة عائلية، وn-Deklination، والماضي البسيط للأفعال المنتظمة وغير المنتظمة.",
      fr: "Vous avez appris à raconter l'histoire d'une entreprise familiale, la déclinaison en -n et le prétérit régulier/irrégulier.",
      en: "You learned to tell a family business story, the n-declension, and the regular/irregular Präteritum.",
    },
    vocab: ["das Familienunternehmen / der Betrieb / der Gründer", "die Ausbildung / die Lehre / der Lehrling / die Prüfung", "der Kunde / der Kollege / der Mensch (n-Deklination)", "gründen / übernehmen / wachsen / verkaufen / führen", "die Tradition / die Generation / der Erfolg"],
    grammar: [
      { ar: "n-Deklination: den/dem Kunden, den/dem Menschen", fr: "déclinaison -n : den/dem Kunden, den/dem Menschen", en: "n-declension: den/dem Kunden, den/dem Menschen" },
      { ar: "regelmäßig: machte, kaufte, arbeitete (+te / +ete)", fr: "réguliers : machte, kaufte, arbeitete (+te / +ete)", en: "regular: machte, kaufte, arbeitete (+te / +ete)" },
      { ar: "unregelmäßig: ging, kam, nahm, übernahm, wuchs", fr: "irréguliers : ging, kam, nahm, übernahm, wuchs", en: "irregular: ging, kam, nahm, übernahm, wuchs" },
    ],
    expressions: ["Am Anfang war …", "Später übernahm … den Betrieb.", "Wir sind stolz auf unsere Tradition."],
  },
  wiederholung: {
    overview: {
      ar: "راجع n-Deklination وتكوين الماضي البسيط (منتظم/غير منتظم)، وتدرّب على سرد قصّة شركة.",
      fr: "Révisez la déclinaison en -n et le prétérit (régulier/irrégulier) ; racontez l'histoire d'une entreprise.",
      en: "Review the n-declension and the Präteritum (regular/irregular); narrate a company's story.",
    },
    points: [
      { de: "den Kunden / dem Menschen", ar: "n-Deklination: +n خارج Nom.", fr: "déclinaison -n : +n hors nom.", en: "n-declension: +n outside nom." },
      { de: "machte / arbeitete", ar: "منتظم: +te / +ete.", fr: "régulier : +te / +ete.", en: "regular: +te / +ete." },
      { de: "ging / kam / übernahm", ar: "غير منتظم: Ablaut بلا -te.", fr: "irrégulier : ablaut sans -te.", en: "irregular: ablaut, no -te." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "fill", prompt: { ar: "أكمل n-Deklination (Akkusativ).", fr: "Complétez la déclinaison en -n (accusatif).", en: "Fill in the n-declension (accusative)." }, question: "Ich kenne den Kund___ gut. (der Kunde)", answer: "en" },
    { id: "ue2", type: "fill", prompt: { ar: "اكتب الماضي المنتظم (machen, er).", fr: "Écrivez le prétérit régulier (machen, er).", en: "Write the regular past (machen, er)." }, question: "Er ___ eine Lehre. (machen)", answer: "machte" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الفعل غير المنتظم مع ماضيه.", fr: "Associez le verbe irrégulier à son prétérit.", en: "Match the irregular verb to its past." },
      pairs: [
        { de: "gehen", tr: { ar: "ging", fr: "ging", en: "ging" } },
        { de: "kommen", tr: { ar: "kam", fr: "kam", en: "kam" } },
        { de: "wachsen", tr: { ar: "wuchs", fr: "wuchs", en: "wuchs" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "اكتب الماضي المنتظم بعد t (arbeiten, wir).", fr: "Écrivez le prétérit après t (arbeiten, wir).", en: "Write the regular past after t (arbeiten, wir)." }, question: "Wir ___ Tag und Nacht. (arbeiten)", answer: "arbeiteten" },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "أكمل n-Deklination (Dativ).", fr: "Complétez la déclinaison en -n (datif).", en: "Fill in the n-declension (dative)." }, question: "Ich half dem Mensch___. (der Mensch)", answer: "en" },
    { id: "t2", type: "fill", prompt: { ar: "اكتب الماضي غير المنتظم (übernehmen, er).", fr: "Écrivez le prétérit irrégulier (übernehmen, er).", en: "Write the irregular past (übernehmen, er)." }, question: "Mein Vater ___ den Betrieb. (übernehmen)", answer: "übernahm" },
    { id: "t3", type: "mcq", prompt: { ar: "اختر الماضي الصحيح (kaufen, sie).", fr: "Choisissez le prétérit (kaufen, sie).", en: "Choose the past (kaufen, she)." }, question: "Sie ___ den Laden 1970.", options: ["kaufte", "kaufe", "kaufete"], correct: 0 },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «der Gründer»؟", fr: "Que signifie « der Gründer » ?", en: "What does “der Gründer” mean?" }, question: "der Gründer", options: ["المؤسّس / le fondateur / the founder", "الزبون / le client / the customer", "المتدرّب / l'apprenti / the apprentice"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «die Ausbildung»؟", fr: "Que signifie « die Ausbildung » ?", en: "What does “die Ausbildung” mean?" }, question: "die Ausbildung", options: ["التدريب المهني / la formation / the training", "التقليد / la tradition / the tradition", "الامتحان / l'examen / the exam"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.2 · Lektion 24 — „Die Lichter werden ausgemacht ...“ (Neuanfänge)   */
/* Grammatik: Passiv Präsens                                               */
/* ===================================================================== */

const L24: LessonContent = {
  lernziele: [
    { ar: "التحدّث عن النهايات والبدايات الجديدة (إغلاق/افتتاح المحلّات).", fr: "Parler de fins et de nouveaux départs (fermeture/ouverture de commerces).", en: "Talk about endings and new beginnings (closing/opening shops)." },
    { ar: "تكوين المبني للمجهول في المضارع (Passiv Präsens).", fr: "Former le passif présent.", en: "Form the present passive." },
    { ar: "استعمال المبني للمجهول عندما يكون الفعل هو المهمّ.", fr: "Utiliser le passif quand l'action compte plus que l'auteur.", en: "Use the passive when the action matters more than the agent." },
    { ar: "استعمال المبني للمجهول مع الأفعال الناقصة.", fr: "Utiliser le passif avec un verbe de modalité.", en: "Use the passive with a modal verb." },
  ],
  wortschatz: [
    { de: "Geschäft", article: "das", plural: "Geschäfte", tr: { ar: "المتجر / المحلّ", fr: "le magasin / le commerce", en: "the shop / business" }, example: { de: "Das Geschäft wird morgen eröffnet.", ar: "يُفتتح المتجر غداً.", fr: "Le magasin sera ouvert demain.", en: "The shop is opened tomorrow." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Laden", article: "der", plural: "Läden", tr: { ar: "الدكّان / المحلّ", fr: "la boutique", en: "the store" }, example: { de: "Der Laden wird leider geschlossen.", ar: "للأسف يُغلَق المحلّ.", fr: "La boutique est malheureusement fermée.", en: "The store is unfortunately closed." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Eröffnung", article: "die", plural: "Eröffnungen", tr: { ar: "الافتتاح", fr: "l'ouverture", en: "the opening" }, example: { de: "Die Eröffnung ist am Samstag.", ar: "الافتتاح يوم السبت.", fr: "L'ouverture est samedi.", en: "The opening is on Saturday." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kasse", article: "die", plural: "Kassen", tr: { ar: "الصندوق / الكاشير", fr: "la caisse", en: "the till / checkout" }, example: { de: "An der Kasse wird bezahlt.", ar: "يُدفَع عند الصندوق.", fr: "On paie à la caisse.", en: "You pay at the till." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Angebot", article: "das", plural: "Angebote", tr: { ar: "العرض", fr: "l'offre / la promotion", en: "the offer" }, example: { de: "Heute gibt es viele Angebote.", ar: "اليوم هناك عروض كثيرة.", fr: "Aujourd'hui, il y a beaucoup d'offres.", en: "Today there are many offers." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Ware", article: "die", plural: "Waren", tr: { ar: "البضاعة", fr: "la marchandise", en: "the goods" }, example: { de: "Die Ware wird jeden Morgen geliefert.", ar: "تُسلَّم البضاعة كلّ صباح.", fr: "La marchandise est livrée chaque matin.", en: "The goods are delivered every morning." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "eröffnen", tr: { ar: "يفتتح", fr: "ouvrir (un commerce)", en: "to open (a business)" }, example: { de: "Wir eröffnen ein neues Café.", ar: "نفتتح مقهى جديداً.", fr: "Nous ouvrons un nouveau café.", en: "We're opening a new café." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "schließen", tr: { ar: "يُغلِق", fr: "fermer", en: "to close" }, example: { de: "Der Laden schließt um 20 Uhr.", ar: "يُغلِق المحلّ الساعة الثامنة مساءً.", fr: "La boutique ferme à 20 h.", en: "The store closes at 8 p.m." }, category: { ar: "فعل غير منتظم", fr: "verbe irrégulier", en: "irregular verb" } },
    { de: "liefern", tr: { ar: "يُسلِّم / يوصِّل", fr: "livrer", en: "to deliver" }, example: { de: "Die Waren werden geliefert.", ar: "تُسلَّم البضائع.", fr: "Les marchandises sont livrées.", en: "The goods are delivered." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "bezahlen", tr: { ar: "يدفع", fr: "payer", en: "to pay" }, example: { de: "An der Kasse wird bar oder mit Karte bezahlt.", ar: "عند الصندوق يُدفَع نقداً أو بالبطاقة.", fr: "À la caisse, on paie en espèces ou par carte.", en: "At the till you pay cash or by card." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "renovieren", tr: { ar: "يُجدّد / يرمّم", fr: "rénover", en: "to renovate" }, example: { de: "Der Laden wird gerade renoviert.", ar: "يُجدَّد المحلّ حالياً.", fr: "La boutique est en cours de rénovation.", en: "The store is being renovated." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "ausmachen", tr: { ar: "يُطفئ", fr: "éteindre", en: "to switch off" }, example: { de: "Am Abend werden die Lichter ausgemacht.", ar: "مساءً تُطفَأ الأضواء.", fr: "Le soir, les lumières sont éteintes.", en: "In the evening the lights are switched off." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "der Neuanfang", tr: { ar: "البداية الجديدة", fr: "le nouveau départ", en: "the new beginning" }, example: { de: "Für mich ist das ein Neuanfang.", ar: "بالنسبة لي هذه بداية جديدة.", fr: "Pour moi, c'est un nouveau départ.", en: "For me this is a new beginning." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "der Umsatz", tr: { ar: "رقم المبيعات / الإيراد", fr: "le chiffre d'affaires", en: "the turnover" }, example: { de: "Der Umsatz war zu niedrig.", ar: "كان الإيراد منخفضاً جدّاً.", fr: "Le chiffre d'affaires était trop bas.", en: "The turnover was too low." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "der Kunde", tr: { ar: "الزبون", fr: "le client", en: "the customer" }, example: { de: "Die Kunden werden freundlich bedient.", ar: "يُخدَم الزبائن بودّ.", fr: "Les clients sont servis aimablement.", en: "The customers are served in a friendly way." }, category: { ar: "اسم (n-Deklination)", fr: "nom (déclinaison -n)", en: "noun (n-declension)" } },
    { de: "schade", tr: { ar: "للأسف / يا للخسارة", fr: "dommage", en: "a pity" }, example: { de: "Schade, dass der Laden schließt.", ar: "للأسف أنّ المحلّ يُغلَق.", fr: "Dommage que la boutique ferme.", en: "A pity that the store is closing." }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "aufregend", tr: { ar: "مثير", fr: "excitant", en: "exciting" }, example: { de: "Ein Neuanfang ist aufregend.", ar: "البداية الجديدة مثيرة.", fr: "Un nouveau départ est excitant.", en: "A new beginning is exciting." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "vorbei", tr: { ar: "انتهى / مضى", fr: "terminé / fini", en: "over" }, example: { de: "Eine Zeit geht vorbei, eine neue beginnt.", ar: "ينتهي زمن ويبدأ آخر.", fr: "Une époque se termine, une autre commence.", en: "One era ends, a new one begins." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "die Entscheidung", tr: { ar: "القرار", fr: "la décision", en: "the decision" }, example: { de: "Die Entscheidung war nicht leicht.", ar: "لم يكن القرار سهلاً.", fr: "La décision n'était pas facile.", en: "The decision wasn't easy." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "mutig", tr: { ar: "شجاع", fr: "courageux", en: "brave" }, example: { de: "Ein Neuanfang braucht mutige Menschen.", ar: "البداية الجديدة تحتاج أناساً شجعاناً.", fr: "Un nouveau départ a besoin de gens courageux.", en: "A new beginning needs brave people." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
  ],
  grammatik: [
    {
      title: { ar: "المبني للمجهول في المضارع — التكوين", fr: "Le passif présent — formation", en: "The present passive — formation" },
      explanation: {
        ar: "نكوّن المبني للمجهول بـ werden (مصرَّفاً) + Partizip II في نهاية الجملة: «Das Geschäft wird geschlossen». werden: ich werde, du wirst, er wird, wir/sie werden, ihr werdet. المفعول به في المبني للمعلوم يصبح الفاعل في المجهول.",
        fr: "Le passif se forme avec werden (conjugué) + participe II en fin de phrase : « Das Geschäft wird geschlossen ». werden : ich werde, du wirst, er wird, wir/sie werden, ihr werdet. L'objet de l'actif devient le sujet au passif.",
        en: "Form the passive with werden (conjugated) + past participle at the end: “Das Geschäft wird geschlossen.” werden: ich werde, du wirst, er wird, wir/sie werden, ihr werdet. The active object becomes the passive subject.",
      },
      table: {
        headers: ["Aktiv", "Passiv (Präsens)"],
        rows: [
          ["Man schließt den Laden.", "Der Laden wird geschlossen."],
          ["Man eröffnet das Café.", "Das Café wird eröffnet."],
          ["Man liefert die Waren.", "Die Waren werden geliefert."],
        ],
      },
      examples: [
        { de: "Am Abend werden die Lichter ausgemacht.", ar: "مساءً تُطفَأ الأضواء.", fr: "Le soir, les lumières sont éteintes.", en: "In the evening the lights are switched off." },
        { de: "An der Kasse wird bar oder mit Karte bezahlt.", ar: "عند الصندوق يُدفَع نقداً أو بالبطاقة.", fr: "À la caisse, on paie en espèces ou par carte.", en: "At the till payment is made by cash or card." },
      ],
      mistakes: [
        { wrong: "Der Laden wird schließen.", right: "Der Laden wird geschlossen.", note: { ar: "المبني للمجهول: werden + Partizip II (geschlossen)، لا المصدر.", fr: "Passif : werden + participe II (geschlossen), pas l'infinitif.", en: "Passive: werden + past participle (geschlossen), not the infinitive." } },
      ],
    },
    {
      title: { ar: "متى نستعمل المبني للمجهول؟", fr: "Quand utiliser le passif ?", en: "When to use the passive?" },
      explanation: {
        ar: "نستعمل المبني للمجهول عندما يكون الفعل/الحدث هو المهمّ وليس الفاعل (لأنّه غير معروف أو غير مهمّ أو عامّ). كثير الاستعمال في اللوائح والإجراءات: «Hier wird nicht geraucht». يمكن ذكر الفاعل بـ von + Dativ عند الحاجة: «Der Laden wird von der Familie geführt».",
        fr: "On utilise le passif quand l'action compte, pas l'auteur (inconnu, sans importance ou général). Fréquent dans les règles et procédures : « Hier wird nicht geraucht ». On peut indiquer l'auteur avec von + datif : « Der Laden wird von der Familie geführt ».",
        en: "Use the passive when the action matters, not the agent (unknown, unimportant or general). Common in rules and procedures: “Hier wird nicht geraucht.” The agent can be added with von + dative: “Der Laden wird von der Familie geführt.”",
      },
      table: {
        headers: ["Zweck", "Beispiel"],
        rows: [
          ["Handlung wichtig", "Das Café wird renoviert."],
          ["Täter unbekannt/egal", "Hier wird viel gearbeitet."],
          ["Täter mit von", "Der Laden wird von Frau Klein geführt."],
        ],
      },
      examples: [
        { de: "Das alte Geschäft wird renoviert und neu eröffnet.", ar: "يُجدَّد المتجر القديم ويُفتتح من جديد.", fr: "L'ancien magasin est rénové et rouvert.", en: "The old shop is renovated and reopened." },
        { de: "Die Kunden werden immer freundlich bedient.", ar: "يُخدَم الزبائن دائماً بودّ.", fr: "Les clients sont toujours servis aimablement.", en: "The customers are always served in a friendly way." },
      ],
    },
    {
      title: { ar: "المبني للمجهول مع الأفعال الناقصة", fr: "Le passif avec un verbe de modalité", en: "The passive with a modal verb" },
      explanation: {
        ar: "مع فعل ناقص: الفعل الناقص مصرَّف في المرتبة الثانية، وفي النهاية Partizip II + werden (مصدر): «Der Laden muss geschlossen werden». «Das Café kann renoviert werden».",
        fr: "Avec un modal : le modal conjugué en 2e position, et en fin de phrase participe II + werden (infinitif) : « Der Laden muss geschlossen werden ». « Das Café kann renoviert werden ».",
        en: "With a modal: the modal conjugated in 2nd position, and at the end past participle + werden (infinitive): “Der Laden muss geschlossen werden.” “Das Café kann renoviert werden.”",
      },
      table: {
        headers: ["Modal", "Satzende", "Beispiel"],
        rows: [
          ["muss", "geschlossen werden", "Der Laden muss geschlossen werden."],
          ["kann", "renoviert werden", "Das Café kann renoviert werden."],
          ["soll", "geliefert werden", "Die Ware soll heute geliefert werden."],
        ],
      },
      examples: [
        { de: "Leider muss das kleine Geschäft geschlossen werden.", ar: "للأسف يجب إغلاق المتجر الصغير.", fr: "Malheureusement, le petit magasin doit être fermé.", en: "Unfortunately the small shop has to be closed." },
        { de: "Das Lokal soll bald wieder eröffnet werden.", ar: "من المقرّر إعادة افتتاح المحلّ قريباً.", fr: "Le local doit bientôt être rouvert.", en: "The venue is to be reopened soon." },
      ],
      mistakes: [
        { wrong: "Der Laden muss werden geschlossen.", right: "Der Laden muss geschlossen werden.", note: { ar: "الترتيب: Partizip II + werden في النهاية.", fr: "Ordre : participe II + werden à la fin.", en: "Order: past participle + werden at the end." } },
      ],
    },
  ],
  redemittel: [
    { de: "Das Geschäft wird eröffnet / geschlossen / renoviert.", tr: { ar: "يُفتتح / يُغلَق / يُجدَّد المتجر.", fr: "Le magasin est ouvert / fermé / rénové.", en: "The shop is opened / closed / renovated." } },
    { de: "Schade, dass der Laden schließt.", tr: { ar: "للأسف أنّ المحلّ يُغلَق.", fr: "Dommage que la boutique ferme.", en: "A pity that the store is closing." } },
    { de: "Für mich beginnt jetzt ein Neuanfang.", tr: { ar: "تبدأ الآن بالنسبة لي بداية جديدة.", fr: "Pour moi, un nouveau départ commence maintenant.", en: "For me a new beginning starts now." } },
    { de: "Das war eine mutige Entscheidung.", tr: { ar: "كان قراراً شجاعاً.", fr: "C'était une décision courageuse.", en: "That was a brave decision." } },
    { de: "An der Kasse wird bar oder mit Karte bezahlt.", tr: { ar: "عند الصندوق يُدفَع نقداً أو بالبطاقة.", fr: "À la caisse, on paie en espèces ou par carte.", en: "At the till you pay by cash or card." } },
    { de: "Eine Tür schließt sich, eine andere öffnet sich.", tr: { ar: "يُغلَق باب ويُفتَح آخر.", fr: "Une porte se ferme, une autre s'ouvre.", en: "One door closes, another opens." } },
  ],
  dialog: [
    { speaker: "Nachbar", de: "Ich habe gehört, euer Laden wird geschlossen. Stimmt das?", tr: { ar: "سمعت أنّ محلّكم يُغلَق. هل هذا صحيح؟", fr: "J'ai entendu que votre boutique ferme. C'est vrai ?", en: "I heard your store is being closed. Is that true?" } },
    { speaker: "Frau Vogel", de: "Ja. Der Umsatz war zu niedrig, das Geschäft muss leider geschlossen werden.", tr: { ar: "نعم. كان الإيراد منخفضاً جدّاً، للأسف يجب إغلاق المتجر.", fr: "Oui. Le chiffre d'affaires était trop bas, le magasin doit malheureusement fermer.", en: "Yes. The turnover was too low, the shop unfortunately has to be closed." } },
    { speaker: "Nachbar", de: "Das ist wirklich schade. Und was machen Sie jetzt?", tr: { ar: "هذا مؤسف حقّاً. وماذا ستفعلين الآن؟", fr: "C'est vraiment dommage. Et que faites-vous maintenant ?", en: "That's really a pity. And what will you do now?" } },
    { speaker: "Frau Vogel", de: "Für mich ist das ein Neuanfang. Nebenan wird ein kleines Café eröffnet – von mir!", tr: { ar: "بالنسبة لي هذه بداية جديدة. بجانبنا يُفتتح مقهى صغير — من قبلي أنا!", fr: "Pour moi, c'est un nouveau départ. À côté, un petit café va ouvrir – par moi !", en: "For me it's a new beginning. Next door a small café is being opened – by me!" } },
    { speaker: "Nachbar", de: "Wie mutig! Wann ist die Eröffnung?", tr: { ar: "ما أشجعك! متى الافتتاح؟", fr: "Comme c'est courageux ! Quand est l'ouverture ?", en: "How brave! When's the opening?" } },
    { speaker: "Frau Vogel", de: "In einem Monat. Zuerst wird noch renoviert, dann geht es los.", tr: { ar: "بعد شهر. أوّلاً سيُجدَّد المكان، ثمّ نبدأ.", fr: "Dans un mois. D'abord on rénove, puis c'est parti.", en: "In a month. First it's being renovated, then we start." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Reporter", de: "Hier, in der alten Bäckerei, werden heute die Lichter ausgemacht. Wie fühlen Sie sich?", tr: { ar: "هنا، في المخبز القديم، تُطفَأ الأضواء اليوم. كيف تشعرين؟", fr: "Ici, dans l'ancienne boulangerie, les lumières sont éteintes aujourd'hui. Comment vous sentez-vous ?", en: "Here, in the old bakery, the lights are switched off today. How do you feel?" } },
      { speaker: "Bäckerin", de: "Traurig, aber auch erleichtert. Vieles musste entschieden werden.", tr: { ar: "حزينة، لكن مرتاحة أيضاً. كان يجب اتّخاذ قرارات كثيرة.", fr: "Triste, mais aussi soulagée. Beaucoup de choses ont dû être décidées.", en: "Sad, but also relieved. A lot had to be decided." } },
      { speaker: "Reporter", de: "Und das Gebäude? Was wird daraus?", tr: { ar: "والمبنى؟ ماذا سيحلّ به؟", fr: "Et le bâtiment ? Qu'en adviendra-t-il ?", en: "And the building? What will become of it?" } },
      { speaker: "Bäckerin", de: "Es wird renoviert und von jungen Leuten neu eröffnet. Ein schöner Neuanfang.", tr: { ar: "سيُجدَّد ويُعاد افتتاحه من قبل شباب. بداية جديدة جميلة.", fr: "Il sera rénové et rouvert par des jeunes. Un beau nouveau départ.", en: "It will be renovated and reopened by young people. A nice new beginning." } },
    ],
    questions: [
      { q: { de: "Was passiert heute in der Bäckerei?", ar: "ماذا يحدث اليوم في المخبز؟", fr: "Que se passe-t-il aujourd'hui à la boulangerie ?", en: "What happens in the bakery today?" }, a: { de: "Die Lichter werden ausgemacht (sie schließt).", ar: "تُطفَأ الأضواء (يُغلَق).", fr: "Les lumières sont éteintes (elle ferme).", en: "The lights are switched off (it closes)." } },
      { q: { de: "Was wird mit dem Gebäude gemacht?", ar: "ماذا سيُفعَل بالمبنى؟", fr: "Que fait-on du bâtiment ?", en: "What is done with the building?" }, a: { de: "Es wird renoviert und neu eröffnet.", ar: "يُجدَّد ويُعاد افتتاحه.", fr: "Il est rénové et rouvert.", en: "It is renovated and reopened." } },
    ],
    speaking: [
      { de: "Beschreiben Sie, was in einem Geschäft gemacht wird (Passiv).", ar: "صِف ما يُفعَل في متجر (المبني للمجهول).", fr: "Décrivez ce qui est fait dans un magasin (passif).", en: "Describe what is done in a shop (passive)." },
      { de: "Sprechen Sie über einen Neuanfang mit Passiv + Modalverb.", ar: "تحدّث عن بداية جديدة بالمبني للمجهول + فعل ناقص.", fr: "Parlez d'un nouveau départ avec passif + modal.", en: "Talk about a new beginning with passive + modal." },
    ],
  },
  lesenSchreiben: {
    text: "Heute Abend werden in unserem kleinen Laden zum letzten Mal die Lichter ausgemacht. 40 Jahre lang wurde hier Obst und Gemüse verkauft, doch der Umsatz ist in den letzten Jahren immer kleiner geworden. Deshalb musste eine schwere Entscheidung getroffen werden: Das Geschäft wird geschlossen. Natürlich bin ich traurig, denn viele Kunden wurden hier über Jahre freundlich bedient und sind fast zu Freunden geworden. Aber jede Tür, die sich schließt, öffnet auch eine neue. Das Gebäude wird bald renoviert und von einem jungen Paar als Café neu eröffnet. Für mich beginnt jetzt die Rente – und das fühlt sich wie ein aufregender Neuanfang an.",
    textTr: {
      ar: "هذا المساء تُطفَأ الأضواء للمرّة الأخيرة في محلّنا الصغير. طوال 40 سنة بِيع هنا الفاكهة والخضار، لكنّ الإيراد صار أصغر فأصغر في السنوات الأخيرة. لذلك كان يجب اتّخاذ قرار صعب: يُغلَق المتجر. طبعاً أنا حزين، لأنّ زبائن كثيرين خُدِموا هنا بودّ على مرّ السنين وأصبحوا شبه أصدقاء. لكن كلّ باب يُغلَق يفتح باباً جديداً. سيُجدَّد المبنى قريباً ويُعاد افتتاحه كمقهى من قبل زوجين شابّين. بالنسبة لي يبدأ الآن التقاعد — ويبدو ذلك كبداية جديدة مثيرة.",
      fr: "Ce soir, dans notre petite boutique, les lumières sont éteintes pour la dernière fois. Pendant 40 ans, on y a vendu des fruits et des légumes, mais le chiffre d'affaires est devenu de plus en plus faible ces dernières années. Il a donc fallu prendre une décision difficile : le magasin ferme. Bien sûr, je suis triste, car de nombreux clients ont été servis ici aimablement pendant des années et sont presque devenus des amis. Mais chaque porte qui se ferme en ouvre une nouvelle. Le bâtiment sera bientôt rénové et rouvert en café par un jeune couple. Pour moi, la retraite commence maintenant – et cela ressemble à un nouveau départ excitant.",
      en: "This evening the lights are switched off for the last time in our little shop. For 40 years fruit and vegetables were sold here, but the turnover has become smaller and smaller in recent years. So a hard decision had to be made: the shop is being closed. Of course I'm sad, because many customers were served here in a friendly way over the years and almost became friends. But every door that closes also opens a new one. The building will soon be renovated and reopened as a café by a young couple. For me retirement now begins – and it feels like an exciting new beginning.",
    },
    questions: [
      { q: { de: "Warum wird das Geschäft geschlossen?", ar: "لماذا يُغلَق المتجر؟", fr: "Pourquoi le magasin ferme-t-il ?", en: "Why is the shop being closed?" }, a: { de: "Der Umsatz war zu niedrig.", ar: "كان الإيراد منخفضاً جدّاً.", fr: "Le chiffre d'affaires était trop bas.", en: "The turnover was too low." } },
      { q: { de: "Was wird aus dem Gebäude?", ar: "ماذا سيحلّ بالمبنى؟", fr: "Que devient le bâtiment ?", en: "What becomes of the building?" }, a: { de: "Es wird renoviert und als Café eröffnet.", ar: "يُجدَّد ويُفتتح كمقهى.", fr: "Il est rénové et ouvert en café.", en: "It is renovated and opened as a café." } },
    ],
    writingPrompt: { ar: "اكتب عن نهاية وبداية جديدة (متجر/عمل) مستعملاً المبني للمجهول في المضارع.", fr: "Écrivez sur une fin et un nouveau départ (commerce/travail) en utilisant le passif présent.", en: "Write about an ending and a new beginning (shop/job) using the present passive." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت التحدّث عن النهايات والبدايات الجديدة، والمبني للمجهول في المضارع (werden + Partizip II)، ومع الأفعال الناقصة.",
      fr: "Vous avez appris à parler de fins et de nouveaux départs, et le passif présent (werden + participe II), aussi avec un modal.",
      en: "You learned to talk about endings and new beginnings, and the present passive (werden + past participle), also with a modal.",
    },
    vocab: ["das Geschäft / der Laden / die Eröffnung / die Kasse", "eröffnen / schließen / liefern / bezahlen / renovieren", "die Ware / das Angebot / der Umsatz / der Kunde", "der Neuanfang / die Entscheidung", "schade / aufregend / mutig / vorbei"],
    grammar: [
      { ar: "Passiv Präsens: werden + Partizip II (… wird geschlossen)", fr: "passif présent : werden + participe II (… wird geschlossen)", en: "present passive: werden + past participle (… wird geschlossen)" },
      { ar: "الفاعل اختياري بـ von + Dativ", fr: "auteur optionnel avec von + datif", en: "optional agent with von + dative" },
      { ar: "mit Modalverb: … muss geschlossen werden", fr: "avec modal : … muss geschlossen werden", en: "with a modal: … muss geschlossen werden" },
    ],
    expressions: ["Die Lichter werden ausgemacht.", "Das Geschäft muss geschlossen werden.", "Für mich ist das ein Neuanfang."],
  },
  wiederholung: {
    overview: {
      ar: "راجع تكوين المبني للمجهول في المضارع ومع الأفعال الناقصة، وتدرّب على وصف إجراءات متجر.",
      fr: "Révisez la formation du passif présent et avec un modal ; décrivez des procédures en magasin.",
      en: "Review the formation of the present passive and with a modal; describe shop procedures.",
    },
    points: [
      { de: "Der Laden wird geschlossen.", ar: "werden + Partizip II.", fr: "werden + participe II.", en: "werden + past participle." },
      { de: "… wird von der Familie geführt.", ar: "الفاعل بـ von + Dativ.", fr: "auteur avec von + datif.", en: "agent with von + dative." },
      { de: "Der Laden muss geschlossen werden.", ar: "ناقص + Partizip II + werden.", fr: "modal + participe II + werden.", en: "modal + past participle + werden." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر المبني للمجهول الصحيح.", fr: "Choisissez le passif correct.", en: "Choose the correct passive." }, question: "Das Café ___ morgen eröffnet.", options: ["wird", "werdet", "werden"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "حوّل إلى المجهول: Man schließt den Laden.", fr: "Mettez au passif : Man schließt den Laden.", en: "Make passive: Man schließt den Laden." }, question: "Der Laden wird ___.", answer: "geschlossen" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الفعل مع اسم الحدث.", fr: "Associez le verbe au nom d'action.", en: "Match the verb to its noun." },
      pairs: [
        { de: "eröffnen", tr: { ar: "die Eröffnung", fr: "die Eröffnung", en: "die Eröffnung" } },
        { de: "entscheiden", tr: { ar: "die Entscheidung", fr: "die Entscheidung", en: "die Entscheidung" } },
        { de: "liefern", tr: { ar: "die Lieferung", fr: "die Lieferung", en: "die Lieferung" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "اختر الترتيب الصحيح (مجهول + فعل ناقص).", fr: "Choisissez l'ordre (passif + modal).", en: "Choose the order (passive + modal)." }, question: "Der Laden muss ___", options: ["geschlossen werden.", "werden geschlossen.", "schließen werden."], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "أكمل فعل المجهول (werden, er/es).", fr: "Complétez l'auxiliaire du passif (werden, er/es).", en: "Fill in the passive auxiliary (werden, er/es)." }, question: "Die Ware ___ jeden Morgen geliefert.", answer: "wird" },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الجملة الصحيحة (مجهول).", fr: "Choisissez la phrase correcte (passif).", en: "Choose the correct sentence (passive)." }, question: "richtig:", options: ["Der Laden wird renoviert.", "Der Laden wird renovieren.", "Der Laden wird zu renovieren."], correct: 0 },
    { id: "t3", type: "mcq", prompt: { ar: "اختر الترتيب (مجهول + ناقص).", fr: "Choisissez l'ordre (passif + modal).", en: "Choose the order (passive + modal)." }, question: "Das Geschäft soll bald ___", options: ["eröffnet werden.", "werden eröffnet.", "eröffnen werden."], correct: 0 },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «der Neuanfang»؟", fr: "Que signifie « der Neuanfang » ?", en: "What does “der Neuanfang” mean?" }, question: "der Neuanfang", options: ["البداية الجديدة / le nouveau départ / the new beginning", "القرار / la décision / the decision", "الإيراد / le chiffre d'affaires / the turnover"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «schließen»؟", fr: "Que signifie « schließen » ?", en: "What does “schließen” mean?" }, question: "schließen", options: ["يُغلِق / fermer / to close", "يفتتح / ouvrir / to open", "يُسلِّم / livrer / to deliver"], correct: 0 },
  ],
};

/**
 * Original A2.2 lesson content, keyed by the curriculum lesson id.
 * Modul 5–8 (Lektion 13–24) — all 12 lessons complete.
 */
export const MOMENTE_A22_CONTENT: Record<string, LessonContent> = {
  "momente-a2-2-l13": L13,
  "momente-a2-2-l14": L14,
  "momente-a2-2-l15": L15,
  "momente-a2-2-l16": L16,
  "momente-a2-2-l17": L17,
  "momente-a2-2-l18": L18,
  "momente-a2-2-l19": L19,
  "momente-a2-2-l20": L20,
  "momente-a2-2-l21": L21,
  "momente-a2-2-l22": L22,
  "momente-a2-2-l23": L23,
  "momente-a2-2-l24": L24,
};
