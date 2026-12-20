/**
 * MY WAY — lesson content for the Hueber Momente A1.2 level (Modul 5–8,
 * Lektion 13–24).
 *
 * PROVENANCE / COPYRIGHT: the lesson TITLES and TOPICS follow the official
 * Hueber Momente A1.2 table of contents (supplied by the user). All lesson
 * CONTENT below — vocabulary, grammar explanations, dialogs, texts and
 * exercises — is ORIGINAL teaching material authored by MY WAY. It is NOT the
 * Hueber Kursbuch text; it is classified `original-supplementary` and the UI
 * shows a clear "not Hueber's original text" notice. The grammar taught in
 * each lesson matches the lesson's official topic.
 *
 * German is the learning language; ar/fr/en are the explanation languages.
 * Keyed by the curriculum lesson id (momente-a1-2-lNN, NN = 13…24).
 */

import type { LessonContent } from "./lessonContent";

/* ===================================================================== */
/* A1.2 · Lektion 13 — „Berlin gefällt mir.“ (In der Stadt)              */
/* Grammatik: gefallen + Dativ · Dativ-Personalpronomen · Ort im Dativ    */
/* ===================================================================== */

const L13: LessonContent = {
  lernziele: [
    { ar: "التعبير عن الإعجاب بمدينة أو مكان (gefallen).", fr: "Exprimer qu'une ville ou un lieu plaît (gefallen).", en: "Say that a city or place pleases you (gefallen)." },
    { ar: "تسمية معالم المدينة وأماكنها.", fr: "Nommer les lieux et monuments de la ville.", en: "Name city places and sights." },
    { ar: "استعمال ضمائر الـ Dativ (mir, dir, ihm, ihr …).", fr: "Utiliser les pronoms au datif (mir, dir, ihm, ihr …).", en: "Use dative pronouns (mir, dir, ihm, ihr …)." },
    { ar: "السؤال عن الرأي: Wie gefällt dir …?", fr: "Demander un avis : Wie gefällt dir … ?", en: "Ask for an opinion: Wie gefällt dir …?" },
  ],
  wortschatz: [
    { de: "Stadt", article: "die", plural: "Städte", tr: { ar: "المدينة", fr: "la ville", en: "the city" }, example: { de: "Berlin ist eine große Stadt.", ar: "برلين مدينة كبيرة.", fr: "Berlin est une grande ville.", en: "Berlin is a big city." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Zentrum", article: "das", plural: "Zentren", tr: { ar: "المركز", fr: "le centre", en: "the centre" }, example: { de: "Das Zentrum ist sehr lebendig.", ar: "المركز حيويّ جدّاً.", fr: "Le centre est très animé.", en: "The centre is very lively." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Sehenswürdigkeit", article: "die", plural: "Sehenswürdigkeiten", tr: { ar: "معلَم سياحي", fr: "le site touristique", en: "the sight / attraction" }, example: { de: "Berlin hat viele Sehenswürdigkeiten.", ar: "في برلين معالم كثيرة.", fr: "Berlin a de nombreux sites.", en: "Berlin has many sights." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Museum", article: "das", plural: "Museen", tr: { ar: "المتحف", fr: "le musée", en: "the museum" }, example: { de: "Das Museum gefällt mir sehr.", ar: "المتحف يعجبني كثيراً.", fr: "Le musée me plaît beaucoup.", en: "I really like the museum." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Park", article: "der", plural: "Parks", tr: { ar: "الحديقة العامّة", fr: "le parc", en: "the park" }, example: { de: "Im Park ist es ruhig.", ar: "في الحديقة الهدوء.", fr: "Dans le parc, c'est calme.", en: "It's quiet in the park." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kirche", article: "die", plural: "Kirchen", tr: { ar: "الكنيسة", fr: "l'église", en: "the church" }, example: { de: "Die Kirche ist sehr alt.", ar: "الكنيسة قديمة جدّاً.", fr: "L'église est très ancienne.", en: "The church is very old." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Markt", article: "der", plural: "Märkte", tr: { ar: "السوق", fr: "le marché", en: "the market" }, example: { de: "Der Markt ist am Samstag.", ar: "السوق يوم السبت.", fr: "Le marché a lieu le samedi.", en: "The market is on Saturday." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Theater", article: "das", plural: "Theater", tr: { ar: "المسرح", fr: "le théâtre", en: "the theatre" }, example: { de: "Gehen wir ins Theater?", ar: "هل نذهب إلى المسرح؟", fr: "On va au théâtre ?", en: "Shall we go to the theatre?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Brücke", article: "die", plural: "Brücken", tr: { ar: "الجسر", fr: "le pont", en: "the bridge" }, example: { de: "Die Brücke über den Fluss ist schön.", ar: "الجسر فوق النهر جميل.", fr: "Le pont sur le fleuve est beau.", en: "The bridge over the river is beautiful." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Fluss", article: "der", plural: "Flüsse", tr: { ar: "النهر", fr: "le fleuve", en: "the river" }, example: { de: "Der Fluss heißt Spree.", ar: "النهر اسمه شبريه.", fr: "Le fleuve s'appelle la Spree.", en: "The river is called the Spree." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Schloss", article: "das", plural: "Schlösser", tr: { ar: "القصر", fr: "le château", en: "the castle / palace" }, example: { de: "Das Schloss ist eine Sehenswürdigkeit.", ar: "القصر معلَم سياحي.", fr: "Le château est un site touristique.", en: "The palace is a sight." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Altstadt", article: "die", plural: "Altstädte", tr: { ar: "البلدة القديمة", fr: "la vieille ville", en: "the old town" }, example: { de: "Die Altstadt gefällt mir am besten.", ar: "البلدة القديمة تعجبني أكثر شيء.", fr: "La vieille ville me plaît le plus.", en: "I like the old town best." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Einwohner", article: "der", plural: "Einwohner", tr: { ar: "السكّان / الساكن", fr: "l'habitant", en: "the inhabitant" }, example: { de: "Berlin hat viele Einwohner.", ar: "في برلين سكّان كثيرون.", fr: "Berlin a beaucoup d'habitants.", en: "Berlin has many inhabitants." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "gefallen", tr: { ar: "يُعجِب", fr: "plaire", en: "to please / to like" }, example: { de: "Die Stadt gefällt mir.", ar: "المدينة تعجبني.", fr: "La ville me plaît.", en: "I like the city." }, category: { ar: "فعل + Dativ", fr: "verbe + datif", en: "verb + dative" } },
    { de: "besichtigen", tr: { ar: "يزور / يتفقّد (معلماً)", fr: "visiter (un monument)", en: "to visit (a sight)" }, example: { de: "Wir besichtigen das Schloss.", ar: "نزور القصر.", fr: "Nous visitons le château.", en: "We visit the castle." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "besuchen", tr: { ar: "يزور", fr: "rendre visite / visiter", en: "to visit" }, example: { de: "Ich besuche einen Freund in Berlin.", ar: "أزور صديقاً في برلين.", fr: "Je rends visite à un ami à Berlin.", en: "I visit a friend in Berlin." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "gefallen (Perfekt)", tr: { ar: "hat gefallen (الماضي)", fr: "hat gefallen (passé)", en: "hat gefallen (perfect)" }, example: { de: "Die Reise hat mir gefallen.", ar: "الرحلة أعجبتني.", fr: "Le voyage m'a plu.", en: "I liked the trip." }, category: { ar: "صيغة ماضٍ", fr: "forme passée", en: "perfect form" } },
    { de: "modern", tr: { ar: "عصري / حديث", fr: "moderne", en: "modern" }, example: { de: "Das Viertel ist sehr modern.", ar: "الحيّ عصري جدّاً.", fr: "Le quartier est très moderne.", en: "The district is very modern." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "historisch", tr: { ar: "تاريخي", fr: "historique", en: "historic" }, example: { de: "Die Altstadt ist historisch.", ar: "البلدة القديمة تاريخية.", fr: "La vieille ville est historique.", en: "The old town is historic." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "interessant", tr: { ar: "مثير للاهتمام", fr: "intéressant", en: "interesting" }, example: { de: "Das Museum ist interessant.", ar: "المتحف مثير للاهتمام.", fr: "Le musée est intéressant.", en: "The museum is interesting." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "langweilig", tr: { ar: "مملّ", fr: "ennuyeux", en: "boring" }, example: { de: "Der Film war langweilig.", ar: "كان الفيلم مملّاً.", fr: "Le film était ennuyeux.", en: "The film was boring." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "lebendig", tr: { ar: "حيويّ / نابض بالحياة", fr: "animé / vivant", en: "lively" }, example: { de: "Die Stadt ist lebendig.", ar: "المدينة نابضة بالحياة.", fr: "La ville est animée.", en: "The city is lively." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "in der Nähe", tr: { ar: "في الجوار / قريب", fr: "à proximité", en: "nearby" }, example: { de: "Das Hotel ist in der Nähe.", ar: "الفندق قريب.", fr: "L'hôtel est à proximité.", en: "The hotel is nearby." }, category: { ar: "تعبير مكاني", fr: "expression de lieu", en: "place expression" } },
  ],
  grammatik: [
    {
      title: { ar: "الفعل gefallen + حالة الـ Dativ", fr: "Le verbe gefallen + datif", en: "The verb gefallen + dative" },
      explanation: {
        ar: "الفعل «gefallen» (يُعجِب) يأخذ مفعولاً في الـ Dativ: الشيء الذي يُعجِب هو الفاعل، والشخص في الـ Dativ. مفرد: gefällt، جمع: gefallen. مثال: «Die Stadt gefällt mir» (المدينة تعجبني) / «Die Museen gefallen mir».",
        fr: "Le verbe « gefallen » (plaire) régit le datif : ce qui plaît est le sujet, la personne est au datif. Singulier : gefällt, pluriel : gefallen. Ex. : « Die Stadt gefällt mir » / « Die Museen gefallen mir ».",
        en: "The verb “gefallen” (to please) takes a dative object: the thing that pleases is the subject, the person is in the dative. Singular: gefällt, plural: gefallen. E.g.: “Die Stadt gefällt mir” / “Die Museen gefallen mir”.",
      },
      table: {
        headers: ["Subjekt", "gefallen", "Dativ"],
        rows: [
          ["Die Stadt", "gefällt", "mir."],
          ["Der Park", "gefällt", "dir."],
          ["Die Museen", "gefallen", "ihm."],
          ["Berlin", "hat", "uns gefallen."],
        ],
      },
      examples: [
        { de: "Berlin gefällt mir sehr.", ar: "برلين تعجبني كثيراً.", fr: "Berlin me plaît beaucoup.", en: "I really like Berlin." },
        { de: "Die Sehenswürdigkeiten gefallen uns.", ar: "المعالم تعجبنا.", fr: "Les sites nous plaisent.", en: "We like the sights." },
      ],
      mistakes: [
        { wrong: "Ich gefalle die Stadt.", right: "Die Stadt gefällt mir.", note: { ar: "الشيء هو الفاعل، والشخص في Dativ.", fr: "La chose est le sujet, la personne au datif.", en: "The thing is the subject, the person is dative." } },
      ],
    },
    {
      title: { ar: "ضمائر الـ Dativ الشخصية", fr: "Les pronoms personnels au datif", en: "Dative personal pronouns" },
      explanation: {
        ar: "مع أفعال مثل gefallen/helfen نستعمل ضمائر الـ Dativ: ich→mir، du→dir، er→ihm، sie→ihr، wir→uns، ihr→euch، sie/Sie→ihnen/Ihnen.",
        fr: "Avec des verbes comme gefallen/helfen, on emploie les pronoms au datif : ich→mir, du→dir, er→ihm, sie→ihr, wir→uns, ihr→euch, sie/Sie→ihnen/Ihnen.",
        en: "With verbs like gefallen/helfen we use dative pronouns: ich→mir, du→dir, er→ihm, sie→ihr, wir→uns, ihr→euch, sie/Sie→ihnen/Ihnen.",
      },
      table: {
        headers: ["Nominativ", "Dativ"],
        rows: [
          ["ich / du", "mir / dir"],
          ["er / sie / es", "ihm / ihr / ihm"],
          ["wir / ihr", "uns / euch"],
          ["sie / Sie", "ihnen / Ihnen"],
        ],
      },
      examples: [
        { de: "Wie gefällt dir die Altstadt?", ar: "كيف تعجبك البلدة القديمة؟", fr: "Comment trouves-tu la vieille ville ?", en: "How do you like the old town?" },
        { de: "Der Park gefällt ihnen nicht.", ar: "الحديقة لا تعجبهم.", fr: "Le parc ne leur plaît pas.", en: "They don't like the park." },
      ],
      mistakes: [
        { wrong: "Wie gefällt du die Stadt?", right: "Wie gefällt dir die Stadt?", note: { ar: "الشخص في Dativ: dir لا du.", fr: "La personne au datif : dir, pas du.", en: "The person is dative: dir, not du." } },
      ],
    },
    {
      title: { ar: "تحديد المكان في المدينة (Dativ)", fr: "Situer dans la ville (datif)", en: "Locating in the city (dative)" },
      explanation: {
        ar: "لتحديد المكان (Wo?) نستعمل in/an/auf + Dativ مع الاندماج: im Zentrum (in+dem)، am Markt (an+dem)، in der Altstadt، in der Nähe.",
        fr: "Pour situer (Wo ?), on utilise in/an/auf + datif, avec contractions : im Zentrum (in+dem), am Markt (an+dem), in der Altstadt, in der Nähe.",
        en: "To locate (Wo?) use in/an/auf + dative, with contractions: im Zentrum (in+dem), am Markt (an+dem), in der Altstadt, in der Nähe.",
      },
      examples: [
        { de: "Das Museum ist im Zentrum.", ar: "المتحف في المركز.", fr: "Le musée est au centre.", en: "The museum is in the centre." },
        { de: "Wir wohnen in der Altstadt.", ar: "نسكن في البلدة القديمة.", fr: "Nous habitons dans la vieille ville.", en: "We live in the old town." },
      ],
    },
  ],
  redemittel: [
    { de: "Wie gefällt dir / Ihnen …?", tr: { ar: "كيف يعجبك/يعجبكم …؟", fr: "Comment trouves-tu / trouvez-vous … ?", en: "How do you like …?" } },
    { de: "… gefällt mir (sehr / gut / gar nicht).", tr: { ar: "… يعجبني (كثيراً / جيّداً / أبداً).", fr: "… me plaît (beaucoup / bien / pas du tout).", en: "I like … (a lot / well / not at all)." } },
    { de: "Ich finde die Stadt interessant / langweilig.", tr: { ar: "أجد المدينة مثيرة / مملّة.", fr: "Je trouve la ville intéressante / ennuyeuse.", en: "I find the city interesting / boring." } },
    { de: "In Berlin gibt es viele Sehenswürdigkeiten.", tr: { ar: "في برلين معالم كثيرة.", fr: "À Berlin, il y a beaucoup de sites.", en: "In Berlin there are many sights." } },
    { de: "Am besten gefällt mir …", tr: { ar: "أكثر ما يعجبني …", fr: "Ce qui me plaît le plus, c'est …", en: "What I like best is …" } },
    { de: "Was kann man hier besichtigen?", tr: { ar: "ماذا يمكن زيارته هنا؟", fr: "Que peut-on visiter ici ?", en: "What can you visit here?" } },
  ],
  dialog: [
    { speaker: "Nora", de: "Du wohnst jetzt in Berlin. Wie gefällt dir die Stadt?", tr: { ar: "تسكن الآن في برلين. كيف تعجبك المدينة؟", fr: "Tu habites maintenant à Berlin. Comment trouves-tu la ville ?", en: "You live in Berlin now. How do you like the city?" } },
    { speaker: "Tarek", de: "Sie gefällt mir sehr! Es gibt viele Museen und Parks.", tr: { ar: "تعجبني كثيراً! فيها متاحف وحدائق كثيرة.", fr: "Elle me plaît beaucoup ! Il y a beaucoup de musées et de parcs.", en: "I like it a lot! There are many museums and parks." } },
    { speaker: "Nora", de: "Was gefällt dir am besten?", tr: { ar: "ما أكثر شيء يعجبك؟", fr: "Qu'est-ce qui te plaît le plus ?", en: "What do you like best?" } },
    { speaker: "Tarek", de: "Die Altstadt gefällt mir am besten. Sie ist historisch und lebendig.", tr: { ar: "البلدة القديمة تعجبني أكثر شيء. إنها تاريخية ونابضة بالحياة.", fr: "La vieille ville me plaît le plus. Elle est historique et animée.", en: "I like the old town best. It's historic and lively." } },
    { speaker: "Nora", de: "Und die Menschen? Gefallen sie dir auch?", tr: { ar: "والناس؟ هل يعجبونك أيضاً؟", fr: "Et les gens ? Te plaisent-ils aussi ?", en: "And the people? Do you like them too?" } },
    { speaker: "Tarek", de: "Ja, sie gefallen mir. Sie sind offen und freundlich.", tr: { ar: "نعم، يعجبونني. إنهم منفتحون ولطفاء.", fr: "Oui, ils me plaisent. Ils sont ouverts et sympathiques.", en: "Yes, I like them. They're open and friendly." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Guide", de: "Willkommen in Berlin! Was möchten Sie besichtigen?", tr: { ar: "مرحباً بكم في برلين! ماذا تودّون زيارته؟", fr: "Bienvenue à Berlin ! Que voulez-vous visiter ?", en: "Welcome to Berlin! What would you like to visit?" } },
      { speaker: "Touristin", de: "Mir gefallen alte Gebäude. Gibt es ein Schloss?", tr: { ar: "تعجبني المباني القديمة. هل يوجد قصر؟", fr: "J'aime les vieux bâtiments. Y a-t-il un château ?", en: "I like old buildings. Is there a palace?" } },
      { speaker: "Guide", de: "Ja, im Zentrum. Und in der Nähe ist ein großer Park.", tr: { ar: "نعم، في المركز. وبالقرب حديقة كبيرة.", fr: "Oui, au centre. Et à proximité, il y a un grand parc.", en: "Yes, in the centre. And nearby there's a big park." } },
      { speaker: "Touristin", de: "Toll! Der Park gefällt mir bestimmt.", tr: { ar: "رائع! الحديقة ستعجبني بالتأكيد.", fr: "Super ! Le parc va sûrement me plaire.", en: "Great! I'm sure I'll like the park." } },
    ],
    questions: [
      { q: { de: "Was gefällt der Touristin?", ar: "ما الذي يعجب السائحة؟", fr: "Qu'est-ce qui plaît à la touriste ?", en: "What does the tourist like?" }, a: { de: "Alte Gebäude.", ar: "المباني القديمة.", fr: "Les vieux bâtiments.", en: "Old buildings." } },
      { q: { de: "Wo ist das Schloss?", ar: "أين القصر؟", fr: "Où est le château ?", en: "Where is the palace?" }, a: { de: "Im Zentrum.", ar: "في المركز.", fr: "Au centre.", en: "In the centre." } },
    ],
    speaking: [
      { de: "Sagen Sie, was Ihnen in Ihrer Stadt gefällt.", ar: "قل ما يعجبك في مدينتك.", fr: "Dites ce qui vous plaît dans votre ville.", en: "Say what you like in your city." },
      { de: "Fragen Sie: „Wie gefällt dir …?“ und antworten Sie.", ar: "اسأل: «كيف يعجبك …؟» وأجب.", fr: "Demandez : « Comment trouves-tu … ? » et répondez.", en: "Ask: “How do you like …?” and answer." },
    ],
  },
  lesenSchreiben: {
    text: "Liebe Mona, seit einem Monat wohne ich in Berlin und die Stadt gefällt mir sehr. Es gibt viele Sehenswürdigkeiten: Museen, Parks und eine schöne Altstadt. Am besten gefällt mir der Fluss mit den Brücken. Das Zentrum ist modern und lebendig, aber ich finde es manchmal zu laut. Die Menschen gefallen mir auch – sie sind freundlich. Wie gefällt dir deine neue Stadt? Schreib mir bald!",
    textTr: {
      ar: "عزيزتي مونا، منذ شهر أسكن في برلين والمدينة تعجبني كثيراً. فيها معالم كثيرة: متاحف وحدائق وبلدة قديمة جميلة. أكثر ما يعجبني النهر بجسوره. المركز عصري ونابض بالحياة، لكنّي أجده أحياناً صاخباً جدّاً. والناس يعجبونني أيضاً — إنهم لطفاء. كيف تعجبك مدينتك الجديدة؟ اكتبي لي قريباً!",
      fr: "Chère Mona, depuis un mois j'habite à Berlin et la ville me plaît beaucoup. Il y a beaucoup de sites : des musées, des parcs et une belle vieille ville. Ce qui me plaît le plus, c'est le fleuve avec ses ponts. Le centre est moderne et animé, mais je le trouve parfois trop bruyant. Les gens me plaisent aussi — ils sont sympathiques. Comment trouves-tu ta nouvelle ville ? Écris-moi bientôt !",
      en: "Dear Mona, I've lived in Berlin for a month and I really like the city. There are many sights: museums, parks and a beautiful old town. What I like best is the river with its bridges. The centre is modern and lively, but I sometimes find it too noisy. I like the people too — they're friendly. How do you like your new city? Write to me soon!",
    },
    questions: [
      { q: { de: "Was gefällt dem Schreiber am besten?", ar: "ما أكثر شيء يعجب الكاتب؟", fr: "Qu'est-ce qui plaît le plus à l'auteur ?", en: "What does the writer like best?" }, a: { de: "Der Fluss mit den Brücken.", ar: "النهر بجسوره.", fr: "Le fleuve avec ses ponts.", en: "The river with its bridges." } },
      { q: { de: "Wie findet er das Zentrum manchmal?", ar: "كيف يجد المركز أحياناً؟", fr: "Comment trouve-t-il parfois le centre ?", en: "How does he sometimes find the centre?" }, a: { de: "Zu laut.", ar: "صاخباً جدّاً.", fr: "Trop bruyant.", en: "Too noisy." } },
    ],
    writingPrompt: { ar: "اكتب 5 جُمل عن مدينتك: ما يعجبك (gefallen) وما تجده مثيراً أو مملّاً.", fr: "Écrivez 5 phrases sur votre ville : ce qui vous plaît (gefallen) et ce que vous trouvez intéressant ou ennuyeux.", en: "Write 5 sentences about your city: what you like (gefallen) and what you find interesting or boring." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت أماكن المدينة، والفعل gefallen + Dativ، وضمائر الـ Dativ، وتحديد المكان بالـ Dativ.",
      fr: "Vous avez appris les lieux de la ville, le verbe gefallen + datif, les pronoms au datif et la localisation au datif.",
      en: "You learned city places, the verb gefallen + dative, dative pronouns, and locating in the dative.",
    },
    vocab: ["die Stadt / das Zentrum", "die Sehenswürdigkeit / das Museum", "der Park / die Kirche", "gefallen + Dativ", "modern / historisch / lebendig"],
    grammar: [
      { ar: "gefallen + Dativ (gefällt/gefallen)", fr: "gefallen + datif (gefällt/gefallen)", en: "gefallen + dative (gefällt/gefallen)" },
      { ar: "ضمائر Dativ: mir, dir, ihm, ihr, uns, euch, ihnen", fr: "pronoms datif : mir, dir, ihm, ihr, uns, euch, ihnen", en: "dative pronouns: mir, dir, ihm, ihr, uns, euch, ihnen" },
      { ar: "المكان: im Zentrum / in der Altstadt", fr: "lieu : im Zentrum / in der Altstadt", en: "location: im Zentrum / in der Altstadt" },
    ],
    expressions: ["Wie gefällt dir …?", "… gefällt mir sehr.", "Am besten gefällt mir …"],
  },
  wiederholung: {
    overview: {
      ar: "راجع gefallen + Dativ وضمائر الـ Dativ، وتدرّب على إبداء الرأي في المدينة.",
      fr: "Révisez gefallen + datif et les pronoms au datif ; donnez votre avis sur la ville.",
      en: "Review gefallen + dative and dative pronouns; give your opinion about the city.",
    },
    points: [
      { de: "Die Stadt gefällt mir.", ar: "الشيء فاعل، الشخص Dativ.", fr: "la chose sujet, la personne au datif.", en: "thing = subject, person = dative." },
      { de: "Die Museen gefallen mir.", ar: "الجمع: gefallen.", fr: "pluriel : gefallen.", en: "plural: gefallen." },
      { de: "Wie gefällt dir …? / Ihnen …?", ar: "السؤال عن الرأي.", fr: "demander l'avis.", en: "asking for an opinion." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر الصيغة الصحيحة (مفرد).", fr: "Choisissez la forme correcte (singulier).", en: "Choose the correct form (singular)." }, question: "Die Stadt ___ mir.", options: ["gefällt", "gefallen", "gefalle"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "أكمل بضمير Dativ لـ «du».", fr: "Complétez avec le pronom datif de « du ».", en: "Fill in the dative pronoun for “du”." }, question: "Wie gefällt ___ Berlin?", answer: "dir" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق المكان مع ترجمته.", fr: "Associez le lieu à sa traduction.", en: "Match the place to its translation." },
      pairs: [
        { de: "das Museum", tr: { ar: "المتحف", fr: "le musée", en: "the museum" } },
        { de: "die Kirche", tr: { ar: "الكنيسة", fr: "l'église", en: "the church" } },
        { de: "der Markt", tr: { ar: "السوق", fr: "le marché", en: "the market" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "اختر الصيغة الصحيحة (جمع).", fr: "Choisissez la forme (pluriel).", en: "Choose the form (plural)." }, question: "Die Museen ___ mir.", options: ["gefallen", "gefällt", "gefällst"], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "أكمل بضمير Dativ لـ «ich».", fr: "Pronom datif de « ich ».", en: "Dative pronoun for “ich”." }, question: "Berlin gefällt ___ sehr.", answer: "mir" },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الصيغة الصحيحة.", fr: "Choisissez la forme correcte.", en: "Choose the correct form." }, question: "Die Sehenswürdigkeiten ___ uns.", options: ["gefallen", "gefällt", "gefalle"], correct: 0 },
    { id: "t3", type: "mcq", prompt: { ar: "ما الخطأ المصحَّح؟", fr: "Quelle est la forme corrigée ?", en: "Which is the corrected form?" }, question: "falsch: „Wie gefällt du die Stadt?“ → richtig:", options: ["Wie gefällt dir die Stadt?", "Wie gefällst du die Stadt?", "Wie gefallen du die Stadt?"], correct: 0 },
    { id: "t4", type: "fill", prompt: { ar: "ادمج in + dem.", fr: "Contractez in + dem.", en: "Contract in + dem." }, question: "Das Museum ist ___ Zentrum. (in+dem)", answer: "im" },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «die Sehenswürdigkeit»؟", fr: "Que signifie « die Sehenswürdigkeit » ?", en: "What does “die Sehenswürdigkeit” mean?" }, question: "die Sehenswürdigkeit", options: ["معلَم سياحي / un site touristique / a sight", "السكّان / l'habitant / the inhabitant", "الجسر / le pont / the bridge"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A1.2 · Lektion 14 — „Vor dem Kaufhaus nach rechts.“ (Wege beschreiben)*/
/* Grammatik: Ort-Präpositionen + Dativ · Wegbeschreibung · Imperativ Sie */
/* ===================================================================== */

const L14: LessonContent = {
  lernziele: [
    { ar: "السؤال عن الطريق وفهم الاتجاهات.", fr: "Demander son chemin et comprendre les indications.", en: "Ask for and understand directions." },
    { ar: "تسمية الأماكن في المدينة.", fr: "Nommer les lieux de la ville.", en: "Name places in town." },
    { ar: "استعمال حروف الجرّ المكانية مع Dativ (Wo?).", fr: "Utiliser les prépositions de lieu + datif (Wo ?).", en: "Use place prepositions + dative (Wo?)." },
    { ar: "إعطاء الاتجاهات بصيغة الأمر (Sie).", fr: "Donner des directions à l'impératif (Sie).", en: "Give directions in the imperative (Sie)." },
  ],
  wortschatz: [
    { de: "Kaufhaus", article: "das", plural: "Kaufhäuser", tr: { ar: "المتجر الكبير", fr: "le grand magasin", en: "the department store" }, example: { de: "Vor dem Kaufhaus nach rechts.", ar: "أمام المتجر إلى اليمين.", fr: "Devant le grand magasin, à droite.", en: "In front of the department store, to the right." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Apotheke", article: "die", plural: "Apotheken", tr: { ar: "الصيدلية", fr: "la pharmacie", en: "the pharmacy" }, example: { de: "Wo ist die Apotheke?", ar: "أين الصيدلية؟", fr: "Où est la pharmacie ?", en: "Where is the pharmacy?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Bank", article: "die", plural: "Banken", tr: { ar: "المصرف / البنك", fr: "la banque", en: "the bank" }, example: { de: "Die Bank ist neben der Post.", ar: "البنك بجانب البريد.", fr: "La banque est à côté de la poste.", en: "The bank is next to the post office." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Post", article: "die", plural: "Postämter", tr: { ar: "مكتب البريد", fr: "la poste", en: "the post office" }, example: { de: "Ich gehe zur Post.", ar: "أذهب إلى البريد.", fr: "Je vais à la poste.", en: "I'm going to the post office." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Rathaus", article: "das", plural: "Rathäuser", tr: { ar: "دار البلدية", fr: "la mairie", en: "the town hall" }, example: { de: "Das Rathaus ist am Platz.", ar: "دار البلدية في الساحة.", fr: "La mairie est sur la place.", en: "The town hall is on the square." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Bäckerei", article: "die", plural: "Bäckereien", tr: { ar: "المخبز", fr: "la boulangerie", en: "the bakery" }, example: { de: "Die Bäckerei ist gegenüber der Schule.", ar: "المخبز مقابل المدرسة.", fr: "La boulangerie est en face de l'école.", en: "The bakery is opposite the school." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Straße", article: "die", plural: "Straßen", tr: { ar: "الشارع", fr: "la rue", en: "the street" }, example: { de: "Gehen Sie die Straße geradeaus.", ar: "امشِ في الشارع مباشرةً.", fr: "Continuez tout droit dans la rue.", en: "Go straight along the street." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Ecke", article: "die", plural: "Ecken", tr: { ar: "الزاوية", fr: "le coin", en: "the corner" }, example: { de: "Das Café ist an der Ecke.", ar: "المقهى عند الزاوية.", fr: "Le café est au coin.", en: "The café is on the corner." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Ampel", article: "die", plural: "Ampeln", tr: { ar: "إشارة المرور", fr: "le feu tricolore", en: "the traffic light" }, example: { de: "Bei der Ampel links.", ar: "عند الإشارة يساراً.", fr: "Au feu, à gauche.", en: "At the traffic light, left." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kreuzung", article: "die", plural: "Kreuzungen", tr: { ar: "التقاطع", fr: "le carrefour", en: "the crossroads" }, example: { de: "An der Kreuzung rechts.", ar: "عند التقاطع يميناً.", fr: "Au carrefour, à droite.", en: "At the crossroads, right." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Platz", article: "der", plural: "Plätze", tr: { ar: "الساحة", fr: "la place", en: "the square" }, example: { de: "Der Markt ist auf dem Platz.", ar: "السوق في الساحة.", fr: "Le marché est sur la place.", en: "The market is on the square." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "links", tr: { ar: "يسار", fr: "à gauche", en: "left" }, example: { de: "Gehen Sie nach links.", ar: "اتّجه يساراً.", fr: "Allez à gauche.", en: "Go left." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "rechts", tr: { ar: "يمين", fr: "à droite", en: "right" }, example: { de: "Die Bank ist rechts.", ar: "البنك على اليمين.", fr: "La banque est à droite.", en: "The bank is on the right." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "geradeaus", tr: { ar: "مباشرةً / إلى الأمام", fr: "tout droit", en: "straight ahead" }, example: { de: "Gehen Sie geradeaus.", ar: "امشِ إلى الأمام.", fr: "Allez tout droit.", en: "Go straight ahead." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "neben", tr: { ar: "بجانب", fr: "à côté de", en: "next to" }, example: { de: "Die Post ist neben der Bank.", ar: "البريد بجانب البنك.", fr: "La poste est à côté de la banque.", en: "The post office is next to the bank." }, category: { ar: "حرف جرّ", fr: "préposition", en: "preposition" } },
    { de: "zwischen", tr: { ar: "بين", fr: "entre", en: "between" }, example: { de: "Das Café ist zwischen der Bank und der Post.", ar: "المقهى بين البنك والبريد.", fr: "Le café est entre la banque et la poste.", en: "The café is between the bank and the post office." }, category: { ar: "حرف جرّ", fr: "préposition", en: "preposition" } },
    { de: "gegenüber", tr: { ar: "مقابل", fr: "en face de", en: "opposite" }, example: { de: "Die Schule ist gegenüber dem Park.", ar: "المدرسة مقابل الحديقة.", fr: "L'école est en face du parc.", en: "The school is opposite the park." }, category: { ar: "حرف جرّ", fr: "préposition", en: "preposition" } },
    { de: "vor", tr: { ar: "أمام", fr: "devant", en: "in front of" }, example: { de: "Vor dem Kaufhaus ist eine Bushaltestelle.", ar: "أمام المتجر موقف حافلات.", fr: "Devant le grand magasin, il y a un arrêt de bus.", en: "In front of the department store there's a bus stop." }, category: { ar: "حرف جرّ", fr: "préposition", en: "preposition" } },
    { de: "abbiegen", tr: { ar: "ينعطف", fr: "tourner", en: "to turn" }, example: { de: "Biegen Sie links ab.", ar: "انعطف يساراً.", fr: "Tournez à gauche.", en: "Turn left." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "nah", tr: { ar: "قريب", fr: "proche", en: "near" }, example: { de: "Die Apotheke ist ganz nah.", ar: "الصيدلية قريبة جدّاً.", fr: "La pharmacie est tout près.", en: "The pharmacy is very near." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "weit", tr: { ar: "بعيد", fr: "loin", en: "far" }, example: { de: "Ist es weit?", ar: "هل هو بعيد؟", fr: "Est-ce loin ?", en: "Is it far?" }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "der Weg", tr: { ar: "الطريق", fr: "le chemin", en: "the way" }, example: { de: "Wie ist der Weg zum Bahnhof?", ar: "ما الطريق إلى المحطّة؟", fr: "Quel est le chemin vers la gare ?", en: "What's the way to the station?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Entschuldigung", article: "die", plural: "Entschuldigungen", tr: { ar: "عذراً / المعذرة", fr: "excusez-moi / pardon", en: "excuse me / sorry" }, example: { de: "Entschuldigung, wo ist die Bank?", ar: "عذراً، أين البنك؟", fr: "Excusez-moi, où est la banque ?", en: "Excuse me, where is the bank?" }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
  ],
  grammatik: [
    {
      title: { ar: "حروف الجرّ المكانية مع Dativ (Wo?)", fr: "Prépositions de lieu + datif (Wo ?)", en: "Place prepositions + dative (Wo?)" },
      explanation: {
        ar: "للسؤال عن الموقع (Wo?) نستعمل حروف الجرّ مع حالة الجرّ Dativ: vor, neben, zwischen, gegenüber, an, in, auf, hinter. أداة الجرّ: dem (مذكّر/محايد)، der (مؤنّث). أحياناً تندمج: an+dem=am، in+dem=im.",
        fr: "Pour la position (Wo ?), on utilise les prépositions + datif : vor, neben, zwischen, gegenüber, an, in, auf, hinter. Article : dem (masc./neutre), der (fém.). Contractions : an+dem=am, in+dem=im.",
        en: "For position (Wo?), use prepositions + dative: vor, neben, zwischen, gegenüber, an, in, auf, hinter. Article: dem (masc./neuter), der (fem.). Contractions: an+dem=am, in+dem=im.",
      },
      table: {
        headers: ["Präposition", "+ Dativ"],
        rows: [
          ["vor", "vor dem Kaufhaus"],
          ["neben", "neben der Bank"],
          ["an", "an der Ecke (an+der)"],
          ["gegenüber", "gegenüber dem Rathaus"],
        ],
      },
      examples: [
        { de: "Vor dem Kaufhaus nach rechts.", ar: "أمام المتجر إلى اليمين.", fr: "Devant le grand magasin, à droite.", en: "In front of the department store, to the right." },
        { de: "Das Café ist an der Ecke.", ar: "المقهى عند الزاوية.", fr: "Le café est au coin.", en: "The café is on the corner." },
      ],
      mistakes: [
        { wrong: "vor das Kaufhaus (Position)", right: "vor dem Kaufhaus", note: { ar: "للموقع (Wo?) نستعمل Dativ: dem.", fr: "Pour la position (Wo ?), datif : dem.", en: "For position (Wo?) use dative: dem." } },
      ],
    },
    {
      title: { ar: "وصف الطريق (links/rechts/geradeaus + abbiegen)", fr: "Décrire le chemin (links/rechts/geradeaus + abbiegen)", en: "Describing the route" },
      explanation: {
        ar: "لوصف الاتجاه: geradeaus (للأمام)، nach links/rechts (يساراً/يميناً)، abbiegen (ينعطف، فعل منفصل: biegen … ab). نحدّد النقطة بـ an der Ampel / vor dem Kaufhaus.",
        fr: "Pour indiquer : geradeaus (tout droit), nach links/rechts, abbiegen (tourner, séparable : biegen … ab). On repère avec an der Ampel / vor dem Kaufhaus.",
        en: "To indicate direction: geradeaus (straight), nach links/rechts, abbiegen (to turn, separable: biegen … ab). Reference points: an der Ampel / vor dem Kaufhaus.",
      },
      examples: [
        { de: "Gehen Sie geradeaus und biegen Sie an der Ampel links ab.", ar: "امشِ للأمام وانعطف عند الإشارة يساراً.", fr: "Allez tout droit et tournez à gauche au feu.", en: "Go straight and turn left at the traffic light." },
        { de: "Vor dem Kaufhaus nach rechts, dann geradeaus.", ar: "أمام المتجر يميناً، ثمّ إلى الأمام.", fr: "Devant le grand magasin à droite, puis tout droit.", en: "In front of the department store turn right, then go straight." },
      ],
    },
    {
      title: { ar: "صيغة الأمر (Sie) لإعطاء الاتجاهات", fr: "L'impératif (Sie) pour les directions", en: "The imperative (Sie) for directions" },
      explanation: {
        ar: "مع «Sie» نكوّن الأمر بوضع الفعل أوّلاً + Sie: «Gehen Sie …!»، «Biegen Sie … ab!»، «Nehmen Sie die erste Straße!».",
        fr: "Avec « Sie », l'impératif = verbe en tête + Sie : « Gehen Sie … ! », « Biegen Sie … ab ! », « Nehmen Sie la première rue ! ».",
        en: "With “Sie”, the imperative = verb first + Sie: “Gehen Sie …!”, “Biegen Sie … ab!”, “Nehmen Sie die erste Straße!”.",
      },
      examples: [
        { de: "Gehen Sie geradeaus!", ar: "امشِ للأمام!", fr: "Allez tout droit !", en: "Go straight ahead!" },
        { de: "Nehmen Sie die zweite Straße links.", ar: "خذ الشارع الثاني يساراً.", fr: "Prenez la deuxième rue à gauche.", en: "Take the second street on the left." },
      ],
      mistakes: [
        { wrong: "Sie gehen geradeaus! (als Befehl)", right: "Gehen Sie geradeaus!", note: { ar: "في الأمر يأتي الفعل أوّلاً.", fr: "À l'impératif, le verbe est en tête.", en: "In the imperative the verb comes first." } },
      ],
    },
  ],
  redemittel: [
    { de: "Entschuldigung, wo ist …?", tr: { ar: "عذراً، أين …؟", fr: "Excusez-moi, où est … ?", en: "Excuse me, where is …?" } },
    { de: "Wie komme ich zum/zur …?", tr: { ar: "كيف أصل إلى …؟", fr: "Comment aller à … ?", en: "How do I get to …?" } },
    { de: "Gehen Sie geradeaus / nach links / nach rechts.", tr: { ar: "امشِ للأمام / يساراً / يميناً.", fr: "Allez tout droit / à gauche / à droite.", en: "Go straight / left / right." } },
    { de: "Biegen Sie an der Ampel ab.", tr: { ar: "انعطف عند الإشارة.", fr: "Tournez au feu.", en: "Turn at the traffic light." } },
    { de: "Es ist vor / neben / gegenüber / zwischen …", tr: { ar: "إنه أمام / بجانب / مقابل / بين …", fr: "C'est devant / à côté de / en face de / entre …", en: "It's in front of / next to / opposite / between …" } },
    { de: "Ist es weit? – Nein, ganz nah.", tr: { ar: "هل هو بعيد؟ – لا، قريب جدّاً.", fr: "Est-ce loin ? – Non, tout près.", en: "Is it far? – No, very near." } },
  ],
  dialog: [
    { speaker: "Tourist", de: "Entschuldigung, wo ist die Apotheke?", tr: { ar: "عذراً، أين الصيدلية؟", fr: "Excusez-moi, où est la pharmacie ?", en: "Excuse me, where is the pharmacy?" } },
    { speaker: "Frau", de: "Gehen Sie geradeaus bis zum Kaufhaus.", tr: { ar: "امشِ للأمام حتى المتجر.", fr: "Allez tout droit jusqu'au grand magasin.", en: "Go straight ahead to the department store." } },
    { speaker: "Tourist", de: "Und dann?", tr: { ar: "ثمّ؟", fr: "Et ensuite ?", en: "And then?" } },
    { speaker: "Frau", de: "Vor dem Kaufhaus nach rechts. Die Apotheke ist neben der Bank.", tr: { ar: "أمام المتجر يميناً. الصيدلية بجانب البنك.", fr: "Devant le grand magasin à droite. La pharmacie est à côté de la banque.", en: "In front of the department store turn right. The pharmacy is next to the bank." } },
    { speaker: "Tourist", de: "Ist es weit?", tr: { ar: "هل هو بعيد؟", fr: "Est-ce loin ?", en: "Is it far?" } },
    { speaker: "Frau", de: "Nein, ganz nah. Nur zwei Minuten.", tr: { ar: "لا، قريب جدّاً. دقيقتان فقط.", fr: "Non, tout près. Deux minutes seulement.", en: "No, very near. Only two minutes." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Mann", de: "Entschuldigung, wie komme ich zum Bahnhof?", tr: { ar: "عذراً، كيف أصل إلى المحطّة؟", fr: "Excusez-moi, comment aller à la gare ?", en: "Excuse me, how do I get to the station?" } },
      { speaker: "Passantin", de: "Gehen Sie hier geradeaus und an der Kreuzung links.", tr: { ar: "امشِ هنا للأمام وعند التقاطع يساراً.", fr: "Allez tout droit ici et à gauche au carrefour.", en: "Go straight here and left at the crossroads." } },
      { speaker: "Mann", de: "Ist der Bahnhof weit?", tr: { ar: "هل المحطّة بعيدة؟", fr: "La gare est-elle loin ?", en: "Is the station far?" } },
      { speaker: "Passantin", de: "Nein. Er ist gegenüber dem Park, neben dem Rathaus.", tr: { ar: "لا. إنها مقابل الحديقة، بجانب دار البلدية.", fr: "Non. Elle est en face du parc, à côté de la mairie.", en: "No. It's opposite the park, next to the town hall." } },
    ],
    questions: [
      { q: { de: "Wo muss der Mann links gehen?", ar: "أين يجب أن ينعطف الرجل يساراً؟", fr: "Où l'homme doit-il tourner à gauche ?", en: "Where must the man turn left?" }, a: { de: "An der Kreuzung.", ar: "عند التقاطع.", fr: "Au carrefour.", en: "At the crossroads." } },
      { q: { de: "Wo ist der Bahnhof?", ar: "أين المحطّة؟", fr: "Où est la gare ?", en: "Where is the station?" }, a: { de: "Gegenüber dem Park, neben dem Rathaus.", ar: "مقابل الحديقة، بجانب دار البلدية.", fr: "En face du parc, à côté de la mairie.", en: "Opposite the park, next to the town hall." } },
    ],
    speaking: [
      { de: "Fragen Sie nach dem Weg: „Wie komme ich zu …?“", ar: "اسأل عن الطريق: «كيف أصل إلى …؟»", fr: "Demandez le chemin : « Comment aller à … ? »", en: "Ask the way: “How do I get to …?”" },
      { de: "Erklären Sie den Weg mit Imperativ (Sie).", ar: "اشرح الطريق بصيغة الأمر (Sie).", fr: "Expliquez le chemin à l'impératif (Sie).", en: "Explain the route in the imperative (Sie)." },
    ],
  },
  lesenSchreiben: {
    text: "Liebe Sara, hier ist der Weg zu meiner Wohnung. Vom Bahnhof gehst du geradeaus bis zum Kaufhaus. Vor dem Kaufhaus gehst du nach rechts. Dann gehst du an der Bäckerei vorbei. Mein Haus ist neben dem Supermarkt, gegenüber dem Park. Es ist nicht weit, nur fünf Minuten. Bis bald!",
    textTr: {
      ar: "عزيزتي سارة، هذا الطريق إلى شقّتي. من المحطّة تمشين للأمام حتى المتجر. أمام المتجر تنعطفين يميناً. ثمّ تمرّين بجانب المخبز. بيتي بجانب السوبرماركت، مقابل الحديقة. ليس بعيداً، خمس دقائق فقط. إلى اللقاء!",
      fr: "Chère Sara, voici le chemin vers mon appartement. De la gare, tu vas tout droit jusqu'au grand magasin. Devant le grand magasin, tu tournes à droite. Ensuite, tu passes devant la boulangerie. Ma maison est à côté du supermarché, en face du parc. Ce n'est pas loin, cinq minutes seulement. À bientôt !",
      en: "Dear Sara, here's the way to my flat. From the station you go straight to the department store. In front of the department store you turn right. Then you pass the bakery. My house is next to the supermarket, opposite the park. It's not far, only five minutes. See you soon!",
    },
    questions: [
      { q: { de: "Wo geht Sara nach rechts?", ar: "أين تنعطف سارة يميناً؟", fr: "Où Sara tourne-t-elle à droite ?", en: "Where does Sara turn right?" }, a: { de: "Vor dem Kaufhaus.", ar: "أمام المتجر.", fr: "Devant le grand magasin.", en: "In front of the department store." } },
      { q: { de: "Wo ist das Haus?", ar: "أين البيت؟", fr: "Où est la maison ?", en: "Where is the house?" }, a: { de: "Neben dem Supermarkt, gegenüber dem Park.", ar: "بجانب السوبرماركت، مقابل الحديقة.", fr: "À côté du supermarché, en face du parc.", en: "Next to the supermarket, opposite the park." } },
    ],
    writingPrompt: { ar: "اكتب الطريق من المحطّة إلى بيتك بـ 4 جُمل (أمر Sie + حروف جرّ مكانية).", fr: "Écrivez le chemin de la gare à chez vous en 4 phrases (impératif Sie + prépositions de lieu).", en: "Write the way from the station to your home in 4 sentences (imperative Sie + place prepositions)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت أماكن المدينة، والسؤال عن الطريق، وحروف الجرّ المكانية مع Dativ (vor/neben/gegenüber)، وصيغة الأمر (Sie).",
      fr: "Vous avez appris les lieux de la ville, demander le chemin, les prépositions de lieu + datif (vor/neben/gegenüber) et l'impératif (Sie).",
      en: "You learned city places, asking for directions, place prepositions + dative (vor/neben/gegenüber), and the imperative (Sie).",
    },
    vocab: ["das Kaufhaus / die Apotheke", "die Ampel / die Kreuzung", "links / rechts / geradeaus", "vor / neben / gegenüber", "abbiegen"],
    grammar: [
      { ar: "الموقع Wo? + Dativ (dem/der)", fr: "position Wo ? + datif (dem/der)", en: "position Wo? + dative (dem/der)" },
      { ar: "an+dem=am، in+dem=im", fr: "an+dem=am, in+dem=im", en: "an+dem=am, in+dem=im" },
      { ar: "الأمر (Sie): الفعل أوّلاً", fr: "impératif (Sie) : verbe en tête", en: "imperative (Sie): verb first" },
    ],
    expressions: ["Wo ist …?", "Gehen Sie geradeaus.", "Vor dem Kaufhaus nach rechts."],
  },
  wiederholung: {
    overview: {
      ar: "راجع حروف الجرّ المكانية والأمر (Sie)، وتدرّب على السؤال عن الطريق وشرحه.",
      fr: "Révisez les prépositions de lieu et l'impératif (Sie) ; entraînez-vous à demander et expliquer le chemin.",
      en: "Review place prepositions and the imperative (Sie); practise asking for and explaining the way.",
    },
    points: [
      { de: "vor dem Kaufhaus / neben der Bank", ar: "الموقع مع Dativ.", fr: "position au datif.", en: "position in the dative." },
      { de: "Gehen Sie geradeaus, biegen Sie links ab.", ar: "الأمر + الفعل المنفصل.", fr: "impératif + verbe séparable.", en: "imperative + separable verb." },
      { de: "an der Ampel / an der Kreuzung", ar: "نقاط مرجعية للطريق.", fr: "points de repère.", en: "reference points." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر أداة Dativ الصحيحة (محايد).", fr: "Choisissez le datif correct (neutre).", en: "Choose the correct dative (neuter)." }, question: "vor ___ Kaufhaus", options: ["dem", "das", "der"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "كوّن الأمر (Sie) من gehen.", fr: "Formez l'impératif (Sie) de gehen.", en: "Form the imperative (Sie) of gehen." }, question: "___ Sie geradeaus!", answer: "Gehen" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق المكان مع ترجمته.", fr: "Associez le lieu à sa traduction.", en: "Match the place to its translation." },
      pairs: [
        { de: "das Kaufhaus", tr: { ar: "المتجر الكبير", fr: "le grand magasin", en: "the department store" } },
        { de: "die Bäckerei", tr: { ar: "المخبز", fr: "la boulangerie", en: "the bakery" } },
        { de: "das Rathaus", tr: { ar: "دار البلدية", fr: "la mairie", en: "the town hall" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "ما عكس «links»؟", fr: "Quel est le contraire de « links » ?", en: "What's the opposite of “links”?" }, question: "links ↔", options: ["rechts", "geradeaus", "weit"], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر Dativ الصحيح (مذكّر/محايد).", fr: "Choisissez le datif (masc./neutre).", en: "Choose the dative (masc./neuter)." }, question: "gegenüber ___ Park", options: ["dem", "der", "den"], correct: 0 },
    { id: "t2", type: "fill", prompt: { ar: "كوّن الأمر (Sie) من abbiegen.", fr: "Impératif (Sie) de abbiegen.", en: "Imperative (Sie) of abbiegen." }, question: "___ Sie an der Ampel links ___!", answer: "Biegen … ab" },
    { id: "t3", type: "mcq", prompt: { ar: "أيّ حرف جرّ يعني «أمام»؟", fr: "Quelle préposition = « devant » ?", en: "Which preposition = “in front of”?" }, question: "___ dem Kaufhaus", options: ["vor", "neben", "gegenüber"], correct: 0 },
    { id: "t4", type: "fill", prompt: { ar: "ادمج in + dem.", fr: "Contractez in + dem.", en: "Contract in + dem." }, question: "Die Apotheke ist ___ Zentrum. (in+dem)", answer: "im" },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «geradeaus»؟", fr: "Que signifie « geradeaus » ?", en: "What does “geradeaus” mean?" }, question: "geradeaus", options: ["إلى الأمام / tout droit / straight ahead", "يميناً / à droite / right", "بعيد / loin / far"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A1.2 · Lektion 15 — „Ich finde ihr Zimmer schön.“ (Wohnen)            */
/* Grammatik: Possessivartikel (Nom/Akk) · finden + Akk + Adj · es gibt   */
/* ===================================================================== */

const L15: LessonContent = {
  lernziele: [
    { ar: "وصف السكن والغرف وإبداء الرأي فيها.", fr: "Décrire un logement, ses pièces et donner son avis.", en: "Describe a home, its rooms and give an opinion." },
    { ar: "استعمال أدوات الملكية (mein, dein, sein, ihr …) في الرفع والنصب.", fr: "Utiliser les possessifs (mein, dein, sein, ihr …) au nominatif et à l'accusatif.", en: "Use possessives (mein, dein, sein, ihr …) in nominative and accusative." },
    { ar: "إبداء الرأي بـ finden + مفعول + صفة.", fr: "Donner un avis avec finden + COD + adjectif.", en: "Give an opinion with finden + object + adjective." },
    { ar: "التعبير عن الموجود بـ es gibt + النصب.", fr: "Exprimer l'existence avec es gibt + accusatif.", en: "Express existence with es gibt + accusative." },
  ],
  wortschatz: [
    { de: "Zimmer", article: "das", plural: "Zimmer", tr: { ar: "الغرفة", fr: "la pièce / la chambre", en: "the room" }, example: { de: "Ich finde ihr Zimmer schön.", ar: "أجد غرفتها جميلة.", fr: "Je trouve sa chambre belle.", en: "I find her room nice." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Wohnung", article: "die", plural: "Wohnungen", tr: { ar: "الشقّة", fr: "l'appartement", en: "the flat" }, example: { de: "Meine Wohnung ist klein.", ar: "شقّتي صغيرة.", fr: "Mon appartement est petit.", en: "My flat is small." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Schlafzimmer", article: "das", plural: "Schlafzimmer", tr: { ar: "غرفة النوم", fr: "la chambre", en: "the bedroom" }, example: { de: "Sein Schlafzimmer ist ruhig.", ar: "غرفة نومه هادئة.", fr: "Sa chambre est calme.", en: "His bedroom is quiet." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Wohnzimmer", article: "das", plural: "Wohnzimmer", tr: { ar: "غرفة الجلوس", fr: "le salon", en: "the living room" }, example: { de: "Unser Wohnzimmer ist groß.", ar: "غرفة جلوسنا كبيرة.", fr: "Notre salon est grand.", en: "Our living room is big." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Küche", article: "die", plural: "Küchen", tr: { ar: "المطبخ", fr: "la cuisine", en: "the kitchen" }, example: { de: "Ihre Küche ist modern.", ar: "مطبخها عصري.", fr: "Sa cuisine est moderne.", en: "Her kitchen is modern." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Bad", article: "das", plural: "Bäder", tr: { ar: "الحمّام", fr: "la salle de bain", en: "the bathroom" }, example: { de: "Das Bad ist neu.", ar: "الحمّام جديد.", fr: "La salle de bain est neuve.", en: "The bathroom is new." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Balkon", article: "der", plural: "Balkone", tr: { ar: "الشرفة", fr: "le balcon", en: "the balcony" }, example: { de: "Es gibt einen Balkon.", ar: "هناك شرفة.", fr: "Il y a un balcon.", en: "There is a balcony." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Möbel", article: "die", plural: "Möbel", tr: { ar: "الأثاث", fr: "les meubles", en: "the furniture" }, example: { de: "Die Möbel sind schön.", ar: "الأثاث جميل.", fr: "Les meubles sont beaux.", en: "The furniture is nice." }, category: { ar: "اسم (جمع)", fr: "nom (pluriel)", en: "noun (plural)" } },
    { de: "Sofa", article: "das", plural: "Sofas", tr: { ar: "الأريكة", fr: "le canapé", en: "the sofa" }, example: { de: "Ihr Sofa ist bequem.", ar: "أريكتها مريحة.", fr: "Son canapé est confortable.", en: "Her sofa is comfortable." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Schrank", article: "der", plural: "Schränke", tr: { ar: "الخزانة", fr: "l'armoire", en: "the wardrobe / cupboard" }, example: { de: "Der Schrank ist groß.", ar: "الخزانة كبيرة.", fr: "L'armoire est grande.", en: "The wardrobe is big." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Miete", article: "die", plural: "Mieten", tr: { ar: "الإيجار", fr: "le loyer", en: "the rent" }, example: { de: "Die Miete ist nicht hoch.", ar: "الإيجار ليس مرتفعاً.", fr: "Le loyer n'est pas élevé.", en: "The rent is not high." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "finden", tr: { ar: "يجد / يرى (رأياً)", fr: "trouver (avis)", en: "to find (opinion)" }, example: { de: "Ich finde die Wohnung schön.", ar: "أجد الشقّة جميلة.", fr: "Je trouve l'appartement beau.", en: "I find the flat nice." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "es gibt", tr: { ar: "يوجد / هناك", fr: "il y a", en: "there is / are" }, example: { de: "Es gibt einen Balkon und eine Küche.", ar: "هناك شرفة ومطبخ.", fr: "Il y a un balcon et une cuisine.", en: "There is a balcony and a kitchen." }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "hell", tr: { ar: "مضيء", fr: "clair / lumineux", en: "bright" }, example: { de: "Das Zimmer ist hell.", ar: "الغرفة مضيئة.", fr: "La pièce est lumineuse.", en: "The room is bright." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "dunkel", tr: { ar: "مظلم", fr: "sombre", en: "dark" }, example: { de: "Der Flur ist dunkel.", ar: "الممرّ مظلم.", fr: "Le couloir est sombre.", en: "The hallway is dark." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "gemütlich", tr: { ar: "مريح / دافئ الأجواء", fr: "confortable / cosy", en: "cosy" }, example: { de: "Das Wohnzimmer ist gemütlich.", ar: "غرفة الجلوس مريحة الأجواء.", fr: "Le salon est cosy.", en: "The living room is cosy." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "praktisch", tr: { ar: "عملي", fr: "pratique", en: "practical" }, example: { de: "Die Küche ist praktisch.", ar: "المطبخ عملي.", fr: "La cuisine est pratique.", en: "The kitchen is practical." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "teuer", tr: { ar: "غالٍ", fr: "cher", en: "expensive" }, example: { de: "Die Wohnung ist zu teuer.", ar: "الشقّة غالية جدّاً.", fr: "L'appartement est trop cher.", en: "The flat is too expensive." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "ruhig", tr: { ar: "هادئ", fr: "calme", en: "quiet" }, example: { de: "Mein Zimmer ist ruhig.", ar: "غرفتي هادئة.", fr: "Ma chambre est calme.", en: "My room is quiet." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "ihr (Possessiv)", tr: { ar: "ـها (ملكية المؤنّث)", fr: "son/sa (à elle)", en: "her" }, example: { de: "Ich finde ihr Zimmer schön.", ar: "أجد غرفتها جميلة.", fr: "Je trouve sa chambre belle.", en: "I find her room nice." }, category: { ar: "أداة ملكية", fr: "possessif", en: "possessive" } },
    { de: "mein (Possessiv)", tr: { ar: "ـي (ملكيتي)", fr: "mon/ma", en: "my" }, example: { de: "Das ist mein Sofa.", ar: "هذه أريكتي.", fr: "C'est mon canapé.", en: "This is my sofa." }, category: { ar: "أداة ملكية", fr: "possessif", en: "possessive" } },
    { de: "umziehen", tr: { ar: "ينتقل (سكناً)", fr: "déménager", en: "to move (house)" }, example: { de: "Wir ziehen im Mai um.", ar: "ننتقل في مايو.", fr: "Nous déménageons en mai.", en: "We're moving in May." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
  ],
  grammatik: [
    {
      title: { ar: "أدوات الملكية في الرفع والنصب", fr: "Les possessifs au nominatif et à l'accusatif", en: "Possessives in nominative and accusative" },
      explanation: {
        ar: "أدوات الملكية: mein, dein, sein (له), ihr (لها), unser, euer, ihr/Ihr. تأخذ نهايات مثل ein/kein: المذكّر في النصب يأخذ -en (meinen), المؤنّث والمحايد بلا نهاية في الرفع/النصب (meine / mein). مثال: «ihr Zimmer» (محايد، بلا نهاية).",
        fr: "Possessifs : mein, dein, sein, ihr (à elle), unser, euer, ihr/Ihr. Terminaisons comme ein/kein : masculin à l'accusatif en -en (meinen) ; féminin et neutre sans terminaison au nom./acc. (meine / mein). Ex. : « ihr Zimmer » (neutre, sans terminaison).",
        en: "Possessives: mein, dein, sein, ihr (her), unser, euer, ihr/Ihr. Endings like ein/kein: masculine accusative takes -en (meinen); feminine and neuter take no ending in nom./acc. (meine / mein). E.g.: “ihr Zimmer” (neuter, no ending).",
      },
      table: {
        headers: ["Genus", "Nominativ", "Akkusativ"],
        rows: [
          ["maskulin", "mein Schrank", "meinen Schrank"],
          ["feminin", "ihre Küche", "ihre Küche"],
          ["neutrum", "ihr Zimmer", "ihr Zimmer"],
          ["Plural", "ihre Möbel", "ihre Möbel"],
        ],
      },
      examples: [
        { de: "Ich finde ihr Zimmer schön.", ar: "أجد غرفتها جميلة.", fr: "Je trouve sa chambre belle.", en: "I find her room nice." },
        { de: "Ich mag meinen Schrank nicht.", ar: "لا أحبّ خزانتي.", fr: "Je n'aime pas mon armoire.", en: "I don't like my wardrobe." },
      ],
      mistakes: [
        { wrong: "Ich finde ihren Zimmer schön.", right: "Ich finde ihr Zimmer schön.", note: { ar: "Zimmer محايد: بلا نهاية (ihr).", fr: "Zimmer est neutre : sans terminaison (ihr).", en: "Zimmer is neuter: no ending (ihr)." } },
      ],
    },
    {
      title: { ar: "إبداء الرأي: finden + مفعول + صفة", fr: "Donner un avis : finden + COD + adjectif", en: "Giving an opinion: finden + object + adjective" },
      explanation: {
        ar: "للتعبير عن الرأي نستعمل «finden» + مفعولاً في النصب + صفة: «Ich finde die Wohnung schön» / «Ich finde ihr Zimmer gemütlich». الصفة تبقى دون نهاية لأنها خبر.",
        fr: "Pour donner un avis, on utilise « finden » + COD à l'accusatif + adjectif : « Ich finde die Wohnung schön » / « Ich finde ihr Zimmer gemütlich ». L'adjectif reste invariable (attribut).",
        en: "To give an opinion use “finden” + accusative object + adjective: “Ich finde die Wohnung schön” / “Ich finde ihr Zimmer gemütlich”. The adjective stays uninflected (predicative).",
      },
      examples: [
        { de: "Wie findest du mein Wohnzimmer?", ar: "كيف ترى غرفة جلوسي؟", fr: "Comment trouves-tu mon salon ?", en: "How do you find my living room?" },
        { de: "Ich finde die Miete zu teuer.", ar: "أجد الإيجار غالياً جدّاً.", fr: "Je trouve le loyer trop cher.", en: "I find the rent too expensive." },
      ],
      mistakes: [
        { wrong: "Ich finde schön die Wohnung.", right: "Ich finde die Wohnung schön.", note: { ar: "الترتيب: finden + المفعول + الصفة.", fr: "Ordre : finden + COD + adjectif.", en: "Order: finden + object + adjective." } },
      ],
    },
    {
      title: { ar: "es gibt + حالة النصب", fr: "es gibt + accusatif", en: "es gibt + accusative" },
      explanation: {
        ar: "التعبير «es gibt» (يوجد/هناك) يتبعه دائماً مفعول به في حالة النصب: es gibt einen (مذكّر)، eine (مؤنّث)، ein (محايد). مثال: «Es gibt einen Balkon».",
        fr: "L'expression « es gibt » (il y a) est toujours suivie d'un COD à l'accusatif : es gibt einen (masc.), eine (fém.), ein (neutre). Ex. : « Es gibt einen Balkon ».",
        en: "The phrase “es gibt” (there is/are) is always followed by an accusative object: es gibt einen (masc.), eine (fem.), ein (neuter). E.g.: “Es gibt einen Balkon”.",
      },
      table: {
        headers: ["Genus", "es gibt + Akkusativ"],
        rows: [
          ["maskulin", "es gibt einen Balkon"],
          ["feminin", "es gibt eine Küche"],
          ["neutrum", "es gibt ein Bad"],
        ],
      },
      examples: [
        { de: "In der Wohnung gibt es zwei Zimmer.", ar: "في الشقّة غرفتان.", fr: "Dans l'appartement, il y a deux pièces.", en: "In the flat there are two rooms." },
        { de: "Gibt es einen Balkon?", ar: "هل يوجد شرفة؟", fr: "Y a-t-il un balcon ?", en: "Is there a balcony?" },
      ],
      mistakes: [
        { wrong: "Es gibt ein Balkon.", right: "Es gibt einen Balkon.", note: { ar: "المذكّر في النصب: einen.", fr: "Masculin à l'accusatif : einen.", en: "Masculine in accusative: einen." } },
      ],
    },
  ],
  redemittel: [
    { de: "Wie findest du …?", tr: { ar: "كيف ترى …؟", fr: "Comment trouves-tu … ?", en: "How do you find …?" } },
    { de: "Ich finde … schön / gemütlich / praktisch.", tr: { ar: "أجد … جميلاً / مريحاً / عملياً.", fr: "Je trouve … beau / cosy / pratique.", en: "I find … nice / cosy / practical." } },
    { de: "Es gibt einen/eine/ein …", tr: { ar: "يوجد …", fr: "Il y a un/une …", en: "There is a …" } },
    { de: "Das ist mein / dein / ihr …", tr: { ar: "هذا … لي / لك / لها", fr: "C'est mon / ton / son …", en: "This is my / your / her …" } },
    { de: "Die Wohnung hat … Zimmer.", tr: { ar: "الشقّة فيها … غرف.", fr: "L'appartement a … pièces.", en: "The flat has … rooms." } },
    { de: "Die Miete ist (zu) hoch / günstig.", tr: { ar: "الإيجار (مرتفع جدّاً) / مناسب.", fr: "Le loyer est (trop) élevé / avantageux.", en: "The rent is (too) high / cheap." } },
  ],
  dialog: [
    { speaker: "Lili", de: "Das ist meine neue Wohnung. Wie findest du sie?", tr: { ar: "هذه شقّتي الجديدة. كيف ترينها؟", fr: "C'est mon nouvel appartement. Comment le trouves-tu ?", en: "This is my new flat. How do you find it?" } },
    { speaker: "Max", de: "Ich finde sie schön! Gibt es auch einen Balkon?", tr: { ar: "أجدها جميلة! هل فيها شرفة أيضاً؟", fr: "Je la trouve belle ! Y a-t-il aussi un balcon ?", en: "I find it nice! Is there a balcony too?" } },
    { speaker: "Lili", de: "Ja, es gibt einen Balkon und eine große Küche.", tr: { ar: "نعم، هناك شرفة ومطبخ كبير.", fr: "Oui, il y a un balcon et une grande cuisine.", en: "Yes, there's a balcony and a big kitchen." } },
    { speaker: "Max", de: "Und dein Schlafzimmer? Ist es ruhig?", tr: { ar: "وغرفة نومك؟ هل هي هادئة؟", fr: "Et ta chambre ? Est-elle calme ?", en: "And your bedroom? Is it quiet?" } },
    { speaker: "Lili", de: "Ja, mein Schlafzimmer ist ruhig und hell. Nur die Miete finde ich zu teuer.", tr: { ar: "نعم، غرفة نومي هادئة ومضيئة. لكنّي أجد الإيجار غالياً جدّاً فقط.", fr: "Oui, ma chambre est calme et lumineuse. Je trouve seulement le loyer trop cher.", en: "Yes, my bedroom is quiet and bright. I only find the rent too expensive." } },
    { speaker: "Max", de: "Trotzdem: Ich finde deine Wohnung toll!", tr: { ar: "مع ذلك: أجد شقّتك رائعة!", fr: "Quand même : je trouve ton appartement génial !", en: "Still: I find your flat great!" } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Vermieterin", de: "Hier ist die Wohnung. Es gibt zwei Zimmer und ein Bad.", tr: { ar: "هذه هي الشقّة. فيها غرفتان وحمّام.", fr: "Voici l'appartement. Il y a deux pièces et une salle de bain.", en: "Here's the flat. There are two rooms and a bathroom." } },
      { speaker: "Interessent", de: "Ich finde das Wohnzimmer sehr gemütlich. Ist die Küche neu?", tr: { ar: "أجد غرفة الجلوس مريحة جدّاً. هل المطبخ جديد؟", fr: "Je trouve le salon très cosy. La cuisine est-elle neuve ?", en: "I find the living room very cosy. Is the kitchen new?" } },
      { speaker: "Vermieterin", de: "Ja, und ihre Möbel bleiben in der Wohnung.", tr: { ar: "نعم، وأثاثها يبقى في الشقّة.", fr: "Oui, et ses meubles restent dans l'appartement.", en: "Yes, and her furniture stays in the flat." } },
      { speaker: "Interessent", de: "Super. Ich finde die Wohnung perfekt für mich.", tr: { ar: "رائع. أجد الشقّة مثالية لي.", fr: "Super. Je trouve l'appartement parfait pour moi.", en: "Great. I find the flat perfect for me." } },
    ],
    questions: [
      { q: { de: "Wie findet der Interessent das Wohnzimmer?", ar: "كيف يجد المهتمّ غرفة الجلوس؟", fr: "Comment l'intéressé trouve-t-il le salon ?", en: "How does the prospect find the living room?" }, a: { de: "Sehr gemütlich.", ar: "مريحة جدّاً.", fr: "Très cosy.", en: "Very cosy." } },
      { q: { de: "Was bleibt in der Wohnung?", ar: "ماذا يبقى في الشقّة؟", fr: "Qu'est-ce qui reste dans l'appartement ?", en: "What stays in the flat?" }, a: { de: "Die Möbel.", ar: "الأثاث.", fr: "Les meubles.", en: "The furniture." } },
    ],
    speaking: [
      { de: "Beschreiben Sie Ihre Wohnung mit „Es gibt …“ und „Ich finde … schön“.", ar: "صِف شقّتك بـ «يوجد …» و«أجد … جميلاً».", fr: "Décrivez votre logement avec « Il y a … » et « Je trouve … beau ».", en: "Describe your flat with “There is …” and “I find … nice”." },
      { de: "Fragen Sie: „Wie findest du mein Zimmer?“", ar: "اسأل: «كيف ترى غرفتي؟»", fr: "Demandez : « Comment trouves-tu ma chambre ? »", en: "Ask: “How do you find my room?”" },
    ],
  },
  lesenSchreiben: {
    text: "Das ist meine neue Wohnung und ich finde sie wirklich schön. Es gibt zwei Zimmer, eine kleine Küche und ein helles Bad. Mein Schlafzimmer ist ruhig, aber mein Wohnzimmer finde ich am schönsten: Es ist gemütlich und hat ein großes Sofa. Meine Freundin Lena findet ihr Zimmer bei ihren Eltern zu dunkel, deshalb besucht sie mich oft. Nur die Miete finde ich ein bisschen zu teuer.",
    textTr: {
      ar: "هذه شقّتي الجديدة وأجدها جميلة حقّاً. فيها غرفتان، مطبخ صغير، وحمّام مضيء. غرفة نومي هادئة، لكنّي أجد غرفة جلوسي الأجمل: إنها مريحة وفيها أريكة كبيرة. صديقتي لينا تجد غرفتها عند والديها مظلمة جدّاً، لذلك تزورني كثيراً. فقط الإيجار أجده غالياً بعض الشيء.",
      fr: "C'est mon nouvel appartement et je le trouve vraiment beau. Il y a deux pièces, une petite cuisine et une salle de bain lumineuse. Ma chambre est calme, mais c'est mon salon que je trouve le plus beau : il est cosy et a un grand canapé. Mon amie Lena trouve sa chambre chez ses parents trop sombre, c'est pourquoi elle me rend souvent visite. Je trouve seulement le loyer un peu trop cher.",
      en: "This is my new flat and I really find it beautiful. There are two rooms, a small kitchen and a bright bathroom. My bedroom is quiet, but I find my living room the nicest: it's cosy and has a big sofa. My friend Lena finds her room at her parents' too dark, so she visits me often. I only find the rent a bit too expensive.",
    },
    questions: [
      { q: { de: "Welches Zimmer findet der Schreiber am schönsten?", ar: "أيّ غرفة يجدها الكاتب الأجمل؟", fr: "Quelle pièce l'auteur trouve-t-il la plus belle ?", en: "Which room does the writer find the nicest?" }, a: { de: "Das Wohnzimmer.", ar: "غرفة الجلوس.", fr: "Le salon.", en: "The living room." } },
      { q: { de: "Warum besucht Lena den Schreiber oft?", ar: "لماذا تزور لينا الكاتب كثيراً؟", fr: "Pourquoi Lena rend-elle souvent visite ?", en: "Why does Lena visit often?" }, a: { de: "Ihr Zimmer ist zu dunkel.", ar: "غرفتها مظلمة جدّاً.", fr: "Sa chambre est trop sombre.", en: "Her room is too dark." } },
    ],
    writingPrompt: { ar: "اكتب 5 جُمل عن سكنك: استعمل أدوات الملكية وes gibt وfinden + صفة.", fr: "Écrivez 5 phrases sur votre logement : utilisez les possessifs, es gibt et finden + adjectif.", en: "Write 5 sentences about your home: use possessives, es gibt and finden + adjective." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت وصف السكن، وأدوات الملكية (رفع/نصب)، وإبداء الرأي بـ finden + صفة، وتعبير es gibt + النصب.",
      fr: "Vous avez appris à décrire un logement, les possessifs (nom./acc.), l'avis avec finden + adjectif et es gibt + accusatif.",
      en: "You learned to describe a home, possessives (nom./acc.), opinions with finden + adjective, and es gibt + accusative.",
    },
    vocab: ["das Zimmer / die Wohnung", "die Küche / das Bad / der Balkon", "die Möbel / das Sofa / der Schrank", "mein / dein / ihr", "finden + Adjektiv"],
    grammar: [
      { ar: "أدوات الملكية: mein/dein/sein/ihr (رفع/نصب)", fr: "possessifs : mein/dein/sein/ihr (nom./acc.)", en: "possessives: mein/dein/sein/ihr (nom./acc.)" },
      { ar: "finden + مفعول (نصب) + صفة", fr: "finden + COD (accusatif) + adjectif", en: "finden + object (accusative) + adjective" },
      { ar: "es gibt + Akkusativ (einen/eine/ein)", fr: "es gibt + accusatif (einen/eine/ein)", en: "es gibt + accusative (einen/eine/ein)" },
    ],
    expressions: ["Wie findest du …?", "Ich finde ihr Zimmer schön.", "Es gibt einen Balkon."],
  },
  wiederholung: {
    overview: {
      ar: "راجع أدوات الملكية وfinden + صفة وes gibt، وتدرّب على وصف سكنك وإبداء رأيك.",
      fr: "Révisez les possessifs, finden + adjectif et es gibt ; décrivez votre logement et donnez votre avis.",
      en: "Review possessives, finden + adjective and es gibt; describe your home and give your opinion.",
    },
    points: [
      { de: "ihr Zimmer / meinen Schrank", ar: "نهايات أدوات الملكية.", fr: "terminaisons des possessifs.", en: "possessive endings." },
      { de: "Ich finde die Wohnung schön.", ar: "finden + مفعول + صفة.", fr: "finden + COD + adjectif.", en: "finden + object + adjective." },
      { de: "Es gibt einen Balkon.", ar: "es gibt مع النصب.", fr: "es gibt + accusatif.", en: "es gibt + accusative." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "fill", prompt: { ar: "أكمل بأداة الملكية (محايد، بلا نهاية).", fr: "Complétez avec le possessif (neutre, sans terminaison).", en: "Fill in the possessive (neuter, no ending)." }, question: "Ich finde ___ Zimmer schön. (sie → à elle)", answer: "ihr" },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر النصب للمذكّر.", fr: "Choisissez l'accusatif masculin.", en: "Choose the masculine accusative." }, question: "Ich mag ___ Schrank nicht. (mein)", options: ["meinen", "mein", "meine"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الكلمة مع ترجمتها.", fr: "Associez le mot à sa traduction.", en: "Match the word to its translation." },
      pairs: [
        { de: "das Sofa", tr: { ar: "الأريكة", fr: "le canapé", en: "the sofa" } },
        { de: "der Schrank", tr: { ar: "الخزانة", fr: "l'armoire", en: "the wardrobe" } },
        { de: "die Möbel", tr: { ar: "الأثاث", fr: "les meubles", en: "the furniture" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "أيّ ترتيب صحيح لإبداء الرأي؟", fr: "Quel ordre est correct pour l'avis ?", en: "Which order is correct for the opinion?" }, question: "richtig:", options: ["Ich finde die Wohnung schön.", "Ich finde schön die Wohnung.", "Ich schön die Wohnung finde."], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "أكمل بأداة الملكية «لها» (محايد).", fr: "Complétez avec le possessif « à elle » (neutre).", en: "Fill in the possessive “her” (neuter)." }, question: "Ich finde ___ Zimmer gemütlich.", answer: "ihr" },
    { id: "t2", type: "mcq", prompt: { ar: "اختر النصب للمذكّر.", fr: "Choisissez l'accusatif masculin.", en: "Choose the masculine accusative." }, question: "Es gibt ___ Balkon.", options: ["einen", "ein", "eine"], correct: 0 },
    { id: "t3", type: "mcq", prompt: { ar: "ما الجملة الصحيحة؟", fr: "Quelle phrase est correcte ?", en: "Which sentence is correct?" }, question: "richtig:", options: ["Wie findest du mein Wohnzimmer?", "Wie findest du mein Wohnzimmer schön?", "Wie du findest mein Wohnzimmer?"], correct: 0 },
    { id: "t4", type: "fill", prompt: { ar: "أكمل: es gibt + النصب (eine Küche).", fr: "Complétez : es gibt + accusatif (eine Küche).", en: "Fill in: es gibt + accusative (eine Küche)." }, question: "Es gibt ___ Küche.", answer: "eine" },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «gemütlich»؟", fr: "Que signifie « gemütlich » ?", en: "What does “gemütlich” mean?" }, question: "gemütlich", options: ["مريح الأجواء / cosy / cosy", "غالٍ / cher / expensive", "مظلم / sombre / dark"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A1.2 · Lektion 16 — „Wir haben hier ein Problem.“ (Termine)           */
/* Grammatik: Modalverben müssen/können · Datum/Ordinalzahlen · am/um/von…bis */
/* ===================================================================== */

const L16: LessonContent = {
  lernziele: [
    { ar: "تحديد موعد وتغييره والاعتذار عنه.", fr: "Prendre, déplacer et annuler un rendez-vous.", en: "Make, change and cancel an appointment." },
    { ar: "استعمال müssen/können للالتزامات والإمكانات.", fr: "Utiliser müssen/können pour l'obligation et la possibilité.", en: "Use müssen/können for obligation and possibility." },
    { ar: "قول التاريخ بالأرقام الترتيبية (der erste …).", fr: "Dire la date avec les ordinaux (der erste …).", en: "Say the date with ordinals (der erste …)." },
    { ar: "استعمال am / um / von … bis للوقت.", fr: "Utiliser am / um / von … bis pour le temps.", en: "Use am / um / von … bis for time." },
  ],
  wortschatz: [
    { de: "Termin", article: "der", plural: "Termine", tr: { ar: "الموعد", fr: "le rendez-vous", en: "the appointment" }, example: { de: "Ich habe einen Termin um 10 Uhr.", ar: "لديّ موعد الساعة 10.", fr: "J'ai un rendez-vous à 10 h.", en: "I have an appointment at 10." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Problem", article: "das", plural: "Probleme", tr: { ar: "المشكلة", fr: "le problème", en: "the problem" }, example: { de: "Wir haben hier ein Problem.", ar: "لدينا مشكلة هنا.", fr: "Nous avons un problème ici.", en: "We have a problem here." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Arzt", article: "der", plural: "Ärzte", tr: { ar: "الطبيب", fr: "le médecin", en: "the doctor" }, example: { de: "Ich gehe zum Arzt.", ar: "أذهب إلى الطبيب.", fr: "Je vais chez le médecin.", en: "I'm going to the doctor." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Praxis", article: "die", plural: "Praxen", tr: { ar: "العيادة", fr: "le cabinet", en: "the practice / surgery" }, example: { de: "Die Praxis ist am Montag geschlossen.", ar: "العيادة مغلقة يوم الاثنين.", fr: "Le cabinet est fermé le lundi.", en: "The practice is closed on Monday." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Woche", article: "die", plural: "Wochen", tr: { ar: "الأسبوع", fr: "la semaine", en: "the week" }, example: { de: "Nächste Woche habe ich Zeit.", ar: "الأسبوع القادم لديّ وقت.", fr: "La semaine prochaine, j'ai du temps.", en: "Next week I have time." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Uhrzeit", article: "die", plural: "Uhrzeiten", tr: { ar: "الوقت / الساعة", fr: "l'heure", en: "the time (of day)" }, example: { de: "Welche Uhrzeit passt dir?", ar: "أيّ وقت يناسبك؟", fr: "Quelle heure te convient ?", en: "What time suits you?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Verspätung", article: "die", plural: "Verspätungen", tr: { ar: "التأخّر", fr: "le retard", en: "the delay" }, example: { de: "Entschuldigung für die Verspätung.", ar: "أعتذر عن التأخّر.", fr: "Désolé pour le retard.", en: "Sorry for the delay." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "müssen", tr: { ar: "يجب أن", fr: "devoir", en: "must / to have to" }, example: { de: "Ich muss zum Zahnarzt.", ar: "يجب أن أذهب لطبيب الأسنان.", fr: "Je dois aller chez le dentiste.", en: "I have to go to the dentist." }, category: { ar: "فعل مساعد", fr: "verbe modal", en: "modal verb" } },
    { de: "können", tr: { ar: "يستطيع / يمكن", fr: "pouvoir", en: "can / to be able to" }, example: { de: "Können Sie am Dienstag?", ar: "هل تستطيع يوم الثلاثاء؟", fr: "Pouvez-vous mardi ?", en: "Can you on Tuesday?" }, category: { ar: "فعل مساعد", fr: "verbe modal", en: "modal verb" } },
    { de: "absagen", tr: { ar: "يلغي / يعتذر", fr: "annuler", en: "to cancel" }, example: { de: "Ich muss den Termin absagen.", ar: "يجب أن ألغي الموعد.", fr: "Je dois annuler le rendez-vous.", en: "I have to cancel the appointment." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "verschieben", tr: { ar: "يؤجّل", fr: "reporter", en: "to postpone" }, example: { de: "Können wir den Termin verschieben?", ar: "هل يمكننا تأجيل الموعد؟", fr: "Pouvons-nous reporter le rendez-vous ?", en: "Can we postpone the appointment?" }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "passen", tr: { ar: "يناسب", fr: "convenir", en: "to suit" }, example: { de: "Der Montag passt mir gut.", ar: "الاثنين يناسبني.", fr: "Lundi me convient bien.", en: "Monday suits me well." }, category: { ar: "فعل + Dativ", fr: "verbe + datif", en: "verb + dative" } },
    { de: "der Montag", tr: { ar: "الاثنين", fr: "lundi", en: "Monday" }, example: { de: "Am Montag arbeite ich.", ar: "يوم الاثنين أعمل.", fr: "Lundi, je travaille.", en: "On Monday I work." }, category: { ar: "يوم", fr: "jour", en: "day" } },
    { de: "der Dienstag", tr: { ar: "الثلاثاء", fr: "mardi", en: "Tuesday" }, example: { de: "Am Dienstag habe ich frei.", ar: "الثلاثاء عطلتي.", fr: "Mardi, je suis libre.", en: "On Tuesday I'm off." }, category: { ar: "يوم", fr: "jour", en: "day" } },
    { de: "der Mittwoch", tr: { ar: "الأربعاء", fr: "mercredi", en: "Wednesday" }, example: { de: "Der Mittwoch passt nicht.", ar: "الأربعاء لا يناسب.", fr: "Mercredi ne convient pas.", en: "Wednesday doesn't suit." }, category: { ar: "يوم", fr: "jour", en: "day" } },
    { de: "erste", tr: { ar: "الأوّل", fr: "premier", en: "first" }, example: { de: "Am ersten Mai.", ar: "في الأوّل من مايو.", fr: "Le premier mai.", en: "On the first of May." }, category: { ar: "عدد ترتيبي", fr: "ordinal", en: "ordinal" } },
    { de: "zweite", tr: { ar: "الثاني", fr: "deuxième", en: "second" }, example: { de: "Der zweite Termin ist besser.", ar: "الموعد الثاني أفضل.", fr: "Le deuxième rendez-vous est mieux.", en: "The second appointment is better." }, category: { ar: "عدد ترتيبي", fr: "ordinal", en: "ordinal" } },
    { de: "dritte", tr: { ar: "الثالث", fr: "troisième", en: "third" }, example: { de: "Am dritten März.", ar: "في الثالث من مارس.", fr: "Le trois mars.", en: "On the third of March." }, category: { ar: "عدد ترتيبي", fr: "ordinal", en: "ordinal" } },
    { de: "dringend", tr: { ar: "عاجل", fr: "urgent", en: "urgent" }, example: { de: "Es ist dringend.", ar: "إنه عاجل.", fr: "C'est urgent.", en: "It's urgent." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "frei", tr: { ar: "متفرّغ / حرّ", fr: "libre", en: "free" }, example: { de: "Am Freitag bin ich frei.", ar: "الجمعة أكون متفرّغاً.", fr: "Vendredi, je suis libre.", en: "On Friday I'm free." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "der Termin passt", tr: { ar: "الموعد مناسب", fr: "le rendez-vous convient", en: "the appointment works" }, example: { de: "Der Termin am Montag passt mir.", ar: "الموعد يوم الاثنين يناسبني.", fr: "Le rendez-vous de lundi me convient.", en: "The Monday appointment works for me." }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "vereinbaren", tr: { ar: "يتّفق على (موعد)", fr: "convenir / fixer", en: "to arrange" }, example: { de: "Wir vereinbaren einen Termin.", ar: "نتّفق على موعد.", fr: "Nous fixons un rendez-vous.", en: "We arrange an appointment." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
  ],
  grammatik: [
    {
      title: { ar: "الأفعال المساعدة müssen و können", fr: "Les verbes modaux müssen et können", en: "The modal verbs müssen and können" },
      explanation: {
        ar: "müssen (يجب) و können (يستطيع/يمكن) تصريفهما شاذّ في المفرد: ich muss/kann، du musst/kannst، er muss/kann. الفعل المساعد في المرتبة الثانية والفعل الأصلي (مصدر) في نهاية الجملة (Satzklammer).",
        fr: "müssen (devoir) et können (pouvoir) ont un singulier irrégulier : ich muss/kann, du musst/kannst, er muss/kann. Le modal est en 2e position et l'infinitif en fin de phrase (Satzklammer).",
        en: "müssen (must) and können (can) have an irregular singular: ich muss/kann, du musst/kannst, er muss/kann. The modal is in 2nd position and the infinitive at the end (Satzklammer).",
      },
      table: {
        headers: ["Person", "müssen", "können"],
        rows: [
          ["ich", "muss", "kann"],
          ["du", "musst", "kannst"],
          ["er/sie/es", "muss", "kann"],
          ["wir/sie/Sie", "müssen", "können"],
        ],
      },
      examples: [
        { de: "Ich muss den Termin absagen.", ar: "يجب أن ألغي الموعد.", fr: "Je dois annuler le rendez-vous.", en: "I have to cancel the appointment." },
        { de: "Können Sie am Dienstag kommen?", ar: "هل يمكنك الحضور الثلاثاء؟", fr: "Pouvez-vous venir mardi ?", en: "Can you come on Tuesday?" },
      ],
      mistakes: [
        { wrong: "Ich muss absagen den Termin.", right: "Ich muss den Termin absagen.", note: { ar: "المصدر في نهاية الجملة.", fr: "L'infinitif en fin de phrase.", en: "The infinitive goes to the end." } },
      ],
    },
    {
      title: { ar: "التاريخ والأرقام الترتيبية", fr: "La date et les ordinaux", en: "The date and ordinals" },
      explanation: {
        ar: "الأرقام الترتيبية 1–19 تنتهي بـ -te (der zweite)، ومن 20 بـ -ste. للتاريخ: «Der wievielte ist heute?» → «Der erste Mai»؛ ومع «am»: «am ersten Mai».",
        fr: "Les ordinaux 1–19 finissent en -te (der zweite), à partir de 20 en -ste. Pour la date : « Der wievielte ist heute ? » → « Der erste Mai » ; avec « am » : « am ersten Mai ».",
        en: "Ordinals 1–19 end in -te (der zweite), from 20 in -ste. For the date: “Der wievielte ist heute?” → “Der erste Mai”; with “am”: “am ersten Mai”.",
      },
      table: {
        headers: ["Zahl", "Ordinalzahl", "mit am"],
        rows: [
          ["1", "der erste", "am ersten"],
          ["2", "der zweite", "am zweiten"],
          ["3", "der dritte", "am dritten"],
          ["20", "der zwanzigste", "am zwanzigsten"],
        ],
      },
      examples: [
        { de: "Der wievielte ist heute? – Der dritte März.", ar: "كم تاريخ اليوم؟ – الثالث من مارس.", fr: "On est le combien ? – Le trois mars.", en: "What's the date today? – The third of March." },
        { de: "Mein Termin ist am ersten April.", ar: "موعدي في الأوّل من أبريل.", fr: "Mon rendez-vous est le premier avril.", en: "My appointment is on the first of April." },
      ],
    },
    {
      title: { ar: "حروف الجرّ الزمنية: am / um / von … bis", fr: "Prépositions de temps : am / um / von … bis", en: "Time prepositions: am / um / von … bis" },
      explanation: {
        ar: "am + اليوم/التاريخ (am Montag، am ersten Mai)، um + الساعة (um 10 Uhr)، von … bis + الفترة (von 9 bis 17 Uhr).",
        fr: "am + jour/date (am Montag, am ersten Mai), um + heure (um 10 Uhr), von … bis + période (von 9 bis 17 Uhr).",
        en: "am + day/date (am Montag, am ersten Mai), um + clock time (um 10 Uhr), von … bis + period (von 9 bis 17 Uhr).",
      },
      examples: [
        { de: "Am Montag um 10 Uhr habe ich einen Termin.", ar: "يوم الاثنين الساعة 10 لديّ موعد.", fr: "Lundi à 10 h, j'ai un rendez-vous.", en: "On Monday at 10 I have an appointment." },
        { de: "Die Praxis ist von 9 bis 17 Uhr geöffnet.", ar: "العيادة مفتوحة من 9 إلى 17.", fr: "Le cabinet est ouvert de 9 h à 17 h.", en: "The practice is open from 9 to 5." },
      ],
      mistakes: [
        { wrong: "in Montag", right: "am Montag", note: { ar: "مع الأيام نستعمل am.", fr: "Avec les jours, on utilise am.", en: "With days use am." } },
      ],
    },
  ],
  redemittel: [
    { de: "Ich möchte einen Termin vereinbaren.", tr: { ar: "أودّ تحديد موعد.", fr: "Je voudrais prendre rendez-vous.", en: "I'd like to make an appointment." } },
    { de: "Wann haben Sie Zeit?", tr: { ar: "متى لديك وقت؟", fr: "Quand avez-vous le temps ?", en: "When do you have time?" } },
    { de: "Passt Ihnen der … um … Uhr?", tr: { ar: "هل يناسبك … الساعة …؟", fr: "Le … à … heures vous convient-il ?", en: "Does … at … suit you?" } },
    { de: "Ich muss den Termin leider absagen.", tr: { ar: "للأسف يجب أن ألغي الموعد.", fr: "Je dois malheureusement annuler.", en: "Unfortunately I have to cancel." } },
    { de: "Können wir den Termin verschieben?", tr: { ar: "هل يمكننا تأجيل الموعد؟", fr: "Pouvons-nous reporter le rendez-vous ?", en: "Can we postpone the appointment?" } },
    { de: "Der wievielte ist heute?", tr: { ar: "كم تاريخ اليوم؟", fr: "On est le combien aujourd'hui ?", en: "What's the date today?" } },
  ],
  dialog: [
    { speaker: "Patient", de: "Guten Tag, ich möchte einen Termin vereinbaren.", tr: { ar: "طاب يومك، أودّ تحديد موعد.", fr: "Bonjour, je voudrais prendre rendez-vous.", en: "Hello, I'd like to make an appointment." } },
    { speaker: "Praxis", de: "Gern. Können Sie am Montag um 10 Uhr?", tr: { ar: "بكلّ سرور. هل يمكنك الاثنين الساعة 10؟", fr: "Volontiers. Pouvez-vous lundi à 10 h ?", en: "Gladly. Can you on Monday at 10?" } },
    { speaker: "Patient", de: "Montag passt leider nicht. Ich muss arbeiten.", tr: { ar: "الاثنين لا يناسب للأسف. يجب أن أعمل.", fr: "Lundi ne convient pas. Je dois travailler.", en: "Monday doesn't work. I have to work." } },
    { speaker: "Praxis", de: "Dann am Dienstag, den zweiten, um 15 Uhr?", tr: { ar: "إذن الثلاثاء، الثاني، الساعة 15؟", fr: "Alors mardi, le deux, à 15 h ?", en: "Then Tuesday, the second, at 3 p.m.?" } },
    { speaker: "Patient", de: "Ja, das passt mir gut. Vielen Dank!", tr: { ar: "نعم، هذا يناسبني. شكراً جزيلاً!", fr: "Oui, cela me convient. Merci beaucoup !", en: "Yes, that works for me. Thank you!" } },
    { speaker: "Praxis", de: "Bitte kommen Sie pünktlich, ohne Verspätung.", tr: { ar: "من فضلك احضر في الوقت، دون تأخّر.", fr: "Venez à l'heure, sans retard.", en: "Please come on time, without delay." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Kollege", de: "Wir haben hier ein Problem: Der Termin am Mittwoch geht nicht.", tr: { ar: "لدينا مشكلة: الموعد يوم الأربعاء غير ممكن.", fr: "Nous avons un problème : le rendez-vous de mercredi ne va pas.", en: "We have a problem: the Wednesday appointment doesn't work." } },
      { speaker: "Chefin", de: "Warum nicht? Müssen Sie woanders sein?", tr: { ar: "لماذا؟ هل يجب أن تكون في مكان آخر؟", fr: "Pourquoi ? Devez-vous être ailleurs ?", en: "Why not? Do you have to be elsewhere?" } },
      { speaker: "Kollege", de: "Ja, ich muss zum Arzt. Können wir verschieben?", tr: { ar: "نعم، يجب أن أذهب للطبيب. هل يمكننا التأجيل؟", fr: "Oui, je dois aller chez le médecin. Peut-on reporter ?", en: "Yes, I have to go to the doctor. Can we postpone?" } },
      { speaker: "Chefin", de: "Kein Problem. Dann am Donnerstag um 14 Uhr.", tr: { ar: "لا مشكلة. إذن الخميس الساعة 14.", fr: "Pas de problème. Alors jeudi à 14 h.", en: "No problem. Then Thursday at 2 p.m." } },
    ],
    questions: [
      { q: { de: "Warum geht der Mittwoch nicht?", ar: "لماذا الأربعاء غير ممكن؟", fr: "Pourquoi mercredi ne va pas ?", en: "Why doesn't Wednesday work?" }, a: { de: "Er muss zum Arzt.", ar: "يجب أن يذهب للطبيب.", fr: "Il doit aller chez le médecin.", en: "He has to go to the doctor." } },
      { q: { de: "Wann ist der neue Termin?", ar: "متى الموعد الجديد؟", fr: "Quand est le nouveau rendez-vous ?", en: "When is the new appointment?" }, a: { de: "Am Donnerstag um 14 Uhr.", ar: "الخميس الساعة 14.", fr: "Jeudi à 14 h.", en: "Thursday at 2 p.m." } },
    ],
    speaking: [
      { de: "Vereinbaren Sie einen Termin (Tag + Uhrzeit).", ar: "حدّد موعداً (يوم + ساعة).", fr: "Prenez un rendez-vous (jour + heure).", en: "Arrange an appointment (day + time)." },
      { de: "Sagen Sie einen Termin ab und nennen Sie einen Grund mit „müssen“.", ar: "ألغِ موعداً واذكر سبباً بـ «müssen».", fr: "Annulez un rendez-vous et donnez une raison avec « müssen ».", en: "Cancel an appointment and give a reason with “müssen”." },
    ],
  },
  lesenSchreiben: {
    text: "Sehr geehrte Frau Doktor Klein, leider habe ich ein Problem: Ich kann meinen Termin am Mittwoch, den dritten Mai, nicht wahrnehmen. Ich muss an diesem Tag arbeiten. Können wir den Termin verschieben? Am Freitag von 9 bis 12 Uhr habe ich Zeit. Bitte sagen Sie mir Bescheid. Vielen Dank und freundliche Grüße, Omar Said.",
    textTr: {
      ar: "سيّدتي الدكتورة كلاين المحترمة، للأسف لديّ مشكلة: لا أستطيع حضور موعدي يوم الأربعاء، الثالث من مايو. يجب أن أعمل في ذلك اليوم. هل يمكننا تأجيل الموعد؟ يوم الجمعة من 9 إلى 12 لديّ وقت. من فضلك أعلميني. شكراً جزيلاً وتحياتي، عمر سعيد.",
      fr: "Chère Docteur Klein, j'ai malheureusement un problème : je ne peux pas honorer mon rendez-vous le mercredi 3 mai. Je dois travailler ce jour-là. Pouvons-nous le reporter ? Vendredi de 9 h à 12 h, j'ai du temps. Merci de me tenir informé. Cordialement, Omar Said.",
      en: "Dear Dr Klein, unfortunately I have a problem: I can't keep my appointment on Wednesday, the third of May. I have to work that day. Can we postpone it? On Friday from 9 to 12 I have time. Please let me know. Many thanks and kind regards, Omar Said.",
    },
    questions: [
      { q: { de: "Warum kann Omar nicht kommen?", ar: "لماذا لا يستطيع عمر الحضور؟", fr: "Pourquoi Omar ne peut-il pas venir ?", en: "Why can't Omar come?" }, a: { de: "Er muss arbeiten.", ar: "يجب أن يعمل.", fr: "Il doit travailler.", en: "He has to work." } },
      { q: { de: "Wann hat er Zeit?", ar: "متى لديه وقت؟", fr: "Quand a-t-il du temps ?", en: "When does he have time?" }, a: { de: "Am Freitag von 9 bis 12 Uhr.", ar: "الجمعة من 9 إلى 12.", fr: "Vendredi de 9 h à 12 h.", en: "On Friday from 9 to 12." } },
    ],
    writingPrompt: { ar: "اكتب رسالة قصيرة لتأجيل موعد (استعمل müssen/können + التاريخ + am/um/von…bis).", fr: "Écrivez un court message pour reporter un rendez-vous (müssen/können + date + am/um/von…bis).", en: "Write a short message to postpone an appointment (müssen/können + date + am/um/von…bis)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت تحديد المواعيد وتغييرها، والأفعال المساعدة müssen/können، والتاريخ بالأرقام الترتيبية، وحروف الجرّ الزمنية.",
      fr: "Vous avez appris à gérer les rendez-vous, les modaux müssen/können, la date avec ordinaux et les prépositions de temps.",
      en: "You learned to manage appointments, the modals müssen/können, dates with ordinals, and time prepositions.",
    },
    vocab: ["der Termin / das Problem", "müssen / können", "absagen / verschieben / passen", "Montag … Mittwoch", "der erste / zweite / dritte"],
    grammar: [
      { ar: "müssen/können + مصدر في النهاية", fr: "müssen/können + infinitif en fin", en: "müssen/können + infinitive at the end" },
      { ar: "الأرقام الترتيبية: der erste, am ersten", fr: "ordinaux : der erste, am ersten", en: "ordinals: der erste, am ersten" },
      { ar: "am (يوم) / um (ساعة) / von … bis", fr: "am (jour) / um (heure) / von … bis", en: "am (day) / um (time) / von … bis" },
    ],
    expressions: ["Ich möchte einen Termin vereinbaren.", "Der Termin passt mir.", "Können wir verschieben?"],
  },
  wiederholung: {
    overview: {
      ar: "راجع müssen/können والتاريخ والحروف الزمنية، وتدرّب على تحديد موعد وتأجيله.",
      fr: "Révisez müssen/können, la date et les prépositions de temps ; prenez et reportez un rendez-vous.",
      en: "Review müssen/können, dates and time prepositions; make and postpone an appointment.",
    },
    points: [
      { de: "Ich muss den Termin absagen.", ar: "Satzklammer: المصدر في النهاية.", fr: "Satzklammer : infinitif en fin.", en: "Satzklammer: infinitive at the end." },
      { de: "am ersten Mai / am Montag", ar: "am + تاريخ/يوم.", fr: "am + date/jour.", en: "am + date/day." },
      { de: "von 9 bis 17 Uhr", ar: "الفترة الزمنية.", fr: "la période.", en: "the time period." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "صرّف müssen لـ «ich».", fr: "Conjuguez müssen pour « ich ».", en: "Conjugate müssen for “ich”." }, question: "Ich ___ zum Arzt.", options: ["muss", "musst", "müssen"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "أكمل حرف الجرّ لليوم.", fr: "Complétez la préposition du jour.", en: "Fill in the day preposition." }, question: "___ Montag habe ich einen Termin.", answer: "Am" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الفعل مع ترجمته.", fr: "Associez le verbe à sa traduction.", en: "Match the verb to its translation." },
      pairs: [
        { de: "absagen", tr: { ar: "يلغي", fr: "annuler", en: "to cancel" } },
        { de: "verschieben", tr: { ar: "يؤجّل", fr: "reporter", en: "to postpone" } },
        { de: "passen", tr: { ar: "يناسب", fr: "convenir", en: "to suit" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "اكتب الرقم الترتيبي لـ 1 مع am.", fr: "Écrivez l'ordinal de 1 avec am.", en: "Write the ordinal of 1 with am." }, question: "Mein Termin ist ___ ersten Mai.", answer: "am" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "صرّف können لـ «du».", fr: "Conjuguez können pour « du ».", en: "Conjugate können for “du”." }, question: "___ du am Dienstag?", options: ["Kannst", "Kann", "Könnt"], correct: 0 },
    { id: "t2", type: "mcq", prompt: { ar: "أين يأتي المصدر؟", fr: "Où va l'infinitif ?", en: "Where does the infinitive go?" }, question: "richtig:", options: ["Ich muss den Termin absagen.", "Ich muss absagen den Termin.", "Ich absagen muss den Termin."], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "أكمل الرقم الترتيبي لـ 3.", fr: "Complétez l'ordinal de 3.", en: "Fill in the ordinal of 3." }, question: "Heute ist der ___ März. (3)", answer: "dritte" },
    { id: "t4", type: "mcq", prompt: { ar: "أيّ حرف جرّ للفترة؟", fr: "Quelle préposition pour la période ?", en: "Which preposition for a period?" }, question: "Die Praxis ist ___ 9 ___ 17 Uhr geöffnet.", options: ["von … bis", "am … um", "um … von"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «der Termin»؟", fr: "Que signifie « der Termin » ?", en: "What does “der Termin” mean?" }, question: "der Termin", options: ["الموعد / le rendez-vous / the appointment", "المشكلة / le problème / the problem", "الأسبوع / la semaine / the week"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A1.2 · Lektion 17 — „Ich will … werden.“ (Pläne und Wünsche)          */
/* Grammatik: Modalverb wollen · möchten (Wunsch) · Berufe + werden       */
/* ===================================================================== */

const L17: LessonContent = {
  lernziele: [
    { ar: "التعبير عن الخطط والرغبات المستقبلية.", fr: "Exprimer des projets et des souhaits futurs.", en: "Express future plans and wishes." },
    { ar: "استعمال الفعل المساعد wollen.", fr: "Utiliser le verbe modal wollen.", en: "Use the modal verb wollen." },
    { ar: "التمييز بين wollen (إرادة) وmöchten (رغبة مهذّبة).", fr: "Distinguer wollen (volonté) et möchten (souhait poli).", en: "Distinguish wollen (will) and möchten (polite wish)." },
    { ar: "الحديث عن المهن مع werden.", fr: "Parler des métiers avec werden.", en: "Talk about professions with werden." },
  ],
  wortschatz: [
    { de: "Plan", article: "der", plural: "Pläne", tr: { ar: "الخطّة", fr: "le projet", en: "the plan" }, example: { de: "Hast du Pläne für die Zukunft?", ar: "هل لديك خطط للمستقبل؟", fr: "As-tu des projets pour l'avenir ?", en: "Do you have plans for the future?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Wunsch", article: "der", plural: "Wünsche", tr: { ar: "الرغبة / الأمنية", fr: "le souhait", en: "the wish" }, example: { de: "Mein größter Wunsch ist zu reisen.", ar: "أكبر أمنياتي أن أسافر.", fr: "Mon plus grand souhait est de voyager.", en: "My biggest wish is to travel." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Zukunft", article: "die", plural: "—", tr: { ar: "المستقبل", fr: "l'avenir", en: "the future" }, example: { de: "In der Zukunft will ich studieren.", ar: "في المستقبل أريد أن أدرس.", fr: "À l'avenir, je veux étudier.", en: "In the future I want to study." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Beruf", article: "der", plural: "Berufe", tr: { ar: "المهنة", fr: "le métier", en: "the profession" }, example: { de: "Welchen Beruf willst du lernen?", ar: "أيّ مهنة تريد أن تتعلّم؟", fr: "Quel métier veux-tu apprendre ?", en: "Which profession do you want to learn?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Arzt/Ärztin", tr: { ar: "طبيب/طبيبة", fr: "médecin", en: "doctor" }, example: { de: "Ich will Ärztin werden.", ar: "أريد أن أصبح طبيبة.", fr: "Je veux devenir médecin.", en: "I want to become a doctor." }, category: { ar: "مهنة", fr: "métier", en: "profession" } },
    { de: "Lehrer/Lehrerin", tr: { ar: "معلّم/معلّمة", fr: "enseignant(e)", en: "teacher" }, example: { de: "Er will Lehrer werden.", ar: "يريد أن يصبح معلّماً.", fr: "Il veut devenir enseignant.", en: "He wants to become a teacher." }, category: { ar: "مهنة", fr: "métier", en: "profession" } },
    { de: "Ingenieur", article: "der", plural: "Ingenieure", tr: { ar: "مهندس", fr: "ingénieur", en: "engineer" }, example: { de: "Sie wird Ingenieurin.", ar: "ستصبح مهندسة.", fr: "Elle devient ingénieure.", en: "She's becoming an engineer." }, category: { ar: "مهنة", fr: "métier", en: "profession" } },
    { de: "studieren", tr: { ar: "يدرس (جامعة)", fr: "étudier", en: "to study (at university)" }, example: { de: "Ich will Medizin studieren.", ar: "أريد أن أدرس الطبّ.", fr: "Je veux étudier la médecine.", en: "I want to study medicine." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "wollen", tr: { ar: "يريد", fr: "vouloir", en: "to want" }, example: { de: "Ich will Arzt werden.", ar: "أريد أن أصبح طبيباً.", fr: "Je veux devenir médecin.", en: "I want to become a doctor." }, category: { ar: "فعل مساعد", fr: "verbe modal", en: "modal verb" } },
    { de: "möchten", tr: { ar: "يودّ (رغبة مهذّبة)", fr: "aimerais (souhait poli)", en: "would like" }, example: { de: "Ich möchte eine Familie haben.", ar: "أودّ أن أكوّن أسرة.", fr: "J'aimerais avoir une famille.", en: "I'd like to have a family." }, category: { ar: "فعل مساعد", fr: "verbe modal", en: "modal verb" } },
    { de: "werden", tr: { ar: "يصبح", fr: "devenir", en: "to become" }, example: { de: "Was willst du werden?", ar: "ماذا تريد أن تصبح؟", fr: "Que veux-tu devenir ?", en: "What do you want to become?" }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "reisen", tr: { ar: "يسافر", fr: "voyager", en: "to travel" }, example: { de: "Später will ich viel reisen.", ar: "لاحقاً أريد أن أسافر كثيراً.", fr: "Plus tard, je veux beaucoup voyager.", en: "Later I want to travel a lot." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "heiraten", tr: { ar: "يتزوّج", fr: "se marier", en: "to marry" }, example: { de: "Eines Tages will ich heiraten.", ar: "يوماً ما أريد أن أتزوّج.", fr: "Un jour, je veux me marier.", en: "One day I want to get married." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "Geld verdienen", tr: { ar: "يكسب المال", fr: "gagner de l'argent", en: "to earn money" }, example: { de: "Ich möchte gutes Geld verdienen.", ar: "أودّ أن أكسب مالاً جيّداً.", fr: "J'aimerais bien gagner ma vie.", en: "I'd like to earn good money." }, category: { ar: "تعبير فعلي", fr: "locution verbale", en: "verb phrase" } },
    { de: "Ausbildung", article: "die", plural: "Ausbildungen", tr: { ar: "التدريب المهني", fr: "la formation", en: "vocational training" }, example: { de: "Er macht eine Ausbildung.", ar: "يتابع تدريباً مهنياً.", fr: "Il suit une formation.", en: "He's doing an apprenticeship." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Traum", article: "der", plural: "Träume", tr: { ar: "الحلم", fr: "le rêve", en: "the dream" }, example: { de: "Das ist mein Traum.", ar: "هذا حلمي.", fr: "C'est mon rêve.", en: "That's my dream." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "später", tr: { ar: "لاحقاً", fr: "plus tard", en: "later" }, example: { de: "Später will ich im Ausland leben.", ar: "لاحقاً أريد العيش في الخارج.", fr: "Plus tard, je veux vivre à l'étranger.", en: "Later I want to live abroad." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "eigen", tr: { ar: "خاصّ (ملك)", fr: "propre (à soi)", en: "own" }, example: { de: "Ich will eine eigene Praxis.", ar: "أريد عيادة خاصّة بي.", fr: "Je veux mon propre cabinet.", en: "I want my own practice." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "wichtig", tr: { ar: "مهمّ", fr: "important", en: "important" }, example: { de: "Familie ist mir wichtig.", ar: "الأسرة مهمّة لي.", fr: "La famille est importante pour moi.", en: "Family is important to me." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "erfolgreich", tr: { ar: "ناجح", fr: "qui réussit / performant", en: "successful" }, example: { de: "Ich will erfolgreich sein.", ar: "أريد أن أكون ناجحاً.", fr: "Je veux réussir.", en: "I want to be successful." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "das Ausland", tr: { ar: "الخارج (بلد أجنبي)", fr: "l'étranger", en: "abroad" }, example: { de: "Ich möchte im Ausland arbeiten.", ar: "أودّ العمل في الخارج.", fr: "J'aimerais travailler à l'étranger.", en: "I'd like to work abroad." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
  ],
  grammatik: [
    {
      title: { ar: "الفعل المساعد wollen", fr: "Le verbe modal wollen", en: "The modal verb wollen" },
      explanation: {
        ar: "wollen (يريد) تصريفه شاذّ في المفرد: ich will، du willst، er will، wir/sie wollen. يعبّر عن إرادة/خطّة، والمصدر في نهاية الجملة: «Ich will Arzt werden».",
        fr: "wollen (vouloir) a un singulier irrégulier : ich will, du willst, er will, wir/sie wollen. Il exprime la volonté/le projet, l'infinitif en fin : « Ich will Arzt werden ».",
        en: "wollen (to want) has an irregular singular: ich will, du willst, er will, wir/sie wollen. It expresses will/intention, with the infinitive at the end: “Ich will Arzt werden”.",
      },
      table: {
        headers: ["Person", "wollen"],
        rows: [
          ["ich", "will"],
          ["du", "willst"],
          ["er/sie/es", "will"],
          ["wir/sie/Sie", "wollen"],
        ],
      },
      examples: [
        { de: "Ich will Medizin studieren.", ar: "أريد أن أدرس الطبّ.", fr: "Je veux étudier la médecine.", en: "I want to study medicine." },
        { de: "Was willst du später werden?", ar: "ماذا تريد أن تصبح لاحقاً؟", fr: "Que veux-tu devenir plus tard ?", en: "What do you want to become later?" },
      ],
      mistakes: [
        { wrong: "Ich will werden Arzt.", right: "Ich will Arzt werden.", note: { ar: "المصدر werden في النهاية.", fr: "L'infinitif werden en fin.", en: "The infinitive werden goes to the end." } },
      ],
    },
    {
      title: { ar: "wollen مقابل möchten", fr: "wollen vs möchten", en: "wollen vs möchten" },
      explanation: {
        ar: "wollen = إرادة قويّة/خطّة واضحة. möchten = رغبة مهذّبة ولطيفة (أصلها من mögen). في طلب مؤدّب نفضّل möchten: «Ich möchte …» بدل «Ich will …».",
        fr: "wollen = volonté forte / projet clair. möchten = souhait poli (dérivé de mögen). Pour une demande polie, on préfère möchten : « Ich möchte … » plutôt que « Ich will … ».",
        en: "wollen = strong will / clear intention. möchten = polite wish (from mögen). For a polite request prefer möchten: “Ich möchte …” rather than “Ich will …”.",
      },
      table: {
        headers: ["Person", "wollen", "möchten"],
        rows: [
          ["ich", "will", "möchte"],
          ["du", "willst", "möchtest"],
          ["er/sie/es", "will", "möchte"],
          ["wir/sie/Sie", "wollen", "möchten"],
        ],
      },
      examples: [
        { de: "Ich möchte eine Familie haben.", ar: "أودّ أن أكوّن أسرة.", fr: "J'aimerais avoir une famille.", en: "I'd like to have a family." },
        { de: "Ich will unbedingt erfolgreich sein.", ar: "أريد حتماً أن أكون ناجحاً.", fr: "Je veux absolument réussir.", en: "I definitely want to be successful." },
      ],
    },
    {
      title: { ar: "المهن مع werden", fr: "Les métiers avec werden", en: "Professions with werden" },
      explanation: {
        ar: "للتعبير عن مهنة مستقبلية نستعمل «werden» (يصبح) بلا أداة قبل المهنة: «Ich will Arzt werden» (وليس ein Arzt). المؤنّث بـ -in: Ärztin, Lehrerin.",
        fr: "Pour un futur métier, on utilise « werden » (devenir) sans article devant le métier : « Ich will Arzt werden » (pas ein Arzt). Féminin en -in : Ärztin, Lehrerin.",
        en: "For a future profession use “werden” (to become) with no article before the job: “Ich will Arzt werden” (not ein Arzt). Feminine in -in: Ärztin, Lehrerin.",
      },
      examples: [
        { de: "Sie will Lehrerin werden.", ar: "تريد أن تصبح معلّمة.", fr: "Elle veut devenir enseignante.", en: "She wants to become a teacher." },
        { de: "Mein Bruder möchte Ingenieur werden.", ar: "أخي يودّ أن يصبح مهندساً.", fr: "Mon frère aimerait devenir ingénieur.", en: "My brother would like to become an engineer." },
      ],
      mistakes: [
        { wrong: "Ich will ein Arzt werden.", right: "Ich will Arzt werden.", note: { ar: "بلا أداة قبل المهنة مع werden.", fr: "Pas d'article devant le métier avec werden.", en: "No article before the job with werden." } },
      ],
    },
  ],
  redemittel: [
    { de: "Ich will … werden.", tr: { ar: "أريد أن أصبح …", fr: "Je veux devenir …", en: "I want to become …" } },
    { de: "Ich möchte später …", tr: { ar: "أودّ لاحقاً …", fr: "J'aimerais plus tard …", en: "Later I'd like to …" } },
    { de: "Mein Traum ist, …", tr: { ar: "حلمي هو …", fr: "Mon rêve, c'est …", en: "My dream is to …" } },
    { de: "Was sind deine Pläne für die Zukunft?", tr: { ar: "ما خططك للمستقبل؟", fr: "Quels sont tes projets d'avenir ?", en: "What are your plans for the future?" } },
    { de: "Ich will Medizin / … studieren.", tr: { ar: "أريد أن أدرس الطبّ / …", fr: "Je veux étudier la médecine / …", en: "I want to study medicine / …" } },
    { de: "Das ist mir (sehr) wichtig.", tr: { ar: "هذا مهمّ (جدّاً) لي.", fr: "C'est (très) important pour moi.", en: "That's (very) important to me." } },
  ],
  dialog: [
    { speaker: "Lena", de: "Was willst du nach der Schule machen?", tr: { ar: "ماذا تريد أن تفعل بعد المدرسة؟", fr: "Que veux-tu faire après l'école ?", en: "What do you want to do after school?" } },
    { speaker: "Youssef", de: "Ich will Medizin studieren. Ich möchte Arzt werden.", tr: { ar: "أريد أن أدرس الطبّ. أودّ أن أصبح طبيباً.", fr: "Je veux étudier la médecine. J'aimerais devenir médecin.", en: "I want to study medicine. I'd like to become a doctor." } },
    { speaker: "Lena", de: "Toll! Und wo willst du arbeiten?", tr: { ar: "رائع! وأين تريد أن تعمل؟", fr: "Super ! Et où veux-tu travailler ?", en: "Great! And where do you want to work?" } },
    { speaker: "Youssef", de: "Vielleicht im Ausland. Ich möchte auch reisen. Und du?", tr: { ar: "ربّما في الخارج. أودّ أن أسافر أيضاً. وأنتِ؟", fr: "Peut-être à l'étranger. J'aimerais aussi voyager. Et toi ?", en: "Maybe abroad. I'd also like to travel. And you?" } },
    { speaker: "Lena", de: "Ich will Lehrerin werden. Das ist mein Traum.", tr: { ar: "أريد أن أصبح معلّمة. هذا حلمي.", fr: "Je veux devenir enseignante. C'est mon rêve.", en: "I want to become a teacher. That's my dream." } },
    { speaker: "Youssef", de: "Dann müssen wir beide viel lernen!", tr: { ar: "إذن علينا كلانا أن ندرس كثيراً!", fr: "Alors nous devons tous les deux beaucoup étudier !", en: "Then we both have to study a lot!" } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Reporterin", de: "Was sind deine Pläne für die Zukunft, Amira?", tr: { ar: "ما خططك للمستقبل يا أميرة؟", fr: "Quels sont tes projets d'avenir, Amira ?", en: "What are your plans for the future, Amira?" } },
      { speaker: "Amira", de: "Ich will eine Ausbildung machen und dann Ingenieurin werden.", tr: { ar: "أريد أن أتابع تدريباً ثمّ أصبح مهندسة.", fr: "Je veux faire une formation puis devenir ingénieure.", en: "I want to do an apprenticeship and then become an engineer." } },
      { speaker: "Reporterin", de: "Und private Wünsche?", tr: { ar: "والرغبات الشخصية؟", fr: "Et des souhaits personnels ?", en: "And personal wishes?" } },
      { speaker: "Amira", de: "Ich möchte eine eigene Familie haben. Das ist mir wichtig.", tr: { ar: "أودّ أن أكوّن أسرة خاصّة بي. هذا مهمّ لي.", fr: "J'aimerais avoir ma propre famille. C'est important pour moi.", en: "I'd like to have my own family. That's important to me." } },
    ],
    questions: [
      { q: { de: "Was will Amira beruflich werden?", ar: "ماذا تريد أميرة أن تصبح مهنياً؟", fr: "Que veut devenir Amira professionnellement ?", en: "What does Amira want to become professionally?" }, a: { de: "Ingenieurin.", ar: "مهندسة.", fr: "Ingénieure.", en: "An engineer." } },
      { q: { de: "Was ist ihr privat wichtig?", ar: "ما المهمّ لها شخصياً؟", fr: "Qu'est-ce qui lui importe en privé ?", en: "What's important to her privately?" }, a: { de: "Eine eigene Familie.", ar: "أسرة خاصّة بها.", fr: "Sa propre famille.", en: "Her own family." } },
    ],
    speaking: [
      { de: "Erzählen Sie von Ihren Plänen mit „Ich will … werden“.", ar: "تحدّث عن خططك بـ «أريد أن أصبح …».", fr: "Parlez de vos projets avec « Ich will … werden ».", en: "Talk about your plans with “Ich will … werden”." },
      { de: "Nennen Sie zwei Wünsche mit „Ich möchte …“.", ar: "اذكر رغبتين بـ «أودّ …».", fr: "Citez deux souhaits avec « Ich möchte … ».", en: "Name two wishes with “Ich möchte …”." },
    ],
  },
  lesenSchreiben: {
    text: "Ich heiße Karim und bin 19 Jahre alt. Ich habe viele Pläne für die Zukunft. Zuerst will ich Medizin studieren, denn ich möchte Arzt werden. Das ist mein großer Traum. Später will ich vielleicht im Ausland arbeiten und viel reisen. Privat möchte ich eine Familie haben – das ist mir sehr wichtig. Ich weiß: Ich muss viel lernen, aber ich will erfolgreich sein.",
    textTr: {
      ar: "اسمي كريم وعمري 19 عاماً. لديّ خطط كثيرة للمستقبل. أوّلاً أريد أن أدرس الطبّ، لأنّي أودّ أن أصبح طبيباً. هذا حلمي الكبير. لاحقاً ربّما أريد العمل في الخارج والسفر كثيراً. شخصياً أودّ أن أكوّن أسرة — هذا مهمّ جدّاً لي. أعلم: يجب أن أدرس كثيراً، لكنّي أريد أن أكون ناجحاً.",
      fr: "Je m'appelle Karim et j'ai 19 ans. J'ai beaucoup de projets. D'abord, je veux étudier la médecine, car j'aimerais devenir médecin. C'est mon grand rêve. Plus tard, je veux peut-être travailler à l'étranger et beaucoup voyager. En privé, j'aimerais avoir une famille — c'est très important pour moi. Je sais : je dois beaucoup étudier, mais je veux réussir.",
      en: "My name is Karim and I'm 19. I have many plans for the future. First I want to study medicine, because I'd like to become a doctor. That's my big dream. Later I maybe want to work abroad and travel a lot. Privately I'd like to have a family — that's very important to me. I know: I have to study a lot, but I want to be successful.",
    },
    questions: [
      { q: { de: "Was will Karim studieren?", ar: "ماذا يريد كريم أن يدرس؟", fr: "Que veut étudier Karim ?", en: "What does Karim want to study?" }, a: { de: "Medizin.", ar: "الطبّ.", fr: "La médecine.", en: "Medicine." } },
      { q: { de: "Was möchte er privat?", ar: "ماذا يودّ شخصياً؟", fr: "Que souhaite-t-il en privé ?", en: "What does he want privately?" }, a: { de: "Eine Familie.", ar: "أسرة.", fr: "Une famille.", en: "A family." } },
    ],
    writingPrompt: { ar: "اكتب 5 جُمل عن خططك ورغباتك (wollen + möchten + werden).", fr: "Écrivez 5 phrases sur vos projets et souhaits (wollen + möchten + werden).", en: "Write 5 sentences about your plans and wishes (wollen + möchten + werden)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت التعبير عن الخطط والرغبات، والفعل wollen، والفرق عن möchten، والمهن مع werden.",
      fr: "Vous avez appris à exprimer projets et souhaits, le verbe wollen, la différence avec möchten, et les métiers avec werden.",
      en: "You learned to express plans and wishes, the verb wollen, its difference from möchten, and professions with werden.",
    },
    vocab: ["der Plan / der Wunsch / die Zukunft", "der Beruf / die Ausbildung", "wollen / möchten / werden", "studieren / reisen / heiraten", "Arzt / Lehrer / Ingenieur"],
    grammar: [
      { ar: "wollen: ich will … + مصدر في النهاية", fr: "wollen : ich will … + infinitif en fin", en: "wollen: ich will … + infinitive at the end" },
      { ar: "wollen (إرادة) ≠ möchten (رغبة مهذّبة)", fr: "wollen (volonté) ≠ möchten (souhait poli)", en: "wollen (will) ≠ möchten (polite wish)" },
      { ar: "werden + مهنة بلا أداة", fr: "werden + métier sans article", en: "werden + profession without article" },
    ],
    expressions: ["Ich will … werden.", "Ich möchte später …", "Mein Traum ist, …"],
  },
  wiederholung: {
    overview: {
      ar: "راجع wollen/möchten والمهن مع werden، وتدرّب على سرد خططك المستقبلية.",
      fr: "Révisez wollen/möchten et les métiers avec werden ; racontez vos projets d'avenir.",
      en: "Review wollen/möchten and professions with werden; narrate your future plans.",
    },
    points: [
      { de: "Ich will Arzt werden.", ar: "wollen + مهنة + werden في النهاية.", fr: "wollen + métier + werden en fin.", en: "wollen + profession + werden at the end." },
      { de: "Ich möchte eine Familie haben.", ar: "möchten للرغبة المهذّبة.", fr: "möchten pour le souhait poli.", en: "möchten for a polite wish." },
      { de: "Sie will Lehrerin werden.", ar: "المؤنّث بـ -in.", fr: "féminin en -in.", en: "feminine in -in." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "صرّف wollen لـ «ich».", fr: "Conjuguez wollen pour « ich ».", en: "Conjugate wollen for “ich”." }, question: "Ich ___ Arzt werden.", options: ["will", "willst", "wollen"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "أكمل بـ möchten لـ «ich».", fr: "Complétez avec möchten pour « ich ».", en: "Fill in möchten for “ich”." }, question: "Ich ___ eine Familie haben.", answer: "möchte" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق المهنة مع ترجمتها.", fr: "Associez le métier à sa traduction.", en: "Match the profession to its translation." },
      pairs: [
        { de: "der Arzt", tr: { ar: "الطبيب", fr: "le médecin", en: "the doctor" } },
        { de: "der Lehrer", tr: { ar: "المعلّم", fr: "l'enseignant", en: "the teacher" } },
        { de: "der Ingenieur", tr: { ar: "المهندس", fr: "l'ingénieur", en: "the engineer" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "اختر الجملة الصحيحة (werden + مهنة).", fr: "Choisissez la phrase correcte (werden + métier).", en: "Choose the correct sentence (werden + job)." }, question: "richtig:", options: ["Ich will Lehrer werden.", "Ich will ein Lehrer werden.", "Ich will werden Lehrer."], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "صرّف wollen لـ «du».", fr: "Conjuguez wollen pour « du ».", en: "Conjugate wollen for “du”." }, question: "Was ___ du werden?", answer: "willst" },
    { id: "t2", type: "mcq", prompt: { ar: "أين يأتي المصدر؟", fr: "Où va l'infinitif ?", en: "Where does the infinitive go?" }, question: "richtig:", options: ["Ich will Medizin studieren.", "Ich will studieren Medizin.", "Ich studieren will Medizin."], correct: 0 },
    { id: "t3", type: "mcq", prompt: { ar: "أيّهما طلب مهذّب؟", fr: "Lequel est un souhait poli ?", en: "Which is a polite wish?" }, question: "höflicher Wunsch:", options: ["Ich möchte einen Kaffee.", "Ich will einen Kaffee.", "Ich muss einen Kaffee."], correct: 0 },
    { id: "t4", type: "fill", prompt: { ar: "أكمل بـ werden (مصدر).", fr: "Complétez avec werden (infinitif).", en: "Fill in werden (infinitive)." }, question: "Sie will Ärztin ___.", answer: "werden" },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «der Beruf»؟", fr: "Que signifie « der Beruf » ?", en: "What does “der Beruf” mean?" }, question: "der Beruf", options: ["المهنة / le métier / the profession", "الحلم / le rêve / the dream", "الخطّة / le projet / the plan"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A1.2 · Lektion 18 — „Ich soll diese Übung machen.“ (Gesundheit)       */
/* Grammatik: Modalverb sollen · Körper + „weh tun“ (Dativ) · Imperativ du */
/* ===================================================================== */

const L18: LessonContent = {
  lernziele: [
    { ar: "تسمية أجزاء الجسم ووصف الألم.", fr: "Nommer les parties du corps et décrire la douleur.", en: "Name body parts and describe pain." },
    { ar: "استعمال الفعل المساعد sollen (توصية/تعليمات).", fr: "Utiliser le modal sollen (conseil/consigne).", en: "Use the modal sollen (advice/instruction)." },
    { ar: "التعبير عن الألم بـ «… tut mir weh» (Dativ).", fr: "Exprimer la douleur avec « … tut mir weh » (datif).", en: "Express pain with “… tut mir weh” (dative)." },
    { ar: "إعطاء نصائح صحّية بصيغة الأمر (du).", fr: "Donner des conseils santé à l'impératif (du).", en: "Give health advice in the imperative (du)." },
  ],
  wortschatz: [
    { de: "Körper", article: "der", plural: "Körper", tr: { ar: "الجسم", fr: "le corps", en: "the body" }, example: { de: "Der Körper braucht Bewegung.", ar: "الجسم يحتاج إلى الحركة.", fr: "Le corps a besoin de mouvement.", en: "The body needs movement." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kopf", article: "der", plural: "Köpfe", tr: { ar: "الرأس", fr: "la tête", en: "the head" }, example: { de: "Mein Kopf tut weh.", ar: "رأسي يؤلمني.", fr: "J'ai mal à la tête.", en: "My head hurts." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Hals", article: "der", plural: "Hälse", tr: { ar: "الحلق / الرقبة", fr: "la gorge / le cou", en: "the throat / neck" }, example: { de: "Der Hals tut mir weh.", ar: "حلقي يؤلمني.", fr: "J'ai mal à la gorge.", en: "My throat hurts." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Bauch", article: "der", plural: "Bäuche", tr: { ar: "البطن", fr: "le ventre", en: "the belly / stomach" }, example: { de: "Mir tut der Bauch weh.", ar: "بطني يؤلمني.", fr: "J'ai mal au ventre.", en: "My stomach hurts." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Rücken", article: "der", plural: "Rücken", tr: { ar: "الظهر", fr: "le dos", en: "the back" }, example: { de: "Mein Rücken tut weh.", ar: "ظهري يؤلمني.", fr: "J'ai mal au dos.", en: "My back hurts." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Zahn", article: "der", plural: "Zähne", tr: { ar: "السنّ", fr: "la dent", en: "the tooth" }, example: { de: "Der Zahn tut mir weh.", ar: "سنّي يؤلمني.", fr: "J'ai mal à la dent.", en: "My tooth hurts." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Bein", article: "das", plural: "Beine", tr: { ar: "الساق / الرِّجل", fr: "la jambe", en: "the leg" }, example: { de: "Das Bein tut weh.", ar: "الساق تؤلم.", fr: "La jambe fait mal.", en: "The leg hurts." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Hand", article: "die", plural: "Hände", tr: { ar: "اليد", fr: "la main", en: "the hand" }, example: { de: "Meine Hand tut weh.", ar: "يدي تؤلمني.", fr: "J'ai mal à la main.", en: "My hand hurts." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Fieber", article: "das", plural: "—", tr: { ar: "الحمّى", fr: "la fièvre", en: "fever" }, example: { de: "Ich habe Fieber.", ar: "لديّ حمّى.", fr: "J'ai de la fièvre.", en: "I have a fever." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Husten", article: "der", plural: "—", tr: { ar: "السعال", fr: "la toux", en: "cough" }, example: { de: "Ich habe Husten.", ar: "لديّ سعال.", fr: "J'ai de la toux.", en: "I have a cough." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Schmerzen", article: "die", plural: "Schmerzen", tr: { ar: "الآلام", fr: "les douleurs", en: "pains" }, example: { de: "Ich habe Schmerzen im Rücken.", ar: "لديّ آلام في الظهر.", fr: "J'ai des douleurs au dos.", en: "I have pains in my back." }, category: { ar: "اسم (جمع)", fr: "nom (pluriel)", en: "noun (plural)" } },
    { de: "Medikament", article: "das", plural: "Medikamente", tr: { ar: "الدواء", fr: "le médicament", en: "the medicine" }, example: { de: "Nimm das Medikament zweimal am Tag.", ar: "خذ الدواء مرّتين يومياً.", fr: "Prends le médicament deux fois par jour.", en: "Take the medicine twice a day." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "sollen", tr: { ar: "ينبغي / مطلوب أن", fr: "devoir (conseil/consigne)", en: "should / be supposed to" }, example: { de: "Ich soll diese Übung machen.", ar: "ينبغي أن أقوم بهذا التمرين.", fr: "Je dois faire cet exercice.", en: "I'm supposed to do this exercise." }, category: { ar: "فعل مساعد", fr: "verbe modal", en: "modal verb" } },
    { de: "weh tun", tr: { ar: "يؤلم", fr: "faire mal", en: "to hurt" }, example: { de: "Der Kopf tut mir weh.", ar: "الرأس يؤلمني.", fr: "J'ai mal à la tête.", en: "My head hurts." }, category: { ar: "فعل + Dativ", fr: "verbe + datif", en: "verb + dative" } },
    { de: "sich ausruhen", tr: { ar: "يستريح", fr: "se reposer", en: "to rest" }, example: { de: "Du sollst dich ausruhen.", ar: "عليك أن تستريح.", fr: "Tu dois te reposer.", en: "You should rest." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "gesund", tr: { ar: "صحّي / بصحّة جيّدة", fr: "sain / en bonne santé", en: "healthy" }, example: { de: "Obst ist gesund.", ar: "الفاكهة صحّية.", fr: "Les fruits sont sains.", en: "Fruit is healthy." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "krank", tr: { ar: "مريض", fr: "malade", en: "ill / sick" }, example: { de: "Ich bin krank.", ar: "أنا مريض.", fr: "Je suis malade.", en: "I'm ill." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "sich fühlen", tr: { ar: "يشعر (بحال)", fr: "se sentir", en: "to feel" }, example: { de: "Ich fühle mich schlecht.", ar: "أشعر بأنّي لست بخير.", fr: "Je me sens mal.", en: "I feel bad." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "untersuchen", tr: { ar: "يفحص", fr: "examiner", en: "to examine" }, example: { de: "Der Arzt untersucht den Patienten.", ar: "الطبيب يفحص المريض.", fr: "Le médecin examine le patient.", en: "The doctor examines the patient." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "der Termin beim Arzt", tr: { ar: "موعد عند الطبيب", fr: "le rendez-vous chez le médecin", en: "the doctor's appointment" }, example: { de: "Ich habe einen Termin beim Arzt.", ar: "لديّ موعد عند الطبيب.", fr: "J'ai un rendez-vous chez le médecin.", en: "I have a doctor's appointment." }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "zweimal am Tag", tr: { ar: "مرّتين في اليوم", fr: "deux fois par jour", en: "twice a day" }, example: { de: "Nimm die Tablette zweimal am Tag.", ar: "خذ القرص مرّتين في اليوم.", fr: "Prends le comprimé deux fois par jour.", en: "Take the tablet twice a day." }, category: { ar: "تعبير زمني", fr: "expression de temps", en: "time expression" } },
  ],
  grammatik: [
    {
      title: { ar: "الفعل المساعد sollen", fr: "Le verbe modal sollen", en: "The modal verb sollen" },
      explanation: {
        ar: "sollen يعبّر عن تعليمات/توصية من شخص آخر (الطبيب، المعلّم). تصريفه منتظم تقريباً: ich soll، du sollst، er soll، wir/sie sollen. المصدر في النهاية: «Du sollst mehr Wasser trinken».",
        fr: "sollen exprime une consigne/un conseil venant d'un autre (médecin, enseignant). Conjugaison quasi régulière : ich soll, du sollst, er soll, wir/sie sollen. Infinitif en fin : « Du sollst mehr Wasser trinken ».",
        en: "sollen expresses an instruction/advice from someone else (doctor, teacher). Almost regular: ich soll, du sollst, er soll, wir/sie sollen. Infinitive at the end: “Du sollst mehr Wasser trinken”.",
      },
      table: {
        headers: ["Person", "sollen"],
        rows: [
          ["ich", "soll"],
          ["du", "sollst"],
          ["er/sie/es", "soll"],
          ["wir/sie/Sie", "sollen"],
        ],
      },
      examples: [
        { de: "Der Arzt sagt, ich soll mich ausruhen.", ar: "يقول الطبيب إنّ عليّ أن أستريح.", fr: "Le médecin dit que je dois me reposer.", en: "The doctor says I should rest." },
        { de: "Du sollst das Medikament zweimal am Tag nehmen.", ar: "عليك أن تأخذ الدواء مرّتين يومياً.", fr: "Tu dois prendre le médicament deux fois par jour.", en: "You should take the medicine twice a day." },
      ],
      mistakes: [
        { wrong: "Ich soll machen diese Übung.", right: "Ich soll diese Übung machen.", note: { ar: "المصدر machen في النهاية.", fr: "L'infinitif machen en fin.", en: "The infinitive machen goes to the end." } },
      ],
    },
    {
      title: { ar: "التعبير عن الألم: … tut mir weh (Dativ)", fr: "Exprimer la douleur : … tut mir weh (datif)", en: "Expressing pain: … tut mir weh (dative)" },
      explanation: {
        ar: "نعبّر عن الألم بـ «weh tun» + الشخص في الـ Dativ: «Der Kopf tut mir weh» (مفرد) / «Die Füße tun mir weh» (جمع → tun). كذلك: «Ich habe Kopfschmerzen».",
        fr: "On exprime la douleur avec « weh tun » + personne au datif : « Der Kopf tut mir weh » (sing.) / « Die Füße tun mir weh » (pl. → tun). Aussi : « Ich habe Kopfschmerzen ».",
        en: "Express pain with “weh tun” + person in the dative: “Der Kopf tut mir weh” (sg.) / “Die Füße tun mir weh” (pl. → tun). Also: “Ich habe Kopfschmerzen”.",
      },
      table: {
        headers: ["Körperteil", "tun", "Dativ + weh"],
        rows: [
          ["Der Kopf", "tut", "mir weh."],
          ["Der Zahn", "tut", "dir weh?"],
          ["Die Beine", "tun", "ihm weh."],
        ],
      },
      examples: [
        { de: "Mir tut der Hals weh.", ar: "حلقي يؤلمني.", fr: "J'ai mal à la gorge.", en: "My throat hurts." },
        { de: "Tut dir der Bauch weh?", ar: "هل يؤلمك بطنك؟", fr: "As-tu mal au ventre ?", en: "Does your stomach hurt?" },
      ],
      mistakes: [
        { wrong: "Ich tue weh den Kopf.", right: "Der Kopf tut mir weh.", note: { ar: "الجزء هو الفاعل، الشخص في Dativ.", fr: "La partie du corps est sujet, la personne au datif.", en: "The body part is the subject, the person is dative." } },
      ],
    },
    {
      title: { ar: "صيغة الأمر (du) للنصائح", fr: "L'impératif (du) pour les conseils", en: "The imperative (du) for advice" },
      explanation: {
        ar: "في الأمر مع «du» نحذف -st والضمير: du trinkst → Trink!، du nimmst → Nimm!، du bleibst → Bleib! نستعملها للنصائح الصحّية.",
        fr: "À l'impératif « du », on enlève -st et le pronom : du trinkst → Trink !, du nimmst → Nimm !, du bleibst → Bleib ! On l'utilise pour des conseils santé.",
        en: "In the “du” imperative drop -st and the pronoun: du trinkst → Trink!, du nimmst → Nimm!, du bleibst → Bleib! Used for health advice.",
      },
      examples: [
        { de: "Trink viel Wasser und ruh dich aus!", ar: "اشرب ماءً كثيراً واسترِح!", fr: "Bois beaucoup d'eau et repose-toi !", en: "Drink lots of water and rest!" },
        { de: "Bleib im Bett und nimm das Medikament!", ar: "ابقَ في السرير وخذ الدواء!", fr: "Reste au lit et prends le médicament !", en: "Stay in bed and take the medicine!" },
      ],
      mistakes: [
        { wrong: "Du trinkst viel Wasser! (als Rat)", right: "Trink viel Wasser!", note: { ar: "في الأمر نحذف الضمير و-st.", fr: "À l'impératif, on enlève le pronom et -st.", en: "In the imperative drop the pronoun and -st." } },
      ],
    },
  ],
  redemittel: [
    { de: "Was tut Ihnen weh?", tr: { ar: "ماذا يؤلمك؟", fr: "Où avez-vous mal ?", en: "What hurts?" } },
    { de: "Mir tut der/die/das … weh.", tr: { ar: "… يؤلمني.", fr: "J'ai mal à/au …", en: "My … hurts." } },
    { de: "Ich habe Fieber / Husten / Schmerzen.", tr: { ar: "لديّ حمّى / سعال / آلام.", fr: "J'ai de la fièvre / de la toux / des douleurs.", en: "I have a fever / cough / pains." } },
    { de: "Sie sollen sich ausruhen.", tr: { ar: "عليك أن تستريح.", fr: "Vous devez vous reposer.", en: "You should rest." } },
    { de: "Nimm das Medikament zweimal am Tag.", tr: { ar: "خذ الدواء مرّتين يومياً.", fr: "Prends le médicament deux fois par jour.", en: "Take the medicine twice a day." } },
    { de: "Gute Besserung!", tr: { ar: "سلامتك / شفاءً عاجلاً!", fr: "Bon rétablissement !", en: "Get well soon!" } },
  ],
  dialog: [
    { speaker: "Ärztin", de: "Guten Tag. Was tut Ihnen weh?", tr: { ar: "طاب يومك. ماذا يؤلمك؟", fr: "Bonjour. Où avez-vous mal ?", en: "Hello. What hurts?" } },
    { speaker: "Patient", de: "Mein Hals tut weh und ich habe Fieber.", tr: { ar: "حلقي يؤلمني ولديّ حمّى.", fr: "J'ai mal à la gorge et de la fièvre.", en: "My throat hurts and I have a fever." } },
    { speaker: "Ärztin", de: "Seit wann fühlen Sie sich krank?", tr: { ar: "منذ متى تشعر بالمرض؟", fr: "Depuis quand vous sentez-vous malade ?", en: "Since when do you feel ill?" } },
    { speaker: "Patient", de: "Seit zwei Tagen. Was soll ich machen?", tr: { ar: "منذ يومين. ماذا ينبغي أن أفعل؟", fr: "Depuis deux jours. Que dois-je faire ?", en: "For two days. What should I do?" } },
    { speaker: "Ärztin", de: "Sie sollen sich ausruhen und viel trinken. Nehmen Sie dieses Medikament.", tr: { ar: "عليك أن تستريح وتشرب كثيراً. خذ هذا الدواء.", fr: "Reposez-vous et buvez beaucoup. Prenez ce médicament.", en: "You should rest and drink a lot. Take this medicine." } },
    { speaker: "Patient", de: "Danke. Und wann soll ich wiederkommen?", tr: { ar: "شكراً. ومتى ينبغي أن أعود؟", fr: "Merci. Et quand dois-je revenir ?", en: "Thanks. And when should I come back?" } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Mutter", de: "Du siehst krank aus. Was ist los?", tr: { ar: "تبدو مريضاً. ما الأمر؟", fr: "Tu as l'air malade. Qu'y a-t-il ?", en: "You look ill. What's wrong?" } },
      { speaker: "Sohn", de: "Mein Kopf tut weh und ich habe Husten.", tr: { ar: "رأسي يؤلمني ولديّ سعال.", fr: "J'ai mal à la tête et je tousse.", en: "My head hurts and I have a cough." } },
      { speaker: "Mutter", de: "Dann bleib zu Hause und ruh dich aus!", tr: { ar: "إذن ابقَ في البيت واسترِح!", fr: "Alors reste à la maison et repose-toi !", en: "Then stay home and rest!" } },
      { speaker: "Sohn", de: "Soll ich ein Medikament nehmen?", tr: { ar: "هل ينبغي أن آخذ دواءً؟", fr: "Dois-je prendre un médicament ?", en: "Should I take some medicine?" } },
    ],
    questions: [
      { q: { de: "Was tut dem Sohn weh?", ar: "ماذا يؤلم الابن؟", fr: "Où le fils a-t-il mal ?", en: "What hurts the son?" }, a: { de: "Der Kopf.", ar: "الرأس.", fr: "La tête.", en: "His head." } },
      { q: { de: "Was soll er machen?", ar: "ماذا ينبغي أن يفعل؟", fr: "Que doit-il faire ?", en: "What should he do?" }, a: { de: "Zu Hause bleiben und sich ausruhen.", ar: "يبقى في البيت ويستريح.", fr: "Rester à la maison et se reposer.", en: "Stay home and rest." } },
    ],
    speaking: [
      { de: "Sagen Sie, was Ihnen weh tut.", ar: "قل ما يؤلمك.", fr: "Dites où vous avez mal.", en: "Say what hurts." },
      { de: "Geben Sie einem kranken Freund Rat mit Imperativ (du).", ar: "انصح صديقاً مريضاً بصيغة الأمر (du).", fr: "Donnez un conseil à un ami malade à l'impératif (du).", en: "Advise a sick friend using the imperative (du)." },
    ],
  },
  lesenSchreiben: {
    text: "Liebe Nina, ich kann heute leider nicht kommen. Ich bin krank: Mein Hals tut weh und ich habe Fieber. Der Arzt sagt, ich soll mich ausruhen und viel Tee trinken. Ich soll auch ein Medikament zweimal am Tag nehmen. Morgen soll es mir besser gehen. Kannst du mir die Hausaufgaben schicken? Danke und bis bald, Lea.",
    textTr: {
      ar: "عزيزتي نينا، للأسف لا أستطيع الحضور اليوم. أنا مريضة: حلقي يؤلمني ولديّ حمّى. يقول الطبيب إنّ عليّ أن أستريح وأشرب شاياً كثيراً. وعليّ أيضاً أن آخذ دواءً مرّتين في اليوم. غداً يُفترض أن أتحسّن. هل يمكنك أن ترسلي لي الواجبات؟ شكراً وإلى اللقاء، لِيا.",
      fr: "Chère Nina, je ne peux malheureusement pas venir aujourd'hui. Je suis malade : j'ai mal à la gorge et de la fièvre. Le médecin dit que je dois me reposer et boire beaucoup de thé. Je dois aussi prendre un médicament deux fois par jour. Demain, je devrais aller mieux. Peux-tu m'envoyer les devoirs ? Merci et à bientôt, Lea.",
      en: "Dear Nina, unfortunately I can't come today. I'm ill: my throat hurts and I have a fever. The doctor says I should rest and drink lots of tea. I should also take medicine twice a day. Tomorrow I should feel better. Can you send me the homework? Thanks and see you soon, Lea.",
    },
    questions: [
      { q: { de: "Was tut Lea weh?", ar: "ماذا يؤلم لِيا؟", fr: "Où Lea a-t-elle mal ?", en: "What hurts Lea?" }, a: { de: "Der Hals.", ar: "الحلق.", fr: "La gorge.", en: "Her throat." } },
      { q: { de: "Was soll sie laut Arzt tun?", ar: "ماذا ينبغي أن تفعل حسب الطبيب؟", fr: "Que doit-elle faire selon le médecin ?", en: "What should she do per the doctor?" }, a: { de: "Sich ausruhen und viel Tee trinken.", ar: "تستريح وتشرب شاياً كثيراً.", fr: "Se reposer et boire beaucoup de thé.", en: "Rest and drink lots of tea." } },
    ],
    writingPrompt: { ar: "اكتب رسالة قصيرة: أنت مريض، صِف الألم وما ينبغي أن تفعله (sollen + weh tun).", fr: "Écrivez un court message : vous êtes malade, décrivez la douleur et ce que vous devez faire (sollen + weh tun).", en: "Write a short message: you're ill, describe the pain and what you should do (sollen + weh tun)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت أجزاء الجسم ووصف الألم، والفعل sollen، وتعبير «tut mir weh» (Dativ)، وصيغة الأمر (du) للنصائح.",
      fr: "Vous avez appris les parties du corps, la douleur, le modal sollen, « tut mir weh » (datif) et l'impératif (du) pour conseiller.",
      en: "You learned body parts, pain, the modal sollen, “tut mir weh” (dative), and the imperative (du) for advice.",
    },
    vocab: ["der Körper / der Kopf / der Bauch", "der Zahn / der Rücken / die Hand", "das Fieber / der Husten / die Schmerzen", "sollen / weh tun", "gesund / krank"],
    grammar: [
      { ar: "sollen: ich soll … + مصدر في النهاية", fr: "sollen : ich soll … + infinitif en fin", en: "sollen: ich soll … + infinitive at the end" },
      { ar: "… tut mir weh (الجزء فاعل، الشخص Dativ)", fr: "… tut mir weh (partie = sujet, personne = datif)", en: "… tut mir weh (part = subject, person = dative)" },
      { ar: "الأمر (du): Trink! Nimm! Bleib!", fr: "impératif (du) : Trink ! Nimm ! Bleib !", en: "imperative (du): Trink! Nimm! Bleib!" },
    ],
    expressions: ["Was tut Ihnen weh?", "Ich soll mich ausruhen.", "Gute Besserung!"],
  },
  wiederholung: {
    overview: {
      ar: "راجع sollen وتعبير الألم وصيغة الأمر، وتدرّب على حوار عند الطبيب.",
      fr: "Révisez sollen, la douleur et l'impératif ; jouez un dialogue chez le médecin.",
      en: "Review sollen, pain and the imperative; role-play a doctor's dialogue.",
    },
    points: [
      { de: "Ich soll diese Übung machen.", ar: "sollen + مصدر في النهاية.", fr: "sollen + infinitif en fin.", en: "sollen + infinitive at the end." },
      { de: "Der Kopf tut mir weh.", ar: "weh tun + Dativ.", fr: "weh tun + datif.", en: "weh tun + dative." },
      { de: "Trink viel! Ruh dich aus!", ar: "الأمر (du) للنصائح.", fr: "impératif (du) pour conseils.", en: "imperative (du) for advice." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "صرّف sollen لـ «ich».", fr: "Conjuguez sollen pour « ich ».", en: "Conjugate sollen for “ich”." }, question: "Ich ___ diese Übung machen.", options: ["soll", "sollst", "sollen"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "أكمل بضمير Dativ لـ «ich».", fr: "Complétez le datif de « ich ».", en: "Fill in the dative of “ich”." }, question: "Der Kopf tut ___ weh.", answer: "mir" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق جزء الجسم مع ترجمته.", fr: "Associez la partie du corps à sa traduction.", en: "Match the body part to its translation." },
      pairs: [
        { de: "der Kopf", tr: { ar: "الرأس", fr: "la tête", en: "the head" } },
        { de: "der Bauch", tr: { ar: "البطن", fr: "le ventre", en: "the belly" } },
        { de: "der Zahn", tr: { ar: "السنّ", fr: "la dent", en: "the tooth" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "كوّن الأمر (du) من trinken.", fr: "Impératif (du) de trinken.", en: "Imperative (du) of trinken." }, question: "___ viel Wasser!", answer: "Trink" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر فعل الألم الصحيح (مفرد).", fr: "Choisissez le verbe de douleur (sing.).", en: "Choose the pain verb (singular)." }, question: "Der Zahn ___ mir weh.", options: ["tut", "tun", "tust"], correct: 0 },
    { id: "t2", type: "mcq", prompt: { ar: "أين يأتي المصدر مع sollen؟", fr: "Où va l'infinitif avec sollen ?", en: "Where does the infinitive go with sollen?" }, question: "richtig:", options: ["Du sollst dich ausruhen.", "Du sollst ausruhen dich.", "Du ausruhen sollst dich."], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "كوّن الأمر (du) من nehmen.", fr: "Impératif (du) de nehmen.", en: "Imperative (du) of nehmen." }, question: "___ das Medikament!", answer: "Nimm" },
    { id: "t4", type: "mcq", prompt: { ar: "ما عكس «gesund»؟", fr: "Contraire de « gesund » ?", en: "Opposite of “gesund”?" }, question: "gesund ↔", options: ["krank", "müde", "kalt"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «das Fieber»؟", fr: "Que signifie « das Fieber » ?", en: "What does “das Fieber” mean?" }, question: "das Fieber", options: ["الحمّى / la fièvre / fever", "السعال / la toux / cough", "الدواء / le médicament / the medicine"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A1.2 · Lektion 19 — „Jetzt sei doch nicht gleich sauer!“ (Im Haushalt)*/
/* Grammatik: Imperativ (du/ihr/Sie) inkl. sei · Haushaltsverben · Partikel */
/* ===================================================================== */

const L19: LessonContent = {
  lernziele: [
    { ar: "تسمية أعمال المنزل والتعبير عن المشاعر.", fr: "Nommer les tâches ménagères et exprimer des émotions.", en: "Name household chores and express feelings." },
    { ar: "استعمال صيغة الأمر بكلّ صيغها (du/ihr/Sie) بما فيها sei.", fr: "Utiliser l'impératif (du/ihr/Sie), y compris sei.", en: "Use the imperative (du/ihr/Sie), including sei." },
    { ar: "استعمال الأفعال المنفصلة في المنزل.", fr: "Utiliser les verbes séparables à la maison.", en: "Use separable verbs for housework." },
    { ar: "تلطيف الطلب بأدوات مثل doch/mal.", fr: "Adoucir une demande avec doch/mal.", en: "Soften a request with doch/mal." },
  ],
  wortschatz: [
    { de: "Haushalt", article: "der", plural: "Haushalte", tr: { ar: "أعمال المنزل", fr: "le ménage", en: "the household" }, example: { de: "Wir teilen den Haushalt.", ar: "نتقاسم أعمال المنزل.", fr: "Nous partageons le ménage.", en: "We share the housework." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Küche", article: "die", plural: "Küchen", tr: { ar: "المطبخ", fr: "la cuisine", en: "the kitchen" }, example: { de: "Räum die Küche auf!", ar: "رتّب المطبخ!", fr: "Range la cuisine !", en: "Tidy up the kitchen!" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Müll", article: "der", plural: "—", tr: { ar: "القمامة", fr: "les ordures", en: "the rubbish" }, example: { de: "Bring den Müll raus!", ar: "أخرِج القمامة!", fr: "Sors les ordures !", en: "Take out the rubbish!" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Wäsche", article: "die", plural: "—", tr: { ar: "الغسيل", fr: "le linge", en: "the laundry" }, example: { de: "Ich mache die Wäsche.", ar: "أقوم بالغسيل.", fr: "Je fais la lessive.", en: "I do the laundry." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Geschirr", article: "das", plural: "—", tr: { ar: "الأواني", fr: "la vaisselle", en: "the dishes" }, example: { de: "Spül bitte das Geschirr!", ar: "اغسل الأواني من فضلك!", fr: "Fais la vaisselle, s'il te plaît !", en: "Please wash the dishes!" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "aufräumen", tr: { ar: "يرتّب", fr: "ranger", en: "to tidy up" }, example: { de: "Räum dein Zimmer auf!", ar: "رتّب غرفتك!", fr: "Range ta chambre !", en: "Tidy your room!" }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "abwaschen", tr: { ar: "يغسل (الأواني)", fr: "faire la vaisselle", en: "to wash up" }, example: { de: "Wäschst du bitte ab?", ar: "هل تغسل الأواني من فضلك؟", fr: "Tu fais la vaisselle, s'il te plaît ?", en: "Will you wash up, please?" }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "putzen", tr: { ar: "ينظّف", fr: "nettoyer", en: "to clean" }, example: { de: "Ich putze das Bad.", ar: "أنظّف الحمّام.", fr: "Je nettoie la salle de bain.", en: "I clean the bathroom." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "kochen", tr: { ar: "يطبخ", fr: "cuisiner", en: "to cook" }, example: { de: "Heute koche ich.", ar: "اليوم أطبخ.", fr: "Aujourd'hui, je cuisine.", en: "Today I cook." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "staubsaugen", tr: { ar: "يكنس بالمكنسة الكهربائية", fr: "passer l'aspirateur", en: "to vacuum" }, example: { de: "Saug bitte das Wohnzimmer!", ar: "اكنس غرفة الجلوس من فضلك!", fr: "Passe l'aspirateur au salon !", en: "Vacuum the living room, please!" }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "helfen", tr: { ar: "يساعد", fr: "aider", en: "to help" }, example: { de: "Hilf mir bitte!", ar: "ساعدني من فضلك!", fr: "Aide-moi, s'il te plaît !", en: "Help me, please!" }, category: { ar: "فعل + Dativ", fr: "verbe + datif", en: "verb + dative" } },
    { de: "sauer", tr: { ar: "غاضب / منزعج", fr: "fâché", en: "annoyed / cross" }, example: { de: "Sei nicht sauer!", ar: "لا تغضب!", fr: "Ne sois pas fâché !", en: "Don't be cross!" }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "böse", tr: { ar: "غاضب / شرير", fr: "en colère / méchant", en: "angry / mean" }, example: { de: "Bist du böse auf mich?", ar: "هل أنت غاضب منّي؟", fr: "Es-tu en colère contre moi ?", en: "Are you angry with me?" }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "müde", tr: { ar: "متعب", fr: "fatigué", en: "tired" }, example: { de: "Ich bin heute sehr müde.", ar: "أنا متعب جدّاً اليوم.", fr: "Je suis très fatigué aujourd'hui.", en: "I'm very tired today." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "gestresst", tr: { ar: "متوتّر", fr: "stressé", en: "stressed" }, example: { de: "Sie ist oft gestresst.", ar: "هي غالباً متوتّرة.", fr: "Elle est souvent stressée.", en: "She's often stressed." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "ordentlich", tr: { ar: "مرتّب / منظّم", fr: "ordonné", en: "tidy" }, example: { de: "Sein Zimmer ist ordentlich.", ar: "غرفته مرتّبة.", fr: "Sa chambre est ordonnée.", en: "His room is tidy." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "schmutzig", tr: { ar: "متّسخ", fr: "sale", en: "dirty" }, example: { de: "Der Boden ist schmutzig.", ar: "الأرضية متّسخة.", fr: "Le sol est sale.", en: "The floor is dirty." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "gleich", tr: { ar: "فوراً / حالاً", fr: "tout de suite", en: "right away" }, example: { de: "Sei nicht gleich sauer!", ar: "لا تغضب فوراً!", fr: "Ne te fâche pas tout de suite !", en: "Don't get cross right away!" }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "zusammen", tr: { ar: "معاً", fr: "ensemble", en: "together" }, example: { de: "Machen wir das zusammen!", ar: "لنفعل ذلك معاً!", fr: "Faisons-le ensemble !", en: "Let's do it together!" }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "der Streit", tr: { ar: "الشِّجار / الخلاف", fr: "la dispute", en: "the argument" }, example: { de: "Wir hatten einen kleinen Streit.", ar: "كان بيننا شجار صغير.", fr: "Nous avons eu une petite dispute.", en: "We had a small argument." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "aufhängen", tr: { ar: "يعلّق (الغسيل)", fr: "étendre (le linge)", en: "to hang up" }, example: { de: "Häng die Wäsche auf!", ar: "علّق الغسيل!", fr: "Étends le linge !", en: "Hang up the laundry!" }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "sich entschuldigen", tr: { ar: "يعتذر", fr: "s'excuser", en: "to apologise" }, example: { de: "Ich entschuldige mich.", ar: "أعتذر.", fr: "Je m'excuse.", en: "I apologise." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
  ],
  grammatik: [
    {
      title: { ar: "صيغة الأمر: du / ihr / Sie (وsei)", fr: "L'impératif : du / ihr / Sie (et sei)", en: "The imperative: du / ihr / Sie (and sei)" },
      explanation: {
        ar: "du: احذف -st والضمير (du machst → Mach!). ihr: كصيغة الحاضر بلا ضمير (ihr macht → Macht!). Sie: الفعل + Sie (Machen Sie!). sein شاذّ: Sei! / Seid! / Seien Sie!",
        fr: "du : on enlève -st et le pronom (du machst → Mach !). ihr : comme le présent sans pronom (ihr macht → Macht !). Sie : verbe + Sie (Machen Sie !). sein est irrégulier : Sei ! / Seid ! / Seien Sie !",
        en: "du: drop -st and pronoun (du machst → Mach!). ihr: like the present without pronoun (ihr macht → Macht!). Sie: verb + Sie (Machen Sie!). sein is irregular: Sei! / Seid! / Seien Sie!",
      },
      table: {
        headers: ["Verb", "du", "ihr", "Sie"],
        rows: [
          ["machen", "Mach!", "Macht!", "Machen Sie!"],
          ["aufräumen", "Räum auf!", "Räumt auf!", "Räumen Sie auf!"],
          ["sein", "Sei!", "Seid!", "Seien Sie!"],
        ],
      },
      examples: [
        { de: "Jetzt sei doch nicht gleich sauer!", ar: "لا تغضب فوراً الآن!", fr: "Ne te fâche pas tout de suite !", en: "Now don't get cross right away!" },
        { de: "Räum bitte dein Zimmer auf!", ar: "رتّب غرفتك من فضلك!", fr: "Range ta chambre, s'il te plaît !", en: "Please tidy your room!" },
      ],
      mistakes: [
        { wrong: "Du sei nicht sauer!", right: "Sei nicht sauer!", note: { ar: "في الأمر نحذف الضمير du.", fr: "À l'impératif, on enlève le pronom du.", en: "In the imperative drop the pronoun du." } },
      ],
    },
    {
      title: { ar: "أفعال المنزل المنفصلة", fr: "Les verbes séparables du ménage", en: "Separable household verbs" },
      explanation: {
        ar: "كثير من أعمال المنزل أفعال منفصلة: aufräumen, abwaschen, aufhängen, staubsaugen. في الأمر والحاضر تذهب السابقة للنهاية: «Räum die Küche auf!» / «Ich räume auf».",
        fr: "Beaucoup de tâches ménagères sont des verbes séparables : aufräumen, abwaschen, aufhängen, staubsaugen. Le préfixe va en fin : « Räum die Küche auf ! » / « Ich räume auf ».",
        en: "Many chores are separable verbs: aufräumen, abwaschen, aufhängen, staubsaugen. The prefix goes to the end: “Räum die Küche auf!” / “Ich räume auf”.",
      },
      examples: [
        { de: "Häng bitte die Wäsche auf!", ar: "علّق الغسيل من فضلك!", fr: "Étends le linge, s'il te plaît !", en: "Hang up the laundry, please!" },
        { de: "Ich wasche jeden Abend ab.", ar: "أغسل الأواني كلّ مساء.", fr: "Je fais la vaisselle chaque soir.", en: "I wash up every evening." },
      ],
      mistakes: [
        { wrong: "Räum auf die Küche!", right: "Räum die Küche auf!", note: { ar: "السابقة auf في النهاية.", fr: "Le préfixe auf en fin.", en: "The prefix auf goes to the end." } },
      ],
    },
    {
      title: { ar: "أدوات التلطيف doch / mal / bitte", fr: "Les particules doch / mal / bitte", en: "Softening particles doch / mal / bitte" },
      explanation: {
        ar: "في الأمر نلطّف الطلب بأدوات بعد الفعل: doch (للإقناع/التهدئة)، mal (طلب خفيف)، bitte (من فضلك). مثال: «Hilf mir doch mal bitte!».",
        fr: "À l'impératif, on adoucit avec des particules après le verbe : doch (insistance/apaisement), mal (demande légère), bitte (s'il te plaît). Ex. : « Hilf mir doch mal bitte ! ».",
        en: "In the imperative, soften with particles after the verb: doch (persuasion/calming), mal (light request), bitte (please). E.g.: “Hilf mir doch mal bitte!”.",
      },
      examples: [
        { de: "Komm doch mal her!", ar: "تعال إلى هنا!", fr: "Viens donc ici !", en: "Do come here!" },
        { de: "Mach bitte das Fenster zu!", ar: "أغلق النافذة من فضلك!", fr: "Ferme la fenêtre, s'il te plaît !", en: "Please close the window!" },
      ],
    },
  ],
  redemittel: [
    { de: "Räum bitte … auf!", tr: { ar: "رتّب … من فضلك!", fr: "Range … s'il te plaît !", en: "Please tidy …!" } },
    { de: "Kannst du mir (bitte) helfen?", tr: { ar: "هل يمكنك مساعدتي (من فضلك)؟", fr: "Peux-tu m'aider (s'il te plaît) ?", en: "Can you help me (please)?" } },
    { de: "Sei (doch) nicht sauer!", tr: { ar: "لا تغضب!", fr: "Ne sois pas fâché !", en: "Don't be cross!" } },
    { de: "Machen wir das zusammen.", tr: { ar: "لنفعل ذلك معاً.", fr: "Faisons-le ensemble.", en: "Let's do it together." } },
    { de: "Es tut mir leid. / Ich entschuldige mich.", tr: { ar: "آسف. / أعتذر.", fr: "Je suis désolé. / Je m'excuse.", en: "I'm sorry. / I apologise." } },
    { de: "Heute bin ich dran.", tr: { ar: "اليوم دوري.", fr: "Aujourd'hui, c'est mon tour.", en: "Today it's my turn." } },
  ],
  dialog: [
    { speaker: "Tim", de: "Die Küche ist total schmutzig! Räum bitte auf!", tr: { ar: "المطبخ متّسخ تماماً! رتّب من فضلك!", fr: "La cuisine est toute sale ! Range, s'il te plaît !", en: "The kitchen is totally dirty! Please tidy up!" } },
    { speaker: "Jan", de: "Jetzt sei doch nicht gleich sauer! Ich bin müde.", tr: { ar: "لا تغضب فوراً! أنا متعب.", fr: "Ne te fâche pas tout de suite ! Je suis fatigué.", en: "Now don't get cross right away! I'm tired." } },
    { speaker: "Tim", de: "Ich bin auch müde. Hilf mir doch mal!", tr: { ar: "وأنا متعب أيضاً. ساعدني إذن!", fr: "Moi aussi je suis fatigué. Aide-moi donc !", en: "I'm tired too. Do help me!" } },
    { speaker: "Jan", de: "Okay, okay. Ich wasche ab und du räumst auf?", tr: { ar: "حسناً حسناً. أنا أغسل الأواني وأنت ترتّب؟", fr: "D'accord. Je fais la vaisselle et tu ranges ?", en: "Okay, okay. I wash up and you tidy?" } },
    { speaker: "Tim", de: "Gut. Machen wir das zusammen.", tr: { ar: "جيّد. لنفعل ذلك معاً.", fr: "Bien. Faisons-le ensemble.", en: "Good. Let's do it together." } },
    { speaker: "Jan", de: "Und tut mir leid wegen gestern.", tr: { ar: "وأعتذر بخصوص الأمس.", fr: "Et désolé pour hier.", en: "And sorry about yesterday." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Mutter", de: "Kinder, bringt bitte den Müll raus und saugt das Wohnzimmer!", tr: { ar: "يا أطفال، أخرجوا القمامة واكنسوا غرفة الجلوس!", fr: "Les enfants, sortez les ordures et passez l'aspirateur au salon !", en: "Kids, take out the rubbish and vacuum the living room!" } },
      { speaker: "Lisa", de: "Immer wir! Sei nicht böse, aber das ist unfair.", tr: { ar: "دائماً نحن! لا تغضبي، لكن هذا ليس عادلاً.", fr: "Toujours nous ! Ne sois pas fâchée, mais c'est injuste.", en: "Always us! Don't be angry, but that's unfair." } },
      { speaker: "Mutter", de: "Macht es doch zusammen, dann geht es schnell.", tr: { ar: "افعلوه معاً، فيكون أسرع.", fr: "Faites-le ensemble, ça ira vite.", en: "Just do it together, then it'll be quick." } },
      { speaker: "Lisa", de: "Okay. Tom, hilf mir mal!", tr: { ar: "حسناً. توم، ساعدني!", fr: "D'accord. Tom, aide-moi !", en: "Okay. Tom, help me!" } },
    ],
    questions: [
      { q: { de: "Was sollen die Kinder machen?", ar: "ماذا على الأطفال أن يفعلوا؟", fr: "Que doivent faire les enfants ?", en: "What should the kids do?" }, a: { de: "Den Müll rausbringen und staubsaugen.", ar: "إخراج القمامة والكنس.", fr: "Sortir les ordures et passer l'aspirateur.", en: "Take out the rubbish and vacuum." } },
      { q: { de: "Was ist Lisas Lösung?", ar: "ما حلّ ليزا؟", fr: "Quelle est la solution de Lisa ?", en: "What's Lisa's solution?" }, a: { de: "Zusammen machen.", ar: "فعله معاً.", fr: "Le faire ensemble.", en: "Doing it together." } },
    ],
    speaking: [
      { de: "Geben Sie drei Befehle im Haushalt (Imperativ du).", ar: "أعطِ ثلاثة أوامر منزلية (أمر du).", fr: "Donnez trois ordres ménagers (impératif du).", en: "Give three household commands (du imperative)." },
      { de: "Beruhigen Sie jemanden: „Sei nicht sauer, …“.", ar: "هدّئ شخصاً: «لا تغضب، …».", fr: "Apaisez quelqu'un : « Ne sois pas fâché, … ».", en: "Calm someone: “Don't be cross, …”." },
    ],
  },
  lesenSchreiben: {
    text: "Liebe Mama, ich weiß, mein Zimmer ist nicht ordentlich und die Küche ist schmutzig. Sei bitte nicht gleich sauer! Ich hatte viel Stress in der Schule. Heute Abend räume ich mein Zimmer auf, wasche das Geschirr ab und bringe den Müll raus. Morgen helfe ich auch mit der Wäsche. Das verspreche ich! Es tut mir leid. Dein Max.",
    textTr: {
      ar: "عزيزتي ماما، أعلم أنّ غرفتي ليست مرتّبة والمطبخ متّسخ. أرجوكِ لا تغضبي فوراً! كان لديّ ضغط كبير في المدرسة. هذا المساء سأرتّب غرفتي، وأغسل الأواني، وأخرج القمامة. وغداً سأساعد في الغسيل أيضاً. أعدكِ بذلك! أنا آسف. ابنكِ ماكس.",
      fr: "Chère maman, je sais, ma chambre n'est pas rangée et la cuisine est sale. Ne te fâche pas tout de suite, s'il te plaît ! J'ai eu beaucoup de stress à l'école. Ce soir, je range ma chambre, je fais la vaisselle et je sors les ordures. Demain, j'aide aussi avec le linge. Je le promets ! Je suis désolé. Ton Max.",
      en: "Dear Mum, I know my room isn't tidy and the kitchen is dirty. Please don't get cross right away! I had a lot of stress at school. This evening I'll tidy my room, wash the dishes and take out the rubbish. Tomorrow I'll help with the laundry too. I promise! I'm sorry. Your Max.",
    },
    questions: [
      { q: { de: "Warum war Max nachlässig?", ar: "لماذا كان ماكس مهملاً؟", fr: "Pourquoi Max a-t-il été négligent ?", en: "Why was Max careless?" }, a: { de: "Er hatte Stress in der Schule.", ar: "كان لديه ضغط في المدرسة.", fr: "Il avait du stress à l'école.", en: "He had stress at school." } },
      { q: { de: "Was macht er heute Abend?", ar: "ماذا سيفعل هذا المساء؟", fr: "Que fait-il ce soir ?", en: "What does he do this evening?" }, a: { de: "Aufräumen, abwaschen, Müll rausbringen.", ar: "يرتّب، يغسل الأواني، يخرج القمامة.", fr: "Ranger, faire la vaisselle, sortir les ordures.", en: "Tidy, wash up, take out the rubbish." } },
    ],
    writingPrompt: { ar: "اكتب رسالة قصيرة تعتذر فيها وتعِد بثلاثة أعمال منزلية (أمر + أفعال منفصلة).", fr: "Écrivez un court message pour vous excuser et promettre trois tâches ménagères (impératif + verbes séparables).", en: "Write a short message apologising and promising three chores (imperative + separable verbs)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت أعمال المنزل والمشاعر، وصيغة الأمر بكلّ صيغها (du/ihr/Sie وsei)، وأفعال المنزل المنفصلة، وأدوات التلطيف.",
      fr: "Vous avez appris les tâches ménagères et les émotions, l'impératif (du/ihr/Sie et sei), les verbes séparables du ménage et les particules.",
      en: "You learned chores and feelings, the imperative (du/ihr/Sie and sei), separable household verbs, and softening particles.",
    },
    vocab: ["der Haushalt / der Müll / die Wäsche", "aufräumen / abwaschen / aufhängen", "putzen / kochen / helfen", "sauer / böse / müde", "doch / mal / bitte"],
    grammar: [
      { ar: "الأمر: Mach! Macht! Machen Sie! · Sei!", fr: "impératif : Mach ! Macht ! Machen Sie ! · Sei !", en: "imperative: Mach! Macht! Machen Sie! · Sei!" },
      { ar: "الفعل المنفصل في الأمر: Räum … auf!", fr: "verbe séparable à l'impératif : Räum … auf !", en: "separable verb in the imperative: Räum … auf!" },
      { ar: "أدوات التلطيف doch / mal / bitte", fr: "particules doch / mal / bitte", en: "softening particles doch / mal / bitte" },
    ],
    expressions: ["Räum bitte auf!", "Sei nicht sauer!", "Machen wir das zusammen."],
  },
  wiederholung: {
    overview: {
      ar: "راجع صيغ الأمر وأفعال المنزل المنفصلة، وتدرّب على طلب المساعدة وتهدئة خلاف.",
      fr: "Révisez l'impératif et les verbes séparables du ménage ; demandez de l'aide et apaisez une dispute.",
      en: "Review the imperative and separable chore verbs; ask for help and calm an argument.",
    },
    points: [
      { de: "Mach! / Macht! / Machen Sie!", ar: "صيغ الأمر الثلاث.", fr: "les trois formes d'impératif.", en: "the three imperative forms." },
      { de: "Sei nicht sauer!", ar: "أمر sein شاذّ.", fr: "impératif irrégulier de sein.", en: "irregular imperative of sein." },
      { de: "Räum die Küche auf!", ar: "السابقة في النهاية.", fr: "le préfixe en fin.", en: "prefix at the end." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "كوّن أمر du من «aufräumen».", fr: "Impératif du de « aufräumen ».", en: "du imperative of “aufräumen”." }, question: "___ dein Zimmer ___!", options: ["Räum … auf", "Aufräum … —", "Räumst … auf"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "اكتب أمر sein لـ du.", fr: "Écrivez l'impératif de sein (du).", en: "Write the sein imperative (du)." }, question: "___ nicht sauer!", answer: "Sei" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق العمل المنزلي مع ترجمته.", fr: "Associez la tâche à sa traduction.", en: "Match the chore to its translation." },
      pairs: [
        { de: "aufräumen", tr: { ar: "يرتّب", fr: "ranger", en: "to tidy up" } },
        { de: "abwaschen", tr: { ar: "يغسل الأواني", fr: "faire la vaisselle", en: "to wash up" } },
        { de: "staubsaugen", tr: { ar: "يكنس", fr: "passer l'aspirateur", en: "to vacuum" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "أين تأتي السابقة في الأمر؟", fr: "Où va le préfixe à l'impératif ?", en: "Where does the prefix go in the imperative?" }, question: "richtig:", options: ["Häng die Wäsche auf!", "Aufhäng die Wäsche!", "Häng auf die Wäsche!"], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "كوّن أمر du من «helfen».", fr: "Impératif du de « helfen ».", en: "du imperative of “helfen”." }, question: "___ mir bitte!", answer: "Hilf" },
    { id: "t2", type: "mcq", prompt: { ar: "اختر أمر Sie من «machen».", fr: "Impératif Sie de « machen ».", en: "Sie imperative of “machen”." }, question: "___ das Fenster zu!", options: ["Machen Sie", "Sie machen", "Macht Sie"], correct: 0 },
    { id: "t3", type: "mcq", prompt: { ar: "ما معنى «der Müll»؟", fr: "Que signifie « der Müll » ?", en: "What does “der Müll” mean?" }, question: "der Müll", options: ["القمامة / les ordures / the rubbish", "الغسيل / le linge / the laundry", "الأواني / la vaisselle / the dishes"], correct: 0 },
    { id: "t4", type: "fill", prompt: { ar: "كوّن أمر ihr من «machen».", fr: "Impératif ihr de « machen ».", en: "ihr imperative of “machen”." }, question: "___ eure Hausaufgaben!", answer: "Macht" },
    { id: "t5", type: "mcq", prompt: { ar: "ما عكس «schmutzig»؟", fr: "Contraire de « schmutzig » ?", en: "Opposite of “schmutzig”?" }, question: "schmutzig ↔", options: ["sauber / ordentlich", "sauer", "müde"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A1.2 · Lektion 20 — „Das Team sieht sehr sympathisch aus!“           */
/* (Aussehen und Charakter) · Grammatik: aussehen · Adjektive+sein · Grad  */
/* ===================================================================== */

const L20: LessonContent = {
  lernziele: [
    { ar: "وصف مظهر الأشخاص وطباعهم.", fr: "Décrire l'apparence et le caractère des personnes.", en: "Describe people's appearance and character." },
    { ar: "استعمال الفعل aussehen (يبدو).", fr: "Utiliser le verbe aussehen (avoir l'air).", en: "Use the verb aussehen (to look)." },
    { ar: "وصف الطباع بصفات + sein/wirken.", fr: "Décrire le caractère avec adjectifs + sein/wirken.", en: "Describe character with adjectives + sein/wirken." },
    { ar: "تدريج الصفة (sehr / ziemlich / zu / nicht so).", fr: "Graduer l'adjectif (sehr / ziemlich / zu / nicht so).", en: "Grade adjectives (sehr / ziemlich / zu / nicht so)." },
  ],
  wortschatz: [
    { de: "Team", article: "das", plural: "Teams", tr: { ar: "الفريق", fr: "l'équipe", en: "the team" }, example: { de: "Das Team sieht sympathisch aus.", ar: "الفريق يبدو لطيفاً.", fr: "L'équipe a l'air sympathique.", en: "The team looks likeable." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Aussehen", article: "das", plural: "—", tr: { ar: "المظهر", fr: "l'apparence", en: "the appearance" }, example: { de: "Das Aussehen ist nicht alles.", ar: "المظهر ليس كلّ شيء.", fr: "L'apparence n'est pas tout.", en: "Appearance isn't everything." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Charakter", article: "der", plural: "Charaktere", tr: { ar: "الطبع / الشخصية", fr: "le caractère", en: "the character" }, example: { de: "Sie hat einen guten Charakter.", ar: "لديها طبع جيّد.", fr: "Elle a bon caractère.", en: "She has a good character." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Haar", article: "das", plural: "Haare", tr: { ar: "الشَّعر", fr: "les cheveux", en: "the hair" }, example: { de: "Er hat kurze Haare.", ar: "لديه شعر قصير.", fr: "Il a les cheveux courts.", en: "He has short hair." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Augen", article: "die", plural: "Augen", tr: { ar: "العيون", fr: "les yeux", en: "the eyes" }, example: { de: "Sie hat blaue Augen.", ar: "لديها عيون زرقاء.", fr: "Elle a les yeux bleus.", en: "She has blue eyes." }, category: { ar: "اسم (جمع)", fr: "nom (pluriel)", en: "noun (plural)" } },
    { de: "sympathisch", tr: { ar: "لطيف / محبوب", fr: "sympathique", en: "likeable" }, example: { de: "Der neue Kollege ist sympathisch.", ar: "الزميل الجديد لطيف.", fr: "Le nouveau collègue est sympathique.", en: "The new colleague is likeable." }, category: { ar: "صفة طبع", fr: "adjectif de caractère", en: "character adjective" } },
    { de: "freundlich", tr: { ar: "ودود", fr: "aimable", en: "friendly" }, example: { de: "Die Chefin ist freundlich.", ar: "المديرة ودودة.", fr: "La cheffe est aimable.", en: "The boss is friendly." }, category: { ar: "صفة طبع", fr: "adjectif de caractère", en: "character adjective" } },
    { de: "nett", tr: { ar: "لطيف", fr: "gentil", en: "nice" }, example: { de: "Alle sind sehr nett.", ar: "الجميع لطفاء جدّاً.", fr: "Tout le monde est très gentil.", en: "Everyone is very nice." }, category: { ar: "صفة طبع", fr: "adjectif de caractère", en: "character adjective" } },
    { de: "ruhig", tr: { ar: "هادئ", fr: "calme", en: "calm" }, example: { de: "Er ist ein ruhiger Mensch.", ar: "هو شخص هادئ.", fr: "C'est une personne calme.", en: "He's a calm person." }, category: { ar: "صفة طبع", fr: "adjectif de caractère", en: "character adjective" } },
    { de: "lustig", tr: { ar: "مرح / مضحك", fr: "drôle / amusant", en: "funny" }, example: { de: "Meine Freundin ist sehr lustig.", ar: "صديقتي مرحة جدّاً.", fr: "Mon amie est très drôle.", en: "My friend is very funny." }, category: { ar: "صفة طبع", fr: "adjectif de caractère", en: "character adjective" } },
    { de: "ernst", tr: { ar: "جادّ", fr: "sérieux", en: "serious" }, example: { de: "Der Lehrer wirkt ernst.", ar: "يبدو المعلّم جادّاً.", fr: "L'enseignant paraît sérieux.", en: "The teacher seems serious." }, category: { ar: "صفة طبع", fr: "adjectif de caractère", en: "character adjective" } },
    { de: "schüchtern", tr: { ar: "خجول", fr: "timide", en: "shy" }, example: { de: "Am Anfang war sie schüchtern.", ar: "في البداية كانت خجولة.", fr: "Au début, elle était timide.", en: "At first she was shy." }, category: { ar: "صفة طبع", fr: "adjectif de caractère", en: "character adjective" } },
    { de: "groß", tr: { ar: "طويل / كبير", fr: "grand", en: "tall / big" }, example: { de: "Er ist groß und schlank.", ar: "هو طويل ونحيف.", fr: "Il est grand et mince.", en: "He's tall and slim." }, category: { ar: "صفة مظهر", fr: "adjectif d'apparence", en: "appearance adjective" } },
    { de: "schlank", tr: { ar: "نحيف / رشيق", fr: "mince", en: "slim" }, example: { de: "Sie ist schlank.", ar: "هي رشيقة.", fr: "Elle est mince.", en: "She's slim." }, category: { ar: "صفة مظهر", fr: "adjectif d'apparence", en: "appearance adjective" } },
    { de: "jung", tr: { ar: "شابّ", fr: "jeune", en: "young" }, example: { de: "Das Team ist ziemlich jung.", ar: "الفريق شابّ إلى حدّ ما.", fr: "L'équipe est assez jeune.", en: "The team is quite young." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "aussehen", tr: { ar: "يبدو (مظهراً)", fr: "avoir l'air", en: "to look / appear" }, example: { de: "Du siehst heute müde aus.", ar: "تبدو متعباً اليوم.", fr: "Tu as l'air fatigué aujourd'hui.", en: "You look tired today." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "wirken", tr: { ar: "يبدو / يترك انطباعاً", fr: "paraître / donner l'impression", en: "to seem" }, example: { de: "Er wirkt sehr freundlich.", ar: "يبدو ودوداً جدّاً.", fr: "Il paraît très aimable.", en: "He seems very friendly." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "sehr", tr: { ar: "جدّاً", fr: "très", en: "very" }, example: { de: "Sie ist sehr nett.", ar: "هي لطيفة جدّاً.", fr: "Elle est très gentille.", en: "She's very nice." }, category: { ar: "ظرف تدريج", fr: "adverbe de degré", en: "degree adverb" } },
    { de: "ziemlich", tr: { ar: "إلى حدّ ما / نوعاً ما", fr: "assez", en: "quite" }, example: { de: "Er ist ziemlich groß.", ar: "هو طويل نوعاً ما.", fr: "Il est assez grand.", en: "He's quite tall." }, category: { ar: "ظرف تدريج", fr: "adverbe de degré", en: "degree adverb" } },
    { de: "zu", tr: { ar: "أكثر من اللازم", fr: "trop", en: "too" }, example: { de: "Der Chef ist zu ernst.", ar: "المدير جادّ أكثر من اللازم.", fr: "Le chef est trop sérieux.", en: "The boss is too serious." }, category: { ar: "ظرف تدريج", fr: "adverbe de degré", en: "degree adverb" } },
    { de: "nicht so", tr: { ar: "ليس كثيراً", fr: "pas si", en: "not so" }, example: { de: "Sie ist nicht so schüchtern.", ar: "هي ليست خجولة كثيراً.", fr: "Elle n'est pas si timide.", en: "She's not so shy." }, category: { ar: "تعبير تدريج", fr: "expression de degré", en: "degree expression" } },
  ],
  grammatik: [
    {
      title: { ar: "الفعل aussehen (يبدو)", fr: "Le verbe aussehen (avoir l'air)", en: "The verb aussehen (to look)" },
      explanation: {
        ar: "aussehen فعل منفصل يصف المظهر: «Er sieht … aus» + صفة أو «wie …». التصريف يغيّر الجذر: ich sehe … aus، du siehst … aus، er sieht … aus.",
        fr: "aussehen est un verbe séparable qui décrit l'apparence : « Er sieht … aus » + adjectif ou « wie … ». Changement de radical : ich sehe … aus, du siehst … aus, er sieht … aus.",
        en: "aussehen is a separable verb describing appearance: “Er sieht … aus” + adjective or “wie …”. Stem change: ich sehe … aus, du siehst … aus, er sieht … aus.",
      },
      table: {
        headers: ["Person", "aussehen"],
        rows: [
          ["ich", "sehe … aus"],
          ["du", "siehst … aus"],
          ["er/sie/es", "sieht … aus"],
          ["wir/sie/Sie", "sehen … aus"],
        ],
      },
      examples: [
        { de: "Das Team sieht sehr sympathisch aus!", ar: "الفريق يبدو لطيفاً جدّاً!", fr: "L'équipe a l'air très sympathique !", en: "The team looks very likeable!" },
        { de: "Du siehst heute gut aus.", ar: "تبدو بحال جيّدة اليوم.", fr: "Tu as bonne mine aujourd'hui.", en: "You look good today." },
      ],
      mistakes: [
        { wrong: "Er aussieht sympathisch.", right: "Er sieht sympathisch aus.", note: { ar: "السابقة aus في النهاية.", fr: "Le préfixe aus en fin.", en: "The prefix aus goes to the end." } },
      ],
    },
    {
      title: { ar: "وصف الطباع: sein / wirken + صفة", fr: "Décrire le caractère : sein / wirken + adjectif", en: "Describing character: sein / wirken + adjective" },
      explanation: {
        ar: "نصف الطبع بـ «sein» (يكون) أو «wirken» (يبدو/يترك انطباعاً) + صفة خبر بلا نهاية: «Sie ist freundlich» / «Er wirkt ernst».",
        fr: "On décrit le caractère avec « sein » (être) ou « wirken » (paraître) + adjectif attribut invariable : « Sie ist freundlich » / « Er wirkt ernst ».",
        en: "Describe character with “sein” (to be) or “wirken” (to seem) + predicative (uninflected) adjective: “Sie ist freundlich” / “Er wirkt ernst”.",
      },
      examples: [
        { de: "Meine Kollegen sind sehr nett.", ar: "زملائي لطفاء جدّاً.", fr: "Mes collègues sont très gentils.", en: "My colleagues are very nice." },
        { de: "Der neue Chef wirkt freundlich.", ar: "المدير الجديد يبدو ودوداً.", fr: "Le nouveau chef paraît aimable.", en: "The new boss seems friendly." },
      ],
    },
    {
      title: { ar: "تدريج الصفة: sehr / ziemlich / zu / nicht so", fr: "Graduer l'adjectif : sehr / ziemlich / zu / nicht so", en: "Grading adjectives: sehr / ziemlich / zu / nicht so" },
      explanation: {
        ar: "نضع ظرف التدريج قبل الصفة: sehr (جدّاً، قويّ)، ziemlich (نوعاً ما)، zu (أكثر من اللازم، سلبي)، nicht so (ليس كثيراً). مثال: «ziemlich groß»، «zu ernst».",
        fr: "On place l'adverbe de degré avant l'adjectif : sehr (très, fort), ziemlich (assez), zu (trop, négatif), nicht so (pas si). Ex. : « ziemlich groß », « zu ernst ».",
        en: "Put the degree adverb before the adjective: sehr (very, strong), ziemlich (quite), zu (too, negative), nicht so (not so). E.g.: “ziemlich groß”, “zu ernst”.",
      },
      examples: [
        { de: "Er ist ziemlich schüchtern, aber nicht so ernst.", ar: "هو خجول نوعاً ما، لكن ليس جادّاً كثيراً.", fr: "Il est assez timide, mais pas si sérieux.", en: "He's quite shy, but not so serious." },
        { de: "Der Film war zu lang.", ar: "كان الفيلم طويلاً أكثر من اللازم.", fr: "Le film était trop long.", en: "The film was too long." },
      ],
      mistakes: [
        { wrong: "Er ist sehr zu ernst.", right: "Er ist zu ernst.", note: { ar: "لا نجمع sehr مع zu.", fr: "On ne combine pas sehr et zu.", en: "Don't combine sehr with zu." } },
      ],
    },
  ],
  redemittel: [
    { de: "Wie sieht … aus?", tr: { ar: "كيف يبدو …؟", fr: "À quoi ressemble … ?", en: "What does … look like?" } },
    { de: "Er/Sie sieht … aus.", tr: { ar: "يبدو/تبدو …", fr: "Il/Elle a l'air …", en: "He/She looks …" } },
    { de: "Er/Sie ist / wirkt …", tr: { ar: "هو/هي … / يبدو …", fr: "Il/Elle est / paraît …", en: "He/She is / seems …" } },
    { de: "Er hat … Haare und … Augen.", tr: { ar: "لديه شعر … وعيون …", fr: "Il a les cheveux … et les yeux …", en: "He has … hair and … eyes." } },
    { de: "Ich finde ihn/sie sehr sympathisch.", tr: { ar: "أجده/أجدها لطيفاً/لطيفة جدّاً.", fr: "Je le/la trouve très sympathique.", en: "I find him/her very likeable." } },
    { de: "Er ist nicht so …, sondern eher …", tr: { ar: "هو ليس … كثيراً، بل بالأحرى …", fr: "Il n'est pas si …, mais plutôt …", en: "He's not so …, but rather …" } },
  ],
  dialog: [
    { speaker: "Mara", de: "Du hast einen neuen Job! Wie ist das Team?", tr: { ar: "لديك وظيفة جديدة! كيف الفريق؟", fr: "Tu as un nouveau poste ! Comment est l'équipe ?", en: "You have a new job! What's the team like?" } },
    { speaker: "Felix", de: "Das Team sieht sehr sympathisch aus und alle sind nett.", tr: { ar: "الفريق يبدو لطيفاً جدّاً والجميع لطفاء.", fr: "L'équipe a l'air très sympathique et tout le monde est gentil.", en: "The team looks very likeable and everyone is nice." } },
    { speaker: "Mara", de: "Und dein Chef? Wie wirkt er?", tr: { ar: "ومديرك؟ كيف يبدو؟", fr: "Et ton chef ? Comment paraît-il ?", en: "And your boss? How does he seem?" } },
    { speaker: "Felix", de: "Er wirkt ernst, aber er ist eigentlich freundlich.", tr: { ar: "يبدو جادّاً، لكنّه في الواقع ودود.", fr: "Il paraît sérieux, mais il est en fait aimable.", en: "He seems serious, but he's actually friendly." } },
    { speaker: "Mara", de: "Und wie sehen die Kollegen aus?", tr: { ar: "وكيف يبدو الزملاء؟", fr: "Et à quoi ressemblent les collègues ?", en: "And what do the colleagues look like?" } },
    { speaker: "Felix", de: "Ganz unterschiedlich. Eine Kollegin ist groß, hat lange Haare und ist ziemlich lustig.", tr: { ar: "مختلفون تماماً. زميلة طويلة، لديها شعر طويل ومرحة نوعاً ما.", fr: "Très différents. Une collègue est grande, a les cheveux longs et est assez drôle.", en: "Quite different. One colleague is tall, has long hair and is quite funny." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Anna", de: "Wie sieht dein neuer Freund aus?", tr: { ar: "كيف يبدو صديقك الجديد؟", fr: "À quoi ressemble ton nouvel ami ?", en: "What does your new friend look like?" } },
      { speaker: "Pia", de: "Er ist groß, schlank und hat kurze dunkle Haare.", tr: { ar: "هو طويل، نحيف، ولديه شعر قصير داكن.", fr: "Il est grand, mince et a les cheveux courts et foncés.", en: "He's tall, slim and has short dark hair." } },
      { speaker: "Anna", de: "Und wie ist er so?", tr: { ar: "وكيف هو طبعاً؟", fr: "Et comment est-il ?", en: "And what's he like?" } },
      { speaker: "Pia", de: "Sehr lustig und freundlich, aber manchmal ein bisschen schüchtern.", tr: { ar: "مرح وودود جدّاً، لكن أحياناً خجول قليلاً.", fr: "Très drôle et aimable, mais parfois un peu timide.", en: "Very funny and friendly, but sometimes a bit shy." } },
    ],
    questions: [
      { q: { de: "Wie sieht Pias Freund aus?", ar: "كيف يبدو صديق بيا؟", fr: "À quoi ressemble l'ami de Pia ?", en: "What does Pia's friend look like?" }, a: { de: "Groß, schlank, kurze dunkle Haare.", ar: "طويل، نحيف، شعر قصير داكن.", fr: "Grand, mince, cheveux courts et foncés.", en: "Tall, slim, short dark hair." } },
      { q: { de: "Wie ist sein Charakter?", ar: "كيف طبعه؟", fr: "Quel est son caractère ?", en: "What's his character?" }, a: { de: "Lustig und freundlich, manchmal schüchtern.", ar: "مرح وودود، أحياناً خجول.", fr: "Drôle et aimable, parfois timide.", en: "Funny and friendly, sometimes shy." } },
    ],
    speaking: [
      { de: "Beschreiben Sie eine Person (Aussehen + Charakter).", ar: "صِف شخصاً (المظهر + الطبع).", fr: "Décrivez une personne (apparence + caractère).", en: "Describe a person (appearance + character)." },
      { de: "Nutzen Sie sehr / ziemlich / zu / nicht so.", ar: "استعمل sehr / ziemlich / zu / nicht so.", fr: "Utilisez sehr / ziemlich / zu / nicht so.", en: "Use sehr / ziemlich / zu / nicht so." },
    ],
  },
  lesenSchreiben: {
    text: "Mein neues Team gefällt mir sehr. Die Kollegen sehen sympathisch aus und sind alle sehr freundlich. Meine Chefin ist ziemlich jung und wirkt zuerst ernst, aber eigentlich ist sie nett und lustig. Ein Kollege ist groß und hat lange Haare; er ist ruhig und ein bisschen schüchtern. Eine Kollegin ist klein, hat blaue Augen und ist nicht so ernst – sie lacht viel. Ich fühle mich im Team wohl.",
    textTr: {
      ar: "فريقي الجديد يعجبني كثيراً. الزملاء يبدون لطفاء وكلّهم ودودون جدّاً. مديرتي شابّة نوعاً ما وتبدو جادّة في البداية، لكنّها في الواقع لطيفة ومرحة. زميل طويل ولديه شعر طويل؛ هو هادئ وخجول قليلاً. زميلة قصيرة، لديها عيون زرقاء وليست جادّة كثيراً — تضحك كثيراً. أشعر بالراحة في الفريق.",
      fr: "Ma nouvelle équipe me plaît beaucoup. Les collègues ont l'air sympathiques et sont tous très aimables. Ma cheffe est assez jeune et paraît d'abord sérieuse, mais en fait elle est gentille et drôle. Un collègue est grand et a les cheveux longs ; il est calme et un peu timide. Une collègue est petite, a les yeux bleus et n'est pas si sérieuse — elle rit beaucoup. Je me sens bien dans l'équipe.",
      en: "I really like my new team. The colleagues look likeable and are all very friendly. My boss is quite young and seems serious at first, but she's actually nice and funny. One colleague is tall and has long hair; he's calm and a bit shy. One colleague is short, has blue eyes and is not so serious — she laughs a lot. I feel comfortable in the team.",
    },
    questions: [
      { q: { de: "Wie wirkt die Chefin zuerst?", ar: "كيف تبدو المديرة في البداية؟", fr: "Comment paraît la cheffe au début ?", en: "How does the boss seem at first?" }, a: { de: "Ernst.", ar: "جادّة.", fr: "Sérieuse.", en: "Serious." } },
      { q: { de: "Wie ist der große Kollege?", ar: "كيف هو الزميل الطويل؟", fr: "Comment est le grand collègue ?", en: "What's the tall colleague like?" }, a: { de: "Ruhig und ein bisschen schüchtern.", ar: "هادئ وخجول قليلاً.", fr: "Calme et un peu timide.", en: "Calm and a bit shy." } },
    ],
    writingPrompt: { ar: "اكتب 5 جُمل تصف فيها شخصاً (aussehen + صفات طبع + تدريج).", fr: "Écrivez 5 phrases décrivant une personne (aussehen + adjectifs de caractère + degré).", en: "Write 5 sentences describing a person (aussehen + character adjectives + grading)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت وصف المظهر والطبع، والفعل aussehen، ووصف الطبع بـ sein/wirken، وتدريج الصفات.",
      fr: "Vous avez appris à décrire l'apparence et le caractère, le verbe aussehen, sein/wirken, et la gradation des adjectifs.",
      en: "You learned to describe appearance and character, the verb aussehen, sein/wirken, and grading adjectives.",
    },
    vocab: ["das Aussehen / der Charakter", "das Haar / die Augen", "sympathisch / freundlich / nett", "ruhig / lustig / schüchtern", "sehr / ziemlich / zu / nicht so"],
    grammar: [
      { ar: "aussehen (منفصل): er sieht … aus", fr: "aussehen (séparable) : er sieht … aus", en: "aussehen (separable): er sieht … aus" },
      { ar: "sein / wirken + صفة خبر", fr: "sein / wirken + adjectif attribut", en: "sein / wirken + predicative adjective" },
      { ar: "التدريج: sehr / ziemlich / zu / nicht so", fr: "gradation : sehr / ziemlich / zu / nicht so", en: "grading: sehr / ziemlich / zu / nicht so" },
    ],
    expressions: ["Wie sieht … aus?", "Er sieht sympathisch aus.", "Sie wirkt freundlich."],
  },
  wiederholung: {
    overview: {
      ar: "راجع aussehen وصفات الطبع والتدريج، وتدرّب على وصف أشخاص.",
      fr: "Révisez aussehen, les adjectifs de caractère et la gradation ; décrivez des personnes.",
      en: "Review aussehen, character adjectives and grading; describe people.",
    },
    points: [
      { de: "Er sieht sympathisch aus.", ar: "aussehen: السابقة في النهاية.", fr: "aussehen : préfixe en fin.", en: "aussehen: prefix at the end." },
      { de: "Sie ist / wirkt freundlich.", ar: "الطبع مع sein/wirken.", fr: "le caractère avec sein/wirken.", en: "character with sein/wirken." },
      { de: "ziemlich groß / zu ernst", ar: "ظروف التدريج.", fr: "adverbes de degré.", en: "degree adverbs." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "صرّف aussehen لـ «du».", fr: "Conjuguez aussehen pour « du ».", en: "Conjugate aussehen for “du”." }, question: "Du ___ heute müde ___.", options: ["siehst … aus", "sehst … aus", "aussiehst … —"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "أكمل ظرف التدريج «جدّاً».", fr: "Complétez l'adverbe « très ».", en: "Fill in the adverb “very”." }, question: "Sie ist ___ nett.", answer: "sehr" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الصفة مع ترجمتها.", fr: "Associez l'adjectif à sa traduction.", en: "Match the adjective to its translation." },
      pairs: [
        { de: "sympathisch", tr: { ar: "لطيف/محبوب", fr: "sympathique", en: "likeable" } },
        { de: "schüchtern", tr: { ar: "خجول", fr: "timide", en: "shy" } },
        { de: "lustig", tr: { ar: "مرح", fr: "drôle", en: "funny" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "أين تأتي السابقة في aussehen؟", fr: "Où va le préfixe de aussehen ?", en: "Where does the prefix of aussehen go?" }, question: "richtig:", options: ["Das Team sieht gut aus.", "Das Team aussieht gut.", "Das Team sieht aus gut."], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "صرّف aussehen لـ «er».", fr: "Conjuguez aussehen pour « er ».", en: "Conjugate aussehen for “er”." }, question: "Er ___ sympathisch ___.", answer: "sieht … aus" },
    { id: "t2", type: "mcq", prompt: { ar: "أيّ فعل يعني «يبدو/يترك انطباعاً»؟", fr: "Quel verbe = « paraître » ?", en: "Which verb = “to seem”?" }, question: "Er ___ freundlich.", options: ["wirkt", "sieht", "schaut"], correct: 0 },
    { id: "t3", type: "mcq", prompt: { ar: "اختر التدريج السلبي «أكثر من اللازم».", fr: "Choisissez le degré négatif « trop ».", en: "Choose the negative degree “too”." }, question: "Der Chef ist ___ ernst.", options: ["zu", "sehr", "ziemlich"], correct: 0 },
    { id: "t4", type: "fill", prompt: { ar: "اكتب كلمة «الشعر».", fr: "Écrivez le mot « cheveux ».", en: "Write the word for “hair”." }, question: "Er hat kurze ___. (pl.)", answer: "Haare" },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «sympathisch»؟", fr: "Que signifie « sympathisch » ?", en: "What does “sympathisch” mean?" }, question: "sympathisch", options: ["لطيف/محبوب / sympathique / likeable", "جادّ / sérieux / serious", "متعب / fatigué / tired"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A1.2 · Lektion 21 — „Darf man das?“ (Regeln)                          */
/* Grammatik: Modalverb dürfen · man (unpersönlich) · nicht dürfen/müssen  */
/* ===================================================================== */

const L21: LessonContent = {
  lernziele: [
    { ar: "السؤال عن المسموح والممنوع وفهمه.", fr: "Demander et comprendre ce qui est permis ou interdit.", en: "Ask about and understand what's allowed or forbidden." },
    { ar: "استعمال الفعل المساعد dürfen.", fr: "Utiliser le verbe modal dürfen.", en: "Use the modal verb dürfen." },
    { ar: "استعمال الضمير العامّ man.", fr: "Utiliser le pronom impersonnel man.", en: "Use the impersonal pronoun man." },
    { ar: "التمييز بين المنع (nicht dürfen) والوجوب (müssen).", fr: "Distinguer l'interdiction (nicht dürfen) et l'obligation (müssen).", en: "Distinguish prohibition (nicht dürfen) and obligation (müssen)." },
  ],
  wortschatz: [
    { de: "Regel", article: "die", plural: "Regeln", tr: { ar: "القاعدة", fr: "la règle", en: "the rule" }, example: { de: "Hier gibt es viele Regeln.", ar: "هنا قواعد كثيرة.", fr: "Ici, il y a beaucoup de règles.", en: "There are many rules here." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Schild", article: "das", plural: "Schilder", tr: { ar: "اللافتة", fr: "le panneau", en: "the sign" }, example: { de: "Das Schild verbietet das Parken.", ar: "اللافتة تمنع الوقوف.", fr: "Le panneau interdit le stationnement.", en: "The sign forbids parking." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Eintritt", article: "der", plural: "—", tr: { ar: "الدخول", fr: "l'entrée / l'accès", en: "entry" }, example: { de: "Eintritt verboten!", ar: "ممنوع الدخول!", fr: "Entrée interdite !", en: "No entry!" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Handy", article: "das", plural: "Handys", tr: { ar: "الهاتف المحمول", fr: "le portable", en: "the mobile phone" }, example: { de: "Hier darf man das Handy nicht benutzen.", ar: "هنا لا يُسمح باستعمال الهاتف.", fr: "Ici, on ne peut pas utiliser le portable.", en: "Here you may not use your phone." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Bibliothek", article: "die", plural: "Bibliotheken", tr: { ar: "المكتبة", fr: "la bibliothèque", en: "the library" }, example: { de: "In der Bibliothek muss man leise sein.", ar: "في المكتبة يجب أن يكون المرء هادئاً.", fr: "À la bibliothèque, il faut être silencieux.", en: "In the library you must be quiet." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "dürfen", tr: { ar: "يُسمح له / يجوز", fr: "avoir le droit / pouvoir", en: "to be allowed to / may" }, example: { de: "Darf man hier rauchen?", ar: "هل يُسمح بالتدخين هنا؟", fr: "A-t-on le droit de fumer ici ?", en: "May one smoke here?" }, category: { ar: "فعل مساعد", fr: "verbe modal", en: "modal verb" } },
    { de: "verboten", tr: { ar: "ممنوع", fr: "interdit", en: "forbidden" }, example: { de: "Rauchen ist verboten.", ar: "التدخين ممنوع.", fr: "Fumer est interdit.", en: "Smoking is forbidden." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "erlaubt", tr: { ar: "مسموح", fr: "autorisé", en: "allowed" }, example: { de: "Fotografieren ist erlaubt.", ar: "التصوير مسموح.", fr: "Photographier est autorisé.", en: "Taking photos is allowed." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "rauchen", tr: { ar: "يدخّن", fr: "fumer", en: "to smoke" }, example: { de: "Man darf hier nicht rauchen.", ar: "لا يُسمح بالتدخين هنا.", fr: "On ne peut pas fumer ici.", en: "You may not smoke here." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "parken", tr: { ar: "يركن (السيارة)", fr: "se garer", en: "to park" }, example: { de: "Hier darf man nicht parken.", ar: "هنا ممنوع ركن السيارة.", fr: "Ici, on ne peut pas se garer.", en: "You may not park here." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "fotografieren", tr: { ar: "يلتقط صوراً", fr: "photographier", en: "to take photos" }, example: { de: "Darf man im Museum fotografieren?", ar: "هل يُسمح بالتصوير في المتحف؟", fr: "A-t-on le droit de photographier au musée ?", en: "May one take photos in the museum?" }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "benutzen", tr: { ar: "يستعمل", fr: "utiliser", en: "to use" }, example: { de: "Man darf das Handy nicht benutzen.", ar: "لا يُسمح باستعمال الهاتف.", fr: "On ne peut pas utiliser le portable.", en: "You may not use the phone." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "leise", tr: { ar: "بهدوء / منخفض الصوت", fr: "doucement / silencieux", en: "quiet(ly)" }, example: { de: "Bitte sprich leise!", ar: "تكلّم بهدوء من فضلك!", fr: "Parle doucement, s'il te plaît !", en: "Please speak quietly!" }, category: { ar: "صفة/ظرف", fr: "adjectif/adverbe", en: "adjective/adverb" } },
    { de: "laut", tr: { ar: "بصوت عالٍ", fr: "fort / bruyant", en: "loud(ly)" }, example: { de: "Man darf nicht laut sein.", ar: "لا يُسمح بالصوت العالي.", fr: "On ne doit pas être bruyant.", en: "You may not be loud." }, category: { ar: "صفة/ظرف", fr: "adjectif/adverbe", en: "adjective/adverb" } },
    { de: "man", tr: { ar: "المرء / يُسمح (ضمير عامّ)", fr: "on (pronom impersonnel)", en: "one / you (impersonal)" }, example: { de: "Hier darf man nicht rauchen.", ar: "هنا لا يُسمح بالتدخين.", fr: "Ici, on ne peut pas fumer.", en: "Here one may not smoke." }, category: { ar: "ضمير عامّ", fr: "pronom impersonnel", en: "impersonal pronoun" } },
    { de: "die Vorschrift", tr: { ar: "التعليمة / النظام", fr: "le règlement", en: "the regulation" }, example: { de: "Das ist eine Vorschrift.", ar: "هذه تعليمة.", fr: "C'est un règlement.", en: "That's a regulation." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "der Hund", tr: { ar: "الكلب", fr: "le chien", en: "the dog" }, example: { de: "Hunde sind hier nicht erlaubt.", ar: "الكلاب غير مسموحة هنا.", fr: "Les chiens ne sont pas autorisés ici.", en: "Dogs are not allowed here." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "der Ausweis", tr: { ar: "بطاقة الهوية", fr: "la pièce d'identité", en: "the ID card" }, example: { de: "Man muss den Ausweis zeigen.", ar: "يجب إظهار بطاقة الهوية.", fr: "Il faut montrer sa pièce d'identité.", en: "You must show your ID." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "essen", tr: { ar: "يأكل", fr: "manger", en: "to eat" }, example: { de: "Essen ist hier nicht erlaubt.", ar: "الأكل غير مسموح هنا.", fr: "Manger n'est pas autorisé ici.", en: "Eating is not allowed here." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "der Rasen", tr: { ar: "العشب / المرج", fr: "la pelouse", en: "the lawn" }, example: { de: "Den Rasen darf man nicht betreten.", ar: "ممنوع المشي على العشب.", fr: "On ne doit pas marcher sur la pelouse.", en: "You may not walk on the lawn." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "zeigen", tr: { ar: "يُظهر / يُبرز", fr: "montrer", en: "to show" }, example: { de: "Man muss das Ticket zeigen.", ar: "يجب إظهار التذكرة.", fr: "Il faut montrer le billet.", en: "You must show the ticket." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
  ],
  grammatik: [
    {
      title: { ar: "الفعل المساعد dürfen", fr: "Le verbe modal dürfen", en: "The modal verb dürfen" },
      explanation: {
        ar: "dürfen يعبّر عن الإذن (مسموح). تصريفه شاذّ في المفرد: ich darf، du darfst، er darf، wir/sie dürfen. السؤال عن الإذن: «Darf man …?». المصدر في النهاية.",
        fr: "dürfen exprime la permission. Singulier irrégulier : ich darf, du darfst, er darf, wir/sie dürfen. Demande de permission : « Darf man … ? ». Infinitif en fin.",
        en: "dürfen expresses permission. Irregular singular: ich darf, du darfst, er darf, wir/sie dürfen. Asking permission: “Darf man …?”. Infinitive at the end.",
      },
      table: {
        headers: ["Person", "dürfen"],
        rows: [
          ["ich", "darf"],
          ["du", "darfst"],
          ["er/sie/es/man", "darf"],
          ["wir/sie/Sie", "dürfen"],
        ],
      },
      examples: [
        { de: "Darf man hier fotografieren?", ar: "هل يُسمح بالتصوير هنا؟", fr: "A-t-on le droit de photographier ici ?", en: "May one take photos here?" },
        { de: "Kinder dürfen nicht allein schwimmen.", ar: "لا يُسمح للأطفال بالسباحة وحدهم.", fr: "Les enfants n'ont pas le droit de nager seuls.", en: "Children aren't allowed to swim alone." },
      ],
      mistakes: [
        { wrong: "Darf man hier zu rauchen?", right: "Darf man hier rauchen?", note: { ar: "بعد الفعل المساعد مصدر بلا zu.", fr: "Après le modal, infinitif sans zu.", en: "After a modal, infinitive without zu." } },
      ],
    },
    {
      title: { ar: "الضمير العامّ man", fr: "Le pronom impersonnel man", en: "The impersonal pronoun man" },
      explanation: {
        ar: "man يشير إلى الناس عموماً (المرء/أيّ شخص) ويُصرَّف كـ «er/sie/es»: «Man darf …»، «Man muss …». يُستعمل كثيراً في القواعد واللافتات.",
        fr: "man renvoie aux gens en général (on). Il se conjugue comme « er/sie/es » : « Man darf … », « Man muss … ». Très utilisé pour les règles et panneaux.",
        en: "man refers to people in general (one/you). It conjugates like “er/sie/es”: “Man darf …”, “Man muss …”. Common in rules and signs.",
      },
      examples: [
        { de: "In der Bibliothek muss man leise sein.", ar: "في المكتبة يجب أن يكون المرء هادئاً.", fr: "À la bibliothèque, il faut être silencieux.", en: "In the library you must be quiet." },
        { de: "Hier darf man nicht parken.", ar: "هنا ممنوع ركن السيارة.", fr: "Ici, on ne peut pas se garer.", en: "You may not park here." },
      ],
      mistakes: [
        { wrong: "Man dürfen hier nicht rauchen.", right: "Man darf hier nicht rauchen.", note: { ar: "man يُصرَّف كالمفرد (darf).", fr: "man se conjugue au singulier (darf).", en: "man takes the singular (darf)." } },
      ],
    },
    {
      title: { ar: "المنع والوجوب: nicht dürfen / müssen", fr: "Interdiction et obligation : nicht dürfen / müssen", en: "Prohibition and obligation: nicht dürfen / müssen" },
      explanation: {
        ar: "nicht dürfen = ممنوع (منع): «Man darf nicht rauchen». müssen = واجب: «Man muss den Ausweis zeigen». انتبه: nicht müssen = ليس واجباً (ليس ممنوعاً).",
        fr: "nicht dürfen = interdiction : « Man darf nicht rauchen ». müssen = obligation : « Man muss den Ausweis zeigen ». Attention : nicht müssen = ce n'est pas obligatoire (pas interdit).",
        en: "nicht dürfen = prohibition: “Man darf nicht rauchen”. müssen = obligation: “Man muss den Ausweis zeigen”. Note: nicht müssen = not required (not forbidden).",
      },
      examples: [
        { de: "Man darf den Rasen nicht betreten.", ar: "ممنوع المشي على العشب.", fr: "On ne doit pas marcher sur la pelouse.", en: "You may not step on the lawn." },
        { de: "Man muss hier leise sein.", ar: "يجب أن يكون المرء هادئاً هنا.", fr: "Il faut être silencieux ici.", en: "You must be quiet here." },
      ],
      mistakes: [
        { wrong: "Man muss nicht rauchen. (= Verbot gemeint)", right: "Man darf nicht rauchen.", note: { ar: "للمنع نستعمل nicht dürfen لا nicht müssen.", fr: "Pour l'interdiction : nicht dürfen, pas nicht müssen.", en: "For prohibition use nicht dürfen, not nicht müssen." } },
      ],
    },
  ],
  redemittel: [
    { de: "Darf man hier …?", tr: { ar: "هل يُسمح هنا بـ …؟", fr: "A-t-on le droit de … ici ?", en: "May one … here?" } },
    { de: "Ja, das ist erlaubt. / Nein, das ist verboten.", tr: { ar: "نعم، مسموح. / لا، ممنوع.", fr: "Oui, c'est autorisé. / Non, c'est interdit.", en: "Yes, that's allowed. / No, that's forbidden." } },
    { de: "Man darf (nicht) …", tr: { ar: "يُسمح (لا يُسمح) بـ …", fr: "On (ne) peut (pas) …", en: "One may (not) …" } },
    { de: "Man muss …", tr: { ar: "يجب أن …", fr: "Il faut …", en: "One must …" } },
    { de: "Hier ist … verboten / erlaubt.", tr: { ar: "هنا … ممنوع / مسموح.", fr: "Ici, … est interdit / autorisé.", en: "Here … is forbidden / allowed." } },
    { de: "Entschuldigung, ist das erlaubt?", tr: { ar: "عذراً، هل هذا مسموح؟", fr: "Excusez-moi, est-ce autorisé ?", en: "Excuse me, is that allowed?" } },
  ],
  dialog: [
    { speaker: "Besucher", de: "Entschuldigung, darf man hier fotografieren?", tr: { ar: "عذراً، هل يُسمح بالتصوير هنا؟", fr: "Excusez-moi, a-t-on le droit de photographier ici ?", en: "Excuse me, may one take photos here?" } },
    { speaker: "Wärter", de: "Nein, im Museum ist das verboten.", tr: { ar: "لا، التصوير في المتحف ممنوع.", fr: "Non, c'est interdit au musée.", en: "No, that's forbidden in the museum." } },
    { speaker: "Besucher", de: "Und darf man das Handy benutzen?", tr: { ar: "وهل يُسمح باستعمال الهاتف؟", fr: "Et peut-on utiliser le portable ?", en: "And may one use the phone?" } },
    { speaker: "Wärter", de: "Telefonieren darf man nicht, aber lesen ist erlaubt.", tr: { ar: "الاتصال غير مسموح، لكنّ القراءة مسموحة.", fr: "On ne peut pas téléphoner, mais lire est autorisé.", en: "You may not phone, but reading is allowed." } },
    { speaker: "Besucher", de: "Muss man den Ausweis zeigen?", tr: { ar: "هل يجب إظهار بطاقة الهوية؟", fr: "Faut-il montrer sa pièce d'identité ?", en: "Must one show ID?" } },
    { speaker: "Wärter", de: "Ja, am Eingang muss man den Ausweis zeigen.", tr: { ar: "نعم، عند المدخل يجب إظهار بطاقة الهوية.", fr: "Oui, à l'entrée, il faut montrer sa pièce d'identité.", en: "Yes, at the entrance you must show ID." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Student", de: "Darf man in der Bibliothek essen?", tr: { ar: "هل يُسمح بالأكل في المكتبة؟", fr: "A-t-on le droit de manger à la bibliothèque ?", en: "May one eat in the library?" } },
      { speaker: "Mitarbeiterin", de: "Nein, Essen ist verboten. Und man muss leise sein.", tr: { ar: "لا، الأكل ممنوع. ويجب أن يكون المرء هادئاً.", fr: "Non, manger est interdit. Et il faut être silencieux.", en: "No, eating is forbidden. And you must be quiet." } },
      { speaker: "Student", de: "Darf man Wasser trinken?", tr: { ar: "هل يُسمح بشرب الماء؟", fr: "Peut-on boire de l'eau ?", en: "May one drink water?" } },
      { speaker: "Mitarbeiterin", de: "Ja, Wasser ist erlaubt. Aber Handys muss man ausschalten.", tr: { ar: "نعم، الماء مسموح. لكن يجب إطفاء الهواتف.", fr: "Oui, l'eau est autorisée. Mais il faut éteindre les portables.", en: "Yes, water is allowed. But you must switch off phones." } },
    ],
    questions: [
      { q: { de: "Was ist in der Bibliothek verboten?", ar: "ما الممنوع في المكتبة؟", fr: "Qu'est-ce qui est interdit à la bibliothèque ?", en: "What's forbidden in the library?" }, a: { de: "Essen.", ar: "الأكل.", fr: "Manger.", en: "Eating." } },
      { q: { de: "Was muss man mit dem Handy machen?", ar: "ماذا يجب فعله بالهاتف؟", fr: "Que faut-il faire avec le portable ?", en: "What must you do with the phone?" }, a: { de: "Ausschalten.", ar: "إطفاؤه.", fr: "L'éteindre.", en: "Switch it off." } },
    ],
    speaking: [
      { de: "Nennen Sie drei Regeln mit „man darf (nicht)“.", ar: "اذكر ثلاث قواعد بـ «man darf (nicht)».", fr: "Citez trois règles avec « man darf (nicht) ».", en: "Name three rules with “man darf (not)”." },
      { de: "Fragen Sie nach Erlaubnis: „Darf man …?“", ar: "اسأل عن الإذن: «هل يُسمح …؟»", fr: "Demandez la permission : « Darf man … ? »", en: "Ask for permission: “Darf man …?”" },
    ],
  },
  lesenSchreiben: {
    text: "Im Schwimmbad gibt es viele Regeln. Man muss vor dem Schwimmen duschen. Essen und Trinken darf man nur im Café, nicht am Becken. Man darf nicht rennen, denn der Boden ist nass. Hunde dürfen nicht ins Schwimmbad. Kinder unter zehn Jahren dürfen nicht allein schwimmen – ein Erwachsener muss dabei sein. Bitte beachten Sie diese Vorschriften!",
    textTr: {
      ar: "في المسبح قواعد كثيرة. يجب الاستحمام قبل السباحة. الأكل والشرب مسموح فقط في المقهى، لا عند الحوض. ممنوع الجري لأنّ الأرض مبلّلة. الكلاب غير مسموحة في المسبح. الأطفال دون العاشرة لا يُسمح لهم بالسباحة وحدهم — يجب أن يكون بالغ معهم. يُرجى مراعاة هذه التعليمات!",
      fr: "À la piscine, il y a beaucoup de règles. Il faut se doucher avant de nager. Manger et boire n'est autorisé qu'au café, pas au bord du bassin. On ne doit pas courir, car le sol est mouillé. Les chiens ne sont pas autorisés. Les enfants de moins de dix ans ne doivent pas nager seuls — un adulte doit être présent. Merci de respecter ce règlement !",
      en: "At the pool there are many rules. You must shower before swimming. Eating and drinking is only allowed in the café, not at the poolside. You may not run, because the floor is wet. Dogs aren't allowed in the pool. Children under ten may not swim alone — an adult must be present. Please observe these regulations!",
    },
    questions: [
      { q: { de: "Was muss man vor dem Schwimmen machen?", ar: "ماذا يجب فعله قبل السباحة؟", fr: "Que faut-il faire avant de nager ?", en: "What must you do before swimming?" }, a: { de: "Duschen.", ar: "الاستحمام.", fr: "Se doucher.", en: "Shower." } },
      { q: { de: "Dürfen Kinder unter zehn allein schwimmen?", ar: "هل يُسمح للأطفال دون العاشرة بالسباحة وحدهم؟", fr: "Les enfants de moins de dix ans peuvent-ils nager seuls ?", en: "May children under ten swim alone?" }, a: { de: "Nein.", ar: "لا.", fr: "Non.", en: "No." } },
    ],
    writingPrompt: { ar: "اكتب 5 قواعد لمكان تعرفه (man darf / man darf nicht / man muss).", fr: "Écrivez 5 règles pour un lieu que vous connaissez (man darf / darf nicht / muss).", en: "Write 5 rules for a place you know (man darf / darf nicht / muss)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الحديث عن القواعد، والفعل dürfen، والضمير العامّ man، والتمييز بين المنع والوجوب.",
      fr: "Vous avez appris à parler des règles, le modal dürfen, le pronom man, et interdiction vs obligation.",
      en: "You learned to talk about rules, the modal dürfen, the pronoun man, and prohibition vs obligation.",
    },
    vocab: ["die Regel / das Schild / die Vorschrift", "verboten / erlaubt", "dürfen / müssen", "rauchen / parken / fotografieren", "man / leise / laut"],
    grammar: [
      { ar: "dürfen (إذن) + مصدر في النهاية", fr: "dürfen (permission) + infinitif en fin", en: "dürfen (permission) + infinitive at the end" },
      { ar: "man يُصرَّف كالمفرد (darf/muss)", fr: "man au singulier (darf/muss)", en: "man takes the singular (darf/muss)" },
      { ar: "المنع nicht dürfen ≠ nicht müssen", fr: "interdiction nicht dürfen ≠ nicht müssen", en: "prohibition nicht dürfen ≠ nicht müssen" },
    ],
    expressions: ["Darf man hier …?", "Das ist verboten / erlaubt.", "Man muss den Ausweis zeigen."],
  },
  wiederholung: {
    overview: {
      ar: "راجع dürfen وman والمنع/الوجوب، وتدرّب على السؤال عن القواعد وشرحها.",
      fr: "Révisez dürfen, man et interdiction/obligation ; demandez et expliquez des règles.",
      en: "Review dürfen, man and prohibition/obligation; ask about and explain rules.",
    },
    points: [
      { de: "Darf man hier rauchen?", ar: "dürfen + man للسؤال عن الإذن.", fr: "dürfen + man pour la permission.", en: "dürfen + man for permission." },
      { de: "Man darf nicht parken.", ar: "nicht dürfen = منع.", fr: "nicht dürfen = interdiction.", en: "nicht dürfen = prohibition." },
      { de: "Man muss den Ausweis zeigen.", ar: "müssen = وجوب.", fr: "müssen = obligation.", en: "müssen = obligation." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "صرّف dürfen لـ «man».", fr: "Conjuguez dürfen pour « man ».", en: "Conjugate dürfen for “man”." }, question: "___ man hier rauchen?", options: ["Darf", "Dürfen", "Darfst"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "أكمل للتعبير عن المنع.", fr: "Complétez pour l'interdiction.", en: "Fill in for prohibition." }, question: "Man ___ nicht parken. (Verbot)", answer: "darf" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الكلمة مع ترجمتها.", fr: "Associez le mot à sa traduction.", en: "Match the word to its translation." },
      pairs: [
        { de: "verboten", tr: { ar: "ممنوع", fr: "interdit", en: "forbidden" } },
        { de: "erlaubt", tr: { ar: "مسموح", fr: "autorisé", en: "allowed" } },
        { de: "die Regel", tr: { ar: "القاعدة", fr: "la règle", en: "the rule" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "اختر الصيغة الصحيحة لـ man.", fr: "Choisissez la forme correcte de man.", en: "Choose the correct form of man." }, question: "richtig:", options: ["Man muss leise sein.", "Man müssen leise sein.", "Man müsst leise sein."], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "صرّف dürfen لـ «ich».", fr: "Conjuguez dürfen pour « ich ».", en: "Conjugate dürfen for “ich”." }, question: "___ ich hier fotografieren?", answer: "Darf" },
    { id: "t2", type: "mcq", prompt: { ar: "كيف نعبّر عن المنع؟", fr: "Comment exprimer l'interdiction ?", en: "How to express prohibition?" }, question: "Verbot: hier rauchen →", options: ["Man darf hier nicht rauchen.", "Man muss hier nicht rauchen.", "Man kann hier nicht rauchen."], correct: 0 },
    { id: "t3", type: "mcq", prompt: { ar: "اختر فعل الوجوب.", fr: "Choisissez le verbe d'obligation.", en: "Choose the obligation verb." }, question: "Man ___ den Ausweis zeigen.", options: ["muss", "darf", "kann"], correct: 0 },
    { id: "t4", type: "mcq", prompt: { ar: "بعد الفعل المساعد يأتي المصدر …", fr: "Après le modal, l'infinitif est …", en: "After a modal, the infinitive is …" }, question: "richtig:", options: ["Darf man hier parken?", "Darf man hier zu parken?", "Darf man hier parkt?"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «verboten»؟", fr: "Que signifie « verboten » ?", en: "What does “verboten” mean?" }, question: "verboten", options: ["ممنوع / interdit / forbidden", "مسموح / autorisé / allowed", "مفتوح / ouvert / open"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A1.2 · Lektion 22 — „Mehr, mehr, mehr?“ (Kleidung)                    */
/* Grammatik: Komparativ + Superlativ · dies-/welch- · stehen/passen+Dativ */
/* ===================================================================== */

const L22: LessonContent = {
  lernziele: [
    { ar: "تسمية الملابس وشراؤها ومقارنتها.", fr: "Nommer, acheter et comparer des vêtements.", en: "Name, buy and compare clothes." },
    { ar: "استعمال التفضيل: Komparativ وSuperlativ.", fr: "Utiliser le comparatif et le superlatif.", en: "Use the comparative and superlative." },
    { ar: "الإشارة والسؤال: dieser … / welcher …?", fr: "Montrer et demander : dieser … / welcher … ?", en: "Point and ask: dieser … / welcher …?" },
    { ar: "استعمال stehen/passen/gefallen + Dativ.", fr: "Utiliser stehen/passen/gefallen + datif.", en: "Use stehen/passen/gefallen + dative." },
  ],
  wortschatz: [
    { de: "Kleidung", article: "die", plural: "—", tr: { ar: "الملابس", fr: "les vêtements", en: "clothing" }, example: { de: "Ich kaufe gern Kleidung.", ar: "أحبّ شراء الملابس.", fr: "J'aime acheter des vêtements.", en: "I like buying clothes." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Hose", article: "die", plural: "Hosen", tr: { ar: "البنطال", fr: "le pantalon", en: "the trousers" }, example: { de: "Diese Hose ist zu lang.", ar: "هذا البنطال طويل جدّاً.", fr: "Ce pantalon est trop long.", en: "These trousers are too long." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Hemd", article: "das", plural: "Hemden", tr: { ar: "القميص", fr: "la chemise", en: "the shirt" }, example: { de: "Das Hemd gefällt mir.", ar: "القميص يعجبني.", fr: "La chemise me plaît.", en: "I like the shirt." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Jacke", article: "die", plural: "Jacken", tr: { ar: "السترة", fr: "la veste", en: "the jacket" }, example: { de: "Welche Jacke nimmst du?", ar: "أيّ سترة تأخذ؟", fr: "Quelle veste prends-tu ?", en: "Which jacket are you taking?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kleid", article: "das", plural: "Kleider", tr: { ar: "الفستان", fr: "la robe", en: "the dress" }, example: { de: "Das Kleid steht dir gut.", ar: "الفستان يليق بك.", fr: "La robe te va bien.", en: "The dress suits you." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Schuhe", article: "die", plural: "Schuhe", tr: { ar: "الأحذية", fr: "les chaussures", en: "the shoes" }, example: { de: "Diese Schuhe sind teurer.", ar: "هذه الأحذية أغلى.", fr: "Ces chaussures sont plus chères.", en: "These shoes are more expensive." }, category: { ar: "اسم (جمع)", fr: "nom (pluriel)", en: "noun (plural)" } },
    { de: "Pullover", article: "der", plural: "Pullover", tr: { ar: "الكنزة", fr: "le pull", en: "the sweater" }, example: { de: "Der Pullover ist warm.", ar: "الكنزة دافئة.", fr: "Le pull est chaud.", en: "The sweater is warm." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Größe", article: "die", plural: "Größen", tr: { ar: "المقاس", fr: "la taille", en: "the size" }, example: { de: "Welche Größe haben Sie?", ar: "ما مقاسك؟", fr: "Quelle taille faites-vous ?", en: "What size are you?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Farbe", article: "die", plural: "Farben", tr: { ar: "اللون", fr: "la couleur", en: "the colour" }, example: { de: "Welche Farbe magst du?", ar: "أيّ لون تحبّ؟", fr: "Quelle couleur aimes-tu ?", en: "Which colour do you like?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "anprobieren", tr: { ar: "يقيس (ثوباً)", fr: "essayer", en: "to try on" }, example: { de: "Kann ich die Hose anprobieren?", ar: "هل يمكنني قياس البنطال؟", fr: "Puis-je essayer le pantalon ?", en: "Can I try on the trousers?" }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "stehen", tr: { ar: "يليق (بـ)", fr: "aller (bien)", en: "to suit" }, example: { de: "Das Kleid steht dir gut.", ar: "الفستان يليق بك.", fr: "La robe te va bien.", en: "The dress suits you." }, category: { ar: "فعل + Dativ", fr: "verbe + datif", en: "verb + dative" } },
    { de: "passen", tr: { ar: "يناسب (المقاس)", fr: "aller (taille)", en: "to fit" }, example: { de: "Die Schuhe passen mir nicht.", ar: "الأحذية لا تناسب مقاسي.", fr: "Les chaussures ne me vont pas.", en: "The shoes don't fit me." }, category: { ar: "فعل + Dativ", fr: "verbe + datif", en: "verb + dative" } },
    { de: "billig", tr: { ar: "رخيص", fr: "bon marché", en: "cheap" }, example: { de: "Das T-Shirt ist billig.", ar: "القميص رخيص.", fr: "Le tee-shirt est bon marché.", en: "The T-shirt is cheap." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "teuer", tr: { ar: "غالٍ", fr: "cher", en: "expensive" }, example: { de: "Die Jacke ist teurer als die Hose.", ar: "السترة أغلى من البنطال.", fr: "La veste est plus chère que le pantalon.", en: "The jacket is more expensive than the trousers." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "modisch", tr: { ar: "عصري / أنيق", fr: "à la mode", en: "fashionable" }, example: { de: "Diese Schuhe sind sehr modisch.", ar: "هذه الأحذية عصرية جدّاً.", fr: "Ces chaussures sont très à la mode.", en: "These shoes are very fashionable." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "kurz", tr: { ar: "قصير", fr: "court", en: "short" }, example: { de: "Der Rock ist zu kurz.", ar: "التنورة قصيرة جدّاً.", fr: "La jupe est trop courte.", en: "The skirt is too short." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "lang", tr: { ar: "طويل", fr: "long", en: "long" }, example: { de: "Die Hose ist länger.", ar: "البنطال أطول.", fr: "Le pantalon est plus long.", en: "The trousers are longer." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "dieser", tr: { ar: "هذا (إشارة)", fr: "ce / cet", en: "this" }, example: { de: "Dieser Pullover gefällt mir.", ar: "هذه الكنزة تعجبني.", fr: "Ce pull me plaît.", en: "I like this sweater." }, category: { ar: "أداة إشارة", fr: "démonstratif", en: "demonstrative" } },
    { de: "welcher", tr: { ar: "أيّ (سؤال)", fr: "quel", en: "which" }, example: { de: "Welcher Pullover ist billiger?", ar: "أيّ كنزة أرخص؟", fr: "Quel pull est moins cher ?", en: "Which sweater is cheaper?" }, category: { ar: "أداة استفهام", fr: "interrogatif", en: "interrogative" } },
    { de: "am besten", tr: { ar: "الأفضل", fr: "le mieux", en: "best" }, example: { de: "Dieses Kleid gefällt mir am besten.", ar: "هذا الفستان يعجبني أكثر شيء.", fr: "Cette robe me plaît le plus.", en: "I like this dress best." }, category: { ar: "تفضيل أعلى", fr: "superlatif", en: "superlative" } },
    { de: "umtauschen", tr: { ar: "يستبدل", fr: "échanger", en: "to exchange" }, example: { de: "Kann ich die Jacke umtauschen?", ar: "هل يمكنني استبدال السترة؟", fr: "Puis-je échanger la veste ?", en: "Can I exchange the jacket?" }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
  ],
  grammatik: [
    {
      title: { ar: "التفضيل: Komparativ وSuperlativ", fr: "Comparatif et superlatif", en: "Comparative and superlative" },
      explanation: {
        ar: "Komparativ: الصفة + -er + als (billiger als). Superlativ: am + الصفة + -sten (am billigsten). صفات شاذّة: gut→besser→am besten، viel→mehr→am meisten، hoch→höher. كثير من الصفات القصيرة تأخذ Umlaut: lang→länger، groß→größer.",
        fr: "Comparatif : adjectif + -er + als (billiger als). Superlatif : am + adjectif + -sten (am billigsten). Irréguliers : gut→besser→am besten, viel→mehr→am meisten, hoch→höher. Beaucoup d'adjectifs courts prennent un Umlaut : lang→länger, groß→größer.",
        en: "Comparative: adjective + -er + als (billiger als). Superlative: am + adjective + -sten (am billigsten). Irregular: gut→besser→am besten, viel→mehr→am meisten, hoch→höher. Many short adjectives add an umlaut: lang→länger, groß→größer.",
      },
      table: {
        headers: ["Positiv", "Komparativ", "Superlativ"],
        rows: [
          ["billig", "billiger", "am billigsten"],
          ["teuer", "teurer", "am teuersten"],
          ["lang", "länger", "am längsten"],
          ["gut", "besser", "am besten"],
        ],
      },
      examples: [
        { de: "Diese Jacke ist teurer als die Hose.", ar: "هذه السترة أغلى من البنطال.", fr: "Cette veste est plus chère que le pantalon.", en: "This jacket is more expensive than the trousers." },
        { de: "Dieses Kleid gefällt mir am besten.", ar: "هذا الفستان يعجبني أكثر شيء.", fr: "Cette robe me plaît le plus.", en: "I like this dress best." },
      ],
      mistakes: [
        { wrong: "billiger wie die Hose", right: "billiger als die Hose", note: { ar: "في المقارنة als لا wie.", fr: "Au comparatif als, pas wie.", en: "In the comparative als, not wie." } },
      ],
    },
    {
      title: { ar: "dieser (إشارة) وwelcher (سؤال)", fr: "dieser (démonstratif) et welcher (interrogatif)", en: "dieser (this) and welcher (which)" },
      explanation: {
        ar: "dieser/diese/dieses تعني «هذا» وتتبع نهايات der/die/das. welcher/welche/welches تسأل «أيّ؟». في النصب يأخذ المذكّر -en: «Welchen Pullover nimmst du?» / «Diesen hier».",
        fr: "dieser/diese/dieses = « ce ». welcher/welche/welches = « quel ? ». Ils suivent les terminaisons de der/die/das. À l'accusatif, masculin en -en : « Welchen Pullover prends-tu ? » / « Diesen ».",
        en: "dieser/diese/dieses = “this”; welcher/welche/welches = “which?”. They follow the der/die/das endings. In accusative, masculine takes -en: “Welchen Pullover nimmst du?” / “Diesen”.",
      },
      table: {
        headers: ["Genus", "dieser (Nom)", "diesen/… (Akk)"],
        rows: [
          ["maskulin", "dieser Pullover", "diesen Pullover"],
          ["feminin", "diese Jacke", "diese Jacke"],
          ["neutrum", "dieses Hemd", "dieses Hemd"],
        ],
      },
      examples: [
        { de: "Welche Jacke gefällt dir besser?", ar: "أيّ سترة تعجبك أكثر؟", fr: "Quelle veste te plaît le plus ?", en: "Which jacket do you prefer?" },
        { de: "Ich nehme diesen Pullover.", ar: "سآخذ هذه الكنزة.", fr: "Je prends ce pull.", en: "I'll take this sweater." },
      ],
      mistakes: [
        { wrong: "Ich nehme dieser Pullover.", right: "Ich nehme diesen Pullover.", note: { ar: "النصب للمذكّر: diesen.", fr: "Accusatif masculin : diesen.", en: "Masculine accusative: diesen." } },
      ],
    },
    {
      title: { ar: "stehen / passen / gefallen + Dativ", fr: "stehen / passen / gefallen + datif", en: "stehen / passen / gefallen + dative" },
      explanation: {
        ar: "مع الملابس نستعمل أفعالاً + Dativ: stehen (يليق: الشكل/اللون)، passen (يناسب المقاس)، gefallen (يُعجِب). الشيء فاعل، الشخص في Dativ: «Das Kleid steht dir».",
        fr: "Avec les vêtements, verbes + datif : stehen (aller : style/couleur), passen (aller : taille), gefallen (plaire). La chose = sujet, la personne au datif : « Das Kleid steht dir ».",
        en: "With clothes use verbs + dative: stehen (to suit: style/colour), passen (to fit: size), gefallen (to please). The item = subject, the person is dative: “Das Kleid steht dir”.",
      },
      examples: [
        { de: "Die Schuhe passen mir nicht.", ar: "الأحذية لا تناسب مقاسي.", fr: "Les chaussures ne me vont pas.", en: "The shoes don't fit me." },
        { de: "Rot steht dir sehr gut.", ar: "الأحمر يليق بك كثيراً.", fr: "Le rouge te va très bien.", en: "Red suits you very well." },
      ],
      mistakes: [
        { wrong: "Ich passe die Schuhe nicht.", right: "Die Schuhe passen mir nicht.", note: { ar: "الشيء فاعل، الشخص Dativ.", fr: "La chose = sujet, la personne au datif.", en: "The item = subject, the person is dative." } },
      ],
    },
  ],
  redemittel: [
    { de: "Welche Größe haben Sie?", tr: { ar: "ما مقاسك؟", fr: "Quelle taille faites-vous ?", en: "What size are you?" } },
    { de: "Kann ich das anprobieren?", tr: { ar: "هل يمكنني قياسه؟", fr: "Puis-je l'essayer ?", en: "Can I try this on?" } },
    { de: "Das steht dir / Ihnen gut.", tr: { ar: "هذا يليق بك.", fr: "Cela te / vous va bien.", en: "That suits you." } },
    { de: "Es passt (nicht).", tr: { ar: "إنه (لا) يناسب المقاس.", fr: "Cela (ne) va (pas).", en: "It (doesn't) fit(s)." } },
    { de: "Haben Sie das billiger / in einer anderen Farbe?", tr: { ar: "هل لديك أرخص / بلون آخر؟", fr: "L'avez-vous moins cher / dans une autre couleur ?", en: "Do you have it cheaper / in another colour?" } },
    { de: "Dieses gefällt mir am besten.", tr: { ar: "هذا يعجبني أكثر شيء.", fr: "Celui-ci me plaît le plus.", en: "I like this one best." } },
  ],
  dialog: [
    { speaker: "Verkäufer", de: "Kann ich Ihnen helfen?", tr: { ar: "هل يمكنني مساعدتك؟", fr: "Puis-je vous aider ?", en: "Can I help you?" } },
    { speaker: "Kundin", de: "Ja, ich suche eine Jacke. Welche ist am wärmsten?", tr: { ar: "نعم، أبحث عن سترة. أيّها الأدفأ؟", fr: "Oui, je cherche une veste. Laquelle est la plus chaude ?", en: "Yes, I'm looking for a jacket. Which is the warmest?" } },
    { speaker: "Verkäufer", de: "Diese hier ist wärmer als die blaue, aber auch teurer.", tr: { ar: "هذه أدفأ من الزرقاء، لكنّها أغلى أيضاً.", fr: "Celle-ci est plus chaude que la bleue, mais aussi plus chère.", en: "This one is warmer than the blue one, but also more expensive." } },
    { speaker: "Kundin", de: "Kann ich sie anprobieren? Welche Größe ist das?", tr: { ar: "هل يمكنني قياسها؟ ما هذا المقاس؟", fr: "Puis-je l'essayer ? Quelle taille est-ce ?", en: "Can I try it on? What size is this?" } },
    { speaker: "Verkäufer", de: "Größe M. … Und? Passt sie?", tr: { ar: "مقاس M. … وهل تناسبك؟", fr: "Taille M. … Alors ? Elle vous va ?", en: "Size M. … Well? Does it fit?" } },
    { speaker: "Kundin", de: "Ja, sie passt und steht mir gut. Die nehme ich!", tr: { ar: "نعم، تناسبني وتليق بي. سآخذها!", fr: "Oui, elle me va et me plaît. Je la prends !", en: "Yes, it fits and suits me. I'll take it!" } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Freundin", de: "Welches Kleid soll ich nehmen, das rote oder das schwarze?", tr: { ar: "أيّ فستان آخذ، الأحمر أم الأسود؟", fr: "Quelle robe dois-je prendre, la rouge ou la noire ?", en: "Which dress should I take, the red or the black one?" } },
      { speaker: "Mia", de: "Das rote steht dir besser und ist auch billiger.", tr: { ar: "الأحمر يليق بك أكثر وهو أرخص أيضاً.", fr: "La rouge te va mieux et elle est aussi moins chère.", en: "The red one suits you better and is also cheaper." } },
      { speaker: "Freundin", de: "Aber das schwarze ist modischer, oder?", tr: { ar: "لكنّ الأسود أكثر عصرية، أليس كذلك؟", fr: "Mais la noire est plus à la mode, non ?", en: "But the black one is more fashionable, isn't it?" } },
      { speaker: "Mia", de: "Stimmt. Aber das rote gefällt mir am besten.", tr: { ar: "صحيح. لكنّ الأحمر يعجبني أكثر شيء.", fr: "C'est vrai. Mais la rouge me plaît le plus.", en: "True. But I like the red one best." } },
    ],
    questions: [
      { q: { de: "Welches Kleid steht ihr besser?", ar: "أيّ فستان يليق بها أكثر؟", fr: "Quelle robe lui va mieux ?", en: "Which dress suits her better?" }, a: { de: "Das rote.", ar: "الأحمر.", fr: "La rouge.", en: "The red one." } },
      { q: { de: "Welches ist modischer?", ar: "أيّهما أكثر عصرية؟", fr: "Laquelle est plus à la mode ?", en: "Which is more fashionable?" }, a: { de: "Das schwarze.", ar: "الأسود.", fr: "La noire.", en: "The black one." } },
    ],
    speaking: [
      { de: "Vergleichen Sie zwei Kleidungsstücke (Komparativ).", ar: "قارن بين قطعتي ملابس (Komparativ).", fr: "Comparez deux vêtements (comparatif).", en: "Compare two clothing items (comparative)." },
      { de: "Sagen Sie, was Ihnen am besten gefällt.", ar: "قل ما يعجبك أكثر شيء.", fr: "Dites ce qui vous plaît le plus.", en: "Say what you like best." },
    ],
  },
  lesenSchreiben: {
    text: "Gestern war ich im Kaufhaus und habe Kleidung gekauft. Ich brauche eine neue Jacke für den Winter. Es gibt viele Modelle: Die blaue Jacke ist billiger, aber die graue ist wärmer und modischer. Ich habe beide anprobiert. Die graue passt mir besser und steht mir auch gut. Sie ist zwar teurer, aber sie gefällt mir am besten. Also habe ich die graue Jacke genommen.",
    textTr: {
      ar: "أمس كنت في المتجر واشتريت ملابس. أحتاج إلى سترة جديدة للشتاء. هناك نماذج كثيرة: السترة الزرقاء أرخص، لكنّ الرمادية أدفأ وأكثر عصرية. قست الاثنتين. الرمادية تناسبني أكثر وتليق بي أيضاً. صحيح أنها أغلى، لكنّها تعجبني أكثر شيء. لذلك أخذت السترة الرمادية.",
      fr: "Hier, j'étais au grand magasin et j'ai acheté des vêtements. J'ai besoin d'une nouvelle veste pour l'hiver. Il y a beaucoup de modèles : la veste bleue est moins chère, mais la grise est plus chaude et plus à la mode. J'ai essayé les deux. La grise me va mieux et me plaît aussi. Elle est certes plus chère, mais c'est elle qui me plaît le plus. J'ai donc pris la veste grise.",
      en: "Yesterday I was at the department store and bought clothes. I need a new jacket for winter. There are many models: the blue jacket is cheaper, but the grey one is warmer and more fashionable. I tried both on. The grey one fits me better and also suits me. It's more expensive, but I like it best. So I took the grey jacket.",
    },
    questions: [
      { q: { de: "Welche Jacke ist wärmer?", ar: "أيّ سترة أدفأ؟", fr: "Quelle veste est plus chaude ?", en: "Which jacket is warmer?" }, a: { de: "Die graue.", ar: "الرمادية.", fr: "La grise.", en: "The grey one." } },
      { q: { de: "Welche Jacke hat er genommen?", ar: "أيّ سترة أخذ؟", fr: "Quelle veste a-t-il prise ?", en: "Which jacket did he take?" }, a: { de: "Die graue.", ar: "الرمادية.", fr: "La grise.", en: "The grey one." } },
    ],
    writingPrompt: { ar: "اكتب 5 جُمل تقارن فيها قطعتي ملابس وتختار الأفضل (Komparativ + Superlativ).", fr: "Écrivez 5 phrases comparant deux vêtements et choisissez le meilleur (comparatif + superlatif).", en: "Write 5 sentences comparing two clothing items and pick the best (comparative + superlative)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الملابس والشراء والمقارنة، وKomparativ/Superlativ، وdieser/welcher، وstehen/passen/gefallen + Dativ.",
      fr: "Vous avez appris les vêtements, l'achat et la comparaison, le comparatif/superlatif, dieser/welcher et stehen/passen/gefallen + datif.",
      en: "You learned clothes, shopping and comparing, comparative/superlative, dieser/welcher, and stehen/passen/gefallen + dative.",
    },
    vocab: ["die Kleidung / die Hose / die Jacke", "die Größe / die Farbe", "anprobieren / umtauschen", "billig / teuer / modisch", "stehen / passen / gefallen"],
    grammar: [
      { ar: "Komparativ (-er + als) / Superlativ (am -sten)", fr: "comparatif (-er + als) / superlatif (am -sten)", en: "comparative (-er + als) / superlative (am -sten)" },
      { ar: "dieser (إشارة) / welcher (سؤال)، النصب -en للمذكّر", fr: "dieser / welcher, accusatif masc. en -en", en: "dieser / welcher, masculine accusative -en" },
      { ar: "stehen/passen/gefallen + Dativ", fr: "stehen/passen/gefallen + datif", en: "stehen/passen/gefallen + dative" },
    ],
    expressions: ["Kann ich das anprobieren?", "Das steht dir gut.", "Es gefällt mir am besten."],
  },
  wiederholung: {
    overview: {
      ar: "راجع التفضيل وdieser/welcher وأفعال الـ Dativ، وتدرّب على حوار شراء ملابس.",
      fr: "Révisez comparatif/superlatif, dieser/welcher et les verbes + datif ; jouez un achat de vêtements.",
      en: "Review comparison, dieser/welcher and dative verbs; role-play buying clothes.",
    },
    points: [
      { de: "teurer als / am teuersten", ar: "Komparativ وSuperlativ.", fr: "comparatif et superlatif.", en: "comparative and superlative." },
      { de: "Welchen Pullover nimmst du?", ar: "welcher في النصب.", fr: "welcher à l'accusatif.", en: "welcher in the accusative." },
      { de: "Die Schuhe passen mir.", ar: "passen + Dativ.", fr: "passen + datif.", en: "passen + dative." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "fill", prompt: { ar: "كوّن Komparativ من billig.", fr: "Formez le comparatif de billig.", en: "Form the comparative of billig." }, question: "Die blaue Jacke ist ___ als die graue. (billig)", answer: "billiger" },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر النصب لـ welcher (مذكّر).", fr: "Choisissez l'accusatif de welcher (masc.).", en: "Choose the accusative of welcher (masc.)." }, question: "___ Pullover nimmst du?", options: ["Welchen", "Welcher", "Welches"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق قطعة الملابس مع ترجمتها.", fr: "Associez le vêtement à sa traduction.", en: "Match the clothing item to its translation." },
      pairs: [
        { de: "die Hose", tr: { ar: "البنطال", fr: "le pantalon", en: "the trousers" } },
        { de: "das Kleid", tr: { ar: "الفستان", fr: "la robe", en: "the dress" } },
        { de: "die Schuhe", tr: { ar: "الأحذية", fr: "les chaussures", en: "the shoes" } },
      ],
    },
    { id: "ue4", type: "mcq", prompt: { ar: "اختر الصيغة الصحيحة (المقاس).", fr: "Choisissez le verbe de taille.", en: "Choose the fit verb." }, question: "Die Schuhe ___ mir nicht.", options: ["passen", "stehen", "gefallen"], correct: 0 },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "كوّن Superlativ من gut.", fr: "Superlatif de gut.", en: "Superlative of gut." }, question: "Dieses Kleid gefällt mir ___. (gut)", answer: "am besten" },
    { id: "t2", type: "mcq", prompt: { ar: "في المقارنة نستعمل …؟", fr: "Au comparatif, on utilise … ?", en: "In the comparative we use …?" }, question: "teurer ___ die Hose", options: ["als", "wie", "als wie"], correct: 0 },
    { id: "t3", type: "mcq", prompt: { ar: "أيّ فعل يعني «يليق»؟", fr: "Quel verbe = « aller (style) » ?", en: "Which verb = “to suit”?" }, question: "Das Kleid ___ dir gut.", options: ["steht", "passt", "kostet"], correct: 0 },
    { id: "t4", type: "fill", prompt: { ar: "كوّن Komparativ من lang.", fr: "Comparatif de lang.", en: "Comparative of lang." }, question: "Diese Hose ist ___ als die andere. (lang)", answer: "länger" },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «anprobieren»؟", fr: "Que signifie « anprobieren » ?", en: "What does “anprobieren” mean?" }, question: "anprobieren", options: ["يقيس ثوباً / essayer / to try on", "يستبدل / échanger / to exchange", "يشتري / acheter / to buy"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A1.2 · Lektion 23 — „Es regnet. Na und?“ (Wetter)                     */
/* Grammatik: Wetter + es (unpersönlich) · weil (Kausalsatz) · Jahreszeiten */
/* ===================================================================== */

const L23: LessonContent = {
  lernziele: [
    { ar: "وصف الطقس والفصول.", fr: "Décrire le temps et les saisons.", en: "Describe the weather and seasons." },
    { ar: "استعمال «es» غير الشخصي (es regnet, es ist kalt).", fr: "Utiliser « es » impersonnel (es regnet, es ist kalt).", en: "Use impersonal “es” (es regnet, es ist kalt)." },
    { ar: "تعليل الفعل بـ weil (الفعل في النهاية).", fr: "Justifier avec weil (verbe en fin).", en: "Give reasons with weil (verb at the end)." },
    { ar: "ربط الطقس بالنشاطات والمشاعر.", fr: "Relier météo, activités et humeur.", en: "Link weather to activities and mood." },
  ],
  wortschatz: [
    { de: "Wetter", article: "das", plural: "—", tr: { ar: "الطقس", fr: "le temps / la météo", en: "the weather" }, example: { de: "Wie ist das Wetter heute?", ar: "كيف الطقس اليوم؟", fr: "Quel temps fait-il aujourd'hui ?", en: "What's the weather like today?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Sonne", article: "die", plural: "—", tr: { ar: "الشمس", fr: "le soleil", en: "the sun" }, example: { de: "Die Sonne scheint.", ar: "الشمس مشرقة.", fr: "Le soleil brille.", en: "The sun is shining." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Regen", article: "der", plural: "—", tr: { ar: "المطر", fr: "la pluie", en: "the rain" }, example: { de: "Heute gibt es Regen.", ar: "اليوم هناك مطر.", fr: "Aujourd'hui, il y a de la pluie.", en: "Today there's rain." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Schnee", article: "der", plural: "—", tr: { ar: "الثلج", fr: "la neige", en: "the snow" }, example: { de: "Im Winter gibt es viel Schnee.", ar: "في الشتاء ثلج كثير.", fr: "En hiver, il y a beaucoup de neige.", en: "In winter there's a lot of snow." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Wind", article: "der", plural: "—", tr: { ar: "الريح", fr: "le vent", en: "the wind" }, example: { de: "Es ist viel Wind.", ar: "هناك ريح كثيرة.", fr: "Il y a beaucoup de vent.", en: "It's very windy." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Wolke", article: "die", plural: "Wolken", tr: { ar: "الغيمة", fr: "le nuage", en: "the cloud" }, example: { de: "Am Himmel sind viele Wolken.", ar: "في السماء غيوم كثيرة.", fr: "Il y a beaucoup de nuages.", en: "There are many clouds in the sky." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Grad", article: "das", plural: "Grad", tr: { ar: "الدرجة (حرارة)", fr: "le degré", en: "degree" }, example: { de: "Es sind 20 Grad.", ar: "الحرارة 20 درجة.", fr: "Il fait 20 degrés.", en: "It's 20 degrees." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Jahreszeit", article: "die", plural: "Jahreszeiten", tr: { ar: "فصل السنة", fr: "la saison", en: "the season" }, example: { de: "Meine Lieblingsjahreszeit ist der Sommer.", ar: "فصلي المفضّل هو الصيف.", fr: "Ma saison préférée est l'été.", en: "My favourite season is summer." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Frühling", article: "der", plural: "—", tr: { ar: "الربيع", fr: "le printemps", en: "spring" }, example: { de: "Im Frühling blühen die Blumen.", ar: "في الربيع تتفتّح الأزهار.", fr: "Au printemps, les fleurs fleurissent.", en: "In spring the flowers bloom." }, category: { ar: "فصل", fr: "saison", en: "season" } },
    { de: "Sommer", article: "der", plural: "—", tr: { ar: "الصيف", fr: "l'été", en: "summer" }, example: { de: "Im Sommer ist es heiß.", ar: "في الصيف الجوّ حارّ.", fr: "En été, il fait chaud.", en: "In summer it's hot." }, category: { ar: "فصل", fr: "saison", en: "season" } },
    { de: "Herbst", article: "der", plural: "—", tr: { ar: "الخريف", fr: "l'automne", en: "autumn" }, example: { de: "Im Herbst ist es windig.", ar: "في الخريف الجوّ عاصف.", fr: "En automne, il y a du vent.", en: "In autumn it's windy." }, category: { ar: "فصل", fr: "saison", en: "season" } },
    { de: "Winter", article: "der", plural: "—", tr: { ar: "الشتاء", fr: "l'hiver", en: "winter" }, example: { de: "Im Winter ist es kalt.", ar: "في الشتاء الجوّ بارد.", fr: "En hiver, il fait froid.", en: "In winter it's cold." }, category: { ar: "فصل", fr: "saison", en: "season" } },
    { de: "regnen", tr: { ar: "تُمطر", fr: "pleuvoir", en: "to rain" }, example: { de: "Es regnet den ganzen Tag.", ar: "تُمطر طوال اليوم.", fr: "Il pleut toute la journée.", en: "It rains all day." }, category: { ar: "فعل طقس", fr: "verbe météo", en: "weather verb" } },
    { de: "schneien", tr: { ar: "تُثلج", fr: "neiger", en: "to snow" }, example: { de: "Im Dezember schneit es oft.", ar: "في ديسمبر تُثلج غالباً.", fr: "En décembre, il neige souvent.", en: "In December it often snows." }, category: { ar: "فعل طقس", fr: "verbe météo", en: "weather verb" } },
    { de: "scheinen", tr: { ar: "تُشرق / تلمع", fr: "briller", en: "to shine" }, example: { de: "Die Sonne scheint.", ar: "الشمس مشرقة.", fr: "Le soleil brille.", en: "The sun is shining." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "warm", tr: { ar: "دافئ", fr: "chaud", en: "warm" }, example: { de: "Heute ist es warm.", ar: "اليوم الجوّ دافئ.", fr: "Aujourd'hui, il fait chaud.", en: "Today it's warm." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "kalt", tr: { ar: "بارد", fr: "froid", en: "cold" }, example: { de: "Es ist sehr kalt.", ar: "الجوّ بارد جدّاً.", fr: "Il fait très froid.", en: "It's very cold." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "heiß", tr: { ar: "حارّ", fr: "très chaud", en: "hot" }, example: { de: "Im Sommer ist es heiß.", ar: "في الصيف الجوّ حارّ.", fr: "En été, il fait très chaud.", en: "In summer it's hot." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "sonnig", tr: { ar: "مشمس", fr: "ensoleillé", en: "sunny" }, example: { de: "Morgen wird es sonnig.", ar: "غداً سيكون مشمساً.", fr: "Demain, il fera ensoleillé.", en: "Tomorrow it will be sunny." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "bewölkt", tr: { ar: "غائم", fr: "nuageux", en: "cloudy" }, example: { de: "Heute ist es bewölkt.", ar: "اليوم الجوّ غائم.", fr: "Aujourd'hui, c'est nuageux.", en: "Today it's cloudy." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "weil", tr: { ar: "لأنّ", fr: "parce que", en: "because" }, example: { de: "Ich bleibe zu Hause, weil es regnet.", ar: "أبقى في البيت لأنّها تُمطر.", fr: "Je reste à la maison parce qu'il pleut.", en: "I stay home because it's raining." }, category: { ar: "أداة ربط سببية", fr: "conjonction causale", en: "causal conjunction" } },
  ],
  grammatik: [
    {
      title: { ar: "الطقس والضمير غير الشخصي es", fr: "La météo et le « es » impersonnel", en: "Weather and impersonal “es”" },
      explanation: {
        ar: "أفعال الطقس تستعمل «es» فاعلاً شكلياً: es regnet (تُمطر)، es schneit (تُثلج)، es ist kalt/warm. كذلك: «Es sind 20 Grad». لا يمكن حذف es.",
        fr: "Les verbes météo utilisent « es » comme sujet formel : es regnet, es schneit, es ist kalt/warm. Aussi : « Es sind 20 Grad ». On ne peut pas omettre es.",
        en: "Weather verbs use “es” as a dummy subject: es regnet, es schneit, es ist kalt/warm. Also: “Es sind 20 Grad”. es cannot be dropped.",
      },
      table: {
        headers: ["Ausdruck", "Bedeutung"],
        rows: [
          ["Es regnet.", "تُمطر / Il pleut"],
          ["Es schneit.", "تُثلج / Il neige"],
          ["Es ist kalt.", "الجوّ بارد / Il fait froid"],
          ["Es sind 20 Grad.", "الحرارة 20 / Il fait 20°"],
        ],
      },
      examples: [
        { de: "Es regnet. Na und? Ich habe einen Schirm.", ar: "تُمطر. وماذا في ذلك؟ لديّ مظلّة.", fr: "Il pleut. Et alors ? J'ai un parapluie.", en: "It's raining. So what? I have an umbrella." },
        { de: "Heute ist es sonnig und warm.", ar: "اليوم مشمس ودافئ.", fr: "Aujourd'hui, il fait ensoleillé et chaud.", en: "Today it's sunny and warm." },
      ],
      mistakes: [
        { wrong: "Regnet heute.", right: "Es regnet heute.", note: { ar: "لا نحذف es مع أفعال الطقس.", fr: "On n'omet pas es avec la météo.", en: "Don't omit es with weather verbs." } },
      ],
    },
    {
      title: { ar: "الجملة السببية بـ weil (الفعل في النهاية)", fr: "La subordonnée causale avec weil (verbe en fin)", en: "Causal clause with weil (verb at the end)" },
      explanation: {
        ar: "weil (لأنّ) تبدأ جملة ثانوية يذهب فيها الفعل المصرَّف إلى النهاية: «Ich bleibe zu Hause, weil es regnet». قارن بـ denn (الفعل في المرتبة الثانية).",
        fr: "weil (parce que) introduit une subordonnée où le verbe conjugué va en fin : « Ich bleibe zu Hause, weil es regnet ». Comparer à denn (verbe en 2e position).",
        en: "weil (because) introduces a subordinate clause with the conjugated verb at the end: “Ich bleibe zu Hause, weil es regnet”. Compare denn (verb in 2nd position).",
      },
      table: {
        headers: ["Hauptsatz", "weil-Satz (Verb am Ende)"],
        rows: [
          ["Ich nehme den Schirm,", "weil es regnet."],
          ["Wir gehen schwimmen,", "weil es heiß ist."],
          ["Sie bleibt im Bett,", "weil sie krank ist."],
        ],
      },
      examples: [
        { de: "Ich ziehe eine Jacke an, weil es kalt ist.", ar: "ألبس سترة لأنّ الجوّ بارد.", fr: "Je mets une veste parce qu'il fait froid.", en: "I put on a jacket because it's cold." },
        { de: "Wir bleiben drinnen, weil es schneit.", ar: "نبقى في الداخل لأنّها تُثلج.", fr: "Nous restons dedans parce qu'il neige.", en: "We stay inside because it's snowing." },
      ],
      mistakes: [
        { wrong: "…, weil es ist kalt.", right: "…, weil es kalt ist.", note: { ar: "في جملة weil الفعل في النهاية.", fr: "Dans la subordonnée weil, le verbe en fin.", en: "In the weil-clause the verb goes last." } },
      ],
    },
    {
      title: { ar: "الفصول والأشهر مع im", fr: "Saisons et mois avec im", en: "Seasons and months with im" },
      explanation: {
        ar: "مع الفصول والأشهر نستعمل «im»: im Frühling، im Sommer، im Winter، im Januar. للسؤال: «Welche Jahreszeit magst du?».",
        fr: "Avec les saisons et les mois, on utilise « im » : im Frühling, im Sommer, im Winter, im Januar. Question : « Welche Jahreszeit magst du ? ».",
        en: "With seasons and months use “im”: im Frühling, im Sommer, im Winter, im Januar. Question: “Welche Jahreszeit magst du?”.",
      },
      examples: [
        { de: "Im Winter schneit es oft.", ar: "في الشتاء تُثلج غالباً.", fr: "En hiver, il neige souvent.", en: "In winter it often snows." },
        { de: "Im August ist es am heißesten.", ar: "في أغسطس يكون الجوّ الأشدّ حرّاً.", fr: "En août, il fait le plus chaud.", en: "In August it's hottest." },
      ],
    },
  ],
  redemittel: [
    { de: "Wie ist das Wetter (heute / morgen)?", tr: { ar: "كيف الطقس (اليوم / غداً)؟", fr: "Quel temps fait-il (aujourd'hui / demain) ?", en: "What's the weather like (today / tomorrow)?" } },
    { de: "Es regnet / schneit / ist sonnig.", tr: { ar: "تُمطر / تُثلج / مشمس.", fr: "Il pleut / neige / fait soleil.", en: "It's raining / snowing / sunny." } },
    { de: "Es sind … Grad.", tr: { ar: "الحرارة … درجة.", fr: "Il fait … degrés.", en: "It's … degrees." } },
    { de: "Ich mag den … am liebsten, weil …", tr: { ar: "أحبّ … أكثر شيء، لأنّ …", fr: "J'aime le mieux …, parce que …", en: "I like … best, because …" } },
    { de: "Bei diesem Wetter bleibe ich zu Hause.", tr: { ar: "في مثل هذا الطقس أبقى في البيت.", fr: "Par ce temps, je reste à la maison.", en: "In this weather I stay home." } },
    { de: "Na und? / Macht nichts.", tr: { ar: "وماذا في ذلك؟ / لا بأس.", fr: "Et alors ? / Ce n'est pas grave.", en: "So what? / Never mind." } },
  ],
  dialog: [
    { speaker: "Ben", de: "Es regnet schon wieder! So ein schlechtes Wetter.", tr: { ar: "تُمطر مجدّداً! طقس سيّئ.", fr: "Il pleut encore ! Quel mauvais temps.", en: "It's raining again! Such bad weather." } },
    { speaker: "Ida", de: "Es regnet. Na und? Wir nehmen einfach den Schirm.", tr: { ar: "تُمطر. وماذا في ذلك؟ نأخذ المظلّة ببساطة.", fr: "Il pleut. Et alors ? On prend juste le parapluie.", en: "It's raining. So what? We'll just take the umbrella." } },
    { speaker: "Ben", de: "Aber ich bleibe lieber zu Hause, weil es so kalt ist.", tr: { ar: "لكنّي أفضّل البقاء في البيت لأنّ الجوّ بارد جدّاً.", fr: "Mais je préfère rester à la maison parce qu'il fait si froid.", en: "But I'd rather stay home because it's so cold." } },
    { speaker: "Ida", de: "Komm! Im Café ist es warm. Dort trinken wir einen Tee.", tr: { ar: "تعال! في المقهى الجوّ دافئ. هناك نشرب شاياً.", fr: "Viens ! Au café, il fait chaud. On y boit un thé.", en: "Come on! It's warm in the café. We'll have a tea there." } },
    { speaker: "Ben", de: "Okay, weil du so nett fragst.", tr: { ar: "حسناً، لأنّك تسألين بلطف.", fr: "D'accord, parce que tu demandes si gentiment.", en: "Okay, because you ask so nicely." } },
    { speaker: "Ida", de: "Super! Und morgen soll es sonnig werden.", tr: { ar: "رائع! وغداً يُفترض أن يكون مشمساً.", fr: "Super ! Et demain, il devrait faire soleil.", en: "Great! And tomorrow it should be sunny." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Moderatorin", de: "Und nun das Wetter: Heute ist es im Norden bewölkt und kühl.", tr: { ar: "والآن الطقس: اليوم في الشمال غائم وبارد.", fr: "Et maintenant la météo : aujourd'hui, au nord, c'est nuageux et frais.", en: "And now the weather: today it's cloudy and cool in the north." } },
      { speaker: "Moderatorin", de: "Im Süden scheint die Sonne, es sind 25 Grad.", tr: { ar: "في الجنوب الشمس مشرقة، الحرارة 25 درجة.", fr: "Au sud, le soleil brille, il fait 25 degrés.", en: "In the south the sun is shining, it's 25 degrees." } },
      { speaker: "Moderatorin", de: "Morgen regnet es überall, weil ein Tief kommt.", tr: { ar: "غداً تُمطر في كلّ مكان، لأنّ منخفضاً جوياً قادم.", fr: "Demain, il pleut partout, parce qu'une dépression arrive.", en: "Tomorrow it rains everywhere, because a low is coming." } },
      { speaker: "Moderatorin", de: "Am Wochenende wird es wieder sonnig und warm.", tr: { ar: "في نهاية الأسبوع يعود الجوّ مشمساً ودافئاً.", fr: "Le week-end, il refait soleil et chaud.", en: "At the weekend it will be sunny and warm again." } },
    ],
    questions: [
      { q: { de: "Wie ist das Wetter heute im Süden?", ar: "كيف الطقس اليوم في الجنوب؟", fr: "Quel temps fait-il au sud aujourd'hui ?", en: "What's the weather in the south today?" }, a: { de: "Sonnig, 25 Grad.", ar: "مشمس، 25 درجة.", fr: "Ensoleillé, 25 degrés.", en: "Sunny, 25 degrees." } },
      { q: { de: "Warum regnet es morgen?", ar: "لماذا تُمطر غداً؟", fr: "Pourquoi pleut-il demain ?", en: "Why does it rain tomorrow?" }, a: { de: "Weil ein Tief kommt.", ar: "لأنّ منخفضاً جوياً قادم.", fr: "Parce qu'une dépression arrive.", en: "Because a low is coming." } },
    ],
    speaking: [
      { de: "Beschreiben Sie das Wetter heute mit „es“.", ar: "صِف طقس اليوم بـ «es».", fr: "Décrivez le temps aujourd'hui avec « es ».", en: "Describe today's weather with “es”." },
      { de: "Sagen Sie, was Sie bei Regen machen – mit „weil“.", ar: "قل ماذا تفعل عند المطر — بـ «weil».", fr: "Dites ce que vous faites quand il pleut – avec « weil ».", en: "Say what you do when it rains – with “weil”." },
    ],
  },
  lesenSchreiben: {
    text: "Ich liebe den Sommer am meisten, weil es warm ist und die Sonne scheint. Im Sommer kann man schwimmen und lange draußen bleiben. Der Winter gefällt mir nicht so, weil es kalt ist und früh dunkel wird. Aber Schnee ist schön! Heute regnet es und es ist bewölkt. Na und? Ich bleibe zu Hause, lese ein Buch und trinke Tee. Morgen soll es wieder sonnig werden – dann gehe ich in den Park.",
    textTr: {
      ar: "أحبّ الصيف أكثر شيء، لأنّ الجوّ دافئ والشمس مشرقة. في الصيف يمكن السباحة والبقاء طويلاً في الخارج. الشتاء لا يعجبني كثيراً، لأنّ الجوّ بارد ويحلّ الظلام باكراً. لكنّ الثلج جميل! اليوم تُمطر والجوّ غائم. وماذا في ذلك؟ أبقى في البيت، أقرأ كتاباً وأشرب شاياً. غداً يُفترض أن يعود مشمساً — عندها أذهب إلى الحديقة.",
      fr: "J'aime l'été le plus, parce qu'il fait chaud et que le soleil brille. En été, on peut nager et rester longtemps dehors. L'hiver ne me plaît pas trop, parce qu'il fait froid et qu'il fait nuit tôt. Mais la neige est belle ! Aujourd'hui, il pleut et c'est nuageux. Et alors ? Je reste à la maison, je lis un livre et je bois du thé. Demain, il devrait refaire soleil – alors j'irai au parc.",
      en: "I love summer most, because it's warm and the sun shines. In summer you can swim and stay outside for a long time. I don't like winter so much, because it's cold and gets dark early. But snow is beautiful! Today it's raining and cloudy. So what? I stay home, read a book and drink tea. Tomorrow it should be sunny again – then I'll go to the park.",
    },
    questions: [
      { q: { de: "Warum liebt der Autor den Sommer?", ar: "لماذا يحبّ الكاتب الصيف؟", fr: "Pourquoi l'auteur aime-t-il l'été ?", en: "Why does the author love summer?" }, a: { de: "Weil es warm ist und die Sonne scheint.", ar: "لأنّ الجوّ دافئ والشمس مشرقة.", fr: "Parce qu'il fait chaud et que le soleil brille.", en: "Because it's warm and the sun shines." } },
      { q: { de: "Was macht er heute bei Regen?", ar: "ماذا يفعل اليوم عند المطر؟", fr: "Que fait-il aujourd'hui sous la pluie ?", en: "What does he do today in the rain?" }, a: { de: "Zu Hause lesen und Tee trinken.", ar: "يقرأ في البيت ويشرب شاياً.", fr: "Lire à la maison et boire du thé.", en: "Read at home and drink tea." } },
    ],
    writingPrompt: { ar: "اكتب 5 جُمل عن فصلك المفضّل مستعملاً «es» و«weil».", fr: "Écrivez 5 phrases sur votre saison préférée avec « es » et « weil ».", en: "Write 5 sentences about your favourite season using “es” and “weil”." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت وصف الطقس والفصول، والضمير غير الشخصي es، والجملة السببية weil، واستعمال im مع الفصول.",
      fr: "Vous avez appris la météo et les saisons, le « es » impersonnel, la causale weil et im avec les saisons.",
      en: "You learned weather and seasons, impersonal es, the causal weil, and im with seasons.",
    },
    vocab: ["das Wetter / die Sonne / der Regen", "der Schnee / der Wind / die Wolke", "der Frühling / Sommer / Herbst / Winter", "regnen / schneien / scheinen", "warm / kalt / heiß / sonnig"],
    grammar: [
      { ar: "الطقس مع es: es regnet / es ist kalt", fr: "météo avec es : es regnet / es ist kalt", en: "weather with es: es regnet / es ist kalt" },
      { ar: "weil + الفعل في النهاية", fr: "weil + verbe en fin", en: "weil + verb at the end" },
      { ar: "im + فصل/شهر (im Winter)", fr: "im + saison/mois (im Winter)", en: "im + season/month (im Winter)" },
    ],
    expressions: ["Wie ist das Wetter?", "Es regnet. Na und?", "…, weil es kalt ist."],
  },
  wiederholung: {
    overview: {
      ar: "راجع أفعال الطقس مع es وجملة weil، وتدرّب على ربط الطقس بالنشاطات.",
      fr: "Révisez la météo avec es et la causale weil ; reliez météo et activités.",
      en: "Review weather verbs with es and the weil-clause; link weather to activities.",
    },
    points: [
      { de: "Es regnet. / Es ist kalt.", ar: "es الشكلي للطقس.", fr: "es impersonnel pour la météo.", en: "dummy es for weather." },
      { de: "…, weil es regnet.", ar: "الفعل في نهاية جملة weil.", fr: "verbe en fin après weil.", en: "verb at the end after weil." },
      { de: "im Sommer / im Januar", ar: "im مع الفصول والأشهر.", fr: "im avec saisons et mois.", en: "im with seasons and months." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "fill", prompt: { ar: "أكمل الضمير الشكلي للطقس.", fr: "Complétez le sujet impersonnel météo.", en: "Fill in the dummy weather subject." }, question: "___ regnet heute.", answer: "Es" },
    { id: "ue2", type: "mcq", prompt: { ar: "أين يأتي الفعل بعد weil؟", fr: "Où va le verbe après weil ?", en: "Where does the verb go after weil?" }, question: "Ich bleibe zu Hause, weil es ___.", options: ["kalt ist", "ist kalt", "kalt sein"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الفصل مع ترجمته.", fr: "Associez la saison à sa traduction.", en: "Match the season to its translation." },
      pairs: [
        { de: "der Frühling", tr: { ar: "الربيع", fr: "le printemps", en: "spring" } },
        { de: "der Sommer", tr: { ar: "الصيف", fr: "l'été", en: "summer" } },
        { de: "der Winter", tr: { ar: "الشتاء", fr: "l'hiver", en: "winter" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل الحرف مع الفصل.", fr: "Complétez la préposition avec la saison.", en: "Fill in the preposition with the season." }, question: "___ Winter schneit es. (in+dem)", answer: "Im" },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "أكمل فعل الطقس «تُثلج».", fr: "Complétez le verbe « neiger ».", en: "Fill in the verb “to snow”." }, question: "Im Dezember ___ es oft.", answer: "schneit" },
    { id: "t2", type: "mcq", prompt: { ar: "اختر جملة weil الصحيحة.", fr: "Choisissez la bonne subordonnée weil.", en: "Choose the correct weil-clause." }, question: "richtig:", options: ["Ich nehme den Schirm, weil es regnet.", "Ich nehme den Schirm, weil es regnet nicht.", "Ich nehme den Schirm, weil regnet es."], correct: 0 },
    { id: "t3", type: "mcq", prompt: { ar: "ما عكس «warm»؟", fr: "Contraire de « warm » ?", en: "Opposite of “warm”?" }, question: "warm ↔", options: ["kalt", "heiß", "sonnig"], correct: 0 },
    { id: "t4", type: "fill", prompt: { ar: "أكمل: الحرارة 20 درجة.", fr: "Complétez : il fait 20 degrés.", en: "Fill in: it's 20 degrees." }, question: "Es ___ 20 Grad.", answer: "sind" },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «die Wolke»؟", fr: "Que signifie « die Wolke » ?", en: "What does “die Wolke” mean?" }, question: "die Wolke", options: ["الغيمة / le nuage / the cloud", "الريح / le vent / the wind", "الثلج / la neige / the snow"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A1.2 · Lektion 24 — „Der erste Oktober war mein Glückstag!“           */
/* (Feste und Feiern) · Grammatik: Präteritum war/hatte · Perfekt · Zeit  */
/* ===================================================================== */

const L24: LessonContent = {
  lernziele: [
    { ar: "الحديث عن الأعياد والاحتفالات.", fr: "Parler des fêtes et des célébrations.", en: "Talk about festivals and celebrations." },
    { ar: "استعمال الماضي البسيط war/hatte.", fr: "Utiliser le prétérit war/hatte.", en: "Use the simple past war/hatte." },
    { ar: "سرد أحداث ماضية بالـ Perfekt.", fr: "Raconter des événements passés au parfait.", en: "Narrate past events in the perfect." },
    { ar: "تحديد مناسبات بـ am / im / zu + تاريخ.", fr: "Situer des occasions avec am / im / zu + date.", en: "Place occasions with am / im / zu + date." },
  ],
  wortschatz: [
    { de: "Fest", article: "das", plural: "Feste", tr: { ar: "العيد / الحفل", fr: "la fête", en: "the festival / party" }, example: { de: "Das Fest war super.", ar: "كان الحفل رائعاً.", fr: "La fête était super.", en: "The party was great." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Geburtstag", article: "der", plural: "Geburtstage", tr: { ar: "عيد الميلاد", fr: "l'anniversaire", en: "the birthday" }, example: { de: "Mein Geburtstag ist im Mai.", ar: "عيد ميلادي في مايو.", fr: "Mon anniversaire est en mai.", en: "My birthday is in May." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Hochzeit", article: "die", plural: "Hochzeiten", tr: { ar: "الزفاف", fr: "le mariage", en: "the wedding" }, example: { de: "Die Hochzeit war wunderschön.", ar: "كان الزفاف رائعاً.", fr: "Le mariage était magnifique.", en: "The wedding was wonderful." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Weihnachten", article: "das", plural: "—", tr: { ar: "عيد الميلاد (الكريسماس)", fr: "Noël", en: "Christmas" }, example: { de: "Zu Weihnachten gibt es Geschenke.", ar: "في الكريسماس هناك هدايا.", fr: "À Noël, il y a des cadeaux.", en: "At Christmas there are presents." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Geschenk", article: "das", plural: "Geschenke", tr: { ar: "الهدية", fr: "le cadeau", en: "the present" }, example: { de: "Ich habe ein Geschenk bekommen.", ar: "حصلت على هدية.", fr: "J'ai reçu un cadeau.", en: "I got a present." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Gast", article: "der", plural: "Gäste", tr: { ar: "الضيف", fr: "l'invité", en: "the guest" }, example: { de: "Es waren viele Gäste da.", ar: "كان هناك ضيوف كثيرون.", fr: "Il y avait beaucoup d'invités.", en: "There were many guests." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Glückstag", article: "der", plural: "Glückstage", tr: { ar: "يوم الحظّ", fr: "le jour de chance", en: "lucky day" }, example: { de: "Der erste Oktober war mein Glückstag.", ar: "الأوّل من أكتوبر كان يوم حظّي.", fr: "Le premier octobre était mon jour de chance.", en: "The first of October was my lucky day." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "feiern", tr: { ar: "يحتفل", fr: "fêter", en: "to celebrate" }, example: { de: "Wir feiern am Samstag.", ar: "نحتفل يوم السبت.", fr: "Nous fêtons samedi.", en: "We celebrate on Saturday." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "einladen", tr: { ar: "يدعو", fr: "inviter", en: "to invite" }, example: { de: "Ich lade dich zu meinem Fest ein.", ar: "أدعوك إلى حفلي.", fr: "Je t'invite à ma fête.", en: "I invite you to my party." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "gratulieren", tr: { ar: "يهنّئ", fr: "féliciter", en: "to congratulate" }, example: { de: "Ich gratuliere dir zum Geburtstag!", ar: "أهنّئك بعيد ميلادك!", fr: "Je te félicite pour ton anniversaire !", en: "Happy birthday / congratulations!" }, category: { ar: "فعل + Dativ", fr: "verbe + datif", en: "verb + dative" } },
    { de: "schenken", tr: { ar: "يُهدي", fr: "offrir", en: "to give (a gift)" }, example: { de: "Er hat mir Blumen geschenkt.", ar: "أهداني أزهاراً.", fr: "Il m'a offert des fleurs.", en: "He gave me flowers." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "war", tr: { ar: "كان (ماضي sein)", fr: "était (prétérit de sein)", en: "was (past of sein)" }, example: { de: "Das Fest war toll.", ar: "كان الحفل رائعاً.", fr: "La fête était géniale.", en: "The party was great." }, category: { ar: "ماضٍ بسيط", fr: "prétérit", en: "simple past" } },
    { de: "hatte", tr: { ar: "كان لديه (ماضي haben)", fr: "avait (prétérit de haben)", en: "had (past of haben)" }, example: { de: "Ich hatte viel Glück.", ar: "كان لديّ حظّ كبير.", fr: "J'avais beaucoup de chance.", en: "I had a lot of luck." }, category: { ar: "ماضٍ بسيط", fr: "prétérit", en: "simple past" } },
    { de: "glücklich", tr: { ar: "سعيد", fr: "heureux", en: "happy" }, example: { de: "Ich war sehr glücklich.", ar: "كنت سعيداً جدّاً.", fr: "J'étais très heureux.", en: "I was very happy." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "traurig", tr: { ar: "حزين", fr: "triste", en: "sad" }, example: { de: "Am Ende war ich ein bisschen traurig.", ar: "في النهاية كنت حزيناً قليلاً.", fr: "À la fin, j'étais un peu triste.", en: "In the end I was a bit sad." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "letzte", tr: { ar: "الماضي / الأخير", fr: "dernier", en: "last" }, example: { de: "Letztes Jahr war ich in Berlin.", ar: "العام الماضي كنت في برلين.", fr: "L'an dernier, j'étais à Berlin.", en: "Last year I was in Berlin." }, category: { ar: "صفة زمنية", fr: "adjectif temporel", en: "time adjective" } },
    { de: "Ostern", article: "das", plural: "—", tr: { ar: "عيد الفصح", fr: "Pâques", en: "Easter" }, example: { de: "Zu Ostern besuchen wir die Familie.", ar: "في عيد الفصح نزور العائلة.", fr: "À Pâques, nous rendons visite à la famille.", en: "At Easter we visit the family." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "der Feiertag", tr: { ar: "يوم العطلة الرسمية", fr: "le jour férié", en: "the public holiday" }, example: { de: "Montag ist ein Feiertag.", ar: "الاثنين عطلة رسمية.", fr: "Lundi est un jour férié.", en: "Monday is a public holiday." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "die Party", tr: { ar: "الحفلة", fr: "la soirée", en: "the party" }, example: { de: "Die Party hat bis Mitternacht gedauert.", ar: "استمرّت الحفلة حتى منتصف الليل.", fr: "La soirée a duré jusqu'à minuit.", en: "The party lasted until midnight." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "tanzen", tr: { ar: "يرقص", fr: "danser", en: "to dance" }, example: { de: "Wir haben viel getanzt.", ar: "رقصنا كثيراً.", fr: "Nous avons beaucoup dansé.", en: "We danced a lot." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "zu (Weihnachten)", tr: { ar: "في (مناسبة)", fr: "à (occasion)", en: "at (occasion)" }, example: { de: "Zu Weihnachten bleibe ich zu Hause.", ar: "في الكريسماس أبقى في البيت.", fr: "À Noël, je reste à la maison.", en: "At Christmas I stay home." }, category: { ar: "حرف جرّ", fr: "préposition", en: "preposition" } },
  ],
  grammatik: [
    {
      title: { ar: "الماضي البسيط: war وhatte", fr: "Le prétérit : war et hatte", en: "The simple past: war and hatte" },
      explanation: {
        ar: "في الماضي نستعمل عادةً الماضي البسيط لـ sein وhaben (لا الـ Perfekt): sein→war، haben→hatte. التصريف: ich war/hatte، du warst/hattest، er war/hatte، wir waren/hatten.",
        fr: "Au passé, on utilise généralement le prétérit pour sein et haben (pas le parfait) : sein→war, haben→hatte. Conjugaison : ich war/hatte, du warst/hattest, er war/hatte, wir waren/hatten.",
        en: "For the past, sein and haben usually use the simple past (not the perfect): sein→war, haben→hatte. Conjugation: ich war/hatte, du warst/hattest, er war/hatte, wir waren/hatten.",
      },
      table: {
        headers: ["Person", "sein → war", "haben → hatte"],
        rows: [
          ["ich", "war", "hatte"],
          ["du", "warst", "hattest"],
          ["er/sie/es", "war", "hatte"],
          ["wir/sie/Sie", "waren", "hatten"],
        ],
      },
      examples: [
        { de: "Der erste Oktober war mein Glückstag!", ar: "الأوّل من أكتوبر كان يوم حظّي!", fr: "Le premier octobre était mon jour de chance !", en: "The first of October was my lucky day!" },
        { de: "Wir hatten viele Gäste auf dem Fest.", ar: "كان لدينا ضيوف كثيرون في الحفل.", fr: "Nous avions beaucoup d'invités à la fête.", en: "We had many guests at the party." },
      ],
      mistakes: [
        { wrong: "Ich habe gestern glücklich gewesen.", right: "Ich war gestern glücklich.", note: { ar: "مع sein نستعمل war لا الـ Perfekt.", fr: "Avec sein, on utilise war, pas le parfait.", en: "With sein use war, not the perfect." } },
      ],
    },
    {
      title: { ar: "سرد الأحداث بالـ Perfekt", fr: "Raconter au parfait", en: "Narrating in the perfect" },
      explanation: {
        ar: "لسرد أحداث ماضية (فعلية) نستعمل الـ Perfekt: haben/sein + Partizip II. أفعال منتظمة: ge-…-t (feiern→gefeiert). مع الحركة/التغيّر نستعمل sein (fahren→gefahren).",
        fr: "Pour raconter des actions passées, on utilise le parfait : haben/sein + participe II. Réguliers : ge-…-t (feiern→gefeiert). Avec mouvement/changement : sein (fahren→gefahren).",
        en: "To narrate past actions use the perfect: haben/sein + past participle. Regular: ge-…-t (feiern→gefeiert). With movement/change: sein (fahren→gefahren).",
      },
      table: {
        headers: ["Infinitiv", "Perfekt"],
        rows: [
          ["feiern", "hat gefeiert"],
          ["tanzen", "hat getanzt"],
          ["bekommen", "hat bekommen"],
          ["fahren", "ist gefahren"],
        ],
      },
      examples: [
        { de: "Wir haben bis Mitternacht gefeiert und getanzt.", ar: "احتفلنا ورقصنا حتى منتصف الليل.", fr: "Nous avons fêté et dansé jusqu'à minuit.", en: "We celebrated and danced until midnight." },
        { de: "Ich habe viele Geschenke bekommen.", ar: "حصلت على هدايا كثيرة.", fr: "J'ai reçu beaucoup de cadeaux.", en: "I got many presents." },
      ],
      mistakes: [
        { wrong: "Ich habe gefahren nach Berlin.", right: "Ich bin nach Berlin gefahren.", note: { ar: "فعل الحركة fahren يأخذ sein.", fr: "Le verbe de mouvement fahren prend sein.", en: "The movement verb fahren takes sein." } },
      ],
    },
    {
      title: { ar: "المناسبات مع am / im / zu", fr: "Les occasions avec am / im / zu", en: "Occasions with am / im / zu" },
      explanation: {
        ar: "am + يوم/تاريخ (am ersten Oktober، am Geburtstag)، im + شهر/فصل (im Mai)، zu + عيد (zu Weihnachten، zu Ostern).",
        fr: "am + jour/date (am ersten Oktober, am Geburtstag), im + mois/saison (im Mai), zu + fête (zu Weihnachten, zu Ostern).",
        en: "am + day/date (am ersten Oktober, am Geburtstag), im + month/season (im Mai), zu + holiday (zu Weihnachten, zu Ostern).",
      },
      examples: [
        { de: "Am ersten Oktober hatte ich mein Fest.", ar: "في الأوّل من أكتوبر كان حفلي.", fr: "Le premier octobre, j'ai eu ma fête.", en: "On the first of October I had my party." },
        { de: "Zu Weihnachten waren wir bei der Familie.", ar: "في الكريسماس كنّا عند العائلة.", fr: "À Noël, nous étions en famille.", en: "At Christmas we were with the family." },
      ],
      mistakes: [
        { wrong: "in Weihnachten", right: "zu Weihnachten", note: { ar: "مع الأعياد نستعمل zu.", fr: "Avec les fêtes, on utilise zu.", en: "With holidays use zu." } },
      ],
    },
  ],
  redemittel: [
    { de: "Herzlichen Glückwunsch (zum Geburtstag)!", tr: { ar: "تهانينا (بعيد الميلاد)!", fr: "Joyeux anniversaire / Félicitations !", en: "Happy birthday / Congratulations!" } },
    { de: "Ich lade dich zu … ein.", tr: { ar: "أدعوك إلى …", fr: "Je t'invite à …", en: "I invite you to …" } },
    { de: "Das Fest war (wirklich) schön.", tr: { ar: "كان الحفل جميلاً (حقّاً).", fr: "La fête était (vraiment) belle.", en: "The party was (really) nice." } },
    { de: "Wir haben … gefeiert / getanzt / gegessen.", tr: { ar: "احتفلنا / رقصنا / أكلنا …", fr: "Nous avons fêté / dansé / mangé …", en: "We celebrated / danced / ate …" } },
    { de: "Am … war ich bei …", tr: { ar: "في … كنت عند …", fr: "Le …, j'étais chez …", en: "On … I was at …" } },
    { de: "Zu … bleiben wir zu Hause.", tr: { ar: "في … نبقى في البيت.", fr: "À …, nous restons à la maison.", en: "At … we stay home." } },
  ],
  dialog: [
    { speaker: "Sara", de: "Wie war dein Geburtstag am Wochenende?", tr: { ar: "كيف كان عيد ميلادك نهاية الأسبوع؟", fr: "Comment était ton anniversaire ce week-end ?", en: "How was your birthday at the weekend?" } },
    { speaker: "Nils", de: "Super! Der erste Oktober war wirklich mein Glückstag.", tr: { ar: "رائع! الأوّل من أكتوبر كان حقّاً يوم حظّي.", fr: "Super ! Le premier octobre était vraiment mon jour de chance.", en: "Great! The first of October was really my lucky day." } },
    { speaker: "Sara", de: "Warst du mit vielen Leuten zusammen?", tr: { ar: "هل كنت مع أناس كثيرين؟", fr: "Étais-tu avec beaucoup de gens ?", en: "Were you with many people?" } },
    { speaker: "Nils", de: "Ja, wir waren zwanzig Gäste. Wir haben gegessen und bis spät getanzt.", tr: { ar: "نعم، كنّا عشرين ضيفاً. أكلنا ورقصنا حتى وقت متأخّر.", fr: "Oui, nous étions vingt invités. On a mangé et dansé jusque tard.", en: "Yes, we were twenty guests. We ate and danced until late." } },
    { speaker: "Sara", de: "Und hattest du schöne Geschenke?", tr: { ar: "وهل حصلت على هدايا جميلة؟", fr: "Et as-tu eu de beaux cadeaux ?", en: "And did you have nice presents?" } },
    { speaker: "Nils", de: "Ja! Ich habe sogar eine Reise nach Wien bekommen.", tr: { ar: "نعم! حصلت حتى على رحلة إلى فيينا.", fr: "Oui ! J'ai même reçu un voyage à Vienne.", en: "Yes! I even got a trip to Vienna." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Oma", de: "Früher waren die Feste anders. Wir hatten weniger, aber mehr Zeit.", tr: { ar: "قديماً كانت الأعياد مختلفة. كان لدينا أقلّ، لكن وقت أكثر.", fr: "Avant, les fêtes étaient différentes. On avait moins, mais plus de temps.", en: "In the old days festivals were different. We had less, but more time." } },
      { speaker: "Enkel", de: "Wie war dein schönstes Fest, Oma?", tr: { ar: "كيف كان أجمل حفل لكِ يا جدّتي؟", fr: "Quelle a été ta plus belle fête, mamie ?", en: "What was your nicest celebration, Grandma?" } },
      { speaker: "Oma", de: "Meine Hochzeit. Es war Sommer und wir hatten viele Gäste.", tr: { ar: "زفافي. كان الصيف وكان لدينا ضيوف كثيرون.", fr: "Mon mariage. C'était l'été et nous avions beaucoup d'invités.", en: "My wedding. It was summer and we had many guests." } },
      { speaker: "Enkel", de: "Habt ihr auch getanzt?", tr: { ar: "وهل رقصتم أيضاً؟", fr: "Avez-vous aussi dansé ?", en: "Did you dance too?" } },
    ],
    questions: [
      { q: { de: "Was war Omas schönstes Fest?", ar: "ما أجمل حفل للجدّة؟", fr: "Quelle était la plus belle fête de mamie ?", en: "What was Grandma's nicest celebration?" }, a: { de: "Ihre Hochzeit.", ar: "زفافها.", fr: "Son mariage.", en: "Her wedding." } },
      { q: { de: "In welcher Jahreszeit war die Hochzeit?", ar: "في أيّ فصل كان الزفاف؟", fr: "En quelle saison était le mariage ?", en: "In which season was the wedding?" }, a: { de: "Im Sommer.", ar: "في الصيف.", fr: "En été.", en: "In summer." } },
    ],
    speaking: [
      { de: "Erzählen Sie von einem Fest mit Perfekt (haben/sein).", ar: "احكِ عن حفل بالـ Perfekt (haben/sein).", fr: "Racontez une fête au parfait (haben/sein).", en: "Tell about a party using the perfect (haben/sein)." },
      { de: "Sagen Sie, wie es war (war / hatte).", ar: "قل كيف كان (war / hatte).", fr: "Dites comment c'était (war / hatte).", en: "Say how it was (war / hatte)." },
    ],
  },
  lesenSchreiben: {
    text: "Der erste Oktober war mein Glückstag! An diesem Tag hatte ich meine Geburtstagsparty. Das Wetter war schön und sonnig. Ich hatte zwanzig Gäste und alle waren gut gelaunt. Wir haben zusammen gegessen, Musik gehört und bis Mitternacht getanzt. Meine Freunde haben mir tolle Geschenke geschenkt – ich habe sogar eine Reise bekommen. Am Ende war ich sehr glücklich und ein bisschen müde. Das war das schönste Fest des Jahres.",
    textTr: {
      ar: "الأوّل من أكتوبر كان يوم حظّي! في ذلك اليوم أقمت حفل عيد ميلادي. كان الطقس جميلاً ومشمساً. كان لديّ عشرون ضيفاً وكان الجميع بمزاج جيّد. أكلنا معاً، واستمعنا إلى الموسيقى، ورقصنا حتى منتصف الليل. أصدقائي أهدوني هدايا رائعة — حصلت حتى على رحلة. في النهاية كنت سعيداً جدّاً ومتعباً قليلاً. كان أجمل حفل في السنة.",
      fr: "Le premier octobre était mon jour de chance ! Ce jour-là, j'ai eu ma fête d'anniversaire. Le temps était beau et ensoleillé. J'avais vingt invités et tout le monde était de bonne humeur. Nous avons mangé ensemble, écouté de la musique et dansé jusqu'à minuit. Mes amis m'ont offert de beaux cadeaux – j'ai même reçu un voyage. À la fin, j'étais très heureux et un peu fatigué. C'était la plus belle fête de l'année.",
      en: "The first of October was my lucky day! On that day I had my birthday party. The weather was nice and sunny. I had twenty guests and everyone was in a good mood. We ate together, listened to music and danced until midnight. My friends gave me great presents – I even got a trip. In the end I was very happy and a bit tired. It was the nicest party of the year.",
    },
    questions: [
      { q: { de: "Wie war das Wetter am Fest?", ar: "كيف كان الطقس في الحفل؟", fr: "Quel temps faisait-il à la fête ?", en: "What was the weather like at the party?" }, a: { de: "Schön und sonnig.", ar: "جميل ومشمس.", fr: "Beau et ensoleillé.", en: "Nice and sunny." } },
      { q: { de: "Was hat er bekommen?", ar: "ماذا حصل عليه؟", fr: "Qu'a-t-il reçu ?", en: "What did he get?" }, a: { de: "Geschenke und eine Reise.", ar: "هدايا ورحلة.", fr: "Des cadeaux et un voyage.", en: "Presents and a trip." } },
    ],
    writingPrompt: { ar: "اكتب عن حفل حضرتَه (war/hatte + Perfekt + am/im/zu).", fr: "Écrivez sur une fête à laquelle vous avez assisté (war/hatte + parfait + am/im/zu).", en: "Write about a party you attended (war/hatte + perfect + am/im/zu)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الحديث عن الأعياد، والماضي البسيط war/hatte، وسرد الأحداث بالـ Perfekt، وتحديد المناسبات بـ am/im/zu.",
      fr: "Vous avez appris à parler des fêtes, le prétérit war/hatte, le récit au parfait et am/im/zu pour les occasions.",
      en: "You learned to talk about festivals, the simple past war/hatte, narrating in the perfect, and am/im/zu for occasions.",
    },
    vocab: ["das Fest / der Geburtstag / die Hochzeit", "Weihnachten / Ostern / der Feiertag", "feiern / einladen / schenken / gratulieren", "war / hatte", "glücklich / traurig"],
    grammar: [
      { ar: "الماضي: war (sein) / hatte (haben)", fr: "prétérit : war (sein) / hatte (haben)", en: "past: war (sein) / hatte (haben)" },
      { ar: "الـ Perfekt للسرد (haben/sein + Partizip II)", fr: "parfait pour le récit (haben/sein + part. II)", en: "perfect for narration (haben/sein + past participle)" },
      { ar: "am (يوم) / im (شهر) / zu (عيد)", fr: "am (jour) / im (mois) / zu (fête)", en: "am (day) / im (month) / zu (holiday)" },
    ],
    expressions: ["Herzlichen Glückwunsch!", "Das Fest war schön.", "Ich lade dich ein."],
  },
  wiederholung: {
    overview: {
      ar: "راجع war/hatte والـ Perfekt وam/im/zu، وتدرّب على سرد حفل ماضٍ.",
      fr: "Révisez war/hatte, le parfait et am/im/zu ; racontez une fête passée.",
      en: "Review war/hatte, the perfect and am/im/zu; narrate a past celebration.",
    },
    points: [
      { de: "Das Fest war toll. / Ich hatte Glück.", ar: "الماضي البسيط war/hatte.", fr: "prétérit war/hatte.", en: "simple past war/hatte." },
      { de: "Wir haben gefeiert und getanzt.", ar: "الـ Perfekt للسرد.", fr: "parfait pour le récit.", en: "perfect for narration." },
      { de: "am ersten Oktober / zu Weihnachten", ar: "am / im / zu للمناسبات.", fr: "am / im / zu pour les occasions.", en: "am / im / zu for occasions." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "fill", prompt: { ar: "صرّف sein في الماضي لـ «das Fest».", fr: "Prétérit de sein pour « das Fest ».", en: "Simple past of sein for “das Fest”." }, question: "Das Fest ___ wunderbar.", answer: "war" },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر الماضي الصحيح لـ haben (ich).", fr: "Choisissez le prétérit de haben (ich).", en: "Choose the past of haben (ich)." }, question: "Ich ___ viele Gäste.", options: ["hatte", "habe", "hatten"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الكلمة مع ترجمتها.", fr: "Associez le mot à sa traduction.", en: "Match the word to its translation." },
      pairs: [
        { de: "der Geburtstag", tr: { ar: "عيد الميلاد", fr: "l'anniversaire", en: "the birthday" } },
        { de: "das Geschenk", tr: { ar: "الهدية", fr: "le cadeau", en: "the present" } },
        { de: "die Hochzeit", tr: { ar: "الزفاف", fr: "le mariage", en: "the wedding" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل الحرف مع العيد.", fr: "Complétez la préposition avec la fête.", en: "Fill in the preposition with the holiday." }, question: "___ Weihnachten gibt es Geschenke.", answer: "Zu" },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "صرّف sein في الماضي لـ «ich».", fr: "Prétérit de sein pour « ich ».", en: "Simple past of sein for “ich”." }, question: "Ich ___ sehr glücklich.", answer: "war" },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الـ Perfekt الصحيح لـ feiern.", fr: "Choisissez le parfait de feiern.", en: "Choose the perfect of feiern." }, question: "Wir ___ bis spät ___.", options: ["haben … gefeiert", "sind … gefeiert", "haben … feierten"], correct: 0 },
    { id: "t3", type: "mcq", prompt: { ar: "أيّ حرف للأعياد؟", fr: "Quelle préposition pour les fêtes ?", en: "Which preposition for holidays?" }, question: "___ Ostern besuchen wir die Familie.", options: ["Zu", "In", "Am"], correct: 0 },
    { id: "t4", type: "mcq", prompt: { ar: "أيّ فعل يأخذ sein في الـ Perfekt؟", fr: "Quel verbe prend sein au parfait ?", en: "Which verb takes sein in the perfect?" }, question: "Ich ___ nach Wien ___.", options: ["bin … gefahren", "habe … gefahren", "bin … fahren"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «das Geschenk»؟", fr: "Que signifie « das Geschenk » ?", en: "What does “das Geschenk” mean?" }, question: "das Geschenk", options: ["الهدية / le cadeau / the present", "الضيف / l'invité / the guest", "العيد / la fête / the festival"], correct: 0 },
  ],
};

/**
 * Original A1.2 lesson content, keyed by the curriculum lesson id.
 * ALL 12 Lektionen complete: Modul 5 (13–15), Modul 6 (16–18),
 * Modul 7 (19–21), Modul 8 (22–24).
 */
export const MOMENTE_A12_CONTENT: Record<string, LessonContent> = {
  "momente-a1-2-l13": L13,
  "momente-a1-2-l14": L14,
  "momente-a1-2-l15": L15,
  "momente-a1-2-l16": L16,
  "momente-a1-2-l17": L17,
  "momente-a1-2-l18": L18,
  "momente-a1-2-l19": L19,
  "momente-a1-2-l20": L20,
  "momente-a1-2-l21": L21,
  "momente-a1-2-l22": L22,
  "momente-a1-2-l23": L23,
  "momente-a1-2-l24": L24,
};
