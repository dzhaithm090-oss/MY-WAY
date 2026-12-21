import type { ClinicalCase, Mcq, Tri, Block } from "./types";

/**
 * Interactive educational clinical cases and an exam MCQ bank. These are
 * SIMULATED teaching cases, not real patient records. Content follows standard
 * teaching; references are real textbooks/guidelines.
 */

const H = {
  cc: { fr: "Motif de consultation", ar: "سبب الاستشارة", en: "Chief complaint" },
  hx: { fr: "Anamnèse", ar: "القصّة", en: "History" },
  exam: { fr: "Examen clinique", ar: "الفحص السريري", en: "Clinical examination" },
  radio: { fr: "Examen radiographique", ar: "الفحص الشعاعي", en: "Radiographic findings" },
  plan: { fr: "Plan de traitement", ar: "خطّة العلاج", en: "Treatment plan" },
  prognosis: { fr: "Pronostic", ar: "الإنذار", en: "Prognosis" },
} satisfies Record<string, Tri>;

function b(heading: Tri, body: Tri): Block {
  return { heading, body };
}

export const CLINICAL_CASES: ClinicalCase[] = [
  {
    id: "case-pulpite",
    group: "endodontie",
    difficulty: "easy",
    title: { fr: "Douleur spontanée nocturne sur molaire", ar: "ألم تلقائي ليلي على رحى", en: "Spontaneous nocturnal pain on a molar" },
    presentation: [
      b(H.cc, { fr: "Patient de 30 ans, douleur pulsatile spontanée de la 36, aggravée la nuit et par le chaud.", ar: "مريض 30 سنة، ألم نابض تلقائي في السنّ 36 يزداد ليلاً وبالحرارة.", en: "30-year-old, spontaneous throbbing pain on tooth 36, worse at night and with heat." }),
      b(H.hx, { fr: "Carie profonde connue, douleur depuis 3 jours, antalgiques peu efficaces.", ar: "نخر عميق معروف، ألم منذ 3 أيام، المسكّنات قليلة الفعالية.", en: "Known deep caries, 3 days of pain, analgesics of little help." }),
      b(H.exam, { fr: "Carie profonde occlusale, test au froid : douleur vive et prolongée ; percussion légèrement positive.", ar: "نخر إطباقي عميق، اختبار البرد: ألم حادّ ومطوّل؛ القرع إيجابي خفيف.", en: "Deep occlusal caries; cold test: sharp, lingering pain; slight tenderness to percussion." }),
    ],
    question: {
      id: "q-pulpite",
      group: "endodontie",
      difficulty: "easy",
      stem: { fr: "Quel est le diagnostic le plus probable ?", ar: "ما التشخيص الأرجح؟", en: "What is the most likely diagnosis?" },
      options: [
        { text: { fr: "Pulpite irréversible symptomatique", ar: "التهاب لبّ غير عكوس عرضي", en: "Symptomatic irreversible pulpitis" }, correct: true,
          explain: { fr: "Douleur spontanée, nocturne, prolongée au froid/chaud : signes caractéristiques.", ar: "ألم تلقائي ليلي مطوّل بالبرد/الحرارة: علامات مميّزة.", en: "Spontaneous, nocturnal, lingering pain to thermal stimuli is characteristic." } },
        { text: { fr: "Pulpite réversible", ar: "التهاب لبّ عكوس", en: "Reversible pulpitis" }, correct: false,
          explain: { fr: "La douleur y est brève et provoquée, non spontanée ni prolongée.", ar: "الألم فيه قصير ومُستثار، لا تلقائي ولا مطوّل.", en: "There the pain is brief and provoked, not spontaneous or lingering." } },
        { text: { fr: "Nécrose pulpaire", ar: "نخر اللبّ", en: "Pulp necrosis" }, correct: false,
          explain: { fr: "La nécrose ne répond plus au froid ; ici la réponse est vive.", ar: "النخر لا يستجيب للبرد؛ وهنا الاستجابة حادّة.", en: "Necrosis does not respond to cold; here the response is vivid." } },
      ],
      reference: "Cohen's Pathways of the Pulp",
    },
    plan: [
      b(H.plan, { fr: "Traitement endodontique de la 36 puis restauration coronaire étanche (souvent couronne sur molaire délabrée).", ar: "معالجة لبّية للسنّ 36 ثمّ ترميم تاجي محكم (غالباً تاج على الرحى المتخرّبة).", en: "Root canal treatment of 36, then a sealed coronal restoration (often a crown on a broken-down molar)." }),
      b(H.prognosis, { fr: "Favorable si désinfection et étanchéité correctes.", ar: "جيّد إذا تمّ التطهير والإحكام بشكل صحيح.", en: "Favorable with proper disinfection and seal." }),
    ],
    references: ["Cohen's Pathways of the Pulp"],
  },
  {
    id: "case-abces",
    group: "urgence",
    difficulty: "medium",
    title: { fr: "Tuméfaction et douleur avec dent délabrée", ar: "تورّم وألم مع سنّ متخرّب", en: "Swelling and pain with a broken-down tooth" },
    presentation: [
      b(H.cc, { fr: "Douleur pulsatile de la 46 avec tuméfaction vestibulaire depuis 2 jours.", ar: "ألم نابض في السنّ 46 مع تورّم دهليزي منذ يومين.", en: "Throbbing pain on tooth 46 with vestibular swelling for 2 days." }),
      b(H.exam, { fr: "Dent très délabrée, non répondante au froid, percussion très douloureuse, tuméfaction fluctuante, pas de fièvre, pas de trismus.", ar: "سنّ متخرّب جداً، لا يستجيب للبرد، القرع مؤلم جداً، تورّم متموّج، دون حمّى أو ضزز.", en: "Grossly broken tooth, no cold response, very tender to percussion, fluctuant swelling, no fever, no trismus." }),
      b(H.radio, { fr: "Radioclarté péri-apicale sur la 46.", ar: "شفافية حول الذروة على السنّ 46.", en: "Peri-apical radiolucency on 46." }),
    ],
    question: {
      id: "q-abces",
      group: "urgence",
      difficulty: "medium",
      stem: { fr: "Quelle est la prise en charge de première intention ?", ar: "ما التدبير الأوّلي؟", en: "What is the first-line management?" },
      options: [
        { text: { fr: "Drainage (voie canalaire/incision) et traitement de la cause", ar: "التصريف (عبر القناة/الشقّ) ومعالجة السبب", en: "Drainage (via canal/incision) and treating the cause" }, correct: true,
          explain: { fr: "Le drainage et le traitement étiologique priment ; les antibiotiques ne remplacent pas le geste.", ar: "التصريف ومعالجة السبب هما الأولوية؛ والصادّات لا تغني عن الإجراء.", en: "Drainage and causal treatment come first; antibiotics do not replace the procedure." } },
        { text: { fr: "Antibiotiques seuls sans geste local", ar: "صادّات وحدها دون إجراء موضعي", en: "Antibiotics alone without a local procedure" }, correct: false,
          explain: { fr: "Insuffisant : sans drainage, l'infection persiste. Antibiotiques si signes systémiques/diffusion.", ar: "غير كافٍ: دون تصريف تستمرّ العدوى. الصادّات عند العلامات الجهازية/الانتشار.", en: "Insufficient: without drainage infection persists. Antibiotics if systemic/spreading signs." } },
        { text: { fr: "Antalgiques seuls et réévaluation à 1 semaine", ar: "مسكّنات وحدها وإعادة تقييم بعد أسبوع", en: "Analgesics alone and review in a week" }, correct: false,
          explain: { fr: "Retarde le traitement d'une infection active : à éviter.", ar: "يؤخّر علاج عدوى نشطة: يُتجنّب.", en: "Delays treating an active infection: avoid." } },
      ],
      reference: "Hupp, Contemporary Oral and Maxillofacial Surgery",
    },
    plan: [
      b(H.plan, { fr: "Drainage, traitement endodontique ou avulsion selon la conservabilité ; antibiotiques si signes systémiques/diffusion ; antalgiques.", ar: "تصريف، معالجة لبّية أو قلع حسب قابلية الحفظ؛ صادّات عند العلامات الجهازية/الانتشار؛ مسكّنات.", en: "Drainage, root canal or extraction per restorability; antibiotics if systemic/spreading; analgesics." }),
    ],
    references: ["Hupp, Contemporary Oral and Maxillofacial Surgery"],
  },
  {
    id: "case-paro",
    group: "parodontie",
    difficulty: "medium",
    title: { fr: "Saignement gingival et mobilité", ar: "نزف لثوي وحركة", en: "Gingival bleeding and mobility" },
    presentation: [
      b(H.cc, { fr: "Patient de 45 ans, fumeur, saignements au brossage et mauvaise haleine.", ar: "مريض 45 سنة، مدخّن، نزف عند التفريش ورائحة فم.", en: "45-year-old smoker, bleeding on brushing and halitosis." }),
      b(H.exam, { fr: "Poches de 5–7 mm généralisées, perte d'attache, mobilité de certaines dents, tartre abondant.", ar: "جيوب 5–7 ملم معمّمة، فقد ارتباط، حركة بعض الأسنان، قلح وفير.", en: "Generalized 5–7 mm pockets, attachment loss, some mobile teeth, heavy calculus." }),
      b(H.radio, { fr: "Perte osseuse horizontale généralisée.", ar: "فقد عظم أفقي معمّم.", en: "Generalized horizontal bone loss." }),
    ],
    question: {
      id: "q-paro",
      group: "parodontie",
      difficulty: "medium",
      stem: { fr: "Quelle est la première étape thérapeutique ?", ar: "ما الخطوة العلاجية الأولى؟", en: "What is the first therapeutic step?" },
      options: [
        { text: { fr: "Thérapeutique initiale : contrôle de plaque + détartrage/surfaçage, conseil sevrage tabagique", ar: "العلاج الأوّلي: ضبط اللويحة + تقليح/تسوية جذور، ونصح بالإقلاع عن التدخين", en: "Initial therapy: plaque control + scaling/root planing, smoking-cessation advice" }, correct: true,
          explain: { fr: "La thérapeutique étiologique non chirurgicale est toujours première ; réévaluation ensuite.", ar: "العلاج السببي غير الجراحي أوّلاً دائماً؛ ثمّ إعادة التقييم.", en: "Non-surgical causal therapy always comes first; re-evaluate afterwards." } },
        { text: { fr: "Chirurgie parodontale d'emblée", ar: "جراحة لثوية مباشرة", en: "Immediate periodontal surgery" }, correct: false,
          explain: { fr: "La chirurgie ne se discute qu'après réévaluation de la phase initiale.", ar: "لا تُناقش الجراحة إلا بعد إعادة تقييم المرحلة الأوّلية.", en: "Surgery is only considered after re-evaluating the initial phase." } },
        { text: { fr: "Extraction de toutes les dents mobiles", ar: "قلع كلّ الأسنان المتحرّكة", en: "Extract all mobile teeth" }, correct: false,
          explain: { fr: "La mobilité peut régresser après traitement ; extraction non systématique.", ar: "قد تتراجع الحركة بعد العلاج؛ والقلع ليس حتمياً.", en: "Mobility may improve after therapy; extraction is not automatic." } },
      ],
      reference: "Newman and Carranza's Clinical Periodontology",
    },
    plan: [
      b(H.plan, { fr: "Phase initiale, réévaluation à 4–6 semaines, puis décision (maintenance ou chirurgie) ; soutien au sevrage.", ar: "مرحلة أوّلية، إعادة تقييم بعد 4–6 أسابيع، ثمّ القرار (محافظة أو جراحة)؛ ودعم الإقلاع.", en: "Initial phase, re-evaluation at 4–6 weeks, then decision (maintenance or surgery); cessation support." }),
      b(H.prognosis, { fr: "Dépend du contrôle de plaque et de l'arrêt du tabac.", ar: "يعتمد على ضبط اللويحة والإقلاع عن التدخين.", en: "Depends on plaque control and smoking cessation." }),
    ],
    references: ["Newman and Carranza's Clinical Periodontology"],
  },
  {
    id: "case-trauma",
    group: "urgence",
    difficulty: "hard",
    title: { fr: "Avulsion traumatique d'une incisive", ar: "خلع رضّي لقاطعة", en: "Traumatic avulsion of an incisor" },
    presentation: [
      b(H.cc, { fr: "Enfant de 10 ans, chute ; la 21 (permanente) est totalement expulsée, apportée dans du lait.", ar: "طفل 10 سنوات، سقوط؛ السنّ 21 (دائم) خُلع كاملاً وأُحضر في الحليب.", en: "10-year-old fall; tooth 21 (permanent) fully avulsed, brought in milk." }),
      b(H.exam, { fr: "Alvéole vide, pas de fracture alvéolaire majeure, dent avec apex ouvert/fermé à évaluer.", ar: "سنخ فارغ، دون كسر سنخي كبير، السنّ بذروة مفتوحة/مغلقة للتقييم.", en: "Empty socket, no major alveolar fracture, tooth with open/closed apex to assess." }),
    ],
    question: {
      id: "q-trauma",
      group: "urgence",
      difficulty: "hard",
      stem: { fr: "Quelle est la conduite immédiate pour cette dent permanente avulsée ?", ar: "ما التدبير الفوري لهذا السنّ الدائم المخلوع؟", en: "What is the immediate management of this avulsed permanent tooth?" },
      options: [
        { text: { fr: "Réimplantation la plus rapide possible après rinçage doux, puis contention et suivi", ar: "إعادة الغرس بأسرع ما يمكن بعد شطف لطيف، ثمّ تثبيت ومتابعة", en: "Replant as soon as possible after gentle rinse, then splint and follow up" }, correct: true,
          explain: { fr: "Le pronostic dépend du délai extra-alvéolaire et du milieu de conservation (lait adapté).", ar: "الإنذار يعتمد على زمن خارج السنخ ووسط الحفظ (الحليب مناسب).", en: "Prognosis depends on extra-oral time and storage medium (milk is suitable)." } },
        { text: { fr: "Jeter la dent et prévoir une prothèse", ar: "التخلّص من السنّ والتخطيط لتعويض", en: "Discard the tooth and plan a prosthesis" }, correct: false,
          explain: { fr: "Une dent permanente avulsée doit être réimplantée quand c'est possible.", ar: "يجب إعادة غرس السنّ الدائم المخلوع متى أمكن.", en: "An avulsed permanent tooth should be replanted when feasible." } },
        { text: { fr: "Frotter la racine pour la nettoyer avant réimplantation", ar: "فرك الجذر لتنظيفه قبل إعادة الغرس", en: "Scrub the root clean before replanting" }, correct: false,
          explain: { fr: "Il ne faut pas frotter la racine : cela détruit les cellules du ligament.", ar: "يجب عدم فرك الجذر: ذلك يُتلف خلايا الرباط.", en: "Do not scrub the root: it destroys the ligament cells." } },
      ],
      reference: "IADT Guidelines for traumatic dental injuries",
    },
    plan: [
      b(H.plan, { fr: "Réimplantation, contention souple, suivi endodontique selon l'apex, prophylaxie et contrôle tétanos si besoin.", ar: "إعادة غرس، تثبيت مرن، متابعة لبّية حسب الذروة، وقاية ومراجعة الكزاز عند اللزوم.", en: "Replantation, flexible splint, endodontic follow-up per apex, prophylaxis and tetanus check as needed." }),
      b(H.prognosis, { fr: "Réservé ; dépend fortement du temps hors bouche.", ar: "محفوظ؛ يعتمد بشدّة على الزمن خارج الفم.", en: "Guarded; strongly time-dependent." }),
    ],
    references: ["IADT Guidelines for the management of traumatic dental injuries"],
  },
];

