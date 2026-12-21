import type { AcademyModule, Entry, Block, Tri } from "./types";

/**
 * Deep Endodontics curriculum — a structured programme from foundations to
 * advanced clinical practice, plus a tooth-by-tooth clinical guide.
 * Content reflects standard references (Cohen's Pathways of the Pulp; Torabinejad
 * Endodontics: Principles and Practice; ESE and AAE guidelines; Vertucci). No
 * references, doses or clinical facts are invented. Images are NOT fabricated:
 * each lesson documents the visual support it should carry (type + reliable
 * source) so a real diagram/photograph can be added later.
 */

const t = (fr: string, ar: string, en: string): Tri => ({ fr, ar, en });

const REF = {
  cohen: "Hargreaves KM, Berman LH. Cohen's Pathways of the Pulp, 12e éd. Elsevier.",
  torab: "Torabinejad M, Walton RE, Fouad AF. Endodontics: Principles and Practice, 5e éd. Elsevier.",
  ese: "European Society of Endodontology. Quality guidelines for endodontic treatment. Int Endod J.",
  aae: "American Association of Endodontists (AAE). Clinical guidelines & glossary of endodontic terms.",
  vertucci: "Vertucci FJ. Root canal anatomy of the human permanent teeth. Oral Surg Oral Med Oral Pathol.",
  schilder: "Schilder H. Cleaning and shaping the root canal. Dent Clin North Am.",
};

interface ChapterSpec {
  id: string;
  group: string;
  title: Tri;
  subtitle: Tri;
  tags?: Tri[];
  objectives: Tri[];
  blocks: Block[];
  /** Documented image/diagram requirement (not fabricated). */
  visual: Tri[];
  summary: Tri[];
  refs: string[];
}

function chapter(s: ChapterSpec): Entry {
  const blocks: Block[] = [
    { heading: t("Objectifs d'apprentissage", "أهداف التعلّم", "Learning objectives"), bullets: s.objectives },
    ...s.blocks,
    { heading: t("Support visuel recommandé (à intégrer)", "الدعم البصري المقترح (للإدراج)", "Recommended visual support (to integrate)"), bullets: s.visual },
    { heading: t("Résumé de révision", "ملخّص المراجعة", "Revision summary"), bullets: s.summary },
  ];
  return { id: s.id, group: s.group, title: s.title, subtitle: s.subtitle, tags: s.tags, blocks, references: s.refs };
}

