import type { Tri } from "./types";

/**
 * Prescription & Medical Documents — EDUCATIONAL ONLY.
 *
 * This module teaches how to WRITE dental documents by hand. It is NOT a
 * document-generation or printing system: there is no PDF export, no printing
 * and no production of ready-to-use documents for real patients.
 *
 * Each lesson has three modes:
 *   LEARN     — purpose, when/who, required components, writing order, mistakes,
 *               terminology, and (for prescriptions) safety checks.
 *   MODEL     — a complete educational example using FICTIONAL patient data.
 *   PRACTICE  — an empty template the learner fills by hand, with a hint per
 *               field, a fictional scenario, and a compare-with-model option.
 *
 * Medication examples are standard, referenced regimens (not invented) and are
 * pedagogical only — never a prescription ready for real-world use.
 */

const t = (fr: string, ar: string, en: string): Tri => ({ fr, ar, en });

export interface DocField {
  key: string;
  label: Tri;
  /** PRACTICE: explains what belongs in this field. */
  hint: Tri;
  multiline?: boolean;
}

export interface DocLesson {
  id: string;
  group: string;
  title: Tri;
  learn: {
    purpose: Tri;
    whenUsed: Tri;
    whoWrites: Tri;
    components: Tri[];
    order: Tri[];
    mistakes: Tri[];
    terminology: Tri[];
  };
  /** Fictional clinical scenario to practise on. */
  scenario: Tri;
  /** PRACTICE fields the learner fills by hand. */
  fields: DocField[];
  /** Complete educational example with FICTIONAL data. */
  model: { fr: string; ar: string };
  /** Medication safety checks (prescriptions). */
  safety?: Tri[];
  references?: string[];
}

const REF = {
  ansm: "ANSM — Bon usage des médicaments et règles de prescription (recommandations en vigueur).",
  aae: "AAE/AHA — Antibiotic prophylaxis & use in endodontics/dentistry guidelines.",
  malamed: "Malamed SF. Handbook of Local Anesthesia. Elsevier.",
};

/** Shared header fields used by most documents. */
const hdr: DocField[] = [
  { key: "dentist", label: t("Praticien (nom, qualité)", "الطبيب (الاسم، الصفة)", "Practitioner (name, title)"), hint: t("Votre identité professionnelle et qualité (ex. chirurgien-dentiste).", "هويّتك المهنية وصفتك (مثلاً جرّاح أسنان).", "Your professional identity and title.") },
  { key: "patient", label: t("Patient (nom, âge)", "المريض (الاسم، العمر)", "Patient (name, age)"), hint: t("Identité du patient ; l'âge conditionne certaines doses.", "هويّة المريض؛ العمر يؤثّر في بعض الجرعات.", "Patient identity; age affects some doses.") },
  { key: "date", label: t("Date", "التاريخ", "Date"), hint: t("Date de rédaction ; ne jamais antidater.", "تاريخ التحرير؛ دون تأريخ رجعي.", "Date of writing; never backdate.") },
];

const RX_SAFETY: Tri[] = [
  t("Indication claire et justifiée.", "استطباب واضح ومبرّر.", "Clear, justified indication."),
  t("Allergies connues (ex. pénicilline) vérifiées.", "التحسّسات المعروفة (مثلاً البنسلين) مُتحقّق منها.", "Known allergies (e.g. penicillin) checked."),
  t("Contre-indications et pathologies (rénale, hépatique, grossesse) prises en compte.", "مضادّات الاستطباب والأمراض (كلوي، كبدي، حمل) في الحسبان.", "Contraindications and conditions (renal, hepatic, pregnancy) considered."),
  t("Interactions médicamenteuses recherchées.", "البحث عن التداخلات الدوائية.", "Drug interactions reviewed."),
  t("Âge et poids (surtout enfant) pris en compte pour la posologie.", "العمر والوزن (خاصّة الطفل) في حساب الجرعة.", "Age and weight (especially children) used for dosing."),
  t("Exigences locales de prescription respectées.", "احترام متطلّبات الوصف المحلّية.", "Local prescribing requirements respected."),
];

