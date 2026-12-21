/**
 * "Did you know?" dental facts — a self-contained, trilingual (fr/ar/en),
 * scientifically accurate starter collection plus pure selection helpers.
 * Rendered in the app's current locale (ar/fr); en is carried for completeness.
 * No invented trivia — each fact reflects standard dental-science references.
 */

export type Tri = { fr: string; ar: string; en: string };

export type FactCategory =
  | "anatomy"
  | "biology"
  | "histology"
  | "physiology"
  | "pharmacology"
  | "clinical"
  | "materials"
  | "radiology"
  | "pathology"
  | "history";

export interface DentalFact {
  id: string;
  category: FactCategory;
  title: Tri;
  body: Tri;
  reference?: string;
}

export const FACT_CATEGORIES: FactCategory[] = [
  "anatomy",
  "biology",
  "histology",
  "physiology",
  "pharmacology",
  "clinical",
  "materials",
  "radiology",
  "pathology",
  "history",
];

/** UI strings for the facts module, kept here so no dictionary change is needed. */
export const FACT_UI = {
  title: { fr: "Le saviez-vous ?", ar: "هل تعلم؟", en: "Did you know?" },
  subtitle: {
    fr: "Faits dentaires scientifiques, un par un.",
    ar: "حقائق علمية في طب الأسنان، واحدة تلو الأخرى.",
    en: "Scientific dental facts, one at a time.",
  },
  another: { fr: "Autre fait", ar: "حقيقة أخرى", en: "Another fact" },
  save: { fr: "Enregistrer", ar: "حفظ", en: "Save" },
  saved: { fr: "Enregistré", ar: "محفوظ", en: "Saved" },
  all: { fr: "Toutes", ar: "الكل", en: "All" },
  favoritesOnly: { fr: "Favoris", ar: "المفضّلة", en: "Favorites" },
  search: { fr: "Rechercher un fait…", ar: "ابحث عن حقيقة…", en: "Search a fact…" },
  reference: { fr: "Référence", ar: "المرجع", en: "Reference" },
  none: { fr: "Aucun fait trouvé.", ar: "لا توجد حقائق.", en: "No facts found." },
  factOfDay: { fr: "Fait du jour", ar: "حقيقة اليوم", en: "Fact of the day" },
  openFacts: { fr: "Le saviez-vous ?", ar: "هل تعلم؟", en: "Did you know?" },
} satisfies Record<string, Tri>;

export const CATEGORY_LABELS: Record<FactCategory, Tri> = {
  anatomy: { fr: "Anatomie dentaire", ar: "تشريح الأسنان", en: "Dental anatomy" },
  biology: { fr: "Biologie orale", ar: "البيولوجيا الفموية", en: "Oral biology" },
  histology: { fr: "Histologie", ar: "علم الأنسجة", en: "Histology" },
  physiology: { fr: "Physiologie", ar: "علم وظائف الأعضاء", en: "Physiology" },
  pharmacology: { fr: "Pharmacologie", ar: "علم الأدوية", en: "Pharmacology" },
  clinical: { fr: "Dentisterie clinique", ar: "طب الأسنان السريري", en: "Clinical dentistry" },
  materials: { fr: "Matériaux dentaires", ar: "المواد السنّية", en: "Dental materials" },
  radiology: { fr: "Radiologie", ar: "الأشعة", en: "Radiology" },
  pathology: { fr: "Pathologie buccale", ar: "أمراض الفم", en: "Oral pathology" },
  history: { fr: "Histoire & découvertes", ar: "التاريخ والاكتشافات", en: "History & discoveries" },
};

/** Render a trilingual value in the active locale (ar/fr; en not a UI locale). */
export const triText = (t: Tri, locale: string): string => (locale === "fr" ? t.fr : t.ar);

