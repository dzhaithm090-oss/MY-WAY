import type { AcademyModule, Entry, Tri, Block } from "./types";

/* ------------------------------ radiology ------------------------------ */

function entry(id: string, group: string, title: Tri, subtitle: Tri, blocks: Block[], references?: string[]): Entry {
  return { id, group, title, subtitle, blocks, references };
}

const RB = {
  what: { fr: "Description", ar: "الوصف", en: "Description" },
  indic: { fr: "Indications", ar: "الاستطبابات", en: "Indications" },
  read: { fr: "Lecture / interprétation", ar: "القراءة / التفسير", en: "Reading / interpretation" },
  pitfalls: { fr: "Pièges d'interprétation", ar: "مزالق التفسير", en: "Interpretation pitfalls" },
} satisfies Record<string, Tri>;

const RADIO: Entry[] = [
  entry("rad-retro", "intraoral", { fr: "Radiographie rétro-alvéolaire", ar: "الصورة الذروية (داخل الفم)", en: "Periapical radiograph" },
    { fr: "Vue détaillée d'une à trois dents et de leur région apicale.", ar: "رؤية تفصيلية لسنّ إلى ثلاثة ومنطقتها الذروية.", en: "Detailed view of 1–3 teeth and their apical region." },
    [
      { heading: RB.indic, bullets: [{ fr: "Lésions péri-apicales, endodontie, traumatismes.", ar: "آفات حول الذروة، اللبّية، الرضوض.", en: "Peri-apical lesions, endodontics, trauma." }] },
      { heading: RB.read, bullets: [
        { fr: "Évaluer couronne, racine, espace desmodontal, lamina dura, os péri-apical.", ar: "تقييم التاج والجذر والمسافة الرباطية والصفيحة القاسية والعظم حول الذروة.", en: "Assess crown, root, PDL space, lamina dura, peri-apical bone." },
        { fr: "Technique des plans parallèles pour limiter la déformation.", ar: "تقنية الأشعة المتوازية لتقليل التشوّه.", en: "Paralleling technique reduces distortion." },
      ] },
      { heading: RB.pitfalls, bullets: [{ fr: "Superpositions, élongation/raccourcissement par mauvaise angulation.", ar: "تراكبات، استطالة/تقصير بسبب الزاوية الخاطئة.", en: "Overlap, elongation/foreshortening from poor angulation." }] },
    ],
    ["White & Pharoah, Oral Radiology"]),
  entry("rad-bitewing", "intraoral", { fr: "Bitewing (rétro-coronaire)", ar: "صورة العضّة", en: "Bitewing radiograph" },
    { fr: "Couronnes des dents maxillaires et mandibulaires sur un même cliché.", ar: "تيجان أسنان الفكّين في صورة واحدة.", en: "Maxillary and mandibular crowns on one image." },
    [
      { heading: RB.indic, bullets: [{ fr: "Caries proximales, crêtes osseuses, débords de restaurations.", ar: "النخور الملاصقة، قمم العظم، زوائد الترميمات.", en: "Proximal caries, bone crests, restoration overhangs." }] },
      { heading: RB.read, bullets: [{ fr: "Zones radioclaires proximales sous le point de contact.", ar: "مناطق شفيفة ملاصقة تحت نقطة التماس.", en: "Proximal radiolucencies below the contact point." }] },
      { heading: RB.pitfalls, bullets: [{ fr: "Confusion avec l'image en « cupule » cervicale (burnout).", ar: "الخلط مع صورة الـ«cervical burnout» العنقية.", en: "Confusion with cervical burnout." }] },
    ],
    ["White & Pharoah, Oral Radiology"]),
  entry("rad-pano", "extraoral", { fr: "Radiographie panoramique", ar: "الصورة البانورامية", en: "Panoramic radiograph" },
    { fr: "Vue d'ensemble des arcades, sinus, ATM et structures osseuses.", ar: "رؤية شاملة للأقواس والجيوب والمفصل والبنى العظمية.", en: "Overview of arches, sinuses, TMJ and bony structures." },
    [
      { heading: RB.indic, bullets: [{ fr: "Bilan global, dents incluses, kystes, traumatologie, pré-implantaire initial.", ar: "تقييم شامل، أسنان منطمرة، أكياس، رضوض، تقييم زرعي أوّلي.", en: "General survey, impactions, cysts, trauma, initial implant assessment." }] },
      { heading: RB.read, bullets: [{ fr: "Analyse systématique par secteurs ; attention aux images fantômes.", ar: "تحليل منهجي بالقطاعات؛ الانتباه للصور الشبحية.", en: "Systematic sector analysis; beware ghost images." }] },
      { heading: RB.pitfalls, bullets: [{ fr: "Distorsion, superpositions, faible résolution pour les caries débutantes.", ar: "تشوّه، تراكبات، دقّة ضعيفة للنخور المبكّرة.", en: "Distortion, overlap, poor resolution for early caries." }] },
    ],
    ["White & Pharoah, Oral Radiology"]),
  entry("rad-cbct", "extraoral", { fr: "CBCT (cone beam)", ar: "التصوير المقطعي المخروطي (CBCT)", en: "CBCT (cone beam)" },
    { fr: "Imagerie 3D à faisceau conique, reconstructions multiplanaires.", ar: "تصوير ثلاثي الأبعاد بحزمة مخروطية وإعادة بناء متعدّد المستويات.", en: "3-D cone-beam imaging with multiplanar reconstruction." },
    [
      { heading: RB.indic, bullets: [{ fr: "Implants, dents incluses, lésions, endodontie complexe.", ar: "الزرعات، المنطمرة، الآفات، اللبّية المعقّدة.", en: "Implants, impactions, lesions, complex endodontics." }] },
      { heading: RB.read, bullets: [{ fr: "Mesures osseuses, rapport au nerf/sinus en trois plans.", ar: "قياسات العظم وعلاقته بالعصب/الجيب في ثلاثة مستويات.", en: "Bone measurements, nerve/sinus relationship in three planes." }] },
      { heading: RB.pitfalls, bullets: [{ fr: "Dose plus élevée : justifier (ALARA) ; artefacts métalliques.", ar: "جرعة أعلى: يجب التبرير (ALARA)؛ وتشويش معدني.", en: "Higher dose: justify (ALARA); metal artifacts." }] },
    ],
    ["White & Pharoah, Oral Radiology"]),
  entry("rad-anatomy", "interpretation", { fr: "Anatomie radiographique normale", ar: "التشريح الشعاعي الطبيعي", en: "Normal radiographic anatomy" },
    { fr: "Repères à connaître avant d'identifier une pathologie.", ar: "معالم يجب معرفتها قبل تمييز الأمراض.", en: "Landmarks to know before identifying pathology." },
    [
      { heading: RB.read, bullets: [
        { fr: "Lamina dura, espace desmodontal, canal mandibulaire, sinus maxillaire, foramen mentonnier.", ar: "الصفيحة القاسية، المسافة الرباطية، القناة الفكّية، الجيب الفكّي، الثقبة الذقنية.", en: "Lamina dura, PDL space, mandibular canal, maxillary sinus, mental foramen." },
        { fr: "Distinguer radioclair (os/vide) et radio-opaque (dent/os dense).", ar: "التمييز بين الشفيف (عظم/فراغ) والظليل (سنّ/عظم كثيف).", en: "Distinguish radiolucent (bone/air) from radiopaque (tooth/dense bone)." },
      ] },
    ],
    ["White & Pharoah, Oral Radiology"]),
  entry("rad-signs", "interpretation", { fr: "Signes radiographiques des pathologies", ar: "العلامات الشعاعية للأمراض", en: "Radiographic signs of pathology" },
    { fr: "Lecture des images de caries, de lésions péri-apicales et osseuses.", ar: "قراءة صور النخور والآفات حول الذروة والعظمية.", en: "Reading caries, peri-apical and bony lesion images." },
    [
      { heading: RB.read, bullets: [
        { fr: "Carie : radioclarté qui débute à l'émail puis progresse.", ar: "النخر: شفافية تبدأ في المينا ثمّ تتقدّم.", en: "Caries: radiolucency starting in enamel then progressing." },
        { fr: "Parodontite apicale : élargissement desmodontal / lésion péri-apicale.", ar: "التهاب حول الذروة: اتّساع رباطي/آفة حول ذروية.", en: "Apical periodontitis: PDL widening / peri-apical lesion." },
        { fr: "Perte osseuse parodontale : horizontale vs verticale.", ar: "فقد عظم لثوي: أفقي مقابل عمودي.", en: "Periodontal bone loss: horizontal vs vertical." },
      ] },
      { heading: RB.pitfalls, bullets: [{ fr: "Toujours corréler à la clinique ; une image n'est pas un diagnostic isolé.", ar: "دائماً الربط بالسريري؛ الصورة ليست تشخيصاً منعزلاً.", en: "Always correlate clinically; an image alone is not a diagnosis." }] },
    ],
    ["White & Pharoah, Oral Radiology"]),
];

