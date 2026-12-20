/**
 * MY WAY — lesson content for the Hueber Momente A2.1 level (Modul 1–4,
 * Lektion 01–12, ISBN 978-3-19-001792-8).
 *
 * PROVENANCE / COPYRIGHT: the lesson TITLES and THEMES follow the official
 * Hueber Momente A2.1 table of contents (supplied by the user). All lesson
 * CONTENT below — vocabulary, grammar explanations, dialogs, texts and
 * exercises — is ORIGINAL teaching material authored by MY WAY. It is NOT the
 * Hueber Kursbuch text; it is classified `original-supplementary` and the UI
 * shows a clear "not Hueber's original text" notice. The grammar taught in
 * each lesson matches the lesson's official theme and the A2.1 progression.
 *
 * German is the learning language; ar/fr/en are the explanation languages.
 * Keyed by the curriculum lesson id (momente-a2-1-lNN, NN = 01…12).
 */

import type { LessonContent } from "./lessonContent";

/* ===================================================================== */
/* A2.1 · Lektion 01 — „Mein Vater Vittorio war der Erste hier!“          */
/* (Kindheitserinnerungen) · Grammatik: Präteritum · als · Zeitangaben     */
/* ===================================================================== */

const L01: LessonContent = {
  lernziele: [
    { ar: "سرد ذكريات الطفولة وقصص العائلة.", fr: "Raconter des souvenirs d'enfance et des histoires de famille.", en: "Tell childhood memories and family stories." },
    { ar: "استعمال الماضي البسيط (Präteritum).", fr: "Utiliser le prétérit (Präteritum).", en: "Use the simple past (Präteritum)." },
    { ar: "ربط حدث ماضٍ وحيد بـ als.", fr: "Relier un événement passé unique avec als.", en: "Link a single past event with als." },
    { ar: "استعمال ظروف الماضي (damals, früher).", fr: "Utiliser les adverbes du passé (damals, früher).", en: "Use past-time adverbs (damals, früher)." },
  ],
  wortschatz: [
    { de: "Erinnerung", article: "die", plural: "Erinnerungen", tr: { ar: "الذكرى", fr: "le souvenir", en: "the memory" }, example: { de: "Ich habe schöne Erinnerungen an meine Kindheit.", ar: "لديّ ذكريات جميلة عن طفولتي.", fr: "J'ai de beaux souvenirs d'enfance.", en: "I have lovely childhood memories." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kindheit", article: "die", plural: "Kindheiten", tr: { ar: "الطفولة", fr: "l'enfance", en: "childhood" }, example: { de: "Meine Kindheit war glücklich.", ar: "كانت طفولتي سعيدة.", fr: "Mon enfance était heureuse.", en: "My childhood was happy." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Großvater", article: "der", plural: "Großväter", tr: { ar: "الجدّ", fr: "le grand-père", en: "the grandfather" }, example: { de: "Mein Großvater kam aus Italien.", ar: "جدّي جاء من إيطاليا.", fr: "Mon grand-père venait d'Italie.", en: "My grandfather came from Italy." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Großmutter", article: "die", plural: "Großmütter", tr: { ar: "الجدّة", fr: "la grand-mère", en: "the grandmother" }, example: { de: "Meine Großmutter erzählte oft Geschichten.", ar: "كانت جدّتي تحكي القصص كثيراً.", fr: "Ma grand-mère racontait souvent des histoires.", en: "My grandmother often told stories." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Heimat", article: "die", plural: "Heimaten", tr: { ar: "الوطن / الموطن", fr: "le pays natal", en: "homeland" }, example: { de: "Italien ist seine Heimat.", ar: "إيطاليا موطنه.", fr: "L'Italie est son pays natal.", en: "Italy is his homeland." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Geschichte", article: "die", plural: "Geschichten", tr: { ar: "القصّة / التاريخ", fr: "l'histoire", en: "story / history" }, example: { de: "Das ist eine lange Geschichte.", ar: "إنها قصّة طويلة.", fr: "C'est une longue histoire.", en: "That's a long story." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "der Erste", tr: { ar: "الأوّل", fr: "le premier", en: "the first one" }, example: { de: "Mein Vater war der Erste hier.", ar: "كان أبي الأوّل هنا.", fr: "Mon père était le premier ici.", en: "My father was the first one here." }, category: { ar: "اسم مُشتقّ", fr: "nom dérivé", en: "nominalised adjective" } },
    { de: "auswandern", tr: { ar: "يهاجر (إلى الخارج)", fr: "émigrer", en: "to emigrate" }, example: { de: "Viele Menschen wanderten nach Deutschland aus.", ar: "هاجر كثيرون إلى ألمانيا.", fr: "Beaucoup de gens ont émigré en Allemagne.", en: "Many people emigrated to Germany." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "geboren sein", tr: { ar: "وُلِد", fr: "être né", en: "to be born" }, example: { de: "Ich bin 1990 geboren.", ar: "وُلِدتُ عام 1990.", fr: "Je suis né en 1990.", en: "I was born in 1990." }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "aufwachsen", tr: { ar: "ينشأ / يكبر", fr: "grandir", en: "to grow up" }, example: { de: "Sie wuchs auf dem Land auf.", ar: "نشأت في الريف.", fr: "Elle a grandi à la campagne.", en: "She grew up in the countryside." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "erzählen", tr: { ar: "يحكي / يروي", fr: "raconter", en: "to tell" }, example: { de: "Erzähl mir von früher!", ar: "احكِ لي عن الماضي!", fr: "Raconte-moi le passé !", en: "Tell me about the old days!" }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "damals", tr: { ar: "آنذاك / في ذلك الوقت", fr: "à l'époque", en: "back then" }, example: { de: "Damals gab es kein Internet.", ar: "آنذاك لم يكن هناك إنترنت.", fr: "À l'époque, il n'y avait pas d'Internet.", en: "Back then there was no internet." }, category: { ar: "ظرف زمن", fr: "adverbe de temps", en: "time adverb" } },
    { de: "früher", tr: { ar: "سابقاً / في الماضي", fr: "autrefois", en: "in the past" }, example: { de: "Früher wohnten wir in Rom.", ar: "سابقاً كنّا نسكن في روما.", fr: "Autrefois, nous habitions à Rome.", en: "In the past we lived in Rome." }, category: { ar: "ظرف زمن", fr: "adverbe de temps", en: "time adverb" } },
    { de: "als", tr: { ar: "عندما (حدث ماضٍ وحيد)", fr: "quand / lorsque (passé unique)", en: "when (single past event)" }, example: { de: "Als ich klein war, wohnten wir in Italien.", ar: "عندما كنت صغيراً، كنّا نسكن في إيطاليا.", fr: "Quand j'étais petit, nous habitions en Italie.", en: "When I was little, we lived in Italy." }, category: { ar: "أداة ربط", fr: "conjonction", en: "conjunction" } },
    { de: "wohnen", tr: { ar: "يسكن", fr: "habiter", en: "to live / reside" }, example: { de: "Wir wohnten damals in einem Dorf.", ar: "كنّا نسكن آنذاك في قرية.", fr: "Nous habitions alors dans un village.", en: "Back then we lived in a village." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "arbeiten", tr: { ar: "يعمل", fr: "travailler", en: "to work" }, example: { de: "Mein Vater arbeitete in einer Fabrik.", ar: "عمل أبي في مصنع.", fr: "Mon père travaillait dans une usine.", en: "My father worked in a factory." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "kommen", tr: { ar: "يأتي", fr: "venir", en: "to come" }, example: { de: "Er kam vor 40 Jahren nach Deutschland.", ar: "جاء قبل 40 عاماً إلى ألمانيا.", fr: "Il est venu il y a 40 ans en Allemagne.", en: "He came to Germany 40 years ago." }, category: { ar: "فعل قويّ", fr: "verbe fort", en: "strong verb" } },
    { de: "das Dorf", tr: { ar: "القرية", fr: "le village", en: "the village" }, example: { de: "Das Dorf war sehr klein.", ar: "كانت القرية صغيرة جدّاً.", fr: "Le village était très petit.", en: "The village was very small." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "die Fabrik", tr: { ar: "المصنع", fr: "l'usine", en: "the factory" }, example: { de: "In der Fabrik gab es viel Arbeit.", ar: "في المصنع كان هناك عمل كثير.", fr: "À l'usine, il y avait beaucoup de travail.", en: "There was a lot of work in the factory." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "schwierig", tr: { ar: "صعب", fr: "difficile", en: "difficult" }, example: { de: "Der Anfang war schwierig.", ar: "كانت البداية صعبة.", fr: "Le début était difficile.", en: "The beginning was difficult." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "stolz", tr: { ar: "فخور", fr: "fier", en: "proud" }, example: { de: "Ich bin stolz auf meine Familie.", ar: "أنا فخور بعائلتي.", fr: "Je suis fier de ma famille.", en: "I'm proud of my family." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "vor … Jahren", tr: { ar: "قبل … سنوات", fr: "il y a … ans", en: "… years ago" }, example: { de: "Vor zwanzig Jahren kam sie hierher.", ar: "قبل عشرين عاماً جاءت إلى هنا.", fr: "Il y a vingt ans, elle est venue ici.", en: "Twenty years ago she came here." }, category: { ar: "تعبير زمني", fr: "expression de temps", en: "time expression" } },
  ],
  grammatik: [
    {
      title: { ar: "الماضي البسيط (Präteritum): أفعال ضعيفة وقويّة", fr: "Le prétérit : verbes faibles et forts", en: "The simple past (Präteritum): weak and strong verbs" },
      explanation: {
        ar: "في السرد المكتوب والحكايات نستعمل Präteritum. الأفعال الضعيفة: جذر + -te + النهاية (wohnen→wohnte). الأفعال القويّة تغيّر الجذر (kommen→kam، gehen→ging). في المفرد الثالث لا نهاية: er wohnte / er kam.",
        fr: "Dans les récits écrits, on utilise le prétérit. Verbes faibles : radical + -te + terminaison (wohnen→wohnte). Verbes forts : changement de radical (kommen→kam, gehen→ging). 3e personne du sing. sans terminaison : er wohnte / er kam.",
        en: "In written narration we use the simple past. Weak verbs: stem + -te + ending (wohnen→wohnte). Strong verbs change the stem (kommen→kam, gehen→ging). 3rd person singular has no ending: er wohnte / er kam.",
      },
      table: {
        headers: ["Infinitiv", "Präteritum (er)", "Typ"],
        rows: [
          ["wohnen", "wohnte", "schwach"],
          ["arbeiten", "arbeitete", "schwach"],
          ["kommen", "kam", "stark"],
          ["gehen", "ging", "stark"],
        ],
      },
      examples: [
        { de: "Mein Vater kam vor 40 Jahren nach Deutschland.", ar: "جاء أبي قبل 40 عاماً إلى ألمانيا.", fr: "Mon père est venu il y a 40 ans en Allemagne.", en: "My father came to Germany 40 years ago." },
        { de: "Wir wohnten damals in einem kleinen Dorf.", ar: "كنّا نسكن آنذاك في قرية صغيرة.", fr: "Nous habitions alors dans un petit village.", en: "Back then we lived in a small village." },
      ],
      mistakes: [
        { wrong: "Er kommte nach Deutschland.", right: "Er kam nach Deutschland.", note: { ar: "kommen فعل قويّ: kam لا kommte.", fr: "kommen est fort : kam, pas kommte.", en: "kommen is strong: kam, not kommte." } },
      ],
    },
    {
      title: { ar: "أداة الربط als (حدث ماضٍ وحيد)", fr: "La conjonction als (événement passé unique)", en: "The conjunction als (single past event)" },
      explanation: {
        ar: "als تربط حدثاً ماضياً وحيداً/فترة في الماضي، وتبدأ جملة ثانوية يذهب فيها الفعل إلى النهاية: «Als ich klein war, …». (لتكرار في الماضي نستعمل wenn.)",
        fr: "als relie un événement passé unique / une période au passé et introduit une subordonnée (verbe en fin) : « Als ich klein war, … ». (Pour une répétition au passé : wenn.)",
        en: "als links a single past event / period and introduces a subordinate clause (verb at the end): “Als ich klein war, …”. (For repeated past: wenn.)",
      },
      examples: [
        { de: "Als meine Eltern jung waren, gab es wenig Geld.", ar: "عندما كان والداي شابّين، كان المال قليلاً.", fr: "Quand mes parents étaient jeunes, il y avait peu d'argent.", en: "When my parents were young, there was little money." },
        { de: "Als wir ankamen, war das Haus leer.", ar: "عندما وصلنا، كان البيت فارغاً.", fr: "Quand nous sommes arrivés, la maison était vide.", en: "When we arrived, the house was empty." },
      ],
      mistakes: [
        { wrong: "Als ich war klein, …", right: "Als ich klein war, …", note: { ar: "في جملة als الفعل في النهاية.", fr: "Dans la subordonnée als, le verbe en fin.", en: "In the als-clause the verb goes last." } },
      ],
    },
    {
      title: { ar: "ظروف الزمن الماضي: damals / früher / vor … Jahren", fr: "Adverbes du passé : damals / früher / vor … Jahren", en: "Past-time adverbs: damals / früher / vor … Jahren" },
      explanation: {
        ar: "نحدّد الماضي بـ damals (آنذاك)، früher (سابقاً/في الماضي عموماً)، vor … Jahren (قبل … سنوات). غالباً في بداية الجملة فيأتي الفعل بعدها مباشرةً.",
        fr: "On situe le passé avec damals (à l'époque), früher (autrefois), vor … Jahren (il y a … ans). Souvent en tête de phrase → le verbe suit directement.",
        en: "Place the past with damals (back then), früher (in the old days), vor … Jahren (… years ago). Often sentence-initial → the verb follows directly.",
      },
      examples: [
        { de: "Früher spielten die Kinder draußen.", ar: "سابقاً كان الأطفال يلعبون في الخارج.", fr: "Autrefois, les enfants jouaient dehors.", en: "In the past children played outside." },
        { de: "Vor zehn Jahren zog die Familie um.", ar: "قبل عشر سنوات انتقلت العائلة.", fr: "Il y a dix ans, la famille a déménagé.", en: "Ten years ago the family moved." },
      ],
    },
  ],
  redemittel: [
    { de: "Als ich ein Kind war, …", tr: { ar: "عندما كنت طفلاً، …", fr: "Quand j'étais enfant, …", en: "When I was a child, …" } },
    { de: "Früher / Damals war alles anders.", tr: { ar: "سابقاً / آنذاك كان كلّ شيء مختلفاً.", fr: "Autrefois / à l'époque, tout était différent.", en: "In the past / back then everything was different." } },
    { de: "Meine Familie kommt ursprünglich aus …", tr: { ar: "عائلتي في الأصل من …", fr: "Ma famille vient à l'origine de …", en: "My family originally comes from …" } },
    { de: "Mein(e) … erzählte oft von …", tr: { ar: "كان/كانت … يحكي كثيراً عن …", fr: "Mon/Ma … racontait souvent …", en: "My … often told about …" } },
    { de: "Das war vor … Jahren.", tr: { ar: "كان ذلك قبل … سنوات.", fr: "C'était il y a … ans.", en: "That was … years ago." } },
    { de: "Ich erinnere mich (gut) an …", tr: { ar: "أتذكّر (جيّداً) …", fr: "Je me souviens (bien) de …", en: "I remember … (well)." } },
  ],
  dialog: [
    { speaker: "Lara", de: "Dein Nachname klingt italienisch. Woher kommt deine Familie?", tr: { ar: "اسم عائلتك يبدو إيطالياً. من أين عائلتك؟", fr: "Ton nom de famille sonne italien. D'où vient ta famille ?", en: "Your surname sounds Italian. Where's your family from?" } },
    { speaker: "Marco", de: "Aus Italien. Mein Vater Vittorio war der Erste hier in der Stadt.", tr: { ar: "من إيطاليا. أبي فيتّوريو كان الأوّل هنا في المدينة.", fr: "D'Italie. Mon père Vittorio était le premier ici en ville.", en: "From Italy. My father Vittorio was the first one here in town." } },
    { speaker: "Lara", de: "Wirklich? Wann kam er nach Deutschland?", tr: { ar: "حقّاً؟ متى جاء إلى ألمانيا؟", fr: "Vraiment ? Quand est-il venu en Allemagne ?", en: "Really? When did he come to Germany?" } },
    { speaker: "Marco", de: "Vor über 40 Jahren. Damals war das Leben schwierig.", tr: { ar: "قبل أكثر من 40 عاماً. آنذاك كانت الحياة صعبة.", fr: "Il y a plus de 40 ans. À l'époque, la vie était difficile.", en: "Over 40 years ago. Back then life was difficult." } },
    { speaker: "Lara", de: "Und als er ankam, konnte er schon Deutsch?", tr: { ar: "وعندما وصل، هل كان يعرف الألمانية؟", fr: "Et quand il est arrivé, parlait-il déjà allemand ?", en: "And when he arrived, could he already speak German?" } },
    { speaker: "Marco", de: "Nein. Er arbeitete in einer Fabrik und lernte alles langsam. Ich bin stolz auf ihn.", tr: { ar: "لا. عمل في مصنع وتعلّم كلّ شيء ببطء. أنا فخور به.", fr: "Non. Il travaillait dans une usine et a tout appris lentement. Je suis fier de lui.", en: "No. He worked in a factory and learned everything slowly. I'm proud of him." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Enkelin", de: "Oma, wie war dein Leben, als du jung warst?", tr: { ar: "جدّتي، كيف كانت حياتك عندما كنت شابّة؟", fr: "Mamie, comment était ta vie quand tu étais jeune ?", en: "Grandma, what was your life like when you were young?" } },
      { speaker: "Oma", de: "Ganz anders. Wir wohnten auf dem Land und hatten wenig Geld.", tr: { ar: "مختلفة تماماً. كنّا نسكن في الريف وكان لدينا مال قليل.", fr: "Très différente. Nous habitions à la campagne et avions peu d'argent.", en: "Quite different. We lived in the countryside and had little money." } },
      { speaker: "Enkelin", de: "Und wie kamt ihr in die Stadt?", tr: { ar: "وكيف أتيتم إلى المدينة؟", fr: "Et comment êtes-vous venus en ville ?", en: "And how did you come to the city?" } },
      { speaker: "Oma", de: "Mein Vater fand Arbeit in einer Fabrik. Damals zogen viele Familien um.", tr: { ar: "وجد أبي عملاً في مصنع. آنذاك انتقلت عائلات كثيرة.", fr: "Mon père a trouvé du travail dans une usine. À l'époque, beaucoup de familles ont déménagé.", en: "My father found work in a factory. Back then many families moved." } },
    ],
    questions: [
      { q: { de: "Wo wohnte die Oma früher?", ar: "أين كانت الجدّة تسكن سابقاً؟", fr: "Où habitait la grand-mère autrefois ?", en: "Where did the grandmother live in the past?" }, a: { de: "Auf dem Land.", ar: "في الريف.", fr: "À la campagne.", en: "In the countryside." } },
      { q: { de: "Warum zog die Familie um?", ar: "لماذا انتقلت العائلة؟", fr: "Pourquoi la famille a-t-elle déménagé ?", en: "Why did the family move?" }, a: { de: "Der Vater fand Arbeit in einer Fabrik.", ar: "وجد الأب عملاً في مصنع.", fr: "Le père a trouvé du travail à l'usine.", en: "The father found work in a factory." } },
    ],
    speaking: [
      { de: "Erzählen Sie von Ihrer Kindheit im Präteritum.", ar: "احكِ عن طفولتك بالـ Präteritum.", fr: "Racontez votre enfance au prétérit.", en: "Tell about your childhood in the simple past." },
      { de: "Bilden Sie Sätze mit „Als ich … war, …“.", ar: "كوّن جُملاً بـ «عندما كنت … ، …».", fr: "Formez des phrases avec « Als ich … war, … ».", en: "Make sentences with “When I was …, …”." },
    ],
  },
  lesenSchreiben: {
    text: "Mein Großvater Vittorio wurde 1950 in einem kleinen Dorf in Süditalien geboren. Als er zwanzig Jahre alt war, kam er nach Deutschland. Er war der Erste aus seiner Familie hier. Damals sprach er kein Wort Deutsch und das Leben war schwierig. Er arbeitete viele Jahre in einer Fabrik und lernte langsam die Sprache. Später holte er seine Frau und seine Kinder nach. Heute erzählt er uns oft von früher, und wir sind sehr stolz auf ihn.",
    textTr: {
      ar: "وُلِد جدّي فيتّوريو عام 1950 في قرية صغيرة جنوبيّ إيطاليا. عندما بلغ العشرين جاء إلى ألمانيا. كان الأوّل من عائلته هنا. آنذاك لم يكن يعرف كلمة ألمانية وكانت الحياة صعبة. عمل سنوات كثيرة في مصنع وتعلّم اللغة ببطء. لاحقاً أحضر زوجته وأولاده. اليوم يحكي لنا كثيراً عن الماضي، ونحن فخورون به جدّاً.",
      fr: "Mon grand-père Vittorio est né en 1950 dans un petit village du sud de l'Italie. Quand il avait vingt ans, il est venu en Allemagne. Il était le premier de sa famille ici. À l'époque, il ne parlait pas un mot d'allemand et la vie était difficile. Il a travaillé de nombreuses années dans une usine et a appris la langue lentement. Plus tard, il a fait venir sa femme et ses enfants. Aujourd'hui, il nous parle souvent du passé, et nous sommes très fiers de lui.",
      en: "My grandfather Vittorio was born in 1950 in a small village in southern Italy. When he was twenty, he came to Germany. He was the first in his family here. Back then he didn't speak a word of German and life was difficult. He worked for many years in a factory and slowly learned the language. Later he brought over his wife and children. Today he often tells us about the old days, and we're very proud of him.",
    },
    questions: [
      { q: { de: "Wie alt war Vittorio, als er nach Deutschland kam?", ar: "كم كان عمر فيتّوريو عندما جاء إلى ألمانيا؟", fr: "Quel âge avait Vittorio quand il est venu en Allemagne ?", en: "How old was Vittorio when he came to Germany?" }, a: { de: "Zwanzig Jahre alt.", ar: "عشرون عاماً.", fr: "Vingt ans.", en: "Twenty years old." } },
      { q: { de: "Wo arbeitete er?", ar: "أين عمل؟", fr: "Où travaillait-il ?", en: "Where did he work?" }, a: { de: "In einer Fabrik.", ar: "في مصنع.", fr: "Dans une usine.", en: "In a factory." } },
    ],
    writingPrompt: { ar: "اكتب فقرة قصيرة (5 جُمل) عن قصّة عائلتك في الماضي (Präteritum + als + damals).", fr: "Écrivez un court paragraphe (5 phrases) sur l'histoire de votre famille au passé (prétérit + als + damals).", en: "Write a short paragraph (5 sentences) about your family's past (simple past + als + damals)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت سرد ذكريات الطفولة وقصص العائلة بالماضي البسيط، وأداة als، وظروف الماضي.",
      fr: "Vous avez appris à raconter souvenirs d'enfance et histoires de famille au prétérit, avec als et les adverbes du passé.",
      en: "You learned to narrate childhood memories and family stories in the simple past, with als and past-time adverbs.",
    },
    vocab: ["die Erinnerung / die Kindheit", "der Großvater / die Heimat", "auswandern / aufwachsen / erzählen", "damals / früher / vor … Jahren", "wohnte / kam / ging"],
    grammar: [
      { ar: "Präteritum: ضعيف (-te) وقويّ (تغيّر الجذر)", fr: "prétérit : faible (-te) et fort (changement de radical)", en: "simple past: weak (-te) and strong (stem change)" },
      { ar: "als + الفعل في النهاية (حدث ماضٍ وحيد)", fr: "als + verbe en fin (événement passé unique)", en: "als + verb at the end (single past event)" },
      { ar: "ظروف الماضي: damals / früher / vor … Jahren", fr: "adverbes du passé : damals / früher / vor … Jahren", en: "past adverbs: damals / früher / vor … Jahren" },
    ],
    expressions: ["Als ich ein Kind war, …", "Früher war alles anders.", "Das war vor … Jahren."],
  },
  wiederholung: {
    overview: {
      ar: "راجع الماضي البسيط وأداة als، وتدرّب على سرد قصّة عائلية.",
      fr: "Révisez le prétérit et als ; racontez une histoire de famille.",
      en: "Review the simple past and als; narrate a family story.",
    },
    points: [
      { de: "wohnte / arbeitete / kam / ging", ar: "ضعيف مقابل قويّ.", fr: "faible vs fort.", en: "weak vs strong." },
      { de: "Als ich klein war, …", ar: "als + الفعل في النهاية.", fr: "als + verbe en fin.", en: "als + verb at the end." },
      { de: "damals / früher / vor … Jahren", ar: "تحديد زمن الماضي.", fr: "situer le passé.", en: "placing the past." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "fill", prompt: { ar: "صرّف wohnen في الماضي (wir).", fr: "Prétérit de wohnen (wir).", en: "Simple past of wohnen (wir)." }, question: "Wir ___ damals in Italien. (wohnen)", answer: "wohnten" },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر الماضي القويّ لـ kommen.", fr: "Choisissez le prétérit fort de kommen.", en: "Choose the strong past of kommen." }, question: "Er ___ nach Deutschland.", options: ["kam", "kommte", "kommte an"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الفعل مع ماضيه.", fr: "Associez le verbe à son prétérit.", en: "Match the verb to its past form." },
      pairs: [
        { de: "gehen", tr: { ar: "ging", fr: "ging", en: "ging" } },
        { de: "arbeiten", tr: { ar: "arbeitete", fr: "arbeitete", en: "arbeitete" } },
        { de: "kommen", tr: { ar: "kam", fr: "kam", en: "kam" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل أداة الربط (حدث ماضٍ وحيد).", fr: "Complétez la conjonction (passé unique).", en: "Fill in the conjunction (single past event)." }, question: "___ ich klein war, wohnten wir in Rom.", answer: "Als" },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "صرّف sein في الماضي (er).", fr: "Prétérit de sein (er).", en: "Simple past of sein (er)." }, question: "Mein Vater ___ der Erste hier. (sein)", answer: "war" },
    { id: "t2", type: "mcq", prompt: { ar: "أين يأتي الفعل في جملة als؟", fr: "Où va le verbe dans la subordonnée als ?", en: "Where does the verb go in the als-clause?" }, question: "richtig:", options: ["Als wir ankamen, war es spät.", "Als wir ankamen war es spät nicht.", "Als ankamen wir, war es spät."], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "صرّف gehen في الماضي (sie, pl).", fr: "Prétérit de gehen (sie, pl.).", en: "Simple past of gehen (sie, pl.)." }, question: "Die Kinder ___ zu Fuß zur Schule. (gehen)", answer: "gingen" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «damals»؟", fr: "Que signifie « damals » ?", en: "What does “damals” mean?" }, question: "damals", options: ["آنذاك / à l'époque / back then", "لاحقاً / plus tard / later", "دائماً / toujours / always"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «die Kindheit»؟", fr: "Que signifie « die Kindheit » ?", en: "What does “die Kindheit” mean?" }, question: "die Kindheit", options: ["الطفولة / l'enfance / childhood", "الذكرى / le souvenir / the memory", "الوطن / le pays natal / homeland"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.1 · Lektion 02 — „Weil meine Arbeit wirklich wichtig ist.“         */
/* (Beruf – Berufsporträt) · Grammatik: weil · deshalb · Berufe            */
/* ===================================================================== */

const L02: LessonContent = {
  lernziele: [
    { ar: "وصف مهنة وتبرير أهمّيتها.", fr: "Décrire un métier et justifier son importance.", en: "Describe a job and explain why it matters." },
    { ar: "التعليل بـ weil (الفعل في النهاية).", fr: "Justifier avec weil (verbe en fin).", en: "Give reasons with weil (verb at the end)." },
    { ar: "التعبير عن النتيجة بـ deshalb (قلب الترتيب).", fr: "Exprimer la conséquence avec deshalb (inversion).", en: "Express consequence with deshalb (inversion)." },
    { ar: "تسمية المهن والأنشطة المهنية.", fr: "Nommer des métiers et des activités professionnelles.", en: "Name jobs and work activities." },
  ],
  wortschatz: [
    { de: "Beruf", article: "der", plural: "Berufe", tr: { ar: "المهنة", fr: "le métier", en: "the profession" }, example: { de: "Welchen Beruf haben Sie?", ar: "ما مهنتك؟", fr: "Quel est votre métier ?", en: "What's your profession?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Arbeit", article: "die", plural: "Arbeiten", tr: { ar: "العمل", fr: "le travail", en: "the work" }, example: { de: "Meine Arbeit ist wichtig.", ar: "عملي مهمّ.", fr: "Mon travail est important.", en: "My work is important." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Krankenpfleger", article: "der", plural: "Krankenpfleger", tr: { ar: "ممرّض", fr: "l'infirmier", en: "the nurse (male)" }, example: { de: "Er ist Krankenpfleger im Krankenhaus.", ar: "هو ممرّض في المستشفى.", fr: "Il est infirmier à l'hôpital.", en: "He's a nurse at the hospital." }, category: { ar: "مهنة", fr: "métier", en: "profession" } },
    { de: "Erzieherin", article: "die", plural: "Erzieherinnen", tr: { ar: "مربّية أطفال", fr: "l'éducatrice", en: "the childcare worker (female)" }, example: { de: "Sie arbeitet als Erzieherin.", ar: "تعمل مربّية أطفال.", fr: "Elle travaille comme éducatrice.", en: "She works as a childcare worker." }, category: { ar: "مهنة", fr: "métier", en: "profession" } },
    { de: "Kollege", article: "der", plural: "Kollegen", tr: { ar: "الزميل", fr: "le collègue", en: "the colleague" }, example: { de: "Meine Kollegen sind nett.", ar: "زملائي لطفاء.", fr: "Mes collègues sont sympas.", en: "My colleagues are nice." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Verantwortung", article: "die", plural: "Verantwortungen", tr: { ar: "المسؤولية", fr: "la responsabilité", en: "the responsibility" }, example: { de: "Ich habe viel Verantwortung.", ar: "لديّ مسؤولية كبيرة.", fr: "J'ai beaucoup de responsabilités.", en: "I have a lot of responsibility." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Gehalt", article: "das", plural: "Gehälter", tr: { ar: "الراتب", fr: "le salaire", en: "the salary" }, example: { de: "Das Gehalt ist nicht hoch.", ar: "الراتب ليس مرتفعاً.", fr: "Le salaire n'est pas élevé.", en: "The salary isn't high." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kunde", article: "der", plural: "Kunden", tr: { ar: "الزبون / العميل", fr: "le client", en: "the customer" }, example: { de: "Ich helfe den Kunden.", ar: "أساعد الزبائن.", fr: "J'aide les clients.", en: "I help the customers." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "verdienen", tr: { ar: "يكسب (مالاً)", fr: "gagner", en: "to earn" }, example: { de: "Sie verdient gut.", ar: "تكسب جيّداً.", fr: "Elle gagne bien sa vie.", en: "She earns well." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "sich kümmern (um)", tr: { ar: "يعتني بـ", fr: "s'occuper de", en: "to take care of" }, example: { de: "Ich kümmere mich um kranke Menschen.", ar: "أعتني بالمرضى.", fr: "Je m'occupe des malades.", en: "I take care of sick people." }, category: { ar: "فعل انعكاسي + um+Akk", fr: "verbe pronominal + um+acc.", en: "reflexive verb + um+acc." } },
    { de: "helfen", tr: { ar: "يساعد", fr: "aider", en: "to help" }, example: { de: "Ich helfe anderen gern.", ar: "أحبّ مساعدة الآخرين.", fr: "J'aime aider les autres.", en: "I like helping others." }, category: { ar: "فعل + Dativ", fr: "verbe + datif", en: "verb + dative" } },
    { de: "anstrengend", tr: { ar: "مُجهِد / متعب", fr: "fatigant", en: "exhausting" }, example: { de: "Die Arbeit ist anstrengend.", ar: "العمل مُجهِد.", fr: "Le travail est fatigant.", en: "The work is exhausting." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "sinnvoll", tr: { ar: "ذو معنى / مفيد", fr: "utile / qui a du sens", en: "meaningful" }, example: { de: "Meine Arbeit ist sinnvoll.", ar: "عملي ذو معنى.", fr: "Mon travail a du sens.", en: "My work is meaningful." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "wichtig", tr: { ar: "مهمّ", fr: "important", en: "important" }, example: { de: "Diese Aufgabe ist sehr wichtig.", ar: "هذه المهمّة مهمّة جدّاً.", fr: "Cette tâche est très importante.", en: "This task is very important." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "stressig", tr: { ar: "مُجهِد / مُتعِب نفسياً", fr: "stressant", en: "stressful" }, example: { de: "Der Tag war stressig.", ar: "كان اليوم مُجهِداً.", fr: "La journée a été stressante.", en: "The day was stressful." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "die Aufgabe", tr: { ar: "المهمّة", fr: "la tâche", en: "the task" }, example: { de: "Ich habe viele Aufgaben.", ar: "لديّ مهامّ كثيرة.", fr: "J'ai beaucoup de tâches.", en: "I have many tasks." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "der Arbeitsplatz", tr: { ar: "مكان العمل / الوظيفة", fr: "le poste de travail", en: "the workplace" }, example: { de: "Mein Arbeitsplatz ist im Zentrum.", ar: "مكان عملي في المركز.", fr: "Mon lieu de travail est au centre.", en: "My workplace is in the centre." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "deshalb", tr: { ar: "لذلك", fr: "c'est pourquoi", en: "therefore / that's why" }, example: { de: "Es ist wichtig, deshalb mache ich es gern.", ar: "إنه مهمّ، لذلك أفعله بسرور.", fr: "C'est important, c'est pourquoi je le fais volontiers.", en: "It's important, that's why I like doing it." }, category: { ar: "ظرف نتيجة", fr: "adverbe de conséquence", en: "consequence adverb" } },
    { de: "Teilzeit", article: "die", plural: "—", tr: { ar: "دوام جزئي", fr: "le temps partiel", en: "part-time" }, example: { de: "Sie arbeitet in Teilzeit.", ar: "تعمل بدوام جزئي.", fr: "Elle travaille à temps partiel.", en: "She works part-time." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "die Schicht", tr: { ar: "المناوبة / الوردية", fr: "l'équipe / le service", en: "the shift" }, example: { de: "Ich habe heute Nachtschicht.", ar: "لديّ اليوم مناوبة ليلية.", fr: "J'ai le service de nuit aujourd'hui.", en: "I have the night shift today." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "zufrieden", tr: { ar: "راضٍ", fr: "satisfait / content", en: "satisfied" }, example: { de: "Ich bin mit meinem Beruf zufrieden.", ar: "أنا راضٍ عن مهنتي.", fr: "Je suis content de mon métier.", en: "I'm satisfied with my job." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
  ],
  grammatik: [
    {
      title: { ar: "التعليل بـ weil (الفعل في النهاية)", fr: "La cause avec weil (verbe en fin)", en: "Reason with weil (verb at the end)" },
      explanation: {
        ar: "weil (لأنّ) تبدأ جملة ثانوية سببية يذهب فيها الفعل المصرَّف إلى النهاية: «Ich mag meinen Beruf, weil er wichtig ist». يمكن أن تتقدّم جملة weil، فيأتي فعل الجملة الرئيسية بعد الفاصلة مباشرةً.",
        fr: "weil (parce que) introduit une subordonnée causale, verbe conjugué en fin : « Ich mag meinen Beruf, weil er wichtig ist ». La subordonnée weil peut précéder : alors le verbe principal suit la virgule.",
        en: "weil (because) introduces a causal subordinate clause, conjugated verb at the end: “Ich mag meinen Beruf, weil er wichtig ist”. The weil-clause may come first: then the main verb follows the comma.",
      },
      table: {
        headers: ["Hauptsatz", "weil-Satz (Verb am Ende)"],
        rows: [
          ["Ich bin zufrieden,", "weil die Arbeit sinnvoll ist."],
          ["Sie ist müde,", "weil sie Nachtschicht hatte."],
          ["Er bleibt,", "weil er die Kollegen mag."],
        ],
      },
      examples: [
        { de: "Weil meine Arbeit wirklich wichtig ist, mache ich sie gern.", ar: "لأنّ عملي مهمّ حقّاً، أقوم به بسرور.", fr: "Parce que mon travail est vraiment important, je le fais volontiers.", en: "Because my work is really important, I do it gladly." },
        { de: "Ich helfe Menschen, weil das sinnvoll ist.", ar: "أساعد الناس لأنّ ذلك ذو معنى.", fr: "J'aide les gens parce que c'est utile.", en: "I help people because it's meaningful." },
      ],
      mistakes: [
        { wrong: "…, weil die Arbeit ist wichtig.", right: "…, weil die Arbeit wichtig ist.", note: { ar: "في جملة weil الفعل في النهاية.", fr: "Dans la subordonnée weil, le verbe en fin.", en: "In the weil-clause the verb goes last." } },
      ],
    },
    {
      title: { ar: "النتيجة بـ deshalb (قلب الترتيب)", fr: "La conséquence avec deshalb (inversion)", en: "Consequence with deshalb (inversion)" },
      explanation: {
        ar: "deshalb (لذلك) ظرف نتيجة يقع في بداية الجملة الرئيسية، فيأتي الفعل بعده مباشرةً (المرتبة الثانية): «Die Arbeit ist wichtig, deshalb mache ich sie gern». مرادفات: darum، deswegen.",
        fr: "deshalb (c'est pourquoi) est un adverbe de conséquence en tête de la principale → le verbe suit directement (2e position) : « Die Arbeit ist wichtig, deshalb mache ich sie gern ». Synonymes : darum, deswegen.",
        en: "deshalb (therefore) is a consequence adverb at the start of the main clause → the verb follows directly (2nd position): “Die Arbeit ist wichtig, deshalb mache ich sie gern”. Synonyms: darum, deswegen.",
      },
      examples: [
        { de: "Ich mag Kinder, deshalb bin ich Erzieherin geworden.", ar: "أحبّ الأطفال، لذلك أصبحت مربّية.", fr: "J'aime les enfants, c'est pourquoi je suis devenue éducatrice.", en: "I like children, that's why I became a childcare worker." },
        { de: "Die Schicht war lang, deshalb bin ich müde.", ar: "كانت المناوبة طويلة، لذلك أنا متعب.", fr: "L'équipe était longue, c'est pourquoi je suis fatigué.", en: "The shift was long, that's why I'm tired." },
      ],
      mistakes: [
        { wrong: "…, deshalb ich mache es gern.", right: "…, deshalb mache ich es gern.", note: { ar: "بعد deshalb يأتي الفعل مباشرةً (قلب).", fr: "Après deshalb, le verbe suit directement (inversion).", en: "After deshalb the verb comes right away (inversion)." } },
      ],
    },
    {
      title: { ar: "المهن والأنشطة المهنية", fr: "Métiers et activités professionnelles", en: "Jobs and work activities" },
      explanation: {
        ar: "للمهنة نقول «Ich bin …» أو «Ich arbeite als …» بلا أداة: «Ich bin Krankenpfleger». المؤنّث بـ -in (Erzieher→Erzieherin). للنشاط نستعمل أفعالاً + مكمّلات (sich kümmern um + Akk، helfen + Dativ).",
        fr: "Pour le métier : « Ich bin … » ou « Ich arbeite als … » sans article : « Ich bin Krankenpfleger ». Féminin en -in. Pour l'activité : verbes + compléments (sich kümmern um + acc., helfen + datif).",
        en: "For a job: “Ich bin …” or “Ich arbeite als …” with no article: “Ich bin Krankenpfleger”. Feminine in -in. For activities: verbs + complements (sich kümmern um + acc., helfen + dative).",
      },
      examples: [
        { de: "Ich arbeite als Krankenpfleger und kümmere mich um Patienten.", ar: "أعمل ممرّضاً وأعتني بالمرضى.", fr: "Je travaille comme infirmier et je m'occupe des patients.", en: "I work as a nurse and take care of patients." },
        { de: "Sie ist Erzieherin und hilft den Kindern.", ar: "هي مربّية وتساعد الأطفال.", fr: "Elle est éducatrice et aide les enfants.", en: "She's a childcare worker and helps the children." },
      ],
      mistakes: [
        { wrong: "Ich bin ein Krankenpfleger.", right: "Ich bin Krankenpfleger.", note: { ar: "بلا أداة قبل المهنة.", fr: "Pas d'article devant le métier.", en: "No article before the job." } },
      ],
    },
  ],
  redemittel: [
    { de: "Ich arbeite als … / Ich bin … von Beruf.", tr: { ar: "أعمل … / مهنتي …", fr: "Je travaille comme … / Je suis … de métier.", en: "I work as … / I'm a … by profession." } },
    { de: "Meine Arbeit ist wichtig, weil …", tr: { ar: "عملي مهمّ لأنّ …", fr: "Mon travail est important parce que …", en: "My work is important because …" } },
    { de: "Ich mag meinen Beruf, denn / weil …", tr: { ar: "أحبّ مهنتي، لأنّ …", fr: "J'aime mon métier, car / parce que …", en: "I like my job, because …" } },
    { de: "… ist anstrengend, aber sinnvoll.", tr: { ar: "… مُجهِد لكنّه ذو معنى.", fr: "… est fatigant mais utile.", en: "… is exhausting but meaningful." } },
    { de: "Deshalb bin ich (nicht) zufrieden.", tr: { ar: "لذلك أنا (غير) راضٍ.", fr: "C'est pourquoi je suis (ne suis pas) content.", en: "That's why I'm (not) satisfied." } },
    { de: "Ich kümmere mich um …", tr: { ar: "أعتني بـ …", fr: "Je m'occupe de …", en: "I take care of …" } },
  ],
  dialog: [
    { speaker: "Journalist", de: "Sie sind Krankenpflegerin. Wie ist Ihre Arbeit?", tr: { ar: "أنتِ ممرّضة. كيف عملك؟", fr: "Vous êtes infirmière. Comment est votre travail ?", en: "You're a nurse. What's your work like?" } },
    { speaker: "Nadia", de: "Sie ist anstrengend, aber ich mag sie, weil sie wirklich wichtig ist.", tr: { ar: "إنه مُجهِد، لكنّي أحبّه لأنّه مهمّ حقّاً.", fr: "Il est fatigant, mais je l'aime parce qu'il est vraiment important.", en: "It's exhausting, but I like it because it's really important." } },
    { speaker: "Journalist", de: "Was machen Sie genau?", tr: { ar: "ماذا تفعلين بالتحديد؟", fr: "Que faites-vous exactement ?", en: "What exactly do you do?" } },
    { speaker: "Nadia", de: "Ich kümmere mich um kranke Menschen und helfe den Ärzten.", tr: { ar: "أعتني بالمرضى وأساعد الأطبّاء.", fr: "Je m'occupe des malades et j'aide les médecins.", en: "I take care of sick people and help the doctors." } },
    { speaker: "Journalist", de: "Und die Schichten?", tr: { ar: "والمناوبات؟", fr: "Et les équipes ?", en: "And the shifts?" } },
    { speaker: "Nadia", de: "Oft habe ich Nachtschicht, deshalb bin ich manchmal müde. Trotzdem bin ich zufrieden.", tr: { ar: "غالباً لديّ مناوبة ليلية، لذلك أكون أحياناً متعبة. مع ذلك أنا راضية.", fr: "J'ai souvent le service de nuit, c'est pourquoi je suis parfois fatiguée. Malgré tout, je suis contente.", en: "I often have the night shift, that's why I'm sometimes tired. Still, I'm satisfied." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Interviewer", de: "Warum haben Sie diesen Beruf gewählt?", tr: { ar: "لماذا اخترت هذه المهنة؟", fr: "Pourquoi avez-vous choisi ce métier ?", en: "Why did you choose this job?" } },
      { speaker: "Tomas", de: "Weil ich gern mit Kindern arbeite. Das macht mich glücklich.", tr: { ar: "لأنّي أحبّ العمل مع الأطفال. هذا يُسعدني.", fr: "Parce que j'aime travailler avec les enfants. Cela me rend heureux.", en: "Because I like working with children. It makes me happy." } },
      { speaker: "Interviewer", de: "Ist der Beruf gut bezahlt?", tr: { ar: "هل المهنة ذات أجر جيّد؟", fr: "Le métier est-il bien payé ?", en: "Is the job well paid?" } },
      { speaker: "Tomas", de: "Nicht so gut. Aber die Arbeit ist sinnvoll, deshalb bleibe ich.", tr: { ar: "ليس كثيراً. لكنّ العمل ذو معنى، لذلك أبقى.", fr: "Pas très bien. Mais le travail a du sens, c'est pourquoi je reste.", en: "Not so well. But the work is meaningful, that's why I stay." } },
    ],
    questions: [
      { q: { de: "Warum hat Tomas den Beruf gewählt?", ar: "لماذا اختار توماس المهنة؟", fr: "Pourquoi Tomas a-t-il choisi ce métier ?", en: "Why did Tomas choose the job?" }, a: { de: "Weil er gern mit Kindern arbeitet.", ar: "لأنّه يحبّ العمل مع الأطفال.", fr: "Parce qu'il aime travailler avec les enfants.", en: "Because he likes working with children." } },
      { q: { de: "Warum bleibt er trotz wenig Geld?", ar: "لماذا يبقى رغم قلّة المال؟", fr: "Pourquoi reste-t-il malgré le peu d'argent ?", en: "Why does he stay despite little money?" }, a: { de: "Weil die Arbeit sinnvoll ist.", ar: "لأنّ العمل ذو معنى.", fr: "Parce que le travail a du sens.", en: "Because the work is meaningful." } },
    ],
    speaking: [
      { de: "Beschreiben Sie Ihren (Traum-)Beruf mit „weil“.", ar: "صِف مهنتك (أو مهنة أحلامك) بـ «weil».", fr: "Décrivez votre métier (de rêve) avec « weil ».", en: "Describe your (dream) job with “weil”." },
      { de: "Nennen Sie eine Folge mit „deshalb“.", ar: "اذكر نتيجة بـ «deshalb».", fr: "Exprimez une conséquence avec « deshalb ».", en: "State a consequence with “deshalb”." },
    ],
  },
  lesenSchreiben: {
    text: "Mein Name ist Sofia und ich bin Erzieherin in einem Kindergarten. Viele Leute denken, mein Beruf ist einfach, aber das stimmt nicht. Die Arbeit ist oft anstrengend, weil ich den ganzen Tag aktiv bin und viel Verantwortung habe. Das Gehalt ist leider nicht hoch. Trotzdem liebe ich meine Arbeit, weil sie wirklich wichtig und sinnvoll ist. Ich kümmere mich um die Kinder und helfe ihnen beim Lernen. Deshalb bin ich jeden Morgen gern im Kindergarten.",
    textTr: {
      ar: "اسمي صوفيا وأنا مربّية في روضة أطفال. يظنّ كثيرون أنّ مهنتي سهلة، لكنّ هذا غير صحيح. العمل غالباً مُجهِد لأنّي نشطة طوال اليوم ولديّ مسؤولية كبيرة. الراتب للأسف ليس مرتفعاً. مع ذلك أحبّ عملي لأنّه مهمّ وذو معنى حقّاً. أعتني بالأطفال وأساعدهم في التعلّم. لذلك أذهب كلّ صباح بسرور إلى الروضة.",
      fr: "Je m'appelle Sofia et je suis éducatrice dans une crèche. Beaucoup pensent que mon métier est facile, mais ce n'est pas vrai. Le travail est souvent fatigant, parce que je suis active toute la journée et que j'ai beaucoup de responsabilités. Le salaire n'est malheureusement pas élevé. Pourtant, j'aime mon travail, parce qu'il est vraiment important et utile. Je m'occupe des enfants et les aide à apprendre. C'est pourquoi je vais chaque matin avec plaisir à la crèche.",
      en: "My name is Sofia and I'm a childcare worker at a kindergarten. Many people think my job is easy, but that's not true. The work is often exhausting, because I'm active all day and have a lot of responsibility. The salary is unfortunately not high. Still, I love my work, because it's really important and meaningful. I take care of the children and help them learn. That's why I go to the kindergarten gladly every morning.",
    },
    questions: [
      { q: { de: "Warum ist die Arbeit anstrengend?", ar: "لماذا العمل مُجهِد؟", fr: "Pourquoi le travail est-il fatigant ?", en: "Why is the work exhausting?" }, a: { de: "Weil sie den ganzen Tag aktiv ist und viel Verantwortung hat.", ar: "لأنّها نشطة طوال اليوم ولديها مسؤولية كبيرة.", fr: "Parce qu'elle est active toute la journée et a beaucoup de responsabilités.", en: "Because she's active all day and has a lot of responsibility." } },
      { q: { de: "Warum liebt sie ihre Arbeit trotzdem?", ar: "لماذا تحبّ عملها مع ذلك؟", fr: "Pourquoi aime-t-elle quand même son travail ?", en: "Why does she love her work anyway?" }, a: { de: "Weil sie wichtig und sinnvoll ist.", ar: "لأنّه مهمّ وذو معنى.", fr: "Parce qu'il est important et utile.", en: "Because it's important and meaningful." } },
    ],
    writingPrompt: { ar: "اكتب فقرة (5 جُمل) عن مهنتك: لماذا هي مهمّة (weil) وما نتيجة ذلك (deshalb).", fr: "Écrivez un paragraphe (5 phrases) sur votre métier : pourquoi il est important (weil) et la conséquence (deshalb).", en: "Write a paragraph (5 sentences) about your job: why it's important (weil) and the consequence (deshalb)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت وصف المهنة وتبرير أهمّيتها بـ weil، والتعبير عن النتيجة بـ deshalb، ومفردات المهن.",
      fr: "Vous avez appris à décrire un métier, à le justifier avec weil, à exprimer la conséquence avec deshalb et le vocabulaire des métiers.",
      en: "You learned to describe a job, justify it with weil, express consequence with deshalb, and job vocabulary.",
    },
    vocab: ["der Beruf / die Arbeit / der Arbeitsplatz", "der Krankenpfleger / die Erzieherin", "die Verantwortung / das Gehalt / die Schicht", "verdienen / sich kümmern um / helfen", "weil / deshalb"],
    grammar: [
      { ar: "weil + الفعل في النهاية (سبب)", fr: "weil + verbe en fin (cause)", en: "weil + verb at the end (reason)" },
      { ar: "deshalb + الفعل في المرتبة الثانية (نتيجة)", fr: "deshalb + verbe en 2e position (conséquence)", en: "deshalb + verb in 2nd position (consequence)" },
      { ar: "المهنة: Ich bin … / als … (بلا أداة)", fr: "métier : Ich bin … / als … (sans article)", en: "job: Ich bin … / als … (no article)" },
    ],
    expressions: ["Ich arbeite als …", "…, weil es wichtig ist.", "Deshalb bin ich zufrieden."],
  },
  wiederholung: {
    overview: {
      ar: "راجع weil وdeshalb والمهن، وتدرّب على تبرير اختيار مهنة ونتيجته.",
      fr: "Révisez weil et deshalb et les métiers ; justifiez un choix de métier et sa conséquence.",
      en: "Review weil and deshalb and jobs; justify a job choice and its consequence.",
    },
    points: [
      { de: "…, weil die Arbeit wichtig ist.", ar: "weil: الفعل في النهاية.", fr: "weil : verbe en fin.", en: "weil: verb at the end." },
      { de: "…, deshalb bleibe ich.", ar: "deshalb: قلب الترتيب.", fr: "deshalb : inversion.", en: "deshalb: inversion." },
      { de: "Ich bin Erzieherin.", ar: "المهنة بلا أداة.", fr: "métier sans article.", en: "job without article." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "أكمل جملة weil (الفعل في النهاية).", fr: "Complétez la subordonnée weil.", en: "Complete the weil-clause." }, question: "Ich bleibe, weil die Arbeit ___.", options: ["sinnvoll ist", "ist sinnvoll", "sinnvoll sein"], correct: 0 },
    { id: "ue2", type: "mcq", prompt: { ar: "أكمل بعد deshalb (قلب).", fr: "Complétez après deshalb (inversion).", en: "Complete after deshalb (inversion)." }, question: "Es ist wichtig, deshalb ___ ich es gern.", options: ["mache", "ich mache", "zu machen"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الكلمة مع ترجمتها.", fr: "Associez le mot à sa traduction.", en: "Match the word to its translation." },
      pairs: [
        { de: "die Verantwortung", tr: { ar: "المسؤولية", fr: "la responsabilité", en: "the responsibility" } },
        { de: "das Gehalt", tr: { ar: "الراتب", fr: "le salaire", en: "the salary" } },
        { de: "die Schicht", tr: { ar: "المناوبة", fr: "l'équipe/le service", en: "the shift" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل أداة السبب.", fr: "Complétez la conjonction de cause.", en: "Fill in the causal conjunction." }, question: "Ich mag den Beruf, ___ er sinnvoll ist.", answer: "weil" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر ترتيب جملة weil الصحيح.", fr: "Choisissez le bon ordre de la subordonnée weil.", en: "Choose the correct weil word order." }, question: "richtig:", options: ["Ich bin müde, weil ich Nachtschicht hatte.", "Ich bin müde, weil ich hatte Nachtschicht.", "Ich bin müde, weil hatte ich Nachtschicht."], correct: 0 },
    { id: "t2", type: "mcq", prompt: { ar: "اختر ترتيب deshalb الصحيح.", fr: "Choisissez le bon ordre avec deshalb.", en: "Choose the correct deshalb word order." }, question: "Die Arbeit ist wichtig, ___", options: ["deshalb mache ich sie gern.", "deshalb ich mache sie gern.", "deshalb ich sie gern mache."], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "أكمل المهنة بلا أداة.", fr: "Complétez le métier sans article.", en: "Fill in the job without an article." }, question: "Ich bin ___ und helfe kranken Menschen. (Krankenpfleger)", answer: "Krankenpfleger" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «anstrengend»؟", fr: "Que signifie « anstrengend » ?", en: "What does “anstrengend” mean?" }, question: "anstrengend", options: ["مُجهِد / fatigant / exhausting", "مهمّ / important / important", "راضٍ / satisfait / satisfied"], correct: 0 },
    { id: "t5", type: "fill", prompt: { ar: "أكمل الفعل الانعكاسي.", fr: "Complétez le verbe pronominal.", en: "Fill in the reflexive verb." }, question: "Ich ___ mich um die Patienten. (sich kümmern)", answer: "kümmere" },
  ],
};

/* ===================================================================== */
/* A2.1 · Lektion 03 — „Unsere WG fehlt mir.“ (Umzug)                    */
/* Grammatik: Wechselpräpositionen (Wo/Wohin) · Dativverben · stellen/legen */
/* ===================================================================== */

const L03: LessonContent = {
  lernziele: [
    { ar: "الحديث عن الانتقال والسكن المشترك.", fr: "Parler du déménagement et de la colocation.", en: "Talk about moving and shared flats." },
    { ar: "استعمال حروف الجرّ المتغيّرة (Wo? Dativ / Wohin? Akkusativ).", fr: "Utiliser les prépositions mixtes (Wo ? datif / Wohin ? accusatif).", en: "Use two-way prepositions (Wo? dative / Wohin? accusative)." },
    { ar: "التعبير عن الافتقاد والملكية بأفعال الـ Dativ (fehlen, gehören).", fr: "Exprimer le manque et l'appartenance avec les verbes + datif.", en: "Express missing and belonging with dative verbs." },
    { ar: "التمييز بين stellen/legen وstehen/liegen.", fr: "Distinguer stellen/legen et stehen/liegen.", en: "Distinguish stellen/legen and stehen/liegen." },
  ],
  wortschatz: [
    { de: "WG (Wohngemeinschaft)", article: "die", plural: "WGs", tr: { ar: "سكن مشترك", fr: "la colocation", en: "shared flat" }, example: { de: "Unsere WG fehlt mir.", ar: "يفتقدني سكننا المشترك.", fr: "Notre colocation me manque.", en: "I miss our shared flat." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Umzug", article: "der", plural: "Umzüge", tr: { ar: "الانتقال / النقل", fr: "le déménagement", en: "the move" }, example: { de: "Der Umzug war anstrengend.", ar: "كان الانتقال مُجهِداً.", fr: "Le déménagement était fatigant.", en: "The move was exhausting." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Karton", article: "der", plural: "Kartons", tr: { ar: "الصندوق الكرتوني", fr: "le carton", en: "the cardboard box" }, example: { de: "Ich packe die Kartons.", ar: "أحزم الصناديق.", fr: "J'emballe les cartons.", en: "I'm packing the boxes." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Möbel", article: "die", plural: "Möbel", tr: { ar: "الأثاث", fr: "les meubles", en: "the furniture" }, example: { de: "Wir tragen die Möbel in die Wohnung.", ar: "نحمل الأثاث إلى الشقّة.", fr: "Nous portons les meubles dans l'appartement.", en: "We carry the furniture into the flat." }, category: { ar: "اسم (جمع)", fr: "nom (pluriel)", en: "noun (plural)" } },
    { de: "Regal", article: "das", plural: "Regale", tr: { ar: "الرفّ", fr: "l'étagère", en: "the shelf" }, example: { de: "Das Regal steht an der Wand.", ar: "الرفّ عند الجدار.", fr: "L'étagère est contre le mur.", en: "The shelf stands against the wall." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Wand", article: "die", plural: "Wände", tr: { ar: "الجدار / الحائط", fr: "le mur", en: "the wall" }, example: { de: "Ich hänge das Bild an die Wand.", ar: "أعلّق الصورة على الجدار.", fr: "J'accroche le tableau au mur.", en: "I hang the picture on the wall." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Mitbewohner", article: "der", plural: "Mitbewohner", tr: { ar: "شريك السكن", fr: "le colocataire", en: "the flatmate" }, example: { de: "Meine Mitbewohner sind nett.", ar: "شركاء سكني لطفاء.", fr: "Mes colocataires sont sympas.", en: "My flatmates are nice." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "einziehen", tr: { ar: "ينتقل إلى سكن جديد", fr: "emménager", en: "to move in" }, example: { de: "Wir ziehen am Samstag ein.", ar: "ننتقل يوم السبت.", fr: "Nous emménageons samedi.", en: "We move in on Saturday." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "ausziehen", tr: { ar: "يترك السكن / يرحل منه", fr: "déménager / quitter", en: "to move out" }, example: { de: "Sie zieht nächsten Monat aus.", ar: "ستترك السكن الشهر القادم.", fr: "Elle déménage le mois prochain.", en: "She moves out next month." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "packen", tr: { ar: "يحزم / يُعبّئ", fr: "emballer / faire les valises", en: "to pack" }, example: { de: "Ich muss noch packen.", ar: "عليّ أن أحزم بعد.", fr: "Je dois encore faire les cartons.", en: "I still have to pack." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "tragen", tr: { ar: "يحمل", fr: "porter", en: "to carry" }, example: { de: "Kannst du den Karton tragen?", ar: "هل يمكنك حمل الصندوق؟", fr: "Peux-tu porter le carton ?", en: "Can you carry the box?" }, category: { ar: "فعل قويّ", fr: "verbe fort", en: "strong verb" } },
    { de: "fehlen", tr: { ar: "يَنقص / يُفتقَد", fr: "manquer", en: "to be missing / to miss" }, example: { de: "Meine Freunde fehlen mir.", ar: "أفتقد أصدقائي.", fr: "Mes amis me manquent.", en: "I miss my friends." }, category: { ar: "فعل + Dativ", fr: "verbe + datif", en: "verb + dative" } },
    { de: "gehören", tr: { ar: "يخصّ / ملك لـ", fr: "appartenir", en: "to belong to" }, example: { de: "Das Regal gehört mir.", ar: "الرفّ ملكي.", fr: "L'étagère m'appartient.", en: "The shelf belongs to me." }, category: { ar: "فعل + Dativ", fr: "verbe + datif", en: "verb + dative" } },
    { de: "stellen", tr: { ar: "يضع (واقفاً)", fr: "poser (debout)", en: "to put (upright)" }, example: { de: "Ich stelle die Lampe auf den Tisch.", ar: "أضع المصباح على الطاولة.", fr: "Je pose la lampe sur la table.", en: "I put the lamp on the table." }, category: { ar: "فعل + Akkusativ", fr: "verbe + accusatif", en: "verb + accusative" } },
    { de: "legen", tr: { ar: "يضع (مستلقياً)", fr: "poser (à plat)", en: "to lay (flat)" }, example: { de: "Ich lege das Buch auf das Regal.", ar: "أضع الكتاب على الرفّ.", fr: "Je pose le livre sur l'étagère.", en: "I lay the book on the shelf." }, category: { ar: "فعل + Akkusativ", fr: "verbe + accusatif", en: "verb + accusative" } },
    { de: "stehen", tr: { ar: "يقف / موضوع واقفاً", fr: "être debout / se trouver", en: "to stand" }, example: { de: "Die Lampe steht auf dem Tisch.", ar: "المصباح على الطاولة.", fr: "La lampe est sur la table.", en: "The lamp is on the table." }, category: { ar: "فعل + Dativ", fr: "verbe + datif", en: "verb + dative" } },
    { de: "liegen", tr: { ar: "يرقد / موضوع مستلقياً", fr: "être couché / se trouver", en: "to lie" }, example: { de: "Das Buch liegt auf dem Regal.", ar: "الكتاب على الرفّ.", fr: "Le livre est sur l'étagère.", en: "The book is on the shelf." }, category: { ar: "فعل + Dativ", fr: "verbe + datif", en: "verb + dative" } },
    { de: "hängen", tr: { ar: "يعلّق / معلّق", fr: "accrocher / être accroché", en: "to hang" }, example: { de: "Das Bild hängt an der Wand.", ar: "الصورة معلّقة على الجدار.", fr: "Le tableau est accroché au mur.", en: "The picture hangs on the wall." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "umziehen", tr: { ar: "ينتقل (سكناً)", fr: "déménager", en: "to move house" }, example: { de: "Wir ziehen in eine größere Wohnung um.", ar: "ننتقل إلى شقّة أكبر.", fr: "Nous déménageons dans un appartement plus grand.", en: "We're moving to a bigger flat." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "vermissen", tr: { ar: "يفتقد", fr: "regretter / manquer de", en: "to miss" }, example: { de: "Ich vermisse die alte WG.", ar: "أفتقد السكن المشترك القديم.", fr: "Je regrette l'ancienne colocation.", en: "I miss the old shared flat." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "gemeinsam", tr: { ar: "مشترك / معاً", fr: "ensemble / en commun", en: "together / shared" }, example: { de: "Wir kochen gemeinsam.", ar: "نطبخ معاً.", fr: "Nous cuisinons ensemble.", en: "We cook together." }, category: { ar: "صفة/ظرف", fr: "adjectif/adverbe", en: "adjective/adverb" } },
  ],
  grammatik: [
    {
      title: { ar: "حروف الجرّ المتغيّرة: Wo? (Dativ) / Wohin? (Akkusativ)", fr: "Prépositions mixtes : Wo ? (datif) / Wohin ? (accusatif)", en: "Two-way prepositions: Wo? (dative) / Wohin? (accusative)" },
      explanation: {
        ar: "حروف مثل in, an, auf, unter, über, neben, zwischen, hinter, vor تأخذ حالتين: للموقع (Wo? — دون حركة) → Dativ؛ للاتّجاه (Wohin? — حركة) → Akkusativ. مثال: «Das Bild hängt an der Wand» (Wo, Dativ) مقابل «Ich hänge das Bild an die Wand» (Wohin, Akkusativ).",
        fr: "Des prépositions comme in, an, auf, unter, über, neben, zwischen, hinter, vor ont deux cas : position (Wo ? — sans mouvement) → datif ; direction (Wohin ? — mouvement) → accusatif. Ex. : « Das Bild hängt an der Wand » (Wo, datif) vs « Ich hänge das Bild an die Wand » (Wohin, accusatif).",
        en: "Prepositions like in, an, auf, unter, über, neben, zwischen, hinter, vor take two cases: position (Wo? — no movement) → dative; direction (Wohin? — movement) → accusative. E.g.: “Das Bild hängt an der Wand” (Wo, dative) vs “Ich hänge das Bild an die Wand” (Wohin, accusative).",
      },
      table: {
        headers: ["Frage", "Kasus", "Beispiel"],
        rows: [
          ["Wo? (Position)", "Dativ", "Die Lampe steht auf dem Tisch."],
          ["Wohin? (Richtung)", "Akkusativ", "Ich stelle die Lampe auf den Tisch."],
          ["Wo?", "Dativ", "Das Buch liegt in dem Regal."],
          ["Wohin?", "Akkusativ", "Ich lege das Buch in das Regal."],
        ],
      },
      examples: [
        { de: "Wohin stellst du das Regal? – An die Wand.", ar: "أين تضع الرفّ؟ – عند الجدار.", fr: "Où mets-tu l'étagère ? – Contre le mur.", en: "Where do you put the shelf? – Against the wall." },
        { de: "Wo steht das Regal jetzt? – An der Wand.", ar: "أين الرفّ الآن؟ – عند الجدار.", fr: "Où est l'étagère maintenant ? – Contre le mur.", en: "Where is the shelf now? – Against the wall." },
      ],
      mistakes: [
        { wrong: "Ich stelle die Lampe auf dem Tisch.", right: "Ich stelle die Lampe auf den Tisch.", note: { ar: "حركة (Wohin?) → Akkusativ: den.", fr: "Mouvement (Wohin ?) → accusatif : den.", en: "Movement (Wohin?) → accusative: den." } },
      ],
    },
    {
      title: { ar: "أفعال الـ Dativ: fehlen / gehören / gefallen", fr: "Verbes + datif : fehlen / gehören / gefallen", en: "Dative verbs: fehlen / gehören / gefallen" },
      explanation: {
        ar: "بعض الأفعال تأخذ مفعولاً في الـ Dativ (الشخص): fehlen (يُفتقَد)، gehören (ملك لـ)، gefallen (يُعجِب). الشيء فاعل والشخص في Dativ: «Die WG fehlt mir»، «Das Regal gehört mir».",
        fr: "Certains verbes régissent le datif (la personne) : fehlen (manquer), gehören (appartenir), gefallen (plaire). La chose est sujet, la personne au datif : « Die WG fehlt mir », « Das Regal gehört mir ».",
        en: "Some verbs take a dative object (the person): fehlen (to be missed), gehören (to belong), gefallen (to please). The thing is the subject, the person is dative: “Die WG fehlt mir”, “Das Regal gehört mir”.",
      },
      examples: [
        { de: "Unsere WG fehlt mir sehr.", ar: "أفتقد سكننا المشترك كثيراً.", fr: "Notre colocation me manque beaucoup.", en: "I miss our shared flat a lot." },
        { de: "Wem gehört dieser Karton? – Mir.", ar: "لمن هذا الصندوق؟ – لي.", fr: "À qui appartient ce carton ? – À moi.", en: "Whose box is this? – Mine." },
      ],
      mistakes: [
        { wrong: "Ich fehle meine Freunde.", right: "Meine Freunde fehlen mir.", note: { ar: "الشخص في Dativ (mir)، الأصدقاء فاعل.", fr: "La personne au datif (mir), les amis sujet.", en: "The person is dative (mir), the friends are subject." } },
      ],
    },
    {
      title: { ar: "stellen/legen/hängen (Akk) مقابل stehen/liegen/hängen (Dativ)", fr: "stellen/legen/hängen (acc.) vs stehen/liegen/hängen (datif)", en: "stellen/legen/hängen (acc.) vs stehen/liegen/hängen (dat.)" },
      explanation: {
        ar: "أفعال الوضع (حركة، Wohin? + Akkusativ): stellen (واقفاً)، legen (مستلقياً)، hängen (معلّقاً). أفعال الموضع (موقع، Wo? + Dativ): stehen، liegen، hängen. مثال: «Ich lege das Buch auf den Tisch» (Akk) → «Das Buch liegt auf dem Tisch» (Dativ).",
        fr: "Verbes de position active (mouvement, Wohin ? + accusatif) : stellen (debout), legen (à plat), hängen (accrocher). Verbes d'état (position, Wo ? + datif) : stehen, liegen, hängen. Ex. : « Ich lege das Buch auf den Tisch » (acc.) → « Das Buch liegt auf dem Tisch » (datif).",
        en: "Placement verbs (movement, Wohin? + accusative): stellen (upright), legen (flat), hängen (hang up). Position verbs (location, Wo? + dative): stehen, liegen, hängen. E.g.: “Ich lege das Buch auf den Tisch” (acc.) → “Das Buch liegt auf dem Tisch” (dat.).",
      },
      table: {
        headers: ["Wohin? (Akk)", "Wo? (Dativ)"],
        rows: [
          ["stellen", "stehen"],
          ["legen", "liegen"],
          ["hängen (+Akk)", "hängen (+Dativ)"],
        ],
      },
      examples: [
        { de: "Ich stelle die Bücher ins Regal.", ar: "أضع الكتب في الرفّ.", fr: "Je mets les livres dans l'étagère.", en: "I put the books into the shelf." },
        { de: "Die Bücher stehen im Regal.", ar: "الكتب في الرفّ.", fr: "Les livres sont dans l'étagère.", en: "The books are in the shelf." },
      ],
      mistakes: [
        { wrong: "Ich stehe das Buch auf den Tisch.", right: "Ich stelle / lege das Buch auf den Tisch.", note: { ar: "للحركة نستعمل stellen/legen لا stehen.", fr: "Pour le mouvement : stellen/legen, pas stehen.", en: "For movement use stellen/legen, not stehen." } },
      ],
    },
  ],
  redemittel: [
    { de: "Ich ziehe (um / ein / aus).", tr: { ar: "أنتقل / أنتقل إلى / أترك السكن.", fr: "Je déménage / j'emménage / je pars.", en: "I'm moving / moving in / moving out." } },
    { de: "… fehlt / fehlen mir.", tr: { ar: "أفتقد …", fr: "… me manque(nt).", en: "I miss …" } },
    { de: "Wohin soll ich … stellen/legen?", tr: { ar: "أين أضع …؟", fr: "Où dois-je mettre … ?", en: "Where should I put …?" } },
    { de: "Stell / Leg es (bitte) …", tr: { ar: "ضعه (من فضلك) …", fr: "Mets-le (s'il te plaît) …", en: "Put it (please) …" } },
    { de: "Wem gehört …?", tr: { ar: "لمن …؟", fr: "À qui appartient … ?", en: "Whose is …?" } },
    { de: "Kannst du mir beim Umzug helfen?", tr: { ar: "هل يمكنك مساعدتي في الانتقال؟", fr: "Peux-tu m'aider pour le déménagement ?", en: "Can you help me with the move?" } },
  ],
  dialog: [
    { speaker: "Jonas", de: "Du bist aus der WG ausgezogen. Wie ist es jetzt allein?", tr: { ar: "تركتَ السكن المشترك. كيف الحال الآن وحدك؟", fr: "Tu as quitté la colocation. Comment est-ce seul maintenant ?", en: "You moved out of the shared flat. How is it alone now?" } },
    { speaker: "Pia", de: "Ganz okay, aber die WG fehlt mir. Besonders die gemeinsamen Abende.", tr: { ar: "لا بأس، لكنّي أفتقد السكن المشترك. خاصّةً الأمسيات المشتركة.", fr: "Ça va, mais la colocation me manque. Surtout les soirées ensemble.", en: "It's okay, but I miss the shared flat. Especially the evenings together." } },
    { speaker: "Jonas", de: "Hast du schon alles eingeräumt?", tr: { ar: "هل رتّبت كلّ شيء؟", fr: "As-tu déjà tout rangé ?", en: "Have you already put everything away?" } },
    { speaker: "Pia", de: "Fast. Ich weiß nur nicht, wohin ich das große Regal stellen soll.", tr: { ar: "تقريباً. لا أعرف فقط أين أضع الرفّ الكبير.", fr: "Presque. Je ne sais juste pas où mettre la grande étagère.", en: "Almost. I just don't know where to put the big shelf." } },
    { speaker: "Jonas", de: "Stell es an die Wand neben das Fenster. Da steht es gut.", tr: { ar: "ضعه عند الجدار بجانب النافذة. هناك يكون مكانه جيّداً.", fr: "Mets-la contre le mur à côté de la fenêtre. Là, elle est bien.", en: "Put it against the wall next to the window. It stands well there." } },
    { speaker: "Pia", de: "Gute Idee. Und die Bücher lege ich ins Regal.", tr: { ar: "فكرة جيّدة. والكتب أضعها في الرفّ.", fr: "Bonne idée. Et les livres, je les mets dans l'étagère.", en: "Good idea. And I'll put the books in the shelf." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Umzugshelfer", de: "Wohin soll ich den Karton stellen?", tr: { ar: "أين أضع الصندوق؟", fr: "Où dois-je poser le carton ?", en: "Where should I put the box?" } },
      { speaker: "Mieterin", de: "Stell ihn bitte in die Küche, neben den Kühlschrank.", tr: { ar: "ضعه من فضلك في المطبخ، بجانب الثلّاجة.", fr: "Pose-le dans la cuisine, à côté du frigo.", en: "Put it in the kitchen, next to the fridge." } },
      { speaker: "Umzugshelfer", de: "Und die Lampe? Wohin damit?", tr: { ar: "والمصباح؟ أين أضعه؟", fr: "Et la lampe ? Où la mettre ?", en: "And the lamp? Where to put it?" } },
      { speaker: "Mieterin", de: "Die Lampe steht am besten auf dem Tisch im Wohnzimmer.", tr: { ar: "المصباح أفضل مكان له على الطاولة في غرفة الجلوس.", fr: "La lampe est mieux sur la table du salon.", en: "The lamp is best on the table in the living room." } },
    ],
    questions: [
      { q: { de: "Wohin kommt der Karton?", ar: "أين يُوضَع الصندوق؟", fr: "Où va le carton ?", en: "Where does the box go?" }, a: { de: "In die Küche, neben den Kühlschrank.", ar: "في المطبخ، بجانب الثلّاجة.", fr: "Dans la cuisine, à côté du frigo.", en: "In the kitchen, next to the fridge." } },
      { q: { de: "Wo steht die Lampe am besten?", ar: "أين أفضل مكان للمصباح؟", fr: "Où la lampe est-elle le mieux ?", en: "Where is the lamp best?" }, a: { de: "Auf dem Tisch im Wohnzimmer.", ar: "على الطاولة في غرفة الجلوس.", fr: "Sur la table du salon.", en: "On the table in the living room." } },
    ],
    speaking: [
      { de: "Sagen Sie, wohin die Möbel kommen (Akkusativ).", ar: "قل أين تُوضَع الأثاث (Akkusativ).", fr: "Dites où vont les meubles (accusatif).", en: "Say where the furniture goes (accusative)." },
      { de: "Sagen Sie, was Ihnen nach einem Umzug fehlt.", ar: "قل ما تفتقده بعد الانتقال.", fr: "Dites ce qui vous manque après un déménagement.", en: "Say what you miss after moving." },
    ],
  },
  lesenSchreiben: {
    text: "Liebe Mia, seit zwei Wochen wohne ich jetzt in meiner eigenen Wohnung. Der Umzug war anstrengend, denn ich hatte viele Kartons. Meine Freunde haben mir geholfen und wir haben die Möbel in die Zimmer getragen. Das große Regal steht jetzt an der Wand im Wohnzimmer, und meine Bücher liegen schon darin. Alles ist schön – aber unsere alte WG fehlt mir trotzdem. Besonders fehlen mir die gemeinsamen Abende mit euch. Besuchst du mich bald? Liebe Grüße, Lena.",
    textTr: {
      ar: "عزيزتي ميا، منذ أسبوعين أسكن الآن في شقّتي الخاصّة. كان الانتقال مُجهِداً لأنّه كان لديّ صناديق كثيرة. ساعدني أصدقائي وحملنا الأثاث إلى الغرف. الرفّ الكبير الآن عند الجدار في غرفة الجلوس، وكتبي موضوعة فيه. كلّ شيء جميل — لكنّي مع ذلك أفتقد سكننا المشترك القديم. أفتقد خاصّةً الأمسيات المشتركة معكم. هل تزورينني قريباً؟ تحياتي، لينا.",
      fr: "Chère Mia, depuis deux semaines j'habite dans mon propre appartement. Le déménagement était fatigant, car j'avais beaucoup de cartons. Mes amis m'ont aidée et nous avons porté les meubles dans les pièces. La grande étagère est maintenant contre le mur du salon, et mes livres y sont déjà. Tout est beau – mais notre ancienne colocation me manque quand même. Les soirées ensemble avec vous me manquent surtout. Tu me rends visite bientôt ? Bises, Lena.",
      en: "Dear Mia, I've been living in my own flat for two weeks now. The move was exhausting, because I had many boxes. My friends helped me and we carried the furniture into the rooms. The big shelf now stands against the wall in the living room, and my books are already in it. Everything is nice – but I still miss our old shared flat. I especially miss the evenings together with you. Will you visit me soon? Best wishes, Lena.",
    },
    questions: [
      { q: { de: "Wo steht das große Regal jetzt?", ar: "أين الرفّ الكبير الآن؟", fr: "Où est la grande étagère maintenant ?", en: "Where is the big shelf now?" }, a: { de: "An der Wand im Wohnzimmer.", ar: "عند الجدار في غرفة الجلوس.", fr: "Contre le mur du salon.", en: "Against the wall in the living room." } },
      { q: { de: "Was fehlt Lena besonders?", ar: "ما الذي تفتقده لينا خاصّةً؟", fr: "Qu'est-ce qui manque surtout à Lena ?", en: "What does Lena especially miss?" }, a: { de: "Die gemeinsamen Abende.", ar: "الأمسيات المشتركة.", fr: "Les soirées ensemble.", en: "The evenings together." } },
    ],
    writingPrompt: { ar: "اكتب رسالة قصيرة عن انتقالك: أين وضعت الأثاث (Wohin/Akk) وما تفتقده (fehlen + Dativ).", fr: "Écrivez un court message sur votre déménagement : où vous avez mis les meubles (Wohin/acc.) et ce qui vous manque (fehlen + datif).", en: "Write a short message about your move: where you put the furniture (Wohin/acc.) and what you miss (fehlen + dative)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الحديث عن الانتقال والسكن المشترك، وحروف الجرّ المتغيّرة (Wo/Wohin)، وأفعال الـ Dativ، وأفعال الوضع/الموضع.",
      fr: "Vous avez appris à parler du déménagement et de la colocation, les prépositions mixtes, les verbes + datif et les verbes de position/placement.",
      en: "You learned to talk about moving and shared flats, two-way prepositions, dative verbs, and placement/position verbs.",
    },
    vocab: ["die WG / der Umzug / der Karton", "das Regal / die Wand / die Möbel", "einziehen / ausziehen / umziehen / packen", "fehlen / gehören + Dativ", "stellen-stehen / legen-liegen"],
    grammar: [
      { ar: "Wechselpräpositionen: Wo? Dativ / Wohin? Akkusativ", fr: "prépositions mixtes : Wo ? datif / Wohin ? accusatif", en: "two-way prepositions: Wo? dative / Wohin? accusative" },
      { ar: "أفعال الـ Dativ: fehlen / gehören / gefallen", fr: "verbes + datif : fehlen / gehören / gefallen", en: "dative verbs: fehlen / gehören / gefallen" },
      { ar: "stellen/legen (Akk) ↔ stehen/liegen (Dativ)", fr: "stellen/legen (acc.) ↔ stehen/liegen (datif)", en: "stellen/legen (acc.) ↔ stehen/liegen (dat.)" },
    ],
    expressions: ["Die WG fehlt mir.", "Wohin soll ich … stellen?", "Das gehört mir."],
  },
  wiederholung: {
    overview: {
      ar: "راجع Wo/Wohin وأفعال الـ Dativ وstellen/stehen، وتدرّب على ترتيب الأثاث ووصف الافتقاد.",
      fr: "Révisez Wo/Wohin, les verbes + datif et stellen/stehen ; placez des meubles et exprimez le manque.",
      en: "Review Wo/Wohin, dative verbs and stellen/stehen; arrange furniture and express missing.",
    },
    points: [
      { de: "auf den Tisch (Wohin) ↔ auf dem Tisch (Wo)", ar: "Akkusativ للحركة، Dativ للموقع.", fr: "accusatif = mouvement, datif = position.", en: "accusative = movement, dative = position." },
      { de: "Die WG fehlt mir.", ar: "fehlen + Dativ.", fr: "fehlen + datif.", en: "fehlen + dative." },
      { de: "Ich stelle es … / Es steht …", ar: "وضع مقابل موضع.", fr: "placement vs position.", en: "placement vs position." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "حركة (Wohin?) → أيّ حالة؟", fr: "Mouvement (Wohin ?) → quel cas ?", en: "Movement (Wohin?) → which case?" }, question: "Ich stelle die Lampe auf ___ Tisch.", options: ["den", "dem", "der"], correct: 0 },
    { id: "ue2", type: "mcq", prompt: { ar: "موقع (Wo?) → أيّ حالة؟", fr: "Position (Wo ?) → quel cas ?", en: "Position (Wo?) → which case?" }, question: "Die Lampe steht auf ___ Tisch.", options: ["dem", "den", "das"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق فعل الوضع مع فعل الموضع.", fr: "Associez le verbe de placement à celui de position.", en: "Match the placement verb to its position verb." },
      pairs: [
        { de: "stellen", tr: { ar: "stehen", fr: "stehen", en: "stehen" } },
        { de: "legen", tr: { ar: "liegen", fr: "liegen", en: "liegen" } },
        { de: "fehlen", tr: { ar: "يُفتقَد (+Dativ)", fr: "manquer (+datif)", en: "to be missed (+dative)" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل بضمير Dativ (ich) مع fehlen.", fr: "Complétez avec le datif (ich) + fehlen.", en: "Fill in the dative (ich) with fehlen." }, question: "Meine Freunde fehlen ___.", answer: "mir" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر الحالة الصحيحة (Wohin?).", fr: "Choisissez le cas correct (Wohin ?).", en: "Choose the correct case (Wohin?)." }, question: "Ich hänge das Bild an ___ Wand.", options: ["die", "der", "dem"], correct: 0 },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الحالة الصحيحة (Wo?).", fr: "Choisissez le cas correct (Wo ?).", en: "Choose the correct case (Wo?)." }, question: "Das Bild hängt an ___ Wand.", options: ["der", "die", "den"], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "اختر الفعل للحركة (كتاب، مستلقٍ).", fr: "Verbe de mouvement (livre, à plat).", en: "Movement verb (book, flat)." }, question: "Ich ___ das Buch auf den Tisch. (legen/liegen)", answer: "lege" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «der Umzug»؟", fr: "Que signifie « der Umzug » ?", en: "What does “der Umzug” mean?" }, question: "der Umzug", options: ["الانتقال / le déménagement / the move", "الرفّ / l'étagère / the shelf", "الصندوق / le carton / the box"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "اختر الجملة الصحيحة مع fehlen.", fr: "Choisissez la phrase correcte avec fehlen.", en: "Choose the correct sentence with fehlen." }, question: "richtig:", options: ["Die WG fehlt mir.", "Ich fehle die WG.", "Mir fehle die WG."], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.1 · Lektion 04 — „Deshalb haben wir jetzt sehr viel Arbeit.“       */
/* (Beruf – Arbeitsalltag) · Grammatik: deshalb · trotzdem · Reihenfolge   */
/* ===================================================================== */

const L04: LessonContent = {
  lernziele: [
    { ar: "وصف يوم العمل وتسلسل المهامّ.", fr: "Décrire la journée de travail et l'ordre des tâches.", en: "Describe the working day and the order of tasks." },
    { ar: "التعبير عن النتيجة بـ deshalb / darum / deswegen.", fr: "Exprimer la conséquence avec deshalb / darum / deswegen.", en: "Express consequence with deshalb / darum / deswegen." },
    { ar: "التعبير عن التضادّ بـ trotzdem.", fr: "Exprimer l'opposition avec trotzdem.", en: "Express contrast with trotzdem." },
    { ar: "ترتيب الأحداث بـ zuerst / dann / danach / schließlich.", fr: "Ordonner avec zuerst / dann / danach / schließlich.", en: "Sequence with zuerst / dann / danach / schließlich." },
  ],
  wortschatz: [
    { de: "Arbeitsalltag", article: "der", plural: "—", tr: { ar: "روتين العمل اليومي", fr: "le quotidien professionnel", en: "the working day routine" }, example: { de: "Mein Arbeitsalltag ist voll.", ar: "روتين عملي اليومي مزدحم.", fr: "Mon quotidien professionnel est chargé.", en: "My working day is full." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Termin", article: "der", plural: "Termine", tr: { ar: "الموعد", fr: "le rendez-vous", en: "the appointment" }, example: { de: "Ich habe heute drei Termine.", ar: "لديّ اليوم ثلاثة مواعيد.", fr: "J'ai trois rendez-vous aujourd'hui.", en: "I have three appointments today." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Besprechung", article: "die", plural: "Besprechungen", tr: { ar: "الاجتماع", fr: "la réunion", en: "the meeting" }, example: { de: "Die Besprechung dauert eine Stunde.", ar: "يستمرّ الاجتماع ساعة.", fr: "La réunion dure une heure.", en: "The meeting lasts an hour." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kollegin", article: "die", plural: "Kolleginnen", tr: { ar: "الزميلة", fr: "la collègue", en: "the colleague (female)" }, example: { de: "Meine Kollegin hilft mir oft.", ar: "تساعدني زميلتي كثيراً.", fr: "Ma collègue m'aide souvent.", en: "My colleague often helps me." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Aufgabe", article: "die", plural: "Aufgaben", tr: { ar: "المهمّة", fr: "la tâche", en: "the task" }, example: { de: "Ich habe viele Aufgaben.", ar: "لديّ مهامّ كثيرة.", fr: "J'ai beaucoup de tâches.", en: "I have many tasks." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Pause", article: "die", plural: "Pausen", tr: { ar: "الاستراحة", fr: "la pause", en: "the break" }, example: { de: "Um zwölf mache ich Pause.", ar: "في الثانية عشرة آخذ استراحة.", fr: "À midi, je fais une pause.", en: "At twelve I take a break." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "E-Mail", article: "die", plural: "E-Mails", tr: { ar: "البريد الإلكتروني", fr: "l'e-mail", en: "the email" }, example: { de: "Ich schreibe viele E-Mails.", ar: "أكتب رسائل كثيرة.", fr: "J'écris beaucoup d'e-mails.", en: "I write many emails." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Chef", article: "der", plural: "Chefs", tr: { ar: "المدير / الرئيس", fr: "le chef / patron", en: "the boss" }, example: { de: "Mein Chef ist fair.", ar: "مديري عادل.", fr: "Mon chef est juste.", en: "My boss is fair." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "erledigen", tr: { ar: "يُنجز / يُنهي", fr: "accomplir / régler", en: "to get done" }, example: { de: "Ich erledige zuerst die E-Mails.", ar: "أُنجز أوّلاً الرسائل.", fr: "Je règle d'abord les e-mails.", en: "I deal with the emails first." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "vorbereiten", tr: { ar: "يُحضّر / يُعِدّ", fr: "préparer", en: "to prepare" }, example: { de: "Ich bereite die Besprechung vor.", ar: "أُحضّر الاجتماع.", fr: "Je prépare la réunion.", en: "I'm preparing the meeting." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "anrufen", tr: { ar: "يتّصل (هاتفياً)", fr: "appeler", en: "to call" }, example: { de: "Ich rufe die Kunden an.", ar: "أتّصل بالزبائن.", fr: "J'appelle les clients.", en: "I call the customers." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "der Feierabend", tr: { ar: "نهاية الدوام", fr: "la fin du travail", en: "end of the working day" }, example: { de: "Um 17 Uhr ist Feierabend.", ar: "في الساعة الخامسة ينتهي الدوام.", fr: "À 17 h, c'est la fin du travail.", en: "The working day ends at 5 p.m." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "deshalb", tr: { ar: "لذلك", fr: "c'est pourquoi", en: "therefore" }, example: { de: "Ein Kollege ist krank, deshalb haben wir viel Arbeit.", ar: "زميل مريض، لذلك لدينا عمل كثير.", fr: "Un collègue est malade, c'est pourquoi nous avons beaucoup de travail.", en: "A colleague is ill, that's why we have a lot of work." }, category: { ar: "ظرف نتيجة", fr: "adverbe de conséquence", en: "consequence adverb" } },
    { de: "trotzdem", tr: { ar: "مع ذلك / رغم ذلك", fr: "malgré tout / pourtant", en: "nevertheless" }, example: { de: "Ich bin müde, trotzdem arbeite ich weiter.", ar: "أنا متعب، ومع ذلك أواصل العمل.", fr: "Je suis fatigué, pourtant je continue à travailler.", en: "I'm tired, nevertheless I keep working." }, category: { ar: "ظرف تضادّ", fr: "adverbe d'opposition", en: "contrast adverb" } },
    { de: "zuerst", tr: { ar: "أوّلاً", fr: "d'abord", en: "first" }, example: { de: "Zuerst lese ich die E-Mails.", ar: "أوّلاً أقرأ الرسائل.", fr: "D'abord, je lis les e-mails.", en: "First I read the emails." }, category: { ar: "ظرف ترتيب", fr: "adverbe d'ordre", en: "sequence adverb" } },
    { de: "danach", tr: { ar: "بعد ذلك", fr: "ensuite", en: "afterwards" }, example: { de: "Danach rufe ich die Kunden an.", ar: "بعد ذلك أتّصل بالزبائن.", fr: "Ensuite, j'appelle les clients.", en: "Afterwards I call the customers." }, category: { ar: "ظرف ترتيب", fr: "adverbe d'ordre", en: "sequence adverb" } },
    { de: "schließlich", tr: { ar: "أخيراً / في النهاية", fr: "enfin / finalement", en: "finally" }, example: { de: "Schließlich mache ich Feierabend.", ar: "أخيراً أُنهي الدوام.", fr: "Finalement, je termine ma journée.", en: "Finally I finish for the day." }, category: { ar: "ظرف ترتيب", fr: "adverbe d'ordre", en: "sequence adverb" } },
    { de: "gestresst", tr: { ar: "متوتّر / تحت الضغط", fr: "stressé", en: "stressed" }, example: { de: "Heute bin ich sehr gestresst.", ar: "اليوم أنا متوتّر جدّاً.", fr: "Aujourd'hui, je suis très stressé.", en: "Today I'm very stressed." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "pünktlich", tr: { ar: "في الوقت المحدّد / دقيق", fr: "ponctuel", en: "punctual" }, example: { de: "Sie kommt immer pünktlich.", ar: "تأتي دائماً في الوقت المحدّد.", fr: "Elle arrive toujours à l'heure.", en: "She always comes on time." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "die Überstunde", tr: { ar: "ساعة عمل إضافية", fr: "l'heure supplémentaire", en: "overtime hour" }, example: { de: "Diese Woche mache ich viele Überstunden.", ar: "هذا الأسبوع أعمل ساعات إضافية كثيرة.", fr: "Cette semaine, je fais beaucoup d'heures supplémentaires.", en: "This week I'm working a lot of overtime." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "der Kunde", tr: { ar: "الزبون", fr: "le client", en: "the customer" }, example: { de: "Der Kunde wartet schon.", ar: "الزبون ينتظر بالفعل.", fr: "Le client attend déjà.", en: "The customer is already waiting." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
  ],
  grammatik: [
    {
      title: { ar: "النتيجة: deshalb / darum / deswegen (قلب الترتيب)", fr: "Conséquence : deshalb / darum / deswegen (inversion)", en: "Consequence: deshalb / darum / deswegen (inversion)" },
      explanation: {
        ar: "هذه الظروف تعبّر عن النتيجة وتقع في بداية الجملة الرئيسية، فيأتي الفعل بعدها مباشرةً (المرتبة الثانية): «Ein Kollege ist krank, deshalb haben wir viel Arbeit». الثلاثة مترادفة تقريباً.",
        fr: "Ces adverbes expriment la conséquence, en tête de la principale → verbe directement après (2e position) : « Ein Kollege ist krank, deshalb haben wir viel Arbeit ». Les trois sont quasi synonymes.",
        en: "These adverbs express consequence; sentence-initial in the main clause → verb right after (2nd position): “Ein Kollege ist krank, deshalb haben wir viel Arbeit”. The three are near-synonyms.",
      },
      table: {
        headers: ["Grund", "Folge (deshalb + Verb an Pos 2)"],
        rows: [
          ["Ein Kollege ist krank,", "deshalb haben wir viel Arbeit."],
          ["Ich habe viele Termine,", "darum bin ich gestresst."],
          ["Der Zug fuhr spät,", "deswegen kam ich zu spät."],
        ],
      },
      examples: [
        { de: "Es gibt viele Aufgaben, deshalb mache ich heute Überstunden.", ar: "هناك مهامّ كثيرة، لذلك أعمل اليوم ساعات إضافية.", fr: "Il y a beaucoup de tâches, c'est pourquoi je fais des heures supplémentaires.", en: "There are many tasks, that's why I'm doing overtime today." },
        { de: "Der Chef ist im Urlaub, darum entscheide ich.", ar: "المدير في إجازة، لذلك أنا من يقرّر.", fr: "Le chef est en vacances, c'est pourquoi je décide.", en: "The boss is on holiday, that's why I decide." },
      ],
      mistakes: [
        { wrong: "…, deshalb wir haben viel Arbeit.", right: "…, deshalb haben wir viel Arbeit.", note: { ar: "بعد deshalb يأتي الفعل مباشرةً (قلب).", fr: "Après deshalb, le verbe suit directement.", en: "After deshalb the verb comes right away." } },
      ],
    },
    {
      title: { ar: "التضادّ: trotzdem", fr: "L'opposition : trotzdem", en: "Contrast: trotzdem" },
      explanation: {
        ar: "trotzdem (مع ذلك) يعبّر عن نتيجة غير متوقَّعة/تضادّ، ويقع في بداية الجملة الرئيسية فيأتي الفعل بعده مباشرةً: «Ich bin müde, trotzdem arbeite ich weiter».",
        fr: "trotzdem (pourtant) exprime une conséquence inattendue / une opposition ; en tête de la principale, verbe directement après : « Ich bin müde, trotzdem arbeite ich weiter ».",
        en: "trotzdem (nevertheless) expresses an unexpected result / contrast; sentence-initial in the main clause, verb right after: “Ich bin müde, trotzdem arbeite ich weiter”.",
      },
      examples: [
        { de: "Die Arbeit ist stressig, trotzdem mag ich sie.", ar: "العمل مُجهِد، ومع ذلك أحبّه.", fr: "Le travail est stressant, pourtant je l'aime.", en: "The work is stressful, nevertheless I like it." },
        { de: "Es ist spät, trotzdem beantworte ich die E-Mails.", ar: "الوقت متأخّر، ومع ذلك أردّ على الرسائل.", fr: "Il est tard, pourtant je réponds aux e-mails.", en: "It's late, nevertheless I answer the emails." },
      ],
      mistakes: [
        { wrong: "…, trotzdem ich arbeite weiter.", right: "…, trotzdem arbeite ich weiter.", note: { ar: "trotzdem ظرف → قلب الترتيب.", fr: "trotzdem est un adverbe → inversion.", en: "trotzdem is an adverb → inversion." } },
      ],
    },
    {
      title: { ar: "ترتيب الأحداث: zuerst / dann / danach / schließlich", fr: "Ordre des actions : zuerst / dann / danach / schließlich", en: "Sequencing: zuerst / dann / danach / schließlich" },
      explanation: {
        ar: "لسرد خطوات يوم العمل نستعمل ظروف الترتيب. غالباً في بداية الجملة فيأتي الفعل بعدها مباشرةً: «Zuerst lese ich … , dann rufe ich … , danach … , schließlich …».",
        fr: "Pour décrire les étapes de la journée, on utilise les adverbes d'ordre, souvent en tête → verbe directement après : « Zuerst lese ich … , dann … , danach … , schließlich … ».",
        en: "To describe the day's steps use sequence adverbs, often sentence-initial → verb right after: “Zuerst lese ich … , dann … , danach … , schließlich …”.",
      },
      examples: [
        { de: "Zuerst lese ich die E-Mails, dann bereite ich die Besprechung vor.", ar: "أوّلاً أقرأ الرسائل، ثمّ أُحضّر الاجتماع.", fr: "D'abord, je lis les e-mails, puis je prépare la réunion.", en: "First I read the emails, then I prepare the meeting." },
        { de: "Danach rufe ich die Kunden an, schließlich mache ich Feierabend.", ar: "بعد ذلك أتّصل بالزبائن، وأخيراً أُنهي الدوام.", fr: "Ensuite, j'appelle les clients, enfin je termine ma journée.", en: "Afterwards I call the customers, finally I finish for the day." },
      ],
    },
  ],
  redemittel: [
    { de: "Zuerst … , dann … , danach … , schließlich …", tr: { ar: "أوّلاً … ثمّ … بعد ذلك … أخيراً …", fr: "D'abord … puis … ensuite … enfin …", en: "First … then … afterwards … finally …" } },
    { de: "… ist krank, deshalb …", tr: { ar: "… مريض، لذلك …", fr: "… est malade, c'est pourquoi …", en: "… is ill, that's why …" } },
    { de: "Es ist viel zu tun, trotzdem …", tr: { ar: "هناك عمل كثير، ومع ذلك …", fr: "Il y a beaucoup à faire, pourtant …", en: "There's a lot to do, nevertheless …" } },
    { de: "Ich habe heute einen Termin um …", tr: { ar: "لديّ اليوم موعد في …", fr: "J'ai un rendez-vous aujourd'hui à …", en: "I have an appointment today at …" } },
    { de: "Können wir die Besprechung verschieben?", tr: { ar: "هل يمكننا تأجيل الاجتماع؟", fr: "Pouvons-nous reporter la réunion ?", en: "Can we postpone the meeting?" } },
    { de: "Um … Uhr ist Feierabend.", tr: { ar: "في الساعة … ينتهي الدوام.", fr: "À … heures, c'est la fin du travail.", en: "The working day ends at …" } },
  ],
  dialog: [
    { speaker: "Lena", de: "Du siehst gestresst aus. Viel los heute?", tr: { ar: "تبدو متوتّراً. يوم مزدحم؟", fr: "Tu as l'air stressé. Beaucoup de choses aujourd'hui ?", en: "You look stressed. Busy day?" } },
    { speaker: "Ali", de: "Ja. Eine Kollegin ist krank, deshalb haben wir jetzt sehr viel Arbeit.", tr: { ar: "نعم. زميلة مريضة، لذلك لدينا الآن عمل كثير جدّاً.", fr: "Oui. Une collègue est malade, c'est pourquoi nous avons beaucoup de travail.", en: "Yes. A colleague is ill, that's why we now have a lot of work." } },
    { speaker: "Lena", de: "Was musst du heute alles machen?", tr: { ar: "ماذا عليك أن تفعل اليوم؟", fr: "Que dois-tu faire aujourd'hui ?", en: "What do you have to do today?" } },
    { speaker: "Ali", de: "Zuerst eine Besprechung, dann die E-Mails, danach rufe ich Kunden an.", tr: { ar: "أوّلاً اجتماع، ثمّ الرسائل، بعد ذلك أتّصل بالزبائن.", fr: "D'abord une réunion, puis les e-mails, ensuite j'appelle des clients.", en: "First a meeting, then the emails, afterwards I call customers." } },
    { speaker: "Lena", de: "Das ist viel. Machst du heute Überstunden?", tr: { ar: "هذا كثير. هل تعمل اليوم ساعات إضافية؟", fr: "C'est beaucoup. Tu fais des heures supplémentaires ?", en: "That's a lot. Are you doing overtime today?" } },
    { speaker: "Ali", de: "Wahrscheinlich. Ich bin müde, trotzdem muss alles fertig werden.", tr: { ar: "على الأرجح. أنا متعب، ومع ذلك يجب إنجاز كلّ شيء.", fr: "Probablement. Je suis fatigué, pourtant tout doit être prêt.", en: "Probably. I'm tired, nevertheless everything has to get done." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Chefin", de: "Wie weit sind Sie mit dem Projekt?", tr: { ar: "إلى أين وصلت في المشروع؟", fr: "Où en êtes-vous avec le projet ?", en: "How far are you with the project?" } },
      { speaker: "Mitarbeiter", de: "Zuerst habe ich die Zahlen geprüft, danach den Bericht geschrieben.", tr: { ar: "أوّلاً راجعت الأرقام، بعد ذلك كتبت التقرير.", fr: "D'abord, j'ai vérifié les chiffres, ensuite j'ai écrit le rapport.", en: "First I checked the figures, afterwards I wrote the report." } },
      { speaker: "Chefin", de: "Gut. Aber wir haben wenig Zeit, deshalb brauche ich das heute.", tr: { ar: "جيّد. لكن لدينا وقت قليل، لذلك أحتاجه اليوم.", fr: "Bien. Mais nous avons peu de temps, c'est pourquoi j'en ai besoin aujourd'hui.", en: "Good. But we have little time, that's why I need it today." } },
      { speaker: "Mitarbeiter", de: "Es ist viel, trotzdem schaffe ich es bis 17 Uhr.", tr: { ar: "إنه كثير، ومع ذلك سأُنجزه حتى الخامسة.", fr: "C'est beaucoup, pourtant j'y arriverai avant 17 h.", en: "It's a lot, nevertheless I'll manage it by 5 p.m." } },
    ],
    questions: [
      { q: { de: "Was hat der Mitarbeiter zuerst gemacht?", ar: "ماذا فعل الموظّف أوّلاً؟", fr: "Qu'a fait l'employé d'abord ?", en: "What did the employee do first?" }, a: { de: "Die Zahlen geprüft.", ar: "راجع الأرقام.", fr: "Vérifié les chiffres.", en: "Checked the figures." } },
      { q: { de: "Warum braucht die Chefin den Bericht heute?", ar: "لماذا تحتاج المديرة التقرير اليوم؟", fr: "Pourquoi la cheffe a-t-elle besoin du rapport aujourd'hui ?", en: "Why does the boss need the report today?" }, a: { de: "Weil sie wenig Zeit haben.", ar: "لأنّ لديهم وقتاً قليلاً.", fr: "Parce qu'ils ont peu de temps.", en: "Because they have little time." } },
    ],
    speaking: [
      { de: "Beschreiben Sie Ihren Arbeitstag mit zuerst/dann/danach/schließlich.", ar: "صِف يوم عملك بـ zuerst/dann/danach/schließlich.", fr: "Décrivez votre journée avec zuerst/dann/danach/schließlich.", en: "Describe your workday with zuerst/dann/danach/schließlich." },
      { de: "Nennen Sie einen Grund und eine Folge mit deshalb.", ar: "اذكر سبباً ونتيجة بـ deshalb.", fr: "Donnez une cause et une conséquence avec deshalb.", en: "State a cause and a result with deshalb." },
    ],
  },
  lesenSchreiben: {
    text: "Mein Name ist Katrin und ich arbeite in einem Büro. Mein Arbeitsalltag ist oft stressig. Zurzeit ist eine Kollegin krank, deshalb haben wir jetzt sehr viel Arbeit. Mein Tag beginnt früh: Zuerst lese ich die E-Mails und beantworte sie. Dann habe ich meistens eine Besprechung mit dem Team. Danach rufe ich Kunden an und bereite Angebote vor. Schließlich schreibe ich den Bericht für meinen Chef. Oft bin ich am Abend müde, trotzdem mache ich meine Arbeit gern, weil sie abwechslungsreich ist.",
    textTr: {
      ar: "اسمي كاترين وأعمل في مكتب. روتين عملي غالباً مُجهِد. حالياً زميلة مريضة، لذلك لدينا الآن عمل كثير جدّاً. يبدأ يومي باكراً: أوّلاً أقرأ الرسائل وأردّ عليها. ثمّ غالباً يكون لديّ اجتماع مع الفريق. بعد ذلك أتّصل بالزبائن وأُحضّر العروض. أخيراً أكتب التقرير لمديري. غالباً أكون في المساء متعبة، ومع ذلك أقوم بعملي بسرور لأنّه متنوّع.",
      fr: "Je m'appelle Katrin et je travaille dans un bureau. Mon quotidien est souvent stressant. En ce moment, une collègue est malade, c'est pourquoi nous avons beaucoup de travail. Ma journée commence tôt : d'abord, je lis les e-mails et j'y réponds. Puis j'ai généralement une réunion avec l'équipe. Ensuite, j'appelle des clients et je prépare des offres. Enfin, j'écris le rapport pour mon chef. Je suis souvent fatiguée le soir, pourtant je fais mon travail avec plaisir, parce qu'il est varié.",
      en: "My name is Katrin and I work in an office. My working day is often stressful. At the moment a colleague is ill, that's why we now have a lot of work. My day starts early: first I read the emails and answer them. Then I usually have a meeting with the team. Afterwards I call customers and prepare offers. Finally I write the report for my boss. I'm often tired in the evening, nevertheless I like doing my work, because it's varied.",
    },
    questions: [
      { q: { de: "Warum hat Katrin zurzeit viel Arbeit?", ar: "لماذا لدى كاترين عمل كثير حالياً؟", fr: "Pourquoi Katrin a-t-elle beaucoup de travail en ce moment ?", en: "Why does Katrin have a lot of work at the moment?" }, a: { de: "Weil eine Kollegin krank ist.", ar: "لأنّ زميلة مريضة.", fr: "Parce qu'une collègue est malade.", en: "Because a colleague is ill." } },
      { q: { de: "Was macht sie schließlich?", ar: "ماذا تفعل أخيراً؟", fr: "Que fait-elle enfin ?", en: "What does she do finally?" }, a: { de: "Den Bericht für den Chef schreiben.", ar: "تكتب التقرير للمدير.", fr: "Écrire le rapport pour le chef.", en: "Write the report for the boss." } },
    ],
    writingPrompt: { ar: "اكتب فقرة عن يوم عملك (zuerst/dann/danach/schließlich + deshalb + trotzdem).", fr: "Écrivez un paragraphe sur votre journée de travail (zuerst/dann/danach/schließlich + deshalb + trotzdem).", en: "Write a paragraph about your workday (zuerst/dann/danach/schließlich + deshalb + trotzdem)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت وصف يوم العمل وترتيب المهامّ، والتعبير عن النتيجة بـ deshalb والتضادّ بـ trotzdem.",
      fr: "Vous avez appris à décrire la journée de travail, à ordonner les tâches, et à exprimer conséquence (deshalb) et opposition (trotzdem).",
      en: "You learned to describe the workday, sequence tasks, and express consequence (deshalb) and contrast (trotzdem).",
    },
    vocab: ["der Arbeitsalltag / der Termin / die Besprechung", "die Aufgabe / die Pause / der Feierabend", "erledigen / vorbereiten / anrufen", "deshalb / darum / deswegen", "zuerst / dann / danach / schließlich / trotzdem"],
    grammar: [
      { ar: "deshalb/darum/deswegen + الفعل في المرتبة الثانية", fr: "deshalb/darum/deswegen + verbe en 2e position", en: "deshalb/darum/deswegen + verb in 2nd position" },
      { ar: "trotzdem (تضادّ) + قلب الترتيب", fr: "trotzdem (opposition) + inversion", en: "trotzdem (contrast) + inversion" },
      { ar: "ظروف الترتيب zuerst/dann/danach/schließlich", fr: "adverbes d'ordre zuerst/dann/danach/schließlich", en: "sequence adverbs zuerst/dann/danach/schließlich" },
    ],
    expressions: ["…, deshalb haben wir viel Arbeit.", "…, trotzdem mag ich die Arbeit.", "Zuerst … , dann … , schließlich …"],
  },
  wiederholung: {
    overview: {
      ar: "راجع deshalb وtrotzdem وظروف الترتيب، وتدرّب على سرد يوم عمل.",
      fr: "Révisez deshalb, trotzdem et les adverbes d'ordre ; racontez une journée de travail.",
      en: "Review deshalb, trotzdem and sequence adverbs; narrate a workday.",
    },
    points: [
      { de: "…, deshalb haben wir viel Arbeit.", ar: "نتيجة + قلب.", fr: "conséquence + inversion.", en: "consequence + inversion." },
      { de: "…, trotzdem arbeite ich weiter.", ar: "تضادّ + قلب.", fr: "opposition + inversion.", en: "contrast + inversion." },
      { de: "Zuerst … , danach … , schließlich …", ar: "ترتيب الأحداث.", fr: "ordre des actions.", en: "sequence of actions." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "أكمل بعد deshalb (قلب).", fr: "Complétez après deshalb (inversion).", en: "Complete after deshalb (inversion)." }, question: "Ein Kollege ist krank, deshalb ___ wir viel Arbeit.", options: ["haben", "wir haben", "zu haben"], correct: 0 },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر ظرف التضادّ.", fr: "Choisissez l'adverbe d'opposition.", en: "Choose the contrast adverb." }, question: "Ich bin müde, ___ arbeite ich weiter.", options: ["trotzdem", "deshalb", "zuerst"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق ظرف الترتيب مع ترجمته.", fr: "Associez l'adverbe d'ordre à sa traduction.", en: "Match the sequence adverb to its translation." },
      pairs: [
        { de: "zuerst", tr: { ar: "أوّلاً", fr: "d'abord", en: "first" } },
        { de: "danach", tr: { ar: "بعد ذلك", fr: "ensuite", en: "afterwards" } },
        { de: "schließlich", tr: { ar: "أخيراً", fr: "enfin", en: "finally" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل الفعل المنفصل (أُحضّر الاجتماع).", fr: "Complétez le verbe séparable.", en: "Fill in the separable verb." }, question: "Ich bereite die Besprechung ___. (vorbereiten)", answer: "vor" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر ترتيب deshalb الصحيح.", fr: "Choisissez le bon ordre avec deshalb.", en: "Choose the correct deshalb order." }, question: "Viel ist zu tun, ___", options: ["deshalb mache ich Überstunden.", "deshalb ich mache Überstunden.", "deshalb ich Überstunden mache."], correct: 0 },
    { id: "t2", type: "mcq", prompt: { ar: "اختر ترتيب trotzdem الصحيح.", fr: "Choisissez le bon ordre avec trotzdem.", en: "Choose the correct trotzdem order." }, question: "Es ist spät, ___", options: ["trotzdem arbeite ich weiter.", "trotzdem ich arbeite weiter.", "trotzdem ich weiter arbeite."], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "أكمل ظرف الترتيب «أوّلاً».", fr: "Complétez l'adverbe « d'abord ».", en: "Fill in the adverb “first”." }, question: "___ lese ich die E-Mails. (zuerst)", answer: "Zuerst" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «der Feierabend»؟", fr: "Que signifie « der Feierabend » ?", en: "What does “der Feierabend” mean?" }, question: "der Feierabend", options: ["نهاية الدوام / la fin du travail / end of the working day", "الاجتماع / la réunion / the meeting", "الاستراحة / la pause / the break"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «erledigen»؟", fr: "Que signifie « erledigen » ?", en: "What does “erledigen” mean?" }, question: "erledigen", options: ["يُنجز / régler / to get done", "يُحضّر / préparer / to prepare", "ينتظر / attendre / to wait"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.1 · Lektion 05 — „Das macht bestimmt Spaß!“ (Veranstaltungen)      */
/* Grammatik: Vorschläge · Spaß machen/Lust haben · Zeit-/Ortsangaben       */
/* ===================================================================== */

const L05: LessonContent = {
  lernziele: [
    { ar: "الحديث عن الفعاليات واقتراح نشاطات.", fr: "Parler d'événements et proposer des activités.", en: "Talk about events and suggest activities." },
    { ar: "تقديم اقتراحات: Wollen wir…? / Sollen wir…? / Lass uns…", fr: "Faire des propositions : Wollen wir… ? / Sollen wir… ? / Lass uns…", en: "Make suggestions: Wollen wir…? / Sollen wir…? / Lass uns…" },
    { ar: "التعبير عن المتعة والرغبة: Spaß machen / Lust haben auf.", fr: "Exprimer plaisir et envie : Spaß machen / Lust haben auf.", en: "Express fun and desire: Spaß machen / Lust haben auf." },
    { ar: "تحديد الزمان والمكان: am / um / im / ins.", fr: "Situer temps et lieu : am / um / im / ins.", en: "Give time and place: am / um / im / ins." },
  ],
  wortschatz: [
    { de: "Veranstaltung", article: "die", plural: "Veranstaltungen", tr: { ar: "الفعالية / الحدث", fr: "l'événement / la manifestation", en: "the event" }, example: { de: "Am Wochenende gibt es eine Veranstaltung.", ar: "في نهاية الأسبوع هناك فعالية.", fr: "Le week-end, il y a un événement.", en: "There's an event at the weekend." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Konzert", article: "das", plural: "Konzerte", tr: { ar: "الحفل الموسيقي", fr: "le concert", en: "the concert" }, example: { de: "Das Konzert beginnt um acht.", ar: "يبدأ الحفل في الثامنة.", fr: "Le concert commence à huit heures.", en: "The concert starts at eight." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Ausstellung", article: "die", plural: "Ausstellungen", tr: { ar: "المعرض", fr: "l'exposition", en: "the exhibition" }, example: { de: "Die Ausstellung ist sehr interessant.", ar: "المعرض مثير جدّاً للاهتمام.", fr: "L'exposition est très intéressante.", en: "The exhibition is very interesting." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Kino", article: "das", plural: "Kinos", tr: { ar: "السينما", fr: "le cinéma", en: "the cinema" }, example: { de: "Gehen wir ins Kino!", ar: "لنذهب إلى السينما!", fr: "Allons au cinéma !", en: "Let's go to the cinema!" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Theater", article: "das", plural: "Theater", tr: { ar: "المسرح", fr: "le théâtre", en: "the theatre" }, example: { de: "Im Theater läuft ein neues Stück.", ar: "في المسرح مسرحية جديدة.", fr: "Au théâtre, il y a une nouvelle pièce.", en: "There's a new play at the theatre." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Karte", article: "die", plural: "Karten", tr: { ar: "التذكرة", fr: "le billet", en: "the ticket" }, example: { de: "Ich kaufe zwei Karten.", ar: "أشتري تذكرتين.", fr: "J'achète deux billets.", en: "I'm buying two tickets." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Eintritt", article: "der", plural: "—", tr: { ar: "رسم الدخول", fr: "l'entrée (prix)", en: "admission" }, example: { de: "Der Eintritt ist frei.", ar: "الدخول مجّاني.", fr: "L'entrée est gratuite.", en: "Admission is free." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Spaß", article: "der", plural: "—", tr: { ar: "المتعة / المرح", fr: "le plaisir / l'amusement", en: "fun" }, example: { de: "Das macht bestimmt Spaß!", ar: "هذا سيكون ممتعاً بالتأكيد!", fr: "Ça va sûrement être amusant !", en: "That'll surely be fun!" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Lust", article: "die", plural: "—", tr: { ar: "الرغبة", fr: "l'envie", en: "desire / mood" }, example: { de: "Hast du Lust auf ein Konzert?", ar: "هل لديك رغبة في حفل؟", fr: "As-tu envie d'un concert ?", en: "Do you fancy a concert?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "stattfinden", tr: { ar: "يُقام / يحدث", fr: "avoir lieu", en: "to take place" }, example: { de: "Das Fest findet im Park statt.", ar: "يُقام الحفل في الحديقة.", fr: "La fête a lieu dans le parc.", en: "The festival takes place in the park." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "einladen", tr: { ar: "يدعو", fr: "inviter", en: "to invite" }, example: { de: "Ich lade dich ins Kino ein.", ar: "أدعوك إلى السينما.", fr: "Je t'invite au cinéma.", en: "I invite you to the cinema." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "sich treffen", tr: { ar: "يلتقي", fr: "se retrouver", en: "to meet up" }, example: { de: "Wir treffen uns um sieben.", ar: "نلتقي في السابعة.", fr: "On se retrouve à sept heures.", en: "We meet up at seven." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "verabreden", tr: { ar: "يتّفق على موعد", fr: "convenir d'un rendez-vous", en: "to arrange to meet" }, example: { de: "Wir verabreden uns für Samstag.", ar: "نتّفق على موعد يوم السبت.", fr: "Nous convenons d'un rendez-vous pour samedi.", en: "We arrange to meet on Saturday." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "bestimmt", tr: { ar: "بالتأكيد / حتماً", fr: "sûrement / certainement", en: "surely / definitely" }, example: { de: "Das wird bestimmt toll.", ar: "سيكون هذا رائعاً بالتأكيد.", fr: "Ce sera sûrement génial.", en: "That'll definitely be great." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "langweilig", tr: { ar: "مملّ", fr: "ennuyeux", en: "boring" }, example: { de: "Der Film war langweilig.", ar: "كان الفيلم مملّاً.", fr: "Le film était ennuyeux.", en: "The film was boring." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "spannend", tr: { ar: "مشوّق / مثير", fr: "passionnant", en: "exciting" }, example: { de: "Die Ausstellung ist spannend.", ar: "المعرض مشوّق.", fr: "L'exposition est passionnante.", en: "The exhibition is exciting." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "kostenlos", tr: { ar: "مجّاني", fr: "gratuit", en: "free (of charge)" }, example: { de: "Das Konzert ist kostenlos.", ar: "الحفل مجّاني.", fr: "Le concert est gratuit.", en: "The concert is free." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "ausverkauft", tr: { ar: "نفدت التذاكر", fr: "complet / épuisé", en: "sold out" }, example: { de: "Das Konzert ist leider ausverkauft.", ar: "للأسف نفدت تذاكر الحفل.", fr: "Le concert est malheureusement complet.", en: "The concert is unfortunately sold out." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "die Bühne", tr: { ar: "المسرح (الخشبة)", fr: "la scène", en: "the stage" }, example: { de: "Die Band steht auf der Bühne.", ar: "الفرقة على الخشبة.", fr: "Le groupe est sur scène.", en: "The band is on stage." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "der Ausflug", tr: { ar: "النزهة / الرحلة القصيرة", fr: "l'excursion", en: "the outing" }, example: { de: "Wir machen einen Ausflug.", ar: "نقوم بنزهة.", fr: "Nous faisons une excursion.", en: "We're going on an outing." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
  ],
  grammatik: [
    {
      title: { ar: "تقديم اقتراح: Wollen wir…? / Sollen wir…? / Lass uns…", fr: "Proposer : Wollen wir… ? / Sollen wir… ? / Lass uns…", en: "Making suggestions: Wollen wir…? / Sollen wir…? / Lass uns…" },
      explanation: {
        ar: "للاقتراح نبدأ بالفعل الناقص + wir ثمّ المصدر في النهاية: «Wollen wir ins Kino gehen?» أو «Sollen wir …?». وبصيغة الأمر الجماعي: «Lass uns … gehen!» / «Gehen wir …!».",
        fr: "Pour proposer, on commence par le modal + wir, l'infinitif en fin : « Wollen wir ins Kino gehen ? » ou « Sollen wir … ? ». Ou l'impératif collectif : « Lass uns … gehen ! » / « Gehen wir … ! ».",
        en: "To suggest, start with the modal + wir, infinitive at the end: “Wollen wir ins Kino gehen?” or “Sollen wir …?”. Or the collective imperative: “Lass uns … gehen!” / “Gehen wir …!”.",
      },
      table: {
        headers: ["Form", "Beispiel"],
        rows: [
          ["Wollen wir …?", "Wollen wir ins Kino gehen?"],
          ["Sollen wir …?", "Sollen wir Karten kaufen?"],
          ["Lass uns …!", "Lass uns ins Konzert gehen!"],
          ["Verb + wir!", "Gehen wir essen!"],
        ],
      },
      examples: [
        { de: "Wollen wir am Samstag ins Theater gehen?", ar: "هل نذهب يوم السبت إلى المسرح؟", fr: "On va au théâtre samedi ?", en: "Shall we go to the theatre on Saturday?" },
        { de: "Lass uns die Ausstellung besuchen!", ar: "لنزُر المعرض!", fr: "Visitons l'exposition !", en: "Let's visit the exhibition!" },
      ],
      mistakes: [
        { wrong: "Wollen wir gehen ins Kino?", right: "Wollen wir ins Kino gehen?", note: { ar: "المصدر في نهاية الجملة.", fr: "L'infinitif en fin de phrase.", en: "The infinitive goes at the end." } },
      ],
    },
    {
      title: { ar: "Spaß machen (+Dativ) / Lust haben auf (+Akk)", fr: "Spaß machen (+datif) / Lust haben auf (+acc.)", en: "Spaß machen (+dative) / Lust haben auf (+acc.)" },
      explanation: {
        ar: "«Spaß machen» يأخذ الشخص في Dativ: «Das macht mir Spaß». «Lust haben auf» يأخذ Akkusativ: «Ich habe Lust auf ein Konzert». وللفعل: «Lust haben + zu + Infinitiv».",
        fr: "« Spaß machen » régit le datif : « Das macht mir Spaß ». « Lust haben auf » régit l'accusatif : « Ich habe Lust auf ein Konzert ». Avec un verbe : « Lust haben + zu + infinitif ».",
        en: "“Spaß machen” takes the person in the dative: “Das macht mir Spaß”. “Lust haben auf” takes the accusative: “Ich habe Lust auf ein Konzert”. With a verb: “Lust haben + zu + infinitive”.",
      },
      examples: [
        { de: "Tanzen macht mir großen Spaß.", ar: "الرقص يمتّعني كثيراً.", fr: "Danser m'amuse beaucoup.", en: "Dancing is great fun for me." },
        { de: "Hast du Lust, ins Kino zu gehen?", ar: "هل لديك رغبة في الذهاب إلى السينما؟", fr: "As-tu envie d'aller au cinéma ?", en: "Do you fancy going to the cinema?" },
      ],
      mistakes: [
        { wrong: "Das macht mich Spaß.", right: "Das macht mir Spaß.", note: { ar: "الشخص في Dativ: mir.", fr: "La personne au datif : mir.", en: "The person is dative: mir." } },
      ],
    },
    {
      title: { ar: "الزمان والمكان: am / um / im / ins", fr: "Temps et lieu : am / um / im / ins", en: "Time and place: am / um / im / ins" },
      explanation: {
        ar: "الزمان: am + يوم (am Samstag)، um + ساعة (um 20 Uhr)، im + شهر/فصل (im Mai). المكان مع الحركة (Wohin?): ins Kino/Theater، in die Ausstellung؛ مع الموقع (Wo?): im Kino، im Theater.",
        fr: "Temps : am + jour (am Samstag), um + heure (um 20 Uhr), im + mois/saison (im Mai). Lieu avec mouvement (Wohin ?) : ins Kino/Theater, in die Ausstellung ; position (Wo ?) : im Kino, im Theater.",
        en: "Time: am + day (am Samstag), um + time (um 20 Uhr), im + month/season (im Mai). Place with movement (Wohin?): ins Kino/Theater, in die Ausstellung; position (Wo?): im Kino, im Theater.",
      },
      examples: [
        { de: "Am Freitag um acht gehen wir ins Konzert.", ar: "يوم الجمعة في الثامنة نذهب إلى الحفل.", fr: "Vendredi à huit heures, nous allons au concert.", en: "On Friday at eight we're going to the concert." },
        { de: "Im Theater war es spannend.", ar: "في المسرح كان الأمر مشوّقاً.", fr: "Au théâtre, c'était passionnant.", en: "It was exciting at the theatre." },
      ],
      mistakes: [
        { wrong: "Wir gehen in das Kino am acht Uhr.", right: "Wir gehen um acht Uhr ins Kino.", note: { ar: "للساعة um، وins = in das.", fr: "Pour l'heure um ; ins = in das.", en: "For the time um; ins = in das." } },
      ],
    },
  ],
  redemittel: [
    { de: "Wollen wir … gehen? / Sollen wir …?", tr: { ar: "هل نذهب …؟ / هل …؟", fr: "On va… ? / On devrait… ?", en: "Shall we go…? / Should we…?" } },
    { de: "Hast du Lust auf …? / Hast du Lust, … zu …?", tr: { ar: "هل لديك رغبة في …؟", fr: "As-tu envie de… ?", en: "Do you fancy…?" } },
    { de: "Das macht bestimmt Spaß!", tr: { ar: "هذا سيكون ممتعاً بالتأكيد!", fr: "Ça va sûrement être amusant !", en: "That'll definitely be fun!" } },
    { de: "Gute Idee! / Super! / Lieber nicht.", tr: { ar: "فكرة جيّدة! / رائع! / أفضّل ألّا.", fr: "Bonne idée ! / Super ! / Plutôt pas.", en: "Good idea! / Great! / I'd rather not." } },
    { de: "Wann / Wo treffen wir uns?", tr: { ar: "متى / أين نلتقي؟", fr: "Quand / Où se retrouve-t-on ?", en: "When / Where shall we meet?" } },
    { de: "Die Veranstaltung findet am … statt.", tr: { ar: "تُقام الفعالية يوم …", fr: "L'événement a lieu le …", en: "The event takes place on …" } },
  ],
  dialog: [
    { speaker: "Mia", de: "Am Samstag gibt es ein Open-Air-Konzert im Park. Wollen wir hingehen?", tr: { ar: "يوم السبت هناك حفل في الهواء الطلق في الحديقة. هل نذهب؟", fr: "Samedi, il y a un concert en plein air dans le parc. On y va ?", en: "There's an open-air concert in the park on Saturday. Shall we go?" } },
    { speaker: "Tom", de: "Klar! Das macht bestimmt Spaß. Was kostet der Eintritt?", tr: { ar: "طبعاً! سيكون ممتعاً بالتأكيد. كم رسم الدخول؟", fr: "Bien sûr ! Ça va sûrement être amusant. Combien coûte l'entrée ?", en: "Sure! That'll definitely be fun. How much is admission?" } },
    { speaker: "Mia", de: "Nichts, der Eintritt ist kostenlos.", tr: { ar: "لا شيء، الدخول مجّاني.", fr: "Rien, l'entrée est gratuite.", en: "Nothing, admission is free." } },
    { speaker: "Tom", de: "Perfekt. Hast du auch Lust auf die Ausstellung danach?", tr: { ar: "ممتاز. هل لديك رغبة أيضاً في المعرض بعد ذلك؟", fr: "Parfait. As-tu aussi envie de l'exposition après ?", en: "Perfect. Do you also fancy the exhibition afterwards?" } },
    { speaker: "Mia", de: "Ja, die soll spannend sein. Wann treffen wir uns?", tr: { ar: "نعم، يُقال إنه مشوّق. متى نلتقي؟", fr: "Oui, elle serait passionnante. Quand se retrouve-t-on ?", en: "Yes, it's supposed to be exciting. When shall we meet?" } },
    { speaker: "Tom", de: "Am Samstag um sechs vor dem Park. Lass uns da treffen!", tr: { ar: "يوم السبت في السادسة أمام الحديقة. لنلتقِ هناك!", fr: "Samedi à six heures devant le parc. Retrouvons-nous là !", en: "On Saturday at six in front of the park. Let's meet there!" } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Jan", de: "Sollen wir heute Abend ins Theater gehen?", tr: { ar: "هل نذهب الليلة إلى المسرح؟", fr: "On va au théâtre ce soir ?", en: "Shall we go to the theatre tonight?" } },
      { speaker: "Eva", de: "Ich weiß nicht, Theater finde ich oft langweilig.", tr: { ar: "لا أعرف، أجد المسرح غالباً مملّاً.", fr: "Je ne sais pas, je trouve le théâtre souvent ennuyeux.", en: "I don't know, I often find theatre boring." } },
      { speaker: "Jan", de: "Dann lass uns ins Kino gehen. Der neue Film soll spannend sein.", tr: { ar: "إذن لنذهب إلى السينما. يُقال إنّ الفيلم الجديد مشوّق.", fr: "Alors allons au cinéma. Le nouveau film serait passionnant.", en: "Then let's go to the cinema. The new film is supposed to be exciting." } },
      { speaker: "Eva", de: "Gute Idee! Das macht mehr Spaß. Wann beginnt der Film?", tr: { ar: "فكرة جيّدة! هذا أمتع. متى يبدأ الفيلم؟", fr: "Bonne idée ! C'est plus amusant. Quand commence le film ?", en: "Good idea! That's more fun. When does the film start?" } },
    ],
    questions: [
      { q: { de: "Warum will Eva nicht ins Theater?", ar: "لماذا لا تريد إيفا الذهاب إلى المسرح؟", fr: "Pourquoi Eva ne veut-elle pas aller au théâtre ?", en: "Why doesn't Eva want to go to the theatre?" }, a: { de: "Sie findet Theater oft langweilig.", ar: "تجد المسرح غالباً مملّاً.", fr: "Elle trouve le théâtre souvent ennuyeux.", en: "She often finds theatre boring." } },
      { q: { de: "Wohin gehen sie schließlich?", ar: "إلى أين يذهبان أخيراً؟", fr: "Où vont-ils finalement ?", en: "Where do they go in the end?" }, a: { de: "Ins Kino.", ar: "إلى السينما.", fr: "Au cinéma.", en: "To the cinema." } },
    ],
    speaking: [
      { de: "Machen Sie einen Vorschlag (Wollen wir …?).", ar: "قدّم اقتراحاً (Wollen wir …?).", fr: "Faites une proposition (Wollen wir … ?).", en: "Make a suggestion (Wollen wir …?)." },
      { de: "Reagieren Sie: zusagen oder ablehnen.", ar: "تفاعل: اقبل أو ارفض.", fr: "Réagissez : accepter ou refuser.", en: "React: accept or decline." },
    ],
  },
  lesenSchreiben: {
    text: "Hallo Sven, am nächsten Wochenende ist in unserer Stadt viel los! Am Freitag findet ein Konzert im Park statt und der Eintritt ist kostenlos. Am Samstag gibt es eine Ausstellung im Museum – sie soll richtig spannend sein. Hast du Lust, mitzukommen? Das macht bestimmt Spaß! Wollen wir uns am Freitag um sieben vor dem Park treffen? Danach können wir noch etwas essen gehen. Schreib mir bitte, ob du Zeit hast. Liebe Grüße, Nora.",
    textTr: {
      ar: "مرحباً سفن، نهاية الأسبوع القادمة هناك الكثير في مدينتنا! يوم الجمعة يُقام حفل في الحديقة والدخول مجّاني. يوم السبت هناك معرض في المتحف — يُقال إنه مشوّق حقّاً. هل لديك رغبة في المرافقة؟ سيكون ممتعاً بالتأكيد! هل نلتقي يوم الجمعة في السابعة أمام الحديقة؟ بعد ذلك يمكننا الذهاب لتناول شيء. اكتب لي من فضلك إن كان لديك وقت. تحياتي، نورا.",
      fr: "Salut Sven, le week-end prochain, il y a beaucoup de choses dans notre ville ! Vendredi, un concert a lieu dans le parc et l'entrée est gratuite. Samedi, il y a une exposition au musée – elle serait vraiment passionnante. As-tu envie de venir ? Ça va sûrement être amusant ! On se retrouve vendredi à sept heures devant le parc ? Ensuite, on peut aller manger quelque chose. Écris-moi si tu as le temps. Bises, Nora.",
      en: "Hi Sven, next weekend there's a lot going on in our city! On Friday a concert takes place in the park and admission is free. On Saturday there's an exhibition at the museum – it's supposed to be really exciting. Do you fancy coming along? That'll definitely be fun! Shall we meet on Friday at seven in front of the park? Afterwards we can go and eat something. Please write to me whether you have time. Best wishes, Nora.",
    },
    questions: [
      { q: { de: "Was findet am Freitag statt?", ar: "ماذا يُقام يوم الجمعة؟", fr: "Qu'est-ce qui a lieu vendredi ?", en: "What takes place on Friday?" }, a: { de: "Ein Konzert im Park.", ar: "حفل في الحديقة.", fr: "Un concert dans le parc.", en: "A concert in the park." } },
      { q: { de: "Wann wollen sie sich treffen?", ar: "متى يريدان اللقاء؟", fr: "Quand veulent-ils se retrouver ?", en: "When do they want to meet?" }, a: { de: "Am Freitag um sieben vor dem Park.", ar: "يوم الجمعة في السابعة أمام الحديقة.", fr: "Vendredi à sept heures devant le parc.", en: "On Friday at seven in front of the park." } },
    ],
    writingPrompt: { ar: "اكتب دعوة قصيرة لفعالية (Wollen wir…? + Spaß machen + am/um/ins).", fr: "Écrivez une courte invitation à un événement (Wollen wir… ? + Spaß machen + am/um/ins).", en: "Write a short invitation to an event (Wollen wir…? + Spaß machen + am/um/ins)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الحديث عن الفعاليات وتقديم الاقتراحات والردّ عليها، والتعبير عن المتعة والرغبة، وتحديد الزمان والمكان.",
      fr: "Vous avez appris à parler d'événements, proposer et réagir, exprimer plaisir et envie, situer temps et lieu.",
      en: "You learned to talk about events, make and respond to suggestions, express fun and desire, and give time and place.",
    },
    vocab: ["die Veranstaltung / das Konzert / die Ausstellung", "das Kino / das Theater / die Karte", "der Eintritt / der Spaß / die Lust", "stattfinden / einladen / sich treffen / verabreden", "bestimmt / spannend / langweilig"],
    grammar: [
      { ar: "اقتراح: Wollen/Sollen wir…? / Lass uns…", fr: "proposition : Wollen/Sollen wir… ? / Lass uns…", en: "suggestion: Wollen/Sollen wir…? / Lass uns…" },
      { ar: "Spaß machen + Dativ / Lust haben auf + Akk", fr: "Spaß machen + datif / Lust haben auf + acc.", en: "Spaß machen + dative / Lust haben auf + acc." },
      { ar: "am (يوم) / um (ساعة) / im (شهر) / ins (حركة)", fr: "am (jour) / um (heure) / im (mois) / ins (mouvement)", en: "am (day) / um (time) / im (month) / ins (movement)" },
    ],
    expressions: ["Wollen wir ins Kino gehen?", "Das macht bestimmt Spaß!", "Hast du Lust auf …?"],
  },
  wiederholung: {
    overview: {
      ar: "راجع صيغ الاقتراح وSpaß machen/Lust haben والزمان/المكان، وتدرّب على دعوة وردّ.",
      fr: "Révisez les propositions, Spaß machen/Lust haben et temps/lieu ; faites une invitation et une réponse.",
      en: "Review suggestions, Spaß machen/Lust haben and time/place; practise inviting and responding.",
    },
    points: [
      { de: "Wollen wir …? / Lass uns …!", ar: "تقديم اقتراح.", fr: "faire une proposition.", en: "making a suggestion." },
      { de: "Das macht mir Spaß.", ar: "Spaß machen + Dativ.", fr: "Spaß machen + datif.", en: "Spaß machen + dative." },
      { de: "am Samstag um acht ins Kino", ar: "am/um/ins.", fr: "am/um/ins.", en: "am/um/ins." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر صيغة الاقتراح الصحيحة.", fr: "Choisissez la proposition correcte.", en: "Choose the correct suggestion." }, question: "___ wir ins Kino gehen?", options: ["Wollen", "Gehen", "Haben"], correct: 0 },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر الضمير الصحيح (Spaß machen).", fr: "Choisissez le bon pronom (Spaß machen).", en: "Choose the right pronoun (Spaß machen)." }, question: "Das macht ___ Spaß.", options: ["mir", "mich", "ich"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق المكان مع حرف الحركة.", fr: "Associez le lieu à la préposition de mouvement.", en: "Match the place to its movement preposition." },
      pairs: [
        { de: "ins Kino", tr: { ar: "إلى السينما", fr: "au cinéma", en: "to the cinema" } },
        { de: "ins Theater", tr: { ar: "إلى المسرح", fr: "au théâtre", en: "to the theatre" } },
        { de: "in die Ausstellung", tr: { ar: "إلى المعرض", fr: "à l'exposition", en: "to the exhibition" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل حرف الزمان للساعة.", fr: "Complétez la préposition de l'heure.", en: "Fill in the time preposition." }, question: "Wir treffen uns ___ acht Uhr.", answer: "um" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر مكان المصدر في الاقتراح.", fr: "Choisissez la place de l'infinitif.", en: "Choose the infinitive placement." }, question: "richtig:", options: ["Wollen wir ins Kino gehen?", "Wollen wir gehen ins Kino?", "Wollen gehen wir ins Kino?"], correct: 0 },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الحالة بعد «Lust auf».", fr: "Choisissez le cas après « Lust auf ».", en: "Choose the case after “Lust auf”." }, question: "Ich habe Lust auf ___ Konzert.", options: ["ein", "einem", "einen"], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "أكمل حرف الزمان لليوم.", fr: "Complétez la préposition du jour.", en: "Fill in the day preposition." }, question: "___ Samstag gibt es ein Fest.", answer: "Am" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «ausverkauft»؟", fr: "Que signifie « ausverkauft » ?", en: "What does “ausverkauft” mean?" }, question: "ausverkauft", options: ["نفدت التذاكر / complet / sold out", "مجّاني / gratuit / free", "مملّ / ennuyeux / boring"], correct: 0 },
    { id: "t5", type: "fill", prompt: { ar: "أكمل الفعل المنفصل (يُقام).", fr: "Complétez le verbe séparable (avoir lieu).", en: "Fill in the separable verb (take place)." }, question: "Das Konzert findet im Park ___. (stattfinden)", answer: "statt" },
  ],
};

/* ===================================================================== */
/* A2.1 · Lektion 06 — „Du solltest mehr trainieren.“ (Sport & Fitness)  */
/* Grammatik: sollte (Ratschlag) · Komparativ-Steigerung · Häufigkeit       */
/* ===================================================================== */

const L06: LessonContent = {
  lernziele: [
    { ar: "الحديث عن الرياضة واللياقة والصحّة.", fr: "Parler de sport, de fitness et de santé.", en: "Talk about sport, fitness and health." },
    { ar: "تقديم نصائح بـ sollte (صيغة الاحتمال من sollen).", fr: "Donner des conseils avec sollte (subjonctif II de sollen).", en: "Give advice with sollte (Konjunktiv II of sollen)." },
    { ar: "المقارنة والزيادة: mehr / öfter / besser / weniger.", fr: "Comparer et augmenter : mehr / öfter / besser / weniger.", en: "Compare and increase: mehr / öfter / besser / weniger." },
    { ar: "التعبير عن التكرار: einmal pro Woche, zweimal …", fr: "Exprimer la fréquence : einmal pro Woche, zweimal …", en: "Express frequency: einmal pro Woche, zweimal …" },
  ],
  wortschatz: [
    { de: "Sport", article: "der", plural: "—", tr: { ar: "الرياضة", fr: "le sport", en: "sport" }, example: { de: "Ich mache dreimal pro Woche Sport.", ar: "أمارس الرياضة ثلاث مرّات أسبوعياً.", fr: "Je fais du sport trois fois par semaine.", en: "I do sport three times a week." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Fitnessstudio", article: "das", plural: "Fitnessstudios", tr: { ar: "النادي الرياضي", fr: "la salle de sport", en: "the gym" }, example: { de: "Ich gehe ins Fitnessstudio.", ar: "أذهب إلى النادي الرياضي.", fr: "Je vais à la salle de sport.", en: "I go to the gym." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Training", article: "das", plural: "—", tr: { ar: "التدريب", fr: "l'entraînement", en: "training" }, example: { de: "Das Training beginnt um sechs.", ar: "يبدأ التدريب في السادسة.", fr: "L'entraînement commence à six heures.", en: "Training starts at six." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Gesundheit", article: "die", plural: "—", tr: { ar: "الصحّة", fr: "la santé", en: "health" }, example: { de: "Sport ist gut für die Gesundheit.", ar: "الرياضة جيّدة للصحّة.", fr: "Le sport est bon pour la santé.", en: "Sport is good for your health." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Bewegung", article: "die", plural: "—", tr: { ar: "الحركة", fr: "le mouvement / l'activité physique", en: "movement / exercise" }, example: { de: "Du brauchst mehr Bewegung.", ar: "تحتاج إلى حركة أكثر.", fr: "Tu as besoin de plus d'activité physique.", en: "You need more exercise." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Muskel", article: "der", plural: "Muskeln", tr: { ar: "العضلة", fr: "le muscle", en: "the muscle" }, example: { de: "Nach dem Training tun die Muskeln weh.", ar: "بعد التدريب تؤلم العضلات.", fr: "Après l'entraînement, les muscles font mal.", en: "After training the muscles hurt." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "trainieren", tr: { ar: "يتدرّب", fr: "s'entraîner", en: "to train" }, example: { de: "Du solltest mehr trainieren.", ar: "ينبغي أن تتدرّب أكثر.", fr: "Tu devrais t'entraîner davantage.", en: "You should train more." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "laufen", tr: { ar: "يركض / يجري", fr: "courir", en: "to run" }, example: { de: "Ich laufe jeden Morgen.", ar: "أركض كلّ صباح.", fr: "Je cours chaque matin.", en: "I run every morning." }, category: { ar: "فعل قويّ", fr: "verbe fort", en: "strong verb" } },
    { de: "schwimmen", tr: { ar: "يسبح", fr: "nager", en: "to swim" }, example: { de: "Sie schwimmt zweimal pro Woche.", ar: "تسبح مرّتين أسبوعياً.", fr: "Elle nage deux fois par semaine.", en: "She swims twice a week." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "sich bewegen", tr: { ar: "يتحرّك", fr: "bouger", en: "to move (oneself)" }, example: { de: "Du solltest dich mehr bewegen.", ar: "ينبغي أن تتحرّك أكثر.", fr: "Tu devrais bouger davantage.", en: "You should move more." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "sich entspannen", tr: { ar: "يسترخي", fr: "se détendre", en: "to relax" }, example: { de: "Am Abend entspanne ich mich.", ar: "في المساء أسترخي.", fr: "Le soir, je me détends.", en: "In the evening I relax." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "gesund", tr: { ar: "صحّي / بصحّة جيّدة", fr: "sain / en bonne santé", en: "healthy" }, example: { de: "Obst ist gesund.", ar: "الفاكهة صحّية.", fr: "Les fruits sont sains.", en: "Fruit is healthy." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "fit", tr: { ar: "لائق بدنياً", fr: "en forme", en: "fit" }, example: { de: "Ich möchte fit bleiben.", ar: "أريد أن أبقى لائقاً.", fr: "Je veux rester en forme.", en: "I want to stay fit." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "regelmäßig", tr: { ar: "بانتظام", fr: "régulièrement", en: "regularly" }, example: { de: "Du solltest regelmäßig trainieren.", ar: "ينبغي أن تتدرّب بانتظام.", fr: "Tu devrais t'entraîner régulièrement.", en: "You should train regularly." }, category: { ar: "صفة/ظرف", fr: "adjectif/adverbe", en: "adjective/adverb" } },
    { de: "öfter", tr: { ar: "أكثر تكراراً", fr: "plus souvent", en: "more often" }, example: { de: "Geh öfter spazieren!", ar: "اذهب للتنزّه أكثر!", fr: "Promène-toi plus souvent !", en: "Go for walks more often!" }, category: { ar: "مقارنة", fr: "comparatif", en: "comparative" } },
    { de: "weniger", tr: { ar: "أقلّ", fr: "moins", en: "less" }, example: { de: "Du solltest weniger Zucker essen.", ar: "ينبغي أن تأكل سكّراً أقلّ.", fr: "Tu devrais manger moins de sucre.", en: "You should eat less sugar." }, category: { ar: "مقارنة", fr: "comparatif", en: "comparative" } },
    { de: "der Ratschlag", tr: { ar: "النصيحة", fr: "le conseil", en: "the piece of advice" }, example: { de: "Danke für den Ratschlag!", ar: "شكراً على النصيحة!", fr: "Merci pour le conseil !", en: "Thanks for the advice!" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "sich fühlen", tr: { ar: "يشعر", fr: "se sentir", en: "to feel" }, example: { de: "Ich fühle mich heute besser.", ar: "أشعر اليوم بتحسّن.", fr: "Je me sens mieux aujourd'hui.", en: "I feel better today." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "die Verletzung", tr: { ar: "الإصابة", fr: "la blessure", en: "the injury" }, example: { de: "Vorsicht, sonst gibt es eine Verletzung!", ar: "احذر، وإلّا تحدث إصابة!", fr: "Attention, sinon il y a une blessure !", en: "Careful, otherwise there'll be an injury!" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "einmal pro Woche", tr: { ar: "مرّة في الأسبوع", fr: "une fois par semaine", en: "once a week" }, example: { de: "Ich schwimme einmal pro Woche.", ar: "أسبح مرّة في الأسبوع.", fr: "Je nage une fois par semaine.", en: "I swim once a week." }, category: { ar: "تعبير تكرار", fr: "expression de fréquence", en: "frequency expression" } },
  ],
  grammatik: [
    {
      title: { ar: "النصيحة بـ sollte (Konjunktiv II من sollen)", fr: "Le conseil avec sollte (Konjunktiv II de sollen)", en: "Advice with sollte (Konjunktiv II of sollen)" },
      explanation: {
        ar: "«sollte» صيغة مهذّبة لتقديم نصيحة (أخفّ من المضارع sollen). التصريف: ich sollte، du solltest، er/sie sollte، wir/sie sollten. المصدر في النهاية: «Du solltest mehr trainieren».",
        fr: "« sollte » est la forme polie du conseil (plus douce que le présent sollen). Conjugaison : ich sollte, du solltest, er/sie sollte, wir/sie sollten. Infinitif en fin : « Du solltest mehr trainieren ».",
        en: "“sollte” is the polite advice form (softer than present sollen). Conjugation: ich sollte, du solltest, er/sie sollte, wir/sie sollten. Infinitive at the end: “Du solltest mehr trainieren”.",
      },
      table: {
        headers: ["Person", "sollte", "Beispiel"],
        rows: [
          ["ich", "sollte", "Ich sollte mehr schlafen."],
          ["du", "solltest", "Du solltest öfter laufen."],
          ["er/sie", "sollte", "Er sollte weniger essen."],
          ["wir/sie", "sollten", "Wir sollten regelmäßig trainieren."],
        ],
      },
      examples: [
        { de: "Du solltest dich mehr bewegen.", ar: "ينبغي أن تتحرّك أكثر.", fr: "Tu devrais bouger davantage.", en: "You should move more." },
        { de: "Sie sollten weniger Stress haben.", ar: "ينبغي أن يكون لديك توتّر أقلّ.", fr: "Vous devriez avoir moins de stress.", en: "You should have less stress." },
      ],
      mistakes: [
        { wrong: "Du solltest mehr trainierst.", right: "Du solltest mehr trainieren.", note: { ar: "بعد sollte يأتي المصدر (trainieren).", fr: "Après sollte, l'infinitif (trainieren).", en: "After sollte use the infinitive (trainieren)." } },
      ],
    },
    {
      title: { ar: "الزيادة بالمقارنة: mehr / öfter / besser / weniger", fr: "Augmenter avec le comparatif : mehr / öfter / besser / weniger", en: "Increasing with the comparative: mehr / öfter / besser / weniger" },
      explanation: {
        ar: "لتقديم نصيحة بزيادة أو نقصان نستعمل صيغ المقارنة: mehr (أكثر)، weniger (أقلّ)، öfter (أكثر تكراراً)، besser (أفضل)، länger (أطول). غالباً مع sollte: «Du solltest öfter spazieren gehen».",
        fr: "Pour conseiller plus ou moins, on utilise des comparatifs : mehr, weniger, öfter, besser, länger. Souvent avec sollte : « Du solltest öfter spazieren gehen ».",
        en: "To advise more or less use comparatives: mehr, weniger, öfter, besser, länger. Often with sollte: “Du solltest öfter spazieren gehen”.",
      },
      examples: [
        { de: "Du solltest mehr Wasser trinken und weniger Kaffee.", ar: "ينبغي أن تشرب ماءً أكثر وقهوة أقلّ.", fr: "Tu devrais boire plus d'eau et moins de café.", en: "You should drink more water and less coffee." },
        { de: "Geh öfter zu Fuß, dann fühlst du dich besser.", ar: "امشِ أكثر، فتشعر بتحسّن.", fr: "Marche plus souvent, tu te sentiras mieux.", en: "Walk more often, then you'll feel better." },
      ],
      mistakes: [
        { wrong: "Du solltest viel mehr trinken Wasser.", right: "Du solltest mehr Wasser trinken.", note: { ar: "المصدر في النهاية بعد المفعول.", fr: "L'infinitif en fin, après le complément.", en: "Infinitive at the end, after the object." } },
      ],
    },
    {
      title: { ar: "التكرار: einmal / zweimal / dreimal pro Woche", fr: "Fréquence : einmal / zweimal / dreimal pro Woche", en: "Frequency: einmal / zweimal / dreimal pro Woche" },
      explanation: {
        ar: "للتكرار نقول «…mal pro + فترة»: einmal pro Woche، zweimal pro Monat، dreimal pro Tag. وظروف أخرى: oft، manchmal، selten، nie، immer.",
        fr: "Pour la fréquence : « …mal pro + période » : einmal pro Woche, zweimal pro Monat, dreimal pro Tag. Autres adverbes : oft, manchmal, selten, nie, immer.",
        en: "For frequency: “…mal pro + period”: einmal pro Woche, zweimal pro Monat, dreimal pro Tag. Other adverbs: oft, manchmal, selten, nie, immer.",
      },
      examples: [
        { de: "Ich trainiere dreimal pro Woche.", ar: "أتدرّب ثلاث مرّات أسبوعياً.", fr: "Je m'entraîne trois fois par semaine.", en: "I train three times a week." },
        { de: "Sie geht selten ins Fitnessstudio.", ar: "نادراً ما تذهب إلى النادي.", fr: "Elle va rarement à la salle.", en: "She rarely goes to the gym." },
      ],
    },
  ],
  redemittel: [
    { de: "Du solltest (mehr / öfter / weniger) …", tr: { ar: "ينبغي أن … (أكثر / أكثر تكراراً / أقلّ)", fr: "Tu devrais … (plus / plus souvent / moins)", en: "You should … (more / more often / less)" } },
    { de: "An deiner Stelle würde ich …", tr: { ar: "لو كنت مكانك لـ …", fr: "À ta place, je …", en: "If I were you, I'd …" } },
    { de: "Wie oft machst du Sport?", tr: { ar: "كم مرّة تمارس الرياضة؟", fr: "À quelle fréquence fais-tu du sport ?", en: "How often do you do sport?" } },
    { de: "Ich mache … einmal / zweimal pro Woche.", tr: { ar: "أمارس … مرّة / مرّتين أسبوعياً.", fr: "Je fais … une / deux fois par semaine.", en: "I do … once / twice a week." } },
    { de: "Das ist gut / schlecht für die Gesundheit.", tr: { ar: "هذا جيّد / سيّئ للصحّة.", fr: "C'est bon / mauvais pour la santé.", en: "That's good / bad for your health." } },
    { de: "Danke für den Tipp / Ratschlag!", tr: { ar: "شكراً على النصيحة!", fr: "Merci pour le conseil !", en: "Thanks for the tip / advice!" } },
  ],
  dialog: [
    { speaker: "Paul", de: "Ich bin oft müde und fühle mich nicht fit.", tr: { ar: "أنا متعب غالباً ولا أشعر بأنّي لائق.", fr: "Je suis souvent fatigué et je ne me sens pas en forme.", en: "I'm often tired and don't feel fit." } },
    { speaker: "Trainerin", de: "Machst du regelmäßig Sport?", tr: { ar: "هل تمارس الرياضة بانتظام؟", fr: "Fais-tu du sport régulièrement ?", en: "Do you do sport regularly?" } },
    { speaker: "Paul", de: "Nicht wirklich. Vielleicht einmal pro Monat.", tr: { ar: "ليس حقّاً. ربّما مرّة في الشهر.", fr: "Pas vraiment. Peut-être une fois par mois.", en: "Not really. Maybe once a month." } },
    { speaker: "Trainerin", de: "Das ist zu wenig. Du solltest öfter trainieren, am besten dreimal pro Woche.", tr: { ar: "هذا قليل جدّاً. ينبغي أن تتدرّب أكثر، والأفضل ثلاث مرّات أسبوعياً.", fr: "C'est trop peu. Tu devrais t'entraîner plus souvent, idéalement trois fois par semaine.", en: "That's too little. You should train more often, ideally three times a week." } },
    { speaker: "Paul", de: "Und was sollte ich noch ändern?", tr: { ar: "وماذا ينبغي أن أغيّر أيضاً؟", fr: "Et que devrais-je changer d'autre ?", en: "And what else should I change?" } },
    { speaker: "Trainerin", de: "Trink mehr Wasser und schlaf länger. Dann fühlst du dich besser.", tr: { ar: "اشرب ماءً أكثر ونَم أطول. عندها تشعر بتحسّن.", fr: "Bois plus d'eau et dors plus longtemps. Tu te sentiras mieux.", en: "Drink more water and sleep longer. Then you'll feel better." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Arzt", de: "Ihre Werte sind okay, aber Sie sollten sich mehr bewegen.", tr: { ar: "قيمك جيّدة، لكن ينبغي أن تتحرّك أكثر.", fr: "Vos résultats sont corrects, mais vous devriez bouger davantage.", en: "Your results are okay, but you should move more." } },
      { speaker: "Patient", de: "Ich sitze den ganzen Tag im Büro.", tr: { ar: "أجلس طوال اليوم في المكتب.", fr: "Je suis assis toute la journée au bureau.", en: "I sit in the office all day." } },
      { speaker: "Arzt", de: "Dann gehen Sie öfter zu Fuß und nehmen Sie die Treppe statt den Aufzug.", tr: { ar: "إذن امشِ أكثر واستعمل الدرج بدل المصعد.", fr: "Alors marchez plus souvent et prenez l'escalier au lieu de l'ascenseur.", en: "Then walk more often and take the stairs instead of the lift." } },
      { speaker: "Patient", de: "Gute Idee. Ich sollte auch weniger Kaffee trinken, oder?", tr: { ar: "فكرة جيّدة. ينبغي أيضاً أن أشرب قهوة أقلّ، صحيح؟", fr: "Bonne idée. Je devrais aussi boire moins de café, non ?", en: "Good idea. I should also drink less coffee, right?" } },
    ],
    questions: [
      { q: { de: "Was soll der Patient mehr machen?", ar: "ماذا ينبغي أن يفعل المريض أكثر؟", fr: "Que doit faire le patient davantage ?", en: "What should the patient do more?" }, a: { de: "Sich mehr bewegen.", ar: "أن يتحرّك أكثر.", fr: "Bouger davantage.", en: "Move more." } },
      { q: { de: "Was soll er statt des Aufzugs nehmen?", ar: "ماذا ينبغي أن يأخذ بدل المصعد؟", fr: "Que doit-il prendre au lieu de l'ascenseur ?", en: "What should he take instead of the lift?" }, a: { de: "Die Treppe.", ar: "الدرج.", fr: "L'escalier.", en: "The stairs." } },
    ],
    speaking: [
      { de: "Geben Sie einem Freund drei Ratschläge mit „sollte“.", ar: "قدّم لصديق ثلاث نصائح بـ «sollte».", fr: "Donnez trois conseils à un ami avec « sollte ».", en: "Give a friend three pieces of advice with “sollte”." },
      { de: "Sagen Sie, wie oft Sie Sport machen.", ar: "قل كم مرّة تمارس الرياضة.", fr: "Dites à quelle fréquence vous faites du sport.", en: "Say how often you do sport." },
    ],
  },
  lesenSchreiben: {
    text: "Viele Menschen sitzen heute zu viel und bewegen sich zu wenig. Das ist nicht gut für die Gesundheit. Experten sagen: Man sollte sich jeden Tag mindestens 30 Minuten bewegen. Du musst nicht gleich einen Marathon laufen! Geh öfter zu Fuß, nimm die Treppe und trink mehr Wasser. Wer regelmäßig Sport macht – zum Beispiel zwei- oder dreimal pro Woche –, fühlt sich fitter und schläft besser. Wichtig ist auch, sich zu entspannen. Zu viel Stress macht krank. Also: mehr Bewegung, weniger Stress!",
    textTr: {
      ar: "كثير من الناس اليوم يجلسون كثيراً ويتحرّكون قليلاً. هذا ليس جيّداً للصحّة. يقول الخبراء: ينبغي أن يتحرّك المرء كلّ يوم 30 دقيقة على الأقلّ. لست مضطرّاً لأن تركض ماراثوناً فوراً! امشِ أكثر، استعمل الدرج واشرب ماءً أكثر. من يمارس الرياضة بانتظام — مثلاً مرّتين أو ثلاث مرّات أسبوعياً — يشعر بلياقة أكبر وينام أفضل. من المهمّ أيضاً أن يسترخي المرء. التوتّر الكثير يُمرِض. إذن: حركة أكثر، توتّر أقلّ!",
      fr: "Beaucoup de gens restent aujourd'hui trop assis et bougent trop peu. Ce n'est pas bon pour la santé. Les experts disent : on devrait bouger au moins 30 minutes chaque jour. Pas besoin de courir un marathon tout de suite ! Marche plus souvent, prends l'escalier et bois plus d'eau. Celui qui fait du sport régulièrement – par exemple deux ou trois fois par semaine – se sent plus en forme et dort mieux. Il est aussi important de se détendre. Trop de stress rend malade. Donc : plus de mouvement, moins de stress !",
      en: "Many people today sit too much and move too little. That's not good for your health. Experts say: you should move at least 30 minutes every day. You don't have to run a marathon straight away! Walk more often, take the stairs and drink more water. Those who do sport regularly – for example two or three times a week – feel fitter and sleep better. It's also important to relax. Too much stress makes you ill. So: more exercise, less stress!",
    },
    questions: [
      { q: { de: "Wie viel sollte man sich täglich bewegen?", ar: "كم ينبغي أن يتحرّك المرء يومياً؟", fr: "Combien devrait-on bouger chaque jour ?", en: "How much should you move daily?" }, a: { de: "Mindestens 30 Minuten.", ar: "30 دقيقة على الأقلّ.", fr: "Au moins 30 minutes.", en: "At least 30 minutes." } },
      { q: { de: "Was macht laut Text krank?", ar: "ما الذي يُمرِض حسب النصّ؟", fr: "Qu'est-ce qui rend malade selon le texte ?", en: "What makes you ill according to the text?" }, a: { de: "Zu viel Stress.", ar: "التوتّر الكثير.", fr: "Trop de stress.", en: "Too much stress." } },
    ],
    writingPrompt: { ar: "اكتب 5 نصائح صحّية لصديق (sollte + mehr/weniger/öfter + التكرار).", fr: "Écrivez 5 conseils santé à un ami (sollte + mehr/weniger/öfter + fréquence).", en: "Write 5 health tips for a friend (sollte + mehr/weniger/öfter + frequency)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الحديث عن الرياضة والصحّة، وتقديم النصائح بـ sollte، والزيادة بالمقارنة، والتعبير عن التكرار.",
      fr: "Vous avez appris à parler de sport et de santé, à conseiller avec sollte, à augmenter avec le comparatif et à exprimer la fréquence.",
      en: "You learned to talk about sport and health, give advice with sollte, increase with the comparative, and express frequency.",
    },
    vocab: ["der Sport / das Fitnessstudio / das Training", "die Gesundheit / die Bewegung / der Muskel", "trainieren / laufen / schwimmen / sich bewegen", "gesund / fit / regelmäßig", "sollte / mehr / öfter / weniger"],
    grammar: [
      { ar: "sollte (نصيحة) + المصدر في النهاية", fr: "sollte (conseil) + infinitif en fin", en: "sollte (advice) + infinitive at the end" },
      { ar: "الزيادة: mehr / öfter / besser / weniger", fr: "augmentation : mehr / öfter / besser / weniger", en: "increase: mehr / öfter / besser / weniger" },
      { ar: "التكرار: …mal pro Woche / oft / selten", fr: "fréquence : …mal pro Woche / oft / selten", en: "frequency: …mal pro Woche / oft / selten" },
    ],
    expressions: ["Du solltest mehr trainieren.", "Wie oft machst du Sport?", "… einmal pro Woche."],
  },
  wiederholung: {
    overview: {
      ar: "راجع sollte والمقارنة والتكرار، وتدرّب على إعطاء نصائح صحّية.",
      fr: "Révisez sollte, le comparatif et la fréquence ; donnez des conseils santé.",
      en: "Review sollte, the comparative and frequency; give health advice.",
    },
    points: [
      { de: "Du solltest mehr trainieren.", ar: "نصيحة بالمصدر.", fr: "conseil + infinitif.", en: "advice + infinitive." },
      { de: "mehr / weniger / öfter / besser", ar: "صيغ الزيادة.", fr: "formes d'augmentation.", en: "increase forms." },
      { de: "dreimal pro Woche", ar: "تعبير التكرار.", fr: "expression de fréquence.", en: "frequency expression." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "صرّف sollte لـ du.", fr: "Conjuguez sollte pour du.", en: "Conjugate sollte for du." }, question: "Du ___ mehr trainieren.", options: ["solltest", "sollst", "sollte"], correct: 0 },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر مكان المصدر بعد sollte.", fr: "Choisissez la place de l'infinitif après sollte.", en: "Choose the infinitive placement after sollte." }, question: "richtig:", options: ["Du solltest mehr Wasser trinken.", "Du solltest mehr Wasser trinkst.", "Du solltest trinken mehr Wasser."], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق صيغة الزيادة مع ترجمتها.", fr: "Associez la forme à sa traduction.", en: "Match the form to its translation." },
      pairs: [
        { de: "mehr", tr: { ar: "أكثر", fr: "plus", en: "more" } },
        { de: "weniger", tr: { ar: "أقلّ", fr: "moins", en: "less" } },
        { de: "öfter", tr: { ar: "أكثر تكراراً", fr: "plus souvent", en: "more often" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل تعبير التكرار (3 مرّات أسبوعياً).", fr: "Complétez la fréquence (3 fois par semaine).", en: "Fill in the frequency (3 times a week)." }, question: "Ich trainiere dreimal ___ Woche.", answer: "pro" },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "صرّف sollte لـ wir.", fr: "Conjuguez sollte pour wir.", en: "Conjugate sollte for wir." }, question: "Wir ___ regelmäßig Sport machen.", answer: "sollten" },
    { id: "t2", type: "mcq", prompt: { ar: "اختر النصيحة الصحيحة.", fr: "Choisissez le bon conseil.", en: "Choose the correct advice." }, question: "richtig:", options: ["Du solltest weniger Kaffee trinken.", "Du solltest weniger Kaffee trinkst.", "Du sollst weniger trinken Kaffee."], correct: 0 },
    { id: "t3", type: "mcq", prompt: { ar: "ما معنى «sich bewegen»؟", fr: "Que signifie « sich bewegen » ?", en: "What does “sich bewegen” mean?" }, question: "sich bewegen", options: ["يتحرّك / bouger / to move", "يسترخي / se détendre / to relax", "ينام / dormir / to sleep"], correct: 0 },
    { id: "t4", type: "fill", prompt: { ar: "أكمل المقارنة من «oft».", fr: "Comparatif de « oft ».", en: "Comparative of “oft”." }, question: "Geh ___ spazieren! (oft)", answer: "öfter" },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «die Gesundheit»؟", fr: "Que signifie « die Gesundheit » ?", en: "What does “die Gesundheit” mean?" }, question: "die Gesundheit", options: ["الصحّة / la santé / health", "التدريب / l'entraînement / training", "العضلة / le muscle / the muscle"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.1 · Lektion 07 — „Super, dass es da auch Pizza gibt!“              */
/* (Imbiss & Lieferservice) · Grammatik: dass-Satz · es gibt · Mengen      */
/* ===================================================================== */

const L07: LessonContent = {
  lernziele: [
    { ar: "الطلب من مطعم وجبات سريعة أو خدمة توصيل.", fr: "Commander dans un snack ou un service de livraison.", en: "Order from a snack bar or delivery service." },
    { ar: "استعمال جملة dass (الفعل في النهاية).", fr: "Utiliser la subordonnée dass (verbe en fin).", en: "Use the dass-clause (verb at the end)." },
    { ar: "استعمال es gibt + Akkusativ.", fr: "Utiliser es gibt + accusatif.", en: "Use es gibt + accusative." },
    { ar: "التعبير عن الكمّيات والطلبات.", fr: "Exprimer les quantités et les commandes.", en: "Express quantities and orders." },
  ],
  wortschatz: [
    { de: "Imbiss", article: "der", plural: "Imbisse", tr: { ar: "كشك الوجبات السريعة", fr: "le snack / la buvette", en: "the snack bar" }, example: { de: "Am Imbiss gibt es Pommes.", ar: "في الكشك توجد بطاطا مقلية.", fr: "Au snack, il y a des frites.", en: "There are fries at the snack bar." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Lieferservice", article: "der", plural: "Lieferservices", tr: { ar: "خدمة التوصيل", fr: "le service de livraison", en: "the delivery service" }, example: { de: "Wir bestellen beim Lieferservice.", ar: "نطلب من خدمة التوصيل.", fr: "Nous commandons au service de livraison.", en: "We order from the delivery service." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Pizza", article: "die", plural: "Pizzen", tr: { ar: "البيتزا", fr: "la pizza", en: "the pizza" }, example: { de: "Ich nehme eine Pizza mit Käse.", ar: "آخذ بيتزا بالجبن.", fr: "Je prends une pizza au fromage.", en: "I'll have a pizza with cheese." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Pommes", article: "die", plural: "Pommes", tr: { ar: "البطاطا المقلية", fr: "les frites", en: "the fries" }, example: { de: "Eine Portion Pommes, bitte.", ar: "حصّة بطاطا مقلية من فضلك.", fr: "Une portion de frites, s'il vous plaît.", en: "A portion of fries, please." }, category: { ar: "اسم (جمع)", fr: "nom (pluriel)", en: "noun (plural)" } },
    { de: "Getränk", article: "das", plural: "Getränke", tr: { ar: "المشروب", fr: "la boisson", en: "the drink" }, example: { de: "Welches Getränk möchten Sie?", ar: "أيّ مشروب تريد؟", fr: "Quelle boisson voulez-vous ?", en: "Which drink would you like?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Portion", article: "die", plural: "Portionen", tr: { ar: "الحصّة", fr: "la portion", en: "the portion" }, example: { de: "Eine große Portion, bitte.", ar: "حصّة كبيرة من فضلك.", fr: "Une grande portion, s'il vous plaît.", en: "A large portion, please." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Speisekarte", article: "die", plural: "Speisekarten", tr: { ar: "قائمة الطعام", fr: "le menu / la carte", en: "the menu" }, example: { de: "Die Speisekarte, bitte.", ar: "قائمة الطعام من فضلك.", fr: "Le menu, s'il vous plaît.", en: "The menu, please." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "bestellen", tr: { ar: "يطلب", fr: "commander", en: "to order" }, example: { de: "Ich bestelle eine Pizza.", ar: "أطلب بيتزا.", fr: "Je commande une pizza.", en: "I'm ordering a pizza." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "liefern", tr: { ar: "يوصّل", fr: "livrer", en: "to deliver" }, example: { de: "Sie liefern bis 23 Uhr.", ar: "يوصّلون حتى الحادية عشرة ليلاً.", fr: "Ils livrent jusqu'à 23 heures.", en: "They deliver until 11 p.m." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "schmecken", tr: { ar: "يكون طعمه (لذيذاً)", fr: "avoir bon goût / plaire (goût)", en: "to taste (good)" }, example: { de: "Die Pizza schmeckt super.", ar: "طعم البيتزا رائع.", fr: "La pizza a très bon goût.", en: "The pizza tastes great." }, category: { ar: "فعل + Dativ", fr: "verbe + datif", en: "verb + dative" } },
    { de: "mitnehmen", tr: { ar: "يأخذ معه (طلب خارجي)", fr: "emporter", en: "to take away" }, example: { de: "Zum Mitnehmen, bitte.", ar: "للأخذ معي من فضلك.", fr: "À emporter, s'il vous plaît.", en: "To take away, please." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "der Käse", tr: { ar: "الجبن", fr: "le fromage", en: "the cheese" }, example: { de: "Eine Pizza mit viel Käse.", ar: "بيتزا بجبن كثير.", fr: "Une pizza avec beaucoup de fromage.", en: "A pizza with lots of cheese." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "scharf", tr: { ar: "حارّ (توابل)", fr: "épicé / piquant", en: "spicy" }, example: { de: "Ich mag es scharf.", ar: "أحبّه حارّاً.", fr: "J'aime quand c'est épicé.", en: "I like it spicy." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "lecker", tr: { ar: "لذيذ", fr: "délicieux", en: "delicious" }, example: { de: "Das Essen war lecker.", ar: "كان الطعام لذيذاً.", fr: "Le repas était délicieux.", en: "The food was delicious." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "die Rechnung", tr: { ar: "الفاتورة / الحساب", fr: "l'addition", en: "the bill" }, example: { de: "Die Rechnung, bitte.", ar: "الحساب من فضلك.", fr: "L'addition, s'il vous plaît.", en: "The bill, please." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "die Lieferung", tr: { ar: "التوصيل / الطلبية", fr: "la livraison", en: "the delivery" }, example: { de: "Die Lieferung dauert 30 Minuten.", ar: "يستغرق التوصيل 30 دقيقة.", fr: "La livraison prend 30 minutes.", en: "The delivery takes 30 minutes." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "dass", tr: { ar: "أنّ (أداة ربط)", fr: "que (conjonction)", en: "that (conjunction)" }, example: { de: "Super, dass es Pizza gibt!", ar: "رائع أنّ هناك بيتزا!", fr: "Super qu'il y ait de la pizza !", en: "Great that there's pizza!" }, category: { ar: "أداة ربط", fr: "conjonction", en: "conjunction" } },
    { de: "bar", tr: { ar: "نقداً", fr: "en espèces", en: "in cash" }, example: { de: "Ich zahle bar.", ar: "أدفع نقداً.", fr: "Je paie en espèces.", en: "I'm paying in cash." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "das Trinkgeld", tr: { ar: "البقشيش / الإكرامية", fr: "le pourboire", en: "the tip" }, example: { de: "Der Fahrer bekommt Trinkgeld.", ar: "يحصل السائق على بقشيش.", fr: "Le livreur reçoit un pourboire.", en: "The driver gets a tip." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "satt", tr: { ar: "شبعان", fr: "rassasié", en: "full (not hungry)" }, example: { de: "Ich bin schon satt.", ar: "أنا شبعان بالفعل.", fr: "Je suis déjà rassasié.", en: "I'm already full." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
  ],
  grammatik: [
    {
      title: { ar: "جملة dass (الفعل في النهاية)", fr: "La subordonnée dass (verbe en fin)", en: "The dass-clause (verb at the end)" },
      explanation: {
        ar: "dass (أنّ) تبدأ جملة ثانوية بعد أفعال/تعابير مثل denken, glauben, wissen, finden, es ist gut/super. الفعل المصرَّف يذهب إلى نهاية جملة dass: «Ich glaube, dass die Pizza gut ist».",
        fr: "dass (que) introduit une subordonnée après des verbes/expressions comme denken, glauben, wissen, finden, es ist gut/super. Le verbe conjugué va en fin : « Ich glaube, dass die Pizza gut ist ».",
        en: "dass (that) introduces a subordinate clause after verbs/expressions like denken, glauben, wissen, finden, es ist gut/super. The conjugated verb goes to the end: “Ich glaube, dass die Pizza gut ist”.",
      },
      table: {
        headers: ["Hauptsatz", "dass-Satz (Verb am Ende)"],
        rows: [
          ["Super,", "dass es da auch Pizza gibt."],
          ["Ich glaube,", "dass der Imbiss noch offen ist."],
          ["Ich finde,", "dass die Lieferung zu lange dauert."],
        ],
      },
      examples: [
        { de: "Ich finde gut, dass sie bis spät liefern.", ar: "أجد جيّداً أنّهم يوصّلون حتى وقت متأخّر.", fr: "Je trouve bien qu'ils livrent tard.", en: "I think it's good that they deliver until late." },
        { de: "Es ist schade, dass es keine Pommes mehr gibt.", ar: "من المؤسف أنّه لم تعد هناك بطاطا مقلية.", fr: "C'est dommage qu'il n'y ait plus de frites.", en: "It's a pity that there are no more fries." },
      ],
      mistakes: [
        { wrong: "Ich glaube, dass die Pizza ist gut.", right: "Ich glaube, dass die Pizza gut ist.", note: { ar: "في جملة dass الفعل في النهاية.", fr: "Dans la subordonnée dass, le verbe en fin.", en: "In the dass-clause the verb goes last." } },
      ],
    },
    {
      title: { ar: "es gibt + Akkusativ", fr: "es gibt + accusatif", en: "es gibt + accusative" },
      explanation: {
        ar: "«es gibt» (يوجد/هناك) يأخذ دائماً Akkusativ: «Es gibt einen Imbiss / eine Pizza / ein Getränk». السؤال: «Was gibt es …?». ثابت في المفرد es gibt مهما كان العدد.",
        fr: "« es gibt » (il y a) régit toujours l'accusatif : « Es gibt einen Imbiss / eine Pizza / ein Getränk ». Question : « Was gibt es … ? ». Toujours au singulier, quel que soit le nombre.",
        en: "“es gibt” (there is/are) always takes the accusative: “Es gibt einen Imbiss / eine Pizza / ein Getränk”. Question: “Was gibt es …?”. Always singular es gibt, regardless of number.",
      },
      examples: [
        { de: "Gibt es hier einen Lieferservice?", ar: "هل توجد هنا خدمة توصيل؟", fr: "Y a-t-il un service de livraison ici ?", en: "Is there a delivery service here?" },
        { de: "Es gibt heute keine scharfe Pizza.", ar: "لا توجد اليوم بيتزا حارّة.", fr: "Il n'y a pas de pizza épicée aujourd'hui.", en: "There's no spicy pizza today." },
      ],
      mistakes: [
        { wrong: "Es gibt ein Imbiss dort.", right: "Es gibt einen Imbiss dort.", note: { ar: "المذكّر في Akkusativ: einen.", fr: "Masculin à l'accusatif : einen.", en: "Masculine accusative: einen." } },
      ],
    },
    {
      title: { ar: "الكمّيات والطلب", fr: "Quantités et commande", en: "Quantities and ordering" },
      explanation: {
        ar: "للطلب نقول «Ich nehme / Ich möchte / Für mich …» + العدد والكمّية: eine Portion Pommes، zwei Pizzen، ein Glas Cola. وللوزن/الكمّية: ein Stück، eine Flasche، 200 Gramm.",
        fr: "Pour commander : « Ich nehme / Ich möchte / Für mich … » + quantité : eine Portion Pommes, zwei Pizzen, ein Glas Cola. Pour poids/quantité : ein Stück, eine Flasche, 200 Gramm.",
        en: "To order: “Ich nehme / Ich möchte / Für mich …” + quantity: eine Portion Pommes, zwei Pizzen, ein Glas Cola. For amount: ein Stück, eine Flasche, 200 Gramm.",
      },
      examples: [
        { de: "Ich nehme eine Pizza und ein Glas Cola.", ar: "آخذ بيتزا وكوب كولا.", fr: "Je prends une pizza et un verre de cola.", en: "I'll have a pizza and a glass of cola." },
        { de: "Für mich eine große Portion Pommes, bitte.", ar: "لي حصّة بطاطا كبيرة من فضلك.", fr: "Pour moi une grande portion de frites, s'il vous plaît.", en: "For me a large portion of fries, please." },
      ],
    },
  ],
  redemittel: [
    { de: "Ich hätte gern … / Ich nehme …", tr: { ar: "أريد … / آخذ …", fr: "Je voudrais … / Je prends …", en: "I'd like … / I'll have …" } },
    { de: "Gibt es (hier) …?", tr: { ar: "هل يوجد (هنا) …؟", fr: "Y a-t-il (ici) … ?", en: "Is there …?" } },
    { de: "Zum Mitnehmen oder zum Hieressen?", tr: { ar: "للأخذ أم لتناوله هنا؟", fr: "À emporter ou sur place ?", en: "To take away or to eat in?" } },
    { de: "Was kostet …? / Die Rechnung, bitte.", tr: { ar: "كم ثمن …؟ / الحساب من فضلك.", fr: "Combien coûte … ? / L'addition, s'il vous plaît.", en: "How much is …? / The bill, please." } },
    { de: "Ich finde (super), dass …", tr: { ar: "أجد (رائعاً) أنّ …", fr: "Je trouve (super) que …", en: "I think (it's great) that …" } },
    { de: "Das schmeckt (mir) lecker.", tr: { ar: "طعمه لذيذ (بالنسبة لي).", fr: "C'est délicieux (pour moi).", en: "That tastes delicious (to me)." } },
  ],
  dialog: [
    { speaker: "Verkäufer", de: "Guten Tag! Was darf es sein?", tr: { ar: "مرحباً! ماذا تريد؟", fr: "Bonjour ! Ce sera quoi ?", en: "Hello! What can I get you?" } },
    { speaker: "Kundin", de: "Super, dass es da auch Pizza gibt! Ich nehme eine mit Käse.", tr: { ar: "رائع أنّ هناك بيتزا أيضاً! آخذ واحدة بالجبن.", fr: "Super qu'il y ait aussi de la pizza ! Je prends une au fromage.", en: "Great that there's pizza too! I'll have one with cheese." } },
    { speaker: "Verkäufer", de: "Gern. Scharf oder normal?", tr: { ar: "بكلّ سرور. حارّة أم عادية؟", fr: "Volontiers. Épicée ou normale ?", en: "Sure. Spicy or normal?" } },
    { speaker: "Kundin", de: "Normal, bitte. Und eine kleine Portion Pommes dazu.", tr: { ar: "عادية من فضلك. وحصّة بطاطا صغيرة معها.", fr: "Normale, s'il vous plaît. Et une petite portion de frites avec.", en: "Normal, please. And a small portion of fries with it." } },
    { speaker: "Verkäufer", de: "Zum Mitnehmen oder zum Hieressen?", tr: { ar: "للأخذ أم لتناولها هنا؟", fr: "À emporter ou sur place ?", en: "To take away or to eat in?" } },
    { speaker: "Kundin", de: "Zum Mitnehmen. Was macht das zusammen?", tr: { ar: "للأخذ. كم المجموع؟", fr: "À emporter. Ça fait combien en tout ?", en: "To take away. How much is that altogether?" } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Telefon", de: "Pizza-Express, guten Abend!", tr: { ar: "بيتزا إكسبريس، مساء الخير!", fr: "Pizza-Express, bonsoir !", en: "Pizza Express, good evening!" } },
      { speaker: "Kunde", de: "Guten Abend. Liefern Sie noch? Ich möchte zwei Pizzen bestellen.", tr: { ar: "مساء الخير. هل ما زلتم توصّلون؟ أريد طلب بيتزتين.", fr: "Bonsoir. Livrez-vous encore ? Je voudrais commander deux pizzas.", en: "Good evening. Are you still delivering? I'd like to order two pizzas." } },
      { speaker: "Telefon", de: "Ja, wir liefern bis 23 Uhr. Die Lieferung dauert etwa 30 Minuten.", tr: { ar: "نعم، نوصّل حتى الحادية عشرة. يستغرق التوصيل نحو 30 دقيقة.", fr: "Oui, nous livrons jusqu'à 23 h. La livraison prend environ 30 minutes.", en: "Yes, we deliver until 11 p.m. Delivery takes about 30 minutes." } },
      { speaker: "Kunde", de: "Super, dass es so schnell geht. Ich zahle bar.", tr: { ar: "رائع أنّه سريع هكذا. سأدفع نقداً.", fr: "Super que ce soit si rapide. Je paie en espèces.", en: "Great that it's so fast. I'll pay cash." } },
    ],
    questions: [
      { q: { de: "Bis wann liefert Pizza-Express?", ar: "حتى متى يوصّل بيتزا إكسبريس؟", fr: "Jusqu'à quand livre Pizza-Express ?", en: "Until when does Pizza Express deliver?" }, a: { de: "Bis 23 Uhr.", ar: "حتى الحادية عشرة ليلاً.", fr: "Jusqu'à 23 h.", en: "Until 11 p.m." } },
      { q: { de: "Wie zahlt der Kunde?", ar: "كيف يدفع الزبون؟", fr: "Comment le client paie-t-il ?", en: "How does the customer pay?" }, a: { de: "Bar.", ar: "نقداً.", fr: "En espèces.", en: "In cash." } },
    ],
    speaking: [
      { de: "Bestellen Sie ein Essen (Ich nehme … / Gibt es …?).", ar: "اطلب طعاماً (Ich nehme … / Gibt es …?).", fr: "Commandez un plat (Ich nehme … / Gibt es … ?).", en: "Order a meal (Ich nehme … / Gibt es …?)." },
      { de: "Sagen Sie Ihre Meinung mit „Ich finde, dass …“.", ar: "قل رأيك بـ «Ich finde, dass …».", fr: "Donnez votre avis avec « Ich finde, dass … ».", en: "Give your opinion with “Ich finde, dass …”." },
    ],
  },
  lesenSchreiben: {
    text: "Am Abend haben wir keine Lust zu kochen. Zum Glück gibt es in unserer Straße einen guten Lieferservice. Ich finde super, dass er bis spät am Abend liefert. Gestern haben wir zwei Pizzen und eine Portion Pommes bestellt. Die Lieferung hat nur 25 Minuten gedauert. Das Essen war warm und sehr lecker. Mein Bruder meint, dass die Pizza dort besser schmeckt als im Restaurant. Nur eins ist schade: dass die Lieferung manchmal etwas teuer ist. Aber dafür müssen wir nicht aus dem Haus.",
    textTr: {
      ar: "في المساء لا نرغب في الطبخ. لحسن الحظّ توجد في شارعنا خدمة توصيل جيّدة. أجد رائعاً أنّها توصّل حتى وقت متأخّر من المساء. أمس طلبنا بيتزتين وحصّة بطاطا مقلية. استغرق التوصيل 25 دقيقة فقط. كان الطعام دافئاً ولذيذاً جدّاً. يرى أخي أنّ طعم البيتزا هناك أفضل من المطعم. شيء واحد فقط مؤسف: أنّ التوصيل أحياناً غالٍ قليلاً. لكن في المقابل لسنا مضطرّين للخروج من البيت.",
      fr: "Le soir, nous n'avons pas envie de cuisiner. Heureusement, il y a un bon service de livraison dans notre rue. Je trouve super qu'il livre tard le soir. Hier, nous avons commandé deux pizzas et une portion de frites. La livraison n'a duré que 25 minutes. Le repas était chaud et très délicieux. Mon frère pense que la pizza y a meilleur goût qu'au restaurant. Une seule chose est dommage : que la livraison soit parfois un peu chère. Mais en échange, nous n'avons pas à sortir de la maison.",
      en: "In the evening we don't feel like cooking. Luckily there's a good delivery service on our street. I think it's great that it delivers until late in the evening. Yesterday we ordered two pizzas and a portion of fries. The delivery only took 25 minutes. The food was warm and very delicious. My brother thinks that the pizza there tastes better than in the restaurant. Only one thing is a pity: that the delivery is sometimes a bit expensive. But in return we don't have to leave the house.",
    },
    questions: [
      { q: { de: "Warum findet der Autor den Lieferservice super?", ar: "لماذا يجد الكاتب خدمة التوصيل رائعة؟", fr: "Pourquoi l'auteur trouve-t-il le service super ?", en: "Why does the author think the service is great?" }, a: { de: "Dass er bis spät liefert.", ar: "لأنّها توصّل حتى وقت متأخّر.", fr: "Qu'il livre tard.", en: "That it delivers until late." } },
      { q: { de: "Was ist schade?", ar: "ما المؤسف؟", fr: "Qu'est-ce qui est dommage ?", en: "What's a pity?" }, a: { de: "Dass die Lieferung manchmal teuer ist.", ar: "أنّ التوصيل أحياناً غالٍ.", fr: "Que la livraison soit parfois chère.", en: "That the delivery is sometimes expensive." } },
    ],
    writingPrompt: { ar: "اكتب عن طلب طعام لديك (Ich nehme / es gibt + dass لرأيك).", fr: "Écrivez sur une commande de repas (Ich nehme / es gibt + dass pour votre avis).", en: "Write about a food order (Ich nehme / es gibt + dass for your opinion)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الطلب من الوجبات السريعة/التوصيل، وجملة dass، وes gibt + Akkusativ، والكمّيات.",
      fr: "Vous avez appris à commander (snack/livraison), la subordonnée dass, es gibt + accusatif et les quantités.",
      en: "You learned to order (snack/delivery), the dass-clause, es gibt + accusative and quantities.",
    },
    vocab: ["der Imbiss / der Lieferservice / die Speisekarte", "die Pizza / die Pommes / das Getränk / die Portion", "bestellen / liefern / schmecken / mitnehmen", "lecker / scharf / satt", "dass / es gibt"],
    grammar: [
      { ar: "جملة dass: الفعل في النهاية", fr: "subordonnée dass : verbe en fin", en: "dass-clause: verb at the end" },
      { ar: "es gibt + Akkusativ (ثابت)", fr: "es gibt + accusatif (invariable)", en: "es gibt + accusative (fixed)" },
      { ar: "الكمّيات: eine Portion / ein Glas / zwei Pizzen", fr: "quantités : eine Portion / ein Glas / zwei Pizzen", en: "quantities: eine Portion / ein Glas / zwei Pizzen" },
    ],
    expressions: ["Super, dass es … gibt!", "Gibt es hier …?", "Zum Mitnehmen, bitte."],
  },
  wiederholung: {
    overview: {
      ar: "راجع dass وes gibt والكمّيات، وتدرّب على حوار طلب طعام.",
      fr: "Révisez dass, es gibt et les quantités ; jouez une commande de repas.",
      en: "Review dass, es gibt and quantities; role-play ordering food.",
    },
    points: [
      { de: "Ich glaube, dass es gut ist.", ar: "dass + الفعل في النهاية.", fr: "dass + verbe en fin.", en: "dass + verb at the end." },
      { de: "Es gibt einen Imbiss.", ar: "es gibt + Akkusativ.", fr: "es gibt + accusatif.", en: "es gibt + accusative." },
      { de: "eine Portion Pommes", ar: "تعبير الكمّية.", fr: "expression de quantité.", en: "quantity expression." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "أكمل جملة dass (الفعل في النهاية).", fr: "Complétez la subordonnée dass.", en: "Complete the dass-clause." }, question: "Ich finde gut, dass sie bis spät ___.", options: ["liefern", "liefern sie", "zu liefern"], correct: 0 },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر الحالة بعد es gibt (مذكّر).", fr: "Choisissez le cas après es gibt (masc.).", en: "Choose the case after es gibt (masc.)." }, question: "Es gibt ___ Imbiss an der Ecke.", options: ["einen", "ein", "einem"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الكلمة مع ترجمتها.", fr: "Associez le mot à sa traduction.", en: "Match the word to its translation." },
      pairs: [
        { de: "der Lieferservice", tr: { ar: "خدمة التوصيل", fr: "le service de livraison", en: "the delivery service" } },
        { de: "die Portion", tr: { ar: "الحصّة", fr: "la portion", en: "the portion" } },
        { de: "die Rechnung", tr: { ar: "الحساب", fr: "l'addition", en: "the bill" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل أداة الربط «أنّ».", fr: "Complétez la conjonction « que ».", en: "Fill in the conjunction “that”." }, question: "Super, ___ es hier Pizza gibt!", answer: "dass" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر ترتيب جملة dass الصحيح.", fr: "Choisissez le bon ordre de la subordonnée dass.", en: "Choose the correct dass order." }, question: "richtig:", options: ["Ich glaube, dass die Pizza gut ist.", "Ich glaube, dass die Pizza ist gut.", "Ich glaube, dass ist die Pizza gut."], correct: 0 },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الحالة الصحيحة بعد es gibt.", fr: "Choisissez le bon cas après es gibt.", en: "Choose the correct case after es gibt." }, question: "Gibt es hier ___ Lieferservice?", options: ["einen", "ein", "der"], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "أكمل تعبير «للأخذ معي».", fr: "Complétez « à emporter ».", en: "Fill in “to take away”." }, question: "Zum ___, bitte. (mitnehmen)", answer: "Mitnehmen" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «lecker»؟", fr: "Que signifie « lecker » ?", en: "What does “lecker” mean?" }, question: "lecker", options: ["لذيذ / délicieux / delicious", "حارّ / épicé / spicy", "شبعان / rassasié / full"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «bestellen»؟", fr: "Que signifie « bestellen » ?", en: "What does “bestellen” mean?" }, question: "bestellen", options: ["يطلب / commander / to order", "يوصّل / livrer / to deliver", "يدفع / payer / to pay"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.1 · Lektion 08 — „Wenn ich tanze, vergesse ich alles!“             */
/* (Beruf – Mittagspause) · Grammatik: wenn-Satz · Nebensatz vorn · Pause   */
/* ===================================================================== */

const L08: LessonContent = {
  lernziele: [
    { ar: "الحديث عن استراحة الغداء والهوايات.", fr: "Parler de la pause déjeuner et des loisirs.", en: "Talk about the lunch break and hobbies." },
    { ar: "استعمال جملة wenn (شرط/تكرار؛ الفعل في النهاية).", fr: "Utiliser la subordonnée wenn (condition/répétition ; verbe en fin).", en: "Use the wenn-clause (condition/repetition; verb at the end)." },
    { ar: "تقديم الجملة الثانوية (الفعل-الفاصلة-الفعل).", fr: "Antéposer la subordonnée (verbe-virgule-verbe).", en: "Front the subordinate clause (verb-comma-verb)." },
    { ar: "التعبير عن المشاعر أثناء النشاطات.", fr: "Exprimer les émotions pendant les activités.", en: "Express feelings during activities." },
  ],
  wortschatz: [
    { de: "Mittagspause", article: "die", plural: "Mittagspausen", tr: { ar: "استراحة الغداء", fr: "la pause déjeuner", en: "the lunch break" }, example: { de: "In der Mittagspause gehe ich spazieren.", ar: "في استراحة الغداء أذهب للتنزّه.", fr: "Pendant la pause déjeuner, je me promène.", en: "During the lunch break I go for a walk." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Hobby", article: "das", plural: "Hobbys", tr: { ar: "الهواية", fr: "le loisir / hobby", en: "the hobby" }, example: { de: "Tanzen ist mein Hobby.", ar: "الرقص هوايتي.", fr: "Danser est mon hobby.", en: "Dancing is my hobby." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Freizeit", article: "die", plural: "—", tr: { ar: "وقت الفراغ", fr: "le temps libre", en: "free time" }, example: { de: "In meiner Freizeit lese ich gern.", ar: "في وقت فراغي أحبّ القراءة.", fr: "Pendant mon temps libre, j'aime lire.", en: "In my free time I like reading." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Musik", article: "die", plural: "—", tr: { ar: "الموسيقى", fr: "la musique", en: "music" }, example: { de: "Ich höre gern Musik.", ar: "أحبّ الاستماع إلى الموسيقى.", fr: "J'aime écouter de la musique.", en: "I like listening to music." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "tanzen", tr: { ar: "يرقص", fr: "danser", en: "to dance" }, example: { de: "Wenn ich tanze, vergesse ich alles.", ar: "عندما أرقص أنسى كلّ شيء.", fr: "Quand je danse, j'oublie tout.", en: "When I dance, I forget everything." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "vergessen", tr: { ar: "ينسى", fr: "oublier", en: "to forget" }, example: { de: "Ich vergesse den Stress.", ar: "أنسى التوتّر.", fr: "J'oublie le stress.", en: "I forget the stress." }, category: { ar: "فعل قويّ", fr: "verbe fort", en: "strong verb" } },
    { de: "sich erholen", tr: { ar: "يستعيد نشاطه / يرتاح", fr: "se reposer / récupérer", en: "to recover / rest" }, example: { de: "In der Pause erhole ich mich.", ar: "في الاستراحة أرتاح.", fr: "Pendant la pause, je récupère.", en: "During the break I recover." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "spazieren gehen", tr: { ar: "يذهب للتنزّه", fr: "se promener", en: "to go for a walk" }, example: { de: "Ich gehe in der Pause spazieren.", ar: "أذهب في الاستراحة للتنزّه.", fr: "Je me promène pendant la pause.", en: "I go for a walk during the break." }, category: { ar: "تعبير فعلي", fr: "locution verbale", en: "verb phrase" } },
    { de: "der Kollege", tr: { ar: "الزميل", fr: "le collègue", en: "the colleague" }, example: { de: "Ich esse mit Kollegen.", ar: "آكل مع الزملاء.", fr: "Je mange avec des collègues.", en: "I eat with colleagues." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "die Kantine", tr: { ar: "المقصف / الكافتيريا", fr: "la cantine", en: "the canteen" }, example: { de: "Wir essen in der Kantine.", ar: "نأكل في المقصف.", fr: "Nous mangeons à la cantine.", en: "We eat in the canteen." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "glücklich", tr: { ar: "سعيد", fr: "heureux", en: "happy" }, example: { de: "Beim Tanzen bin ich glücklich.", ar: "عند الرقص أكون سعيداً.", fr: "En dansant, je suis heureux.", en: "When dancing I'm happy." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "müde", tr: { ar: "متعب", fr: "fatigué", en: "tired" }, example: { de: "Nach der Arbeit bin ich müde.", ar: "بعد العمل أكون متعباً.", fr: "Après le travail, je suis fatigué.", en: "After work I'm tired." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "frei haben", tr: { ar: "يكون في عطلة / متفرّغاً", fr: "être en congé / libre", en: "to have time off" }, example: { de: "Am Freitag habe ich frei.", ar: "يوم الجمعة لديّ عطلة.", fr: "Vendredi, je suis en congé.", en: "On Friday I have time off." }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "sich freuen", tr: { ar: "يفرح / يسرّ", fr: "se réjouir", en: "to be glad" }, example: { de: "Ich freue mich auf die Pause.", ar: "أتطلّع بفرح إلى الاستراحة.", fr: "Je me réjouis de la pause.", en: "I'm looking forward to the break." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "der Spaziergang", tr: { ar: "النزهة / المشي", fr: "la promenade", en: "the walk" }, example: { de: "Ein kurzer Spaziergang tut gut.", ar: "نزهة قصيرة تفيد.", fr: "Une courte promenade fait du bien.", en: "A short walk does you good." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "entspannt", tr: { ar: "مسترخٍ / هادئ", fr: "détendu", en: "relaxed" }, example: { de: "Nach der Pause bin ich entspannt.", ar: "بعد الاستراحة أكون مسترخياً.", fr: "Après la pause, je suis détendu.", en: "After the break I'm relaxed." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "wenn", tr: { ar: "عندما / إذا", fr: "quand / si", en: "when / if" }, example: { de: "Wenn ich Musik höre, entspanne ich mich.", ar: "عندما أستمع إلى الموسيقى أسترخي.", fr: "Quand j'écoute de la musique, je me détends.", en: "When I listen to music, I relax." }, category: { ar: "أداة ربط", fr: "conjonction", en: "conjunction" } },
    { de: "das Mittagessen", tr: { ar: "وجبة الغداء", fr: "le déjeuner", en: "lunch" }, example: { de: "Das Mittagessen ist um zwölf.", ar: "الغداء في الثانية عشرة.", fr: "Le déjeuner est à midi.", en: "Lunch is at twelve." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "abschalten", tr: { ar: "يفصل عن العمل / يصفّي ذهنه", fr: "décompresser / déconnecter", en: "to switch off (mentally)" }, example: { de: "In der Pause kann ich abschalten.", ar: "في الاستراحة أستطيع تصفية ذهني.", fr: "Pendant la pause, je peux décompresser.", en: "During the break I can switch off." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
  ],
  grammatik: [
    {
      title: { ar: "جملة wenn (شرط/تكرار، الفعل في النهاية)", fr: "La subordonnée wenn (condition/répétition, verbe en fin)", en: "The wenn-clause (condition/repetition, verb at the end)" },
      explanation: {
        ar: "wenn تعبّر عن شرط أو حدث متكرّر في الحاضر/المستقبل، وتبدأ جملة ثانوية يذهب فيها الفعل إلى النهاية: «Ich bin glücklich, wenn ich tanze». (للماضي الوحيد نستعمل als.)",
        fr: "wenn exprime une condition ou un événement répété au présent/futur ; subordonnée, verbe en fin : « Ich bin glücklich, wenn ich tanze ». (Pour un passé unique : als.)",
        en: "wenn expresses a condition or repeated present/future event; subordinate clause, verb at the end: “Ich bin glücklich, wenn ich tanze”. (For a single past event: als.)",
      },
      table: {
        headers: ["Hauptsatz", "wenn-Satz (Verb am Ende)"],
        rows: [
          ["Ich bin glücklich,", "wenn ich tanze."],
          ["Ich entspanne mich,", "wenn ich Musik höre."],
          ["Wir essen draußen,", "wenn das Wetter schön ist."],
        ],
      },
      examples: [
        { de: "Wenn ich Pause habe, gehe ich spazieren.", ar: "عندما يكون لديّ استراحة أذهب للتنزّه.", fr: "Quand j'ai une pause, je me promène.", en: "When I have a break, I go for a walk." },
        { de: "Ich freue mich, wenn Freitag ist.", ar: "أفرح عندما يكون يوم الجمعة.", fr: "Je suis content quand c'est vendredi.", en: "I'm happy when it's Friday." },
      ],
      mistakes: [
        { wrong: "…, wenn ich tanze alles vergesse.", right: "…, wenn ich tanze.", note: { ar: "في جملة wenn فعل واحد مصرَّف في النهاية.", fr: "Dans la subordonnée wenn, le verbe conjugué en fin.", en: "In the wenn-clause the finite verb goes last." } },
      ],
    },
    {
      title: { ar: "تقديم الجملة الثانوية: الفعل-الفاصلة-الفعل", fr: "Antéposer la subordonnée : verbe-virgule-verbe", en: "Fronting the subordinate clause: verb-comma-verb" },
      explanation: {
        ar: "إذا بدأت الجملة بجملة wenn، تُعدّ الجملة الثانوية «العنصر الأوّل»، فيأتي فعل الجملة الرئيسية مباشرةً بعد الفاصلة: «Wenn ich tanze, vergesse ich alles». يلتقي فعلان حول الفاصلة (…tanze, vergesse…).",
        fr: "Si la phrase commence par la subordonnée wenn, celle-ci est le « premier élément » : le verbe de la principale suit directement la virgule : « Wenn ich tanze, vergesse ich alles ». Deux verbes se rencontrent autour de la virgule.",
        en: "If the sentence starts with the wenn-clause, that clause is the “first element”: the main-clause verb comes right after the comma: “Wenn ich tanze, vergesse ich alles”. Two verbs meet around the comma.",
      },
      examples: [
        { de: "Wenn das Wetter schön ist, essen wir draußen.", ar: "إذا كان الطقس جميلاً أكلنا في الخارج.", fr: "Quand il fait beau, nous mangeons dehors.", en: "When the weather is nice, we eat outside." },
        { de: "Wenn ich müde bin, trinke ich einen Kaffee.", ar: "عندما أكون متعباً أشرب قهوة.", fr: "Quand je suis fatigué, je bois un café.", en: "When I'm tired, I drink a coffee." },
      ],
      mistakes: [
        { wrong: "Wenn ich tanze, ich vergesse alles.", right: "Wenn ich tanze, vergesse ich alles.", note: { ar: "بعد جملة wenn يأتي الفعل مباشرةً (قلب).", fr: "Après la subordonnée wenn, le verbe suit directement.", en: "After the fronted wenn-clause the verb comes first." } },
      ],
    },
    {
      title: { ar: "أفعال انعكاسية للمشاعر والراحة", fr: "Verbes pronominaux : émotions et repos", en: "Reflexive verbs: feelings and rest" },
      explanation: {
        ar: "كثير من أفعال المشاعر/الراحة انعكاسية مع ضمير Akkusativ: sich freuen (يفرح)، sich erholen (يرتاح)، sich entspannen (يسترخي). الضمائر: mich, dich, sich, uns, euch, sich. «Ich freue mich».",
        fr: "Beaucoup de verbes d'émotion/repos sont pronominaux avec pronom à l'accusatif : sich freuen, sich erholen, sich entspannen. Pronoms : mich, dich, sich, uns, euch, sich. « Ich freue mich ».",
        en: "Many feeling/rest verbs are reflexive with an accusative pronoun: sich freuen, sich erholen, sich entspannen. Pronouns: mich, dich, sich, uns, euch, sich. “Ich freue mich”.",
      },
      examples: [
        { de: "In der Mittagspause erhole ich mich.", ar: "في استراحة الغداء أرتاح.", fr: "Pendant la pause déjeuner, je récupère.", en: "During the lunch break I recover." },
        { de: "Wir freuen uns auf das Wochenende.", ar: "نتطلّع بفرح إلى نهاية الأسبوع.", fr: "Nous nous réjouissons du week-end.", en: "We're looking forward to the weekend." },
      ],
      mistakes: [
        { wrong: "Ich erhole in der Pause.", right: "Ich erhole mich in der Pause.", note: { ar: "فعل انعكاسي يحتاج ضمير mich.", fr: "Verbe pronominal : il faut mich.", en: "Reflexive verb needs mich." } },
      ],
    },
  ],
  redemittel: [
    { de: "Wenn ich …, (dann) …", tr: { ar: "عندما …، (عندئذٍ) …", fr: "Quand je …, (alors) …", en: "When I …, (then) …" } },
    { de: "In der Mittagspause mache ich …", tr: { ar: "في استراحة الغداء أفعل …", fr: "Pendant la pause déjeuner, je fais …", en: "In the lunch break I do …" } },
    { de: "Das hilft mir, abzuschalten.", tr: { ar: "هذا يساعدني على تصفية ذهني.", fr: "Ça m'aide à décompresser.", en: "That helps me switch off." } },
    { de: "Ich freue mich auf / über …", tr: { ar: "أتطلّع بفرح إلى / أفرح بـ …", fr: "Je me réjouis de / je suis content de …", en: "I look forward to / I'm glad about …" } },
    { de: "Beim … vergesse ich alles.", tr: { ar: "عند … أنسى كلّ شيء.", fr: "En …, j'oublie tout.", en: "While …, I forget everything." } },
    { de: "Was machst du, wenn du Pause hast?", tr: { ar: "ماذا تفعل عندما يكون لديك استراحة؟", fr: "Que fais-tu quand tu as une pause ?", en: "What do you do when you have a break?" } },
  ],
  dialog: [
    { speaker: "Nora", de: "Was machst du eigentlich in der Mittagspause?", tr: { ar: "ماذا تفعلين فعلاً في استراحة الغداء؟", fr: "Que fais-tu au juste pendant la pause déjeuner ?", en: "What do you actually do in your lunch break?" } },
    { speaker: "Sofia", de: "Meistens tanze ich. Wenn ich tanze, vergesse ich alles!", tr: { ar: "غالباً أرقص. عندما أرقص أنسى كلّ شيء!", fr: "La plupart du temps, je danse. Quand je danse, j'oublie tout !", en: "Mostly I dance. When I dance, I forget everything!" } },
    { speaker: "Nora", de: "Wirklich? Mitten am Arbeitstag?", tr: { ar: "حقّاً؟ في منتصف يوم العمل؟", fr: "Vraiment ? En plein milieu de la journée ?", en: "Really? In the middle of the workday?" } },
    { speaker: "Sofia", de: "Ja! Es gibt einen Kurs in der Nähe. Danach bin ich total entspannt.", tr: { ar: "نعم! هناك دورة قريبة. بعدها أكون مسترخية تماماً.", fr: "Oui ! Il y a un cours à côté. Après, je suis totalement détendue.", en: "Yes! There's a class nearby. Afterwards I'm totally relaxed." } },
    { speaker: "Nora", de: "Und wenn du keine Zeit hast?", tr: { ar: "وعندما لا يكون لديك وقت؟", fr: "Et quand tu n'as pas le temps ?", en: "And when you don't have time?" } },
    { speaker: "Sofia", de: "Dann gehe ich spazieren. Hauptsache, ich kann kurz abschalten.", tr: { ar: "عندئذٍ أذهب للتنزّه. المهمّ أن أستطيع تصفية ذهني قليلاً.", fr: "Alors je me promène. L'essentiel, c'est de pouvoir décompresser un peu.", en: "Then I go for a walk. The main thing is I can switch off for a bit." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Reporter", de: "Wie entspannen Sie sich bei der Arbeit?", tr: { ar: "كيف تسترخي أثناء العمل؟", fr: "Comment vous détendez-vous au travail ?", en: "How do you relax at work?" } },
      { speaker: "Herr Ott", de: "Wenn ich eine Pause habe, höre ich Musik. Das hilft mir.", tr: { ar: "عندما يكون لديّ استراحة أستمع إلى الموسيقى. هذا يساعدني.", fr: "Quand j'ai une pause, j'écoute de la musique. Ça m'aide.", en: "When I have a break, I listen to music. That helps me." } },
      { speaker: "Reporter", de: "Und wenn das Wetter schön ist?", tr: { ar: "وعندما يكون الطقس جميلاً؟", fr: "Et quand il fait beau ?", en: "And when the weather is nice?" } },
      { speaker: "Herr Ott", de: "Wenn die Sonne scheint, mache ich einen kurzen Spaziergang im Park.", tr: { ar: "عندما تشرق الشمس أقوم بنزهة قصيرة في الحديقة.", fr: "Quand le soleil brille, je fais une courte promenade dans le parc.", en: "When the sun shines, I take a short walk in the park." } },
    ],
    questions: [
      { q: { de: "Was macht Herr Ott in der Pause?", ar: "ماذا يفعل السيّد أوت في الاستراحة؟", fr: "Que fait M. Ott pendant la pause ?", en: "What does Mr Ott do in the break?" }, a: { de: "Er hört Musik.", ar: "يستمع إلى الموسيقى.", fr: "Il écoute de la musique.", en: "He listens to music." } },
      { q: { de: "Was macht er bei Sonne?", ar: "ماذا يفعل عند الشمس؟", fr: "Que fait-il quand il y a du soleil ?", en: "What does he do when it's sunny?" }, a: { de: "Einen Spaziergang im Park.", ar: "نزهة في الحديقة.", fr: "Une promenade dans le parc.", en: "A walk in the park." } },
    ],
    speaking: [
      { de: "Sagen Sie, was Sie machen, wenn Sie Pause haben.", ar: "قل ماذا تفعل عندما يكون لديك استراحة.", fr: "Dites ce que vous faites quand vous avez une pause.", en: "Say what you do when you have a break." },
      { de: "Bilden Sie Sätze mit vorangestelltem wenn-Satz.", ar: "كوّن جُملاً بجملة wenn مقدَّمة.", fr: "Formez des phrases avec la subordonnée wenn antéposée.", en: "Make sentences with a fronted wenn-clause." },
    ],
  },
  lesenSchreiben: {
    text: "Meine Arbeit im Büro ist oft stressig, deshalb ist die Mittagspause für mich sehr wichtig. Wenn ich Pause habe, mache ich nie weiter am Computer. Stattdessen gehe ich raus. Wenn das Wetter schön ist, mache ich einen Spaziergang im Park. Wenn es regnet, höre ich Musik oder trinke mit Kollegen einen Kaffee in der Kantine. Mein liebstes Hobby ist Tanzen: Wenn ich tanze, vergesse ich alles und bin total glücklich. Nach der Pause fühle ich mich entspannt und kann wieder konzentriert arbeiten.",
    textTr: {
      ar: "عملي في المكتب غالباً مُجهِد، لذلك استراحة الغداء مهمّة جدّاً بالنسبة لي. عندما يكون لديّ استراحة لا أواصل أبداً على الحاسوب. بدلاً من ذلك أخرج. عندما يكون الطقس جميلاً أقوم بنزهة في الحديقة. عندما تُمطر أستمع إلى الموسيقى أو أشرب مع الزملاء قهوة في المقصف. هوايتي المفضّلة هي الرقص: عندما أرقص أنسى كلّ شيء وأكون سعيداً تماماً. بعد الاستراحة أشعر بالاسترخاء وأستطيع العمل بتركيز من جديد.",
      fr: "Mon travail au bureau est souvent stressant, c'est pourquoi la pause déjeuner est très importante pour moi. Quand j'ai une pause, je ne continue jamais sur l'ordinateur. Au lieu de cela, je sors. Quand il fait beau, je me promène dans le parc. Quand il pleut, j'écoute de la musique ou je bois un café avec des collègues à la cantine. Mon hobby préféré, c'est danser : quand je danse, j'oublie tout et je suis totalement heureux. Après la pause, je me sens détendu et je peux de nouveau travailler avec concentration.",
      en: "My office work is often stressful, that's why the lunch break is very important to me. When I have a break, I never keep working on the computer. Instead I go out. When the weather is nice, I take a walk in the park. When it rains, I listen to music or have a coffee with colleagues in the canteen. My favourite hobby is dancing: when I dance, I forget everything and am totally happy. After the break I feel relaxed and can work with concentration again.",
    },
    questions: [
      { q: { de: "Was macht der Autor, wenn es regnet?", ar: "ماذا يفعل الكاتب عندما تُمطر؟", fr: "Que fait l'auteur quand il pleut ?", en: "What does the author do when it rains?" }, a: { de: "Musik hören oder Kaffee trinken.", ar: "يستمع إلى الموسيقى أو يشرب قهوة.", fr: "Écouter de la musique ou boire un café.", en: "Listen to music or drink coffee." } },
      { q: { de: "Wie fühlt er sich beim Tanzen?", ar: "كيف يشعر عند الرقص؟", fr: "Comment se sent-il en dansant ?", en: "How does he feel when dancing?" }, a: { de: "Total glücklich.", ar: "سعيداً تماماً.", fr: "Totalement heureux.", en: "Totally happy." } },
    ],
    writingPrompt: { ar: "اكتب 5 جُمل عن استراحتك مستعملاً «wenn» (بعضها مقدَّم) وفعلاً انعكاسياً.", fr: "Écrivez 5 phrases sur votre pause avec « wenn » (certaines antéposées) et un verbe pronominal.", en: "Write 5 sentences about your break using “wenn” (some fronted) and a reflexive verb." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الحديث عن استراحة الغداء والهوايات، وجملة wenn وتقديمها، والأفعال الانعكاسية للمشاعر.",
      fr: "Vous avez appris à parler de la pause déjeuner et des loisirs, la subordonnée wenn et son antéposition, et les verbes pronominaux d'émotion.",
      en: "You learned to talk about the lunch break and hobbies, the wenn-clause and its fronting, and reflexive feeling verbs.",
    },
    vocab: ["die Mittagspause / die Freizeit / das Hobby", "die Kantine / der Spaziergang / das Mittagessen", "tanzen / vergessen / sich erholen / abschalten", "sich freuen / sich entspannen", "wenn / glücklich / entspannt / müde"],
    grammar: [
      { ar: "wenn + الفعل في النهاية (شرط/تكرار)", fr: "wenn + verbe en fin (condition/répétition)", en: "wenn + verb at the end (condition/repetition)" },
      { ar: "جملة wenn مقدَّمة → الفعل-الفاصلة-الفعل", fr: "wenn antéposée → verbe-virgule-verbe", en: "fronted wenn → verb-comma-verb" },
      { ar: "أفعال انعكاسية: sich freuen / sich erholen", fr: "verbes pronominaux : sich freuen / sich erholen", en: "reflexive verbs: sich freuen / sich erholen" },
    ],
    expressions: ["Wenn ich tanze, vergesse ich alles.", "Ich freue mich auf …", "Das hilft mir, abzuschalten."],
  },
  wiederholung: {
    overview: {
      ar: "راجع جملة wenn وتقديمها والأفعال الانعكاسية، وتدرّب على وصف استراحتك.",
      fr: "Révisez la subordonnée wenn, son antéposition et les verbes pronominaux ; décrivez votre pause.",
      en: "Review the wenn-clause, its fronting and reflexive verbs; describe your break.",
    },
    points: [
      { de: "…, wenn ich tanze.", ar: "wenn + الفعل في النهاية.", fr: "wenn + verbe en fin.", en: "wenn + verb at the end." },
      { de: "Wenn ich tanze, vergesse ich alles.", ar: "تقديم → قلب.", fr: "antéposition → inversion.", en: "fronting → inversion." },
      { de: "Ich erhole mich.", ar: "فعل انعكاسي.", fr: "verbe pronominal.", en: "reflexive verb." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "أكمل جملة wenn (الفعل في النهاية).", fr: "Complétez la subordonnée wenn.", en: "Complete the wenn-clause." }, question: "Ich bin glücklich, wenn ich ___.", options: ["tanze", "tanze ich", "zu tanzen"], correct: 0 },
    { id: "ue2", type: "mcq", prompt: { ar: "أكمل بعد جملة wenn المقدَّمة (قلب).", fr: "Complétez après la wenn antéposée (inversion).", en: "Complete after the fronted wenn (inversion)." }, question: "Wenn ich tanze, ___ ich alles.", options: ["vergesse", "ich vergesse", "zu vergessen"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الفعل الانعكاسي مع ترجمته.", fr: "Associez le verbe pronominal à sa traduction.", en: "Match the reflexive verb to its translation." },
      pairs: [
        { de: "sich freuen", tr: { ar: "يفرح", fr: "se réjouir", en: "to be glad" } },
        { de: "sich erholen", tr: { ar: "يرتاح", fr: "se reposer", en: "to recover" } },
        { de: "sich entspannen", tr: { ar: "يسترخي", fr: "se détendre", en: "to relax" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل الضمير الانعكاسي (ich).", fr: "Complétez le pronom réfléchi (ich).", en: "Fill in the reflexive pronoun (ich)." }, question: "In der Pause erhole ich ___.", answer: "mich" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر ترتيب جملة wenn المقدَّمة.", fr: "Choisissez le bon ordre (wenn antéposée).", en: "Choose the correct fronted wenn order." }, question: "richtig:", options: ["Wenn es regnet, bleibe ich zu Hause.", "Wenn es regnet, ich bleibe zu Hause.", "Wenn regnet es, bleibe ich zu Hause."], correct: 0 },
    { id: "t2", type: "mcq", prompt: { ar: "متى نستعمل wenn لا als؟", fr: "Quand utilise-t-on wenn et non als ?", en: "When do we use wenn, not als?" }, question: "Für Gegenwart/Wiederholung:", options: ["wenn", "als", "dass"], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "أكمل الضمير الانعكاسي (wir).", fr: "Complétez le pronom réfléchi (wir).", en: "Fill in the reflexive pronoun (wir)." }, question: "Wir freuen ___ auf das Wochenende.", answer: "uns" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «abschalten»؟", fr: "Que signifie « abschalten » ?", en: "What does “abschalten” mean?" }, question: "abschalten", options: ["يصفّي ذهنه / décompresser / to switch off", "يرقص / danser / to dance", "ينسى / oublier / to forget"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «die Mittagspause»؟", fr: "Que signifie « die Mittagspause » ?", en: "What does “die Mittagspause” mean?" }, question: "die Mittagspause", options: ["استراحة الغداء / la pause déjeuner / the lunch break", "وقت الفراغ / le temps libre / free time", "المقصف / la cantine / the canteen"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.1 · Lektion 09 — „Nicht schon wieder!“ (Gewohnheiten)              */
/* Grammatik: Reflexivverben + über+Akk · Häufigkeit · schon wieder/nie     */
/* ===================================================================== */

const L09: LessonContent = {
  lernziele: [
    { ar: "الحديث عن العادات اليومية والانزعاج منها.", fr: "Parler des habitudes quotidiennes et de l'agacement.", en: "Talk about daily habits and annoyance." },
    { ar: "استعمال أفعال انعكاسية مع حروف جرّ (sich ärgern über + Akk).", fr: "Utiliser les verbes pronominaux avec prépositions (sich ärgern über + acc.).", en: "Use reflexive verbs with prepositions (sich ärgern über + acc.)." },
    { ar: "التعبير عن التكرار: immer, oft, manchmal, nie.", fr: "Exprimer la fréquence : immer, oft, manchmal, nie.", en: "Express frequency: immer, oft, manchmal, nie." },
    { ar: "التعبير عن الضيق: schon wieder / nicht schon wieder!", fr: "Exprimer l'agacement : schon wieder / nicht schon wieder !", en: "Express annoyance: schon wieder / nicht schon wieder!" },
  ],
  wortschatz: [
    { de: "Gewohnheit", article: "die", plural: "Gewohnheiten", tr: { ar: "العادة", fr: "l'habitude", en: "the habit" }, example: { de: "Das ist eine schlechte Gewohnheit.", ar: "هذه عادة سيّئة.", fr: "C'est une mauvaise habitude.", en: "That's a bad habit." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Alltag", article: "der", plural: "—", tr: { ar: "الحياة اليومية / الروتين", fr: "le quotidien", en: "everyday life" }, example: { de: "Mein Alltag ist immer gleich.", ar: "روتيني اليومي دائماً نفسه.", fr: "Mon quotidien est toujours le même.", en: "My everyday life is always the same." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Ordnung", article: "die", plural: "—", tr: { ar: "النظام / الترتيب", fr: "l'ordre / le rangement", en: "order / tidiness" }, example: { de: "Ordnung ist mir wichtig.", ar: "النظام مهمّ بالنسبة لي.", fr: "L'ordre est important pour moi.", en: "Tidiness is important to me." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Lärm", article: "der", plural: "—", tr: { ar: "الضجيج", fr: "le bruit", en: "noise" }, example: { de: "Der Lärm stört mich.", ar: "الضجيج يزعجني.", fr: "Le bruit me dérange.", en: "The noise bothers me." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "sich ärgern", tr: { ar: "ينزعج / يغضب (من)", fr: "s'énerver / se fâcher (contre)", en: "to get annoyed (about)" }, example: { de: "Ich ärgere mich über den Lärm.", ar: "أنزعج من الضجيج.", fr: "Je m'énerve à cause du bruit.", en: "I get annoyed about the noise." }, category: { ar: "فعل انعكاسي + über+Akk", fr: "verbe pronominal + über+acc.", en: "reflexive + über+acc." } },
    { de: "sich aufregen", tr: { ar: "يتوتّر / يثور (على)", fr: "s'énerver / s'emporter (à propos de)", en: "to get worked up (about)" }, example: { de: "Reg dich nicht auf!", ar: "لا تتوتّر!", fr: "Ne t'énerve pas !", en: "Don't get worked up!" }, category: { ar: "فعل انعكاسي منفصل", fr: "verbe pronominal séparable", en: "separable reflexive verb" } },
    { de: "sich beschweren", tr: { ar: "يشكو (من)", fr: "se plaindre (de)", en: "to complain (about)" }, example: { de: "Die Nachbarn beschweren sich über die Musik.", ar: "يشكو الجيران من الموسيقى.", fr: "Les voisins se plaignent de la musique.", en: "The neighbours complain about the music." }, category: { ar: "فعل انعكاسي + über+Akk", fr: "verbe pronominal + über+acc.", en: "reflexive + über+acc." } },
    { de: "sich gewöhnen (an)", tr: { ar: "يعتاد (على)", fr: "s'habituer (à)", en: "to get used to" }, example: { de: "Ich gewöhne mich an den Alltag.", ar: "أعتاد على الروتين.", fr: "Je m'habitue au quotidien.", en: "I'm getting used to the routine." }, category: { ar: "فعل انعكاسي + an+Akk", fr: "verbe pronominal + an+acc.", en: "reflexive + an+acc." } },
    { de: "stören", tr: { ar: "يزعج / يُقلق", fr: "déranger", en: "to disturb" }, example: { de: "Der Lärm stört die Nachbarn.", ar: "الضجيج يزعج الجيران.", fr: "Le bruit dérange les voisins.", en: "The noise disturbs the neighbours." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "aufräumen", tr: { ar: "يرتّب", fr: "ranger", en: "to tidy up" }, example: { de: "Räum bitte dein Zimmer auf!", ar: "رتّب غرفتك من فضلك!", fr: "Range ta chambre, s'il te plaît !", en: "Please tidy up your room!" }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "der Nachbar", tr: { ar: "الجار", fr: "le voisin", en: "the neighbour" }, example: { de: "Mein Nachbar ist sehr laut.", ar: "جاري صاخب جدّاً.", fr: "Mon voisin est très bruyant.", en: "My neighbour is very loud." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "immer", tr: { ar: "دائماً", fr: "toujours", en: "always" }, example: { de: "Du kommst immer zu spät!", ar: "تأتي دائماً متأخّراً!", fr: "Tu arrives toujours en retard !", en: "You're always late!" }, category: { ar: "ظرف تكرار", fr: "adverbe de fréquence", en: "frequency adverb" } },
    { de: "manchmal", tr: { ar: "أحياناً", fr: "parfois", en: "sometimes" }, example: { de: "Manchmal vergesse ich den Schlüssel.", ar: "أحياناً أنسى المفتاح.", fr: "Parfois, j'oublie la clé.", en: "Sometimes I forget the key." }, category: { ar: "ظرف تكرار", fr: "adverbe de fréquence", en: "frequency adverb" } },
    { de: "selten", tr: { ar: "نادراً", fr: "rarement", en: "rarely" }, example: { de: "Ich bin selten krank.", ar: "نادراً ما أمرض.", fr: "Je suis rarement malade.", en: "I'm rarely ill." }, category: { ar: "ظرف تكرار", fr: "adverbe de fréquence", en: "frequency adverb" } },
    { de: "nie", tr: { ar: "أبداً / قطّ", fr: "jamais", en: "never" }, example: { de: "Er räumt nie auf.", ar: "لا يرتّب أبداً.", fr: "Il ne range jamais.", en: "He never tidies up." }, category: { ar: "ظرف تكرار", fr: "adverbe de fréquence", en: "frequency adverb" } },
    { de: "schon wieder", tr: { ar: "مجدّداً / مرّة أخرى (بضيق)", fr: "encore (une fois)", en: "yet again" }, example: { de: "Nicht schon wieder!", ar: "ليس مجدّداً!", fr: "Pas encore !", en: "Not again!" }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "nervös", tr: { ar: "متوتّر / عصبيّ", fr: "nerveux", en: "nervous / edgy" }, example: { de: "Der Lärm macht mich nervös.", ar: "الضجيج يجعلني متوتّراً.", fr: "Le bruit me rend nerveux.", en: "The noise makes me edgy." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "ordentlich", tr: { ar: "مرتّب / منظّم", fr: "ordonné / soigné", en: "tidy" }, example: { de: "Sie ist sehr ordentlich.", ar: "هي منظّمة جدّاً.", fr: "Elle est très ordonnée.", en: "She's very tidy." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "die Regel", tr: { ar: "القاعدة", fr: "la règle", en: "the rule" }, example: { de: "In der WG gibt es Regeln.", ar: "في السكن المشترك قواعد.", fr: "Dans la coloc, il y a des règles.", en: "In the shared flat there are rules." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
  ],
  grammatik: [
    {
      title: { ar: "أفعال انعكاسية مع حرف جرّ (über / an + Akkusativ)", fr: "Verbes pronominaux + préposition (über / an + accusatif)", en: "Reflexive verbs + preposition (über / an + accusative)" },
      explanation: {
        ar: "بعض الأفعال الانعكاسية تربط مكمّلها بحرف جرّ ثابت: sich ärgern über + Akk (ينزعج من)، sich beschweren über + Akk (يشكو من)، sich freuen über/auf + Akk، sich gewöhnen an + Akk (يعتاد على). «Ich ärgere mich über den Lärm».",
        fr: "Certains verbes pronominaux lient leur complément par une préposition fixe : sich ärgern über + acc., sich beschweren über + acc., sich freuen über/auf + acc., sich gewöhnen an + acc. « Ich ärgere mich über den Lärm ».",
        en: "Some reflexive verbs link their object with a fixed preposition: sich ärgern über + acc., sich beschweren über + acc., sich freuen über/auf + acc., sich gewöhnen an + acc. “Ich ärgere mich über den Lärm”.",
      },
      table: {
        headers: ["Verb", "Präposition", "Beispiel"],
        rows: [
          ["sich ärgern", "über + Akk", "Ich ärgere mich über den Lärm."],
          ["sich beschweren", "über + Akk", "Sie beschwert sich über die Musik."],
          ["sich gewöhnen", "an + Akk", "Er gewöhnt sich an den Alltag."],
        ],
      },
      examples: [
        { de: "Mein Nachbar ärgert sich über meine Musik.", ar: "ينزعج جاري من موسيقاي.", fr: "Mon voisin s'énerve à cause de ma musique.", en: "My neighbour gets annoyed about my music." },
        { de: "Ich gewöhne mich langsam an die neue Wohnung.", ar: "أعتاد ببطء على الشقّة الجديدة.", fr: "Je m'habitue lentement au nouvel appartement.", en: "I'm slowly getting used to the new flat." },
      ],
      mistakes: [
        { wrong: "Ich ärgere mich über dem Lärm.", right: "Ich ärgere mich über den Lärm.", note: { ar: "über هنا + Akkusativ: den.", fr: "über ici + accusatif : den.", en: "über here + accusative: den." } },
      ],
    },
    {
      title: { ar: "ظروف التكرار: immer / oft / manchmal / selten / nie", fr: "Adverbes de fréquence : immer / oft / manchmal / selten / nie", en: "Frequency adverbs: immer / oft / manchmal / selten / nie" },
      explanation: {
        ar: "تقع ظروف التكرار عادةً بعد الفعل مباشرةً أو في بداية الجملة (فيأتي الفعل بعدها). الترتيب من الأكثر إلى الأقلّ: immer > meistens > oft > manchmal > selten > nie.",
        fr: "Les adverbes de fréquence se placent après le verbe ou en tête (alors le verbe suit). Du plus au moins : immer > meistens > oft > manchmal > selten > nie.",
        en: "Frequency adverbs go right after the verb or sentence-initially (then the verb follows). Most to least: immer > meistens > oft > manchmal > selten > nie.",
      },
      examples: [
        { de: "Er räumt nie auf. Manchmal hilft er ein bisschen.", ar: "لا يرتّب أبداً. أحياناً يساعد قليلاً.", fr: "Il ne range jamais. Parfois, il aide un peu.", en: "He never tidies up. Sometimes he helps a bit." },
        { de: "Manchmal komme ich zu spät.", ar: "أحياناً أتأخّر.", fr: "Parfois, j'arrive en retard.", en: "Sometimes I'm late." },
      ],
      mistakes: [
        { wrong: "Ich nie räume auf.", right: "Ich räume nie auf.", note: { ar: "ظرف التكرار بعد الفعل المصرَّف.", fr: "L'adverbe de fréquence suit le verbe conjugué.", en: "The frequency adverb follows the finite verb." } },
      ],
    },
    {
      title: { ar: "التعبير عن الضيق: schon wieder / nicht schon wieder!", fr: "Exprimer l'agacement : schon wieder / nicht schon wieder !", en: "Expressing annoyance: schon wieder / nicht schon wieder!" },
      explanation: {
        ar: "«schon wieder» (مجدّداً، بنبرة ضيق) تؤكّد تكراراً مزعجاً: «Du kommst schon wieder zu spät!». والتعجّب «Nicht schon wieder!» = «ليس مجدّداً!». توضع schon wieder عادةً بعد الفعل.",
        fr: "« schon wieder » (encore, avec agacement) souligne une répétition gênante : « Du kommst schon wieder zu spät ! ». L'exclamation « Nicht schon wieder ! » = « Pas encore ! ». schon wieder se place après le verbe.",
        en: "“schon wieder” (yet again, annoyed) stresses an irritating repetition: “Du kommst schon wieder zu spät!”. The exclamation “Nicht schon wieder!” = “Not again!”. schon wieder usually goes after the verb.",
      },
      examples: [
        { de: "Nicht schon wieder! Die Nachbarn feiern die ganze Nacht.", ar: "ليس مجدّداً! الجيران يحتفلون طوال الليل.", fr: "Pas encore ! Les voisins font la fête toute la nuit.", en: "Not again! The neighbours are partying all night." },
        { de: "Du hast schon wieder das Geschirr nicht gespült.", ar: "مجدّداً لم تغسل الأطباق.", fr: "Encore une fois, tu n'as pas fait la vaisselle.", en: "Yet again you haven't washed the dishes." },
      ],
    },
  ],
  redemittel: [
    { de: "Ich ärgere mich (über) …", tr: { ar: "أنزعج (من) …", fr: "Je m'énerve (à cause de) …", en: "I get annoyed (about) …" } },
    { de: "Das stört mich (total).", tr: { ar: "هذا يزعجني (تماماً).", fr: "Ça me dérange (vraiment).", en: "That bothers me (totally)." } },
    { de: "Nicht schon wieder!", tr: { ar: "ليس مجدّداً!", fr: "Pas encore !", en: "Not again!" } },
    { de: "Immer / Nie machst du …", tr: { ar: "دائماً / أبداً تفعل …", fr: "Tu fais toujours / jamais …", en: "You always / never do …" } },
    { de: "Kannst du dich bitte an die Regeln halten?", tr: { ar: "هل يمكنك الالتزام بالقواعد من فضلك؟", fr: "Peux-tu respecter les règles, s'il te plaît ?", en: "Can you please stick to the rules?" } },
    { de: "Reg dich nicht auf!", tr: { ar: "لا تتوتّر!", fr: "Ne t'énerve pas !", en: "Don't get worked up!" } },
  ],
  dialog: [
    { speaker: "Tim", de: "Nicht schon wieder! Das Geschirr steht seit gestern in der Küche.", tr: { ar: "ليس مجدّداً! الأطباق في المطبخ منذ أمس.", fr: "Pas encore ! La vaisselle traîne dans la cuisine depuis hier.", en: "Not again! The dishes have been in the kitchen since yesterday." } },
    { speaker: "Ben", de: "Reg dich nicht auf. Ich mache das gleich.", tr: { ar: "لا تتوتّر. سأفعل ذلك حالاً.", fr: "Ne t'énerve pas. Je le fais tout de suite.", en: "Don't get worked up. I'll do it right away." } },
    { speaker: "Tim", de: "Das sagst du immer! Ich ärgere mich wirklich über die Unordnung.", tr: { ar: "تقول ذلك دائماً! أنا منزعج حقّاً من الفوضى.", fr: "Tu dis toujours ça ! Je m'énerve vraiment à cause du désordre.", en: "You always say that! I really get annoyed about the mess." } },
    { speaker: "Ben", de: "Okay, tut mir leid. Ich gewöhne mich noch an die WG-Regeln.", tr: { ar: "حسناً، آسف. ما زلت أعتاد على قواعد السكن المشترك.", fr: "D'accord, désolé. Je m'habitue encore aux règles de la coloc.", en: "Okay, sorry. I'm still getting used to the flat-share rules." } },
    { speaker: "Tim", de: "Kein Problem. Aber lass uns feste Zeiten zum Aufräumen machen.", tr: { ar: "لا مشكلة. لكن لنحدّد أوقاتاً ثابتة للترتيب.", fr: "Pas de souci. Mais fixons des horaires fixes pour ranger.", en: "No problem. But let's set fixed times for tidying up." } },
    { speaker: "Ben", de: "Gute Idee. Dann beschwert sich niemand mehr.", tr: { ar: "فكرة جيّدة. عندها لن يشكو أحد بعد الآن.", fr: "Bonne idée. Comme ça, plus personne ne se plaint.", en: "Good idea. Then nobody complains anymore." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Frau Weber", de: "Ich muss mich leider über den Lärm beschweren.", tr: { ar: "عليّ للأسف أن أشكو من الضجيج.", fr: "Je dois malheureusement me plaindre du bruit.", en: "I'm afraid I have to complain about the noise." } },
      { speaker: "Nachbar", de: "Oh, das tut mir leid. Stört Sie die Musik oft?", tr: { ar: "آه، آسف. هل تزعجك الموسيقى كثيراً؟", fr: "Oh, je suis désolé. La musique vous dérange-t-elle souvent ?", en: "Oh, I'm sorry. Does the music bother you often?" } },
      { speaker: "Frau Weber", de: "Ja, fast immer am Abend. Ich werde dann richtig nervös.", tr: { ar: "نعم، دائماً تقريباً في المساء. أصبح عندها متوتّرة فعلاً.", fr: "Oui, presque toujours le soir. Je deviens alors vraiment nerveuse.", en: "Yes, almost always in the evening. I get really edgy then." } },
      { speaker: "Nachbar", de: "Ab jetzt mache ich die Musik nach 22 Uhr leiser. Versprochen.", tr: { ar: "من الآن سأخفض الموسيقى بعد العاشرة. وعدتك.", fr: "À partir de maintenant, je baisse la musique après 22 h. Promis.", en: "From now on I'll turn the music down after 10 p.m. Promise." } },
    ],
    questions: [
      { q: { de: "Worüber beschwert sich Frau Weber?", ar: "ممّ تشكو السيّدة فيبر؟", fr: "De quoi se plaint Mme Weber ?", en: "What does Mrs Weber complain about?" }, a: { de: "Über den Lärm / die Musik.", ar: "من الضجيج / الموسيقى.", fr: "Du bruit / de la musique.", en: "About the noise / music." } },
      { q: { de: "Was verspricht der Nachbar?", ar: "بماذا يعد الجار؟", fr: "Que promet le voisin ?", en: "What does the neighbour promise?" }, a: { de: "Die Musik nach 22 Uhr leiser zu machen.", ar: "خفض الموسيقى بعد العاشرة.", fr: "De baisser la musique après 22 h.", en: "To turn the music down after 10 p.m." } },
    ],
    speaking: [
      { de: "Sagen Sie, worüber Sie sich oft ärgern.", ar: "قل ممّ تنزعج غالباً.", fr: "Dites ce qui vous énerve souvent.", en: "Say what you often get annoyed about." },
      { de: "Beschweren Sie sich höflich über ein Problem.", ar: "اشكُ بأدب من مشكلة.", fr: "Plaignez-vous poliment d'un problème.", en: "Complain politely about a problem." },
    ],
  },
  lesenSchreiben: {
    text: "In einer WG zu wohnen ist schön, aber nicht immer einfach. Jeder hat andere Gewohnheiten. Mein Mitbewohner zum Beispiel räumt fast nie auf und lässt das Geschirr tagelang stehen. Darüber ärgere ich mich oft. Manchmal macht er auch spät am Abend laute Musik, und dann beschweren sich sogar die Nachbarn. Ich bin ziemlich ordentlich, deshalb werde ich schnell nervös. Trotzdem will ich mich nicht ständig aufregen. Wir haben jetzt feste Regeln gemacht, und langsam gewöhnen wir uns aneinander. „Nicht schon wieder!“ sage ich jetzt viel seltener.",
    textTr: {
      ar: "السكن في بيت مشترك جميل، لكنه ليس سهلاً دائماً. لكلّ شخص عادات مختلفة. شريكي مثلاً لا يرتّب أبداً تقريباً ويترك الأطباق أياماً. أنزعج من ذلك غالباً. أحياناً يشغّل أيضاً موسيقى عالية في وقت متأخّر، وعندها يشكو حتى الجيران. أنا منظّم إلى حدّ ما، لذلك أتوتّر بسرعة. مع ذلك لا أريد أن أثور باستمرار. وضعنا الآن قواعد ثابتة، وببطء نعتاد على بعضنا. أقول الآن «ليس مجدّداً!» أقلّ بكثير.",
      fr: "Vivre en colocation, c'est agréable, mais pas toujours simple. Chacun a des habitudes différentes. Mon colocataire, par exemple, ne range presque jamais et laisse la vaisselle pendant des jours. Je m'énerve souvent à ce sujet. Parfois, il met aussi de la musique forte tard le soir, et alors même les voisins se plaignent. Je suis assez ordonné, c'est pourquoi je deviens vite nerveux. Pourtant, je ne veux pas m'énerver sans cesse. Nous avons maintenant fait des règles fixes, et peu à peu, nous nous habituons l'un à l'autre. « Pas encore ! » : je le dis maintenant beaucoup plus rarement.",
      en: "Living in a shared flat is nice, but not always easy. Everyone has different habits. My flatmate, for example, almost never tidies up and leaves the dishes for days. I often get annoyed about that. Sometimes he also plays loud music late in the evening, and then even the neighbours complain. I'm fairly tidy, that's why I quickly get edgy. Still, I don't want to get worked up all the time. We've now made fixed rules, and slowly we're getting used to each other. “Not again!” I now say much more rarely.",
    },
    questions: [
      { q: { de: "Worüber ärgert sich der Autor?", ar: "ممّ ينزعج الكاتب؟", fr: "De quoi l'auteur s'énerve-t-il ?", en: "What does the author get annoyed about?" }, a: { de: "Dass der Mitbewohner nicht aufräumt.", ar: "من أنّ شريكه لا يرتّب.", fr: "Que le colocataire ne range pas.", en: "That the flatmate doesn't tidy up." } },
      { q: { de: "Was hat in der WG geholfen?", ar: "ما الذي ساعد في السكن المشترك؟", fr: "Qu'est-ce qui a aidé dans la coloc ?", en: "What helped in the shared flat?" }, a: { de: "Feste Regeln.", ar: "قواعد ثابتة.", fr: "Des règles fixes.", en: "Fixed rules." } },
    ],
    writingPrompt: { ar: "اكتب عن عادة تزعجك (sich ärgern über + Akk + ظروف التكرار).", fr: "Écrivez sur une habitude qui vous agace (sich ärgern über + acc. + adverbes de fréquence).", en: "Write about a habit that annoys you (sich ärgern über + acc. + frequency adverbs)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الحديث عن العادات والانزعاج، وأفعالاً انعكاسية مع حروف جرّ، وظروف التكرار، وتعبير الضيق.",
      fr: "Vous avez appris à parler des habitudes et de l'agacement, les verbes pronominaux + préposition, les adverbes de fréquence et l'expression de l'agacement.",
      en: "You learned to talk about habits and annoyance, reflexive verbs + preposition, frequency adverbs and expressing annoyance.",
    },
    vocab: ["die Gewohnheit / der Alltag / die Ordnung / der Lärm", "sich ärgern / sich aufregen / sich beschweren / sich gewöhnen", "stören / aufräumen", "immer / oft / manchmal / selten / nie", "schon wieder / nervös / ordentlich"],
    grammar: [
      { ar: "sich ärgern/beschweren über + Akk; sich gewöhnen an + Akk", fr: "sich ärgern/beschweren über + acc. ; sich gewöhnen an + acc.", en: "sich ärgern/beschweren über + acc.; sich gewöhnen an + acc." },
      { ar: "ظروف التكرار بعد الفعل: immer/oft/nie", fr: "adverbes de fréquence après le verbe : immer/oft/nie", en: "frequency adverbs after the verb: immer/oft/nie" },
      { ar: "schon wieder / Nicht schon wieder!", fr: "schon wieder / Nicht schon wieder !", en: "schon wieder / Nicht schon wieder!" },
    ],
    expressions: ["Ich ärgere mich über …", "Nicht schon wieder!", "Reg dich nicht auf!"],
  },
  wiederholung: {
    overview: {
      ar: "راجع الأفعال الانعكاسية مع حروف الجرّ وظروف التكرار، وتدرّب على شكوى مهذّبة.",
      fr: "Révisez les verbes pronominaux + préposition et les adverbes de fréquence ; formulez une plainte polie.",
      en: "Review reflexive verbs + preposition and frequency adverbs; make a polite complaint.",
    },
    points: [
      { de: "Ich ärgere mich über den Lärm.", ar: "über + Akkusativ.", fr: "über + accusatif.", en: "über + accusative." },
      { de: "Er räumt nie auf.", ar: "ظرف التكرار بعد الفعل.", fr: "adverbe de fréquence après le verbe.", en: "frequency adverb after the verb." },
      { de: "Nicht schon wieder!", ar: "تعبير الضيق.", fr: "expression d'agacement.", en: "annoyance expression." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر الحالة بعد «sich ärgern über».", fr: "Choisissez le cas après « sich ärgern über ».", en: "Choose the case after “sich ärgern über”." }, question: "Ich ärgere mich über ___ Lärm.", options: ["den", "dem", "der"], correct: 0 },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر مكان ظرف التكرار.", fr: "Choisissez la place de l'adverbe de fréquence.", en: "Choose the frequency-adverb placement." }, question: "richtig:", options: ["Er räumt nie auf.", "Er nie räumt auf.", "Nie er räumt auf."], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الفعل الانعكاسي مع حرف جرّه.", fr: "Associez le verbe pronominal à sa préposition.", en: "Match the reflexive verb to its preposition." },
      pairs: [
        { de: "sich ärgern", tr: { ar: "über + Akk", fr: "über + acc.", en: "über + acc." } },
        { de: "sich gewöhnen", tr: { ar: "an + Akk", fr: "an + acc.", en: "an + acc." } },
        { de: "sich beschweren", tr: { ar: "über + Akk", fr: "über + acc.", en: "über + acc." } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل الضمير الانعكاسي (du) مع sich aufregen.", fr: "Complétez le pronom réfléchi (du).", en: "Fill in the reflexive pronoun (du)." }, question: "Reg ___ nicht auf!", answer: "dich" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر الحالة الصحيحة (über).", fr: "Choisissez le bon cas (über).", en: "Choose the correct case (über)." }, question: "Die Nachbarn beschweren sich über ___ Musik.", options: ["die", "der", "dem"], correct: 0 },
    { id: "t2", type: "fill", prompt: { ar: "أكمل الضمير الانعكاسي (ich).", fr: "Complétez le pronom réfléchi (ich).", en: "Fill in the reflexive pronoun (ich)." }, question: "Ich gewöhne ___ an den Alltag.", answer: "mich" },
    { id: "t3", type: "mcq", prompt: { ar: "ما عكس «immer»؟", fr: "Contraire de « immer » ?", en: "Opposite of “immer”?" }, question: "immer ↔", options: ["nie", "oft", "manchmal"], correct: 0 },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «sich ärgern»؟", fr: "Que signifie « sich ärgern » ?", en: "What does “sich ärgern” mean?" }, question: "sich ärgern", options: ["ينزعج / s'énerver / to get annoyed", "يرتّب / ranger / to tidy", "يعتاد / s'habituer / to get used to"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «die Gewohnheit»؟", fr: "Que signifie « die Gewohnheit » ?", en: "What does “die Gewohnheit” mean?" }, question: "die Gewohnheit", options: ["العادة / l'habitude / the habit", "القاعدة / la règle / the rule", "الضجيج / le bruit / the noise"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.1 · Lektion 10 — „Auf keinen Fall! Ohne mich!“                     */
/* (Mobilität in der Stadt) · Grammatik: mit + Dativ · ablehnen · Vorschlag */
/* ===================================================================== */

const L10: LessonContent = {
  lernziele: [
    { ar: "الحديث عن التنقّل ووسائل النقل في المدينة.", fr: "Parler de la mobilité et des moyens de transport en ville.", en: "Talk about mobility and transport in the city." },
    { ar: "استعمال «mit + dem/der» للوسيلة (Dativ).", fr: "Utiliser « mit + dem/der » pour le moyen (datif).", en: "Use “mit + dem/der” for the means (dative)." },
    { ar: "الرفض والموافقة بقوّة: auf keinen Fall / unbedingt / lieber.", fr: "Refuser et accepter avec force : auf keinen Fall / unbedingt / lieber.", en: "Refuse and agree strongly: auf keinen Fall / unbedingt / lieber." },
    { ar: "تقديم اقتراح والردّ عليه في سياق التنقّل.", fr: "Proposer et répondre dans le contexte de la mobilité.", en: "Make and answer suggestions about getting around." },
  ],
  wortschatz: [
    { de: "Verkehrsmittel", article: "das", plural: "Verkehrsmittel", tr: { ar: "وسيلة النقل", fr: "le moyen de transport", en: "means of transport" }, example: { de: "Welches Verkehrsmittel nimmst du?", ar: "أيّ وسيلة نقل تأخذ؟", fr: "Quel moyen de transport prends-tu ?", en: "Which means of transport do you take?" }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Bus", article: "der", plural: "Busse", tr: { ar: "الحافلة", fr: "le bus", en: "the bus" }, example: { de: "Ich fahre mit dem Bus.", ar: "أذهب بالحافلة.", fr: "Je prends le bus.", en: "I go by bus." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "U-Bahn", article: "die", plural: "U-Bahnen", tr: { ar: "المترو", fr: "le métro", en: "the underground" }, example: { de: "Die U-Bahn ist schneller.", ar: "المترو أسرع.", fr: "Le métro est plus rapide.", en: "The underground is faster." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Straßenbahn", article: "die", plural: "Straßenbahnen", tr: { ar: "الترام", fr: "le tram(way)", en: "the tram" }, example: { de: "Mit der Straßenbahn dauert es 10 Minuten.", ar: "بالترام يستغرق 10 دقائق.", fr: "En tram, ça prend 10 minutes.", en: "By tram it takes 10 minutes." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Fahrrad", article: "das", plural: "Fahrräder", tr: { ar: "الدرّاجة", fr: "le vélo", en: "the bicycle" }, example: { de: "Ich fahre mit dem Fahrrad zur Arbeit.", ar: "أذهب بالدرّاجة إلى العمل.", fr: "Je vais au travail à vélo.", en: "I cycle to work." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Auto", article: "das", plural: "Autos", tr: { ar: "السيّارة", fr: "la voiture", en: "the car" }, example: { de: "Mit dem Auto ist es zu teuer.", ar: "بالسيّارة الأمر غالٍ جدّاً.", fr: "En voiture, c'est trop cher.", en: "By car it's too expensive." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Haltestelle", article: "die", plural: "Haltestellen", tr: { ar: "المحطّة / الموقف", fr: "l'arrêt", en: "the stop" }, example: { de: "Die Haltestelle ist um die Ecke.", ar: "المحطّة عند الزاوية.", fr: "L'arrêt est au coin.", en: "The stop is around the corner." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Fahrkarte", article: "die", plural: "Fahrkarten", tr: { ar: "تذكرة السفر", fr: "le billet / ticket", en: "the ticket" }, example: { de: "Eine Fahrkarte, bitte.", ar: "تذكرة من فضلك.", fr: "Un ticket, s'il vous plaît.", en: "A ticket, please." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "umsteigen", tr: { ar: "يبدّل وسيلة النقل", fr: "changer (de transport)", en: "to change (transport)" }, example: { de: "Du musst einmal umsteigen.", ar: "عليك التبديل مرّة.", fr: "Tu dois changer une fois.", en: "You have to change once." }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "zu Fuß gehen", tr: { ar: "يذهب سيراً على الأقدام", fr: "aller à pied", en: "to go on foot" }, example: { de: "Ich gehe lieber zu Fuß.", ar: "أفضّل الذهاب سيراً.", fr: "Je préfère aller à pied.", en: "I'd rather go on foot." }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "der Stau", tr: { ar: "الازدحام المروري", fr: "l'embouteillage", en: "the traffic jam" }, example: { de: "Im Stau verliere ich viel Zeit.", ar: "في الازدحام أفقد وقتاً كثيراً.", fr: "Dans les embouteillages, je perds du temps.", en: "In traffic jams I lose a lot of time." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "pünktlich", tr: { ar: "في الوقت المحدّد", fr: "à l'heure", en: "on time" }, example: { de: "Der Bus kommt pünktlich.", ar: "تأتي الحافلة في الوقت.", fr: "Le bus arrive à l'heure.", en: "The bus comes on time." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "umweltfreundlich", tr: { ar: "صديق للبيئة", fr: "écologique", en: "eco-friendly" }, example: { de: "Das Fahrrad ist umweltfreundlich.", ar: "الدرّاجة صديقة للبيئة.", fr: "Le vélo est écologique.", en: "The bicycle is eco-friendly." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "auf keinen Fall", tr: { ar: "بأيّ حال من الأحوال لا / قطعاً لا", fr: "en aucun cas", en: "no way / under no circumstances" }, example: { de: "Mit dem Auto? Auf keinen Fall!", ar: "بالسيّارة؟ قطعاً لا!", fr: "En voiture ? En aucun cas !", en: "By car? No way!" }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "unbedingt", tr: { ar: "حتماً / بالتأكيد", fr: "absolument", en: "definitely / absolutely" }, example: { de: "Wir sollten unbedingt die U-Bahn nehmen.", ar: "علينا حتماً أن نأخذ المترو.", fr: "On devrait absolument prendre le métro.", en: "We should definitely take the underground." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "lieber", tr: { ar: "أفضّل / بالأحرى", fr: "plutôt / préférer", en: "rather" }, example: { de: "Ich fahre lieber mit dem Rad.", ar: "أفضّل الذهاب بالدرّاجة.", fr: "Je préfère y aller à vélo.", en: "I'd rather cycle." }, category: { ar: "ظرف", fr: "adverbe", en: "adverb" } },
    { de: "der Weg", tr: { ar: "الطريق", fr: "le chemin", en: "the way" }, example: { de: "Der Weg ist nicht weit.", ar: "الطريق ليس بعيداً.", fr: "Le chemin n'est pas loin.", en: "The way isn't far." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "dauern", tr: { ar: "يستغرق / يدوم", fr: "durer", en: "to take / last" }, example: { de: "Die Fahrt dauert eine halbe Stunde.", ar: "تستغرق الرحلة نصف ساعة.", fr: "Le trajet dure une demi-heure.", en: "The trip takes half an hour." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "verpassen", tr: { ar: "يفوته (قطار/حافلة)", fr: "rater / manquer", en: "to miss" }, example: { de: "Beeil dich, sonst verpassen wir den Bus!", ar: "أسرع، وإلّا فاتتنا الحافلة!", fr: "Dépêche-toi, sinon on rate le bus !", en: "Hurry up, or we'll miss the bus!" }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "der Fahrplan", tr: { ar: "جدول المواعيد", fr: "l'horaire", en: "the timetable" }, example: { de: "Schau mal auf den Fahrplan.", ar: "انظر إلى جدول المواعيد.", fr: "Regarde l'horaire.", en: "Have a look at the timetable." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
  ],
  grammatik: [
    {
      title: { ar: "وسائل النقل: mit + dem/der (Dativ)", fr: "Moyens de transport : mit + dem/der (datif)", en: "Means of transport: mit + dem/der (dative)" },
      explanation: {
        ar: "للتعبير عن الوسيلة نستعمل «mit» + Dativ: mit dem Bus/Auto/Fahrrad (مذكّر/محايد)، mit der U-Bahn/Straßenbahn (مؤنّث). استثناء: «zu Fuß» (سيراً) بلا mit.",
        fr: "Pour le moyen, on utilise « mit » + datif : mit dem Bus/Auto/Fahrrad (masc./neutre), mit der U-Bahn/Straßenbahn (fém.). Exception : « zu Fuß » (à pied) sans mit.",
        en: "For the means use “mit” + dative: mit dem Bus/Auto/Fahrrad (masc./neut.), mit der U-Bahn/Straßenbahn (fem.). Exception: “zu Fuß” (on foot) without mit.",
      },
      table: {
        headers: ["Verkehrsmittel", "mit + Dativ"],
        rows: [
          ["der Bus / das Auto", "mit dem Bus / mit dem Auto"],
          ["das Fahrrad", "mit dem Fahrrad"],
          ["die U-Bahn / die Straßenbahn", "mit der U-Bahn / mit der Straßenbahn"],
          ["(zu Fuß)", "zu Fuß (ohne mit)"],
        ],
      },
      examples: [
        { de: "Ich fahre jeden Tag mit der U-Bahn zur Arbeit.", ar: "أذهب كلّ يوم بالمترو إلى العمل.", fr: "Je vais au travail en métro chaque jour.", en: "I go to work by underground every day." },
        { de: "Mit dem Fahrrad bist du schneller als mit dem Auto.", ar: "بالدرّاجة أنت أسرع من السيّارة.", fr: "À vélo, tu es plus rapide qu'en voiture.", en: "By bike you're faster than by car." },
      ],
      mistakes: [
        { wrong: "Ich fahre mit die U-Bahn.", right: "Ich fahre mit der U-Bahn.", note: { ar: "mit + Dativ؛ المؤنّث der.", fr: "mit + datif ; féminin der.", en: "mit + dative; feminine der." } },
      ],
    },
    {
      title: { ar: "الرفض والموافقة بقوّة: auf keinen Fall / unbedingt / lieber", fr: "Refuser/accepter avec force : auf keinen Fall / unbedingt / lieber", en: "Strong refusal/agreement: auf keinen Fall / unbedingt / lieber" },
      explanation: {
        ar: "للرفض القاطع: «Auf keinen Fall!» / «Ohne mich!». للموافقة القويّة: «unbedingt» (حتماً). للتفضيل: «lieber» (أفضّل). تستعمل داخل الجملة بعد الفعل: «Ich nehme auf keinen Fall das Auto».",
        fr: "Refus catégorique : « Auf keinen Fall ! » / « Ohne mich ! ». Accord fort : « unbedingt ». Préférence : « lieber ». Dans la phrase, après le verbe : « Ich nehme auf keinen Fall das Auto ».",
        en: "Flat refusal: “Auf keinen Fall!” / “Ohne mich!”. Strong agreement: “unbedingt”. Preference: “lieber”. In a sentence, after the verb: “Ich nehme auf keinen Fall das Auto”.",
      },
      examples: [
        { de: "Mit dem Auto in die Stadt? Auf keinen Fall!", ar: "بالسيّارة إلى المدينة؟ قطعاً لا!", fr: "En voiture en ville ? En aucun cas !", en: "By car into the city? No way!" },
        { de: "Wir sollten unbedingt früher losfahren.", ar: "علينا حتماً أن ننطلق أبكر.", fr: "On devrait absolument partir plus tôt.", en: "We should definitely leave earlier." },
      ],
      mistakes: [
        { wrong: "Ich nehme das Auto auf keinen Fall nicht.", right: "Ich nehme auf keinen Fall das Auto.", note: { ar: "«auf keinen Fall» نفي بذاته — بلا nicht إضافي.", fr: "« auf keinen Fall » est déjà négatif — pas de nicht en plus.", en: "“auf keinen Fall” is already negative — no extra nicht." } },
      ],
    },
    {
      title: { ar: "اقتراح وسيلة والردّ عليها", fr: "Proposer un moyen et y répondre", en: "Suggesting a means and responding" },
      explanation: {
        ar: "للاقتراح: «Nehmen wir den Bus?» / «Wollen wir zu Fuß gehen?». للردّ: موافقة «Gute Idee / unbedingt»، أو رفض «Auf keinen Fall / Lieber nicht»، أو تفضيل «Ich fahre lieber mit …».",
        fr: "Proposer : « Nehmen wir den Bus ? » / « Wollen wir zu Fuß gehen ? ». Répondre : accord « Gute Idee / unbedingt », refus « Auf keinen Fall / Lieber nicht », préférence « Ich fahre lieber mit … ».",
        en: "Suggest: “Nehmen wir den Bus?” / “Wollen wir zu Fuß gehen?”. Respond: agree “Gute Idee / unbedingt”, refuse “Auf keinen Fall / Lieber nicht”, prefer “Ich fahre lieber mit …”.",
      },
      examples: [
        { de: "Nehmen wir die Straßenbahn? – Lieber die U-Bahn, die ist schneller.", ar: "نأخذ الترام؟ – أفضّل المترو، فهو أسرع.", fr: "On prend le tram ? – Plutôt le métro, il est plus rapide.", en: "Shall we take the tram? – Rather the underground, it's faster." },
        { de: "Fahren wir mit dem Auto? – Auf keinen Fall, da ist immer Stau.", ar: "نذهب بالسيّارة؟ – قطعاً لا، هناك ازدحام دائماً.", fr: "On y va en voiture ? – En aucun cas, il y a toujours des bouchons.", en: "Shall we go by car? – No way, there's always a jam." },
      ],
    },
  ],
  redemittel: [
    { de: "Ich fahre mit dem / der …", tr: { ar: "أذهب بـ …", fr: "Je prends le / la …", en: "I go by …" } },
    { de: "Nehmen wir … ? / Wollen wir zu Fuß gehen?", tr: { ar: "نأخذ …؟ / نذهب سيراً؟", fr: "On prend… ? / On y va à pied ?", en: "Shall we take…? / Shall we walk?" } },
    { de: "Auf keinen Fall! / Ohne mich!", tr: { ar: "قطعاً لا! / بدوني!", fr: "En aucun cas ! / Sans moi !", en: "No way! / Without me!" } },
    { de: "Lieber … , das ist schneller / billiger.", tr: { ar: "أفضّل … ، فهو أسرع / أرخص.", fr: "Plutôt … , c'est plus rapide / moins cher.", en: "Rather … , that's faster / cheaper." } },
    { de: "Wie lange dauert die Fahrt?", tr: { ar: "كم تستغرق الرحلة؟", fr: "Combien dure le trajet ?", en: "How long does the trip take?" } },
    { de: "Du musst (einmal) umsteigen.", tr: { ar: "عليك التبديل (مرّة).", fr: "Tu dois changer (une fois).", en: "You have to change (once)." } },
  ],
  dialog: [
    { speaker: "Kai", de: "Fahren wir morgen mit dem Auto in die Stadt?", tr: { ar: "نذهب غداً بالسيّارة إلى المدينة؟", fr: "On va en ville en voiture demain ?", en: "Shall we drive into the city tomorrow?" } },
    { speaker: "Lea", de: "Mit dem Auto? Auf keinen Fall! Da ist immer Stau.", tr: { ar: "بالسيّارة؟ قطعاً لا! هناك ازدحام دائماً.", fr: "En voiture ? En aucun cas ! Il y a toujours des bouchons.", en: "By car? No way! There's always a traffic jam." } },
    { speaker: "Kai", de: "Und wie sollen wir sonst hinkommen?", tr: { ar: "وكيف نصل إذن؟", fr: "Et comment devrions-nous y aller sinon ?", en: "And how should we get there then?" } },
    { speaker: "Lea", de: "Wir nehmen die U-Bahn. Die ist schneller und umweltfreundlicher.", tr: { ar: "نأخذ المترو. فهو أسرع وأصدق للبيئة.", fr: "On prend le métro. Il est plus rapide et plus écologique.", en: "We'll take the underground. It's faster and more eco-friendly." } },
    { speaker: "Kai", de: "Okay. Müssen wir umsteigen?", tr: { ar: "حسناً. هل علينا التبديل؟", fr: "D'accord. Doit-on changer ?", en: "Okay. Do we have to change?" } },
    { speaker: "Lea", de: "Einmal. Aber die Fahrt dauert nur 20 Minuten. Lass uns pünktlich losfahren!", tr: { ar: "مرّة. لكنّ الرحلة 20 دقيقة فقط. لننطلق في الوقت!", fr: "Une fois. Mais le trajet ne dure que 20 minutes. Partons à l'heure !", en: "Once. But the trip is only 20 minutes. Let's leave on time!" } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Durchsage", de: "Die U-Bahn Linie 2 fährt heute nicht. Bitte nehmen Sie den Bus.", tr: { ar: "خطّ المترو 2 لا يعمل اليوم. يُرجى أخذ الحافلة.", fr: "La ligne de métro 2 ne circule pas aujourd'hui. Prenez le bus.", en: "Underground line 2 isn't running today. Please take the bus." } },
      { speaker: "Reisende", de: "Nicht schon wieder! Dann komme ich zu spät zur Arbeit.", tr: { ar: "ليس مجدّداً! عندها سأتأخّر عن العمل.", fr: "Pas encore ! Alors je vais arriver en retard au travail.", en: "Not again! Then I'll be late for work." } },
      { speaker: "Mann", de: "Nehmen Sie doch die Straßenbahn, die fährt parallel.", tr: { ar: "خذ الترام، فهو يسير بالموازاة.", fr: "Prenez donc le tram, il circule en parallèle.", en: "Just take the tram, it runs in parallel." } },
      { speaker: "Reisende", de: "Gute Idee, danke! Dann muss ich nur einmal umsteigen.", tr: { ar: "فكرة جيّدة، شكراً! عندها عليّ التبديل مرّة فقط.", fr: "Bonne idée, merci ! Je n'aurai qu'à changer une fois.", en: "Good idea, thanks! Then I only have to change once." } },
    ],
    questions: [
      { q: { de: "Welches Verkehrsmittel fährt heute nicht?", ar: "أيّ وسيلة لا تعمل اليوم؟", fr: "Quel moyen de transport ne circule pas aujourd'hui ?", en: "Which means of transport isn't running today?" }, a: { de: "Die U-Bahn Linie 2.", ar: "خطّ المترو 2.", fr: "La ligne de métro 2.", en: "Underground line 2." } },
      { q: { de: "Was nimmt die Reisende stattdessen?", ar: "ماذا تأخذ المسافرة بدلاً من ذلك؟", fr: "Que prend la voyageuse à la place ?", en: "What does the traveller take instead?" }, a: { de: "Die Straßenbahn.", ar: "الترام.", fr: "Le tram.", en: "The tram." } },
    ],
    speaking: [
      { de: "Schlagen Sie ein Verkehrsmittel vor und begründen Sie.", ar: "اقترح وسيلة نقل وبرّر اختيارك.", fr: "Proposez un moyen de transport et justifiez.", en: "Suggest a means of transport and give a reason." },
      { de: "Lehnen Sie einen Vorschlag ab (Auf keinen Fall!).", ar: "ارفض اقتراحاً (Auf keinen Fall!).", fr: "Refusez une proposition (Auf keinen Fall !).", en: "Refuse a suggestion (Auf keinen Fall!)." },
    ],
  },
  lesenSchreiben: {
    text: "In meiner Stadt gibt es viele Möglichkeiten, von A nach B zu kommen. Ich fahre fast nie mit dem Auto – auf keinen Fall in die Innenstadt, denn dort ist immer Stau und Parken ist teuer. Am liebsten fahre ich mit dem Fahrrad, weil das schnell und umweltfreundlich ist. Wenn das Wetter schlecht ist, nehme ich die U-Bahn. Sie ist pünktlich und ich muss nur einmal umsteigen. Für kurze Wege gehe ich einfach zu Fuß. Mein Tipp: Schau vorher auf den Fahrplan, dann verpasst du deinen Bus nicht.",
    textTr: {
      ar: "في مدينتي إمكانات كثيرة للتنقّل من مكان إلى آخر. لا أذهب أبداً تقريباً بالسيّارة — قطعاً لا إلى وسط المدينة، لأنّ هناك ازدحاماً دائماً والركن غالٍ. أحبّ أكثر الذهاب بالدرّاجة، لأنّها سريعة وصديقة للبيئة. عندما يكون الطقس سيّئاً آخذ المترو. فهو في الوقت وعليّ التبديل مرّة واحدة فقط. للمسافات القصيرة أمشي ببساطة. نصيحتي: انظر أوّلاً إلى جدول المواعيد، فلا تفوتك حافلتك.",
      fr: "Dans ma ville, il y a beaucoup de possibilités pour aller d'un point à un autre. Je ne prends presque jamais la voiture – en aucun cas dans le centre, car il y a toujours des embouteillages et le stationnement est cher. Je préfère le vélo, parce que c'est rapide et écologique. Quand il fait mauvais, je prends le métro. Il est à l'heure et je ne dois changer qu'une fois. Pour les courts trajets, je vais simplement à pied. Mon conseil : regarde d'abord l'horaire, comme ça tu ne rates pas ton bus.",
      en: "In my city there are many ways to get from A to B. I almost never drive – no way into the city centre, because there's always a traffic jam and parking is expensive. I like cycling best, because it's fast and eco-friendly. When the weather is bad, I take the underground. It's on time and I only have to change once. For short distances I simply walk. My tip: check the timetable first, then you won't miss your bus.",
    },
    questions: [
      { q: { de: "Warum fährt der Autor nicht ins Zentrum mit dem Auto?", ar: "لماذا لا يذهب الكاتب إلى المركز بالسيّارة؟", fr: "Pourquoi l'auteur ne va-t-il pas au centre en voiture ?", en: "Why doesn't the author drive into the centre?" }, a: { de: "Wegen Stau und teurem Parken.", ar: "بسبب الازدحام والركن الغالي.", fr: "À cause des embouteillages et du stationnement cher.", en: "Because of traffic jams and expensive parking." } },
      { q: { de: "Was macht er bei schlechtem Wetter?", ar: "ماذا يفعل عند الطقس السيّئ؟", fr: "Que fait-il par mauvais temps ?", en: "What does he do in bad weather?" }, a: { de: "Er nimmt die U-Bahn.", ar: "يأخذ المترو.", fr: "Il prend le métro.", en: "He takes the underground." } },
    ],
    writingPrompt: { ar: "اكتب عن تنقّلك في المدينة (mit dem/der + auf keinen Fall + lieber).", fr: "Écrivez sur vos déplacements en ville (mit dem/der + auf keinen Fall + lieber).", en: "Write about getting around your city (mit dem/der + auf keinen Fall + lieber)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الحديث عن التنقّل، واستعمال mit + Dativ للوسيلة، والرفض/الموافقة بقوّة، واقتراح وسيلة والردّ.",
      fr: "Vous avez appris à parler de mobilité, mit + datif pour le moyen, refuser/accepter avec force, proposer et répondre.",
      en: "You learned to talk about mobility, mit + dative for the means, strong refusal/agreement, and suggesting/responding.",
    },
    vocab: ["das Verkehrsmittel / der Bus / die U-Bahn / die Straßenbahn", "das Fahrrad / das Auto / die Haltestelle / die Fahrkarte", "umsteigen / zu Fuß gehen / dauern / verpassen", "der Stau / der Fahrplan", "auf keinen Fall / unbedingt / lieber"],
    grammar: [
      { ar: "mit + dem/der + وسيلة النقل (Dativ)", fr: "mit + dem/der + moyen (datif)", en: "mit + dem/der + means (dative)" },
      { ar: "الرفض/الموافقة: auf keinen Fall / unbedingt / lieber", fr: "refus/accord : auf keinen Fall / unbedingt / lieber", en: "refusal/agreement: auf keinen Fall / unbedingt / lieber" },
      { ar: "اقتراح: Nehmen wir …? والردّ", fr: "proposition : Nehmen wir … ? et réponse", en: "suggestion: Nehmen wir …? and response" },
    ],
    expressions: ["Ich fahre mit der U-Bahn.", "Auf keinen Fall!", "Lieber mit dem Rad."],
  },
  wiederholung: {
    overview: {
      ar: "راجع mit + Dativ وتعابير الرفض/الموافقة، وتدرّب على اقتراح وسيلة والردّ.",
      fr: "Révisez mit + datif et les expressions de refus/accord ; proposez un moyen et répondez.",
      en: "Review mit + dative and refusal/agreement phrases; suggest a means and respond.",
    },
    points: [
      { de: "mit dem Bus / mit der U-Bahn", ar: "الوسيلة في Dativ.", fr: "le moyen au datif.", en: "the means in dative." },
      { de: "Auf keinen Fall! / unbedingt / lieber", ar: "رفض/موافقة/تفضيل.", fr: "refus/accord/préférence.", en: "refusal/agreement/preference." },
      { de: "Du musst einmal umsteigen.", ar: "التبديل.", fr: "changer.", en: "changing transport." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "أكمل mit + (مؤنّث U-Bahn).", fr: "Complétez mit + (fém. U-Bahn).", en: "Complete mit + (fem. U-Bahn)." }, question: "Ich fahre mit ___ U-Bahn.", options: ["der", "die", "dem"], correct: 0 },
    { id: "ue2", type: "mcq", prompt: { ar: "أكمل mit + (محايد Fahrrad).", fr: "Complétez mit + (neutre Fahrrad).", en: "Complete mit + (neuter Fahrrad)." }, question: "Sie fährt mit ___ Fahrrad.", options: ["dem", "das", "der"], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق التعبير مع معناه.", fr: "Associez l'expression à son sens.", en: "Match the expression to its meaning." },
      pairs: [
        { de: "auf keinen Fall", tr: { ar: "قطعاً لا", fr: "en aucun cas", en: "no way" } },
        { de: "unbedingt", tr: { ar: "حتماً", fr: "absolument", en: "definitely" } },
        { de: "lieber", tr: { ar: "أفضّل", fr: "plutôt", en: "rather" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل تعبير «سيراً على الأقدام».", fr: "Complétez « à pied ».", en: "Fill in “on foot”." }, question: "Für kurze Wege gehe ich zu ___.", answer: "Fuß" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر mit + الحالة الصحيحة (der Bus).", fr: "Choisissez mit + le bon cas (der Bus).", en: "Choose mit + correct case (der Bus)." }, question: "Ich fahre mit ___ Bus.", options: ["dem", "den", "der"], correct: 0 },
    { id: "t2", type: "mcq", prompt: { ar: "اختر الردّ الرافض بقوّة.", fr: "Choisissez le refus catégorique.", en: "Choose the flat refusal." }, question: "Mit dem Auto? ___", options: ["Auf keinen Fall!", "Unbedingt!", "Gute Idee!"], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "أكمل الفعل المنفصل (التبديل).", fr: "Complétez le verbe séparable (changer).", en: "Fill in the separable verb (change)." }, question: "Du musst einmal ___. (umsteigen)", answer: "umsteigen" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «der Stau»؟", fr: "Que signifie « der Stau » ?", en: "What does “der Stau” mean?" }, question: "der Stau", options: ["الازدحام المروري / l'embouteillage / the traffic jam", "المحطّة / l'arrêt / the stop", "التذكرة / le billet / the ticket"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «umweltfreundlich»؟", fr: "Que signifie « umweltfreundlich » ?", en: "What does “umweltfreundlich” mean?" }, question: "umweltfreundlich", options: ["صديق للبيئة / écologique / eco-friendly", "في الوقت / à l'heure / on time", "سريع / rapide / fast"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.1 · Lektion 11 — „Da wäre ich jetzt auch gern mit dabei!“          */
/* (Urlaub & Reisen) · Grammatik: Konjunktiv II wäre/hätte · würde + Inf.   */
/* ===================================================================== */

const L11: LessonContent = {
  lernziele: [
    { ar: "الحديث عن العطلة والسفر والأمنيات.", fr: "Parler des vacances, des voyages et des souhaits.", en: "Talk about holidays, travel and wishes." },
    { ar: "التعبير عن الأمنية بـ wäre / hätte (Konjunktiv II).", fr: "Exprimer le souhait avec wäre / hätte (Konjunktiv II).", en: "Express wishes with wäre / hätte (Konjunktiv II)." },
    { ar: "استعمال würde + مصدر للتمنّي/الافتراض.", fr: "Utiliser würde + infinitif pour le souhait/l'hypothèse.", en: "Use würde + infinitive for wishes/hypotheses." },
    { ar: "التعبير بأدب عن الرغبات في السفر.", fr: "Exprimer poliment ses envies de voyage.", en: "Politely express travel wishes." },
  ],
  wortschatz: [
    { de: "Urlaub", article: "der", plural: "Urlaube", tr: { ar: "العطلة / الإجازة", fr: "les vacances", en: "the holiday" }, example: { de: "Im Sommer mache ich Urlaub.", ar: "في الصيف آخذ إجازة.", fr: "En été, je prends des vacances.", en: "In summer I go on holiday." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Reise", article: "die", plural: "Reisen", tr: { ar: "الرحلة / السفر", fr: "le voyage", en: "the trip" }, example: { de: "Die Reise war wunderbar.", ar: "كانت الرحلة رائعة.", fr: "Le voyage était merveilleux.", en: "The trip was wonderful." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Strand", article: "der", plural: "Strände", tr: { ar: "الشاطئ", fr: "la plage", en: "the beach" }, example: { de: "Wir liegen am Strand.", ar: "نستلقي على الشاطئ.", fr: "Nous sommes allongés sur la plage.", en: "We lie on the beach." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Berg", article: "der", plural: "Berge", tr: { ar: "الجبل", fr: "la montagne", en: "the mountain" }, example: { de: "Im Urlaub wandern wir in den Bergen.", ar: "في العطلة نتنزّه في الجبال.", fr: "En vacances, nous randonnons en montagne.", en: "On holiday we hike in the mountains." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Hotel", article: "das", plural: "Hotels", tr: { ar: "الفندق", fr: "l'hôtel", en: "the hotel" }, example: { de: "Das Hotel liegt am Meer.", ar: "يقع الفندق على البحر.", fr: "L'hôtel est au bord de la mer.", en: "The hotel is by the sea." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Meer", article: "das", plural: "Meere", tr: { ar: "البحر", fr: "la mer", en: "the sea" }, example: { de: "Ich liebe das Meer.", ar: "أحبّ البحر.", fr: "J'adore la mer.", en: "I love the sea." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Koffer", article: "der", plural: "Koffer", tr: { ar: "الحقيبة", fr: "la valise", en: "the suitcase" }, example: { de: "Ich packe meinen Koffer.", ar: "أحزم حقيبتي.", fr: "Je fais ma valise.", en: "I'm packing my suitcase." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "verreisen", tr: { ar: "يسافر", fr: "partir en voyage", en: "to travel away" }, example: { de: "Wir verreisen nächste Woche.", ar: "نسافر الأسبوع القادم.", fr: "Nous partons en voyage la semaine prochaine.", en: "We're travelling next week." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "buchen", tr: { ar: "يحجز", fr: "réserver", en: "to book" }, example: { de: "Ich buche einen Flug.", ar: "أحجز رحلة طيران.", fr: "Je réserve un vol.", en: "I'm booking a flight." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "sich erholen", tr: { ar: "يستجمّ / يرتاح", fr: "se reposer", en: "to relax / recover" }, example: { de: "Im Urlaub erhole ich mich.", ar: "في العطلة أستجمّ.", fr: "En vacances, je me repose.", en: "On holiday I relax." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "besichtigen", tr: { ar: "يزور / يتفقّد (معالم)", fr: "visiter (monuments)", en: "to go sightseeing" }, example: { de: "Wir besichtigen die Altstadt.", ar: "نزور المدينة القديمة.", fr: "Nous visitons la vieille ville.", en: "We go sightseeing in the old town." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "der Flug", tr: { ar: "رحلة الطيران", fr: "le vol", en: "the flight" }, example: { de: "Der Flug dauert drei Stunden.", ar: "تستغرق رحلة الطيران ثلاث ساعات.", fr: "Le vol dure trois heures.", en: "The flight takes three hours." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "die Unterkunft", tr: { ar: "مكان الإقامة", fr: "l'hébergement", en: "the accommodation" }, example: { de: "Die Unterkunft war günstig.", ar: "كان مكان الإقامة رخيصاً.", fr: "L'hébergement était bon marché.", en: "The accommodation was cheap." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "wäre", tr: { ar: "لكان / أتمنّى لو كان (sein)", fr: "serait / j'aimerais être (sein)", en: "would be (sein)" }, example: { de: "Da wäre ich gern dabei!", ar: "أتمنّى لو كنت هناك!", fr: "J'aimerais bien y être !", en: "I'd love to be there!" }, category: { ar: "Konjunktiv II", fr: "Konjunktiv II", en: "Konjunktiv II" } },
    { de: "hätte", tr: { ar: "لكان لديّ (haben)", fr: "aurait / j'aimerais avoir (haben)", en: "would have (haben)" }, example: { de: "Ich hätte gern mehr Zeit.", ar: "أتمنّى لو كان لديّ وقت أكثر.", fr: "J'aimerais avoir plus de temps.", en: "I'd like to have more time." }, category: { ar: "Konjunktiv II", fr: "Konjunktiv II", en: "Konjunktiv II" } },
    { de: "würde", tr: { ar: "لـ (مساعد التمنّي) + مصدر", fr: "conditionnel (würde) + infinitif", en: "would (würde) + infinitive" }, example: { de: "Ich würde gern nach Italien reisen.", ar: "أودّ السفر إلى إيطاليا.", fr: "J'aimerais voyager en Italie.", en: "I'd like to travel to Italy." }, category: { ar: "Konjunktiv II", fr: "Konjunktiv II", en: "Konjunktiv II" } },
    { de: "günstig", tr: { ar: "رخيص / بسعر جيّد", fr: "avantageux / bon marché", en: "reasonably priced" }, example: { de: "Der Flug war günstig.", ar: "كانت رحلة الطيران رخيصة.", fr: "Le vol était bon marché.", en: "The flight was cheap." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "erholsam", tr: { ar: "مريح / مُستجِمّ", fr: "reposant", en: "relaxing" }, example: { de: "Der Urlaub war erholsam.", ar: "كانت العطلة مريحة.", fr: "Les vacances étaient reposantes.", en: "The holiday was relaxing." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "neidisch", tr: { ar: "غيور / حسود", fr: "jaloux / envieux", en: "envious" }, example: { de: "Ich bin ein bisschen neidisch!", ar: "أنا غيور قليلاً!", fr: "Je suis un peu jaloux !", en: "I'm a little envious!" }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "die Postkarte", tr: { ar: "البطاقة البريدية", fr: "la carte postale", en: "the postcard" }, example: { de: "Ich schreibe dir eine Postkarte.", ar: "أكتب لك بطاقة بريدية.", fr: "Je t'écris une carte postale.", en: "I'll write you a postcard." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
  ],
  grammatik: [
    {
      title: { ar: "Konjunktiv II: wäre (sein) وhätte (haben)", fr: "Konjunktiv II : wäre (sein) et hätte (haben)", en: "Konjunktiv II: wäre (sein) and hätte (haben)" },
      explanation: {
        ar: "للتمنّي والتعبير المهذّب نستعمل صيغة الاحتمال: sein→wäre، haben→hätte. التصريف: ich wäre/hätte، du wärst/hättest، er wäre/hätte، wir wären/hätten. «Da wäre ich gern dabei!» / «Ich hätte gern mehr Urlaub».",
        fr: "Pour le souhait et la politesse, on utilise le Konjunktiv II : sein→wäre, haben→hätte. Conjugaison : ich wäre/hätte, du wärst/hättest, er wäre/hätte, wir wären/hätten. « Da wäre ich gern dabei ! » / « Ich hätte gern plus de vacances ».",
        en: "For wishes and politeness use Konjunktiv II: sein→wäre, haben→hätte. Conjugation: ich wäre/hätte, du wärst/hättest, er wäre/hätte, wir wären/hätten. “Da wäre ich gern dabei!” / “Ich hätte gern more holiday”.",
      },
      table: {
        headers: ["Person", "wäre (sein)", "hätte (haben)"],
        rows: [
          ["ich", "wäre", "hätte"],
          ["du", "wärst", "hättest"],
          ["er/sie/es", "wäre", "hätte"],
          ["wir/sie/Sie", "wären", "hätten"],
        ],
      },
      examples: [
        { de: "Da wäre ich jetzt auch gern mit dabei!", ar: "كم أتمنّى لو كنت هناك أيضاً الآن!", fr: "J'aimerais bien y être aussi maintenant !", en: "I'd love to be there too right now!" },
        { de: "Ich hätte gern eine Woche am Meer.", ar: "أتمنّى لو كان لديّ أسبوع على البحر.", fr: "J'aimerais bien une semaine à la mer.", en: "I'd love a week by the sea." },
      ],
      mistakes: [
        { wrong: "Da würde ich gern dabei.", right: "Da wäre ich gern dabei.", note: { ar: "مع sein نستعمل wäre لا würde sein.", fr: "Avec sein, on utilise wäre, pas würde sein.", en: "With sein use wäre, not würde sein." } },
      ],
    },
    {
      title: { ar: "würde + مصدر (التمنّي/الافتراض)", fr: "würde + infinitif (souhait/hypothèse)", en: "würde + infinitive (wish/hypothesis)" },
      explanation: {
        ar: "لمعظم الأفعال نكوّن الاحتمال بـ «würde + مصدر»: «Ich würde gern nach Italien reisen». würde تُصرَّف (ich würde, du würdest, er würde, wir würden) والمصدر في النهاية. غالباً مع «gern».",
        fr: "Pour la plupart des verbes, on forme le conditionnel avec « würde + infinitif » : « Ich würde gern nach Italien reisen ». würde se conjugue (ich würde, du würdest, …) et l'infinitif en fin. Souvent avec « gern ».",
        en: "For most verbs form the conditional with “würde + infinitive”: “Ich würde gern nach Italien reisen”. würde is conjugated (ich würde, du würdest, …) and the infinitive goes last. Often with “gern”.",
      },
      examples: [
        { de: "Ich würde gern eine Weltreise machen.", ar: "أودّ القيام برحلة حول العالم.", fr: "J'aimerais faire un tour du monde.", en: "I'd love to go on a world trip." },
        { de: "Würdest du lieber ans Meer oder in die Berge fahren?", ar: "هل تفضّل الذهاب إلى البحر أم الجبال؟", fr: "Préférerais-tu aller à la mer ou à la montagne ?", en: "Would you rather go to the sea or the mountains?" },
      ],
      mistakes: [
        { wrong: "Ich würde gern nach Italien reise.", right: "Ich würde gern nach Italien reisen.", note: { ar: "بعد würde يأتي المصدر (reisen).", fr: "Après würde, l'infinitif (reisen).", en: "After würde use the infinitive (reisen)." } },
      ],
    },
    {
      title: { ar: "التعبير المهذّب عن الرغبة", fr: "Exprimer poliment une envie", en: "Politely expressing a wish" },
      explanation: {
        ar: "نجمع Konjunktiv II مع «gern» للتعبير المهذّب: «Ich hätte gern …»، «Ich würde gern …»، «Das wäre schön». أقلّ حدّة من المضارع، وهي مفيدة للرغبات والطلبات في السفر.",
        fr: "On combine le Konjunktiv II avec « gern » pour la politesse : « Ich hätte gern … », « Ich würde gern … », « Das wäre schön ». Plus doux que le présent, utile pour envies et demandes de voyage.",
        en: "Combine Konjunktiv II with “gern” for politeness: “Ich hätte gern …”, “Ich würde gern …”, “Das wäre schön”. Softer than the present, useful for travel wishes and requests.",
      },
      examples: [
        { de: "Das wäre ein toller Urlaub!", ar: "لكانت عطلة رائعة!", fr: "Ce seraient de super vacances !", en: "That would be a great holiday!" },
        { de: "Ich hätte gern ein Zimmer mit Meerblick.", ar: "أودّ غرفة بإطلالة على البحر.", fr: "J'aimerais une chambre avec vue sur la mer.", en: "I'd like a room with a sea view." },
      ],
    },
  ],
  redemittel: [
    { de: "Ich würde gern (einmal) …", tr: { ar: "أودّ (ذات مرّة) …", fr: "J'aimerais (une fois) …", en: "I'd love to (one day) …" } },
    { de: "Da wäre ich gern dabei!", tr: { ar: "كم أتمنّى لو كنت هناك!", fr: "J'aimerais bien y être !", en: "I'd love to be there!" } },
    { de: "Ich hätte gern …", tr: { ar: "أودّ …", fr: "J'aimerais …", en: "I'd like …" } },
    { de: "Das wäre schön / toll / erholsam.", tr: { ar: "لكان ذلك جميلاً / رائعاً / مريحاً.", fr: "Ce serait beau / génial / reposant.", en: "That would be nice / great / relaxing." } },
    { de: "Würdest du lieber … oder …?", tr: { ar: "هل تفضّل … أم …؟", fr: "Préférerais-tu … ou … ?", en: "Would you rather … or …?" } },
    { de: "Im Urlaub möchte ich mich erholen.", tr: { ar: "في العطلة أريد أن أستجمّ.", fr: "En vacances, je veux me reposer.", en: "On holiday I want to relax." } },
  ],
  dialog: [
    { speaker: "Nina", de: "Schau mal, hier ist ein Foto vom Strand in Griechenland!", tr: { ar: "انظر، هذه صورة للشاطئ في اليونان!", fr: "Regarde, voici une photo de la plage en Grèce !", en: "Look, here's a photo of the beach in Greece!" } },
    { speaker: "Lars", de: "Wow, da wäre ich jetzt auch gern mit dabei!", tr: { ar: "واو، كم أتمنّى لو كنت هناك أيضاً الآن!", fr: "Waouh, j'aimerais bien y être aussi maintenant !", en: "Wow, I'd love to be there too right now!" } },
    { speaker: "Nina", de: "Wohin würdest du denn am liebsten reisen?", tr: { ar: "إلى أين تودّ السفر أكثر شيء؟", fr: "Où aimerais-tu voyager le plus ?", en: "Where would you most like to travel?" } },
    { speaker: "Lars", de: "Ich würde gern nach Italien fahren und die Altstädte besichtigen.", tr: { ar: "أودّ الذهاب إلى إيطاليا وزيارة المدن القديمة.", fr: "J'aimerais aller en Italie et visiter les vieilles villes.", en: "I'd love to go to Italy and go sightseeing in the old towns." } },
    { speaker: "Nina", de: "Das wäre toll! Und hättest du lieber Strand oder Berge?", tr: { ar: "لكان ذلك رائعاً! وهل تفضّل الشاطئ أم الجبال؟", fr: "Ce serait génial ! Et préférerais-tu la plage ou la montagne ?", en: "That would be great! And would you rather have beach or mountains?" } },
    { speaker: "Lars", de: "Beides! Aber zum Erholen hätte ich am liebsten eine Woche am Meer.", tr: { ar: "كلاهما! لكن للاستجمام أودّ أكثر شيء أسبوعاً على البحر.", fr: "Les deux ! Mais pour me reposer, j'aimerais surtout une semaine à la mer.", en: "Both! But to relax I'd most like a week by the sea." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Reisebüro", de: "Guten Tag, wie kann ich Ihnen helfen?", tr: { ar: "مرحباً، كيف يمكنني مساعدتك؟", fr: "Bonjour, comment puis-je vous aider ?", en: "Hello, how can I help you?" } },
      { speaker: "Kundin", de: "Ich würde gern eine Reise nach Spanien buchen.", tr: { ar: "أودّ حجز رحلة إلى إسبانيا.", fr: "J'aimerais réserver un voyage en Espagne.", en: "I'd like to book a trip to Spain." } },
      { speaker: "Reisebüro", de: "Gern. Hätten Sie lieber ein Hotel am Strand oder in der Stadt?", tr: { ar: "بكلّ سرور. هل تفضّلين فندقاً على الشاطئ أم في المدينة؟", fr: "Volontiers. Préféreriez-vous un hôtel à la plage ou en ville ?", en: "Sure. Would you prefer a hotel on the beach or in the city?" } },
      { speaker: "Kundin", de: "Am Strand, bitte. Und es wäre schön, wenn es günstig wäre.", tr: { ar: "على الشاطئ من فضلك. وسيكون جميلاً لو كان رخيصاً.", fr: "À la plage, s'il vous plaît. Et ce serait bien si c'était bon marché.", en: "On the beach, please. And it would be nice if it were cheap." } },
    ],
    questions: [
      { q: { de: "Wohin möchte die Kundin reisen?", ar: "إلى أين تريد الزبونة السفر؟", fr: "Où la cliente veut-elle voyager ?", en: "Where does the customer want to travel?" }, a: { de: "Nach Spanien.", ar: "إلى إسبانيا.", fr: "En Espagne.", en: "To Spain." } },
      { q: { de: "Welches Hotel hätte sie gern?", ar: "أيّ فندق تودّ؟", fr: "Quel hôtel aimerait-elle ?", en: "Which hotel would she like?" }, a: { de: "Ein günstiges Hotel am Strand.", ar: "فندقاً رخيصاً على الشاطئ.", fr: "Un hôtel bon marché à la plage.", en: "A cheap hotel on the beach." } },
    ],
    speaking: [
      { de: "Sagen Sie, wohin Sie gern reisen würden.", ar: "قل إلى أين تودّ السفر.", fr: "Dites où vous aimeriez voyager.", en: "Say where you'd like to travel." },
      { de: "Äußern Sie einen Wunsch mit „Das wäre …“.", ar: "عبّر عن أمنية بـ «Das wäre …».", fr: "Exprimez un souhait avec « Das wäre … ».", en: "Express a wish with “Das wäre …”." },
    ],
  },
  lesenSchreiben: {
    text: "Liebe Sara, viele Grüße aus Italien! Hier ist es wunderschön. Unser Hotel liegt direkt am Meer und war zum Glück ziemlich günstig. Gestern haben wir die Altstadt besichtigt, und heute liegen wir am Strand und erholen uns. Das Essen ist fantastisch! Ich würde am liebsten noch eine Woche bleiben. Wenn du hier wärst, würdest du es lieben – da wärst du bestimmt auch gern mit dabei! Nächstes Jahr sollten wir unbedingt zusammen verreisen. Das wäre doch schön, oder? Ich schreibe dir bald wieder. Liebe Grüße, Jana.",
    textTr: {
      ar: "عزيزتي سارة، تحياتي من إيطاليا! المكان هنا رائع. يقع فندقنا مباشرةً على البحر وكان لحسن الحظّ رخيصاً إلى حدّ ما. أمس زُرنا المدينة القديمة، واليوم نستلقي على الشاطئ ونستجمّ. الطعام رائع! أودّ لو أبقى أسبوعاً آخر. لو كنتِ هنا لأحببتِه — كم كنتِ ستتمنّين لو كنتِ هنا أيضاً! العام القادم علينا حتماً أن نسافر معاً. لكان ذلك جميلاً، أليس كذلك؟ سأكتب لك قريباً مجدّداً. تحياتي، يانا.",
      fr: "Chère Sara, un grand bonjour d'Italie ! Ici, c'est magnifique. Notre hôtel est juste au bord de la mer et était heureusement assez bon marché. Hier, nous avons visité la vieille ville, et aujourd'hui, nous sommes à la plage et nous nous reposons. La nourriture est fantastique ! J'aimerais rester encore une semaine. Si tu étais là, tu adorerais – tu aimerais sûrement y être aussi ! L'année prochaine, nous devrions absolument voyager ensemble. Ce serait beau, non ? Je t'écris bientôt. Bises, Jana.",
      en: "Dear Sara, greetings from Italy! It's beautiful here. Our hotel is right by the sea and was luckily quite cheap. Yesterday we went sightseeing in the old town, and today we're lying on the beach and relaxing. The food is fantastic! I'd love to stay another week. If you were here, you'd love it – you'd surely love to be here too! Next year we should definitely travel together. That would be nice, wouldn't it? I'll write to you again soon. Best wishes, Jana.",
    },
    questions: [
      { q: { de: "Wo liegt das Hotel?", ar: "أين يقع الفندق؟", fr: "Où se trouve l'hôtel ?", en: "Where is the hotel?" }, a: { de: "Direkt am Meer.", ar: "مباشرةً على البحر.", fr: "Juste au bord de la mer.", en: "Right by the sea." } },
      { q: { de: "Was möchte Jana am liebsten?", ar: "ماذا تودّ يانا أكثر شيء؟", fr: "Que préférerait Jana ?", en: "What would Jana most like?" }, a: { de: "Noch eine Woche bleiben.", ar: "البقاء أسبوعاً آخر.", fr: "Rester encore une semaine.", en: "To stay another week." } },
    ],
    writingPrompt: { ar: "اكتب بطاقة بريدية بأمنيات سفر (würde gern + wäre/hätte).", fr: "Écrivez une carte postale avec des envies de voyage (würde gern + wäre/hätte).", en: "Write a postcard with travel wishes (würde gern + wäre/hätte)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الحديث عن السفر والأمنيات، وKonjunktiv II (wäre/hätte)، وwürde + مصدر، والتعبير المهذّب عن الرغبة.",
      fr: "Vous avez appris à parler de voyage et de souhaits, le Konjunktiv II (wäre/hätte), würde + infinitif et l'expression polie de l'envie.",
      en: "You learned to talk about travel and wishes, Konjunktiv II (wäre/hätte), würde + infinitive, and politely expressing desire.",
    },
    vocab: ["der Urlaub / die Reise / der Flug / die Unterkunft", "der Strand / der Berg / das Meer / das Hotel", "verreisen / buchen / besichtigen / sich erholen", "wäre / hätte / würde", "günstig / erholsam / neidisch"],
    grammar: [
      { ar: "Konjunktiv II: wäre (sein) / hätte (haben)", fr: "Konjunktiv II : wäre (sein) / hätte (haben)", en: "Konjunktiv II: wäre (sein) / hätte (haben)" },
      { ar: "würde + مصدر (في النهاية) للتمنّي", fr: "würde + infinitif (en fin) pour le souhait", en: "würde + infinitive (at the end) for wishes" },
      { ar: "التعبير المهذّب: Ich hätte/würde gern …", fr: "politesse : Ich hätte/würde gern …", en: "politeness: Ich hätte/würde gern …" },
    ],
    expressions: ["Da wäre ich gern dabei!", "Ich würde gern nach … reisen.", "Das wäre schön."],
  },
  wiederholung: {
    overview: {
      ar: "راجع wäre/hätte وwürde + مصدر، وتدرّب على التعبير عن أمنيات السفر.",
      fr: "Révisez wäre/hätte et würde + infinitif ; exprimez des envies de voyage.",
      en: "Review wäre/hätte and würde + infinitive; express travel wishes.",
    },
    points: [
      { de: "Da wäre ich gern dabei!", ar: "wäre من sein.", fr: "wäre de sein.", en: "wäre from sein." },
      { de: "Ich hätte gern mehr Urlaub.", ar: "hätte من haben.", fr: "hätte de haben.", en: "hätte from haben." },
      { de: "Ich würde gern reisen.", ar: "würde + مصدر.", fr: "würde + infinitif.", en: "würde + infinitive." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "fill", prompt: { ar: "صرّف wäre لـ ich.", fr: "Conjuguez wäre pour ich.", en: "Conjugate wäre for ich." }, question: "Da ___ ich gern dabei! (sein, K II)", answer: "wäre" },
    { id: "ue2", type: "mcq", prompt: { ar: "اختر مكان المصدر بعد würde.", fr: "Choisissez la place de l'infinitif après würde.", en: "Choose the infinitive placement after würde." }, question: "richtig:", options: ["Ich würde gern nach Italien reisen.", "Ich würde gern nach Italien reise.", "Ich würde reisen gern nach Italien."], correct: 0 },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الصيغة مع أصلها.", fr: "Associez la forme à son verbe.", en: "Match the form to its verb." },
      pairs: [
        { de: "wäre", tr: { ar: "من sein", fr: "de sein", en: "from sein" } },
        { de: "hätte", tr: { ar: "من haben", fr: "de haben", en: "from haben" } },
        { de: "würde", tr: { ar: "+ مصدر", fr: "+ infinitif", en: "+ infinitive" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "صرّف hätte لـ ich.", fr: "Conjuguez hätte pour ich.", en: "Conjugate hätte for ich." }, question: "Ich ___ gern mehr Zeit. (haben, K II)", answer: "hätte" },
  ],
  lektionstest: [
    { id: "t1", type: "fill", prompt: { ar: "صرّف wäre لـ du.", fr: "Conjuguez wäre pour du.", en: "Conjugate wäre for du." }, question: "Wenn du hier ___, würdest du es lieben. (sein, K II)", answer: "wärst" },
    { id: "t2", type: "mcq", prompt: { ar: "اختر صيغة التمنّي الصحيحة (sein).", fr: "Choisissez la bonne forme de souhait (sein).", en: "Choose the correct wish form (sein)." }, question: "Das ___ ein toller Urlaub!", options: ["wäre", "würde", "hätte"], correct: 0 },
    { id: "t3", type: "fill", prompt: { ar: "أكمل مساعد التمنّي + reisen.", fr: "Complétez l'auxiliaire + reisen.", en: "Fill in the conditional auxiliary + reisen." }, question: "Ich ___ gern nach Italien reisen.", answer: "würde" },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «sich erholen»؟", fr: "Que signifie « sich erholen » ?", en: "What does “sich erholen” mean?" }, question: "sich erholen", options: ["يستجمّ / se reposer / to relax", "يحجز / réserver / to book", "يزور / visiter / to sightsee"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «die Unterkunft»؟", fr: "Que signifie « die Unterkunft » ?", en: "What does “die Unterkunft” mean?" }, question: "die Unterkunft", options: ["مكان الإقامة / l'hébergement / the accommodation", "رحلة الطيران / le vol / the flight", "الحقيبة / la valise / the suitcase"], correct: 0 },
  ],
};

/* ===================================================================== */
/* A2.1 · Lektion 12 — „Kopf hoch!“                                      */
/* (Beruf – Freiwilliges Soziales Jahr) · Grammatik: Mut machen · Perfekt   */
/* ===================================================================== */

const L12: LessonContent = {
  lernziele: [
    { ar: "الحديث عن السنة الاجتماعية التطوّعية (FSJ) والتجارب.", fr: "Parler de l'année sociale volontaire (FSJ) et des expériences.", en: "Talk about the voluntary social year (FSJ) and experiences." },
    { ar: "التشجيع ومواساة الآخرين: Kopf hoch! / Das schaffst du!", fr: "Encourager et réconforter : Kopf hoch ! / Das schaffst du !", en: "Encourage and reassure: Kopf hoch! / Das schaffst du!" },
    { ar: "سرد التجارب الماضية بالـ Perfekt.", fr: "Raconter des expériences passées au parfait.", en: "Narrate past experiences in the perfect." },
    { ar: "التعبير عن المشاعر والأمل بشأن المستقبل.", fr: "Exprimer émotions et espoir pour l'avenir.", en: "Express feelings and hope about the future." },
  ],
  wortschatz: [
    { de: "Freiwilliges Soziales Jahr (FSJ)", article: "das", plural: "—", tr: { ar: "السنة الاجتماعية التطوّعية", fr: "l'année sociale volontaire", en: "voluntary social year" }, example: { de: "Sie macht ein FSJ im Krankenhaus.", ar: "تقضي سنة تطوّعية في المستشفى.", fr: "Elle fait un service civique à l'hôpital.", en: "She's doing a voluntary social year at the hospital." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Erfahrung", article: "die", plural: "Erfahrungen", tr: { ar: "الخبرة / التجربة", fr: "l'expérience", en: "the experience" }, example: { de: "Das war eine gute Erfahrung.", ar: "كانت تجربة جيّدة.", fr: "C'était une bonne expérience.", en: "That was a good experience." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Praktikum", article: "das", plural: "Praktika", tr: { ar: "التدريب العملي", fr: "le stage", en: "the internship" }, example: { de: "Ich mache ein Praktikum im Kindergarten.", ar: "أقوم بتدريب في روضة أطفال.", fr: "Je fais un stage à la crèche.", en: "I'm doing an internship at the kindergarten." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Ehrenamt", article: "das", plural: "Ehrenämter", tr: { ar: "العمل التطوّعي", fr: "le bénévolat", en: "voluntary work" }, example: { de: "Er engagiert sich im Ehrenamt.", ar: "ينخرط في العمل التطوّعي.", fr: "Il s'engage dans le bénévolat.", en: "He's active in voluntary work." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "Herausforderung", article: "die", plural: "Herausforderungen", tr: { ar: "التحدّي", fr: "le défi", en: "the challenge" }, example: { de: "Der Job war eine große Herausforderung.", ar: "كان العمل تحدّياً كبيراً.", fr: "Le travail était un grand défi.", en: "The job was a big challenge." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "sich engagieren", tr: { ar: "ينخرط / يلتزم (بعمل)", fr: "s'engager", en: "to get involved" }, example: { de: "Ich engagiere mich für Kinder.", ar: "أنخرط من أجل الأطفال.", fr: "Je m'engage pour les enfants.", en: "I get involved for children." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "helfen", tr: { ar: "يساعد", fr: "aider", en: "to help" }, example: { de: "Ich habe alten Menschen geholfen.", ar: "ساعدت كبار السنّ.", fr: "J'ai aidé des personnes âgées.", en: "I helped elderly people." }, category: { ar: "فعل + Dativ", fr: "verbe + datif", en: "verb + dative" } },
    { de: "lernen", tr: { ar: "يتعلّم", fr: "apprendre", en: "to learn" }, example: { de: "Ich habe viel gelernt.", ar: "تعلّمت الكثير.", fr: "J'ai beaucoup appris.", en: "I learned a lot." }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "aufgeben", tr: { ar: "يستسلم / يتخلّى", fr: "abandonner", en: "to give up" }, example: { de: "Gib nicht auf!", ar: "لا تستسلم!", fr: "N'abandonne pas !", en: "Don't give up!" }, category: { ar: "فعل منفصل", fr: "verbe séparable", en: "separable verb" } },
    { de: "schaffen", tr: { ar: "ينجح في / يتدبّر", fr: "y arriver / réussir", en: "to manage" }, example: { de: "Das schaffst du!", ar: "ستنجح في ذلك!", fr: "Tu vas y arriver !", en: "You can do it!" }, category: { ar: "فعل", fr: "verbe", en: "verb" } },
    { de: "Kopf hoch!", tr: { ar: "ارفع رأسك! / شدّ حيلك!", fr: "Courage ! / Haut les cœurs !", en: "Chin up!" }, example: { de: "Kopf hoch, es wird besser!", ar: "شدّ حيلك، سيتحسّن الأمر!", fr: "Courage, ça va s'améliorer !", en: "Chin up, it'll get better!" }, category: { ar: "تعبير", fr: "expression", en: "expression" } },
    { de: "der Mut", tr: { ar: "الشجاعة", fr: "le courage", en: "courage" }, example: { de: "Du brauchst Mut für den Neuanfang.", ar: "تحتاج إلى شجاعة لبداية جديدة.", fr: "Il faut du courage pour un nouveau départ.", en: "You need courage for a fresh start." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "stolz (auf)", tr: { ar: "فخور (بـ)", fr: "fier (de)", en: "proud (of)" }, example: { de: "Ich bin stolz auf das, was ich geschafft habe.", ar: "أنا فخور بما أنجزته.", fr: "Je suis fier de ce que j'ai accompli.", en: "I'm proud of what I've achieved." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "enttäuscht", tr: { ar: "خائب الأمل", fr: "déçu", en: "disappointed" }, example: { de: "Zuerst war ich enttäuscht.", ar: "في البداية كنت خائب الأمل.", fr: "Au début, j'étais déçu.", en: "At first I was disappointed." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "hilfsbereit", tr: { ar: "مستعدّ للمساعدة / خدوم", fr: "serviable", en: "helpful" }, example: { de: "Die Kollegen waren sehr hilfsbereit.", ar: "كان الزملاء خدومين جدّاً.", fr: "Les collègues étaient très serviables.", en: "The colleagues were very helpful." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
    { de: "sich entscheiden", tr: { ar: "يقرّر / يختار", fr: "se décider", en: "to decide" }, example: { de: "Ich habe mich für ein FSJ entschieden.", ar: "قرّرت القيام بسنة تطوّعية.", fr: "J'ai décidé de faire un service civique.", en: "I decided to do a voluntary social year." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "die Zukunft", tr: { ar: "المستقبل", fr: "l'avenir", en: "the future" }, example: { de: "Ich sehe optimistisch in die Zukunft.", ar: "أنظر بتفاؤل إلى المستقبل.", fr: "Je regarde l'avenir avec optimisme.", en: "I look to the future with optimism." }, category: { ar: "اسم", fr: "nom", en: "noun" } },
    { de: "sich verändern", tr: { ar: "يتغيّر", fr: "changer", en: "to change (oneself)" }, example: { de: "Ich habe mich sehr verändert.", ar: "تغيّرت كثيراً.", fr: "J'ai beaucoup changé.", en: "I've changed a lot." }, category: { ar: "فعل انعكاسي", fr: "verbe pronominal", en: "reflexive verb" } },
    { de: "dankbar", tr: { ar: "ممتنّ / شاكر", fr: "reconnaissant", en: "grateful" }, example: { de: "Ich bin für die Zeit sehr dankbar.", ar: "أنا ممتنّ جدّاً لتلك الفترة.", fr: "Je suis très reconnaissant pour cette période.", en: "I'm very grateful for that time." }, category: { ar: "صفة", fr: "adjectif", en: "adjective" } },
  ],
  grammatik: [
    {
      title: { ar: "التشجيع ومواساة الآخرين (Mut machen)", fr: "Encourager et réconforter (Mut machen)", en: "Encouraging and reassuring (Mut machen)" },
      explanation: {
        ar: "للتشجيع نستعمل تعابير ثابتة وأمراً ودّياً: «Kopf hoch!»، «Das schaffst du!»، «Gib nicht auf!»، «Mach dir keine Sorgen!». وغالباً نصيحة بـ «Du solltest …» أو «An deiner Stelle würde ich …».",
        fr: "Pour encourager, on utilise des expressions fixes et l'impératif amical : « Kopf hoch ! », « Das schaffst du ! », « Gib nicht auf ! », « Mach dir keine Sorgen ! ». Souvent un conseil : « Du solltest … » ou « An deiner Stelle würde ich … ».",
        en: "To encourage use fixed phrases and a friendly imperative: “Kopf hoch!”, “Das schaffst du!”, “Gib nicht auf!”, “Mach dir keine Sorgen!”. Often advice: “Du solltest …” or “An deiner Stelle würde ich …”.",
      },
      table: {
        headers: ["Situation", "Mut-mach-Ausdruck"],
        rows: [
          ["Jemand ist traurig", "Kopf hoch! / Das wird schon."],
          ["Jemand zweifelt", "Das schaffst du! / Gib nicht auf!"],
          ["Jemand hat Angst", "Mach dir keine Sorgen!"],
        ],
      },
      examples: [
        { de: "Kopf hoch! Der Anfang ist immer schwer.", ar: "شدّ حيلك! البداية دائماً صعبة.", fr: "Courage ! Le début est toujours difficile.", en: "Chin up! The start is always hard." },
        { de: "Du schaffst das, gib nicht auf!", ar: "ستنجح، لا تستسلم!", fr: "Tu vas y arriver, n'abandonne pas !", en: "You can do it, don't give up!" },
      ],
      mistakes: [
        { wrong: "Du machst keine Sorgen.", right: "Mach dir keine Sorgen!", note: { ar: "فعل انعكاسي + أمر: Mach dir …", fr: "Verbe pronominal + impératif : Mach dir …", en: "Reflexive + imperative: Mach dir …" } },
      ],
    },
    {
      title: { ar: "سرد التجارب بالـ Perfekt", fr: "Raconter les expériences au parfait", en: "Narrating experiences in the perfect" },
      explanation: {
        ar: "لسرد التجربة الماضية نستعمل Perfekt: haben/sein + Partizip II، والفعل الثاني في نهاية الجملة. أمثلة: machen→gemacht، lernen→gelernt، helfen→geholfen، sein→gewesen (مع sein). «Ich habe viel gelernt».",
        fr: "Pour raconter une expérience passée, on utilise le parfait : haben/sein + participe II, en fin de phrase. Ex. : machen→gemacht, lernen→gelernt, helfen→geholfen, sein→gewesen (avec sein). « Ich habe viel gelernt ».",
        en: "To narrate a past experience use the perfect: haben/sein + past participle, verb at the end. E.g.: machen→gemacht, lernen→gelernt, helfen→geholfen, sein→gewesen (with sein). “Ich habe viel gelernt”.",
      },
      table: {
        headers: ["Infinitiv", "Perfekt"],
        rows: [
          ["machen", "hat gemacht"],
          ["lernen", "hat gelernt"],
          ["helfen", "hat geholfen"],
          ["sein", "ist gewesen"],
        ],
      },
      examples: [
        { de: "Während des FSJ habe ich vielen Menschen geholfen.", ar: "خلال السنة التطوّعية ساعدت كثيرين.", fr: "Pendant le service civique, j'ai aidé beaucoup de gens.", en: "During the voluntary year I helped many people." },
        { de: "Das Jahr ist eine tolle Erfahrung gewesen.", ar: "كانت تلك السنة تجربة رائعة.", fr: "Cette année a été une super expérience.", en: "The year has been a great experience." },
      ],
      mistakes: [
        { wrong: "Ich habe viel gelernt in dem Jahr geholfen.", right: "Ich habe in dem Jahr viel gelernt und vielen geholfen.", note: { ar: "كلّ فعل Perfekt له Partizip واحد في النهاية.", fr: "Chaque verbe au parfait a un seul participe en fin.", en: "Each perfect verb has one participle at the end." } },
      ],
    },
    {
      title: { ar: "أفعال انعكاسية للتغيّر والقرار", fr: "Verbes pronominaux : changement et décision", en: "Reflexive verbs: change and decision" },
      explanation: {
        ar: "لوصف التجربة الشخصية نستعمل أفعالاً انعكاسية: sich entscheiden (für + Akk) يقرّر، sich engagieren (für) ينخرط، sich verändern يتغيّر. في الـ Perfekt: «Ich habe mich entschieden / verändert».",
        fr: "Pour décrire l'expérience personnelle : verbes pronominaux : sich entscheiden (für + acc.), sich engagieren (für), sich verändern. Au parfait : « Ich habe mich entschieden / verändert ».",
        en: "To describe personal experience use reflexive verbs: sich entscheiden (für + acc.), sich engagieren (für), sich verändern. In the perfect: “Ich habe mich entschieden / verändert”.",
      },
      examples: [
        { de: "Ich habe mich für ein FSJ im Altenheim entschieden.", ar: "قرّرت القيام بسنة تطوّعية في دار المسنّين.", fr: "J'ai décidé de faire un service civique en maison de retraite.", en: "I decided to do a voluntary year in the care home." },
        { de: "In diesem Jahr habe ich mich sehr verändert.", ar: "في هذه السنة تغيّرت كثيراً.", fr: "Cette année, j'ai beaucoup changé.", en: "This year I've changed a lot." },
      ],
    },
  ],
  redemittel: [
    { de: "Kopf hoch! / Das schaffst du!", tr: { ar: "شدّ حيلك! / ستنجح!", fr: "Courage ! / Tu vas y arriver !", en: "Chin up! / You can do it!" } },
    { de: "Gib nicht auf! / Mach dir keine Sorgen!", tr: { ar: "لا تستسلم! / لا تقلق!", fr: "N'abandonne pas ! / Ne t'inquiète pas !", en: "Don't give up! / Don't worry!" } },
    { de: "Während des FSJ habe ich … gelernt.", tr: { ar: "خلال السنة التطوّعية تعلّمت …", fr: "Pendant le service civique, j'ai appris …", en: "During the voluntary year I learned …" } },
    { de: "Das war eine wichtige Erfahrung für mich.", tr: { ar: "كانت تجربة مهمّة بالنسبة لي.", fr: "C'était une expérience importante pour moi.", en: "It was an important experience for me." } },
    { de: "Ich bin stolz / dankbar, dass …", tr: { ar: "أنا فخور / ممتنّ أنّ …", fr: "Je suis fier / reconnaissant que …", en: "I'm proud / grateful that …" } },
    { de: "Ich sehe optimistisch in die Zukunft.", tr: { ar: "أنظر بتفاؤل إلى المستقبل.", fr: "Je regarde l'avenir avec optimisme.", en: "I look to the future with optimism." } },
  ],
  dialog: [
    { speaker: "Timo", de: "Ich weiß nicht, ob ich das FSJ schaffe. Es ist so anstrengend.", tr: { ar: "لا أعرف إن كنت سأتدبّر السنة التطوّعية. إنها مُجهِدة جدّاً.", fr: "Je ne sais pas si je vais réussir le service civique. C'est si fatigant.", en: "I don't know if I'll manage the voluntary year. It's so exhausting." } },
    { speaker: "Anna", de: "Kopf hoch! Der Anfang ist immer schwer. Das schaffst du bestimmt.", tr: { ar: "شدّ حيلك! البداية دائماً صعبة. ستنجح بالتأكيد.", fr: "Courage ! Le début est toujours difficile. Tu vas sûrement y arriver.", en: "Chin up! The start is always hard. You'll definitely manage." } },
    { speaker: "Timo", de: "Du hast auch ein FSJ gemacht, oder? Wie war es?", tr: { ar: "أنتِ أيضاً قمتِ بسنة تطوّعية، صحيح؟ كيف كانت؟", fr: "Tu as aussi fait un service civique, non ? Comment c'était ?", en: "You also did a voluntary year, right? How was it?" } },
    { speaker: "Anna", de: "Am Anfang war ich oft müde, aber ich habe unglaublich viel gelernt.", tr: { ar: "في البداية كنت متعبة غالباً، لكنّي تعلّمت الكثير بشكل لا يُصدّق.", fr: "Au début, j'étais souvent fatiguée, mais j'ai appris énormément.", en: "At the start I was often tired, but I learned an incredible amount." } },
    { speaker: "Timo", de: "Und hat sich das gelohnt?", tr: { ar: "وهل كان الأمر يستحقّ؟", fr: "Et ça en valait la peine ?", en: "And was it worth it?" } },
    { speaker: "Anna", de: "Auf jeden Fall. Ich habe mich sehr verändert und bin heute dankbar für die Zeit.", tr: { ar: "بالتأكيد. تغيّرت كثيراً وأنا اليوم ممتنّة لتلك الفترة.", fr: "Absolument. J'ai beaucoup changé et je suis aujourd'hui reconnaissante pour cette période.", en: "Absolutely. I changed a lot and today I'm grateful for that time." } },
  ],
  hoerenSprechen: {
    lines: [
      { speaker: "Moderator", de: "Sie haben ein Jahr im Ausland geholfen. Wie war diese Erfahrung?", tr: { ar: "ساعدت سنة في الخارج. كيف كانت هذه التجربة؟", fr: "Vous avez aidé un an à l'étranger. Comment était cette expérience ?", en: "You helped abroad for a year. How was that experience?" } },
      { speaker: "Lena", de: "Am Anfang war ich enttäuscht, weil alles so fremd war.", tr: { ar: "في البداية كنت خائبة الأمل لأنّ كلّ شيء كان غريباً.", fr: "Au début, j'étais déçue, parce que tout était si étranger.", en: "At first I was disappointed, because everything was so unfamiliar." } },
      { speaker: "Moderator", de: "Und dann?", tr: { ar: "ثمّ؟", fr: "Et ensuite ?", en: "And then?" } },
      { speaker: "Lena", de: "Dann habe ich tolle Menschen getroffen und viel gelernt. Ich bin sehr dankbar.", tr: { ar: "ثمّ التقيت أناساً رائعين وتعلّمت الكثير. أنا ممتنّة جدّاً.", fr: "Ensuite, j'ai rencontré des gens formidables et beaucoup appris. Je suis très reconnaissante.", en: "Then I met wonderful people and learned a lot. I'm very grateful." } },
    ],
    questions: [
      { q: { de: "Wie fühlte sich Lena am Anfang?", ar: "كيف شعرت لينا في البداية؟", fr: "Comment Lena se sentait-elle au début ?", en: "How did Lena feel at the start?" }, a: { de: "Enttäuscht.", ar: "خائبة الأمل.", fr: "Déçue.", en: "Disappointed." } },
      { q: { de: "Wie denkt sie heute über die Zeit?", ar: "كيف تفكّر اليوم في تلك الفترة؟", fr: "Que pense-t-elle de cette période aujourd'hui ?", en: "How does she feel about the time now?" }, a: { de: "Sie ist sehr dankbar.", ar: "هي ممتنّة جدّاً.", fr: "Elle est très reconnaissante.", en: "She's very grateful." } },
    ],
    speaking: [
      { de: "Machen Sie einem Freund Mut (Kopf hoch! / Das schaffst du!).", ar: "شجّع صديقاً (Kopf hoch! / Das schaffst du!).", fr: "Encouragez un ami (Kopf hoch ! / Das schaffst du !).", en: "Encourage a friend (Kopf hoch! / Das schaffst du!)." },
      { de: "Erzählen Sie von einer Erfahrung im Perfekt.", ar: "احكِ عن تجربة بالـ Perfekt.", fr: "Racontez une expérience au parfait.", en: "Tell about an experience in the perfect." },
    ],
  },
  lesenSchreiben: {
    text: "Nach der Schule wusste ich nicht genau, was ich machen soll. Deshalb habe ich mich für ein Freiwilliges Soziales Jahr in einem Altenheim entschieden. Am Anfang war es schwer: Die Arbeit war anstrengend und manchmal war ich enttäuscht. Aber meine Kollegen waren sehr hilfsbereit und haben mir immer Mut gemacht: „Kopf hoch, das schaffst du!“ Mit der Zeit habe ich viel gelernt und vielen alten Menschen geholfen. Ich habe mich in diesem Jahr sehr verändert und bin heute dankbar für die Erfahrung. Jetzt weiß ich, dass ich später einen sozialen Beruf lernen möchte. Ich sehe optimistisch in die Zukunft.",
    textTr: {
      ar: "بعد المدرسة لم أكن أعرف بالضبط ماذا أفعل. لذلك قرّرت القيام بسنة اجتماعية تطوّعية في دار للمسنّين. في البداية كان الأمر صعباً: كان العمل مُجهِداً وأحياناً كنت خائب الأمل. لكنّ زملائي كانوا خدومين جدّاً وكانوا دائماً يشجّعونني: «شدّ حيلك، ستنجح!». مع الوقت تعلّمت الكثير وساعدت كثيرين من كبار السنّ. تغيّرت في هذه السنة كثيراً وأنا اليوم ممتنّ للتجربة. الآن أعرف أنّي أريد لاحقاً تعلّم مهنة اجتماعية. أنظر بتفاؤل إلى المستقبل.",
      fr: "Après l'école, je ne savais pas exactement quoi faire. C'est pourquoi j'ai décidé de faire une année sociale volontaire dans une maison de retraite. Au début, c'était difficile : le travail était fatigant et parfois j'étais déçu. Mais mes collègues étaient très serviables et m'ont toujours encouragé : « Courage, tu vas y arriver ! » Avec le temps, j'ai beaucoup appris et aidé beaucoup de personnes âgées. J'ai beaucoup changé cette année et je suis aujourd'hui reconnaissant pour cette expérience. Maintenant, je sais que je veux plus tard apprendre un métier social. Je regarde l'avenir avec optimisme.",
      en: "After school I didn't know exactly what to do. That's why I decided to do a voluntary social year in a care home. At first it was hard: the work was exhausting and sometimes I was disappointed. But my colleagues were very helpful and always encouraged me: “Chin up, you can do it!” Over time I learned a lot and helped many elderly people. I changed a lot this year and today I'm grateful for the experience. Now I know that I want to train in a social profession later. I look to the future with optimism.",
    },
    questions: [
      { q: { de: "Wofür hat sich der Autor entschieden?", ar: "ماذا قرّر الكاتب؟", fr: "Qu'a décidé l'auteur ?", en: "What did the author decide on?" }, a: { de: "Für ein FSJ im Altenheim.", ar: "سنة تطوّعية في دار المسنّين.", fr: "Un service civique en maison de retraite.", en: "A voluntary year in a care home." } },
      { q: { de: "Wie haben die Kollegen ihm geholfen?", ar: "كيف ساعده الزملاء؟", fr: "Comment les collègues l'ont-ils aidé ?", en: "How did the colleagues help him?" }, a: { de: "Sie haben ihm Mut gemacht.", ar: "شجّعوه.", fr: "Ils l'ont encouragé.", en: "They encouraged him." } },
    ],
    writingPrompt: { ar: "اكتب عن تجربة صعبة نجحت فيها (Perfekt + تعبير تشجيع + sich entscheiden).", fr: "Écrivez sur une expérience difficile réussie (parfait + encouragement + sich entscheiden).", en: "Write about a hard experience you got through (perfect + encouragement + sich entscheiden)." },
  },
  zusammenfassung: {
    overview: {
      ar: "تعلّمت الحديث عن السنة التطوّعية والتجارب، والتشجيع، وسرد التجارب بالـ Perfekt، والتعبير عن المشاعر والمستقبل.",
      fr: "Vous avez appris à parler du service civique et des expériences, à encourager, à raconter au parfait et à exprimer émotions et avenir.",
      en: "You learned to talk about the voluntary year and experiences, to encourage, to narrate in the perfect, and to express feelings and the future.",
    },
    vocab: ["das FSJ / die Erfahrung / das Praktikum / das Ehrenamt", "die Herausforderung / der Mut / die Zukunft", "sich engagieren / helfen / aufgeben / schaffen", "sich entscheiden / sich verändern", "stolz / dankbar / enttäuscht / hilfsbereit"],
    grammar: [
      { ar: "التشجيع: Kopf hoch! / Das schaffst du! / Gib nicht auf!", fr: "encourager : Kopf hoch ! / Das schaffst du ! / Gib nicht auf !", en: "encouraging: Kopf hoch! / Das schaffst du! / Gib nicht auf!" },
      { ar: "الـ Perfekt للتجارب (haben/sein + Partizip II)", fr: "parfait pour les expériences (haben/sein + part. II)", en: "perfect for experiences (haben/sein + past participle)" },
      { ar: "أفعال انعكاسية: sich entscheiden / sich verändern", fr: "verbes pronominaux : sich entscheiden / sich verändern", en: "reflexive verbs: sich entscheiden / sich verändern" },
    ],
    expressions: ["Kopf hoch!", "Ich habe viel gelernt.", "Ich bin dankbar für die Erfahrung."],
  },
  wiederholung: {
    overview: {
      ar: "راجع تعابير التشجيع والـ Perfekt والأفعال الانعكاسية، وتدرّب على سرد تجربة ومواساة صديق.",
      fr: "Révisez les encouragements, le parfait et les verbes pronominaux ; racontez une expérience et réconfortez un ami.",
      en: "Review encouragement phrases, the perfect and reflexive verbs; narrate an experience and reassure a friend.",
    },
    points: [
      { de: "Kopf hoch! / Das schaffst du!", ar: "تشجيع.", fr: "encouragement.", en: "encouragement." },
      { de: "Ich habe viel gelernt / geholfen.", ar: "الـ Perfekt للتجارب.", fr: "parfait pour les expériences.", en: "perfect for experiences." },
      { de: "Ich habe mich entschieden / verändert.", ar: "أفعال انعكاسية في الـ Perfekt.", fr: "verbes pronominaux au parfait.", en: "reflexive verbs in the perfect." },
    ],
  },
  uebungen: [
    { id: "ue1", type: "mcq", prompt: { ar: "اختر تعبير التشجيع المناسب.", fr: "Choisissez l'encouragement adapté.", en: "Choose the fitting encouragement." }, question: "Dein Freund ist traurig. Du sagst: ___", options: ["Kopf hoch!", "Auf keinen Fall!", "Lieber nicht!"], correct: 0 },
    { id: "ue2", type: "fill", prompt: { ar: "كوّن Partizip II لـ lernen.", fr: "Formez le participe II de lernen.", en: "Form the past participle of lernen." }, question: "Ich habe viel ___. (lernen)", answer: "gelernt" },
    {
      id: "ue3",
      type: "match",
      prompt: { ar: "طابِق الكلمة مع ترجمتها.", fr: "Associez le mot à sa traduction.", en: "Match the word to its translation." },
      pairs: [
        { de: "die Erfahrung", tr: { ar: "التجربة", fr: "l'expérience", en: "the experience" } },
        { de: "das Ehrenamt", tr: { ar: "العمل التطوّعي", fr: "le bénévolat", en: "voluntary work" } },
        { de: "der Mut", tr: { ar: "الشجاعة", fr: "le courage", en: "courage" } },
      ],
    },
    { id: "ue4", type: "fill", prompt: { ar: "أكمل الضمير الانعكاسي (ich) مع sich entscheiden.", fr: "Complétez le pronom réfléchi (ich).", en: "Fill in the reflexive pronoun (ich)." }, question: "Ich habe ___ für ein FSJ entschieden.", answer: "mich" },
  ],
  lektionstest: [
    { id: "t1", type: "mcq", prompt: { ar: "اختر تعبير التشجيع.", fr: "Choisissez l'encouragement.", en: "Choose the encouragement." }, question: "Du zweifelst an dir. Ein Freund sagt: ___", options: ["Das schaffst du!", "Macht nichts.", "Zum Mitnehmen?"], correct: 0 },
    { id: "t2", type: "fill", prompt: { ar: "كوّن Partizip II لـ helfen.", fr: "Participe II de helfen.", en: "Past participle of helfen." }, question: "Ich habe vielen Menschen ___. (helfen)", answer: "geholfen" },
    { id: "t3", type: "mcq", prompt: { ar: "اختر مساعد الـ Perfekt لـ sein.", fr: "Choisissez l'auxiliaire du parfait pour sein.", en: "Choose the perfect auxiliary for sein." }, question: "Das Jahr ___ eine tolle Erfahrung gewesen.", options: ["ist", "hat", "wird"], correct: 0 },
    { id: "t4", type: "mcq", prompt: { ar: "ما معنى «dankbar»؟", fr: "Que signifie « dankbar » ?", en: "What does “dankbar” mean?" }, question: "dankbar", options: ["ممتنّ / reconnaissant / grateful", "خائب الأمل / déçu / disappointed", "فخور / fier / proud"], correct: 0 },
    { id: "t5", type: "mcq", prompt: { ar: "ما معنى «aufgeben»؟", fr: "Que signifie « aufgeben » ?", en: "What does “aufgeben” mean?" }, question: "aufgeben", options: ["يستسلم / abandonner / to give up", "يساعد / aider / to help", "يقرّر / décider / to decide"], correct: 0 },
  ],
};

/**
 * Original A2.1 lesson content, keyed by the curriculum lesson id.
 * ALL 12 Lektionen complete: Modul 1 (01–03), Modul 2 (04–06),
 * Modul 3 (07–09), Modul 4 (10–12).
 */
export const MOMENTE_A21_CONTENT: Record<string, LessonContent> = {
  "momente-a2-1-l01": L01,
  "momente-a2-1-l02": L02,
  "momente-a2-1-l03": L03,
  "momente-a2-1-l04": L04,
  "momente-a2-1-l05": L05,
  "momente-a2-1-l06": L06,
  "momente-a2-1-l07": L07,
  "momente-a2-1-l08": L08,
  "momente-a2-1-l09": L09,
  "momente-a2-1-l10": L10,
  "momente-a2-1-l11": L11,
  "momente-a2-1-l12": L12,
};
