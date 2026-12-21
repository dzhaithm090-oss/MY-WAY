import type { AcademyModule, Entry, Tri } from "./types";

/** Instruments & materials. Text-based reference (no stock photos are fabricated). */

const IH = {
  desc: { fr: "Description", ar: "الوصف", en: "Description" },
  func: { fr: "Fonction principale", ar: "الوظيفة الأساسية", en: "Main function" },
  use: { fr: "Usage clinique", ar: "الاستعمال السريري", en: "Clinical use" },
  care: { fr: "Précautions de manipulation", ar: "احتياطات الاستعمال", en: "Handling precautions" },
} satisfies Record<string, Tri>;

function instrument(id: string, group: string, title: Tri, en: string, ar: string, desc: Tri, func: Tri, use: Tri, care: Tri, specialty: Tri): Entry {
  return {
    id,
    group,
    title,
    // Cross-language reference: show the English name in every locale's field so
    // the French field never carries Arabic (the Arabic name lives in title.ar).
    subtitle: { fr: en, ar: en, en: ar },
    tags: [specialty],
    blocks: [
      { heading: IH.desc, body: desc },
      { heading: IH.func, body: func },
      { heading: IH.use, body: use },
      { heading: IH.care, body: care },
    ],
  };
}

const sp = {
  exam: { fr: "Examen", ar: "الفحص", en: "Examination" },
  resto: { fr: "Restauratrice", ar: "الترميمية", en: "Restorative" },
  endo: { fr: "Endodontie", ar: "اللبّية", en: "Endodontics" },
  surg: { fr: "Chirurgie", ar: "الجراحة", en: "Surgery" },
  perio: { fr: "Parodontie", ar: "اللثة", en: "Periodontics" },
  prosth: { fr: "Prothèse", ar: "التعويضات", en: "Prosthetics" },
};