export const RADIOLOGY: AcademyModule = {
  key: "radiology",
  name: { fr: "Radiologie & interprétation", ar: "الأشعة والتفسير", en: "Radiology & interpretation" },
  blurb: { fr: "Types de clichés, anatomie et signes, avec pièges d'interprétation.", ar: "أنواع الصور والتشريح والعلامات مع مزالق التفسير.", en: "Image types, anatomy and signs, with interpretation pitfalls." },
  groups: [
    { key: "intraoral", label: { fr: "Intra-oral", ar: "داخل الفم", en: "Intra-oral" } },
    { key: "extraoral", label: { fr: "Extra-oral", ar: "خارج الفم", en: "Extra-oral" } },
    { key: "interpretation", label: { fr: "Interprétation", ar: "التفسير", en: "Interpretation" } },
  ],
  entries: RADIO,
};

/* ------------------------------- library ------------------------------- */

const LIBRARY_E: Entry[] = [
  entry("lib-fiche-endo", "sheet", { fr: "Fiche de révision — Endodontie", ar: "بطاقة مراجعة — اللبّية", en: "Revision sheet — Endodontics" },
    { fr: "Points-clés pour réviser rapidement.", ar: "نقاط أساسية للمراجعة السريعة.", en: "Key points for quick review." },
    [
      { heading: { fr: "À retenir", ar: "للحفظ", en: "Key points" }, bullets: [
        { fr: "Diagnostic pulpaire/péri-apical précis avant tout traitement.", ar: "تشخيص لبّي/حول-ذروي دقيق قبل العلاج.", en: "Accurate pulpal/peri-apical diagnosis before treatment." },
        { fr: "Triade : mise en forme, désinfection, obturation étanche.", ar: "ثلاثية: التشكيل، التطهير، الحشو المحكم.", en: "Triad: shaping, disinfection, sealed obturation." },
        { fr: "Restauration coronaire étanche = facteur de succès majeur.", ar: "الترميم التاجي المحكم = عامل نجاح رئيس.", en: "Sealed coronal restoration = major success factor." },
      ] },
    ],
    ["Cohen's Pathways of the Pulp"]),
  entry("lib-table-mater", "table", { fr: "Tableau comparatif — Matériaux de restauration", ar: "جدول مقارنة — مواد الترميم", en: "Comparative table — Restorative materials" },
    { fr: "Composite vs CVI vs amalgame.", ar: "كمبوزيت مقابل GIC مقابل الملغم.", en: "Composite vs GIC vs amalgam." },
    [
      { heading: { fr: "Comparaison", ar: "المقارنة", en: "Comparison" }, bullets: [
        { fr: "Composite : esthétique+, adhésif, sensible à la technique.", ar: "الكمبوزيت: جمالي+، لاصق، حسّاس للتقنية.", en: "Composite: esthetic+, adhesive, technique-sensitive." },
        { fr: "CVI : fluor, adhésion chimique, mécanique−, esthétique−.", ar: "GIC: فلورايد، التصاق كيميائي، ميكانيكا−، جمالية−.", en: "GIC: fluoride, chemical adhesion, mechanics−, esthetics−." },
        { fr: "Amalgame : résistance+, durabilité, non adhésif, esthétique−.", ar: "الملغم: متانة+، دوام، غير لاصق، جمالية−.", en: "Amalgam: strength+, durable, non-adhesive, esthetics−." },
      ] },
    ],
    ["Summitt's Fundamentals of Operative Dentistry"]),
  entry("lib-table-prothese", "table", { fr: "Tableau comparatif — Couronne / facette / inlay", ar: "جدول مقارنة — تاج/قشرة/حشوة", en: "Comparative table — Crown / veneer / inlay" },
    { fr: "Choix selon la perte de substance.", ar: "الاختيار حسب فقد النسيج.", en: "Choice by amount of tissue loss." },
    [
      { heading: { fr: "Comparaison", ar: "المقارنة", en: "Comparison" }, bullets: [
        { fr: "Facette : face vestibulaire, très conservatrice, esthétique.", ar: "القشرة: السطح الدهليزي، محافظة جداً، جمالية.", en: "Veneer: facial surface, very conservative, esthetic." },
        { fr: "Inlay/onlay : restauration partielle collée, préserve les cuspides.", ar: "الحشوة الداخلية/الخارجية: ترميم جزئي ملصوق يحافظ على الحدبات.", en: "Inlay/onlay: bonded partial restoration, preserves cusps." },
        { fr: "Couronne : recouvrement total, délabrement important.", ar: "التاج: تغطية كاملة، تخرّب كبير.", en: "Crown: full coverage, major breakdown." },
      ] },
    ],
    ["Rosenstiel, Contemporary Fixed Prosthodontics"]),
  entry("lib-glossaire", "glossary", { fr: "Terminologie dentaire essentielle", ar: "المصطلحات السنّية الأساسية", en: "Essential dental terminology" },
    { fr: "Définitions utiles au quotidien.", ar: "تعريفات مفيدة يومياً.", en: "Useful everyday definitions." },
    [
      { heading: { fr: "Définitions", ar: "التعريفات", en: "Definitions" }, bullets: [
        { fr: "Occlusion : rapport de contact entre les arcades.", ar: "الإطباق: علاقة التماس بين الأقواس.", en: "Occlusion: contact relationship between the arches." },
        { fr: "Récession : migration apicale de la gencive marginale.", ar: "الانحسار: هجرة اللثة الحافّية نحو الذروة.", en: "Recession: apical migration of the marginal gingiva." },
        { fr: "Pulpite : inflammation du tissu pulpaire.", ar: "التهاب اللبّ: التهاب النسيج اللبّي.", en: "Pulpitis: inflammation of the pulp tissue." },
        { fr: "Édentement : absence d'une ou plusieurs dents.", ar: "الدرد: غياب سنّ أو أكثر.", en: "Edentulism: absence of one or more teeth." },
      ] },
    ],
    ["Mosby's Dental Dictionary"]),
];