export const DOC_LESSONS: DocLesson[] = [
  {
    id: "doc-ordonnance",
    group: "prescription",
    title: t("Ordonnance médicale", "وصفة طبية", "Medical prescription"),
    learn: {
      purpose: t("Prescrire un ou plusieurs médicaments de façon sûre et traçable.", "وصف دواء أو أكثر بأمان وقابلية للتتبّع.", "Prescribe medication safely and traceably."),
      whenUsed: t("Après un acte, pour une infection, une douleur ou une pathologie bucco-dentaire.", "بعد إجراء، أو لعدوى أو ألم أو علّة فموية.", "After a procedure, or for infection, pain or an oral condition."),
      whoWrites: t("Le chirurgien-dentiste, dans le cadre de ses compétences.", "جرّاح الأسنان ضمن صلاحيّاته.", "The dentist, within scope of practice."),
      components: [
        t("En-tête : praticien et coordonnées.", "الترويسة: الطبيب وبياناته.", "Header: practitioner and contact."),
        t("Identité et âge du patient, date.", "هويّة المريض وعمره، التاريخ.", "Patient identity, age, date."),
        t("Pour chaque médicament : DCI, dosage, forme, voie, posologie, durée.", "لكلّ دواء: الاسم العلمي، العيار، الشكل، الطريق، الجرعة، المدّة.", "Per drug: INN, strength, form, route, regimen, duration."),
        t("Signature et cachet.", "التوقيع والختم.", "Signature and stamp."),
      ],
      order: [
        t("En-tête, puis patient/date.", "الترويسة ثمّ المريض/التاريخ.", "Header, then patient/date."),
        t("Liste des médicaments, un par ligne.", "قائمة الأدوية، دواء في كلّ سطر.", "Drug list, one per line."),
        t("Signature en bas.", "التوقيع في الأسفل.", "Signature at the bottom."),
      ],
      mistakes: [
        t("Omettre la durée ou la posologie précise.", "إغفال المدّة أو الجرعة الدقيقة.", "Omitting duration or precise dosing."),
        t("Abréviations ambiguës.", "اختصارات غامضة.", "Ambiguous abbreviations."),
        t("Oublier de vérifier allergies et interactions.", "نسيان التحقّق من التحسّس والتداخلات.", "Skipping allergy/interaction checks."),
      ],
      terminology: [
        t("DCI : dénomination commune internationale.", "الاسم العلمي الدولي (DCI).", "INN: international nonproprietary name."),
        t("Posologie : dose, fréquence, moment de prise.", "الجرعة: المقدار، التكرار، وقت التناول.", "Regimen: dose, frequency, timing."),
      ],
    },
    scenario: t("Patient fictif de 30 ans, sans allergie connue, après extraction simple ; vous prescrivez un antalgique.", "مريض افتراضي ٣٠ سنة، دون تحسّس معروف، بعد قلع بسيط؛ تصف مسكّناً.", "Fictional 30-y-o, no known allergy, after a simple extraction; you prescribe an analgesic."),
    fields: [
      ...hdr,
      { key: "meds", label: t("Médicaments (DCI, dose, voie, fréquence, durée)", "الأدوية (الاسم، الجرعة، الطريق، التكرار، المدّة)", "Medications (INN, dose, route, frequency, duration)"), hint: t("Un médicament par ligne, posologie complète.", "دواء في كلّ سطر، جرعة كاملة.", "One drug per line, full regimen."), multiline: true },
    ],
    model: {
      fr: "ORDONNANCE (exemple pédagogique — données fictives)\n\nDr Exemple, chirurgien-dentiste\nPatient fictif, 30 ans — Date : 00/00/0000\n\n1) Paracétamol 1 g, voie orale, 1 comprimé toutes les 6 h si douleur, sans dépasser 3 g/j, pendant 3 jours.\n\nSignature et cachet :\n\n(Exemple à vérifier selon le contexte clinique et les recommandations en vigueur.)",
      ar: "وصفة طبية (مثال تعليمي — بيانات افتراضية)\n\nالطبيب: مثال، جرّاح أسنان\nالمريض: افتراضي، ٣٠ سنة — التاريخ: ٠٠/٠٠/٠٠٠٠\n\n١) باراسيتامول ١ غ، فموياً، قرص كلّ ٦ ساعات عند الألم، دون تجاوز ٣ غ/اليوم، لمدّة ٣ أيّام.\n\nالتوقيع والختم:\n\n(مثال يُتحقّق منه حسب السياق السريري والتوصيات السارية.)",
    },
    safety: RX_SAFETY,
    references: [REF.ansm],
  },
  {
    id: "doc-ordonnance-postop",
    group: "prescription",
    title: t("Ordonnance post-opératoire", "وصفة بعد العملية", "Post-operative prescription"),
    learn: {
      purpose: t("Gérer douleur, inflammation et infection après un acte chirurgical.", "إدارة الألم والالتهاب والعدوى بعد إجراء جراحي.", "Manage pain, inflammation and infection after surgery."),
      whenUsed: t("Après extraction, chirurgie, acte invasif.", "بعد القلع أو الجراحة أو إجراء راضّ.", "After extraction, surgery or an invasive act."),
      whoWrites: t("Le chirurgien-dentiste.", "جرّاح الأسنان.", "The dentist."),
      components: [
        t("Antalgie adaptée à l'intensité prévisible.", "تسكين ملائم لشدّة متوقّعة.", "Analgesia matched to expected pain."),
        t("± anti-inflammatoire et/ou antibiotique si indiqué.", "± مضادّ التهاب و/أو صادّ عند الاستطباب.", "± anti-inflammatory and/or antibiotic if indicated."),
        t("Consignes post-opératoires (hygiène, bains de bouche, alimentation).", "تعليمات بعد العملية (النظافة، المضمضة، التغذية).", "Post-op instructions (hygiene, rinses, diet)."),
      ],
      order: [t("Antalgique, puis adjuvants, puis consignes.", "المسكّن ثمّ المساعدات ثمّ التعليمات.", "Analgesic, then adjuncts, then instructions.")],
      mistakes: [
        t("Prescrire un antibiotique sans indication.", "وصف صادّ دون استطباب.", "Prescribing an antibiotic without indication."),
        t("Oublier les consignes orales écrites.", "نسيان التعليمات المكتوبة.", "Omitting written instructions."),
      ],
      terminology: [t("Post-opératoire : après l'acte chirurgical.", "ما بعد العملية: بعد الإجراء الجراحي.", "Post-operative: after the surgical act.")],
    },
    scenario: t("Patient fictif après avulsion d'une dent de sagesse incluse, sans allergie.", "مريض افتراضي بعد قلع ضرس عقل منطمر، دون تحسّس.", "Fictional patient after removal of an impacted wisdom tooth, no allergy."),
    fields: [
      ...hdr,
      { key: "rx", label: t("Prescription (antalgie ± adjuvants)", "الوصفة (تسكين ± مساعدات)", "Prescription (analgesia ± adjuncts)"), hint: t("Adaptez à la douleur prévisible et aux antécédents.", "لائم بين الألم المتوقّع والسوابق.", "Match to expected pain and history."), multiline: true },
      { key: "advice", label: t("Consignes post-opératoires", "تعليمات بعد العملية", "Post-operative instructions"), hint: t("Glace, pas de bain de bouche à J0, alimentation molle, etc.", "ثلج، لا مضمضة في اليوم ٠، غذاء ليّن، إلخ.", "Ice, no rinsing on day 0, soft diet, etc."), multiline: true },
    ],
    model: {
      fr: "ORDONNANCE POST-OPÉRATOIRE (exemple pédagogique — données fictives)\n\n1) Paracétamol 1 g, 1 cp x3/j pendant 3 j (douleur).\n2) Bain de bouche antiseptique à partir de J1, 2x/j, 7 j.\n\nConsignes : glace les premières heures, pas de rinçage le jour de l'acte, alimentation molle et tiède.\n\n(Exemple à adapter — vérifier antécédents et recommandations.)",
      ar: "وصفة بعد العملية (مثال تعليمي — بيانات افتراضية)\n\n١) باراسيتامول ١ غ، قرص ٣ مرّات/اليوم لمدّة ٣ أيّام (ألم).\n٢) مضمضة مطهّرة بدءاً من اليوم الأوّل، مرّتان/اليوم، ٧ أيّام.\n\nتعليمات: ثلج في الساعات الأولى، لا مضمضة يوم الإجراء، غذاء ليّن فاتر.\n\n(مثال يُكيَّف — تحقّق من السوابق والتوصيات.)",
    },
    safety: RX_SAFETY,
    references: [REF.ansm],
  },
  {
    id: "doc-antalgiques",
    group: "prescription",
    title: t("Prescription d'antalgiques", "وصف المسكّنات", "Analgesic prescription"),
    learn: {
      purpose: t("Soulager la douleur selon une approche par paliers.", "تخفيف الألم وفق نهج متدرّج.", "Relieve pain using a stepped approach."),
      whenUsed: t("Douleur dentaire aiguë ou post-opératoire.", "ألم سنّي حادّ أو بعد العملية.", "Acute dental or post-operative pain."),
      whoWrites: t("Le chirurgien-dentiste.", "جرّاح الأسنان.", "The dentist."),
      components: [
        t("Palier adapté : paracétamol, puis AINS, puis associations si besoin.", "المستوى الملائم: باراسيتامول ثمّ مضادّات الالتهاب ثمّ التركيبات عند الحاجة.", "Adapted step: paracetamol, then NSAID, then combinations."),
        t("Dose maximale journalière et durée.", "الجرعة اليومية القصوى والمدّة.", "Maximum daily dose and duration."),
      ],
      order: [t("Antalgique de base, puis renfort si insuffisant.", "المسكّن الأساسي ثمّ التعزيز إن لم يكفِ.", "Baseline analgesic, then reinforcement if insufficient.")],
      mistakes: [
        t("Dépasser la dose maximale de paracétamol (hépatotoxicité).", "تجاوز الجرعة القصوى للباراسيتامول (سمّية كبدية).", "Exceeding paracetamol max dose (hepatotoxicity)."),
        t("AINS malgré contre-indication (ulcère, grossesse 3e trimestre, insuffisance rénale).", "مضادّ الالتهاب رغم مضادّ الاستطباب (قرحة، حمل الثلث الثالث، قصور كلوي).", "NSAID despite contraindication (ulcer, 3rd-trimester pregnancy, renal failure)."),
      ],
      terminology: [t("AINS : anti-inflammatoire non stéroïdien.", "مضادّ التهاب غير ستيرويدي (AINS).", "NSAID: non-steroidal anti-inflammatory.")],
    },
    scenario: t("Adulte fictif, 25 ans, pulpite aiguë, pas de contre-indication aux AINS.", "بالغ افتراضي، ٢٥ سنة، التهاب لبّ حادّ، دون مضادّ استطباب للمضادّات.", "Fictional 25-y-o, acute pulpitis, no NSAID contraindication."),
    fields: [
      ...hdr,
      { key: "rx", label: t("Antalgique(s) : DCI, dose, max/j, durée", "المسكّن(ات): الاسم، الجرعة، الحدّ/اليوم، المدّة", "Analgesic(s): INN, dose, max/day, duration"), hint: t("Indiquez la dose maximale journalière.", "اذكر الجرعة اليومية القصوى.", "State the maximum daily dose."), multiline: true },
    ],
    model: {
      fr: "ANTALGIE (exemple pédagogique — données fictives)\n\n1) Paracétamol 1 g, 1 cp toutes les 6 h si douleur, max 3 g/j, 3 j.\n2) Si insuffisant et absence de contre-indication : ibuprofène 400 mg, 1 cp x3/j au cours des repas, 3 j.\n\n(Exemple — vérifier contre-indications et interactions.)",
      ar: "تسكين (مثال تعليمي — بيانات افتراضية)\n\n١) باراسيتامول ١ غ، قرص كلّ ٦ ساعات عند الألم، حدّ ٣ غ/اليوم، ٣ أيّام.\n٢) إن لم يكفِ ودون مضادّ استطباب: إيبوبروفين ٤٠٠ مغ، قرص ٣ مرّات/اليوم مع الطعام، ٣ أيّام.\n\n(مثال — تحقّق من مضادّات الاستطباب والتداخلات.)",
    },
    safety: RX_SAFETY,
    references: [REF.ansm],
  },
  {
    id: "doc-antibiotiques",
    group: "prescription",
    title: t("Prescription d'antibiotiques", "وصف المضادّات الحيوية", "Antibiotic prescription"),
    learn: {
      purpose: t("Traiter une infection bactérienne avérée ou prévenir dans des cas précis.", "علاج عدوى جرثومية ثابتة أو الوقاية في حالات محدّدة.", "Treat a confirmed bacterial infection, or prophylaxis in specific cases."),
      whenUsed: t("Signes d'infection systémique/diffusion, ou prophylaxie selon recommandations.", "علامات عدوى جهازية/انتشار، أو وقاية حسب التوصيات.", "Signs of spreading/systemic infection, or guideline-based prophylaxis."),
      whoWrites: t("Le chirurgien-dentiste, selon les recommandations.", "جرّاح الأسنان وفق التوصيات.", "The dentist, per guidelines."),
      components: [
        t("Antibiotique de 1re intention, dose, durée courte et adaptée.", "صادّ الخطّ الأوّل، الجرعة، مدّة قصيرة ملائمة.", "First-line antibiotic, dose, short appropriate duration."),
        t("Alternative en cas d'allergie.", "بديل عند التحسّس.", "Alternative in case of allergy."),
      ],
      order: [t("Indication, puis molécule, dose et durée.", "الاستطباب ثمّ الجزيء والجرعة والمدّة.", "Indication, then molecule, dose and duration.")],
      mistakes: [
        t("Antibiotique pour une pulpite/un abcès drainable sans signe systémique.", "صادّ لالتهاب لبّ/خرّاج قابل للتصريف دون علامة جهازية.", "Antibiotic for pulpitis/drainable abscess without systemic signs."),
        t("Durée excessive favorisant les résistances.", "مدّة مفرطة تعزّز المقاومة.", "Excessive duration promoting resistance."),
      ],
      terminology: [t("Prophylaxie : prévention avant un acte chez un patient à risque.", "الوقاية: قبل إجراء لدى مريض عالي الخطورة.", "Prophylaxis: prevention before a procedure in at-risk patients.")],
    },
    scenario: t("Patient fictif avec cellulite d'origine dentaire et fièvre ; allergie à la pénicilline à prendre en compte.", "مريض افتراضي بخلويّة سنّية المنشأ وحُمّى؛ مع مراعاة تحسّس البنسلين.", "Fictional patient with dental cellulitis and fever; penicillin allergy to consider."),
    fields: [
      ...hdr,
      { key: "allergy", label: t("Allergies", "التحسّسات", "Allergies"), hint: t("Mentionnez toute allergie (ex. pénicilline) — change le choix.", "اذكر أيّ تحسّس (مثلاً البنسلين) — يغيّر الاختيار.", "Note any allergy (e.g. penicillin) — changes the choice.") },
      { key: "rx", label: t("Antibiotique : DCI, dose, fréquence, durée", "الصادّ: الاسم، الجرعة، التكرار، المدّة", "Antibiotic: INN, dose, frequency, duration"), hint: t("1re intention ou alternative si allergie.", "الخطّ الأوّل أو البديل عند التحسّس.", "First-line or alternative if allergic."), multiline: true },
    ],
    model: {
      fr: "ANTIBIOTHÉRAPIE (exemple pédagogique — données fictives)\n\nSi non allergique : amoxicilline 1 g, 1 cp x2/j, pendant la durée recommandée.\nSi allergie aux β-lactamines : macrolide (ex. azithromycine/clindamycine) selon recommandations.\n\n+ Geste local (drainage/traitement de la cause) indispensable.\n\n(Exemple — toujours vérifier allergies, recommandations locales et nécessité réelle.)",
      ar: "معالجة بالمضادّ (مثال تعليمي — بيانات افتراضية)\n\nإن لم يكن متحسّساً: أموكسيسيلّين ١ غ، قرص مرّتان/اليوم، للمدّة الموصى بها.\nعند تحسّس البيتالاكتام: ماكروليد (مثلاً أزيثرومايسين/كليندامايسين) حسب التوصيات.\n\n+ لا غنى عن العمل الموضعي (تصريف/علاج السبب).\n\n(مثال — تحقّق دائماً من التحسّس والتوصيات المحلّية والحاجة الفعلية.)",
    },
    safety: RX_SAFETY,
    references: [REF.ansm, REF.aae],
  },
  {
    id: "doc-autres-rx",
    group: "prescription",
    title: t("Autres médicaments dentaires", "أدوية سنّية أخرى", "Other dental medications"),
    learn: {
      purpose: t("Prescrire antiseptiques, antifongiques, antiviraux ou fluorures selon l'indication.", "وصف مطهّرات، مضادّات فطور، مضادّات فيروسات، أو فلورايد حسب الاستطباب.", "Prescribe antiseptics, antifungals, antivirals or fluoride as indicated."),
      whenUsed: t("Candidose, herpès, prévention carieuse, hygiène post-chirurgicale.", "داء المبيضّات، الهربس، الوقاية من التسوّس، النظافة بعد الجراحة.", "Candidiasis, herpes, caries prevention, post-surgical hygiene."),
      whoWrites: t("Le chirurgien-dentiste.", "جرّاح الأسنان.", "The dentist."),
      components: [t("Produit, forme (bain de bouche, gel), posologie et durée.", "المنتج، الشكل (مضمضة، هلام)، الجرعة والمدّة.", "Product, form (rinse, gel), regimen and duration.")],
      order: [t("Indication, produit, mode d'emploi.", "الاستطباب، المنتج، طريقة الاستعمال.", "Indication, product, directions.")],
      mistakes: [t("Chlorhexidine prolongée (colorations) ; mauvaise durée antifongique.", "كلورهكسيدين مطوّل (تصبّغات)؛ مدّة مضادّ الفطور الخاطئة.", "Prolonged chlorhexidine (staining); wrong antifungal duration.")],
      terminology: [t("Antiseptique : réduit la charge microbienne locale.", "مطهّر: يقلّل الحمل الجرثومي الموضعي.", "Antiseptic: reduces local microbial load.")],
    },
    scenario: t("Patient fictif avec candidose buccale sous prothèse ; pas de contre-indication.", "مريض افتراضي بداء مبيضّات فموي تحت تعويض؛ دون مضادّ استطباب.", "Fictional patient with denture-related oral candidiasis; no contraindication."),
    fields: [
      ...hdr,
      { key: "rx", label: t("Produit, forme, posologie, durée", "المنتج، الشكل، الجرعة، المدّة", "Product, form, regimen, duration"), hint: t("Précisez le mode d'application.", "حدّد طريقة التطبيق.", "Specify the application method."), multiline: true },
    ],
    model: {
      fr: "AUTRE PRESCRIPTION (exemple pédagogique — données fictives)\n\nCandidose : antifongique local (ex. gel oral) selon posologie recommandée + désinfection de la prothèse.\nBain de bouche à la chlorhexidine : usage limité dans le temps pour éviter les colorations.\n\n(Exemple — adapter à l'indication et vérifier les recommandations.)",
      ar: "وصفة أخرى (مثال تعليمي — بيانات افتراضية)\n\nداء المبيضّات: مضادّ فطور موضعي (مثلاً هلام فموي) حسب الجرعة الموصى بها + تطهير التعويض.\nمضمضة الكلورهكسيدين: استعمال محدود زمنياً تجنّباً للتصبّغ.\n\n(مثال — يُكيَّف حسب الاستطباب مع التحقّق من التوصيات.)",
    },
    safety: RX_SAFETY,
    references: [REF.ansm],
  },
  {
    id: "doc-demande-examen",
    group: "request",
    title: t("Demande d'examen complémentaire", "طلب فحص مكمّل", "Request for complementary exam"),
    learn: {
      purpose: t("Demander un examen (imagerie, biologie) utile au diagnostic.", "طلب فحص (تصوير، تحاليل) مفيد للتشخيص.", "Request an exam (imaging, labs) useful for diagnosis."),
      whenUsed: t("Besoin d'informations complémentaires avant décision.", "الحاجة لمعلومات إضافية قبل القرار.", "Need for additional information before deciding."),
      whoWrites: t("Le praticien demandeur.", "الطبيب الطالب.", "The requesting clinician."),
      components: [t("Examen précis demandé, renseignement clinique, question posée.", "الفحص المطلوب بدقّة، المعلومة السريرية، السؤال.", "Precise exam requested, clinical info, the question.")],
      order: [t("Identité, examen, renseignement clinique.", "الهويّة، الفحص، المعلومة السريرية.", "Identity, exam, clinical information.")],
      mistakes: [t("Demande vague sans renseignement clinique.", "طلب غامض دون معلومة سريرية.", "Vague request with no clinical information.")],
      terminology: [t("Renseignement clinique : contexte qui oriente l'examinateur.", "المعلومة السريرية: السياق الذي يوجّه الفاحص.", "Clinical information: context that guides the examiner.")],
    },
    scenario: t("Patient fictif : suspicion de kyste péri-apical nécessitant un CBCT.", "مريض افتراضي: اشتباه كيس حول-ذروي يتطلّب CBCT.", "Fictional patient: suspected peri-apical cyst needing a CBCT."),
    fields: [
      ...hdr,
      { key: "exam", label: t("Examen demandé + renseignement clinique", "الفحص المطلوب + المعلومة السريرية", "Requested exam + clinical info"), hint: t("Soyez précis sur la région et la question.", "كن دقيقاً في المنطقة والسؤال.", "Be precise about region and question."), multiline: true },
    ],
    model: {
      fr: "DEMANDE D'EXAMEN (exemple pédagogique — données fictives)\n\nExamen demandé : CBCT secteur 2.\nRenseignement clinique : lésion radioclaire péri-apicale sur 26, bilan avant traitement.\nQuestion : extension et rapports anatomiques ?\n\nDr Exemple — Date : 00/00/0000",
      ar: "طلب فحص (مثال تعليمي — بيانات افتراضية)\n\nالفحص المطلوب: CBCT للقطاع الثاني.\nالمعلومة السريرية: آفة شافّة حول-ذروية على ٢٦، تقييم قبل العلاج.\nالسؤال: الامتداد والعلاقات التشريحية؟\n\nالطبيب: مثال — التاريخ: ٠٠/٠٠/٠٠٠٠",
    },
    references: [REF.ansm],
  },
  {
    id: "doc-adressage",
    group: "referral",
    title: t("Lettre d'adressage", "رسالة إحالة", "Referral letter"),
    learn: {
      purpose: t("Adresser le patient à un confrère pour prise en charge.", "إحالة المريض إلى زميل للتكفّل.", "Refer the patient to a colleague for care."),
      whenUsed: t("Acte hors de votre champ ou nécessitant un plateau technique.", "إجراء خارج اختصاصك أو يتطلّب تجهيزات.", "Procedure outside your scope or needing special facilities."),
      whoWrites: t("Le praticien adresseur.", "الطبيب المُحيل.", "The referring clinician."),
      components: [t("Motif, résumé clinique, examens joints, formule de politesse.", "السبب، ملخّص سريري، الفحوص المرفقة، عبارة مجاملة.", "Reason, clinical summary, enclosed exams, courtesy.")],
      order: [t("Politesse, motif, résumé, remerciement, signature.", "مجاملة، سبب، ملخّص، شكر، توقيع.", "Courtesy, reason, summary, thanks, signature.")],
      mistakes: [t("Oublier le motif précis ou les examens réalisés.", "نسيان السبب الدقيق أو الفحوص المنجزة.", "Omitting the precise reason or completed exams.")],
      terminology: [t("Adressage : transfert de prise en charge vers un confrère.", "الإحالة: نقل التكفّل إلى زميل.", "Referral: transfer of care to a colleague.")],
    },
    scenario: t("Patient fictif à adresser pour avulsion chirurgicale complexe.", "مريض افتراضي للإحالة لقلع جراحي معقّد.", "Fictional patient to refer for complex surgical extraction."),
    fields: [
      ...hdr,
      { key: "to", label: t("Destinataire (confrère/service)", "المرسَل إليه (زميل/قسم)", "Recipient (colleague/service)"), hint: t("À qui adressez-vous le patient ?", "إلى من تُحيل المريض؟", "To whom are you referring?") },
      { key: "body", label: t("Motif + résumé clinique", "السبب + الملخّص السريري", "Reason + clinical summary"), hint: t("Résumez l'essentiel : histoire, acte souhaité.", "لخّص الجوهر: القصّة، الإجراء المطلوب.", "Summarise the essentials: history, desired act."), multiline: true },
    ],
    model: {
      fr: "LETTRE D'ADRESSAGE (exemple pédagogique — données fictives)\n\nCher Confrère,\n\nJe vous adresse mon patient (fictif) pour avulsion chirurgicale de 38 incluse.\nHistoire : péricoronarites récidivantes. Radiographie jointe.\n\nJe vous remercie de votre prise en charge.\nConfraternellement, Dr Exemple — 00/00/0000",
      ar: "رسالة إحالة (مثال تعليمي — بيانات افتراضية)\n\nزميلي العزيز،\n\nأحيل إليكم مريضي (افتراضي) لقلع جراحي للسنّ ٣٨ المنطمر.\nالقصّة: التهابات محيط التاج المتكرّرة. الأشعة مرفقة.\n\nشكراً لتكفّلكم.\nمع التحية، الطبيب مثال — ٠٠/٠٠/٠٠٠٠",
    },
    references: [REF.ansm],
  },
  {
    id: "doc-medecin-traitant",
    group: "referral",
    title: t("Lettre au médecin traitant", "رسالة إلى الطبيب المعالج", "Letter to the treating physician"),
    learn: {
      purpose: t("Informer le médecin et obtenir un avis avant un acte à risque.", "إعلام الطبيب والحصول على رأيه قبل إجراء ذي خطورة.", "Inform the physician and get advice before a risky act."),
      whenUsed: t("Patient sous anticoagulants, pathologie générale, polymédication.", "مريض على مضادّات التخثّر، مرض عامّ، تعدّد أدوية.", "Patient on anticoagulants, systemic disease, polypharmacy."),
      whoWrites: t("Le chirurgien-dentiste.", "جرّاح الأسنان.", "The dentist."),
      components: [t("Acte envisagé, question précise (ex. gestion anticoagulant), politesse.", "الإجراء المزمع، سؤال دقيق (مثلاً إدارة مضادّ التخثّر)، مجاملة.", "Planned act, precise question (e.g. anticoagulant management), courtesy.")],
      order: [t("Politesse, contexte, question, remerciement.", "مجاملة، سياق، سؤال، شكر.", "Courtesy, context, question, thanks.")],
      mistakes: [t("Question imprécise qui n'oriente pas la réponse.", "سؤال غير دقيق لا يوجّه الجواب.", "An imprecise question that does not guide the reply.")],
      terminology: [t("Médecin traitant : médecin référent du patient.", "الطبيب المعالج: الطبيب المرجعي للمريض.", "Treating physician: the patient's reference doctor.")],
    },
    scenario: t("Patient fictif sous anticoagulant avant extraction ; avis sur la conduite à tenir.", "مريض افتراضي على مضادّ التخثّر قبل قلع؛ طلب رأي في التصرّف.", "Fictional patient on an anticoagulant before extraction; advice on management."),
    fields: [
      ...hdr,
      { key: "question", label: t("Contexte + question précise", "السياق + السؤال الدقيق", "Context + precise question"), hint: t("Dites exactement ce que vous demandez.", "قل بالضبط ما تطلبه.", "State exactly what you are asking."), multiline: true },
    ],
    model: {
      fr: "LETTRE AU MÉDECIN TRAITANT (exemple pédagogique — données fictives)\n\nCher Confrère,\n\nMon patient (fictif) doit bénéficier d'une avulsion. Il est sous anticoagulant.\nJe souhaite votre avis sur la conduite à tenir et les éventuels examens nécessaires.\n\nJe vous remercie.\nDr Exemple — 00/00/0000",
      ar: "رسالة إلى الطبيب المعالج (مثال تعليمي — بيانات افتراضية)\n\nزميلي العزيز،\n\nمريضي (افتراضي) بحاجة إلى قلع، وهو على مضادّ للتخثّر.\nأرجو رأيكم في التصرّف المناسب والفحوص المحتملة اللازمة.\n\nشكراً لكم.\nالطبيب مثال — ٠٠/٠٠/٠٠٠٠",
    },
    references: [REF.ansm],
  },
  {
    id: "doc-avis-specialise",
    group: "referral",
    title: t("Demande d'avis spécialisé", "طلب رأي تخصّصي", "Request for specialist advice"),
    learn: {
      purpose: t("Obtenir l'avis d'un spécialiste sans forcément transférer le patient.", "الحصول على رأي أخصّائي دون نقل المريض بالضرورة.", "Get specialist advice without necessarily transferring the patient."),
      whenUsed: t("Doute diagnostique ou thérapeutique dans un domaine précis.", "شكّ تشخيصي أو علاجي في مجال محدّد.", "Diagnostic or therapeutic doubt in a specific field."),
      whoWrites: t("Le praticien demandeur.", "الطبيب الطالب.", "The requesting clinician."),
      components: [t("Spécialité ciblée, résumé, question, examens joints.", "التخصّص المستهدف، ملخّص، سؤال، فحوص مرفقة.", "Target specialty, summary, question, enclosed exams.")],
      order: [t("Spécialité, contexte, question.", "التخصّص، السياق، السؤال.", "Specialty, context, question.")],
      mistakes: [t("Ne pas joindre les examens disponibles.", "عدم إرفاق الفحوص المتاحة.", "Not enclosing available exams.")],
      terminology: [t("Avis spécialisé : expertise ponctuelle demandée à un spécialiste.", "الرأي التخصّصي: خبرة محدّدة تُطلب من أخصّائي.", "Specialist advice: targeted expertise requested from a specialist.")],
    },
    scenario: t("Patient fictif avec lésion muqueuse persistante ; avis en médecine orale.", "مريض افتراضي بآفة مخاطية مستمرّة؛ رأي في طبّ الفم.", "Fictional patient with a persistent mucosal lesion; oral-medicine advice."),
    fields: [
      ...hdr,
      { key: "specialty", label: t("Spécialité", "التخصّص", "Specialty"), hint: t("Précisez la spécialité consultée.", "حدّد التخصّص المستشار.", "Name the specialty consulted.") },
      { key: "question", label: t("Résumé + question", "ملخّص + سؤال", "Summary + question"), hint: t("Posez une question claire et unique si possible.", "اطرح سؤالاً واضحاً ومفرداً إن أمكن.", "Ask a clear, single question if possible."), multiline: true },
    ],
    model: {
      fr: "DEMANDE D'AVIS (exemple pédagogique — données fictives)\n\nSpécialité : médecine orale.\nRésumé : lésion blanche persistante de la muqueuse jugale (fictif), > 3 semaines.\nQuestion : indication de biopsie ?\n\nDr Exemple — 00/00/0000",
      ar: "طلب رأي (مثال تعليمي — بيانات افتراضية)\n\nالتخصّص: طبّ الفم.\nالملخّص: آفة بيضاء مستمرّة في مخاطية الخدّ (افتراضي)، أكثر من ٣ أسابيع.\nالسؤال: هل يُستطبّ أخذ خزعة؟\n\nالطبيب: مثال — ٠٠/٠٠/٠٠٠٠",
    },
    references: [REF.ansm],
  },
  {
    id: "doc-certificat",
    group: "certificate",
    title: t("Certificat médical", "شهادة طبية", "Medical certificate"),
    learn: {
      purpose: t("Attester par écrit de faits médicaux constatés.", "الإثبات الكتابي لوقائع طبّية معاينة.", "Attest in writing to observed medical facts."),
      whenUsed: t("Soins réalisés, incapacité temporaire, constat de lésion.", "علاج مُنجز، عجز مؤقّت، إثبات إصابة.", "Care provided, temporary incapacity, lesion statement."),
      whoWrites: t("Le praticien ayant examiné le patient.", "الطبيب الذي فحص المريض.", "The clinician who examined the patient."),
      components: [t("Identité, faits constatés uniquement, date, signature.", "الهويّة، الوقائع المعاينة فقط، التاريخ، التوقيع.", "Identity, observed facts only, date, signature.")],
      order: [t("Formule « Je soussigné… certifie… », faits, date, signature.", "صيغة «أنا الموقّع… أشهد…»، الوقائع، التاريخ، التوقيع.", "\"I, the undersigned… certify…\", facts, date, signature.")],
      mistakes: [
        t("Antidater ou attester de faits non constatés.", "تأريخ رجعي أو شهادة بوقائع غير معاينة.", "Backdating or attesting to facts not observed."),
        t("Interpréter des causes au lieu de décrire des constatations.", "تفسير الأسباب بدل وصف المعاينات.", "Interpreting causes instead of describing findings."),
      ],
      terminology: [t("Je soussigné(e) : formule attestant l'engagement du signataire.", "أنا الموقّع أدناه: صيغة تُثبت التزام الموقّع.", "\"The undersigned\": phrase attesting the signatory's commitment.")],
    },
    scenario: t("Patient fictif examiné ce jour ; certificat de soins réalisés.", "مريض افتراضي فُحص اليوم؛ شهادة بالعلاج المُنجز.", "Fictional patient examined today; certificate of care provided."),
    fields: [
      ...hdr,
      { key: "facts", label: t("Faits constatés", "الوقائع المعاينة", "Observed facts"), hint: t("Décrivez uniquement ce que vous avez constaté.", "صِف فقط ما عاينته.", "Describe only what you observed."), multiline: true },
    ],
    model: {
      fr: "CERTIFICAT MÉDICAL (exemple pédagogique — données fictives)\n\nJe soussigné, Dr Exemple, chirurgien-dentiste, certifie avoir examiné ce jour M. Patient (fictif) et avoir constaté : soins conservateurs réalisés sur une molaire.\n\nCertificat remis en main propre pour faire valoir ce que de droit.\nFait le 00/00/0000 — Signature :",
      ar: "شهادة طبية (مثال تعليمي — بيانات افتراضية)\n\nأنا الموقّع أدناه، الطبيب مثال، جرّاح أسنان، أشهد بأنّني فحصت اليوم السيّد المريض (افتراضي) وعاينت: علاجاً محافظاً مُنجزاً على رحى.\n\nسُلّمت هذه الشهادة لصاحبها لاستعمالها عند الاقتضاء.\nحُرّر في ٠٠/٠٠/٠٠٠٠ — التوقيع:",
    },
    references: [REF.ansm],
  },
  {
    id: "doc-cr-operatoire",
    group: "report",
    title: t("Compte rendu opératoire", "تقرير عملية جراحية", "Operative report"),
    learn: {
      purpose: t("Documenter précisément un acte chirurgical réalisé.", "التوثيق الدقيق لإجراء جراحي مُنجز.", "Precisely document a surgical procedure performed."),
      whenUsed: t("Après tout acte chirurgical (avulsion, chirurgie apicale…).", "بعد أيّ إجراء جراحي (قلع، جراحة ذروة…).", "After any surgical act (extraction, apical surgery…)."),
      whoWrites: t("L'opérateur.", "المُجري.", "The operator."),
      components: [t("Identité, acte, anesthésie, déroulement, constatations, suites.", "الهويّة، الإجراء، التخدير، السير، المعاينات، المآل.", "Identity, act, anaesthesia, course, findings, aftercare.")],
      order: [t("Contexte, acte, déroulement, suites et consignes.", "السياق، الإجراء، السير، المآل والتعليمات.", "Context, act, course, aftercare and instructions.")],
      mistakes: [t("Compte rendu vague, sans détail d'anesthésie ni de suites.", "تقرير غامض دون تفصيل التخدير والمآل.", "Vague report, no anaesthesia/aftercare detail.")],
      terminology: [t("Per-opératoire : pendant l'acte.", "أثناء العملية: خلال الإجراء.", "Intra-operative: during the act.")],
    },
    scenario: t("Avulsion chirurgicale fictive d'une 48 incluse sous anesthésie locale.", "قلع جراحي افتراضي للسنّ ٤٨ المنطمر تحت تخدير موضعي.", "Fictional surgical removal of an impacted 48 under local anaesthesia."),
    fields: [
      ...hdr,
      { key: "act", label: t("Acte + déroulement", "الإجراء + السير", "Act + course"), hint: t("Anesthésie, technique, constatations.", "التخدير، التقنية، المعاينات.", "Anaesthesia, technique, findings."), multiline: true },
      { key: "after", label: t("Suites et consignes", "المآل والتعليمات", "Aftercare and instructions"), hint: t("Prescriptions, consignes, rendez-vous de contrôle.", "الوصفات، التعليمات، موعد المراقبة.", "Prescriptions, instructions, review appointment."), multiline: true },
    ],
    model: {
      fr: "COMPTE RENDU OPÉRATOIRE (exemple pédagogique — données fictives)\n\nActe : avulsion chirurgicale de 48 incluse.\nAnesthésie locale. Lambeau, ostéotomie limitée, avulsion, révision, sutures.\nSuites simples attendues. Antalgie et consignes remises. Contrôle à 7 jours.\n\nDr Exemple — 00/00/0000",
      ar: "تقرير عملية جراحية (مثال تعليمي — بيانات افتراضية)\n\nالإجراء: قلع جراحي للسنّ ٤٨ المنطمر.\nتخدير موضعي. شريحة، قطع عظمي محدود، قلع، تنقية، خياطة.\nمآل بسيط متوقّع. سُلّمت الوصفة والتعليمات. مراقبة بعد ٧ أيّام.\n\nالطبيب: مثال — ٠٠/٠٠/٠٠٠٠",
    },
    references: [REF.ansm],
  },
  {
    id: "doc-cr-clinique",
    group: "report",
    title: t("Compte rendu clinique", "تقرير سريري", "Clinical report"),
    learn: {
      purpose: t("Synthétiser l'examen, le diagnostic et le plan pour le dossier/un confrère.", "تلخيص الفحص والتشخيص والخطة للملفّ/لزميل.", "Summarise exam, diagnosis and plan for the record/a colleague."),
      whenUsed: t("Bilan initial, synthèse de suivi, transmission d'information.", "تقييم أوّلي، تلخيص متابعة، نقل معلومة.", "Initial assessment, follow-up synthesis, information handover."),
      whoWrites: t("Le praticien.", "الطبيب.", "The clinician."),
      components: [t("Motif, examen, diagnostic, plan de traitement.", "السبب، الفحص، التشخيص، خطة العلاج.", "Reason, examination, diagnosis, treatment plan.")],
      order: [t("Motif → examen → diagnostic → plan.", "السبب ← الفحص ← التشخيص ← الخطة.", "Reason → exam → diagnosis → plan.")],
      mistakes: [t("Confondre constatations et interprétations.", "الخلط بين المعاينات والتفسيرات.", "Confusing findings with interpretations.")],
      terminology: [t("Synthèse : résumé structuré et hiérarchisé.", "التلخيص: ملخّص منظّم ومرتّب.", "Synthesis: a structured, prioritised summary.")],
    },
    scenario: t("Bilan initial fictif d'un patient consultant pour douleurs multiples.", "تقييم أوّلي افتراضي لمريض يستشير لآلام متعدّدة.", "Fictional initial assessment of a patient with multiple pains."),
    fields: [
      ...hdr,
      { key: "report", label: t("Motif, examen, diagnostic, plan", "السبب، الفحص، التشخيص، الخطة", "Reason, exam, diagnosis, plan"), hint: t("Structurez en sections claires.", "نظّم في أقسام واضحة.", "Structure into clear sections."), multiline: true },
    ],
    model: {
      fr: "COMPTE RENDU CLINIQUE (exemple pédagogique — données fictives)\n\nMotif : douleurs multiples.\nExamen : caries sur 16 et 26, gingivite généralisée.\nDiagnostic : pulpite réversible 16 ; maladie carieuse ; gingivite.\nPlan : assainissement, soins conservateurs, contrôle d'hygiène.\n\nDr Exemple — 00/00/0000",
      ar: "تقرير سريري (مثال تعليمي — بيانات افتراضية)\n\nالسبب: آلام متعدّدة.\nالفحص: تسوّس على ١٦ و٢٦، التهاب لثة معمّم.\nالتشخيص: التهاب لبّ عكوس ١٦؛ داء تسوّسي؛ التهاب لثة.\nالخطة: تصحاح، علاجات محافظة، ضبط النظافة.\n\nالطبيب: مثال — ٠٠/٠٠/٠٠٠٠",
    },
    references: [REF.ansm],
  },
  {
    id: "doc-transfert-urgence",
    group: "referral",
    title: t("Lettre de transfert ou d'urgence", "رسالة تحويل أو طوارئ", "Transfer or emergency letter"),
    learn: {
      purpose: t("Transférer sans délai un patient vers une structure adaptée.", "تحويل مريض دون تأخير إلى بنية ملائمة.", "Transfer a patient without delay to an appropriate facility."),
      whenUsed: t("Urgence (cellulite diffuse, hémorragie, traumatisme, détresse).", "طوارئ (خلويّة منتشرة، نزف، رضّ، ضائقة).", "Emergency (spreading cellulitis, haemorrhage, trauma, distress)."),
      whoWrites: t("Le praticien constatant l'urgence.", "الطبيب المعاين للطارئ.", "The clinician identifying the emergency."),
      components: [t("Caractère urgent, constatations, gestes déjà faits, destination.", "طابع الاستعجال، المعاينات، الإجراءات المُنجزة، الوجهة.", "Urgency, findings, actions already taken, destination.")],
      order: [t("Urgence en tête, faits, gestes réalisés, demande claire.", "الاستعجال في المقدّمة، الوقائع، الإجراءات، طلب واضح.", "Urgency first, facts, actions taken, clear request.")],
      mistakes: [t("Retarder le transfert pour rédiger ; aller à l'essentiel.", "تأخير التحويل لأجل الكتابة؛ اذهب للجوهر.", "Delaying transfer to write; be concise.")],
      terminology: [t("Transfert : orientation immédiate vers une structure d'accueil.", "التحويل: توجيه فوري إلى بنية استقبال.", "Transfer: immediate routing to a receiving facility.")],
    },
    scenario: t("Patient fictif avec cellulite cervico-faciale diffuse et fièvre : transfert hospitalier.", "مريض افتراضي بخلويّة رقبية-وجهية منتشرة وحُمّى: تحويل مستشفوي.", "Fictional patient with spreading cervicofacial cellulitis and fever: hospital transfer."),
    fields: [
      ...hdr,
      { key: "to", label: t("Structure d'accueil", "بنية الاستقبال", "Receiving facility"), hint: t("Où transférez-vous le patient ?", "إلى أين تحوّل المريض؟", "Where are you transferring the patient?") },
      { key: "body", label: t("Urgence + constatations + gestes réalisés", "الاستعجال + المعاينات + الإجراءات", "Urgency + findings + actions taken"), hint: t("Court et précis : l'essentiel pour la prise en charge immédiate.", "قصير ودقيق: الجوهر للتكفّل الفوري.", "Short and precise: essentials for immediate care."), multiline: true },
    ],
    model: {
      fr: "LETTRE D'URGENCE / TRANSFERT (exemple pédagogique — données fictives)\n\nURGENT.\nPatient (fictif) adressé pour cellulite cervico-faciale diffuse avec fièvre.\nConstatations : tuméfaction, trismus, dysphagie débutante.\nGestes : antalgie initiée, pas de drainage possible au cabinet.\nMerci de prendre en charge en urgence.\n\nDr Exemple — 00/00/0000",
      ar: "رسالة طوارئ / تحويل (مثال تعليمي — بيانات افتراضية)\n\nعاجل.\nالمريض (افتراضي) مُحال لخلويّة رقبية-وجهية منتشرة مع حُمّى.\nالمعاينات: تورّم، ضزز، عسر بلع مبتدئ.\nالإجراءات: بدء التسكين، تعذّر التصريف في العيادة.\nيُرجى التكفّل العاجل.\n\nالطبيب: مثال — ٠٠/٠٠/٠٠٠٠",
    },
    references: [REF.ansm],
  },
];

/** Group labels for the educational documents module. */
export const DOC_GROUPS: { key: string; label: Tri }[] = [
  { key: "prescription", label: t("Prescriptions", "الوصفات", "Prescriptions") },
  { key: "request", label: t("Demandes d'examen", "طلبات الفحص", "Exam requests") },
  { key: "referral", label: t("Lettres / adressage", "رسائل / إحالة", "Letters / referral") },
  { key: "certificate", label: t("Certificats", "الشهادات", "Certificates") },
  { key: "report", label: t("Comptes rendus", "التقارير", "Reports") },
];
