import type { AcademyModule, Entry, Tri, Block } from "./types";

/** Canonical block headings reused by every protocol. */
const H = {
  indications: { fr: "Indications", ar: "الاستطبابات", en: "Indications" },
  precautions: { fr: "Contre-indications et précautions", ar: "مضادّات الاستطباب والاحتياطات", en: "Contraindications & precautions" },
  instruments: { fr: "Instruments requis", ar: "الأدوات المطلوبة", en: "Required instruments" },
  materials: { fr: "Matériaux requis", ar: "المواد المطلوبة", en: "Required materials" },
  steps: { fr: "Procédure étape par étape", ar: "الإجراء خطوة بخطوة", en: "Step-by-step procedure" },
  checkpoints: { fr: "Points de contrôle cliniques", ar: "نقاط التحقّق السريرية", en: "Clinical checkpoints" },
  errors: { fr: "Erreurs fréquentes", ar: "أخطاء شائعة", en: "Common errors" },
  complications: { fr: "Complications", ar: "المضاعفات", en: "Complications" },
  postop: { fr: "Conseils post-opératoires", ar: "تعليمات ما بعد العمل", en: "Postoperative instructions" },
} satisfies Record<string, Tri>;

interface ProtoData {
  indications: Tri[];
  precautions: Tri[];
  instruments?: Tri[];
  materials?: Tri[];
  steps: Tri[];
  checkpoints?: Tri[];
  errors?: Tri[];
  complications?: Tri[];
  postop?: Tri[];
}

function proto(id: string, group: string, title: Tri, subtitle: Tri, d: ProtoData, references: string[]): Entry {
  const blocks: Block[] = [
    { heading: H.indications, bullets: d.indications },
    { heading: H.precautions, bullets: d.precautions },
  ];
  if (d.instruments) blocks.push({ heading: H.instruments, bullets: d.instruments });
  if (d.materials) blocks.push({ heading: H.materials, bullets: d.materials });
  blocks.push({ heading: H.steps, bullets: d.steps, ordered: true });
  if (d.checkpoints) blocks.push({ heading: H.checkpoints, bullets: d.checkpoints });
  if (d.errors) blocks.push({ heading: H.errors, bullets: d.errors });
  if (d.complications) blocks.push({ heading: H.complications, bullets: d.complications });
  if (d.postop) blocks.push({ heading: H.postop, bullets: d.postop });
  return { id, group, title, subtitle, blocks, references };
}