export const LIBRARY: AcademyModule = {
  key: "library",
  name: { fr: "Bibliothèque de connaissances", ar: "مكتبة المعرفة", en: "Knowledge library" },
  blurb: { fr: "Fiches de révision, tableaux comparatifs et terminologie.", ar: "بطاقات مراجعة وجداول مقارنة ومصطلحات.", en: "Revision sheets, comparative tables and terminology." },
  groups: [
    { key: "sheet", label: { fr: "Fiches", ar: "بطاقات", en: "Sheets" } },
    { key: "table", label: { fr: "Tableaux", ar: "جداول", en: "Tables" } },
    { key: "glossary", label: { fr: "Terminologie", ar: "مصطلحات", en: "Terminology" } },
  ],
  entries: LIBRARY_E,
};

/* ------------------------------ formations ------------------------------ */

function formation(id: string, title: Tri, desc: Tri, objectives: Tri[]): Entry {
  return {
    id,
    title,
    blocks: [
      { heading: { fr: "Description", ar: "الوصف", en: "Description" }, body: desc },
      { heading: { fr: "Objectifs", ar: "الأهداف", en: "Objectives" }, bullets: objectives },
    ],
  };
}

const FORM: Entry[] = [
  formation("fo-endo", { fr: "Endodontie avancée", ar: "اللبّية المتقدّمة", en: "Advanced endodontics" },
    { fr: "Approfondir la mise en forme mécanisée, le retraitement et la microchirurgie.", ar: "تعميق التحضير الآلي وإعادة المعالجة والجراحة المجهرية.", en: "Deepen rotary shaping, retreatment and microsurgery." },
    [{ fr: "Maîtriser les systèmes NiTi et l'irrigation activée.", ar: "إتقان أنظمة NiTi والريّ المنشّط.", en: "Master NiTi systems and activated irrigation." }]),
  formation("fo-prothese", { fr: "Prothèse fixée", ar: "التعويضات الثابتة", en: "Fixed prosthodontics" },
    { fr: "Préparations, empreinte numérique et flux CAD-CAM.", ar: "التحضيرات والطبعة الرقمية وسير عمل CAD-CAM.", en: "Preparations, digital impression and CAD-CAM workflow." },
    [{ fr: "Optimiser l'intégration esthétique et occlusale.", ar: "تحسين التكامل الجمالي والإطباقي.", en: "Optimize esthetic and occlusal integration." }]),
  formation("fo-implanto", { fr: "Implantologie", ar: "زراعة الأسنان", en: "Implantology" },
    { fr: "Planification guidée, chirurgie et prothèse implantaire.", ar: "التخطيط الموجّه والجراحة والتعويض الزرعي.", en: "Guided planning, surgery and implant prosthetics." },
    [{ fr: "Évaluer le site et planifier via CBCT.", ar: "تقييم الموقع والتخطيط عبر CBCT.", en: "Assess the site and plan via CBCT." }]),
  formation("fo-esthetique", { fr: "Dentisterie esthétique", ar: "طبّ الأسنان التجميلي", en: "Aesthetic dentistry" },
    { fr: "Facettes, éclaircissement et stratification composite.", ar: "القشور والتبييض والتطبيق الطبقي للكمبوزيت.", en: "Veneers, whitening and composite layering." },
    [{ fr: "Analyser le sourire et planifier le projet esthétique.", ar: "تحليل الابتسامة وتخطيط المشروع التجميلي.", en: "Analyze the smile and plan the esthetic project." }]),
  formation("fo-chirurgie", { fr: "Chirurgie orale", ar: "الجراحة الفموية", en: "Oral surgery" },
    { fr: "Avulsions complexes, dents incluses et gestion des complications.", ar: "القلع المعقّد والمنطمرة وإدارة المضاعفات.", en: "Complex extractions, impactions and complication management." },
    [{ fr: "Respecter l'anatomie et l'asepsie chirurgicale.", ar: "احترام التشريح والتعقيم الجراحي.", en: "Respect anatomy and surgical asepsis." }]),
  formation("fo-paro", { fr: "Parodontologie clinique", ar: "علم اللثة السريري", en: "Clinical periodontology" },
    { fr: "Thérapeutique non chirurgicale et maintenance.", ar: "العلاج غير الجراحي والمحافظة.", en: "Non-surgical therapy and maintenance." },
    [{ fr: "Appliquer la classification 2018 et le contrôle de plaque.", ar: "تطبيق تصنيف 2018 والتحكّم باللويحة.", en: "Apply the 2018 classification and plaque control." }]),
];

export const FORMATIONS: AcademyModule = {
  key: "formations",
  name: { fr: "Formations & développement", ar: "التكوينات والتطوير", en: "Formations & development" },
  blurb: { fr: "Parcours thématiques avec objectifs ; marquez ceux à suivre.", ar: "مسارات موضوعية مع الأهداف؛ علّم ما تريد متابعته.", en: "Thematic tracks with objectives; mark the ones to follow." },
  entries: FORM,
};
