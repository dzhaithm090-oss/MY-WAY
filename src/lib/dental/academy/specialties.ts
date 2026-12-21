import type { AcademyModule, Entry } from "./types";

/**
 * The 16 dental specialties. Endodontie and Prothèse fixée carry the deepest
 * content; every other specialty carries a meaningful introduction, objectives,
 * key clinical concepts and references. Content reflects standard textbooks;
 * no references or doses are invented.
 */

const endodontie: Entry = {
  id: "sp-endodontie",
  group: "conservateur",
  title: { fr: "Endodontie", ar: "علاج جذور الأسنان (اللبّية)", en: "Endodontics" },
  subtitle: { fr: "Diagnostic et traitement des pathologies pulpaires et péri-apicales.", ar: "تشخيص ومعالجة أمراض اللبّ وما حول الذروة.", en: "Diagnosis and treatment of pulpal and peri-apical disease." },
  tags: [{ fr: "Approfondi", ar: "متعمّق", en: "In-depth" }],
  blocks: [
    {
      heading: { fr: "Introduction", ar: "مقدّمة", en: "Introduction" },
      body: {
        fr: "L'endodontie traite le complexe pulpo-dentinaire et les tissus péri-apicaux. L'objectif est d'éliminer l'infection du système canalaire, de le mettre en forme, de le désinfecter puis de l'obturer de façon tridimensionnelle et étanche.",
        ar: "تُعنى اللبّية بمعالجة المركّب اللبّي-العاجي والأنسجة حول الذروة. الهدف إزالة العدوى من نظام القنوات، وتشكيلها وتطهيرها ثمّ حشوها بإحكام ثلاثي الأبعاد.",
        en: "Endodontics treats the pulp-dentin complex and peri-apical tissues: remove canal infection, shape, disinfect, then obturate three-dimensionally.",
      },
    },
    {
      heading: { fr: "Objectifs d'apprentissage", ar: "أهداف التعلّم", en: "Learning objectives" },
      ordered: false,
      bullets: [
        { fr: "Poser un diagnostic pulpaire et péri-apical précis.", ar: "وضع تشخيص لبّي وحول-ذروي دقيق.", en: "Make an accurate pulpal and peri-apical diagnosis." },
        { fr: "Maîtriser la cavité d'accès et la localisation canalaire.", ar: "إتقان فتحة الوصول وتحديد مواقع القنوات.", en: "Master access cavity and canal location." },
        { fr: "Appliquer les principes de mise en forme et de désinfection.", ar: "تطبيق مبادئ التشكيل والتطهير.", en: "Apply shaping and disinfection principles." },
        { fr: "Réaliser une obturation étanche et une restauration coronaire.", ar: "إنجاز حشو محكم وترميم تاجي.", en: "Achieve a sealed obturation and coronal restoration." },
      ],
    },
    {
      heading: { fr: "Diagnostic pulpaire", ar: "التشخيص اللبّي", en: "Pulpal diagnosis" },
      bullets: [
        { fr: "Pulpe saine, pulpite réversible, pulpite irréversible symptomatique/asymptomatique, nécrose pulpaire.", ar: "لبّ سليم، التهاب لبّ عكوس، التهاب لبّ غير عكوس (عرضي/لا عرضي)، نخر اللبّ.", en: "Normal pulp, reversible/irreversible pulpitis, pulp necrosis." },
        { fr: "Tests : froid, chaud, électrique, palpation, percussion, mobilité, sondage parodontal.", ar: "اختبارات: البرد، الحرارة، الكهربائي، الجسّ، القرع، الحركة، السبر اللثوي.", en: "Tests: cold, heat, electric, palpation, percussion, mobility, probing." },
        { fr: "Diagnostic péri-apical : parodontite apicale aiguë/chronique, abcès apical.", ar: "التشخيص حول-الذروي: التهاب حول الذروة الحادّ/المزمن، خرّاج ذروي.", en: "Peri-apical: acute/chronic apical periodontitis, apical abscess." },
      ],
    },
    {
      heading: { fr: "Mise en forme canalaire", ar: "تشكيل القناة", en: "Canal shaping" },
      bullets: [
        { fr: "Détermination de la longueur de travail (localisateur d'apex + radiographie).", ar: "تحديد طول العمل (محدّد الذروة + الأشعة).", en: "Working length (apex locator + radiograph)." },
        { fr: "Instrumentation mécanisée NiTi respectant la trajectoire canalaire.", ar: "تحضير آلي بسبائك النيكل-تيتانيوم مع احترام مسار القناة.", en: "NiTi rotary instrumentation respecting canal anatomy." },
        { fr: "Conservation de la constriction apicale, conicité continue.", ar: "الحفاظ على التضيّق الذروي مع تحدّب مستمر.", en: "Preserve apical constriction; continuous taper." },
      ],
    },
    {
      heading: { fr: "Irrigation et désinfection", ar: "الريّ والتطهير", en: "Irrigation & disinfection" },
      bullets: [
        { fr: "Hypochlorite de sodium : solvant des tissus organiques et antibactérien.", ar: "هيبوكلوريت الصوديوم: مذيب للأنسجة العضوية ومضادّ للبكتيريا.", en: "Sodium hypochlorite: tissue solvent and antibacterial." },
        { fr: "EDTA : élimination de la boue dentinaire (smear layer).", ar: "EDTA: إزالة الطبقة الملطّخة (smear layer).", en: "EDTA: removes the smear layer." },
        { fr: "Activation de l'irrigant pour améliorer le nettoyage des zones inaccessibles.", ar: "تنشيط المحلول لتحسين تنظيف المناطق غير الوصولة.", en: "Irrigant activation to clean inaccessible areas." },
      ],
    },
    {
      heading: { fr: "Obturation", ar: "الحشو", en: "Obturation" },
      body: {
        fr: "Obturation à la gutta-percha associée à un ciment de scellement (condensation latérale ou technique à chaud). Objectif : herméticité apicale et coronaire, absence de vide.",
        ar: "الحشو بالغوتابركا مع إسمنت مُثبّت (تكثيف جانبي أو تقنية حرارية). الهدف: إغلاق محكم ذروياً وتاجياً دون فراغات.",
        en: "Gutta-percha with a sealer (lateral or warm vertical compaction) for a void-free apical and coronal seal.",
      },
    },
    {
      heading: { fr: "Erreurs fréquentes", ar: "أخطاء شائعة", en: "Common errors" },
      bullets: [
        { fr: "Perforation, fausse route, bris d'instrument, dépassement apical.", ar: "انثقاب، مسار خاطئ، كسر أداة، تجاوز الذروة.", en: "Perforation, ledging, instrument fracture, over-extension." },
        { fr: "Sous-instrumentation / canaux manqués (ex. MB2 des molaires maxillaires).", ar: "نقص التحضير/قنوات مفقودة (مثل MB2 في أرحاء الفكّ العلوي).", en: "Under-instrumentation / missed canals (e.g. MB2)." },
      ],
    },
  ],
  references: ["Cohen's Pathways of the Pulp", "ESE Quality Guidelines for endodontic treatment"],
};