const INSTR: Entry[] = [
  instrument("in-miroir", "exam", { fr: "Miroir buccal", ar: "المرآة الفموية", en: "Mouth mirror" }, "Mouth mirror", "المرآة",
    { fr: "Petit miroir monté sur manche.", ar: "مرآة صغيرة على مقبض.", en: "Small mirror on a handle." },
    { fr: "Vision indirecte, éclairage, écartement et protection des tissus.", ar: "رؤية غير مباشرة، إضاءة، إبعاد وحماية الأنسجة.", en: "Indirect vision, illumination, retraction and tissue protection." },
    { fr: "Examen de toutes les faces dentaires.", ar: "فحص جميع أسطح الأسنان.", en: "Examining all tooth surfaces." },
    { fr: "Éviter les rayures ; stérilisation.", ar: "تجنّب الخدوش؛ التعقيم.", en: "Avoid scratching; sterilize." }, sp.exam),
  instrument("in-sonde", "exam", { fr: "Sonde d'exploration", ar: "المسبار", en: "Dental explorer" }, "Explorer", "المسبار",
    { fr: "Instrument pointu et fin.", ar: "أداة مدبّبة رفيعة.", en: "Fine, pointed instrument." },
    { fr: "Détecter les irrégularités de surface et les limites.", ar: "كشف خشونة السطح والحدود.", en: "Detect surface irregularities and margins." },
    { fr: "À utiliser avec prudence (ne pas léser l'émail déminéralisé).", ar: "يُستعمل بحذر (دون أذيّة المينا المنزوعة المعادن).", en: "Use cautiously (avoid damaging demineralized enamel)." },
    { fr: "Pointe fragile ; manipuler avec soin.", ar: "طرف هشّ؛ يُستعمل بعناية.", en: "Fragile tip; handle with care." }, sp.exam),
  instrument("in-sonde-paro", "perio", { fr: "Sonde parodontale", ar: "المسبار اللثوي", en: "Periodontal probe" }, "Periodontal probe", "المسبار اللثوي",
    { fr: "Sonde graduée en millimètres.", ar: "مسبار مدرّج بالمليمترات.", en: "Millimeter-graduated probe." },
    { fr: "Mesurer la profondeur de poche et le niveau d'attache.", ar: "قياس عمق الجيب ومستوى الارتباط.", en: "Measure pocket depth and attachment level." },
    { fr: "Bilan parodontal (6 points par dent).", ar: "التقييم اللثوي (6 نقاط لكلّ سنّ).", en: "Periodontal charting (6 sites per tooth)." },
    { fr: "Pression légère et constante.", ar: "ضغط خفيف وثابت.", en: "Light, constant pressure." }, sp.perio),
  instrument("in-precelle", "exam", { fr: "Précelle", ar: "الملقط", en: "College tweezers" }, "College tweezers", "الملقط",
    { fr: "Pince coudée.", ar: "ملقط منحنٍ.", en: "Angled tweezers." },
    { fr: "Saisir et transporter cotons, matériaux.", ar: "التقاط ونقل القطن والمواد.", en: "Grasp and carry cotton and materials." },
    { fr: "Manipulation aseptique des petits éléments.", ar: "مناولة معقّمة للعناصر الصغيرة.", en: "Aseptic handling of small items." },
    { fr: "Stérilisation entre patients.", ar: "التعقيم بين المرضى.", en: "Sterilize between patients." }, sp.exam),
  instrument("in-excavateur", "resto", { fr: "Excavateur", ar: "المجراف (الحفّار)", en: "Excavator" }, "Excavator", "المجراف",
    { fr: "Instrument à lame cuillère.", ar: "أداة بنصل ملعقي.", en: "Spoon-bladed instrument." },
    { fr: "Éliminer la dentine cariée ramollie.", ar: "إزالة العاج النخري الليّن.", en: "Remove soft carious dentin." },
    { fr: "Éviction manuelle sélective.", ar: "إزالة يدوية انتقائية.", en: "Selective manual removal." },
    { fr: "Affûtage régulier.", ar: "شحذ منتظم.", en: "Regular sharpening." }, sp.resto),
  instrument("in-fouloir", "resto", { fr: "Fouloir / spatule à composite", ar: "المكبس/ملعقة الكمبوزيت", en: "Composite plugger/spatula" }, "Composite instrument", "مكبس الكمبوزيت",
    { fr: "Instrument de mise en place.", ar: "أداة وضع.", en: "Placement instrument." },
    { fr: "Condenser et modeler le composite.", ar: "كبس وتشكيل الكمبوزيت.", en: "Condense and shape composite." },
    { fr: "Restaurations directes.", ar: "الترميمات المباشرة.", en: "Direct restorations." },
    { fr: "Surfaces anti-adhésives ; ne pas rayer.", ar: "أسطح غير لاصقة؛ دون خدش.", en: "Non-stick surface; avoid scratching." }, sp.resto),
  instrument("in-limes", "endo", { fr: "Limes endodontiques", ar: "مبارد اللبّية", en: "Endodontic files" }, "Endodontic files", "المبارد",
    { fr: "Instruments canalaires (acier/NiTi).", ar: "أدوات قنوية (فولاذ/NiTi).", en: "Canal instruments (steel/NiTi)." },
    { fr: "Mettre en forme et nettoyer le canal.", ar: "تشكيل وتنظيف القناة.", en: "Shape and clean the canal." },
    { fr: "Traitement endodontique (manuel ou mécanisé).", ar: "المعالجة اللبّية (يدوية أو آلية).", en: "Endodontic treatment (manual or rotary)." },
    { fr: "Usage unique ou contrôle de fatigue ; risque de fracture.", ar: "استعمال مرّة واحدة أو مراقبة الإجهاد؛ خطر الكسر.", en: "Single-use or fatigue control; fracture risk." }, sp.endo),
  instrument("in-davier", "surg", { fr: "Davier", ar: "الكلّابة (الجفت)", en: "Extraction forceps" }, "Extraction forceps", "الكلّابة",
    { fr: "Pince adaptée à chaque groupe dentaire.", ar: "كلّابة مخصّصة لكلّ مجموعة سنّية.", en: "Forceps specific to each tooth group." },
    { fr: "Préhension et luxation lors de l'avulsion.", ar: "الإمساك والخلع أثناء القلع.", en: "Grasp and luxate during extraction." },
    { fr: "Avulsion dentaire.", ar: "قلع الأسنان.", en: "Tooth extraction." },
    { fr: "Choisir le davier adapté ; mouvements contrôlés.", ar: "اختيار الكلّابة المناسبة؛ حركات مضبوطة.", en: "Select the correct forceps; controlled movements." }, sp.surg),
  instrument("in-elevateur", "surg", { fr: "Élévateur", ar: "الرافعة", en: "Elevator" }, "Elevator", "الرافعة",
    { fr: "Instrument à lame et manche.", ar: "أداة بنصل ومقبض.", en: "Bladed, handled instrument." },
    { fr: "Luxer la dent et élargir l'alvéole.", ar: "خلع السنّ وتوسيع السنخ.", en: "Luxate the tooth and expand the socket." },
    { fr: "Avulsions, séparation radiculaire.", ar: "القلع وفصل الجذور.", en: "Extractions, root separation." },
    { fr: "Point d'appui contrôlé (éviter les dents adjacentes).", ar: "نقطة ارتكاز مضبوطة (تجنّب الأسنان المجاورة).", en: "Controlled fulcrum (avoid adjacent teeth)." }, sp.surg),
  instrument("in-detartreur", "perio", { fr: "Détartreur / curette", ar: "أداة التقليح/الكحّاتة", en: "Scaler / curette" }, "Scaler / curette", "أداة التقليح",
    { fr: "Instruments manuels (ou ultrasoniques).", ar: "أدوات يدوية (أو فوق صوتية).", en: "Hand (or ultrasonic) instruments." },
    { fr: "Éliminer tartre et dépôts supra/sous-gingivaux.", ar: "إزالة القلح والرواسب فوق/تحت اللثة.", en: "Remove supra-/subgingival calculus and deposits." },
    { fr: "Détartrage et surfaçage radiculaire.", ar: "التقليح وتسوية الجذور.", en: "Scaling and root planing." },
    { fr: "Affûtage ; angulation correcte.", ar: "شحذ؛ زاوية صحيحة.", en: "Sharpening; correct angulation." }, sp.perio),
  instrument("in-spatule-bouche", "prosth", { fr: "Spatule à bouche / porte-empreinte", ar: "ملعقة فموية/حامل الطبعة", en: "Impression tray" }, "Impression tray", "حامل الطبعة",
    { fr: "Support rigide (métal/plastique).", ar: "حامل صلب (معدن/بلاستيك).", en: "Rigid carrier (metal/plastic)." },
    { fr: "Contenir le matériau d'empreinte en bouche.", ar: "احتواء مادّة الطبعة في الفم.", en: "Hold impression material in the mouth." },
    { fr: "Empreintes anatomiques.", ar: "الطبعات التشريحية.", en: "Anatomic impressions." },
    { fr: "Choix de la taille ; désinfection.", ar: "اختيار الحجم؛ التعقيم.", en: "Size selection; disinfection." }, sp.prosth),
  instrument("in-turbine", "resto", { fr: "Turbine / contre-angle", ar: "التوربين/الكونترا", en: "Handpiece (high/low speed)" }, "Dental handpiece", "التوربين",
    { fr: "Pièce à main rotative (haute/basse vitesse).", ar: "قبضة دوّارة (سرعة عالية/منخفضة).", en: "Rotary handpiece (high/low speed)." },
    { fr: "Entraîner fraises pour la coupe/polissage.", ar: "تدوير السنابل للقطع/التلميع.", en: "Drive burs for cutting/polishing." },
    { fr: "Préparations, finition, polissage.", ar: "التحضير، الإنهاء، التلميع.", en: "Preparations, finishing, polishing." },
    { fr: "Refroidissement par spray ; maintenance et stérilisation.", ar: "تبريد بالرذاذ؛ صيانة وتعقيم.", en: "Water-spray cooling; maintenance and sterilization." }, sp.resto),
];

