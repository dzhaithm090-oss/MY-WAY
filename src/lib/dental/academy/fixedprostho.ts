import type { AcademyModule, Entry, Block, Tri } from "./types";

/**
 * Deep Fixed Prosthodontics curriculum — from examination and planning to
 * materials, preparation, impressions, provisionals, cementation, follow-up and
 * failures, plus practical tooth-preparation guides. Reduction values are
 * typical published ranges (Shillingburg; Rosenstiel), NOT invented. Images are
 * not fabricated: each lesson documents the visual support it should carry.
 */

const t = (fr: string, ar: string, en: string): Tri => ({ fr, ar, en });

const REF = {
  shillingburg: "Shillingburg HT et al. Fundamentals of Fixed Prosthodontics, 4e éd. Quintessence.",
  rosenstiel: "Rosenstiel SF, Land MF, Fujimoto J. Contemporary Fixed Prosthodontics, 5e éd. Elsevier.",
  wassell: "Wassell R et al. Crowns and Extra-coronal Restorations (BDJ series).",
};

interface ChapterSpec {
  id: string;
  group: string;
  title: Tri;
  subtitle: Tri;
  tags?: Tri[];
  objectives: Tri[];
  blocks: Block[];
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

/** Build a practical preparation guide entry. */
function prepGuide(
  id: string,
  title: Tri,
  subtitle: Tri,
  opts: { sequence: Tri[]; reduction: Tri[]; finish: Tri; considerations: Tri[]; mistakes: Tri[]; check: Tri[] },
): Entry {
  return {
    id,
    group: "guides",
    title,
    subtitle,
    tags: [{ fr: "Guide pratique", ar: "دليل عملي", en: "Practical guide" }],
    blocks: [
      { heading: t("Séquence de préparation", "تسلسل التحضير", "Preparation sequence"), bullets: opts.sequence, ordered: true },
      { heading: t("Réductions (valeurs usuelles)", "القيم المعتادة للبرد", "Reduction (typical values)"), bullets: opts.reduction },
      { heading: t("Ligne de finition", "خطّ الإنهاء", "Finish line"), body: opts.finish },
      { heading: t("Considérations cliniques critiques", "اعتبارات سريرية حاسمة", "Critical clinical considerations"), bullets: opts.considerations },
      { heading: t("Erreurs fréquentes", "أخطاء شائعة", "Common mistakes"), bullets: opts.mistakes },
      { heading: t("Vérification finale", "التحقّق النهائي", "Final verification"), bullets: opts.check },
      {
        heading: t("Support visuel recommandé (à intégrer)", "الدعم البصري المقترح (للإدراج)", "Recommended visual support (to integrate)"),
        bullets: [t("Photos/schémas de la séquence de réduction et du profil de la ligne de finition.", "صور/رسوم لتسلسل البرد وملمح خطّ الإنهاء.", "Photos/diagrams of the reduction sequence and finish-line profile.")],
      },
    ],
    references: [REF.shillingburg, REF.rosenstiel],
  };
}

const CHAPTERS: Entry[] = [
  chapter({
    id: "fp-exam-planning",
    group: "foundations",
    title: t("1. Examen, diagnostic et plan de traitement", "١. الفحص والتشخيص وخطة العلاج", "1. Examination, diagnosis & planning"),
    subtitle: t("Analyse clinique, sélection du cas, séquence prothétique.", "التحليل السريري، اختيار الحالة، التسلسل التعويضي.", "Clinical analysis, case selection, prosthetic sequencing."),
    objectives: [
      t("Recueillir les données cliniques et para-cliniques nécessaires.", "جمع المعطيات السريرية والمكمّلة اللازمة.", "Gather the clinical and ancillary data required."),
      t("Établir un plan prothétique séquencé et raisonné.", "وضع خطة تعويضية مرتّبة ومبرّرة.", "Build a sequenced, justified prosthetic plan."),
    ],
    blocks: [
      {
        heading: t("Bilan pré-prothétique", "التقييم قبل التعويض", "Pre-prosthetic workup"),
        bullets: [
          t("Santé parodontale, caries, vitalité, occlusion, esthétique, attentes du patient.", "صحّة اللثة، التسوّس، الحيوية، الإطباق، الجماليات، توقّعات المريض.", "Periodontal health, caries, vitality, occlusion, aesthetics, patient expectations."),
          t("Modèles d'étude, cire de diagnostic (wax-up), photographies, radiographies.", "نماذج دراسية، شمع تشخيصي، صور فوتوغرافية، أشعة.", "Study casts, diagnostic wax-up, photographs, radiographs."),
        ],
      },
      {
        heading: t("Sélection et séquence", "الاختيار والتسلسل", "Selection & sequencing"),
        bullets: [
          t("Traiter d'abord parodonte, endodontie et caries ; prothèse en dernier.", "علاج اللثة واللبّية والتسوّس أوّلاً؛ التعويض أخيراً.", "Treat perio, endo and caries first; prosthetics last."),
          t("Choisir le type de restauration selon support, esthétique et fonction.", "اختيار نوع الترميم حسب الدعم والجماليات والوظيفة.", "Choose the restoration type by support, aesthetics and function."),
        ],
      },
    ],
    visual: [t("Arbre décisionnel du plan prothétique ; exemples de wax-up.", "شجرة قرار الخطة التعويضية؛ أمثلة شمع تشخيصي.", "Prosthetic-plan decision tree; wax-up examples.")],
    summary: [t("Pas de prothèse fixe sur un parodonte malade ou une dent non restaurable.", "لا تعويض ثابت على لثة مريضة أو سنّ غير قابل للترميم.", "No fixed prosthesis on diseased perio or an unrestorable tooth.")],
    refs: [REF.shillingburg, REF.rosenstiel],
  }),

  chapter({
    id: "fp-principles",
    group: "foundations",
    title: t("2. Principes biologiques, mécaniques et esthétiques", "٢. المبادئ البيولوجية والميكانيكية والجمالية", "2. Biological, mechanical & aesthetic principles"),
    subtitle: t("Les trois piliers de toute préparation.", "الركائز الثلاث لأيّ تحضير.", "The three pillars of every preparation."),
    objectives: [
      t("Concilier conservation tissulaire, rétention/stabilité et esthétique.", "التوفيق بين حفظ الأنسجة والاحتباس/الثبات والجماليات.", "Balance tissue conservation, retention/resistance and aesthetics."),
    ],
    blocks: [
      {
        heading: t("Biologique", "بيولوجي", "Biological"),
        bullets: [
          t("Préservation de la structure, protection pulpaire, respect de l'espace biologique.", "حفظ البنية، حماية اللبّ، احترام العرض البيولوجي.", "Conserve structure, protect the pulp, respect biologic width."),
        ],
      },
      {
        heading: t("Mécanique", "ميكانيكي", "Mechanical"),
        bullets: [
          t("Forme de rétention (dépouille 6–10°), forme de résistance (hauteur, rapport H/L).", "شكل الاحتباس (زاوية تقارب ٦–١٠°)، شكل المقاومة (الارتفاع، نسبة الطول/العرض).", "Retention form (6–10° taper), resistance form (height, H/W ratio)."),
          t("Épaisseur suffisante du matériau, intégrité structurale de la restauration.", "سماكة كافية للمادة، سلامة بنيوية للترميم.", "Adequate material thickness, structural integrity."),
        ],
      },
      {
        heading: t("Esthétique", "جمالي", "Aesthetic"),
        bullets: [
          t("Teinte, forme, contour d'émergence, gestion du profil gingival.", "اللون، الشكل، ملمح البزوغ، إدارة الملمح اللثوي.", "Shade, form, emergence profile, gingival contour."),
        ],
      },
    ],
    visual: [t("Schéma dépouille/rétention et épaisseurs minimales par matériau.", "رسم التقارب/الاحتباس والسماكات الدنيا لكلّ مادة.", "Taper/retention diagram and minimum thicknesses per material.")],
    summary: [t("Trop de dépouille = perte de rétention ; trop peu = contre-dépouille.", "تقارب زائد = فقد احتباس؛ قليل جداً = ميل عكسي.", "Too much taper loses retention; too little creates undercuts.")],
    refs: [REF.shillingburg],
  }),

  chapter({
    id: "fp-prep-fundamentals",
    group: "preparation",
    title: t("3. Fondamentaux de la préparation", "٣. أساسيات التحضير", "3. Preparation fundamentals"),
    subtitle: t("Étapes génériques communes à toutes les couronnes.", "الخطوات العامّة المشتركة لكلّ التيجان.", "Generic steps common to all crowns."),
    objectives: [t("Maîtriser la séquence universelle de réduction.", "إتقان التسلسل الشامل للبرد.", "Master the universal reduction sequence.")],
    blocks: [
      {
        heading: t("Séquence générique", "التسلسل العامّ", "Generic sequence"),
        ordered: true,
        bullets: [
          t("Rainures de guidage (depth grooves) pour contrôler la réduction.", "أخاديد توجيه (depth grooves) لضبط البرد.", "Depth grooves to control reduction."),
          t("Réduction occlusale/incisale en respectant l'anatomie.", "برد إطباقي/قاطع مع احترام التشريح.", "Occlusal/incisal reduction following anatomy."),
          t("Réduction axiale et mise de dépouille.", "برد محوري وإعطاء التقارب.", "Axial reduction and taper."),
          t("Ligne de finition nette et continue.", "خطّ إنهاء واضح ومستمرّ.", "Clear, continuous finish line."),
          t("Arrondir les angles, finition et polissage.", "تدوير الزوايا، الإنهاء والصقل.", "Round angles, finish and polish."),
        ],
      },
    ],
    visual: [t("Séquence photo rainures → réduction → finition.", "تسلسل مصوّر: أخاديد ← برد ← إنهاء.", "Photo sequence: grooves → reduction → finish.")],
    summary: [t("Les rainures de guidage évitent la sur- et la sous-réduction.", "أخاديد التوجيه تمنع البرد الزائد والناقص.", "Depth grooves prevent over/under-reduction.")],
    refs: [REF.shillingburg, REF.wassell],
  }),

  chapter({
    id: "fp-finish-lines",
    group: "preparation",
    title: t("4. Lignes de finition", "٤. خطوط الإنهاء", "4. Finish lines"),
    subtitle: t("Congé, congé large, épaulement, épaulement biseauté, bord en lame.", "حافة مقعّرة، مقعّرة واسعة، كتف، كتف مشطوف، حافة سكّينية.", "Chamfer, heavy chamfer, shoulder, shoulder+bevel, knife edge."),
    objectives: [t("Choisir la ligne de finition selon le matériau.", "اختيار خطّ الإنهاء حسب المادة.", "Select the finish line by material.")],
    blocks: [
      {
        heading: t("Types et indications", "الأنواع والاستطبابات", "Types & indications"),
        bullets: [
          t("Congé (chamfer) : couronnes coulées et zircone ; économe, lisible.", "مقعّرة (chamfer): التيجان المصبوبة والزركونيا؛ اقتصادية وواضحة.", "Chamfer: cast and zirconia crowns; conservative, readable."),
          t("Congé large (heavy chamfer) : céramiques, bonne épaisseur de bord.", "مقعّرة واسعة: الخزف، سماكة حافة جيّدة.", "Heavy chamfer: ceramics, good margin thickness."),
          t("Épaulement (shoulder) : céramo-métallique en vestibulaire, tout-céramique.", "كتف (shoulder): الخزف-معدني دهليزياً، كلّ-خزفي.", "Shoulder: metal-ceramic facial, all-ceramic."),
          t("Épaulement biseauté : adaptation métallique marginale (moins esthétique).", "كتف مشطوف: تكيّف معدني هامشي (أقلّ جمالية).", "Shoulder+bevel: metal marginal fit (less aesthetic)."),
          t("Bord en lame/plume : à éviter (adaptation et épaisseur insuffisantes) sauf cas particuliers.", "حافة سكّينية/ريشية: تُتجنّب (تكيّف وسماكة غير كافيين) إلّا حالات خاصّة.", "Knife/feather edge: avoid (poor fit/thickness) except special cases."),
        ],
      },
    ],
    visual: [t("Planche comparative des profils de lignes de finition.", "لوحة مقارنة ملامح خطوط الإنهاء.", "Comparison chart of finish-line profiles.")],
    summary: [t("La ligne de finition doit être nette, continue et adaptée au matériau.", "خطّ الإنهاء يجب أن يكون واضحاً مستمرّاً وملائماً للمادة.", "The finish line must be clear, continuous and material-appropriate.")],
    refs: [REF.shillingburg, REF.rosenstiel],
  }),

  chapter({
    id: "fp-materials",
    group: "materials",
    title: t("5. Matériaux : céramo-métallique, tout-céramique, zircone, disilicate", "٥. المواد: خزف-معدني، كلّ-خزفي، زركونيا، ثنائي سيليكات الليثيوم", "5. Materials: PFM, all-ceramic, zirconia, lithium disilicate"),
    subtitle: t("Choisir le matériau selon esthétique, résistance et localisation.", "اختيار المادة حسب الجماليات والمقاومة والموضع.", "Choose material by aesthetics, strength and location."),
    objectives: [t("Comparer les matériaux et leurs indications.", "مقارنة المواد واستطباباتها.", "Compare materials and their indications.")],
    blocks: [
      {
        heading: t("Panorama des matériaux", "لمحة عن المواد", "Material overview"),
        bullets: [
          t("Céramo-métallique : fiable, polyvalente ; esthétique limitée par l'armature.", "خزف-معدني: موثوق، متعدّد الاستعمال؛ جمالية محدودة بالبنية المعدنية.", "PFM: reliable, versatile; aesthetics limited by the coping."),
          t("Disilicate de lithium : esthétique élevée, antérieur/postérieur unitaire ; collage conseillé.", "ثنائي سيليكات الليثيوم: جمالية عالية، أمامي/خلفي مفرد؛ يُفضّل الإلصاق.", "Lithium disilicate: high aesthetics, anterior/posterior singles; adhesive luting preferred."),
          t("Zircone : haute résistance, monolithique possible ; moins translucide (générations récentes meilleures).", "زركونيا: مقاومة عالية، أحادية الكتلة ممكنة؛ أقلّ شفافية (الأجيال الحديثة أفضل).", "Zirconia: high strength, monolithic option; less translucent (newer generations better)."),
          t("Tout-céramique (feldspathique/vitrocéramique) : esthétique maximale, indications restreintes.", "كلّ-خزفي (فلسباثي/زجاجي): جمالية قصوى، استطبابات محدودة.", "All-ceramic (feldspathic/glass): maximal aesthetics, narrower indications."),
        ],
      },
    ],
    visual: [t("Tableau matériau × résistance × translucidité × mode de scellement.", "جدول مادة × مقاومة × شفافية × طريقة التثبيت.", "Table: material × strength × translucency × luting mode.")],
    summary: [t("Le choix du matériau dicte l'épaisseur, la ligne de finition et le scellement.", "اختيار المادة يحدّد السماكة وخطّ الإنهاء والتثبيت.", "Material choice drives thickness, finish line and cementation.")],
    refs: [REF.rosenstiel],
  }),

  chapter({
    id: "fp-bridges",
    group: "clinical",
    title: t("6. Bridges : conception et piliers", "٦. الجسور: التصميم واختيار الدعائم", "6. Fixed bridges: design & abutments"),
    subtitle: t("Travées, piliers, loi de Ante, connexions.", "الوحدات، الدعائم، قانون Ante، الوصلات.", "Pontics, abutments, Ante's law, connectors."),
    objectives: [t("Concevoir un bridge mécaniquement et biologiquement sain.", "تصميم جسر سليم ميكانيكياً وبيولوجياً.", "Design a mechanically and biologically sound bridge.")],
    blocks: [
      {
        heading: t("Conception", "التصميم", "Design"),
        bullets: [
          t("Loi de Ante : surface radiculaire des piliers ≥ surface des dents remplacées.", "قانون Ante: مساحة جذور الدعائم ≥ مساحة الأسنان المعوّضة.", "Ante's law: abutment root surface ≥ that of replaced teeth."),
          t("Piliers : vitalité, support parodontal, axe d'insertion commun, parallélisme.", "الدعائم: الحيوية، الدعم اللثوي، محور إدخال مشترك، التوازي.", "Abutments: vitality, periodontal support, common path, parallelism."),
          t("Travée (pontic) : design hygiénique (ex. ovoïde), connexions dimensionnées.", "الوحدة المعلّقة (pontic): تصميم صحّي (بيضوي مثلاً)، وصلات مُعايرة.", "Pontic: hygienic design (e.g. ovate), properly sized connectors."),
        ],
      },
    ],
    visual: [t("Schémas des designs de pontiques et des connexions.", "رسوم تصاميم الوحدات المعلّقة والوصلات.", "Pontic designs and connector diagrams.")],
    summary: [t("Un pilier surchargé ou non parallèle compromet tout le bridge.", "دعامة محمّلة زائداً أو غير متوازية تُفسد الجسر كلّه.", "An overloaded or non-parallel abutment dooms the bridge.")],
    refs: [REF.shillingburg, REF.rosenstiel],
  }),

  chapter({
    id: "fp-gingival-impression",
    group: "clinical",
    title: t("7. Gestion gingivale et empreintes", "٧. إدارة اللثة والطبعات", "7. Gingival management & impressions"),
    subtitle: t("Rétraction tissulaire, empreinte conventionnelle et numérique.", "إبعاد الأنسجة، الطبعة التقليدية والرقمية.", "Tissue retraction, conventional and digital impressions."),
    objectives: [
      t("Exposer la ligne de finition et enregistrer une empreinte fidèle.", "كشف خطّ الإنهاء وتسجيل طبعة دقيقة.", "Expose the finish line and record an accurate impression."),
    ],
    blocks: [
      {
        heading: t("Rétraction", "الإبعاد", "Retraction"),
        bullets: [
          t("Cordonnets (simple/double), pâtes de rétraction, respect de l'espace biologique.", "خيوط الإبعاد (مفرد/مزدوج)، معاجين الإبعاد، احترام العرض البيولوجي.", "Retraction cords (single/double), retraction pastes, respect biologic width."),
          t("Hémostase et séchage avant l'empreinte.", "الإرقاء والتجفيف قبل الطبعة.", "Haemostasis and drying before impression."),
        ],
      },
      {
        heading: t("Empreintes", "الطبعات", "Impressions"),
        bullets: [
          t("Conventionnelle : élastomères (silicone d'addition), technique double mélange/wash.", "تقليدية: مرنات (سيليكون إضافي)، تقنية الخلط المزدوج/wash.", "Conventional: elastomers (addition silicone), dual-mix/wash."),
          t("Numérique : scanner intra-oral, gestion des bords, flux CFAO.", "رقمية: ماسح داخل الفم، إدارة الحواف، سير عمل CAD/CAM.", "Digital: intraoral scanner, margin capture, CAD/CAM workflow."),
        ],
      },
    ],
    visual: [t("Photos pose de cordonnet et d'une empreinte lisant la ligne de finition.", "صور وضع الخيط وطبعة تُظهر خطّ الإنهاء.", "Cord-placement photos and a margin-reading impression.")],
    summary: [t("Pas d'empreinte fiable sans ligne de finition visible et sèche.", "لا طبعة موثوقة دون خطّ إنهاء مرئي وجافّ.", "No reliable impression without a visible, dry finish line.")],
    refs: [REF.rosenstiel, REF.wassell],
  }),

  chapter({
    id: "fp-provisionals",
    group: "clinical",
    title: t("8. Restaurations provisoires", "٨. التعويضات المؤقّتة", "8. Provisional restorations"),
    subtitle: t("Protection, fonction et esthétique entre les séances.", "الحماية والوظيفة والجماليات بين الجلسات.", "Protection, function and aesthetics between visits."),
    objectives: [t("Réaliser une provisoire protectrice et bien adaptée.", "إنجاز مؤقّت واقٍ وجيّد التكيّف.", "Make a protective, well-fitting provisional.")],
    blocks: [
      {
        heading: t("Rôles et exécution", "الأدوار والتنفيذ", "Roles & execution"),
        bullets: [
          t("Protéger pulpe et parodonte, maintenir l'espace et l'occlusion, guider les tissus.", "حماية اللبّ واللثة، الحفاظ على الحيّز والإطباق، توجيه الأنسجة.", "Protect pulp/perio, maintain space and occlusion, guide tissues."),
          t("Techniques directe/indirecte (résine) ; marges lisses, contacts corrects.", "تقنيات مباشرة/غير مباشرة (راتنج)؛ حواف ملساء، تماسّات صحيحة.", "Direct/indirect (resin); smooth margins, correct contacts."),
          t("Ciment provisoire (souvent sans eugénol si collage ultérieur).", "إسمنت مؤقّت (غالباً دون أوجينول إن كان الإلصاق لاحقاً).", "Provisional cement (eugenol-free if adhesive luting planned)."),
        ],
      },
    ],
    visual: [t("Photos d'une provisoire bien contournée vs mal adaptée.", "صور لمؤقّت جيّد التحديد مقابل سيّئ التكيّف.", "Well-contoured vs poorly fitting provisional photos.")],
    summary: [t("Une provisoire négligée abîme la gencive et fausse l'empreinte finale.", "المؤقّت المهمل يؤذي اللثة ويُفسد الطبعة النهائية.", "A neglected provisional damages gingiva and the final impression.")],
    refs: [REF.rosenstiel],
  }),

  chapter({
    id: "fp-lab",
    group: "clinical",
    title: t("9. Communication avec le laboratoire", "٩. التواصل مع المخبر", "9. Laboratory communication"),
    subtitle: t("Prescription, teinte, choix du matériau, informations occlusales.", "الوصفة، اللون، اختيار المادة، المعلومات الإطباقية.", "Prescription, shade, material choice, occlusal data."),
    objectives: [t("Transmettre au laboratoire une prescription complète et sans ambiguïté.", "تزويد المخبر بوصفة كاملة لا لبس فيها.", "Give the lab a complete, unambiguous prescription.")],
    blocks: [
      {
        heading: t("Contenu de la prescription", "محتوى الوصفة", "Prescription contents"),
        bullets: [
          t("Dents concernées, matériau, teinte (photos), type de connexion/pontique.", "الأسنان المعنيّة، المادة، اللون (صور)، نوع الوصلة/الوحدة.", "Teeth, material, shade (photos), connector/pontic type."),
          t("Empreintes/scans, enregistrement occlusal, axe, exigences esthétiques.", "الطبعات/المسوحات، التسجيل الإطباقي، المحور، المتطلّبات الجمالية.", "Impressions/scans, occlusal record, axis, aesthetic requirements."),
        ],
      },
    ],
    visual: [t("Fiche de prescription type (à titre pédagogique).", "نموذج وصفة مخبرية (لغرض تعليمي).", "Sample lab prescription sheet (educational).")],
    summary: [t("Le laboratoire ne peut compenser des informations manquantes.", "المخبر لا يعوّض معلومات ناقصة.", "The lab cannot compensate for missing information.")],
    refs: [REF.rosenstiel, REF.wassell],
  }),

  chapter({
    id: "fp-tryin-adjust",
    group: "clinical",
    title: t("10. Essayage, adaptation marginale et occlusion", "١٠. التجربة، التكيّف الهامشي والإطباق", "10. Try-in, marginal fit & occlusion"),
    subtitle: t("Contrôle de l'ajustage avant scellement.", "ضبط التكيّف قبل التثبيت.", "Verifying the fit before cementation."),
    objectives: [t("Évaluer adaptation, contacts proximaux et occlusion.", "تقييم التكيّف والتماسّات الجانبية والإطباق.", "Assess fit, proximal contacts and occlusion.")],
    blocks: [
      {
        heading: t("Contrôles", "الفحوص", "Checks"),
        bullets: [
          t("Insertion complète, hiatus marginal minimal (sonde, radiographie).", "جلوس كامل، فجوة هامشية دنيا (مسبار، أشعة).", "Full seating, minimal marginal gap (probe, radiograph)."),
          t("Points de contact (fil dentaire), occlusion statique et dynamique (papier à articuler).", "نقاط التماسّ (خيط)، إطباق ساكن وديناميكي (ورق الإطباق).", "Contacts (floss), static and dynamic occlusion (articulating paper)."),
          t("Ajustement occlusal progressif puis repolissage/glaçage.", "ضبط إطباقي تدريجي ثمّ إعادة صقل/تزجيج.", "Progressive occlusal adjustment then repolish/glaze."),
        ],
      },
    ],
    visual: [t("Photos de marquage occlusal et radiographie d'adaptation marginale.", "صور تعليم الإطباق وأشعة التكيّف الهامشي.", "Occlusal-marking photos and marginal-fit radiograph.")],
    summary: [t("On ne scelle jamais une restauration dont l'ajustage n'est pas validé.", "لا تثبّت ترميماً لم يُتحقّق من تكيّفه.", "Never cement a restoration whose fit is unverified.")],
    refs: [REF.shillingburg, REF.rosenstiel],
  }),

  chapter({
    id: "fp-cementation",
    group: "clinical",
    title: t("11. Scellement et collage", "١١. التثبيت والإلصاق", "11. Cementation & bonding"),
    subtitle: t("Scellement conventionnel vs collage adhésif, protocoles par matériau.", "التثبيت التقليدي مقابل الإلصاق، بروتوكولات حسب المادة.", "Conventional vs adhesive luting, material-specific protocols."),
    objectives: [t("Choisir le mode de scellement selon le matériau et la rétention.", "اختيار طريقة التثبيت حسب المادة والاحتباس.", "Choose the luting mode by material and retention.")],
    blocks: [
      {
        heading: t("Modes et protocoles", "الطرق والبروتوكولات", "Modes & protocols"),
        bullets: [
          t("Conventionnel (verre ionomère/VIMR) : préparations rétentives, zircone, métal.", "تقليدي (أيونومير زجاجي/معدّل راتنجياً): تحضيرات محتبِسة، زركونيا، معدن.", "Conventional (GI/RMGI): retentive preps, zirconia, metal."),
          t("Adhésif (résine) : disilicate/feldspathique, préparations peu rétentives, esthétique.", "إلصاقي (راتنج): disilicate/فلسباثي، تحضيرات قليلة الاحتباس، الجماليات.", "Adhesive (resin): disilicate/feldspathic, low-retention preps, aesthetics."),
          t("Traitement de surface : mordançage HF + silane (vitrocéramiques) ; sablage + primer MDP (zircone).", "معالجة السطح: حمض الهيدروفلوريك + سيلان (الزجاجيات)؛ سفع + برايمر MDP (زركونيا).", "Surface treatment: HF + silane (glass-ceramics); airborne-particle + MDP primer (zirconia)."),
          t("Isolation et contrôle de l'humidité indispensables au collage.", "العزل وضبط الرطوبة ضروريان للإلصاق.", "Isolation and moisture control are essential for bonding."),
        ],
      },
    ],
    visual: [t("Algorithme de scellement par matériau (conventionnel vs adhésif).", "خوارزمية التثبيت حسب المادة (تقليدي مقابل إلصاقي).", "Luting algorithm by material (conventional vs adhesive).")],
    summary: [t("Le bon protocole dépend du matériau : un mauvais traitement de surface = décollement.", "البروتوكول الصحيح يعتمد على المادة: معالجة سطح خاطئة = انفصال.", "The right protocol depends on the material: wrong surface prep = debond.")],
    refs: [REF.rosenstiel],
  }),

  chapter({
    id: "fp-followup",
    group: "clinical",
    title: t("12. Suivi post-opératoire", "١٢. المتابعة بعد العلاج", "12. Post-operative follow-up"),
    subtitle: t("Maintenance et surveillance à long terme.", "الصيانة والمراقبة بعيدة المدى.", "Maintenance and long-term monitoring."),
    objectives: [t("Organiser le suivi et l'hygiène des restaurations fixes.", "تنظيم المتابعة ونظافة التعويضات الثابتة.", "Organise follow-up and hygiene of fixed restorations.")],
    blocks: [
      {
        heading: t("Surveillance", "المراقبة", "Monitoring"),
        bullets: [
          t("Contrôle occlusion, marges, santé parodontale, sensibilité, intégrité.", "فحص الإطباق، الحواف، صحّة اللثة، الحساسية، السلامة.", "Check occlusion, margins, perio health, sensitivity, integrity."),
          t("Hygiène spécifique (brossettes, fil, superfloss sous les pontiques).", "نظافة خاصّة (فرشاة بينية، خيط، superfloss تحت الوحدات).", "Specific hygiene (interdental brushes, floss, superfloss under pontics)."),
        ],
      },
    ],
    visual: [t("Check-list de rappel de suivi prothétique.", "قائمة تذكير بمتابعة التعويضات.", "Prosthetic recall checklist.")],
    summary: [t("La longévité dépend autant de la maintenance que de la réalisation.", "طول العمر يعتمد على الصيانة بقدر التنفيذ.", "Longevity depends on maintenance as much as fabrication.")],
    refs: [REF.rosenstiel],
  }),

  chapter({
    id: "fp-failures",
    group: "failures",
    title: t("13. Échecs et complications", "١٣. الإخفاقات والمضاعفات", "13. Failures & complications"),
    subtitle: t("Perte de rétention, fractures, défauts marginaux, complications biologiques, occlusion.", "فقد الاحتباس، الكسور، عيوب الحواف، مضاعفات بيولوجية، الإطباق.", "Loss of retention, fractures, marginal defects, biological, occlusal."),
    objectives: [t("Identifier la cause d'un échec et le gérer.", "تحديد سبب الإخفاق وإدارته.", "Identify the cause of a failure and manage it.")],
    blocks: [
      {
        heading: t("Causes et gestion", "الأسباب والإدارة", "Causes & management"),
        bullets: [
          t("Perte de rétention : dépouille excessive, scellement inadéquat → recoller/retailler.", "فقد الاحتباس: تقارب مفرط، تثبيت غير كافٍ ← إعادة لصق/تحضير.", "Loss of retention: excessive taper, poor luting → re-cement/re-prepare."),
          t("Fracture (céramique/connexion) : surcharge occlusale, épaisseur insuffisante.", "كسر (خزف/وصلة): حمل إطباقي زائد، سماكة غير كافية.", "Fracture (ceramic/connector): occlusal overload, thin material."),
          t("Défaut marginal → carie secondaire, infiltration ; complications biologiques (parodonte, pulpe).", "عيب هامشي ← تسوّس ثانوي، تسرّب؛ مضاعفات بيولوجية (لثة، لبّ).", "Marginal defect → secondary caries, leakage; biological complications."),
          t("Problèmes occlusaux : interférences, usure antagoniste, douleurs.", "مشاكل إطباقية: تداخلات، تآكل مقابل، آلام.", "Occlusal problems: interferences, antagonist wear, pain."),
        ],
      },
    ],
    visual: [t("Photos/radiographies de chaque type d'échec avec légende explicative.", "صور/أشعة لكلّ نوع إخفاق مع تعليق توضيحي.", "Photos/radiographs of each failure type with captions.")],
    summary: [t("La plupart des échecs remontent à une faute de conception ou de préparation.", "معظم الإخفاقات تعود لخطأ في التصميم أو التحضير.", "Most failures trace back to a design or preparation error.")],
    refs: [REF.shillingburg, REF.rosenstiel],
  }),

  /* --------------------------- Preparation guides --------------------------- */
  prepGuide(
    "fp-prep-anterior",
    t("Couronne antérieure", "تاج أمامي", "Anterior crown"),
    t("Préparation d'une couronne sur dent antérieure (esthétique).", "تحضير تاج على سنّ أمامي (جمالي).", "Anterior crown preparation (aesthetic)."),
    {
      sequence: [
        t("Rainures d'orientation incisales et vestibulaires (2 plans).", "أخاديد توجيه قاطعة ودهليزية (مستويان).", "Incisal and facial orientation grooves (two planes)."),
        t("Réduction incisale puis vestibulaire en deux plans.", "برد قاطع ثمّ دهليزي بمستويين.", "Incisal then facial reduction in two planes."),
        t("Réduction linguale (concavité cingulaire) et axiale.", "برد لساني (تقعّر الحديبة) ومحوري.", "Lingual (cingulum concavity) and axial reduction."),
        t("Ligne de finition et finition.", "خطّ الإنهاء والإنهاء.", "Finish line and finishing."),
      ],
      reduction: [
        t("Incisal : 1,5–2,0 mm. Vestibulaire : 1,0–1,5 mm (céramique).", "قاطع: ١٫٥–٢٫٠ مم. دهليزي: ١٫٠–١٫٥ مم (خزف).", "Incisal: 1.5–2.0 mm. Facial: 1.0–1.5 mm (ceramic)."),
        t("Lingual : ~1,0 mm (fonctionnel selon l'occlusion).", "لساني: ~١٫٠ مم (وظيفي حسب الإطباق).", "Lingual: ~1.0 mm (functional, per occlusion)."),
      ],
      finish: t("Épaulement ou congé large selon le matériau tout-céramique.", "كتف أو مقعّرة واسعة حسب المادة الكلّ-خزفية.", "Shoulder or heavy chamfer depending on the all-ceramic material."),
      considerations: [
        t("Réduction vestibulaire en deux plans pour respecter l'anatomie et l'esthétique.", "برد دهليزي بمستويين لاحترام التشريح والجماليات.", "Two-plane facial reduction for anatomy and aesthetics."),
        t("Préserver le maximum de structure linguale pour la rétention.", "حفظ أكبر قدر من البنية اللسانية للاحتباس.", "Preserve lingual structure for retention."),
      ],
      mistakes: [
        t("Sous-réduction vestibulaire → couronne opaque/surcontournée.", "برد دهليزي ناقص ← تاج معتم/زائد التحدّب.", "Facial under-reduction → opaque/over-contoured crown."),
        t("Réduction incisale insuffisante → fracture de la céramique.", "برد قاطع غير كافٍ ← كسر الخزف.", "Insufficient incisal reduction → ceramic fracture."),
      ],
      check: [
        t("Dépouille contrôlée, ligne de finition continue, aucun angle vif.", "تقارب مضبوط، خطّ إنهاء مستمرّ، لا زوايا حادّة.", "Controlled taper, continuous finish line, no sharp angles."),
      ],
    },
  ),
  prepGuide(
    "fp-prep-posterior",
    t("Couronne postérieure", "تاج خلفي", "Posterior crown"),
    t("Préparation d'une couronne sur molaire/prémolaire.", "تحضير تاج على رحى/ضاحك.", "Posterior (molar/premolar) crown preparation."),
    {
      sequence: [
        t("Rainures occlusales suivant l'anatomie cuspidienne.", "أخاديد إطباقية تتبع تشريح الحدبات.", "Occlusal grooves following cuspal anatomy."),
        t("Réduction occlusale avec bisel fonctionnel sur la cuspide porteuse.", "برد إطباقي مع شطف وظيفي على الحدبة الحاملة.", "Occlusal reduction with a functional cusp bevel."),
        t("Réduction axiale et dépouille.", "برد محوري وتقارب.", "Axial reduction and taper."),
        t("Ligne de finition, arrondi des angles, finition.", "خطّ الإنهاء، تدوير الزوايا، الإنهاء.", "Finish line, round angles, finishing."),
      ],
      reduction: [
        t("Occlusal : 1,0–1,5 mm (selon matériau), biseau sur cuspide d'appui.", "إطباقي: ١٫٠–١٫٥ مم (حسب المادة)، شطف على حدبة الدعم.", "Occlusal: 1.0–1.5 mm (by material), functional cusp bevel."),
        t("Axial : dépouille 6–10°, hauteur suffisante pour la résistance.", "محوري: تقارب ٦–١٠°، ارتفاع كافٍ للمقاومة.", "Axial: 6–10° taper, adequate height for resistance."),
      ],
      finish: t("Congé pour couronne coulée/zircone ; épaulement/congé large pour céramique.", "مقعّرة للمصبوب/الزركونيا؛ كتف/مقعّرة واسعة للخزف.", "Chamfer for cast/zirconia; shoulder/heavy chamfer for ceramic."),
      considerations: [
        t("Conserver la morphologie occlusale pour guider la réduction.", "حفظ المورفولوجيا الإطباقية لتوجيه البرد.", "Preserve occlusal morphology to guide reduction."),
        t("Hauteur de préparation courte → ajouter rainures/boîtes de rétention.", "ارتفاع تحضير قصير ← إضافة أخاديد/صناديق احتباس.", "Short prep height → add retention grooves/boxes."),
      ],
      mistakes: [
        t("Réduction occlusale plate (pas de biseau) → perforation ou sous-épaisseur.", "برد إطباقي مسطّح (دون شطف) ← انثقاب أو نقص سماكة.", "Flat occlusal reduction (no bevel) → perforation or thin material."),
      ],
      check: [t("Espace occlusal vérifié en occlusion statique et dynamique.", "التحقّق من الحيّز الإطباقي ساكناً وديناميكياً.", "Occlusal clearance verified statically and dynamically.")],
    },
  ),
  prepGuide(
    "fp-prep-full-metal",
    t("Couronne métallique coulée", "تاج معدني مصبوب", "Full metal crown"),
    t("La plus économe en tissu ; postérieur non esthétique.", "الأكثر حفظاً للنسيج؛ خلفي غير جمالي.", "Most tissue-conserving; non-aesthetic posterior."),
    {
      sequence: [
        t("Réduction occlusale et axiale minimales.", "برد إطباقي ومحوري أدنى.", "Minimal occlusal and axial reduction."),
        t("Congé périphérique net.", "مقعّرة محيطية واضحة.", "Clear peripheral chamfer."),
      ],
      reduction: [
        t("Occlusal : 1,0–1,5 mm. Axial : 0,5 mm (congé).", "إطباقي: ١٫٠–١٫٥ مم. محوري: ٠٫٥ مم (مقعّرة).", "Occlusal: 1.0–1.5 mm. Axial: 0.5 mm (chamfer)."),
      ],
      finish: t("Congé (chamfer), adapté aux couronnes coulées.", "مقعّرة (chamfer)، ملائمة للتيجان المصبوبة.", "Chamfer, suited to cast crowns."),
      considerations: [t("Idéale quand l'espace est réduit et l'esthétique non prioritaire.", "مثالية عند قلّة الحيّز وعدم أولوية الجماليات.", "Ideal with limited space and low aesthetic demand.")],
      mistakes: [t("Dépouille excessive par recherche de parallélisme.", "تقارب مفرط سعياً للتوازي.", "Excessive taper chasing parallelism.")],
      check: [t("Congé continu, dépouille correcte, pas de contre-dépouille.", "مقعّرة مستمرّة، تقارب صحيح، دون ميل عكسي.", "Continuous chamfer, correct taper, no undercuts.")],
    },
  ),
  prepGuide(
    "fp-prep-pfm",
    t("Couronne céramo-métallique", "تاج خزف-معدني", "Metal-ceramic crown"),
    t("Armature métallique + céramique cosmétique.", "بنية معدنية + خزف تجميلي.", "Metal coping + cosmetic porcelain."),
    {
      sequence: [
        t("Réduction occlusale/incisale ; réduction vestibulaire plus importante (porcelaine).", "برد إطباقي/قاطع؛ برد دهليزي أكبر (خزف).", "Occlusal/incisal reduction; greater facial reduction (porcelain)."),
        t("Épaulement vestibulaire, congé en lingual (métal).", "كتف دهليزي، مقعّرة لسانية (معدن).", "Facial shoulder, lingual chamfer (metal)."),
      ],
      reduction: [
        t("Occlusal/incisal : 1,5–2,0 mm. Vestibulaire (porcelaine) : 1,2–1,5 mm.", "إطباقي/قاطع: ١٫٥–٢٫٠ مم. دهليزي (خزف): ١٫٢–١٫٥ مم.", "Occlusal/incisal: 1.5–2.0 mm. Facial (porcelain): 1.2–1.5 mm."),
        t("Lingual/métal : ~0,5 mm (congé).", "لساني/معدن: ~٠٫٥ مم (مقعّرة).", "Lingual/metal: ~0.5 mm (chamfer)."),
      ],
      finish: t("Épaulement (ou épaulement biseauté) en vestibulaire ; congé en lingual.", "كتف (أو كتف مشطوف) دهليزياً؛ مقعّرة لسانياً.", "Shoulder (or shoulder+bevel) facially; chamfer lingually."),
      considerations: [t("Épaisseur suffisante pour masquer le métal et obtenir l'esthétique.", "سماكة كافية لإخفاء المعدن وتحقيق الجماليات.", "Enough thickness to mask metal and achieve aesthetics.")],
      mistakes: [t("Épaulement vestibulaire insuffisant → liseré métallique visible.", "كتف دهليزي غير كافٍ ← شريط معدني ظاهر.", "Thin facial shoulder → visible metal margin.")],
      check: [t("Transition métal-céramique hors des zones de contrainte.", "انتقال المعدن-الخزف خارج مناطق الإجهاد.", "Metal-ceramic junction away from stress areas.")],
    },
  ),
  prepGuide(
    "fp-prep-zirconia",
    t("Couronne zircone", "تاج زركونيا", "Zirconia crown"),
    t("Haute résistance, préparation plus économe.", "مقاومة عالية، تحضير أكثر حفظاً.", "High strength, more conservative preparation."),
    {
      sequence: [
        t("Réduction occlusale/axiale modérée, congé périphérique.", "برد إطباقي/محوري معتدل، مقعّرة محيطية.", "Moderate occlusal/axial reduction, peripheral chamfer."),
      ],
      reduction: [
        t("Occlusal : 1,0–1,5 mm. Axial : 0,5–1,0 mm (monolithique vs stratifiée).", "إطباقي: ١٫٠–١٫٥ مم. محوري: ٠٫٥–١٫٠ مم (أحادية مقابل مطبّقة).", "Occlusal: 1.0–1.5 mm. Axial: 0.5–1.0 mm (monolithic vs layered)."),
      ],
      finish: t("Congé (chamfer) ; suivre les recommandations du fabricant.", "مقعّرة (chamfer)؛ اتّباع توصيات المصنّع.", "Chamfer; follow the manufacturer's recommendations."),
      considerations: [t("Scellement conventionnel possible si rétention ; sinon collage (sablage + MDP).", "تثبيت تقليدي ممكن مع الاحتباس؛ وإلّا إلصاق (سفع + MDP).", "Conventional luting if retentive; else adhesive (airborne + MDP).")],
      mistakes: [t("Angles vifs → concentration de contraintes.", "زوايا حادّة ← تركّز الإجهاد.", "Sharp angles → stress concentration.")],
      check: [t("Épaisseur minimale respectée, angles arrondis.", "احترام السماكة الدنيا، زوايا مدوّرة.", "Minimum thickness respected, rounded angles.")],
    },
  ),
  prepGuide(
    "fp-prep-lithium",
    t("Couronne disilicate de lithium", "تاج ثنائي سيليكات الليثيوم", "Lithium disilicate crown"),
    t("Esthétique élevée ; collage recommandé.", "جمالية عالية؛ يُفضّل الإلصاق.", "High aesthetics; adhesive luting preferred."),
    {
      sequence: [
        t("Réduction régulière, angles internes arrondis, congé large/épaulement.", "برد منتظم، زوايا داخلية مدوّرة، مقعّرة واسعة/كتف.", "Even reduction, rounded internal angles, heavy chamfer/shoulder."),
      ],
      reduction: [
        t("Occlusal : ~1,5 mm. Axial : 1,0–1,5 mm.", "إطباقي: ~١٫٥ مم. محوري: ١٫٠–١٫٥ مم.", "Occlusal: ~1.5 mm. Axial: 1.0–1.5 mm."),
      ],
      finish: t("Congé large ou épaulement arrondi ; éviter les bords fins.", "مقعّرة واسعة أو كتف مدوّر؛ تجنّب الحواف الرقيقة.", "Heavy chamfer or rounded shoulder; avoid thin margins."),
      considerations: [t("Collage adhésif (mordançage HF + silane) pour la résistance.", "إلصاق (حمض الهيدروفلوريك + سيلان) للمقاومة.", "Adhesive bonding (HF etch + silane) for strength.")],
      mistakes: [t("Épaisseur insuffisante → fracture ; scellement non adhésif mal indiqué.", "سماكة غير كافية ← كسر؛ تثبيت غير إلصاقي في غير محلّه.", "Thin material → fracture; non-adhesive luting when ill-indicated.")],
      check: [t("Réduction homogène vérifiée avec une clé en silicone.", "برد متجانس يُتحقّق منه بمفتاح سيليكوني.", "Even reduction verified with a silicone index.")],
    },
  ),
  prepGuide(
    "fp-prep-inlay-onlay",
    t("Inlay / Onlay / Overlay", "حشوة داخلية/خارجية/تغطية", "Inlay / Onlay / Overlay"),
    t("Restaurations partielles collées, économes en tissu.", "ترميمات جزئية ملصقة، حافظة للنسيج.", "Partial bonded restorations, tissue-conserving."),
    {
      sequence: [
        t("Cavité aux parois légèrement divergentes, angles internes arrondis.", "تجويف بجدران متباعدة قليلاً، زوايا داخلية مدوّرة.", "Cavity with slightly divergent walls, rounded internal angles."),
        t("Onlay/overlay : recouvrement cuspidien si cuspides fragilisées.", "onlay/overlay: تغطية الحدبات إن ضعفت.", "Onlay/overlay: cuspal coverage if cusps are weakened."),
      ],
      reduction: [
        t("Recouvrement occlusal : ~1,5–2,0 mm sur cuspides recouvertes.", "تغطية إطباقية: ~١٫٥–٢٫٠ مم على الحدبات المغطّاة.", "Occlusal coverage: ~1.5–2.0 mm on covered cusps."),
      ],
      finish: t("Limites nettes, pas de bord en lame ; marges accessibles au collage.", "حدود واضحة، دون حافة سكّينية؛ حواف متاحة للإلصاق.", "Clear margins, no knife edge; margins accessible for bonding."),
      considerations: [t("Pas de contre-dépouille ; isolation pour le collage.", "دون ميل عكسي؛ عزل للإلصاق.", "No undercuts; isolation for bonding.")],
      mistakes: [t("Conserver des cuspides non soutenues → fracture ultérieure.", "إبقاء حدبات غير مدعومة ← كسر لاحق.", "Leaving unsupported cusps → later fracture.")],
      check: [t("Parois lisses, marges continues, espace de collage adéquat.", "جدران ملساء، حواف مستمرّة، حيّز إلصاق كافٍ.", "Smooth walls, continuous margins, adequate bonding space.")],
    },
  ),
  prepGuide(
    "fp-prep-bridge",
    t("Bridge dento-porté", "جسر مدعوم بالأسنان", "Tooth-supported bridge"),
    t("Préparation des piliers avec axe d'insertion commun.", "تحضير الدعائم بمحور إدخال مشترك.", "Abutment preparation with a common path of insertion."),
    {
      sequence: [
        t("Préparer chaque pilier selon son type de couronne.", "تحضير كلّ دعامة حسب نوع تاجها.", "Prepare each abutment per its crown type."),
        t("Vérifier le parallélisme et l'axe d'insertion commun.", "التحقّق من التوازي ومحور الإدخال المشترك.", "Verify parallelism and a common path of insertion."),
      ],
      reduction: [
        t("Comme les couronnes correspondantes, avec dépouille coordonnée entre piliers.", "كالتيجان المقابلة، مع تقارب منسّق بين الدعائم.", "As for the matching crowns, with taper coordinated across abutments."),
      ],
      finish: t("Ligne de finition cohérente sur tous les piliers.", "خطّ إنهاء متّسق على كلّ الدعائم.", "Consistent finish line on all abutments."),
      considerations: [
        t("Axe d'insertion commun impératif ; sinon le bridge ne s'insère pas.", "محور إدخال مشترك ضروري؛ وإلّا لا يدخل الجسر.", "A common path is mandatory; otherwise the bridge won't seat."),
        t("Connexions et pontique dimensionnés pour résister aux forces.", "وصلات ووحدة مُعايرة لتحمّل القوى.", "Connectors and pontic sized to resist forces."),
      ],
      mistakes: [t("Préparer les piliers indépendamment sans contrôler le parallélisme.", "تحضير الدعائم منفصلة دون ضبط التوازي.", "Preparing abutments independently without checking parallelism.")],
      check: [t("Insertion d'essai validée (clé/provisoire), marges continues.", "التحقّق من الإدخال التجريبي (مفتاح/مؤقّت)، حواف مستمرّة.", "Trial insertion verified (index/provisional), continuous margins.")],
    },
  ),
];

export const FIXED_PROSTHO: AcademyModule = {
  key: "fixed-prostho",
  name: { fr: "Prothèse fixée (cursus)", ar: "التعويضات الثابتة (منهج)", en: "Fixed prosthodontics (curriculum)" },
  blurb: {
    fr: "Cursus structuré : fondamentaux, matériaux, étapes cliniques, échecs et guides pratiques de préparation.",
    ar: "منهج منظّم: الأساسيات، المواد، الخطوات السريرية، الإخفاقات، وأدلّة التحضير العملية.",
    en: "Structured curriculum: foundations, materials, clinical steps, failures and practical preparation guides.",
  },
  groups: [
    { key: "foundations", label: { fr: "Fondamentaux", ar: "الأساسيات", en: "Foundations" } },
    { key: "preparation", label: { fr: "Préparation", ar: "التحضير", en: "Preparation" } },
    { key: "materials", label: { fr: "Matériaux", ar: "المواد", en: "Materials" } },
    { key: "clinical", label: { fr: "Étapes cliniques", ar: "الخطوات السريرية", en: "Clinical steps" } },
    { key: "failures", label: { fr: "Échecs", ar: "الإخفاقات", en: "Failures" } },
    { key: "guides", label: { fr: "Guides pratiques", ar: "أدلّة عملية", en: "Practical guides" } },
  ],
  entries: CHAPTERS,
};