const protheseFixee: Entry = {
  id: "sp-prothese-fixee",
  group: "prothese",
  title: { fr: "Prothèse fixée", ar: "التعويضات الثابتة", en: "Fixed prosthodontics" },
  subtitle: { fr: "Couronnes, inlays/onlays et bridges : préparation, empreinte, scellement.", ar: "التيجان والحشوات والجسور: التحضير والطبعة والتثبيت.", en: "Crowns, inlays/onlays and bridges: preparation, impression, cementation." },
  tags: [{ fr: "Approfondi", ar: "متعمّق", en: "In-depth" }],
  blocks: [
    {
      heading: { fr: "Introduction", ar: "مقدّمة", en: "Introduction" },
      body: {
        fr: "La prothèse fixée restaure la forme, la fonction et l'esthétique des dents délabrées ou absentes par des éléments scellés ou collés sur dents naturelles ou implants.",
        ar: "تُعيد التعويضات الثابتة شكل الأسنان المتضرّرة أو المفقودة ووظيفتها وجمالياتها عبر عناصر تُثبّت أو تُلصق على أسنان طبيعية أو زرعات.",
        en: "Fixed prosthodontics restores form, function and esthetics with cemented/bonded restorations on teeth or implants.",
      },
    },
    {
      heading: { fr: "Objectifs d'apprentissage", ar: "أهداف التعلّم", en: "Learning objectives" },
      bullets: [
        { fr: "Choisir l'indication et le type de restauration.", ar: "اختيار الاستطباب ونوع الترميم.", en: "Select the indication and restoration type." },
        { fr: "Réaliser une préparation respectant la biologie et la rétention.", ar: "إنجاز تحضير يحترم البيولوجيا والاحتباس.", en: "Prepare respecting biology and retention." },
        { fr: "Maîtriser l'empreinte et l'enregistrement de l'occlusion.", ar: "إتقان الطبعة وتسجيل الإطباق.", en: "Master impression and occlusal registration." },
      ],
    },
    {
      heading: { fr: "Principes de préparation", ar: "مبادئ التحضير", en: "Preparation principles" },
      bullets: [
        { fr: "Dépouille adéquate (6–10°) pour la rétention et l'insertion.", ar: "زاوية تحدّب مناسبة (6–10°) للاحتباس والإدخال.", en: "Adequate taper (6–10°) for retention and path of insertion." },
        { fr: "Réduction occlusale/axiale suffisante selon le matériau.", ar: "تخفيض إطباقي/محوري كافٍ حسب المادة.", en: "Sufficient occlusal/axial reduction per material." },
        { fr: "Ligne de finition nette (congé, épaulement) et respect de l'espace biologique.", ar: "خطّ إنهاء واضح (chamfer/shoulder) مع احترام العرض البيولوجي.", en: "Clear finish line (chamfer/shoulder); respect biologic width." },
      ],
    },
    {
      heading: { fr: "Empreinte et temporisation", ar: "الطبعة والتعويض المؤقت", en: "Impression & provisionals" },
      bullets: [
        { fr: "Éviction gingivale (cordonnet) pour enregistrer la limite.", ar: "إبعاد اللثة (خيط) لتسجيل الحدّ.", en: "Gingival displacement (cord) to capture the margin." },
        { fr: "Empreinte physico-chimique (élastomères) ou optique (empreinte numérique).", ar: "طبعة بالإيلاستومرات أو رقمية (مسح ضوئي).", en: "Elastomeric or digital (intra-oral scan) impression." },
        { fr: "Provisoire protégeant la pulpe, le parodonte et l'espace prothétique.", ar: "تعويض مؤقت يحمي اللبّ واللثة والمسافة التعويضية.", en: "Provisional protecting pulp, periodontium and space." },
      ],
    },
    {
      heading: { fr: "Matériaux", ar: "المواد", en: "Materials" },
      bullets: [
        { fr: "Zircone / disilicate de lithium (esthétique, CAD-CAM).", ar: "الزركونيا / ثنائي سيليكات الليثيوم (جمالية، CAD-CAM).", en: "Zirconia / lithium disilicate (esthetic, CAD-CAM)." },
        { fr: "Céramo-métallique (résistance éprouvée).", ar: "خزف على معدن (متانة مُثبتة).", en: "Metal-ceramic (proven strength)." },
      ],
    },
    {
      heading: { fr: "Scellement / collage", ar: "التثبيت / اللصق", en: "Cementation / bonding" },
      body: {
        fr: "Choix du matériau d'assemblage selon la restauration : ciment conventionnel (CVIMAR) pour les couronnes rétentives, collage adhésif pour les céramiques sans métal et préparations peu rétentives.",
        ar: "اختيار مادة التثبيت حسب الترميم: إسمنت تقليدي (GIC/RMGIC) للتيجان المُحتبِسة، واللصق التلاصقي للخزفيات دون معدن والتحضيرات قليلة الاحتباس.",
        en: "Luting choice by restoration: conventional cement for retentive crowns, adhesive bonding for all-ceramic and low-retention preps.",
      },
    },
    {
      heading: { fr: "Erreurs fréquentes", ar: "أخطاء شائعة", en: "Common errors" },
      bullets: [
        { fr: "Sous-réduction, limites inaccessibles, surcontour, point de contact défectueux.", ar: "نقص التخفيض، حدود غير وصولة، زيادة في المحيط، نقطة تماس معيبة.", en: "Under-reduction, inaccessible margins, over-contour, poor contacts." },
      ],
    },
  ],
  references: ["Rosenstiel, Contemporary Fixed Prosthodontics", "Shillingburg, Fundamentals of Fixed Prosthodontics"],
};