export const INSTRUMENTS: AcademyModule = {
  key: "instruments",
  name: { fr: "Instruments dentaires", ar: "الأدوات السنّية", en: "Dental instruments" },
  blurb: { fr: "Noms (FR/EN/AR), fonction, usage clinique et précautions.", ar: "الأسماء (FR/EN/AR) والوظيفة والاستعمال والاحتياطات.", en: "Names (FR/EN/AR), function, clinical use and precautions." },
  groups: [
    { key: "exam", label: sp.exam },
    { key: "resto", label: sp.resto },
    { key: "endo", label: sp.endo },
    { key: "surg", label: sp.surg },
    { key: "perio", label: sp.perio },
    { key: "prosth", label: sp.prosth },
  ],
  entries: INSTR,
};

/* ------------------------------- materials ------------------------------- */

const MH = {
  compo: { fr: "Composition", ar: "التركيب", en: "Composition" },
  props: { fr: "Propriétés", ar: "الخصائص", en: "Properties" },
  indic: { fr: "Indications", ar: "الاستطبابات", en: "Indications" },
  limits: { fr: "Limites / inconvénients", ar: "الحدود/العيوب", en: "Limitations / disadvantages" },
  manip: { fr: "Manipulation", ar: "الاستعمال", en: "Manipulation" },
} satisfies Record<string, Tri>;

