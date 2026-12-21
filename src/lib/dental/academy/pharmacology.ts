import type { AcademyModule, Entry, Tri, Block } from "./types";

/**
 * Dental pharmacology reference. Dosages are STANDARD, widely-published regimens
 * (ANSM, AHA prophylaxis guidance, Malamed for anesthetics); they are study
 * references, NOT a prescription. Always verify against current official sources
 * and adapt to the individual patient. No doses are invented.
 */

const H = {
  family: { fr: "Famille pharmacologique", ar: "العائلة الدوائية", en: "Pharmacological family" },
  mechanism: { fr: "Mécanisme d'action", ar: "آلية التأثير", en: "Mechanism of action" },
  indications: { fr: "Indications en odontologie", ar: "الاستطبابات في طبّ الأسنان", en: "Dental indications" },
  adult: { fr: "Posologie adulte (référence)", ar: "الجرعة عند البالغ (مرجعية)", en: "Adult dosage (reference)" },
  child: { fr: "Posologie pédiatrique (référence)", ar: "الجرعة عند الطفل (مرجعية)", en: "Pediatric dosage (reference)" },
  contra: { fr: "Contre-indications", ar: "مضادّات الاستطباب", en: "Contraindications" },
  adverse: { fr: "Effets indésirables", ar: "الآثار الجانبية", en: "Adverse effects" },
  interactions: { fr: "Interactions", ar: "التداخلات", en: "Interactions" },
  pregnancy: { fr: "Grossesse / allaitement", ar: "الحمل / الإرضاع", en: "Pregnancy / breastfeeding" },
  notes: { fr: "Notes cliniques", ar: "ملاحظات سريرية", en: "Clinical notes" },
} satisfies Record<string, Tri>;

interface DrugData {
  commercial?: string;
  family: Tri;
  mechanism: Tri;
  indications: Tri;
  adult: Tri;
  child: Tri;
  contra: Tri;
  adverse: Tri;
  interactions: Tri;
  pregnancy: Tri;
  notes?: Tri;
}

function drug(id: string, group: string, dci: Tri, d: DrugData, references: string[]): Entry {
  const blocks: Block[] = [
    { heading: H.family, body: d.family },
    { heading: H.mechanism, body: d.mechanism },
    { heading: H.indications, body: d.indications },
    { heading: H.adult, body: d.adult },
    { heading: H.child, body: d.child },
    { heading: H.contra, body: d.contra },
    { heading: H.adverse, body: d.adverse },
    { heading: H.interactions, body: d.interactions },
    { heading: H.pregnancy, body: d.pregnancy },
  ];
  if (d.notes) blocks.push({ heading: H.notes, body: d.notes });
  return {
    id,
    group,
    title: dci,
    subtitle: d.commercial ? { fr: d.commercial, ar: d.commercial, en: d.commercial } : undefined,
    tags: [d.family],
    blocks,
    references,
  };
}