/* ------------------------------ exam bank ------------------------------ */

export const EXAM_MCQS: Mcq[] = [
  {
    id: "ex-1", group: "endodontie", difficulty: "easy",
    stem: { fr: "L'irrigant de référence qui dissout les tissus organiques est :", ar: "محلول الريّ المرجعي الذي يذيب الأنسجة العضوية هو:", en: "The reference irrigant that dissolves organic tissue is:" },
    options: [
      { text: { fr: "L'hypochlorite de sodium", ar: "هيبوكلوريت الصوديوم", en: "Sodium hypochlorite" }, correct: true, explain: { fr: "Antibactérien et solvant des tissus organiques.", ar: "مضادّ للبكتيريا ومذيب للأنسجة العضوية.", en: "Antibacterial and dissolves organic tissue." } },
      { text: { fr: "Le sérum physiologique", ar: "المحلول الملحي", en: "Saline" }, correct: false, explain: { fr: "Inerte, ne dissout pas les tissus.", ar: "خامل، لا يذيب الأنسجة.", en: "Inert, does not dissolve tissue." } },
      { text: { fr: "L'EDTA seul", ar: "EDTA وحده", en: "EDTA alone" }, correct: false, explain: { fr: "Chélateur (smear layer), pas solvant organique.", ar: "مُخلِب (الطبقة الملطّخة)، ليس مذيباً عضوياً.", en: "Chelator (smear layer), not an organic solvent." } },
    ],
    reference: "Cohen's Pathways of the Pulp",
  },
  {
    id: "ex-2", group: "pharmacologie", difficulty: "medium",
    stem: { fr: "Antalgique de premier choix chez la femme enceinte :", ar: "المسكّن المفضّل عند الحامل:", en: "First-choice analgesic in a pregnant patient:" },
    options: [
      { text: { fr: "Paracétamol", ar: "باراسيتامول", en: "Paracetamol" }, correct: true, explain: { fr: "Antalgique de choix pendant la grossesse.", ar: "المسكّن المفضّل أثناء الحمل.", en: "Analgesic of choice in pregnancy." } },
      { text: { fr: "Ibuprofène", ar: "إيبوبروفين", en: "Ibuprofen" }, correct: false, explain: { fr: "AINS contre-indiqué surtout au 3e trimestre.", ar: "مضادّ التهاب ممنوع خاصة في الثلث الثالث.", en: "NSAID contraindicated, especially in the third trimester." } },
      { text: { fr: "Aspirine", ar: "أسبرين", en: "Aspirin" }, correct: false, explain: { fr: "À éviter (risque hémorragique, fermeture du canal artériel).", ar: "يُتجنّب (خطر نزفي، إغلاق القناة الشريانية).", en: "Avoid (bleeding risk, ductus arteriosus closure)." } },
    ],
    reference: "ANSM",
  },
  {
    id: "ex-3", group: "parodontie", difficulty: "easy",
    stem: { fr: "La sonde parodontale mesure :", ar: "المسبار اللثوي يقيس:", en: "The periodontal probe measures:" },
    options: [
      { text: { fr: "La profondeur de poche et le niveau d'attache", ar: "عمق الجيب ومستوى الارتباط", en: "Pocket depth and attachment level" }, correct: true, explain: { fr: "Paramètres clés du bilan parodontal.", ar: "معايير أساسية للتقييم اللثوي.", en: "Key periodontal charting parameters." } },
      { text: { fr: "La vitalité pulpaire", ar: "حيوية اللبّ", en: "Pulp vitality" }, correct: false, explain: { fr: "Évaluée par les tests thermiques/électriques.", ar: "تُقيّم بالاختبارات الحرارية/الكهربائية.", en: "Assessed by thermal/electric tests." } },
      { text: { fr: "La teinte dentaire", ar: "لون السنّ", en: "Tooth shade" }, correct: false, explain: { fr: "Mesurée avec un teintier.", ar: "تُقاس بدليل الألوان.", en: "Measured with a shade guide." } },
    ],
    reference: "Newman and Carranza's Clinical Periodontology",
  },
  {
    id: "ex-4", group: "radiologie", difficulty: "easy",
    stem: { fr: "Le cliché de choix pour les caries proximales débutantes :", ar: "الصورة المفضّلة للنخور الملاصقة المبكّرة:", en: "The image of choice for early proximal caries:" },
    options: [
      { text: { fr: "Bitewing (rétro-coronaire)", ar: "صورة العضّة", en: "Bitewing" }, correct: true, explain: { fr: "Montre les faces proximales sans superposition.", ar: "تُظهر الأسطح الملاصقة دون تراكب.", en: "Shows proximal surfaces without overlap." } },
      { text: { fr: "Panoramique", ar: "بانوراما", en: "Panoramic" }, correct: false, explain: { fr: "Résolution insuffisante pour les caries débutantes.", ar: "دقّة غير كافية للنخور المبكّرة.", en: "Insufficient resolution for early caries." } },
      { text: { fr: "CBCT", ar: "CBCT", en: "CBCT" }, correct: false, explain: { fr: "Dose trop élevée pour cette indication.", ar: "جرعة مرتفعة جداً لهذا الاستطباب.", en: "Dose too high for this indication." } },
    ],
    reference: "White & Pharoah, Oral Radiology",
  },
  {
    id: "ex-5", group: "conservateur", difficulty: "medium",
    stem: { fr: "Pourquoi stratifier le composite par incréments ?", ar: "لماذا يُوضع الكمبوزيت على طبقات؟", en: "Why place composite incrementally?" },
    options: [
      { text: { fr: "Pour réduire le stress de rétraction de prise", ar: "لتقليل إجهاد انكماش التصلّب", en: "To reduce polymerization shrinkage stress" }, correct: true, explain: { fr: "Limite les hiatus marginaux et la sensibilité.", ar: "يقلّل الفجوات الهامشية والحساسية.", en: "Limits marginal gaps and sensitivity." } },
      { text: { fr: "Pour accélérer la prise", ar: "لتسريع التصلّب", en: "To speed up setting" }, correct: false, explain: { fr: "Ce n'est pas l'objectif ; chaque incrément doit être polymérisé.", ar: "ليس هذا الهدف؛ كلّ طبقة يجب تصليبها.", en: "Not the goal; each increment must be cured." } },
      { text: { fr: "Pour économiser le matériau", ar: "لتوفير المادّة", en: "To save material" }, correct: false, explain: { fr: "Sans rapport avec la technique incrémentale.", ar: "لا علاقة له بالتقنية الطبقية.", en: "Unrelated to the incremental technique." } },
    ],
    reference: "Summitt's Fundamentals of Operative Dentistry",
  },
  {
    id: "ex-6", group: "anatomie", difficulty: "easy",
    stem: { fr: "Nombre de dents permanentes (dents de sagesse incluses) :", ar: "عدد الأسنان الدائمة (بما فيها أضراس العقل):", en: "Number of permanent teeth (including wisdom teeth):" },
    options: [
      { text: { fr: "32", ar: "32", en: "32" }, correct: true, explain: { fr: "20 temporaires, 32 permanentes.", ar: "20 لبنية، 32 دائمة.", en: "20 primary, 32 permanent." } },
      { text: { fr: "28", ar: "28", en: "28" }, correct: false, explain: { fr: "28 sans les dents de sagesse.", ar: "28 دون أضراس العقل.", en: "28 without wisdom teeth." } },
      { text: { fr: "20", ar: "20", en: "20" }, correct: false, explain: { fr: "20 correspond à la denture temporaire.", ar: "20 تقابل الأسنان اللبنية.", en: "20 is the primary dentition." } },
    ],
    reference: "Wheeler's Dental Anatomy",
  },
  {
    id: "ex-7", group: "chirurgie", difficulty: "medium",
    stem: { fr: "Après une avulsion, quel conseil post-opératoire est correct ?", ar: "بعد القلع، أيّ نصيحة بعد العمل صحيحة؟", en: "After an extraction, which post-op advice is correct?" },
    options: [
      { text: { fr: "Mordre une compresse et éviter de cracher/fumer", ar: "عضّ شاش وتجنّب البصق/التدخين", en: "Bite on gauze and avoid spitting/smoking" }, correct: true, explain: { fr: "Favorise l'hémostase et le caillot, prévient l'alvéolite.", ar: "يعزّز الإرقاء والخثرة ويقي من التهاب السنخ.", en: "Supports hemostasis and clot, prevents dry socket." } },
      { text: { fr: "Rincer vigoureusement le jour même", ar: "المضمضة بقوّة في اليوم نفسه", en: "Rinse vigorously the same day" }, correct: false, explain: { fr: "Risque de déloger le caillot (alvéolite).", ar: "خطر إزاحة الخثرة (التهاب السنخ).", en: "Risks dislodging the clot (dry socket)." } },
      { text: { fr: "Fumer pour se détendre", ar: "التدخين للاسترخاء", en: "Smoke to relax" }, correct: false, explain: { fr: "Le tabac augmente le risque d'alvéolite.", ar: "التدخين يزيد خطر التهاب السنخ.", en: "Smoking increases dry-socket risk." } },
    ],
    reference: "Hupp, Contemporary Oral and Maxillofacial Surgery",
  },
  {
    id: "ex-8", group: "prothese", difficulty: "medium",
    stem: { fr: "La préparation d'une couronne doit présenter une dépouille d'environ :", ar: "تحضير التاج يجب أن يُظهر زاوية تحدّب بنحو:", en: "A crown preparation should have a taper of about:" },
    options: [
      { text: { fr: "6–10°", ar: "6–10°", en: "6–10°" }, correct: true, explain: { fr: "Compromis entre rétention et insertion.", ar: "توازن بين الاحتباس والإدخال.", en: "Balance of retention and insertion." } },
      { text: { fr: "0° (parois parallèles strictes)", ar: "0° (جدران متوازية تماماً)", en: "0° (strictly parallel)" }, correct: false, explain: { fr: "Impossible cliniquement et empêche l'insertion.", ar: "غير ممكن سريرياً ويمنع الإدخال.", en: "Clinically impossible and prevents seating." } },
      { text: { fr: "30–40°", ar: "30–40°", en: "30–40°" }, correct: false, explain: { fr: "Trop de dépouille : perte de rétention.", ar: "تحدّب مفرط: فقدان الاحتباس.", en: "Excessive taper: loss of retention." } },
    ],
    reference: "Rosenstiel, Contemporary Fixed Prosthodontics",
  },
  {
    id: "ex-9", group: "pharmacologie", difficulty: "hard",
    stem: { fr: "Interaction importante du métronidazole à connaître :", ar: "تداخل مهمّ للميترونيدازول يجب معرفته:", en: "Important metronidazole interaction to know:" },
    options: [
      { text: { fr: "Effet antabuse avec l'alcool et potentialisation des AVK", ar: "تأثير شبيه بالأنتابوز مع الكحول وتعزيز مضادّات فيتامين K", en: "Disulfiram-like reaction with alcohol and VKA potentiation" }, correct: true, explain: { fr: "Conseiller l'arrêt de l'alcool et surveiller l'INR.", ar: "يُنصح بإيقاف الكحول ومراقبة INR.", en: "Advise stopping alcohol and monitor INR." } },
      { text: { fr: "Aucune interaction notable", ar: "لا تداخل يُذكر", en: "No notable interaction" }, correct: false, explain: { fr: "Faux : interactions alcool et AVK bien connues.", ar: "خطأ: تداخلات الكحول ومضادّات التخثّر معروفة.", en: "False: alcohol and VKA interactions are well known." } },
      { text: { fr: "Antagonise totalement l'amoxicilline", ar: "يضادّ الأموكسيسيلين تماماً", en: "Fully antagonizes amoxicillin" }, correct: false, explain: { fr: "Au contraire, ils sont souvent associés.", ar: "على العكس، يُشاركان غالباً.", en: "On the contrary, they are often combined." } },
    ],
    reference: "ANSM",
  },
  {
    id: "ex-10", group: "prevention", difficulty: "easy",
    stem: { fr: "Le fluor agit principalement en :", ar: "يعمل الفلورايد أساساً عبر:", en: "Fluoride acts mainly by:" },
    options: [
      { text: { fr: "Favorisant la reminéralisation de l'émail", ar: "تعزيز إعادة تمعدن المينا", en: "Promoting enamel remineralization" }, correct: true, explain: { fr: "Il renforce la résistance de l'émail aux acides.", ar: "يعزّز مقاومة المينا للأحماض.", en: "It strengthens enamel resistance to acids." } },
      { text: { fr: "Blanchissant chimiquement la dent", ar: "تبييض السنّ كيميائياً", en: "Chemically whitening the tooth" }, correct: false, explain: { fr: "Ce n'est pas son mécanisme.", ar: "ليست هذه آليته.", en: "That is not its mechanism." } },
      { text: { fr: "Anesthésiant la pulpe", ar: "تخدير اللبّ", en: "Anesthetizing the pulp" }, correct: false, explain: { fr: "Sans rapport.", ar: "لا علاقة له.", en: "Unrelated." } },
    ],
    reference: "Fejerskov, Dental Caries",
  },
];