function material(id: string, group: string, title: Tri, compo: Tri, props: Tri, indic: Tri, limits: Tri, manip: Tri, references: string[]): Entry {
  return {
    id,
    group,
    title,
    blocks: [
      { heading: MH.compo, body: compo },
      { heading: MH.props, body: props },
      { heading: MH.indic, body: indic },
      { heading: MH.limits, body: limits },
      { heading: MH.manip, body: manip },
    ],
    references,
  };
}

const MAT: Entry[] = [
  material("ma-composite", "resto", { fr: "Résine composite", ar: "راتنج الكمبوزيت", en: "Composite resin" },
    { fr: "Matrice résineuse (Bis-GMA/UDMA) + charges + silane + photo-initiateur.", ar: "راتنج (Bis-GMA/UDMA) + حشوات + سيلان + بادئ ضوئي.", en: "Resin matrix (Bis-GMA/UDMA) + fillers + silane + photoinitiator." },
    { fr: "Esthétique, adhésif, résistance correcte ; rétraction de prise.", ar: "جمالي، لاصق، متانة جيّدة؛ مع انكماش التصلّب.", en: "Esthetic, adhesive, good strength; polymerization shrinkage." },
    { fr: "Restaurations antérieures et postérieures.", ar: "ترميمات أمامية وخلفية.", en: "Anterior and posterior restorations." },
    { fr: "Sensible à la technique (humidité, stratification).", ar: "حسّاس للتقنية (الرطوبة، التطبيق الطبقي).", en: "Technique-sensitive (moisture, layering)." },
    { fr: "Mise en place par incréments + photopolymérisation.", ar: "الوضع على طبقات + تصليب ضوئي.", en: "Incremental placement + light-curing." },
    ["Summitt's Fundamentals of Operative Dentistry"]),
  material("ma-adhesif", "resto", { fr: "Systèmes adhésifs", ar: "أنظمة اللصق", en: "Adhesive systems" },
    { fr: "Monomères résineux, solvants, parfois primer acide.", ar: "مونومرات راتنجية، مذيبات، وأحياناً برايمر حمضي.", en: "Resin monomers, solvents, sometimes acidic primer." },
    { fr: "Créent la liaison micromécanique à l'émail/dentine.", ar: "تُنشئ الرابطة الميكانيكية الدقيقة بالمينا/العاج.", en: "Create micromechanical bonding to enamel/dentin." },
    { fr: "Collage des composites et restaurations adhésives.", ar: "لصق الكمبوزيت والترميمات اللاصقة.", en: "Bonding composites and adhesive restorations." },
    { fr: "Sensibles à l'humidité ; dégradation de l'interface dans le temps.", ar: "حسّاسة للرطوبة؛ تحلّل الواجهة مع الوقت.", en: "Moisture-sensitive; interface degrades over time." },
    { fr: "Respecter mordançage, évaporation du solvant et polymérisation.", ar: "احترام الحفر وتبخير المذيب والتصليب.", en: "Respect etching, solvent evaporation and curing." },
    ["Summitt's Fundamentals of Operative Dentistry"]),
  material("ma-cvi", "resto", { fr: "Ciment verre ionomère (CVI)", ar: "إسمنت الزجاج الأيونومري (GIC)", en: "Glass ionomer cement (GIC)" },
    { fr: "Poudre de verre fluoro-alumino-silicate + acide polyacrylique.", ar: "مسحوق زجاج فلوروألومينوسيليكات + حمض بولي أكريليك.", en: "Fluoro-alumino-silicate glass + polyacrylic acid." },
    { fr: "Adhésion chimique, libération de fluor, biocompatible.", ar: "التصاق كيميائي، تحرير فلورايد، توافق حيوي.", en: "Chemical adhesion, fluoride release, biocompatible." },
    { fr: "Restaurations transitoires, scellement, fond de cavité, pédodontie.", ar: "ترميمات مؤقّتة، تثبيت، بطانة، طبّ أسنان الأطفال.", en: "Transitional restorations, luting, lining, pediatrics." },
    { fr: "Esthétique et résistance mécanique limitées.", ar: "جمالية ومتانة ميكانيكية محدودة.", en: "Limited esthetics and mechanical strength." },
    { fr: "Respecter le ratio poudre/liquide ; protéger de la déshydratation.", ar: "احترام نسبة المسحوق/السائل؛ الحماية من الجفاف.", en: "Respect powder/liquid ratio; protect from desiccation." },
    ["Standard operative materials references"]),
  material("ma-empreinte", "prosth", { fr: "Matériaux d'empreinte (élastomères)", ar: "مواد الطبعة (إيلاستومرات)", en: "Impression materials (elastomers)" },
    { fr: "Silicones par addition (VPS), polyéthers.", ar: "سيليكون إضافي (VPS)، بولي إيثر.", en: "Addition silicones (VPS), polyethers." },
    { fr: "Précision élevée, bonne récupération élastique.", ar: "دقّة عالية واسترداد مرن جيّد.", en: "High accuracy, good elastic recovery." },
    { fr: "Empreintes de prothèse fixée et implantaire.", ar: "طبعات التعويضات الثابتة والزرعية.", en: "Fixed and implant prosthesis impressions." },
    { fr: "Coût ; sensibilité à l'humidité pour certains.", ar: "التكلفة؛ وحساسية بعضها للرطوبة.", en: "Cost; some are moisture-sensitive." },
    { fr: "Champ sec, temps de prise respecté, désinfection.", ar: "حقل جافّ، احترام زمن التصلّب، التعقيم.", en: "Dry field, respect setting time, disinfection." },
    ["Rosenstiel, Contemporary Fixed Prosthodontics"]),
  material("ma-gutta", "endo", { fr: "Gutta-percha", ar: "الغوتابركا", en: "Gutta-percha" },
    { fr: "Polymère d'isoprène + oxyde de zinc + radio-opaque.", ar: "بوليمر الأيزوبرين + أكسيد الزنك + مادّة ظليلة.", en: "Isoprene polymer + zinc oxide + radiopacifier." },
    { fr: "Biocompatible, thermoplastique, radio-opaque.", ar: "متوافق حيوياً، حراري اللدونة، ظليل للأشعة.", en: "Biocompatible, thermoplastic, radiopaque." },
    { fr: "Obturation canalaire (avec ciment de scellement).", ar: "حشو القناة (مع إسمنت مثبّت).", en: "Canal obturation (with a sealer)." },
    { fr: "N'adhère pas seule : nécessite un ciment.", ar: "لا تلتصق وحدها: تتطلّب إسمنتاً.", en: "Does not bond alone: requires a sealer." },
    { fr: "Condensation latérale ou technique à chaud.", ar: "تكثيف جانبي أو تقنية حرارية.", en: "Lateral or warm vertical compaction." },
    ["Cohen's Pathways of the Pulp"]),
  material("ma-zircone", "prosth", { fr: "Zircone", ar: "الزركونيا", en: "Zirconia" },
    { fr: "Oxyde de zirconium stabilisé (Y-TZP).", ar: "أكسيد الزركونيوم المستقرّ (Y-TZP).", en: "Stabilized zirconium oxide (Y-TZP)." },
    { fr: "Très résistante, biocompatible, usinable CAD-CAM.", ar: "عالية المتانة، متوافقة حيوياً، قابلة للتصنيع CAD-CAM.", en: "High strength, biocompatible, CAD-CAM millable." },
    { fr: "Couronnes, bridges, piliers implantaires.", ar: "تيجان، جسور، دعامات زرعية.", en: "Crowns, bridges, implant abutments." },
    { fr: "Esthétique moindre que le disilicate (selon génération) ; collage spécifique.", ar: "جمالية أقلّ من ثنائي السيليكات (حسب الجيل)؛ ولصق خاصّ.", en: "Less esthetic than disilicate (by generation); specific bonding." },
    { fr: "Protocoles de collage adaptés (sablage, primer MDP).", ar: "بروتوكولات لصق مناسبة (سفع، برايمر MDP).", en: "Specific bonding (sandblasting, MDP primer)." },
    ["Rosenstiel, Contemporary Fixed Prosthodontics"]),
  material("ma-temporaire", "prosth", { fr: "Matériaux temporaires", ar: "المواد المؤقّتة", en: "Temporary materials" },
    { fr: "Résines (PMMA, bis-acryl), ciments provisoires.", ar: "راتنجات (PMMA، بيس أكريل)، إسمنت مؤقّت.", en: "Resins (PMMA, bis-acryl), provisional cements." },
    { fr: "Mise en œuvre rapide, retrait aisé.", ar: "تنفيذ سريع وإزالة سهلة.", en: "Quick to place, easy to remove." },
    { fr: "Provisoires de prothèse fixée, obturations temporaires.", ar: "تعويضات مؤقّتة ثابتة، حشوات مؤقّتة.", en: "Fixed provisionals, temporary fillings." },
    { fr: "Résistance et étanchéité limitées dans le temps.", ar: "متانة وإحكام محدودان مع الوقت.", en: "Limited strength/seal over time." },
    { fr: "Protéger la pulpe et l'espace prothétique.", ar: "حماية اللبّ والمسافة التعويضية.", en: "Protect the pulp and prosthetic space." },
    ["Standard prosthodontics references"]),
];

export const MATERIALS: AcademyModule = {
  key: "materials",
  name: { fr: "Matériaux dentaires", ar: "المواد السنّية", en: "Dental materials" },
  blurb: { fr: "Composition, propriétés, indications et manipulation.", ar: "التركيب والخصائص والاستطبابات والاستعمال.", en: "Composition, properties, indications and manipulation." },
  groups: [
    { key: "resto", label: { fr: "Restaurateurs", ar: "ترميمية", en: "Restorative" } },
    { key: "endo", label: { fr: "Endodontiques", ar: "لبّية", en: "Endodontic" } },
    { key: "prosth", label: { fr: "Prothétiques", ar: "تعويضية", en: "Prosthetic" } },
  ],
  entries: MAT,
};