const D: Entry[] = [
  drug(
    "dr-amoxicilline",
    "antibiotic",
    { fr: "Amoxicilline (DCI)", ar: "أموكسيسيلين (DCI)", en: "Amoxicillin (INN)" },
    {
      commercial: "Clamoxyl, Amoxil",
      family: { fr: "Antibiotique bêta-lactamine (aminopénicilline).", ar: "صادّ بيتالاكتام (أمينوبنسلين).", en: "Beta-lactam antibiotic (aminopenicillin)." },
      mechanism: { fr: "Inhibe la synthèse de la paroi bactérienne (PLP).", ar: "يثبّط تصنيع جدار الخلية البكتيرية (PBP).", en: "Inhibits bacterial cell-wall synthesis (PBPs)." },
      indications: { fr: "Infections odontogènes, prophylaxie de l'endocardite chez les patients à risque.", ar: "الإنتانات السنّية المنشأ، والوقاية من التهاب الشغاف لدى المعرّضين.", en: "Odontogenic infections; endocarditis prophylaxis in at-risk patients." },
      adult: { fr: "Infection : 1 g deux à trois fois/jour. Prophylaxie endocardite (AHA) : 2 g en dose unique, 30–60 min avant l'acte.", ar: "العدوى: 1 غ مرّتين إلى ثلاث يومياً. الوقاية من الشغاف (AHA): 2 غ جرعة واحدة قبل 30–60 دقيقة من الإجراء.", en: "Infection: 1 g two–three times daily. Endocarditis prophylaxis (AHA): 2 g single dose, 30–60 min before the procedure." },
      child: { fr: "Infection : ~50 mg/kg/jour en doses fractionnées. Prophylaxie : 50 mg/kg (max 2 g) en dose unique.", ar: "العدوى: ~50 ملغ/كغ/يوم على جرعات. الوقاية: 50 ملغ/كغ (بحدّ أقصى 2 غ) جرعة واحدة.", en: "Infection: ~50 mg/kg/day divided. Prophylaxis: 50 mg/kg (max 2 g) single dose." },
      contra: { fr: "Allergie aux pénicillines/bêta-lactamines.", ar: "التحسّس من البنسلينات/البيتالاكتام.", en: "Penicillin/beta-lactam allergy." },
      adverse: { fr: "Troubles digestifs, éruption, candidose, réactions allergiques.", ar: "اضطرابات هضمية، طفح، داء مبيضات، تفاعلات تحسّسية.", en: "GI upset, rash, candidiasis, allergic reactions." },
      interactions: { fr: "Méthotrexate (toxicité accrue), allopurinol (éruption).", ar: "الميثوتركسيت (زيادة السمّية)، الألوبورينول (طفح).", en: "Methotrexate (increased toxicity), allopurinol (rash)." },
      pregnancy: { fr: "Utilisable si nécessaire ; compatible avec l'allaitement.", ar: "يمكن استعماله عند الحاجة؛ متوافق مع الإرضاع.", en: "Usable if needed; compatible with breastfeeding." },
      notes: { fr: "Souvent associé au métronidazole pour couvrir les anaérobies.", ar: "يُشارك غالباً مع الميترونيدازول لتغطية اللاهوائيات.", en: "Often combined with metronidazole to cover anaerobes." },
    },
    ["ANSM — prescription des antibiotiques en odontologie", "AHA endocarditis prophylaxis guidance (2021 update)"],
  ),
  drug(
    "dr-amox-clav",
    "antibiotic",
    { fr: "Amoxicilline + acide clavulanique", ar: "أموكسيسيلين + حمض الكلافولانيك", en: "Amoxicillin–clavulanate" },
    {
      commercial: "Augmentin",
      family: { fr: "Aminopénicilline + inhibiteur de bêta-lactamase.", ar: "أمينوبنسلين + مثبّط بيتالاكتاماز.", en: "Aminopenicillin + beta-lactamase inhibitor." },
      mechanism: { fr: "Le clavulanate protège l'amoxicilline des bêta-lactamases.", ar: "يحمي الكلافولانات الأموكسيسيلين من إنزيمات البيتالاكتاماز.", en: "Clavulanate protects amoxicillin from beta-lactamases." },
      indications: { fr: "Infections résistantes à l'amoxicilline seule, certaines infections mixtes.", ar: "إنتانات مقاومة للأموكسيسيلين وحده، وبعض العداوى المختلطة.", en: "Infections resistant to amoxicillin alone; some mixed infections." },
      adult: { fr: "1 g (exprimé en amoxicilline) deux à trois fois/jour selon la préparation.", ar: "1 غ (محسوبة كأموكسيسيلين) مرّتين إلى ثلاث يومياً حسب المستحضر.", en: "1 g (as amoxicillin) two–three times daily depending on the formulation." },
      child: { fr: "~80 mg/kg/jour (fraction amoxicilline) en doses fractionnées.", ar: "~80 ملغ/كغ/يوم (جزء الأموكسيسيلين) على جرعات.", en: "~80 mg/kg/day (amoxicillin fraction) divided." },
      contra: { fr: "Allergie aux pénicillines ; antécédent d'atteinte hépatique à l'association.", ar: "التحسّس من البنسلينات؛ سابقة أذيّة كبدية من هذا المزيج.", en: "Penicillin allergy; prior hepatic injury with this combination." },
      adverse: { fr: "Diarrhée (plus fréquente), atteinte hépatique rare.", ar: "إسهال (أكثر شيوعاً)، أذيّة كبدية نادرة.", en: "Diarrhea (more common), rare hepatic injury." },
      interactions: { fr: "Idem amoxicilline ; prudence avec les anticoagulants (INR).", ar: "كالأموكسيسيلين؛ حذر مع مضادّات التخثّر (INR).", en: "As amoxicillin; caution with anticoagulants (INR)." },
      pregnancy: { fr: "Utilisable si indication ; compatible allaitement.", ar: "يمكن عند الاستطباب؛ متوافق مع الإرضاع.", en: "Usable when indicated; breastfeeding compatible." },
    },
    ["ANSM — prescription des antibiotiques en odontologie"],
  ),
  drug(
    "dr-metronidazole",
    "antibiotic",
    { fr: "Métronidazole (DCI)", ar: "ميترونيدازول (DCI)", en: "Metronidazole (INN)" },
    {
      commercial: "Flagyl",
      family: { fr: "Nitro-imidazolé (anti-anaérobie).", ar: "نيتروإيميدازول (مضادّ لاهوائيات).", en: "Nitroimidazole (anti-anaerobic)." },
      mechanism: { fr: "Altère l'ADN des bactéries anaérobies.", ar: "يُتلف DNA البكتيريا اللاهوائية.", en: "Damages anaerobic bacterial DNA." },
      indications: { fr: "Infections à anaérobies, souvent en association à l'amoxicilline.", ar: "عداوى اللاهوائيات، غالباً بالمشاركة مع الأموكسيسيلين.", en: "Anaerobic infections, often combined with amoxicillin." },
      adult: { fr: "500 mg trois fois/jour.", ar: "500 ملغ ثلاث مرّات يومياً.", en: "500 mg three times daily." },
      child: { fr: "~20–30 mg/kg/jour en doses fractionnées.", ar: "~20–30 ملغ/كغ/يوم على جرعات.", en: "~20–30 mg/kg/day divided." },
      contra: { fr: "Premier trimestre de grossesse (prudence), hypersensibilité.", ar: "الثلث الأوّل من الحمل (حذر)، فرط الحساسية.", en: "First trimester (caution), hypersensitivity." },
      adverse: { fr: "Goût métallique, troubles digestifs, neuropathie si prolongé.", ar: "طعم معدني، اضطرابات هضمية، اعتلال عصبي عند الإطالة.", en: "Metallic taste, GI upset, neuropathy if prolonged." },
      interactions: { fr: "Alcool (effet antabuse), potentialise les AVK (INR ↑).", ar: "الكحول (تأثير شبيه بالأنتابوز)، يعزّز مضادّات فيتامين K (ارتفاع INR).", en: "Alcohol (disulfiram-like reaction), potentiates VKAs (INR ↑)." },
      pregnancy: { fr: "Éviter au 1er trimestre sauf nécessité ; avis spécialisé.", ar: "يُتجنّب في الثلث الأوّل إلا للضرورة؛ استشارة مختصّة.", en: "Avoid in the first trimester unless necessary; seek specialist advice." },
      notes: { fr: "Conseiller d'éviter l'alcool pendant et 48 h après le traitement.", ar: "يُنصح بتجنّب الكحول أثناء العلاج و48 ساعة بعده.", en: "Advise avoiding alcohol during and 48 h after treatment." },
    },
    ["ANSM — prescription des antibiotiques en odontologie"],
  ),
  drug(
    "dr-clindamycine",
    "antibiotic",
    { fr: "Clindamycine (DCI)", ar: "كليندامايسين (DCI)", en: "Clindamycin (INN)" },
    {
      commercial: "Dalacine",
      family: { fr: "Lincosamide.", ar: "لينكوزاميد.", en: "Lincosamide." },
      mechanism: { fr: "Inhibe la synthèse protéique bactérienne (sous-unité 50S).", ar: "يثبّط تصنيع البروتين البكتيري (الوحدة 50S).", en: "Inhibits bacterial protein synthesis (50S subunit)." },
      indications: { fr: "Alternative en cas d'allergie aux bêta-lactamines (traitement).", ar: "بديل عند التحسّس من البيتالاكتام (للعلاج).", en: "Alternative when allergic to beta-lactams (treatment)." },
      adult: { fr: "300 mg trois à quatre fois/jour.", ar: "300 ملغ ثلاث إلى أربع مرّات يومياً.", en: "300 mg three–four times daily." },
      child: { fr: "Selon le poids, sur avis ; voie et dose adaptées à l'âge.", ar: "حسب الوزن وباستشارة؛ الطريق والجرعة حسب العمر.", en: "Weight-based, on advice; route/dose age-adapted." },
      contra: { fr: "Hypersensibilité ; antécédent de colite à C. difficile.", ar: "فرط الحساسية؛ سابقة التهاب قولون بالـC. difficile.", en: "Hypersensitivity; history of C. difficile colitis." },
      adverse: { fr: "Diarrhée, colite pseudomembraneuse (surveiller).", ar: "إسهال، التهاب قولون غشائي كاذب (مراقبة).", en: "Diarrhea, pseudomembranous colitis (monitor)." },
      interactions: { fr: "Curarisants (effet majoré).", ar: "مُرخيات العضلات (تعزيز التأثير).", en: "Neuromuscular blockers (enhanced effect)." },
      pregnancy: { fr: "Utilisable si nécessaire ; avis spécialisé.", ar: "يمكن عند الحاجة؛ استشارة مختصّة.", en: "Usable if needed; specialist advice." },
      notes: { fr: "L'AHA ne recommande plus la clindamycine pour la prophylaxie de l'endocardite (mise à jour 2021).", ar: "لم تعُد AHA توصي بالكليندامايسين للوقاية من التهاب الشغاف (تحديث 2021).", en: "AHA no longer recommends clindamycin for endocarditis prophylaxis (2021 update)." },
    },
    ["AHA endocarditis prophylaxis guidance (2021 update)"],
  ),
  drug(
    "dr-paracetamol",
    "analgesic",
    { fr: "Paracétamol (DCI)", ar: "باراسيتامول (DCI)", en: "Paracetamol / Acetaminophen" },
    {
      commercial: "Doliprane, Efferalgan",
      family: { fr: "Antalgique / antipyrétique (non AINS).", ar: "مسكّن/خافض حرارة (ليس من مضادّات الالتهاب غير الستيرويدية).", en: "Analgesic/antipyretic (non-NSAID)." },
      mechanism: { fr: "Action centrale ; mécanisme non entièrement élucidé.", ar: "تأثير مركزي؛ الآلية غير موضّحة تماماً.", en: "Central action; mechanism not fully understood." },
      indications: { fr: "Douleur dentaire légère à modérée ; 1re intention en cas de contre-indication aux AINS.", ar: "ألم سنّي خفيف إلى متوسّط؛ خيار أوّل عند مضادّ استطباب مضادّات الالتهاب.", en: "Mild–moderate dental pain; first line when NSAIDs are contraindicated." },
      adult: { fr: "1 g jusqu'à 3–4 fois/jour ; ne pas dépasser 3–4 g/jour (selon le terrain).", ar: "1 غ حتى 3–4 مرّات يومياً؛ دون تجاوز 3–4 غ/يوم (حسب الحالة).", en: "1 g up to 3–4 times/day; do not exceed 3–4 g/day (patient-dependent)." },
      child: { fr: "15 mg/kg toutes les 6 h ; maximum 60 mg/kg/jour.", ar: "15 ملغ/كغ كلّ 6 ساعات؛ بحدّ أقصى 60 ملغ/كغ/يوم.", en: "15 mg/kg every 6 h; max 60 mg/kg/day." },
      contra: { fr: "Insuffisance hépatocellulaire sévère ; hypersensibilité.", ar: "قصور كبدي شديد؛ فرط الحساسية.", en: "Severe hepatocellular insufficiency; hypersensitivity." },
      adverse: { fr: "Rares aux doses usuelles ; hépatotoxicité en cas de surdosage.", ar: "نادرة بالجرعات المعتادة؛ سمّية كبدية عند الجرعة الزائدة.", en: "Rare at usual doses; hepatotoxicity in overdose." },
      interactions: { fr: "Prudence avec les AVK en usage prolongé.", ar: "حذر مع مضادّات فيتامين K عند الاستعمال المطوّل.", en: "Caution with VKAs on prolonged use." },
      pregnancy: { fr: "Antalgique de choix pendant la grossesse et l'allaitement.", ar: "المسكّن المفضّل أثناء الحمل والإرضاع.", en: "Analgesic of choice in pregnancy and breastfeeding." },
    },
    ["ANSM — bon usage du paracétamol"],
  ),
  drug(
    "dr-ibuprofene",
    "nsaid",
    { fr: "Ibuprofène (DCI)", ar: "إيبوبروفين (DCI)", en: "Ibuprofen (INN)" },
    {
      commercial: "Advil, Nurofen",
      family: { fr: "Anti-inflammatoire non stéroïdien (AINS).", ar: "مضادّ التهاب غير ستيرويدي (NSAID).", en: "Non-steroidal anti-inflammatory drug (NSAID)." },
      mechanism: { fr: "Inhibe les cyclo-oxygénases (COX-1/COX-2), ↓ prostaglandines.", ar: "يثبّط إنزيمات COX-1/COX-2 فيقلّل البروستاغلاندينات.", en: "Inhibits cyclo-oxygenases (COX-1/COX-2), reducing prostaglandins." },
      indications: { fr: "Douleur inflammatoire dentaire (pulpite, post-opératoire).", ar: "الألم السنّي الالتهابي (التهاب لبّ، بعد العمل).", en: "Inflammatory dental pain (pulpitis, post-op)." },
      adult: { fr: "400 mg toutes les 6–8 h selon besoin ; respecter la dose maximale indiquée sur la notice.", ar: "400 ملغ كلّ 6–8 ساعات حسب الحاجة؛ مع احترام الجرعة القصوى في النشرة.", en: "400 mg every 6–8 h as needed; respect the maximum on the label." },
      child: { fr: "5–10 mg/kg toutes les 6–8 h (si non contre-indiqué).", ar: "5–10 ملغ/كغ كلّ 6–8 ساعات (إن لم يُمنع).", en: "5–10 mg/kg every 6–8 h (if not contraindicated)." },
      contra: { fr: "Ulcère gastroduodénal, insuffisance rénale, 3e trimestre de grossesse, allergie aux AINS.", ar: "قرحة هضمية، قصور كلوي، الثلث الثالث من الحمل، تحسّس من مضادّات الالتهاب.", en: "Peptic ulcer, renal impairment, third trimester of pregnancy, NSAID allergy." },
      adverse: { fr: "Gastralgies, risque hémorragique digestif, rétention hydrosodée.", ar: "ألم معدي، خطر نزف هضمي، احتباس ماء وصوديوم.", en: "Gastric pain, GI bleeding risk, fluid/sodium retention." },
      interactions: { fr: "Anticoagulants, autres AINS, IEC/diurétiques, lithium, méthotrexate.", ar: "مضادّات التخثّر، مضادّات التهاب أخرى، مثبّطات ACE/مدرّات، الليثيوم، الميثوتركسيت.", en: "Anticoagulants, other NSAIDs, ACE inhibitors/diuretics, lithium, methotrexate." },
      pregnancy: { fr: "Contre-indiqué au 3e trimestre ; éviter sauf avis au 1er/2e.", ar: "ممنوع في الثلث الثالث؛ يُتجنّب في الأوّل/الثاني إلا باستشارة.", en: "Contraindicated in the third trimester; avoid in first/second without advice." },
    },
    ["ANSM — bon usage des AINS"],
  ),
  drug(
    "dr-lidocaine",
    "anesthetic",
    { fr: "Lidocaïne (DCI)", ar: "ليدوكائين (DCI)", en: "Lidocaine (INN)" },
    {
      commercial: "Xylocaïne",
      family: { fr: "Anesthésique local amide.", ar: "مخدّر موضعي أميدي.", en: "Amide local anesthetic." },
      mechanism: { fr: "Bloque les canaux sodiques, empêchant la conduction nerveuse.", ar: "يسدّ قنوات الصوديوم فيمنع النقل العصبي.", en: "Blocks sodium channels, preventing nerve conduction." },
      indications: { fr: "Anesthésie par infiltration ou bloc tronculaire.", ar: "تخدير بالتسريب أو بلوك العصب.", en: "Infiltration or nerve-block anesthesia." },
      adult: { fr: "Lidocaïne 2 % avec vasoconstricteur : dose maximale ~7 mg/kg, sans dépasser ~500 mg (réf. Malamed).", ar: "ليدوكائين 2% مع مضيّق أوعية: الجرعة القصوى ~7 ملغ/كغ، دون تجاوز ~500 ملغ (مرجع مالاميد).", en: "Lidocaine 2% with vasoconstrictor: max ~7 mg/kg, not exceeding ~500 mg (Malamed)." },
      child: { fr: "Calcul strict selon le poids (mg/kg) ; limiter le nombre de carpules.", ar: "حساب دقيق حسب الوزن (ملغ/كغ)؛ وتحديد عدد الخراطيش.", en: "Strict weight-based calculation (mg/kg); limit cartridge number." },
      contra: { fr: "Allergie aux amides (rare) ; prudence cardiopathie, troubles de conduction.", ar: "تحسّس من الأميدات (نادر)؛ حذر في أمراض القلب واضطرابات النقل.", en: "Amide allergy (rare); caution in cardiac/conduction disorders." },
      adverse: { fr: "Toxicité systémique si surdosage/injection intravasculaire (SNC, cardiaque).", ar: "سمّية جهازية عند الجرعة الزائدة/الحقن الوعائي (جهاز عصبي، قلبي).", en: "Systemic toxicity if overdose/intravascular (CNS, cardiac)." },
      interactions: { fr: "Vasoconstricteur : prudence avec certains cardiopathes, antidépresseurs.", ar: "مضيّق الأوعية: حذر لدى بعض مرضى القلب ومضادّات الاكتئاب.", en: "Vasoconstrictor: caution in some cardiac patients, antidepressants." },
      pregnancy: { fr: "Utilisable aux doses usuelles ; aspiration indispensable.", ar: "يمكن بالجرعات المعتادة؛ السحب قبل الحقن ضروري.", en: "Usable at usual doses; aspiration essential." },
    },
    ["Malamed, Handbook of Local Anesthesia"],
  ),
  drug(
    "dr-articaine",
    "anesthetic",
    { fr: "Articaïne (DCI)", ar: "أرتيكائين (DCI)", en: "Articaine (INN)" },
    {
      commercial: "Septanest, Ubistesin",
      family: { fr: "Anesthésique local amide (avec groupe thiophène).", ar: "مخدّر موضعي أميدي (بمجموعة ثيوفين).", en: "Amide local anesthetic (thiophene ring)." },
      mechanism: { fr: "Blocage des canaux sodiques ; bonne diffusion osseuse.", ar: "سدّ قنوات الصوديوم؛ انتشار عظمي جيّد.", en: "Sodium-channel blockade; good bone diffusion." },
      indications: { fr: "Anesthésie en infiltration (efficacité élevée en maxillaire).", ar: "تخدير بالتسريب (فعالية عالية في الفكّ العلوي).", en: "Infiltration anesthesia (high efficacy in the maxilla)." },
      adult: { fr: "Articaïne 4 % avec adrénaline : dose maximale ~7 mg/kg (réf. Malamed).", ar: "أرتيكائين 4% مع أدرينالين: الجرعة القصوى ~7 ملغ/كغ (مرجع مالاميد).", en: "Articaine 4% with epinephrine: max ~7 mg/kg (Malamed)." },
      child: { fr: "Non recommandée avant 4 ans ; calcul mg/kg strict au-delà.", ar: "لا يُنصح به قبل 4 سنوات؛ وحساب ملغ/كغ دقيق بعدها.", en: "Not recommended under 4 years; strict mg/kg calculation beyond." },
      contra: { fr: "Allergie aux amides ; prudence déficit en cholinestérase.", ar: "تحسّس من الأميدات؛ حذر في عوز الكولينستراز.", en: "Amide allergy; caution in cholinesterase deficiency." },
      adverse: { fr: "Paresthésies rapportées (surtout blocs) ; toxicité si surdosage.", ar: "تنمّلات مُبلّغ عنها (خاصة البلوكات)؛ سمّية عند الجرعة الزائدة.", en: "Reported paresthesia (especially blocks); toxicity if overdosed." },
      interactions: { fr: "Idem anesthésiques avec vasoconstricteur.", ar: "كالمخدّرات مع مضيّق الأوعية.", en: "As for anesthetics with vasoconstrictor." },
      pregnancy: { fr: "Aux doses usuelles si nécessaire ; aspiration.", ar: "بالجرعات المعتادة عند الحاجة؛ مع السحب.", en: "At usual doses if needed; aspirate." },
    },
    ["Malamed, Handbook of Local Anesthesia"],
  ),
  drug(
    "dr-chlorhexidine",
    "antiseptic",
    { fr: "Chlorhexidine (bain de bouche)", ar: "كلورهيكسيدين (غسول فموي)", en: "Chlorhexidine (mouthwash)" },
    {
      commercial: "Paroex, Eludril",
      family: { fr: "Antiseptique bis-biguanide.", ar: "مطهّر من فئة البيسبيغوانيد.", en: "Bis-biguanide antiseptic." },
      mechanism: { fr: "Altère la membrane bactérienne ; substantivité prolongée.", ar: "يُتلف غشاء الخلية البكتيرية؛ فعل متبقٍّ مطوّل.", en: "Disrupts the bacterial membrane; prolonged substantivity." },
      indications: { fr: "Contrôle de plaque adjuvant, post-chirurgie, gingivite.", ar: "ضبط اللويحة كعلاج مساعد، بعد الجراحة، التهاب اللثة.", en: "Adjunct plaque control, post-surgery, gingivitis." },
      adult: { fr: "0,12–0,2 % : rincer ~10–15 mL pendant 30 s, deux fois/jour, en cures courtes.", ar: "0.12–0.2%: المضمضة بـ~10–15 مل لمدّة 30 ثانية مرّتين يومياً لفترات قصيرة.", en: "0.12–0.2%: rinse ~10–15 mL for 30 s, twice daily, short courses." },
      child: { fr: "Usage limité chez le jeune enfant (risque d'ingestion) ; avis.", ar: "استعمال محدود عند صغار الأطفال (خطر الابتلاع)؛ باستشارة.", en: "Limited use in young children (ingestion risk); advice needed." },
      contra: { fr: "Hypersensibilité à la chlorhexidine.", ar: "فرط الحساسية للكلورهيكسيدين.", en: "Hypersensitivity to chlorhexidine." },
      adverse: { fr: "Coloration dentaire réversible, altération du goût, desquamation muqueuse.", ar: "تصبّغ سنّي عكوس، تغيّر الطعم، تقشّر مخاطي.", en: "Reversible tooth staining, taste alteration, mucosal desquamation." },
      interactions: { fr: "Inactivée par les dentifrices (laver de propos distinct, à distance).", ar: "يُثبّط بمعجون الأسنان (يُفصل بينهما زمنياً).", en: "Inactivated by toothpaste (separate the two in time)." },
      pregnancy: { fr: "Usage topique considéré sûr.", ar: "الاستعمال الموضعي يُعدّ آمناً.", en: "Topical use considered safe." },
    },
    ["Standard antiseptic prescribing references"],
  ),
  drug(
    "dr-miconazole",
    "antifungal",
    { fr: "Miconazole (gel buccal)", ar: "ميكونازول (جل فموي)", en: "Miconazole (oral gel)" },
    {
      commercial: "Daktarin gel buccal",
      family: { fr: "Antifongique azolé.", ar: "مضادّ فطريات من فئة الآزول.", en: "Azole antifungal." },
      mechanism: { fr: "Inhibe la synthèse de l'ergostérol de la membrane fongique.", ar: "يثبّط تصنيع الإرغوستيرول في غشاء الفطر.", en: "Inhibits fungal membrane ergosterol synthesis." },
      indications: { fr: "Candidose buccale (muguet, stomatite).", ar: "داء المبيضات الفموي (القلاع، التهاب الفم).", en: "Oral candidiasis (thrush, stomatitis)." },
      adult: { fr: "Gel buccal appliqué plusieurs fois/jour après les repas (selon notice).", ar: "جل فموي يُطبّق عدّة مرّات يومياً بعد الطعام (حسب النشرة).", en: "Oral gel applied several times/day after meals (per label)." },
      child: { fr: "Nourrisson : risque de fausse route ; précautions et avis.", ar: "الرضيع: خطر الاستنشاق؛ احتياطات واستشارة.", en: "Infants: aspiration risk; precautions and advice." },
      contra: { fr: "Allergie aux azolés ; association aux AVK et à certains médicaments.", ar: "تحسّس من الآزولات؛ مشاركة مع مضادّات فيتامين K وبعض الأدوية.", en: "Azole allergy; combination with VKAs and certain drugs." },
      adverse: { fr: "Irritation locale, troubles digestifs.", ar: "تهيّج موضعي، اضطرابات هضمية.", en: "Local irritation, GI upset." },
      interactions: { fr: "Interaction majeure avec les AVK (↑ INR), sulfamides, statines.", ar: "تداخل مهمّ مع مضادّات فيتامين K (↑ INR)، السلفاميد، الستاتينات.", en: "Major interaction with VKAs (↑ INR), sulfonylureas, statins." },
      pregnancy: { fr: "Avis médical ; préférer les mesures locales simples.", ar: "باستشارة طبية؛ وتُفضّل التدابير الموضعية البسيطة.", en: "Medical advice; prefer simple local measures." },
    },
    ["Antifungal prescribing references"],
  ),
  drug(
    "dr-aciclovir",
    "antiviral",
    { fr: "Aciclovir (DCI)", ar: "أسيكلوفير (DCI)", en: "Aciclovir (INN)" },
    {
      commercial: "Zovirax",
      family: { fr: "Antiviral (analogue nucléosidique).", ar: "مضادّ فيروسي (نظير نيوكليوزيد).", en: "Antiviral (nucleoside analogue)." },
      mechanism: { fr: "Inhibe l'ADN polymérase virale (HSV).", ar: "يثبّط بوليميراز DNA الفيروسي (HSV).", en: "Inhibits viral DNA polymerase (HSV)." },
      indications: { fr: "Herpès labial/buccal, primo-infection herpétique (selon la forme).", ar: "الحلأ الشفوي/الفموي والعدوى الأوّلية (حسب الشكل).", en: "Herpes labialis/oral, primary herpetic infection (per presentation)." },
      adult: { fr: "Topique (crème 5 %) dès les prodromes ; voie orale selon l'indication et l'avis médical.", ar: "موضعي (كريم 5%) عند البوادر؛ والفموي حسب الاستطباب والاستشارة الطبية.", en: "Topical (5% cream) at prodrome; oral route per indication and medical advice." },
      child: { fr: "Posologie adaptée au poids et à l'indication, sur avis.", ar: "الجرعة حسب الوزن والاستطباب وباستشارة.", en: "Dose adapted to weight/indication, on advice." },
      contra: { fr: "Hypersensibilité ; adapter en insuffisance rénale.", ar: "فرط الحساسية؛ يُعدّل في القصور الكلوي.", en: "Hypersensitivity; adjust in renal impairment." },
      adverse: { fr: "Topique : irritation ; oral : digestif, céphalées.", ar: "موضعي: تهيّج؛ فموي: هضمي، صداع.", en: "Topical: irritation; oral: GI, headache." },
      interactions: { fr: "Prudence avec les néphrotoxiques (voie générale).", ar: "حذر مع الأدوية السامّة للكلية (الطريق الجهازي).", en: "Caution with nephrotoxic drugs (systemic route)." },
      pregnancy: { fr: "Sur avis médical.", ar: "باستشارة طبية.", en: "On medical advice." },
    },
    ["Antiviral prescribing references"],
  ),
];