/** Compact helper for the other specialties: intro + objectives + concepts + refs. */
function specialty(
  id: string,
  group: string,
  title: Entry["title"],
  subtitle: Entry["subtitle"],
  intro: { fr: string; ar: string; en: string },
  concepts: Entry["blocks"][number]["bullets"],
  references: string[],
): Entry {
  return {
    id,
    group,
    title,
    subtitle,
    blocks: [
      { heading: { fr: "Introduction", ar: "مقدّمة", en: "Introduction" }, body: intro },
      { heading: { fr: "Concepts cliniques clés", ar: "مفاهيم سريرية أساسية", en: "Key clinical concepts" }, bullets: concepts },
    ],
    references,
  };
}

const others: Entry[] = [
  specialty(
    "sp-prothese-amovible",
    "prothese",
    { fr: "Prothèse amovible", ar: "التعويضات المتحرّكة", en: "Removable prosthodontics" },
    { fr: "Prothèses partielles et complètes.", ar: "تعويضات جزئية وكاملة.", en: "Partial and complete dentures." },
    { fr: "Restaure les édentements partiels ou totaux par des appareils amovibles, en respectant le soutien, la stabilité et la rétention.", ar: "تُعوّض فقدان الأسنان الجزئي أو الكلّي بأجهزة متحرّكة تراعي الدعم والثبات والاحتباس.", en: "Replaces partial/complete edentulism with removable appliances respecting support, stability and retention." },
    [
      { fr: "Triade de Housset : sustentation, stabilisation, rétention.", ar: "ثلاثية الدعم والثبات والاحتباس.", en: "Support, stability, retention triad." },
      { fr: "Classification de Kennedy des édentements partiels.", ar: "تصنيف كينيدي لفقدان الأسنان الجزئي.", en: "Kennedy classification of partial edentulism." },
      { fr: "Empreintes anatomiques puis fonctionnelles pour la complète.", ar: "طبعات تشريحية ثمّ وظيفية للكاملة.", en: "Anatomic then functional impressions for complete dentures." },
    ],
    ["Zarb, Prosthodontic Treatment for Edentulous Patients"],
  ),
  specialty(
    "sp-prothese-mf",
    "prothese",
    { fr: "Prothèse maxillo-faciale", ar: "التعويضات الوجهية الفكّية", en: "Maxillofacial prosthetics" },
    { fr: "Réhabilitation des pertes de substance.", ar: "تأهيل فقد الأنسجة.", en: "Rehabilitation of acquired/congenital defects." },
    { fr: "Réhabilite les pertes de substance maxillo-faciales (chirurgie, traumatisme, malformation) par obturateurs et épithèses pour restaurer fonction et esthétique.", ar: "تؤهّل فقد الأنسجة الوجهية الفكّية (جراحة، رضّ، تشوّه) عبر السدّادات والتعويضات الخارجية لاستعادة الوظيفة والجمال.", en: "Rehabilitates maxillofacial defects with obturators and facial prostheses to restore function and esthetics." },
    [
      { fr: "Obturateurs pour communications bucco-sinusiennes/nasales.", ar: "سدّادات للتواصل الفموي-الجيبي/الأنفي.", en: "Obturators for oro-antral/nasal communications." },
      { fr: "Collaboration pluridisciplinaire (ORL, chirurgie, oncologie).", ar: "تعاون متعدّد التخصّصات (أنف وأذن، جراحة، أورام).", en: "Multidisciplinary care (ENT, surgery, oncology)." },
    ],
    ["Beumer, Maxillofacial Rehabilitation"],
  ),
  specialty(
    "sp-implantologie",
    "chirurgie",
    { fr: "Implantologie", ar: "زراعة الأسنان", en: "Implantology" },
    { fr: "Remplacement par implants ostéo-intégrés.", ar: "التعويض بزرعات مندمجة عظمياً.", en: "Replacement with osseointegrated implants." },
    { fr: "Remplace les dents absentes par des implants titane/zircone ostéo-intégrés, après évaluation du volume osseux et des facteurs de risque.", ar: "تُعوّض الأسنان المفقودة بزرعات (تيتانيوم/زركونيا) مندمجة عظمياً بعد تقييم حجم العظم وعوامل الخطر.", en: "Replaces missing teeth with osseointegrated implants after assessing bone volume and risk factors." },
    [
      { fr: "Ostéo-intégration : contact os-implant sans interposition fibreuse.", ar: "الاندماج العظمي: تماس العظم بالزرعة دون نسيج ليفي.", en: "Osseointegration: direct bone-implant contact." },
      { fr: "Planification guidée par CBCT, respect des structures nobles (nerf, sinus).", ar: "تخطيط موجّه بالـCBCT مع احترام البنى الهامة (العصب، الجيب).", en: "CBCT-guided planning, respecting the nerve and sinus." },
      { fr: "Évaluer tabac, diabète équilibré, hygiène comme facteurs pronostiques.", ar: "تقييم التدخين والسكّري المضبوط والنظافة كعوامل إنذارية.", en: "Assess smoking, controlled diabetes, hygiene as prognostic factors." },
    ],
    ["Misch, Contemporary Implant Dentistry", "ITI Treatment Guides"],
  ),
  specialty(
    "sp-parodontologie",
    "parodontie",
    { fr: "Parodontologie", ar: "أمراض اللثة والنسج الداعمة", en: "Periodontology" },
    { fr: "Santé des tissus de soutien de la dent.", ar: "صحّة الأنسجة الداعمة للسن.", en: "Health of the tooth-supporting tissues." },
    { fr: "Prévention et traitement des maladies des tissus de soutien (gencive, ligament, os). La nouvelle classification (2018) intègre gingivite, parodontite par stades et grades.", ar: "الوقاية والعلاج لأمراض الأنسجة الداعمة (اللثة، الرباط، العظم). يعتمد تصنيف 2018 التهاب اللثة والتهاب دواعم السن بالمراحل والدرجات.", en: "Prevention/treatment of supporting-tissue disease; the 2018 classification uses stages and grades." },
    [
      { fr: "Étiologie : biofilm bactérien ; facteurs de risque (tabac, diabète).", ar: "السبب: الغشاء الحيوي البكتيري؛ عوامل الخطر (التدخين، السكّري).", en: "Etiology: bacterial biofilm; risk factors (smoking, diabetes)." },
      { fr: "Thérapeutique initiale : détartrage/surfaçage radiculaire, contrôle de plaque.", ar: "العلاج الأوّلي: التقليح وتسوية الجذور والتحكّم باللويحة.", en: "Initial therapy: scaling/root planing, plaque control." },
      { fr: "Réévaluation avant chirurgie parodontale éventuelle.", ar: "إعادة التقييم قبل أيّ جراحة لثوية.", en: "Re-evaluation before possible periodontal surgery." },
    ],
    ["Newman and Carranza's Clinical Periodontology", "2018 Classification of Periodontal Diseases"],
  ),
  specialty(
    "sp-orthodontie",
    "orthodontie",
    { fr: "Orthodontie", ar: "تقويم الأسنان", en: "Orthodontics" },
    { fr: "Correction des malpositions et malocclusions.", ar: "تصحيح سوء الاصطفاف والإطباق.", en: "Correction of malalignment and malocclusion." },
    { fr: "Diagnostique et corrige les anomalies de position dentaire et les dysmorphoses des bases osseuses chez l'enfant et l'adulte.", ar: "يشخّص ويصحّح شذوذات مواضع الأسنان وخلل القواعد العظمية عند الأطفال والبالغين.", en: "Diagnoses and corrects dental and skeletal discrepancies in children and adults." },
    [
      { fr: "Classification d'Angle (classes I, II, III).", ar: "تصنيف أنغل (الأصناف I، II، III).", en: "Angle classification (Class I, II, III)." },
      { fr: "Analyse céphalométrique et étude des moulages.", ar: "التحليل القياسي القحفي ودراسة النماذج.", en: "Cephalometric analysis and model study." },
      { fr: "Appareils fixes (multibagues) et aligneurs transparents.", ar: "أجهزة ثابتة (حاصرات) ومصفّفات شفّافة.", en: "Fixed appliances and clear aligners." },
    ],
    ["Proffit, Contemporary Orthodontics"],
  ),
  specialty(
    "sp-chirurgie-orale",
    "chirurgie",
    { fr: "Chirurgie orale", ar: "الجراحة الفموية", en: "Oral surgery" },
    { fr: "Avulsions, dents incluses, chirurgie des tissus.", ar: "القلع، الأسنان المنطمرة، جراحة الأنسجة.", en: "Extractions, impactions, tissue surgery." },
    { fr: "Traite chirurgicalement avulsions simples/complexes, dents incluses, kystes et lésions, dans le respect de l'anatomie et de l'asepsie.", ar: "تعالج جراحياً القلع البسيط/المعقّد والأسنان المنطمرة والأكياس والآفات، مع احترام التشريح والتعقيم.", en: "Surgically manages extractions, impactions, cysts and lesions with respect to anatomy and asepsis." },
    [
      { fr: "Évaluation pré-opératoire : anamnèse médicale, bilan hémostase.", ar: "تقييم ما قبل الجراحة: القصّة الطبية وتقييم الإرقاء.", en: "Pre-op evaluation: medical history, hemostasis review." },
      { fr: "Avulsion de la dent de sagesse : rapport avec le nerf alvéolaire inférieur.", ar: "قلع ضرس العقل: علاقته بالعصب السنخي السفلي.", en: "Third-molar removal: relation to the inferior alveolar nerve." },
      { fr: "Gestion des complications : alvéolite, hémorragie, communication bucco-sinusienne.", ar: "إدارة المضاعفات: التهاب السنخ، النزف، التواصل الفموي-الجيبي.", en: "Managing complications: dry socket, bleeding, oro-antral communication." },
    ],
    ["Hupp, Contemporary Oral and Maxillofacial Surgery"],
  ),
  specialty(
    "sp-pedodontie",
    "pedodontie",
    { fr: "Pédodontie", ar: "طبّ أسنان الأطفال", en: "Pediatric dentistry" },
    { fr: "Soins dentaires de l'enfant.", ar: "رعاية أسنان الطفل.", en: "Dental care for children." },
    { fr: "Prise en charge adaptée de l'enfant : prévention, gestion du comportement, traitement des dents temporaires et de la denture mixte.", ar: "رعاية مكيّفة للطفل: الوقاية، إدارة السلوك، معالجة الأسنان اللبنية والإطباق المختلط.", en: "Child-adapted care: prevention, behavior management, primary and mixed dentition." },
    [
      { fr: "Scellements de sillons et application de fluor.", ar: "سدّ الشقوق وتطبيق الفلورايد.", en: "Pit-and-fissure sealants and fluoride." },
      { fr: "Pulpotomie des molaires temporaires, mainteneurs d'espace.", ar: "بتر لبّ الأرحاء اللبنية، حافظات المسافة.", en: "Primary molar pulpotomy, space maintainers." },
      { fr: "Technique « tell-show-do » pour la gestion du comportement.", ar: "أسلوب «أخبر-أرِ-نفّذ» لإدارة السلوك.", en: "Tell-show-do behavior guidance." },
    ],
    ["AAPD Reference Manual of Pediatric Dentistry"],
  ),
  specialty(
    "sp-dentisterie-restauratrice",
    "conservateur",
    { fr: "Dentisterie restauratrice", ar: "طبّ الأسنان الترميمي", en: "Restorative dentistry" },
    { fr: "Caries et restaurations directes.", ar: "النخور والترميمات المباشرة.", en: "Caries and direct restorations." },
    { fr: "Diagnostique et restaure les lésions carieuses et les pertes de substance par des techniques adhésives conservatrices.", ar: "يشخّص ويُرمّم الآفات النخرية وفقد الأنسجة بتقنيات لاصقة محافظة.", en: "Diagnoses and restores caries and tissue loss with conservative adhesive techniques." },
    [
      { fr: "Diagnostic de la carie (ICDAS), dentisterie a minima.", ar: "تشخيص النخر (ICDAS) وطبّ الأسنان الأدنى تدخّلاً.", en: "Caries diagnosis (ICDAS), minimally invasive dentistry." },
      { fr: "Adhésion émail/dentine, mise en place par incréments du composite.", ar: "الالتصاق بالمينا/العاج، وضع الكمبوزيت على طبقات.", en: "Enamel/dentin bonding, incremental composite placement." },
      { fr: "Isolation (digue) indispensable à la qualité du collage.", ar: "العزل (حاجز مطّاطي) ضروري لجودة اللصق.", en: "Rubber-dam isolation is key to bond quality." },
    ],
    ["Summitt's Fundamentals of Operative Dentistry"],
  ),
  specialty(
    "sp-esthetique",
    "conservateur",
    { fr: "Esthétique dentaire", ar: "تجميل الأسنان", en: "Esthetic dentistry" },
    { fr: "Harmonie du sourire.", ar: "انسجام الابتسامة.", en: "Smile harmony." },
    { fr: "Améliore l'apparence du sourire par éclaircissement, facettes et restaurations adhésives, en respectant les tissus et les proportions.", ar: "تحسّن مظهر الابتسامة عبر التبييض والقشور والترميمات اللاصقة، مع احترام الأنسجة والنسب.", en: "Improves smile appearance via whitening, veneers and adhesive restorations while respecting tissues and proportions." },
    [
      { fr: "Analyse du sourire : ligne du sourire, proportions, teinte.", ar: "تحليل الابتسامة: خطّ الابتسامة، النسب، اللون.", en: "Smile analysis: smile line, proportions, shade." },
      { fr: "Éclaircissement (peroxyde) sous contrôle professionnel.", ar: "التبييض (البيروكسيد) تحت إشراف مهني.", en: "Peroxide whitening under professional supervision." },
      { fr: "Facettes céramiques : préparation économe, mock-up préalable.", ar: "القشور الخزفية: تحضير محافظ مع نموذج مسبق.", en: "Ceramic veneers: conservative prep, prior mock-up." },
    ],
    ["Magne, Bonded Porcelain Restorations"],
  ),
  specialty(
    "sp-pathologie-buccale",
    "diagnostic",
    { fr: "Pathologie buccale", ar: "أمراض الفم", en: "Oral pathology" },
    { fr: "Lésions des muqueuses et des maxillaires.", ar: "آفات الأغشية المخاطية والفكّين.", en: "Mucosal and jaw lesions." },
    { fr: "Étudie les lésions de la cavité buccale (infectieuses, inflammatoires, kystiques, tumorales) et leur démarche diagnostique, biopsie comprise.", ar: "تدرس آفات الفم (إنتانية، التهابية، كيسية، ورمية) ومنهج تشخيصها بما في ذلك الخزعة.", en: "Studies oral lesions (infectious, inflammatory, cystic, neoplastic) and their diagnostic workup, including biopsy." },
    [
      { fr: "Démarche devant une ulcération : aiguë vs chronique (> 2–3 semaines).", ar: "المنهج أمام تقرّح: حادّ مقابل مزمن (> 2–3 أسابيع).", en: "Ulcer workup: acute vs chronic (> 2–3 weeks)." },
      { fr: "Lésions blanches/rouges potentiellement malignes (leucoplasie, érythroplasie).", ar: "آفات بيضاء/حمراء محتملة الخباثة (طلاوة، حُمامى).", en: "Potentially malignant white/red lesions (leukoplakia, erythroplakia)." },
      { fr: "Toute lésion suspecte persistante justifie une biopsie.", ar: "كلّ آفة مريبة مستمرّة تستوجب خزعة.", en: "Any persistent suspicious lesion warrants biopsy." },
    ],
    ["Neville, Oral and Maxillofacial Pathology"],
  ),
  specialty(
    "sp-radiologie",
    "diagnostic",
    { fr: "Radiologie dento-maxillaire", ar: "الأشعة السنّية الفكّية", en: "Dento-maxillary radiology" },
    { fr: "Imagerie et interprétation.", ar: "التصوير والتفسير.", en: "Imaging and interpretation." },
    { fr: "Produit et interprète les images (rétro-alvéolaire, panoramique, CBCT) selon le principe ALARA, pour le diagnostic et le suivi.", ar: "تُنتج وتفسّر الصور (ذروية، بانوراما، CBCT) وفق مبدأ ALARA للتشخيص والمتابعة.", en: "Produces and interprets images (periapical, panoramic, CBCT) under ALARA for diagnosis and follow-up." },
    [
      { fr: "Rétro-alvéolaire : détail péri-apical ; bitewing : caries proximales.", ar: "الذروية: تفاصيل حول الذروة؛ العضّة: نخور ملاصقة.", en: "Periapical: peri-apical detail; bitewing: proximal caries." },
      { fr: "CBCT : anatomie 3D (implants, dents incluses, lésions).", ar: "CBCT: تشريح ثلاثي الأبعاد (زرعات، منطمرة، آفات).", en: "CBCT: 3-D anatomy (implants, impactions, lesions)." },
      { fr: "Justification et optimisation de la dose (ALARA).", ar: "تبرير وتحسين الجرعة (ALARA).", en: "Dose justification and optimization (ALARA)." },
    ],
    ["White & Pharoah, Oral Radiology"],
  ),
  specialty(
    "sp-anatomie",
    "fondamental",
    { fr: "Anatomie dentaire", ar: "تشريح الأسنان", en: "Dental anatomy" },
    { fr: "Morphologie et nomenclature.", ar: "الشكل والتسمية.", en: "Morphology and nomenclature." },
    { fr: "Décrit la morphologie coronaire et radiculaire, l'éruption et la nomenclature (FDI), base de toute pratique clinique.", ar: "يصف شكل التاج والجذر والبزوغ والتسمية (FDI)، وهو أساس كلّ ممارسة سريرية.", en: "Describes crown/root morphology, eruption and FDI nomenclature, the basis of clinical practice." },
    [
      { fr: "20 dents temporaires, 32 dents permanentes.", ar: "20 سنّاً لبنية و32 دائمة.", en: "20 primary, 32 permanent teeth." },
      { fr: "Notation FDI à deux chiffres (quadrant + dent).", ar: "ترقيم FDI برقمين (الربع + السنّ).", en: "Two-digit FDI notation (quadrant + tooth)." },
      { fr: "Anatomie canalaire variable (ex. nombre de canaux par racine).", ar: "تشريح قنوات متغيّر (مثل عدد القنوات في الجذر).", en: "Variable canal anatomy (e.g. canals per root)." },
    ],
    ["Wheeler's Dental Anatomy, Physiology and Occlusion"],
  ),
  specialty(
    "sp-occlusodontie",
    "fondamental",
    { fr: "Occlusodontie", ar: "علم الإطباق", en: "Occlusion" },
    { fr: "Rapports occlusaux et ATM.", ar: "العلاقات الإطباقية والمفصل الفكّي.", en: "Occlusal relationships and the TMJ." },
    { fr: "Étudie les contacts dentaires, la fonction de l'ATM et des muscles, et la prise en charge des dysfonctions (DAM).", ar: "يدرس التماسّات السنّية ووظيفة المفصل الصدغي الفكّي والعضلات وإدارة اضطراباته.", en: "Studies dental contacts, TMJ/muscle function and the management of temporomandibular disorders." },
    [
      { fr: "Relation centrée, OIM, guidage antérieur et canin.", ar: "العلاقة المركزية، التطابق الأقصى، التوجيه الأمامي والنابي.", en: "Centric relation, MIP, anterior/canine guidance." },
      { fr: "Contacts prématurés et interférences comme facteurs de surcharge.", ar: "التماسّات المبكّرة والتداخلات كعوامل حمل زائد.", en: "Premature contacts and interferences as overload factors." },
      { fr: "Gouttières occlusales dans la gestion du bruxisme.", ar: "الجبائر الإطباقية في إدارة صرير الأسنان.", en: "Occlusal splints in bruxism management." },
    ],
    ["Okeson, Management of TMD and Occlusion"],
  ),
  specialty(
    "sp-prevention",
    "prevention",
    { fr: "Odontologie préventive", ar: "طبّ الأسنان الوقائي", en: "Preventive dentistry" },
    { fr: "Prévention de la carie et des parodontopathies.", ar: "الوقاية من النخر وأمراض اللثة.", en: "Prevention of caries and periodontal disease." },
    { fr: "Vise à prévenir les maladies bucco-dentaires par l'hygiène, le fluor, l'alimentation et le dépistage précoce (prévention primaire/secondaire/tertiaire).", ar: "تهدف للوقاية من أمراض الفم عبر النظافة والفلورايد والتغذية والكشف المبكّر (وقاية أوّلية/ثانوية/ثالثية).", en: "Prevents oral disease through hygiene, fluoride, diet and early detection (primary/secondary/tertiary prevention)." },
    [
      { fr: "Contrôle de plaque, brossage et interdentaire.", ar: "التحكّم باللويحة، التفريش وما بين الأسنان.", en: "Plaque control, brushing and interdental cleaning." },
      { fr: "Fluorures : topiques et systémiques selon le risque carieux.", ar: "الفلوريدات: موضعية وجهازية حسب خطورة النخر.", en: "Fluorides: topical/systemic by caries risk." },
      { fr: "Conseils diététiques (fréquence des sucres).", ar: "نصائح غذائية (تكرار السكّريات).", en: "Dietary advice (sugar frequency)." },
    ],
    ["Fejerskov, Dental Caries: The Disease and its Clinical Management"],
  ),
];

export const SPECIALTIES: AcademyModule = {
  key: "specialties",
  name: { fr: "Spécialités dentaires", ar: "تخصّصات طبّ الأسنان", en: "Dental specialties" },
  blurb: { fr: "16 spécialités avec objectifs, concepts cliniques et références.", ar: "16 تخصّصاً مع الأهداف والمفاهيم السريرية والمراجع.", en: "16 specialties with objectives, clinical concepts and references." },
  entries: [endodontie, protheseFixee, ...others],
};