const CHAPTERS: Entry[] = [
  chapter({
    id: "endo-anatomy",
    group: "foundations",
    title: t("1. Anatomie endodontique", "١. التشريح اللبّي", "1. Endodontic anatomy"),
    subtitle: t("Pulpe, système canalaire, configurations et anatomie apicale.", "اللبّ ونظام القنوات والتشكيلات وتشريح الذروة.", "Pulp, canal system, configurations and apical anatomy."),
    objectives: [
      t("Décrire l'anatomie du complexe pulpo-dentinaire.", "وصف تشريح المركّب اللبّي-العاجي.", "Describe the pulp-dentin complex."),
      t("Classer les configurations canalaires (Vertucci).", "تصنيف تشكيلات القنوات (فيرتوتشي).", "Classify canal configurations (Vertucci)."),
      t("Reconnaître les canaux accessoires et les variations par dent.", "التعرّف على القنوات الإضافية والتغايرات حسب السنّ.", "Recognise accessory canals and per-tooth variations."),
    ],
    blocks: [
      {
        heading: t("Anatomie de la pulpe", "تشريح اللبّ", "Pulp anatomy"),
        bullets: [
          t("Chambre pulpaire (cornes, plafond, plancher) et canaux radiculaires.", "حجرة اللبّ (القرون، السقف، الأرضية) والقنوات الجذرية.", "Pulp chamber (horns, roof, floor) and root canals."),
          t("Zones histologiques : odontoblastes, zone acellulaire de Weil, zone riche en cellules, cœur pulpaire.", "المناطق النسيجية: الخلايا المولّدة للعاج، منطقة فايل اللاخلوية، المنطقة الغنية بالخلايا، لبّ مركزي.", "Histologic zones: odontoblasts, cell-free zone of Weil, cell-rich zone, pulp core."),
          t("Vascularisation et innervation entrant par le foramen apical.", "التروية والتعصيب يدخلان عبر الثقبة الذروية.", "Blood supply and nerves enter via the apical foramen."),
        ],
      },
      {
        heading: t("Configurations canalaires et apex", "تشكيلات القنوات والذروة", "Canal configurations & apex"),
        bullets: [
          t("Classification de Vertucci (types I–VIII) des trajets canalaires.", "تصنيف فيرتوتشي (الأنماط I–VIII) لمسارات القنوات.", "Vertucci classification (types I–VIII) of canal paths."),
          t("Canaux latéraux, accessoires et delta apical.", "قنوات جانبية وإضافية ودلتا ذروية.", "Lateral/accessory canals and apical delta."),
          t("Constriction apicale, jonction cémento-dentinaire (~0,5–1 mm du foramen).", "التضيّق الذروي، ملتقى الملاط-العاج (~٠٫٥–١ مم من الثقبة).", "Apical constriction; CDJ (~0.5–1 mm from foramen)."),
          t("Variations : MB2 des molaires maxillaires, canaux en C des 2e molaires mandibulaires.", "تغايرات: القناة MB2 للأرحاء العلوية، القنوات بشكل C للأرحاء السفلية الثانية.", "Variations: MB2 in maxillary molars, C-shaped mandibular 2nd molars."),
        ],
      },
    ],
    visual: [
      t("Schéma annoté d'une coupe longitudinale de dent (chambre, canaux, foramen).", "رسم مُعنون لمقطع طولي للسنّ (الحجرة، القنوات، الثقبة).", "Labeled longitudinal tooth section (chamber, canals, foramen)."),
      t("Planche des 8 types de Vertucci — source : atlas d'anatomie endodontique validé.", "لوحة أنماط فيرتوتشي الثمانية — المصدر: أطلس تشريح لبّي موثوق.", "Chart of Vertucci's 8 types — source: validated endodontic anatomy atlas."),
    ],
    summary: [
      t("L'anatomie dicte l'accès, la mise en forme et le pronostic.", "التشريح يحدّد الوصول والتشكيل والإنذار.", "Anatomy drives access, shaping and prognosis."),
      t("Toujours anticiper les canaux surnuméraires (MB2).", "توقّع دائماً القنوات الزائدة (MB2).", "Always anticipate extra canals (MB2)."),
    ],
    refs: [REF.cohen, REF.vertucci],
  }),

  chapter({
    id: "endo-diagnosis",
    group: "foundations",
    title: t("2. Diagnostic pulpaire et péri-apical", "٢. التشخيص اللبّي وحول-الذروي", "2. Pulpal & peri-apical diagnosis"),
    subtitle: t("Tests de vitalité, diagnostic, diagnostic différentiel.", "اختبارات الحيوية، التشخيص، التشخيص التفريقي.", "Vitality tests, diagnosis, differential diagnosis."),
    objectives: [
      t("Conduire un examen clinique endodontique complet.", "إجراء فحص لبّي سريري كامل.", "Perform a complete endodontic examination."),
      t("Interpréter les tests de sensibilité et poser un diagnostic.", "تفسير اختبارات الإحساس ووضع تشخيص.", "Interpret sensibility tests and reach a diagnosis."),
      t("Distinguer douleurs d'origine pulpaire, péri-apicale et non-odontogène.", "التمييز بين الآلام اللبّية وحول-الذروية وغير السنّية.", "Distinguish pulpal, peri-apical and non-odontogenic pain."),
    ],
    blocks: [
      {
        heading: t("Diagnostics pulpaires (AAE)", "التشخيصات اللبّية (AAE)", "Pulpal diagnoses (AAE)"),
        bullets: [
          t("Pulpe normale ; pulpite réversible ; pulpite irréversible symptomatique/asymptomatique ; nécrose ; dent déjà traitée.", "لبّ طبيعي؛ التهاب لبّ عكوس؛ التهاب لبّ غير عكوس عرضي/لا عرضي؛ نخر؛ سنّ معالَج سابقاً.", "Normal; reversible pulpitis; symptomatic/asymptomatic irreversible pulpitis; necrosis; previously treated."),
        ],
      },
      {
        heading: t("Diagnostics péri-apicaux", "التشخيصات حول-الذروية", "Peri-apical diagnoses"),
        bullets: [
          t("Tissus apicaux normaux ; parodontite apicale symptomatique/asymptomatique ; abcès apical aigu/chronique ; ostéite condensante.", "أنسجة ذروية طبيعية؛ التهاب حول الذروة عرضي/لا عرضي؛ خرّاج ذروي حادّ/مزمن؛ التهاب عظمي مكثّف.", "Normal apical tissues; symptomatic/asymptomatic apical periodontitis; acute/chronic apical abscess; condensing osteitis."),
        ],
      },
      {
        heading: t("Tests et examen", "الاختبارات والفحص", "Tests & examination"),
        bullets: [
          t("Tests thermiques (froid ++), test électrique, percussion, palpation, mobilité, sondage.", "اختبارات حرارية (البرد ++)، كهربائي، قرع، جسّ، حركة، سبر.", "Thermal (cold ++), electric, percussion, palpation, mobility, probing."),
          t("Comparer toujours avec des dents témoins ; un test isolé ne fait pas le diagnostic.", "قارن دائماً مع أسنان شاهدة؛ اختبار واحد لا يكفي للتشخيص.", "Always compare with control teeth; one test is not diagnostic."),
          t("Radiographie rétro-alvéolaire ± CBCT pour l'anatomie et les lésions péri-apicales.", "أشعة ذروية ± CBCT للتشريح والآفات حول الذروة.", "Periapical radiograph ± CBCT for anatomy and peri-apical lesions."),
        ],
      },
    ],
    visual: [
      t("Tableau de correspondance symptômes → diagnostic AAE.", "جدول مطابقة الأعراض ← تشخيص AAE.", "Symptom → AAE diagnosis mapping table."),
      t("Radiographies types (parodontite apicale, abcès) — source : banque radiologique pédagogique autorisée.", "صور شعاعية نموذجية (التهاب ذروي، خرّاج) — المصدر: بنك شعاعي تعليمي مرخّص.", "Typical radiographs — source: licensed educational radiograph bank."),
    ],
    summary: [
      t("Le diagnostic combine histoire, tests et imagerie.", "التشخيص يجمع القصّة والاختبارات والتصوير.", "Diagnosis combines history, tests and imaging."),
      t("Éliminer les causes non-odontogènes avant d'ouvrir.", "استبعاد الأسباب غير السنّية قبل الفتح.", "Rule out non-odontogenic causes before access."),
    ],
    refs: [REF.cohen, REF.aae],
  }),

  chapter({
    id: "endo-planning",
    group: "foundations",
    title: t("3. Plan de traitement endodontique", "٣. خطة العلاج اللبّي", "3. Endodontic treatment planning"),
    subtitle: t("Indications, contre-indications, pronostic, sélection du cas.", "الاستطبابات، مضادّات الاستطباب، الإنذار، اختيار الحالة.", "Indications, contraindications, prognosis, case selection."),
    objectives: [
      t("Poser les indications et contre-indications du traitement canalaire.", "تحديد استطبابات ومضادّات استطباب العلاج القنوي.", "State indications/contraindications for root canal treatment."),
      t("Évaluer le pronostic et la restaurabilité.", "تقييم الإنذار وقابلية الترميم.", "Assess prognosis and restorability."),
    ],
    blocks: [
      {
        heading: t("Indications / contre-indications", "الاستطبابات / مضادّاتها", "Indications / contraindications"),
        bullets: [
          t("Indications : pulpite irréversible, nécrose, parodontite apicale, traitement pré-prothétique.", "الاستطبابات: التهاب لبّ غير عكوس، نخر، التهاب ذروي، علاج ما قبل التعويض.", "Indications: irreversible pulpitis, necrosis, apical periodontitis, pre-prosthetic."),
          t("Contre-indications : dent non restaurable, support parodontal insuffisant, fracture verticale.", "مضادّات: سنّ غير قابل للترميم، دعم لثوي غير كافٍ، كسر عمودي.", "Contraindications: unrestorable tooth, inadequate periodontal support, vertical fracture."),
        ],
      },
      {
        heading: t("Pronostic et sélection", "الإنذار والاختيار", "Prognosis & selection"),
        bullets: [
          t("Facteurs : état apical préopératoire, qualité d'obturation et de restauration coronaire, anatomie.", "العوامل: الحالة الذروية قبل العلاج، جودة الحشو والترميم التاجي، التشريح.", "Factors: pre-op apical status, quality of obturation and coronal restoration, anatomy."),
          t("Évaluer la difficulté (courbures, calcifications) — échelle de difficulté AAE.", "تقييم الصعوبة (الانحناءات، التكلّسات) — مقياس صعوبة AAE.", "Assess difficulty (curvatures, calcification) — AAE difficulty scale."),
          t("Décider : conserver + traiter, adresser au spécialiste, ou extraire + remplacer.", "القرار: الحفظ والمعالجة، الإحالة للأخصّائي، أو القلع والتعويض.", "Decide: treat, refer, or extract and replace."),
        ],
      },
    ],
    visual: [
      t("Grille d'évaluation de difficulté (type AAE) sous forme de tableau.", "شبكة تقييم الصعوبة (نمط AAE) كجدول.", "Difficulty assessment grid (AAE-style) as a table."),
    ],
    summary: [
      t("La restaurabilité conditionne la décision autant que l'état pulpaire.", "قابلية الترميم تحدّد القرار بقدر حالة اللبّ.", "Restorability drives the decision as much as pulp status."),
    ],
    refs: [REF.torab, REF.aae],
  }),

  chapter({
    id: "endo-anesthesia-isolation",
    group: "clinical",
    title: t("4. Anesthésie et isolation", "٤. التخدير والعزل", "4. Anaesthesia & isolation"),
    subtitle: t("Anesthésie locale et digue en endodontie.", "التخدير الموضعي والحاجز المطّاطي في اللبّية.", "Local anaesthesia and rubber dam in endodontics."),
    objectives: [
      t("Obtenir une anesthésie profonde, y compris en pulpite irréversible.", "تحقيق تخدير عميق حتّى في التهاب اللبّ غير العكوس.", "Achieve profound anaesthesia, including in irreversible pulpitis."),
      t("Poser une digue étanche pour chaque traitement canalaire.", "وضع حاجز مطّاطي محكم لكلّ علاج قنوي.", "Place a leak-free rubber dam for every case."),
    ],
    blocks: [
      {
        heading: t("Anesthésie", "التخدير", "Anaesthesia"),
        bullets: [
          t("Techniques : infiltration, bloc alvéolaire inférieur ; compléments intraligamentaire/intraosseux si nécessaire.", "التقنيات: تسلّل، حصار السنخي السفلي؛ مكمّلات داخل الرباط/داخل العظم عند اللزوم.", "Infiltration, inferior alveolar block; intraligamentary/intraosseous supplements as needed."),
          t("Vérifier l'anesthésie avant d'ouvrir (test au froid).", "التحقّق من التخدير قبل الفتح (اختبار البرد).", "Confirm anaesthesia before access (cold test)."),
        ],
      },
      {
        heading: t("Isolation (digue)", "العزل (الحاجز)", "Isolation (dam)"),
        bullets: [
          t("Obligatoire : asepsie, protection des voies aériennes (ingestion/inhalation d'instruments), confort.", "إلزامي: التعقيم، حماية المجرى الهوائي (ابتلاع/استنشاق الأدوات)، الراحة.", "Mandatory: asepsis, airway protection, comfort."),
          t("Choix du crampon selon la dent ; étanchéité au niveau cervical (ligature, résine si besoin).", "اختيار المشبك حسب السنّ؛ إحكام عنقي (ربط، راتنج عند الحاجة).", "Clamp by tooth; cervical seal (ligature/resin if needed)."),
        ],
      },
    ],
    visual: [
      t("Séquence photo de pose de digue (cadre, crampon, feuille) — illustration originale annotée.", "تسلسل مصوّر لوضع الحاجز (الإطار، المشبك، الورقة) — رسم أصلي مُعنون.", "Rubber-dam placement photo sequence — original labeled illustration."),
    ],
    summary: [
      t("Pas de traitement canalaire sans digue.", "لا علاج قنوي دون حاجز مطّاطي.", "No root canal treatment without a dam."),
    ],
    refs: [REF.cohen, REF.ese],
  }),

  chapter({
    id: "endo-access",
    group: "clinical",
    title: t("5. Cavité d'accès", "٥. فتحة الوصول", "5. Access cavity"),
    subtitle: t("Principes, design par dent, localisation des orifices.", "المبادئ، التصميم حسب السنّ، تحديد الفوّهات.", "Principles, per-tooth design, locating orifices."),
    objectives: [
      t("Concevoir un accès respectant la structure et offrant une ligne droite.", "تصميم وصول يحترم البنية ويتيح مساراً مستقيماً.", "Design a conservative, straight-line access."),
      t("Localiser tous les orifices canalaires.", "تحديد جميع فوّهات القنوات.", "Locate all canal orifices."),
    ],
    blocks: [
      {
        heading: t("Principes", "المبادئ", "Principles"),
        bullets: [
          t("Dépose complète du plafond pulpaire ; accès direct aux orifices (straight-line).", "إزالة سقف اللبّ كاملاً؛ وصول مباشر للفوّهات.", "Full de-roofing; straight-line access to orifices."),
          t("Préservation des tissus (accès raisonné) sans compromettre la localisation.", "حفظ الأنسجة (وصول مدروس) دون المساس بالتحديد.", "Conserve tissue without compromising location."),
          t("Lois de symétrie et de couleur du plancher (Krasner & Rankow) pour trouver les orifices.", "قوانين تناظر ولون الأرضية (Krasner & Rankow) لإيجاد الفوّهات.", "Pulp-floor symmetry/colour laws (Krasner & Rankow) to find orifices."),
        ],
      },
      {
        heading: t("Erreurs et prévention", "الأخطاء والوقاية", "Errors & prevention"),
        bullets: [
          t("Perforation du plancher, orifice manqué, sur-préparation coronaire.", "انثقاب الأرضية، فوّهة مفقودة، تحضير تاجي مفرط.", "Floor perforation, missed orifice, over-preparation."),
          t("Prévention : radiographies pré-op, loupes/microscope, exploration sous grossissement.", "الوقاية: أشعة قبل العلاج، عدسات/مجهر، استكشاف تحت التكبير.", "Prevention: pre-op radiographs, magnification, careful exploration."),
        ],
      },
    ],
    visual: [
      t("Formes d'accès par dent (incisive, prémolaire, molaire) — schémas occlusaux annotés.", "أشكال الوصول حسب السنّ (قاطع، ضاحك، رحى) — رسوم إطباقية مُعنونة.", "Per-tooth access outlines — labeled occlusal diagrams."),
    ],
    summary: [
      t("Un bon accès = la moitié du traitement réussi.", "الوصول الجيّد = نصف نجاح العلاج.", "Good access = half the battle."),
    ],
    refs: [REF.cohen, REF.torab],
  }),

  chapter({
    id: "endo-working-length",
    group: "clinical",
    title: t("6. Longueur de travail", "٦. طول العمل", "6. Working length"),
    subtitle: t("Localisateur d'apex, méthodes radiographiques, vérification.", "محدّد الذروة، الطرق الشعاعية، التحقّق.", "Apex locator, radiographic methods, verification."),
    objectives: [
      t("Déterminer la longueur de travail au niveau de la constriction apicale.", "تحديد طول العمل عند التضيّق الذروي.", "Determine WL at the apical constriction."),
    ],
    blocks: [
      {
        heading: t("Méthodes", "الطرق", "Methods"),
        bullets: [
          t("Localisateur électronique d'apex (référence actuelle) + confirmation radiographique.", "محدّد الذروة الإلكتروني (المرجع الحالي) + تأكيد شعاعي.", "Electronic apex locator (current standard) + radiographic confirmation."),
          t("Repère coronaire stable et reproductible pour toutes les limes.", "نقطة مرجعية تاجية ثابتة وقابلة للتكرار لكلّ المبارد.", "Stable, reproducible coronal reference for all files."),
          t("Objectif : 0,5–1 mm en deçà du foramen apical radiographique.", "الهدف: ٠٫٥–١ مم قبل الثقبة الذروية الشعاعية.", "Target: 0.5–1 mm short of the radiographic foramen."),
        ],
      },
    ],
    visual: [
      t("Capture d'écran type d'un localisateur d'apex + radiographie lime en place.", "لقطة نموذجية لمحدّد الذروة + أشعة والمبرد في مكانه.", "Apex locator readout + file-in-place radiograph."),
    ],
    summary: [
      t("Combiner localisateur + radiographie ; recontrôler après mise en forme.", "ادمج المحدّد مع الأشعة؛ أعد الفحص بعد التشكيل.", "Combine locator + radiograph; recheck after shaping."),
    ],
    refs: [REF.cohen, REF.ese],
  }),

  chapter({
    id: "endo-shaping",
    group: "clinical",
    title: t("7. Mise en forme canalaire", "٧. تشكيل القناة", "7. Canal preparation"),
    subtitle: t("Instrumentation manuelle, rotative, réciprocité, glide path.", "التحضير اليدوي، الدوّار، الترددي، المسار الانزلاقي.", "Manual, rotary, reciprocating; glide path."),
    objectives: [
      t("Appliquer les objectifs de mise en forme de Schilder.", "تطبيق أهداف التشكيل لشيلدر.", "Apply Schilder's shaping objectives."),
      t("Établir un glide path avant l'instrumentation mécanisée.", "إنشاء مسار انزلاقي قبل التحضير الآلي.", "Establish a glide path before rotary."),
      t("Prévenir la fracture instrumentale.", "الوقاية من كسر الأداة.", "Prevent instrument separation."),
    ],
    blocks: [
      {
        heading: t("Principes et systèmes", "المبادئ والأنظمة", "Principles & systems"),
        bullets: [
          t("Conicité continue, maintien de la trajectoire et de la position du foramen (Schilder).", "تحدّب مستمر، الحفاظ على المسار وموقع الثقبة (شيلدر).", "Continuous taper; keep path and foramen position (Schilder)."),
          t("Systèmes NiTi rotatifs et réciproques ; sélection selon anatomie et courbure.", "أنظمة NiTi دوّارة وترددية؛ الاختيار حسب التشريح والانحناء.", "Rotary and reciprocating NiTi; select by anatomy/curvature."),
          t("Glide path manuel (K-file 10/15) puis mécanisé ; irrigation abondante.", "مسار انزلاقي يدوي (K-file 10/15) ثمّ آلي؛ ريّ وفير.", "Hand glide path (K10/15) then mechanical; copious irrigation."),
        ],
      },
      {
        heading: t("Prévention de la fracture", "الوقاية من الكسر", "Separation prevention"),
        bullets: [
          t("Usage unique ou contrôle de fatigue, mouvement de va-et-vient, pas de forçage apical.", "استخدام مفرد أو ضبط الإجهاد، حركة ذهاب وإياب، دون دفع ذروي قسري.", "Single-use or fatigue control, pecking motion, no apical forcing."),
          t("Perméabilité apicale (patency) avec lime fine entre les passages.", "نفاذية ذروية بمبرد رفيع بين المرّات.", "Maintain apical patency with a fine file between passes."),
        ],
      },
    ],
    visual: [
      t("Schéma glide path → mise en forme → conicité finale ; photos de limes NiTi étiquetées.", "رسم مسار انزلاقي ← تشكيل ← تحدّب نهائي؛ صور مبارد NiTi مُعنونة.", "Glide-path → shaping → final taper diagram; labeled NiTi file photos."),
    ],
    summary: [
      t("La mise en forme sert la désinfection : forme = fonction.", "التشكيل يخدم التطهير: الشكل = الوظيفة.", "Shaping serves disinfection: form = function."),
    ],
    refs: [REF.schilder, REF.cohen],
  }),

  chapter({
    id: "endo-irrigation",
    group: "clinical",
    title: t("8. Irrigation", "٨. الريّ", "8. Irrigation"),
    subtitle: t("NaOCl, EDTA, chlorhexidine, protocoles, activation, sécurité.", "هيبوكلوريت الصوديوم، EDTA، الكلورهكسيدين، البروتوكولات، التنشيط، السلامة.", "NaOCl, EDTA, CHX, protocols, activation, safety."),
    objectives: [
      t("Choisir les irrigants et leur séquence.", "اختيار المحاليل وتسلسلها.", "Select irrigants and their sequence."),
      t("Prévenir l'accident à l'hypochlorite.", "الوقاية من حادثة الهيبوكلوريت.", "Prevent a hypochlorite accident."),
    ],
    blocks: [
      {
        heading: t("Solutions", "المحاليل", "Solutions"),
        bullets: [
          t("Hypochlorite de sodium : antibactérien et solvant tissulaire (irrigant principal).", "هيبوكلوريت الصوديوم: مضادّ بكتيري ومذيب نسيجي (المحلول الأساسي).", "Sodium hypochlorite: antibacterial, tissue solvent (primary)."),
          t("EDTA : chélateur, élimine la boue dentinaire (smear layer).", "EDTA: مُخلِّب، يزيل الطبقة الملطّخة.", "EDTA: chelator, removes smear layer."),
          t("Chlorhexidine : adjuvant (substantivité) mais ne dissout pas les tissus.", "الكلورهكسيدين: مساعد (بقاء فعّال) لكن لا يذيب الأنسجة.", "CHX: adjunct (substantivity), no tissue dissolution."),
        ],
      },
      {
        heading: t("Protocole et sécurité", "البروتوكول والسلامة", "Protocol & safety"),
        bullets: [
          t("Aiguille à sortie latérale, 2–3 mm de la LT, sans coincer, débit lent.", "إبرة بمخرج جانبي، ٢–٣ مم من طول العمل، دون انحشار، تدفّق بطيء.", "Side-vented needle, 2–3 mm from WL, non-binding, slow flow."),
          t("Activation (ultrasons/agitation) en fin de mise en forme.", "التنشيط (أمواج فوق صوتية/تحريك) في نهاية التشكيل.", "Activation (ultrasonic/agitation) at end of shaping."),
          t("Accident NaOCl : douleur vive, œdème, ecchymose → arrêt, rinçage, antalgique, surveillance, orientation.", "حادثة الهيبوكلوريت: ألم حادّ، وذمة، كدمة ← إيقاف، غسل، مسكّن، مراقبة، إحالة.", "NaOCl accident: severe pain, swelling, bruising → stop, irrigate, analgesia, monitor, refer."),
        ],
      },
    ],
    visual: [
      t("Schéma d'irrigation sécuritaire (profondeur d'aiguille, reflux) ; tableau comparatif des solutions.", "رسم ريّ آمن (عمق الإبرة، الارتجاع)؛ جدول مقارنة للمحاليل.", "Safe-irrigation diagram; comparison table of solutions."),
    ],
    summary: [
      t("La désinfection chimique complète ce que l'instrumentation ne peut atteindre.", "التطهير الكيميائي يكمل ما لا يبلغه التحضير.", "Chemical disinfection reaches what files cannot."),
      t("Ne jamais bloquer l'aiguille ni forcer l'injection.", "لا تحبس الإبرة ولا تدفع الحقن بالقوّة.", "Never bind the needle or force injection."),
    ],
    refs: [REF.cohen, REF.ese],
  }),

  chapter({
    id: "endo-medication",
    group: "clinical",
    title: t("9. Médication intracanalaire", "٩. الدواء داخل القناة", "9. Intracanal medication"),
    subtitle: t("Hydroxyde de calcium : indications, mise en place, retrait.", "هيدروكسيد الكالسيوم: الاستطبابات، الوضع، الإزالة.", "Calcium hydroxide: indications, placement, removal."),
    objectives: [
      t("Indiquer et gérer la médication inter-séances.", "استطباب وإدارة الدواء بين الجلسات.", "Indicate and manage inter-appointment medication."),
    ],
    blocks: [
      {
        heading: t("Hydroxyde de calcium", "هيدروكسيد الكالسيوم", "Calcium hydroxide"),
        bullets: [
          t("Action antibactérienne (pH élevé) et barrière temporaire entre séances.", "فعل مضادّ بكتيري (pH مرتفع) وحاجز مؤقّت بين الجلسات.", "Antibacterial (high pH); temporary inter-visit dressing."),
          t("Indications : nécrose avec lésion, exsudat persistant, traitement en plusieurs séances.", "الاستطبابات: نخر مع آفة، نضح مستمرّ، علاج بعدّة جلسات.", "Indications: necrosis with lesion, persistent exudate, multi-visit cases."),
          t("Retrait complet avant obturation (irrigation + instrumentation) : un résidu nuit au scellement.", "إزالة كاملة قبل الحشو (ريّ + تحضير): البقايا تضرّ الإغلاق.", "Remove fully before obturation; residue impairs the seal."),
        ],
      },
    ],
    visual: [
      t("Radiographie d'un canal comblé à l'hydroxyde de calcium (mise en place homogène).", "أشعة لقناة معبّأة بهيدروكسيد الكالسيوم (توزّع متجانس).", "Radiograph of homogeneous Ca(OH)₂ fill."),
    ],
    summary: [
      t("Médication = adjuvant, pas un substitut à une désinfection correcte.", "الدواء مساعد وليس بديلاً عن تطهير سليم.", "Medication is an adjunct, not a substitute for disinfection."),
    ],
    refs: [REF.cohen, REF.torab],
  }),

  chapter({
    id: "endo-obturation",
    group: "clinical",
    title: t("10. Obturation", "١٠. الحشو", "10. Obturation"),
    subtitle: t("Gutta-percha, ciments, condensation latérale et verticale à chaud.", "الغوتابركا، الأسمنت، التكثيف الجانبي والعمودي الحراري.", "Gutta-percha, sealers, lateral and warm vertical compaction."),
    objectives: [
      t("Obtenir un scellement tridimensionnel étanche.", "تحقيق إغلاق ثلاثي الأبعاد محكم.", "Achieve a 3-D, void-free seal."),
      t("Évaluer la qualité de l'obturation.", "تقييم جودة الحشو.", "Assess obturation quality."),
    ],
    blocks: [
      {
        heading: t("Matériaux et techniques", "المواد والتقنيات", "Materials & techniques"),
        bullets: [
          t("Gutta-percha (cône maître ajusté) + ciment de scellement.", "غوتابركا (مخروط رئيسي مُعاير) + إسمنت مثبّت.", "Gutta-percha (fitted master cone) + sealer."),
          t("Condensation latérale à froid ; compactage vertical à chaud (Schilder) ; techniques à base de porteur.", "تكثيف جانبي بارد؛ ضغط عمودي حراري (شيلدر)؛ تقنيات بحامل.", "Cold lateral; warm vertical (Schilder); carrier-based."),
          t("Ciments : à base de résine, de silicate de calcium (bioactifs), oxyde de zinc-eugénol.", "الأسمنت: راتنجي، سيليكات الكالسيوم (حيوي الفعّالية)، أكسيد الزنك-أوجينول.", "Sealers: resin, calcium-silicate (bioactive), ZOE."),
        ],
      },
      {
        heading: t("Qualité", "الجودة", "Quality"),
        bullets: [
          t("Longueur adéquate, densité homogène, absence de vide, conicité régulière.", "طول مناسب، كثافة متجانسة، دون فراغ، تحدّب منتظم.", "Adequate length, homogeneous density, no voids, regular taper."),
          t("Restauration coronaire étanche immédiate (le coronal leakage compromet le résultat).", "ترميم تاجي محكم فوري (التسرّب التاجي يفسد النتيجة).", "Immediate coronal seal (coronal leakage ruins the result)."),
        ],
      },
    ],
    visual: [
      t("Radiographies d'obturations conformes vs défectueuses (vide, sous/sur-obturation).", "أشعة حشوات مطابقة مقابل معيبة (فراغ، نقص/زيادة حشو).", "Radiographs of good vs poor obturations."),
    ],
    summary: [
      t("Étanchéité apicale ET coronaire conditionnent le succès à long terme.", "الإحكام الذروي والتاجي معاً يحدّدان النجاح بعيد المدى.", "Both apical and coronal seal determine long-term success."),
    ],
    refs: [REF.schilder, REF.cohen],
  }),

  chapter({
    id: "endo-visits",
    group: "clinical",
    title: t("11. Séance unique ou multiple", "١١. جلسة واحدة أو عدّة جلسات", "11. Single- vs multi-visit"),
    subtitle: t("Choisir le nombre de séances selon le cas.", "اختيار عدد الجلسات حسب الحالة.", "Choosing the number of visits by case."),
    objectives: [
      t("Justifier le choix mono/pluriséance selon les preuves.", "تبرير اختيار الجلسة الواحدة/المتعدّدة وفق الأدلّة.", "Justify single vs multi-visit based on evidence."),
    ],
    blocks: [
      {
        heading: t("Repères décisionnels", "معايير القرار", "Decision cues"),
        bullets: [
          t("Séance unique possible si asepsie, anatomie favorable, assèchement et absence de symptôme aigu.", "جلسة واحدة ممكنة مع التعقيم، تشريح مؤاتٍ، تجفيف، وغياب عرض حادّ.", "Single visit feasible with asepsis, favourable anatomy, dryness, no acute symptoms."),
          t("Plusieurs séances si exsudat persistant, infection importante, anatomie complexe.", "عدّة جلسات مع نضح مستمرّ، عدوى كبيرة، تشريح معقّد.", "Multi-visit if persistent exudate, heavy infection, complex anatomy."),
          t("Les taux de succès sont comparables dans des conditions bien maîtrisées.", "معدّلات النجاح متقاربة في ظروف مُتقنة.", "Success rates are comparable under well-controlled conditions."),
        ],
      },
    ],
    visual: [
      t("Arbre décisionnel séance unique vs multiple.", "شجرة قرار جلسة واحدة مقابل متعدّدة.", "Single vs multi-visit decision tree."),
    ],
    summary: [
      t("Le choix dépend du contrôle de l'infection, pas d'un dogme.", "الاختيار يعتمد على ضبط العدوى لا على عقيدة.", "Driven by infection control, not dogma."),
    ],
    refs: [REF.ese, REF.cohen],
  }),

  chapter({
    id: "endo-retreatment",
    group: "advanced",
    title: t("12. Retraitement", "١٢. إعادة المعالجة", "12. Retreatment"),
    subtitle: t("Indications, dépose des matériaux, gestion de l'infection persistante.", "الاستطبابات، إزالة المواد، إدارة العدوى المستمرّة.", "Indications, material removal, persistent infection."),
    objectives: [
      t("Décider entre retraitement orthograde, chirurgie ou extraction.", "القرار بين إعادة المعالجة التقليدية، الجراحة، أو القلع.", "Decide between orthograde retreatment, surgery, or extraction."),
    ],
    blocks: [
      {
        heading: t("Démarche", "المنهج", "Approach"),
        bullets: [
          t("Indications : échec (lésion persistante/apparue), obturation inadéquate, symptômes.", "الاستطبابات: فشل (آفة مستمرّة/ظهرت)، حشو غير كافٍ، أعراض.", "Indications: failure, inadequate obturation, symptoms."),
          t("Dépose : gutta (solvants/instruments), tenons, ciments ; retrouver les canaux manqués.", "الإزالة: غوتابركا (مذيبات/أدوات)، أوتاد، إسمنت؛ إيجاد القنوات المفقودة.", "Remove gutta (solvents/files), posts, sealers; find missed canals."),
          t("Redésinfection complète puis nouvelle obturation ; sinon chirurgie endodontique.", "إعادة تطهير كاملة ثمّ حشو جديد؛ وإلّا جراحة لبّية.", "Full re-disinfection then re-obturation; otherwise surgery."),
        ],
      },
    ],
    visual: [
      t("Radiographies avant/après retraitement ; photos de dépose de tenon.", "أشعة قبل/بعد إعادة المعالجة؛ صور إزالة وتد.", "Pre/post retreatment radiographs; post-removal photos."),
    ],
    summary: [
      t("Le canal manqué est la cause d'échec la plus fréquente.", "القناة المفقودة أكثر أسباب الفشل شيوعاً.", "The missed canal is the commonest cause of failure."),
    ],
    refs: [REF.cohen, REF.torab],
  }),

  chapter({
    id: "endo-complications",
    group: "advanced",
    title: t("13. Complications endodontiques", "١٣. المضاعفات اللبّية", "13. Endodontic complications"),
    subtitle: t("Butée, transport, perforation, bris d'instrument, dépassement.", "عتبة، انحراف، انثقاب، كسر أداة، تجاوز.", "Ledge, transportation, perforation, separation, extrusion."),
    objectives: [
      t("Prévenir et gérer les accidents de traitement.", "الوقاية من حوادث العلاج وإدارتها.", "Prevent and manage procedural accidents."),
    ],
    blocks: [
      {
        heading: t("Types et gestion", "الأنواع والإدارة", "Types & management"),
        bullets: [
          t("Butée / transport : pré-courber les limes, perméabilité, retrouver la trajectoire.", "عتبة/انحراف: ثني المبارد مسبقاً، النفاذية، استعادة المسار.", "Ledge/transport: pre-curve files, patency, regain path."),
          t("Perforation : sceller au silicate de calcium (MTA/biocéramique) dès que possible.", "الانثقاب: إغلاق بسيليكات الكالسيوم (MTA/حيوي خزفي) بأسرع وقت.", "Perforation: seal with calcium-silicate (MTA/bioceramic) promptly."),
          t("Bris d'instrument : contourner/retirer si possible ; sinon suivre le pronostic.", "كسر أداة: الالتفاف/الإزالة إن أمكن؛ وإلّا متابعة الإنذار.", "Separated file: bypass/remove if feasible; else monitor."),
          t("Dépassement/sous-obturation : évaluer, antalgie, suivi, reprise si nécessaire.", "تجاوز/نقص حشو: تقييم، مسكّن، متابعة، إعادة عند الحاجة.", "Over/under-fill: assess, analgesia, follow-up, redo if needed."),
        ],
      },
    ],
    visual: [
      t("Radiographies illustrant perforation, bris de lime, dépassement.", "أشعة توضّح الانثقاب وكسر المبرد والتجاوز.", "Radiographs of perforation, separation, extrusion."),
    ],
    summary: [
      t("La prévention (accès, glide path, irrigation prudente) prime sur la correction.", "الوقاية (الوصول، المسار الانزلاقي، الريّ الحذر) أهمّ من التصحيح.", "Prevention beats correction."),
    ],
    refs: [REF.cohen, REF.torab],
  }),

  chapter({
    id: "endo-advanced",
    group: "advanced",
    title: t("14. Endodontie avancée", "١٤. اللبّية المتقدّمة", "14. Advanced endodontics"),
    subtitle: t("Apex ouvert, apexification, endodontie régénératrice, résorptions, microchirurgie.", "ذروة مفتوحة، إيقاف نمو الذروة، تجديد لبّي، امتصاص، جراحة مجهرية.", "Open apex, apexification, regeneration, resorption, microsurgery."),
    objectives: [
      t("Reconnaître les situations relevant d'une approche spécialisée.", "التعرّف على الحالات التي تتطلّب نهجاً تخصّصياً.", "Recognise cases needing a specialist approach."),
    ],
    blocks: [
      {
        heading: t("Situations clés", "حالات رئيسية", "Key situations"),
        bullets: [
          t("Apex ouvert : apexification (barrière au silicate de calcium) ou revascularisation.", "ذروة مفتوحة: إيقاف نمو الذروة (حاجز سيليكات الكالسيوم) أو إعادة التوعية.", "Open apex: apexification (Ca-silicate barrier) or revascularisation."),
          t("Endodontie régénératrice sur dent immature nécrosée (protocoles AAE/ESE).", "لبّية تجديدية لسنّ غير ناضج نخر (بروتوكولات AAE/ESE).", "Regenerative endo for immature necrotic teeth (AAE/ESE)."),
          t("Résorptions interne/externe : diagnostic (CBCT), traitement selon type.", "امتصاص داخلي/خارجي: تشخيص (CBCT)، علاج حسب النوع.", "Internal/external resorption: CBCT diagnosis, type-based treatment."),
          t("Microchirurgie apicale : résection, préparation rétrograde, obturation au silicate de calcium.", "جراحة الذروة المجهرية: استئصال، تحضير رجوعي، حشو بسيليكات الكالسيوم.", "Apical microsurgery: resection, retro-prep, Ca-silicate retrofill."),
        ],
      },
    ],
    visual: [
      t("Cas documentés d'apexification / microchirurgie — source pédagogique autorisée.", "حالات موثّقة لإيقاف نمو الذروة/الجراحة المجهرية — مصدر تعليمي مرخّص.", "Documented apexification/microsurgery cases — licensed source."),
    ],
    summary: [
      t("Savoir quand adresser est une compétence clinique à part entière.", "معرفة متى تُحيل مهارة سريرية بحدّ ذاتها.", "Knowing when to refer is itself a clinical skill."),
    ],
    refs: [REF.cohen, REF.aae],
  }),

  chapter({
    id: "endo-restoration",
    group: "advanced",
    title: t("15. Restauration post-endodontique", "١٥. الترميم بعد المعالجة اللبّية", "15. Post-endodontic restoration"),
    subtitle: t("Scellement coronaire, reconstitution, tenon, recouvrement cuspidien.", "الإغلاق التاجي، إعادة البناء، الوتد، تغطية الحدبات.", "Coronal seal, core, post, cuspal coverage."),
    objectives: [
      t("Protéger la dent traitée et restaurer sa fonction.", "حماية السنّ المعالَج واستعادة وظيفته.", "Protect the treated tooth and restore function."),
    ],
    blocks: [
      {
        heading: t("Principes", "المبادئ", "Principles"),
        bullets: [
          t("Scellement coronaire immédiat et étanche après obturation.", "إغلاق تاجي فوري ومحكم بعد الحشو.", "Immediate, tight coronal seal after obturation."),
          t("Reconstitution (core) ; tenon seulement si rétention insuffisante.", "إعادة بناء (core)؛ وتد فقط عند نقص الاحتباس.", "Core build-up; post only if retention is insufficient."),
          t("Recouvrement cuspidien (couronne/overlay) sur postérieures dépulpées pour prévenir la fracture.", "تغطية الحدبات (تاج/overlay) للأسنان الخلفية المعالَجة لمنع الكسر.", "Cuspal coverage on posterior teeth to prevent fracture."),
        ],
      },
    ],
    visual: [
      t("Schéma tenon/core + couronne ; radiographie d'une restauration post-endo correcte.", "رسم وتد/core + تاج؛ أشعة لترميم سليم بعد اللبّية.", "Post/core + crown diagram; radiograph of a sound restoration."),
    ],
    summary: [
      t("Une endodontie réussie peut échouer faute de restauration étanche et protectrice.", "قد تفشل لبّية ناجحة لغياب ترميم محكم وواقٍ.", "Good endo can fail without a sealing, protective restoration."),
    ],
    refs: [REF.cohen, REF.torab],
  }),

  /* ---------------------- Tooth-by-tooth clinical guide ---------------------- */
  toothGuide(
    "endo-tooth-max-incisors",
    t("Incisives maxillaires", "القواطع العلوية", "Maxillary incisors"),
    t("Généralement 1 canal unique, racine droite ou légèrement courbée.", "عادة قناة واحدة، جذر مستقيم أو منحنٍ قليلاً.", "Usually a single canal; straight or slightly curved root."),
    [
      t("Anatomie : 1 racine, 1 canal le plus souvent ; canal large chez le sujet jeune.", "التشريح: جذر واحد، قناة واحدة غالباً؛ قناة واسعة عند الشابّ.", "Anatomy: 1 root, usually 1 canal; wide canal in young patients."),
      t("Accès : triangulaire au niveau du cingulum, dégager les cornes pulpaires.", "الوصول: مثلّثي عند الحديبة اللسانية، تحرير قرون اللبّ.", "Access: triangular at the cingulum; relieve pulp horns."),
      t("Difficultés : calcification, résorption, trauma antérieur fréquent.", "الصعوبات: تكلّس، امتصاص، رضّ أمامي شائع.", "Difficulties: calcification, resorption, frequent anterior trauma."),
    ],
  ),
  toothGuide(
    "endo-tooth-mand-incisors",
    t("Incisives mandibulaires", "القواطع السفلية", "Mandibular incisors"),
    t("Petites dents ; un 2e canal (lingual) est fréquemment manqué.", "أسنان صغيرة؛ القناة الثانية (اللسانية) كثيراً ما تُفقد.", "Small teeth; a 2nd (lingual) canal is often missed."),
    [
      t("Anatomie : ~40 % présentent 2 canaux (Vertucci) souvent en 1 foramen.", "التشريح: ~٤٠٪ لها قناتان (فيرتوتشي) غالباً بثقبة واحدة.", "Anatomy: ~40% have 2 canals (Vertucci), often one foramen."),
      t("Accès : explorer la paroi linguale pour le second canal.", "الوصول: استكشاف الجدار اللساني للقناة الثانية.", "Access: explore the lingual wall for the second canal."),
      t("Difficultés : étroitesse, superposition radiographique (décalage horizontal utile).", "الصعوبات: الضيق، التراكب الشعاعي (الإزاحة الأفقية مفيدة).", "Difficulties: narrow canals; radiographic overlap (use horizontal shift)."),
    ],
  ),
  toothGuide(
    "endo-tooth-canines",
    t("Canines", "الأنياب", "Canines"),
    t("Longue racine unique, 1 canal ; attention à la longueur de travail.", "جذر واحد طويل، قناة واحدة؛ انتبه لطول العمل.", "Long single root, 1 canal; mind the working length."),
    [
      t("Anatomie : la dent la plus longue ; 1 canal dans la grande majorité des cas.", "التشريح: أطول سنّ؛ قناة واحدة في الغالبية.", "Anatomy: longest tooth; single canal in most cases."),
      t("Accès : ovale, dans le grand axe ; cornes pulpaires marquées.", "الوصول: بيضوي، في المحور الطولي؛ قرون لبّ بارزة.", "Access: oval, along the long axis; prominent pulp horns."),
      t("Difficultés : atteindre l'apex (longueur), courbure apicale possible.", "الصعوبات: بلوغ الذروة (الطول)، انحناء ذروي محتمل.", "Difficulties: reaching the apex (length), possible apical curve."),
    ],
  ),
  toothGuide(
    "endo-tooth-premolars",
    t("Prémolaires", "الضواحك", "Premolars"),
    t("Anatomie variable : 1 à 3 canaux selon la dent et le groupe.", "تشريح متغيّر: ١–٣ قنوات حسب السنّ والمجموعة.", "Variable anatomy: 1–3 canals by tooth."),
    [
      t("1re PM maxillaire : souvent 2 racines/2 canaux ; parfois 3.", "الضاحك العلوي الأوّل: غالباً جذران/قناتان؛ أحياناً ٣.", "Maxillary 1st PM: often 2 roots/2 canals; sometimes 3."),
      t("2e PM maxillaire et PM mandibulaires : 1 canal le plus souvent, variations fréquentes.", "الضاحك العلوي الثاني والضواحك السفلية: قناة واحدة غالباً مع تغايرات.", "Maxillary 2nd PM & mandibular PMs: usually 1 canal, frequent variants."),
      t("Difficultés : canaux additionnels, sillons radiculaires, courbures.", "الصعوبات: قنوات إضافية، أخاديد جذرية، انحناءات.", "Difficulties: extra canals, root grooves, curvatures."),
    ],
  ),
  toothGuide(
    "endo-tooth-max-molars",
    t("Molaires maxillaires", "الأرحاء العلوية", "Maxillary molars"),
    t("3 racines ; chercher systématiquement le MB2.", "ثلاثة جذور؛ ابحث دائماً عن MB2.", "Three roots; always search for MB2."),
    [
      t("Anatomie : racines MV (2 canaux fréquents : MB1+MB2), DV, palatine.", "التشريح: جذر إنسي-دهليزي (قناتان غالباً MB1+MB2)، وحشي-دهليزي، حنكي.", "Anatomy: MB root (often MB1+MB2), DB, palatal."),
      t("Accès : triangulaire, angle mésio-palatin pour le MB2.", "الوصول: مثلّثي، الزاوية الإنسية-الحنكية لـ MB2.", "Access: triangular; mesio-palatal angle for MB2."),
      t("Difficultés : MB2 très prévalent et souvent manqué (grossissement indispensable).", "الصعوبات: MB2 شائع جداً وكثيراً ما يُفقد (التكبير ضروري).", "Difficulties: MB2 highly prevalent and often missed (magnify)."),
    ],
  ),
  toothGuide(
    "endo-tooth-mand-molars",
    t("Molaires mandibulaires", "الأرحاء السفلية", "Mandibular molars"),
    t("2 racines ; souvent 3–4 canaux ; variations en C des 2e molaires.", "جذران؛ غالباً ٣–٤ قنوات؛ تغايرات بشكل C للأرحاء الثانية.", "Two roots; often 3–4 canals; C-shaped 2nd molars."),
    [
      t("Anatomie : racine mésiale (MB+ML, parfois mésio-moyen), racine distale (1–2 canaux).", "التشريح: جذر إنسي (MB+ML، أحياناً إنسي-وسطي)، جذر وحشي (١–٢ قناة).", "Anatomy: mesial root (MB+ML, sometimes mid-mesial), distal root (1–2)."),
      t("Accès : trapézoïdal ; explorer entre MB et ML pour un canal mésio-moyen.", "الوصول: شبه منحرف؛ استكشف بين MB وML لقناة إنسية-وسطية.", "Access: trapezoidal; explore between MB and ML for a mid-mesial."),
      t("Difficultés : configuration en C (2e molaire), courbures mésiales marquées.", "الصعوبات: التشكيل بشكل C (الرحى الثانية)، انحناءات إنسية حادّة.", "Difficulties: C-shaped (2nd molar), sharp mesial curvatures."),
    ],
  ),
];