export const DENTAL_FACTS: DentalFact[] = [
  {
    id: "fact-tooth-shapes",
    category: "anatomy",
    title: { fr: "Pourquoi les dents ont-elles des formes différentes ?", ar: "لماذا تختلف أشكال الأسنان؟", en: "Why do teeth have different shapes?" },
    body: {
      fr: "La forme suit la fonction : les incisives (bord tranchant) coupent, les canines (cuspide unique) déchirent, prémolaires et molaires (surface occlusale large) broient les aliments.",
      ar: "الشكل يتبع الوظيفة: القواطع (حافة قاطعة) تقطع، والأنياب (حدبة واحدة) تمزّق، والضواحك والأرحاء (سطح إطباقي واسع) تطحن الطعام.",
      en: "Form follows function: incisors cut, canines tear, and premolars/molars grind food.",
    },
    reference: "Wheeler's Dental Anatomy, Physiology and Occlusion",
  },
  {
    id: "fact-pdl-role",
    category: "biology",
    title: { fr: "Quel est le rôle du ligament parodontal ?", ar: "ما دور الرباط اللثوي السنّي؟", en: "What is the role of the periodontal ligament?" },
    body: {
      fr: "Il ancre la dent à l'os alvéolaire, amortit les forces masticatoires et porte des mécanorécepteurs assurant la proprioception occlusale.",
      ar: "يثبّت السن في العظم السنخي، ويمتصّ قوى المضغ، ويحوي مستقبلات ميكانيكية تمنح الإحساس الإطباقي (proprioception).",
      en: "It anchors the tooth to alveolar bone, absorbs masticatory forces, and provides occlusal proprioception.",
    },
    reference: "Ten Cate's Oral Histology",
  },
  {
    id: "fact-pulp-pain",
    category: "physiology",
    title: { fr: "Pourquoi la pulpe est-elle si sensible à l'inflammation ?", ar: "لماذا اللبّ حسّاس جداً للالتهاب؟", en: "Why is the pulp sensitive to inflammation?" },
    body: {
      fr: "Enfermée dans des parois rigides, la pulpe ne peut pas gonfler : l'inflammation augmente la pression intrapulpaire, et ses fibres nerveuses ne transmettent essentiellement que la douleur.",
      ar: "لأنّ اللبّ محصور داخل جدران صلبة لا تسمح بالتمدّد، فيرفع الالتهابُ الضغطَ داخل اللبّ، كما أنّ أليافه العصبية تنقل الألم غالباً.",
      en: "Enclosed in rigid walls, the pulp cannot swell; inflammation raises intrapulpal pressure, and its nerves mostly signal pain.",
    },
    reference: "Seltzer and Bender's Dental Pulp",
  },
  {
    id: "fact-enamel-dentin",
    category: "histology",
    title: { fr: "Quelle est la différence entre l'émail et la dentine ?", ar: "ما الفرق بين المينا والعاج؟", en: "What is the difference between enamel and dentin?" },
    body: {
      fr: "L'émail est le tissu le plus dur du corps, acellulaire et sans capacité de réparation. La dentine est vitale, parcourue de tubules et peut former de la dentine secondaire ou réparatrice.",
      ar: "المينا أصلب نسيج في الجسم، لا خلوية ولا تُصلِح نفسها. أمّا العاج فهو نسيج حيّ تخترقه أنيبيبات ويمكنه تكوين عاج ثانوي أو ترميمي.",
      en: "Enamel is the hardest, acellular tissue and cannot repair; dentin is vital, tubular, and can form secondary/reparative dentin.",
    },
    reference: "Ten Cate's Oral Histology",
  },
  {
    id: "fact-isolation",
    category: "clinical",
    title: { fr: "Pourquoi l'isolation est-elle cruciale en adhésion ?", ar: "لماذا العزل مهمّ في الإجراءات اللاصقة؟", en: "Why is isolation important in adhesive procedures?" },
    body: {
      fr: "L'adhésion est très sensible à l'humidité : la contamination par salive ou sang dégrade la liaison. La digue (rubber dam) garantit un champ sec et fiable.",
      ar: "الالتصاق شديد الحساسية للرطوبة؛ فتلوّث اللعاب أو الدم يُضعف الرابطة. يضمن حاجز المطاط (rubber dam) حقلاً جافاً وموثوقاً.",
      en: "Bonding is moisture-sensitive; saliva/blood contamination weakens it. The rubber dam ensures a dry, reliable field.",
    },
    reference: "Summitt's Fundamentals of Operative Dentistry",
  },
  {
    id: "fact-rct-success",
    category: "clinical",
    title: { fr: "Qu'est-ce qui fait le succès d'un traitement endodontique ?", ar: "ما الذي يُنجح معالجة قناة الجذر؟", en: "What makes root canal treatment successful?" },
    body: {
      fr: "Un nettoyage-mise en forme adéquat, une désinfection efficace et une obturation tridimensionnelle étanche, suivis d'une restauration coronaire hermétique.",
      ar: "التنظيف والتشكيل الجيّد، والتطهير الفعّال، والحشو ثلاثي الأبعاد المُحكم، ثمّ ترميم تاجي محكم الإغلاق.",
      en: "Adequate cleaning/shaping, effective disinfection, a sealed 3-D obturation, and a tight coronal restoration.",
    },
    reference: "Cohen's Pathways of the Pulp",
  },
  {
    id: "fact-crown-veneer",
    category: "clinical",
    title: { fr: "Quelle différence entre une couronne et une facette ?", ar: "ما الفرق بين التاج والقشرة (الفينير)؟", en: "What is the difference between a crown and a veneer?" },
    body: {
      fr: "La facette ne recouvre que la face vestibulaire (préparation économe de tissu), alors que la couronne recouvre toute la dent pour la protéger et la restaurer.",
      ar: "القشرة تغطّي السطح الدهليزي فقط (تحضير محافظ على النسيج)، بينما التاج يغطّي السنّ كاملاً لحمايته وترميمه.",
      en: "A veneer covers only the facial surface (conservative), while a crown covers the whole tooth to protect and restore it.",
    },
    reference: "Rosenstiel, Contemporary Fixed Prosthodontics",
  },
  {
    id: "fact-saliva",
    category: "biology",
    title: { fr: "Quel est le rôle biologique de la salive ?", ar: "ما الدور البيولوجي للعاب؟", en: "What is the biological role of saliva?" },
    body: {
      fr: "Elle lubrifie, tamponne les acides, apporte calcium et phosphate pour la reminéralisation et exerce une action antimicrobienne (lysozyme, lactoferrine, IgA).",
      ar: "يُرطّب، ويعادل الأحماض، ويوفّر الكالسيوم والفوسفات لإعادة التمعدن، وله فعل مضادّ للميكروبات (الليزوزيم، اللاكتوفيرين، IgA).",
      en: "It lubricates, buffers acids, supplies calcium/phosphate for remineralization, and is antimicrobial (lysozyme, lactoferrin, IgA).",
    },
    reference: "Guyton & Hall / Oral Physiology texts",
  },
  {
    id: "fact-referred-pain",
    category: "physiology",
    title: { fr: "Pourquoi une douleur dentaire peut-elle être référée ?", ar: "لماذا قد يكون الألم السنّي مُحالاً (مُشعّاً)؟", en: "Why can dental pain be referred?" },
    body: {
      fr: "Les afférences pulpaires convergent dans le noyau trigéminal : le cerveau localise mal la douleur, qui peut sembler venir d'une autre dent, de l'oreille ou de la tête.",
      ar: "تتلاقى الواردات العصبية للبّ في نواة العصب مثلّث التوائم، فيصعب على الدماغ تحديد المصدر، وقد يبدو الألم آتياً من سنّ أخرى أو الأذن أو الرأس.",
      en: "Pulpal afferents converge in the trigeminal nucleus, so the brain localizes poorly and pain may seem to come from another tooth, the ear, or the head.",
    },
    reference: "Okeson, Bell's Oral and Facial Pain",
  },
  {
    id: "fact-occlusion",
    category: "physiology",
    title: { fr: "Quelle est l'importance de l'occlusion ?", ar: "ما أهمّية الإطباق؟", en: "What is the importance of occlusion?" },
    body: {
      fr: "Une occlusion équilibrée répartit les forces masticatoires, protège les dents, le parodonte et l'ATM ; des contacts prématurés peuvent causer usure, fractures et troubles de l'ATM.",
      ar: "الإطباق المتوازن يوزّع قوى المضغ ويحمي الأسنان والنسج الداعمة والمفصل الصدغي الفكّي؛ وقد تُسبّب التماسّات المبكّرة تآكلاً وكسوراً واضطرابات في المفصل.",
      en: "Balanced occlusion distributes masticatory forces and protects the teeth, periodontium, and TMJ; premature contacts can cause wear, fractures, and TMJ disorders.",
    },
    reference: "Okeson, Management of TMD and Occlusion",
  },
  {
    id: "fact-tooth-count",
    category: "anatomy",
    title: { fr: "Combien de dents avons-nous ?", ar: "كم عدد أسناننا؟", en: "How many teeth do we have?" },
    body: {
      fr: "20 dents temporaires (de lait) et 32 dents permanentes, dents de sagesse comprises.",
      ar: "20 سنّاً لبنية (مؤقتة) و32 سنّاً دائمة بما فيها أضراس العقل.",
      en: "20 primary (deciduous) teeth and 32 permanent teeth, including the wisdom teeth.",
    },
    reference: "Wheeler's Dental Anatomy",
  },
  {
    id: "fact-composite-shrinkage",
    category: "materials",
    title: { fr: "Pourquoi stratifier le composite par incréments ?", ar: "لماذا نضع الكمبوزيت على طبقات؟", en: "Why place composite in increments?" },
    body: {
      fr: "La photopolymérisation entraîne une rétraction de prise ; la stratification par petits incréments limite le stress de contraction et le risque de hiatus marginal.",
      ar: "يتسبّب التصلّب الضوئي بانكماش أثناء التبلمر؛ ووضعه على طبقات صغيرة يقلّل إجهاد الانكماش وخطر الفجوة الهامشية.",
      en: "Light-curing causes polymerization shrinkage; small increments reduce contraction stress and marginal gap risk.",
    },
    reference: "Summitt's Fundamentals of Operative Dentistry",
  },
  {
    id: "fact-bitewing-alara",
    category: "radiology",
    title: { fr: "Pourquoi la bitewing pour les caries proximales ?", ar: "لماذا صورة العضّة (bitewing) لكشف النخور الملاصقة؟", en: "Why bitewing radiographs for proximal caries?" },
    body: {
      fr: "La bitewing montre sans superposition les faces proximales et les crêtes osseuses, idéale pour les caries interproximales ; on respecte le principe ALARA (dose aussi basse que raisonnablement possible).",
      ar: "تُظهر صورة العضّة الأسطح الملاصقة وقمم العظم دون تراكب، وهي مثالية للنخور بين الأسنان؛ مع الالتزام بمبدأ ALARA (أقلّ جرعة ممكنة معقولة).",
      en: "Bitewings show proximal surfaces and bone crests without overlap, ideal for interproximal caries, while following the ALARA principle.",
    },
    reference: "White & Pharoah, Oral Radiology",
  },
  {
    id: "fact-oral-cancer",
    category: "pathology",
    title: { fr: "Quel est le cancer buccal le plus fréquent ?", ar: "ما أكثر سرطانات الفم شيوعاً؟", en: "What is the most common oral cancer?" },
    body: {
      fr: "Le carcinome épidermoïde (squameux) représente la grande majorité des cancers buccaux ; tabac et alcool en sont des facteurs de risque majeurs. Toute ulcération > 2–3 semaines doit être explorée.",
      ar: "السرطانة حرشفية الخلايا تمثّل غالبية سرطانات الفم؛ والتدخين والكحول من أهمّ عوامل الخطر. وأيّ تقرّح يستمرّ أكثر من 2–3 أسابيع يستوجب الفحص.",
      en: "Squamous cell carcinoma makes up most oral cancers; tobacco and alcohol are major risk factors. Any ulcer lasting > 2–3 weeks warrants investigation.",
    },
    reference: "Neville, Oral and Maxillofacial Pathology",
  },
  {
    id: "fact-fluoride",
    category: "history",
    title: { fr: "Comment a-t-on découvert le rôle du fluor ?", ar: "كيف اكتُشف دور الفلورايد؟", en: "How was fluoride's role discovered?" },
    body: {
      fr: "Les études de Frederick McKay et H.T. Dean sur la « fluorose » ont révélé que le fluor réduit les caries, menant à la fluoration de l'eau ; le fluor favorise la reminéralisation de l'émail.",
      ar: "كشفت دراسات فريدريك ماكاي وه. ت. دين حول «التبقّع الفلوري» أنّ الفلورايد يقلّل النخور، ممّا قاد إلى فلورة الماء؛ فالفلورايد يعزّز إعادة تمعدن المينا.",
      en: "Studies by McKay and H.T. Dean on 'mottled enamel' revealed fluoride reduces caries, leading to water fluoridation; fluoride promotes enamel remineralization.",
    },
    reference: "Dean HT, public-health fluoridation studies",
  },
];

/* ------------------------------ selection ------------------------------ */

/** Simple deterministic string hash (FNV-1a-ish) for the fact-of-the-day. */
function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministic fact for a given date key (YYYY-MM-DD) — stable all day. */
export function factOfTheDay(dateKey: string, facts: DentalFact[] = DENTAL_FACTS): DentalFact {
  if (facts.length === 0) throw new Error("no facts");
  return facts[hashStr(dateKey) % facts.length];
}

/**
 * Pick a random index from `count` avoiding those in `seen`. When all have been
 * seen, it starts over (returns a fresh index not equal to the last one).
 */
export function pickRandomIndex(count: number, seen: Set<number>, rand: () => number = Math.random): number {
  if (count <= 1) return 0;
  const pool = [...Array(count).keys()].filter((i) => !seen.has(i));
  const choices = pool.length > 0 ? pool : [...Array(count).keys()];
  return choices[Math.floor(rand() * choices.length)];
}

/** Text filter over a fact in the active locale (title + body + category). */
export function factMatches(f: DentalFact, query: string, locale: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const hay = `${triText(f.title, locale)} ${triText(f.body, locale)} ${triText(CATEGORY_LABELS[f.category], locale)}`.toLowerCase();
  return hay.includes(q);
}