const P: Entry[] = [
  proto(
    "pr-consultation",
    "general",
    { fr: "Consultation dentaire initiale", ar: "الاستشارة السنّية الأولى", en: "Initial dental consultation" },
    { fr: "Anamnèse, examen et plan de traitement.", ar: "القصّة والفحص وخطّة العلاج.", en: "History, examination and treatment plan." },
    {
      indications: [{ fr: "Tout nouveau patient ou bilan périodique.", ar: "كلّ مريض جديد أو فحص دوري.", en: "Any new patient or periodic review." }],
      precautions: [{ fr: "Recueillir les antécédents médicaux et les traitements en cours.", ar: "جمع السوابق الطبية والأدوية الحالية.", en: "Collect medical history and current medications." }],
      instruments: [{ fr: "Miroir, sonde, précelle, sonde parodontale.", ar: "مرآة، مسبار، ملقط، مسبار لثوي.", en: "Mirror, explorer, tweezers, periodontal probe." }],
      steps: [
        { fr: "Motif de consultation et anamnèse médicale/dentaire.", ar: "سبب الزيارة والقصّة الطبية/السنّية.", en: "Chief complaint and medical/dental history." },
        { fr: "Examen exo- puis endo-buccal (muqueuses, dents, parodonte).", ar: "فحص خارج ثمّ داخل الفم (الأغشية، الأسنان، اللثة).", en: "Extra- then intra-oral exam (mucosa, teeth, periodontium)." },
        { fr: "Examens complémentaires (radiographies) si justifiés.", ar: "فحوص مكمّلة (أشعة) عند التبرير.", en: "Adjunct exams (radiographs) when justified." },
        { fr: "Diagnostic, plan de traitement hiérarchisé et consentement.", ar: "التشخيص وخطّة علاج متدرّجة والموافقة.", en: "Diagnosis, staged treatment plan and consent." },
      ],
      checkpoints: [{ fr: "Dossier complet, risques médicaux identifiés.", ar: "ملفّ كامل وتحديد المخاطر الطبية.", en: "Complete record; medical risks identified." }],
    },
    ["Standard clinical examination references"],
  ),
  proto(
    "pr-anesthesie",
    "general",
    { fr: "Anesthésie locale", ar: "التخدير الموضعي", en: "Local anesthesia" },
    { fr: "Infiltration et bloc tronculaire.", ar: "التسريب والتخدير الناحي.", en: "Infiltration and nerve block." },
    {
      indications: [{ fr: "Contrôle de la douleur pour tout acte invasif.", ar: "ضبط الألم لأيّ إجراء جراحي.", en: "Pain control for invasive procedures." }],
      precautions: [
        { fr: "Aspiration avant injection pour éviter l'injection intravasculaire.", ar: "السحب قبل الحقن لتفادي الحقن داخل الوعاء.", en: "Aspirate before injecting to avoid intravascular injection." },
        { fr: "Prudence avec les vasoconstricteurs chez les cardiopathes non équilibrés.", ar: "الحذر من مضيّقات الأوعية لدى مرضى القلب غير المستقرّين.", en: "Caution with vasoconstrictors in uncontrolled cardiac patients." },
      ],
      instruments: [{ fr: "Seringue à aspiration, aiguilles courtes/longues.", ar: "محقنة ساحبة، إبر قصيرة/طويلة.", en: "Aspirating syringe, short/long needles." }],
      materials: [{ fr: "Carpules d'anesthésique (ex. lidocaïne, articaïne).", ar: "خراطيش مخدّر (مثل ليدوكائين، أرتيكائين).", en: "Anesthetic cartridges (e.g. lidocaine, articaine)." }],
      steps: [
        { fr: "Anesthésie de surface au point de ponction.", ar: "تخدير سطحي في موضع الوخز.", en: "Topical anesthesia at the puncture site." },
        { fr: "Repérage anatomique (apex pour infiltration, épine de Spix pour bloc).", ar: "تحديد المعالم (الذروة للتسريب، الشوكة لبلوك العصب السنخي).", en: "Anatomic landmarks (apex for infiltration, lingula for IAN block)." },
        { fr: "Aspiration puis injection lente.", ar: "السحب ثمّ الحقن ببطء.", en: "Aspirate then inject slowly." },
        { fr: "Vérifier l'installation de l'anesthésie avant l'acte.", ar: "التأكّد من بدء التخدير قبل الإجراء.", en: "Confirm onset before the procedure." },
      ],
      complications: [{ fr: "Hématome, anesthésie insuffisante, lésion nerveuse transitoire.", ar: "ورم دموي، تخدير غير كافٍ، أذيّة عصبية عابرة.", en: "Hematoma, inadequate anesthesia, transient nerve injury." }],
    },
    ["Malamed, Handbook of Local Anesthesia"],
  ),
  proto(
    "pr-caries",
    "conservateur",
    { fr: "Gestion de la carie", ar: "إدارة النخر", en: "Caries management" },
    { fr: "De la détection à l'éviction raisonnée.", ar: "من الكشف إلى الإزالة المدروسة.", en: "From detection to selective removal." },
    {
      indications: [{ fr: "Lésion carieuse cavitaire ou active progressive.", ar: "آفة نخرية متكهّفة أو نشطة متقدّمة.", en: "Cavitated or active progressive caries." }],
      precautions: [{ fr: "Préserver la dentine péri-pulpaire (éviction sélective).", ar: "الحفاظ على العاج حول اللبّ (إزالة انتقائية).", en: "Preserve peripulpal dentin (selective removal)." }],
      steps: [
        { fr: "Évaluer l'activité et le risque carieux individuel.", ar: "تقييم نشاط النخر وخطورته الفردية.", en: "Assess caries activity and individual risk." },
        { fr: "Éviction de la dentine infectée en périphérie jusqu'au dentine saine.", ar: "إزالة العاج المصاب محيطياً حتى العاج السليم.", en: "Remove infected dentin peripherally to sound dentin." },
        { fr: "Éviction sélective près de la pulpe pour éviter l'exposition.", ar: "إزالة انتقائية قرب اللبّ لتفادي التعرية.", en: "Selective removal near the pulp to avoid exposure." },
        { fr: "Restauration adhésive étanche.", ar: "ترميم لاصق محكم.", en: "Sealed adhesive restoration." },
      ],
      errors: [{ fr: "Sur-éviction entraînant une exposition pulpaire évitable.", ar: "إفراط في الإزالة يسبّب تعرية لبّية كان يمكن تفاديها.", en: "Over-removal causing avoidable pulp exposure." }],
    },
    ["Schwendicke, Managing Carious Lesions: consensus recommendations"],
  ),
  proto(
    "pr-composite",
    "conservateur",
    { fr: "Restauration en composite", ar: "الترميم بالكمبوزيت", en: "Composite restoration" },
    { fr: "Technique adhésive directe.", ar: "تقنية لاصقة مباشرة.", en: "Direct adhesive technique." },
    {
      indications: [{ fr: "Caries et fractures des dents antérieures/postérieures.", ar: "نخور وكسور الأسنان الأمامية/الخلفية.", en: "Caries and fractures of anterior/posterior teeth." }],
      precautions: [{ fr: "Isolation stricte (digue) ; gérer la rétraction de prise.", ar: "عزل صارم (حاجز مطّاطي)؛ إدارة انكماش التصلّب.", en: "Strict isolation (rubber dam); manage shrinkage." }],
      materials: [{ fr: "Système adhésif, composite, matrice/coin.", ar: "نظام لاصق، كمبوزيت، مصفوفة/إسفين.", en: "Adhesive system, composite, matrix/wedge." }],
      steps: [
        { fr: "Pose de la digue et préparation a minima.", ar: "وضع الحاجز المطّاطي والتحضير الأدنى.", en: "Rubber dam and minimally invasive prep." },
        { fr: "Mordançage/adhésif selon la stratégie choisie.", ar: "الحفر/اللاصق حسب الإستراتيجية.", en: "Etch/adhesive per the chosen strategy." },
        { fr: "Mise en place par incréments et photopolymérisation.", ar: "الوضع على طبقات والتصليب الضوئي.", en: "Incremental placement and light-curing." },
        { fr: "Réglage de l'occlusion, finition et polissage.", ar: "ضبط الإطباق والإنهاء والتلميع.", en: "Occlusal adjustment, finishing and polishing." },
      ],
      errors: [{ fr: "Contamination salivaire, excès cervical, point de contact absent.", ar: "تلوّث لعابي، فائض عنقي، غياب نقطة التماس.", en: "Saliva contamination, cervical excess, open contact." }],
    },
    ["Summitt's Fundamentals of Operative Dentistry"],
  ),
  proto(
    "pr-endo",
    "endodontie",
    { fr: "Traitement endodontique", ar: "المعالجة اللبّية", en: "Endodontic treatment" },
    { fr: "Cleaning-shaping-obturation.", ar: "تنظيف-تشكيل-حشو.", en: "Clean, shape, obturate." },
    {
      indications: [{ fr: "Pulpite irréversible, nécrose, parodontite apicale.", ar: "التهاب لبّ غير عكوس، نخر، التهاب حول الذروة.", en: "Irreversible pulpitis, necrosis, apical periodontitis." }],
      precautions: [{ fr: "Digue obligatoire ; asepsie ; radiographies de contrôle.", ar: "الحاجز المطّاطي إلزامي؛ تعقيم؛ صور مراقبة.", en: "Mandatory rubber dam; asepsis; control radiographs." }],
      materials: [{ fr: "Limes NiTi, hypochlorite, EDTA, gutta-percha, ciment.", ar: "مبارد NiTi، هيبوكلوريت، EDTA، غوتابركا، إسمنت.", en: "NiTi files, hypochlorite, EDTA, gutta-percha, sealer." }],
      steps: [
        { fr: "Cavité d'accès et repérage de tous les canaux.", ar: "فتحة الوصول وتحديد كلّ القنوات.", en: "Access cavity and locate all canals." },
        { fr: "Longueur de travail (localisateur + radio).", ar: "طول العمل (محدّد الذروة + أشعة).", en: "Working length (locator + radiograph)." },
        { fr: "Mise en forme avec irrigation abondante.", ar: "التشكيل مع ريّ وفير.", en: "Shaping with copious irrigation." },
        { fr: "Séchage et obturation tridimensionnelle.", ar: "التجفيف والحشو ثلاثي الأبعاد.", en: "Dry and obturate three-dimensionally." },
        { fr: "Restauration coronaire étanche.", ar: "ترميم تاجي محكم.", en: "Sealed coronal restoration." },
      ],
      complications: [{ fr: "Fracture d'instrument, perforation, douleur post-opératoire.", ar: "كسر أداة، انثقاب، ألم بعد العمل.", en: "Instrument fracture, perforation, post-op pain." }],
    },
    ["Cohen's Pathways of the Pulp", "ESE Quality Guidelines"],
  ),
  proto(
    "pr-extraction",
    "chirurgie",
    { fr: "Avulsion dentaire", ar: "قلع الأسنان", en: "Dental extraction" },
    { fr: "Extraction simple.", ar: "القلع البسيط.", en: "Simple extraction." },
    {
      indications: [{ fr: "Dent non conservable, indication orthodontique/prothétique.", ar: "سنّ غير قابل للحفظ، استطباب تقويمي/تعويضي.", en: "Non-restorable tooth, ortho/prosthetic indication." }],
      precautions: [{ fr: "Bilan hémostase, antécédents (biphosphonates, anticoagulants).", ar: "تقييم الإرقاء والسوابق (بيسفوسفونات، مضادّات تخثّر).", en: "Hemostasis review, history (bisphosphonates, anticoagulants)." }],
      instruments: [{ fr: "Syndesmotome, élévateur, davier adapté.", ar: "مفكّك رباط، رافعة، كلّابة مناسبة.", en: "Periotome, elevator, appropriate forceps." }],
      steps: [
        { fr: "Anesthésie et syndesmotomie.", ar: "تخدير وفكّ الرباط.", en: "Anesthesia and luxation of the ligament." },
        { fr: "Luxation progressive puis traction contrôlée.", ar: "خلع تدريجي ثمّ شدّ مضبوط.", en: "Progressive luxation then controlled traction." },
        { fr: "Révision alvéolaire et compression ; conseils d'hémostase.", ar: "مراجعة السنخ والضغط؛ نصائح الإرقاء.", en: "Socket inspection and compression; hemostasis advice." },
      ],
      postop: [
        { fr: "Mordre une compresse 30–60 min ; éviter de cracher/fumer.", ar: "عضّ شاش 30–60 دقيقة؛ تجنّب البصق/التدخين.", en: "Bite gauze 30–60 min; avoid spitting/smoking." },
        { fr: "Pas de bain de bouche le 1er jour ; antalgiques si besoin.", ar: "لا مضمضة في اليوم الأوّل؛ مسكّنات عند الحاجة.", en: "No rinsing day 1; analgesics as needed." },
      ],
      complications: [{ fr: "Alvéolite, hémorragie, fracture radiculaire.", ar: "التهاب السنخ، نزف، كسر جذري.", en: "Dry socket, bleeding, root fracture." }],
    },
    ["Hupp, Contemporary Oral and Maxillofacial Surgery"],
  ),
  proto(
    "pr-prep-fixe",
    "prothese",
    { fr: "Préparation prothétique fixée", ar: "تحضير التعويض الثابت", en: "Fixed prosthetic preparation" },
    { fr: "Préparation pour couronne périphérique.", ar: "تحضير لتاج محيطي.", en: "Full-coverage crown preparation." },
    {
      indications: [{ fr: "Délabrement important, dent dépulpée, pilier de bridge.", ar: "تخرّب كبير، سنّ معالج لبّياً، دعامة جسر.", en: "Major breakdown, endodontically treated tooth, bridge abutment." }],
      precautions: [{ fr: "Respect de l'espace biologique et de l'économie tissulaire.", ar: "احترام العرض البيولوجي والاقتصاد النسيجي.", en: "Respect biologic width and tissue economy." }],
      steps: [
        { fr: "Réduction occlusale puis axiale selon le matériau.", ar: "تخفيض إطباقي ثمّ محوري حسب المادة.", en: "Occlusal then axial reduction per material." },
        { fr: "Ligne de finition nette et lisse.", ar: "خطّ إنهاء واضح وأملس.", en: "Clear, smooth finish line." },
        { fr: "Finition, éviction gingivale et empreinte.", ar: "الإنهاء وإبعاد اللثة والطبعة.", en: "Finishing, gingival displacement and impression." },
        { fr: "Temporisation.", ar: "تعويض مؤقّت.", en: "Provisional restoration." },
      ],
      errors: [{ fr: "Sous-réduction, contre-dépouille, limite sous-gingivale excessive.", ar: "نقص تخفيض، تحدّب عكسي، حدّ تحت-لثوي مفرط.", en: "Under-reduction, undercut, excessive subgingival margin." }],
    },
    ["Rosenstiel, Contemporary Fixed Prosthodontics"],
  ),
  proto(
    "pr-empreinte",
    "prothese",
    { fr: "Empreintes dentaires", ar: "الطبعات السنّية", en: "Dental impressions" },
    { fr: "Élastomères et empreinte optique.", ar: "الإيلاستومرات والطبعة الرقمية.", en: "Elastomers and digital scanning." },
    {
      indications: [{ fr: "Confection de prothèses fixées/amovibles, gouttières.", ar: "صنع التعويضات الثابتة/المتحرّكة والجبائر.", en: "Fixed/removable prostheses, splints." }],
      precautions: [{ fr: "Champ sec, gestion des tissus mous, désinfection de l'empreinte.", ar: "حقل جافّ، إدارة الأنسجة الرخوة، تعقيم الطبعة.", en: "Dry field, soft-tissue management, impression disinfection." }],
      materials: [{ fr: "Silicones (addition), porte-empreinte, scanner intra-oral.", ar: "سيليكون (إضافي)، حامل طبعة، ماسح داخل فموي.", en: "Addition silicones, tray, intra-oral scanner." }],
      steps: [
        { fr: "Choix et essayage du porte-empreinte.", ar: "اختيار وتجربة حامل الطبعة.", en: "Select and try the tray." },
        { fr: "Éviction gingivale pour enregistrer la limite.", ar: "إبعاد اللثة لتسجيل الحدّ.", en: "Gingival displacement to capture the margin." },
        { fr: "Injection light-body puis heavy-body, prise sans mouvement.", ar: "حقن الطور الخفيف ثمّ الثقيل، التصلّب دون حركة.", en: "Light-body then heavy-body, set undisturbed." },
        { fr: "Contrôle de l'enregistrement des limites.", ar: "التحقّق من تسجيل الحدود.", en: "Verify the margins are captured." },
      ],
    },
    ["Rosenstiel, Contemporary Fixed Prosthodontics"],
  ),
  proto(
    "pr-scellement",
    "prothese",
    { fr: "Scellement / collage prothétique", ar: "تثبيت/لصق التعويض", en: "Prosthetic cementation" },
    { fr: "Assemblage des restaurations.", ar: "تثبيت الترميمات.", en: "Luting of restorations." },
    {
      indications: [{ fr: "Mise en place définitive d'une couronne, inlay, bridge.", ar: "التثبيت النهائي لتاج أو حشوة أو جسر.", en: "Definitive seating of a crown, inlay or bridge." }],
      precautions: [{ fr: "Essayage, contrôle de l'adaptation et de l'occlusion avant scellement.", ar: "التجربة وفحص التكيّف والإطباق قبل التثبيت.", en: "Try-in, check fit and occlusion before luting." }],
      materials: [{ fr: "Ciment adapté (CVIMAR, colle résineuse selon le cas).", ar: "إسمنت مناسب (RMGIC، لاصق راتنجي حسب الحالة).", en: "Appropriate cement (RMGIC, resin cement as indicated)." }],
      steps: [
        { fr: "Préparation des surfaces (intrados et dent).", ar: "تحضير الأسطح (داخل الترميم والسنّ).", en: "Surface preparation (intaglio and tooth)." },
        { fr: "Application du ciment, mise en place et maintien.", ar: "وضع الإسمنت والإدخال والتثبيت.", en: "Apply cement, seat and hold." },
        { fr: "Élimination des excès, contrôle occlusal final.", ar: "إزالة الفائض والتحقّق الإطباقي النهائي.", en: "Remove excess, final occlusal check." },
      ],
      errors: [{ fr: "Excès de ciment sous-gingival (risque de péri-implantite/parodontite).", ar: "فائض إسمنت تحت اللثة (خطر التهاب حول الزرعة/اللثة).", en: "Subgingival cement excess (peri-implantitis/periodontitis risk)." }],
    },
    ["Rosenstiel, Contemporary Fixed Prosthodontics"],
  ),
  proto(
    "pr-adhesion",
    "conservateur",
    { fr: "Procédures adhésives", ar: "الإجراءات اللاصقة", en: "Adhesive procedures" },
    { fr: "Mordançage et systèmes adhésifs.", ar: "الحفر وأنظمة اللصق.", en: "Etching and adhesive systems." },
    {
      indications: [{ fr: "Collage de composites, facettes, attelles.", ar: "لصق الكمبوزيت والقشور والجبائر.", en: "Bonding composites, veneers, splints." }],
      precautions: [{ fr: "Humidité contrôlée ; respecter les temps de chaque étape.", ar: "رطوبة مضبوطة؛ احترام أزمنة كلّ خطوة.", en: "Controlled moisture; respect each step's timing." }],
      steps: [
        { fr: "Mordançage à l'acide orthophosphorique (émail +).", ar: "الحفر بحمض الأورثوفوسفوريك (المينا +).", en: "Phosphoric-acid etch (enamel especially)." },
        { fr: "Application de l'adhésif et évaporation du solvant.", ar: "تطبيق اللاصق وتبخير المذيب.", en: "Apply adhesive and evaporate solvent." },
        { fr: "Photopolymérisation selon le fabricant.", ar: "التصليب الضوئي حسب الشركة.", en: "Light-cure per manufacturer." },
      ],
      errors: [{ fr: "Sur-séchage de la dentine, contamination, sous-polymérisation.", ar: "إفراط تجفيف العاج، تلوّث، نقص التصليب.", en: "Over-drying dentin, contamination, under-curing." }],
    },
    ["Summitt's Fundamentals of Operative Dentistry"],
  ),
  proto(
    "pr-complications",
    "urgence",
    { fr: "Gestion des complications", ar: "إدارة المضاعفات", en: "Management of complications" },
    { fr: "Hémorragie, alvéolite, œdème.", ar: "النزف، التهاب السنخ، الوذمة.", en: "Bleeding, dry socket, swelling." },
    {
      indications: [{ fr: "Complications per- ou post-opératoires.", ar: "مضاعفات أثناء أو بعد العمل.", en: "Intra- or post-operative complications." }],
      precautions: [{ fr: "Réévaluer l'état général et orienter si nécessaire.", ar: "إعادة تقييم الحالة العامة والإحالة عند اللزوم.", en: "Reassess general status; refer when needed." }],
      steps: [
        { fr: "Hémorragie : compression, hémostatiques locaux, sutures.", ar: "النزف: ضغط، مرقئات موضعية، خياطة.", en: "Bleeding: compression, local hemostatics, sutures." },
        { fr: "Alvéolite : irrigation douce, pansement alvéolaire, antalgiques.", ar: "التهاب السنخ: ريّ لطيف، ضمادة سنخية، مسكّنات.", en: "Dry socket: gentle irrigation, dressing, analgesics." },
        { fr: "Œdème/infection : évaluer drainage et antibiothérapie si indiquée.", ar: "وذمة/عدوى: تقييم التصريف والصادّات عند الاستطباب.", en: "Swelling/infection: assess drainage and antibiotics if indicated." },
      ],
    },
    ["Hupp, Contemporary Oral and Maxillofacial Surgery"],
  ),
  proto(
    "pr-urgences",
    "urgence",
    { fr: "Urgences dentaires", ar: "الطوارئ السنّية", en: "Dental emergencies" },
    { fr: "Douleur aiguë, traumatisme, infection.", ar: "ألم حادّ، رضّ، عدوى.", en: "Acute pain, trauma, infection." },
    {
      indications: [{ fr: "Pulpite aiguë, abcès, fracture, avulsion traumatique.", ar: "التهاب لبّ حادّ، خرّاج، كسر، خلع رضّي.", en: "Acute pulpitis, abscess, fracture, traumatic avulsion." }],
      precautions: [{ fr: "Évaluer les signes de gravité (trismus, dysphagie, fièvre, cellulite).", ar: "تقييم علامات الخطورة (ضزز، عسر بلع، حمّى، التهاب نسيج خلوي).", en: "Assess red flags (trismus, dysphagia, fever, cellulitis)." }],
      steps: [
        { fr: "Soulager la douleur et traiter la cause (pulpe, drainage).", ar: "تخفيف الألم ومعالجة السبب (اللبّ، التصريف).", en: "Relieve pain and treat the cause (pulp, drainage)." },
        { fr: "Avulsion de dent permanente : réimplantation rapide, milieu adapté (lait, sérum).", ar: "خلع سنّ دائم: إعادة غرس سريعة في وسط مناسب (حليب، محلول ملحي).", en: "Avulsed permanent tooth: prompt replantation in a suitable medium (milk, saline)." },
        { fr: "Orientation hospitalière si signes d'extension.", ar: "الإحالة للمستشفى عند علامات الانتشار.", en: "Hospital referral if spreading signs appear." },
      ],
    },
    ["IADT Guidelines for the management of traumatic dental injuries"],
  ),
];

export const PROTOCOLS: AcademyModule = {
  key: "protocols",
  name: { fr: "Protocoles cliniques", ar: "البروتوكولات السريرية", en: "Clinical protocols" },
  blurb: { fr: "Fiches pratiques structurées : indications, étapes, précautions.", ar: "بطاقات عملية منظّمة: الاستطبابات والخطوات والاحتياطات.", en: "Structured practice sheets: indications, steps, precautions." },
  groups: [
    { key: "general", label: { fr: "Général", ar: "عامّ", en: "General" } },
    { key: "conservateur", label: { fr: "Conservateur", ar: "محافظ", en: "Conservative" } },
    { key: "endodontie", label: { fr: "Endodontie", ar: "لبّية", en: "Endodontics" } },
    { key: "chirurgie", label: { fr: "Chirurgie", ar: "جراحة", en: "Surgery" } },
    { key: "prothese", label: { fr: "Prothèse", ar: "تعويضات", en: "Prosthetics" } },
    { key: "urgence", label: { fr: "Urgence", ar: "طوارئ", en: "Emergency" } },
  ],
  entries: P,
};