export const PHARMACOLOGY: AcademyModule = {
  key: "pharmacology",
  name: { fr: "Pharmacologie dentaire", ar: "علم الأدوية السنّي", en: "Dental pharmacology" },
  blurb: {
    fr: "Référence d'étude. Les posologies sont des schémas standards publiés, à vérifier et à adapter au patient — ce n'est pas une prescription.",
    ar: "مرجع دراسي. الجرعات مخطّطات قياسية منشورة يجب التحقّق منها وتكييفها مع المريض — وليست وصفة طبية.",
    en: "Study reference. Dosages are standard published regimens to verify and adapt to the patient — not a prescription.",
  },
  groups: [
    { key: "antibiotic", label: { fr: "Antibiotiques", ar: "صادّات حيوية", en: "Antibiotics" } },
    { key: "analgesic", label: { fr: "Antalgiques", ar: "مسكّنات", en: "Analgesics" } },
    { key: "nsaid", label: { fr: "AINS", ar: "مضادّات الالتهاب", en: "NSAIDs" } },
    { key: "anesthetic", label: { fr: "Anesthésiques", ar: "مخدّرات", en: "Anesthetics" } },
    { key: "antiseptic", label: { fr: "Antiseptiques", ar: "مطهّرات", en: "Antiseptics" } },
    { key: "antifungal", label: { fr: "Antifongiques", ar: "مضادّات فطريات", en: "Antifungals" } },
    { key: "antiviral", label: { fr: "Antiviraux", ar: "مضادّات فيروسات", en: "Antivirals" } },
  ],
  entries: D,
};