/** Build a tooth-by-tooth clinical guide entry (anatomy/access/difficulties). */
function toothGuide(id: string, title: Tri, subtitle: Tri, points: Tri[]): Entry {
  return {
    id,
    group: "teeth",
    title,
    subtitle,
    tags: [{ fr: "Guide dent par dent", ar: "دليل سنّ بسنّ", en: "Tooth-by-tooth" }],
    blocks: [
      { heading: t("Anatomie, accès et difficultés", "التشريح والوصول والصعوبات", "Anatomy, access & difficulties"), bullets: points },
      {
        heading: t("Support visuel recommandé (à intégrer)", "الدعم البصري المقترح (للإدراج)", "Recommended visual support (to integrate)"),
        bullets: [t("Schéma de la forme d'accès et des orifices pour cette dent.", "رسم شكل الوصول والفوّهات لهذا السنّ.", "Access-outline and orifice map for this tooth.")],
      },
    ],
    references: [REF.vertucci, REF.cohen],
  };
}

export const ENDODONTICS: AcademyModule = {
  key: "endodontics",
  name: { fr: "Endodontie (cursus)", ar: "اللبّية (منهج)", en: "Endodontics (curriculum)" },
  blurb: {
    fr: "Cursus structuré : fondamentaux, pratique clinique, situations avancées et guide dent par dent.",
    ar: "منهج منظّم: الأساسيات، الممارسة السريرية، الحالات المتقدّمة، ودليل سنّ بسنّ.",
    en: "Structured curriculum: foundations, clinical practice, advanced topics and a tooth-by-tooth guide.",
  },
  groups: [
    { key: "foundations", label: { fr: "Fondamentaux", ar: "الأساسيات", en: "Foundations" } },
    { key: "clinical", label: { fr: "Pratique clinique", ar: "الممارسة السريرية", en: "Clinical practice" } },
    { key: "advanced", label: { fr: "Avancé", ar: "متقدّم", en: "Advanced" } },
    { key: "teeth", label: { fr: "Guide dent par dent", ar: "دليل سنّ بسنّ", en: "Tooth-by-tooth" } },
  ],
  entries: CHAPTERS,
};
