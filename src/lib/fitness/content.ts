/**
 * Fitness section content & UI strings, trilingual (ar/fr/en) via the same
 * T3 shape the German module uses. The display language is chosen with the
 * shared `useExpLang` hook (seeded from the app locale), so Fitness supports
 * Arabic, French and English without changing the global ar/fr UI dictionary.
 * German is irrelevant here; all three are explanation languages.
 */

export type L3 = { ar: string; fr: string; en: string };
export type FitLang = "ar" | "fr" | "en";

export const tr = (o: L3, lang: FitLang): string => o[lang];

/* --------------------------- Muscle groups ---------------------------- */

export interface MuscleGroup {
  key: string;
  label: L3;
}

export const MUSCLE_GROUPS: MuscleGroup[] = [
  { key: "chest", label: { ar: "الصدر", fr: "Pectoraux", en: "Chest" } },
  { key: "back", label: { ar: "الظهر", fr: "Dos", en: "Back" } },
  { key: "shoulders", label: { ar: "الأكتاف", fr: "Épaules", en: "Shoulders" } },
  { key: "biceps", label: { ar: "العضلة ذات الرأسين", fr: "Biceps", en: "Biceps" } },
  { key: "triceps", label: { ar: "العضلة ثلاثية الرؤوس", fr: "Triceps", en: "Triceps" } },
  { key: "legs", label: { ar: "الأرجل", fr: "Jambes", en: "Legs" } },
  { key: "glutes", label: { ar: "الأرداف", fr: "Fessiers", en: "Glutes" } },
  { key: "core", label: { ar: "الجذع / البطن", fr: "Gainage / Abdos", en: "Core" } },
  { key: "fullbody", label: { ar: "الجسم كامل", fr: "Corps entier", en: "Full body" } },
  { key: "cardio", label: { ar: "تمارين القلب", fr: "Cardio", en: "Cardio" } },
];

export const muscleLabel = (key: string, lang: FitLang): string => {
  const g = MUSCLE_GROUPS.find((m) => m.key === key);
  return g ? tr(g.label, lang) : key;
};

/* ----------------------- Core & Spine exercises ----------------------- */

export type CoreDifficulty = "beginner" | "intermediate";

export interface CoreExercise {
  key: string;
  name: L3;
  difficulty: CoreDifficulty;
  instructions: L3;
  modification: L3;
  safety: L3;
}

/**
 * CANDIDATE core-stability exercises — NOT a prescribed program. Suitability
 * must be reviewed by a qualified clinician. Content is educational only.
 */
export const CORE_EXERCISES: CoreExercise[] = [
  {
    key: "abdominal-bracing",
    name: { ar: "شدّ عضلات البطن (Abdominal Bracing)", fr: "Gainage abdominal (Abdominal Bracing)", en: "Abdominal Bracing" },
    difficulty: "beginner",
    instructions: {
      ar: "استلقِ على الظهر والركبتان مثنيتان. شُدّ عضلات البطن بلطف كأنك تستعدّ لتلقّي لكمة خفيفة، مع إبقاء الظهر في وضعه الطبيعي والتنفّس بشكل طبيعي. اثبت 5–10 ثوانٍ.",
      fr: "Allongé sur le dos, genoux fléchis. Contractez doucement les abdominaux comme pour encaisser un léger coup, en gardant le dos en position neutre et en respirant normalement. Maintenez 5 à 10 secondes.",
      en: "Lie on your back, knees bent. Gently tighten your abdominal muscles as if bracing for a light punch, keeping the back in a neutral position and breathing normally. Hold 5–10 seconds.",
    },
    modification: {
      ar: "ابدأ بثوانٍ قليلة فقط وعدد قليل من التكرارات، وزِد تدريجياً حسب الراحة.",
      fr: "Commencez par quelques secondes et peu de répétitions, augmentez progressivement selon le confort.",
      en: "Start with only a few seconds and few reps, increasing gradually as comfortable.",
    },
    safety: {
      ar: "يجب أن يبقى الشدّ خفيفاً دون حبس النفس. توقّف فوراً إذا ظهر ألم أو تنميل أو ألم يمتدّ إلى الساق.",
      fr: "La contraction doit rester légère, sans bloquer la respiration. Arrêtez immédiatement en cas de douleur, d'engourdissement ou de douleur irradiant dans la jambe.",
      en: "Keep the brace light, without holding your breath. Stop immediately if pain, numbness or pain radiating into the leg appears.",
    },
  },
  {
    key: "bird-dog",
    name: { ar: "الكلب الطائر (Bird Dog)", fr: "Bird Dog", en: "Bird Dog" },
    difficulty: "intermediate",
    instructions: {
      ar: "على الأطراف الأربعة، شُدّ الجذع ثمّ مُدّ ذراعاً والرجل المقابلة ببطء حتى تستقيم مع الجسم، دون تقويس الظهر. اثبت لحظة ثمّ عُد وبدّل الجهة.",
      fr: "À quatre pattes, gainez le tronc puis tendez lentement un bras et la jambe opposée dans l'alignement du corps, sans cambrer le dos. Tenez un instant, revenez et alternez.",
      en: "On all fours, brace the core, then slowly extend one arm and the opposite leg in line with the body, without arching the back. Hold briefly, return and alternate sides.",
    },
    modification: {
      ar: "إن كان صعباً، مُدّ الذراع فقط أو الرجل فقط، وقلّل المدى.",
      fr: "Si c'est difficile, ne tendez que le bras ou que la jambe, et réduisez l'amplitude.",
      en: "If difficult, extend only the arm or only the leg, and reduce the range.",
    },
    safety: {
      ar: "أبقِ الحوض ثابتاً والظهر محايداً. أوقف التمرين عند أيّ ألم ممتدّ أو تنميل أو ضعف في الساق.",
      fr: "Gardez le bassin stable et le dos neutre. Arrêtez à la moindre douleur irradiante, engourdissement ou faiblesse de la jambe.",
      en: "Keep the pelvis stable and the back neutral. Stop at any radiating pain, numbness or leg weakness.",
    },
  },
  {
    key: "modified-side-plank",
    name: { ar: "البلانك الجانبي المعدّل (Modified Side Plank)", fr: "Planche latérale modifiée", en: "Modified Side Plank" },
    difficulty: "intermediate",
    instructions: {
      ar: "استلقِ على الجانب مع ثني الركبتين، وارتكز على الساعد. ارفع الحوض حتى يستقيم الجذع من الرأس إلى الركبتين. اثبت 5–15 ثانية ثمّ بدّل الجهة.",
      fr: "Allongé sur le côté, genoux fléchis, en appui sur l'avant-bras. Soulevez le bassin jusqu'à aligner le tronc de la tête aux genoux. Tenez 5 à 15 s puis changez de côté.",
      en: "Lie on your side with knees bent, resting on your forearm. Lift the pelvis until the trunk is aligned from head to knees. Hold 5–15 s, then switch sides.",
    },
    modification: {
      ar: "النسخة من الركبتين أسهل من النسخة من القدمين. ابدأ بمدّة قصيرة.",
      fr: "La version sur les genoux est plus facile que sur les pieds. Commencez par de courtes durées.",
      en: "The knees version is easier than the feet version. Start with short holds.",
    },
    safety: {
      ar: "تجنّب ترهّل الحوض. توقّف إذا شعرت بألم في أسفل الظهر أو ألم ممتدّ أو تنميل.",
      fr: "Évitez l'affaissement du bassin. Arrêtez en cas de douleur lombaire, de douleur irradiante ou d'engourdissement.",
      en: "Avoid letting the pelvis sag. Stop if you feel low-back pain, radiating pain or numbness.",
    },
  },
  {
    key: "glute-bridge",
    name: { ar: "جسر الأرداف (Glute Bridge)", fr: "Pont fessier (Glute Bridge)", en: "Glute Bridge" },
    difficulty: "beginner",
    instructions: {
      ar: "استلقِ على الظهر، الركبتان مثنيتان والقدمان مسطّحتان. شُدّ البطن والأرداف وارفع الحوض ببطء حتى يستقيم الجذع مع الفخذين، ثمّ انزل بتحكّم.",
      fr: "Sur le dos, genoux fléchis, pieds à plat. Contractez abdos et fessiers, soulevez lentement le bassin jusqu'à aligner tronc et cuisses, puis redescendez en contrôle.",
      en: "Lie on your back, knees bent, feet flat. Tighten abs and glutes, slowly lift the pelvis until the trunk and thighs are aligned, then lower with control.",
    },
    modification: {
      ar: "قلّل ارتفاع الرفع إن لزم، وزِد التكرارات تدريجياً.",
      fr: "Réduisez la hauteur du soulèvement si besoin, augmentez les répétitions progressivement.",
      en: "Reduce the lift height if needed, and increase reps gradually.",
    },
    safety: {
      ar: "ارفع من الأرداف لا من أسفل الظهر، ولا تفرط في التقويس. توقّف عند أيّ ألم ممتدّ أو تنميل.",
      fr: "Soulevez par les fessiers, pas par le bas du dos, sans trop cambrer. Arrêtez à toute douleur irradiante ou engourdissement.",
      en: "Lift from the glutes, not the low back, without over-arching. Stop at any radiating pain or numbness.",
    },
  },
  {
    key: "modified-dead-bug",
    name: { ar: "الخنفساء الميتة المعدّلة (Modified Dead Bug)", fr: "Dead Bug modifié", en: "Modified Dead Bug" },
    difficulty: "intermediate",
    instructions: {
      ar: "استلقِ على الظهر، الذراعان نحو السقف والركبتان مرفوعتان بزاوية 90°. شُدّ البطن وأنزل ذراعاً والرجل المقابلة ببطء دون أن يتقوّس الظهر، ثمّ عُد وبدّل.",
      fr: "Sur le dos, bras vers le plafond, genoux fléchis à 90°. Gainez les abdos et descendez lentement un bras et la jambe opposée sans cambrer le dos, puis revenez et alternez.",
      en: "Lie on your back, arms toward the ceiling, knees bent at 90°. Brace the core and slowly lower one arm and the opposite leg without arching the back, then return and alternate.",
    },
    modification: {
      ar: "حرّك الرجلين فقط أو الذراعين فقط أولاً، وقلّل المدى حتى تحافظ على ظهر محايد.",
      fr: "Bougez d'abord seulement les jambes ou seulement les bras, et réduisez l'amplitude pour garder le dos neutre.",
      en: "Move only the legs or only the arms first, and reduce the range to keep the back neutral.",
    },
    safety: {
      ar: "إذا ارتفع أسفل الظهر عن الأرض قلّل المدى. توقّف عند ألم ممتدّ أو تنميل أو ضعف.",
      fr: "Si le bas du dos se décolle du sol, réduisez l'amplitude. Arrêtez en cas de douleur irradiante, d'engourdissement ou de faiblesse.",
      en: "If the low back lifts off the floor, reduce the range. Stop at radiating pain, numbness or weakness.",
    },
  },
];

/* ------------------------------ UI strings ---------------------------- */

export const S = {
  title: { ar: "اللياقة والصحة", fr: "Forme & Santé", en: "Fitness & Health" },
  subtitle: {
    ar: "متتبّع لياقة شخصي بسيط وعملي.",
    fr: "Un suivi de forme personnel, simple et pratique.",
    en: "A simple, practical personal fitness tracker.",
  },
  // tabs
  tabPlanner: { ar: "المخطّط", fr: "Planning", en: "Planner" },
  tabLibrary: { ar: "مكتبة التمارين", fr: "Exercices", en: "Library" },
  tabTimer: { ar: "مؤقّت الراحة", fr: "Minuteur", en: "Rest Timer" },
  tabMeasure: { ar: "القياسات", fr: "Mensurations", en: "Measurements" },
  tabActivity: { ar: "النشاط الأسبوعي", fr: "Activité", en: "Weekly Activity" },
  tabRecords: { ar: "الأرقام القياسية", fr: "Records", en: "Records" },
  tabPhotos: { ar: "صور التقدّم", fr: "Photos", en: "Progress Photos" },
  tabCore: { ar: "الجذع والعمود الفقري", fr: "Dos & Gainage", en: "Core & Spine" },
  // common
  add: { ar: "إضافة", fr: "Ajouter", en: "Add" },
  save: { ar: "حفظ", fr: "Enregistrer", en: "Save" },
  edit: { ar: "تعديل", fr: "Modifier", en: "Edit" },
  delete: { ar: "حذف", fr: "Supprimer", en: "Delete" },
  cancel: { ar: "إلغاء", fr: "Annuler", en: "Cancel" },
  confirmDelete: { ar: "هل تريد الحذف؟", fr: "Confirmer la suppression ?", en: "Delete this?" },
  date: { ar: "التاريخ", fr: "Date", en: "Date" },
  name: { ar: "الاسم", fr: "Nom", en: "Name" },
  note: { ar: "ملاحظة", fr: "Note", en: "Note" },
  none: { ar: "لا شيء بعد.", fr: "Rien pour l'instant.", en: "Nothing yet." },
  search: { ar: "بحث…", fr: "Rechercher…", en: "Search…" },
  all: { ar: "الكل", fr: "Tous", en: "All" },
  done: { ar: "مكتمل", fr: "Terminé", en: "Done" },
  markDone: { ar: "وضع علامة إتمام", fr: "Marquer terminé", en: "Mark done" },
  // planner
  plannerTitle: { ar: "مخطّط التمارين الأسبوعي", fr: "Planning hebdomadaire", en: "Weekly Workout Planner" },
  newWorkout: { ar: "تمرين جديد", fr: "Nouvelle séance", en: "New workout" },
  workoutTitle: { ar: "عنوان التمرين", fr: "Titre de la séance", en: "Workout title" },
  dayType: { ar: "نوع اليوم", fr: "Type de jour", en: "Day type" },
  trainDay: { ar: "يوم تمرين", fr: "Jour d'entraînement", en: "Training day" },
  restDay: { ar: "يوم راحة", fr: "Jour de repos", en: "Rest day" },
  targetMuscles: { ar: "العضلات المستهدفة", fr: "Muscles ciblés", en: "Target muscles" },
  exercises: { ar: "التمارين", fr: "Exercices", en: "Exercises" },
  addExercise: { ar: "إضافة تمرين", fr: "Ajouter un exercice", en: "Add exercise" },
  sets: { ar: "المجموعات", fr: "Séries", en: "Sets" },
  reps: { ar: "التكرارات", fr: "Répétitions", en: "Reps" },
  weight: { ar: "الوزن (كغ)", fr: "Charge (kg)", en: "Weight (kg)" },
  history: { ar: "السجلّ", fr: "Historique", en: "History" },
  energy: { ar: "الطاقة (1–5)", fr: "Énergie (1–5)", en: "Energy (1–5)" },
  performance: { ar: "ملاحظات الأداء", fr: "Observations de performance", en: "Performance notes" },
  workoutNotes: { ar: "ملاحظات التمرين", fr: "Notes de séance", en: "Workout notes" },
  // library
  libraryTitle: { ar: "مكتبة التمارين", fr: "Bibliothèque d'exercices", en: "Exercise Library" },
  primaryMuscles: { ar: "العضلات الأساسية", fr: "Muscles principaux", en: "Primary muscles" },
  secondaryMuscles: { ar: "العضلات الثانوية", fr: "Muscles secondaires", en: "Secondary muscles" },
  instructions: { ar: "تعليمات مختصرة", fr: "Instructions courtes", en: "Short instructions" },
  newExercise: { ar: "تمرين مخصّص جديد", fr: "Nouvel exercice", en: "New custom exercise" },
  filterMuscle: { ar: "تصفية حسب العضلة", fr: "Filtrer par muscle", en: "Filter by muscle" },
  // timer
  timerTitle: { ar: "مؤقّت الراحة", fr: "Minuteur de repos", en: "Rest Timer" },
  start: { ar: "ابدأ", fr: "Démarrer", en: "Start" },
  pause: { ar: "إيقاف مؤقّت", fr: "Pause", en: "Pause" },
  resume: { ar: "استئناف", fr: "Reprendre", en: "Resume" },
  reset: { ar: "إعادة", fr: "Réinitialiser", en: "Reset" },
  duration: { ar: "المدّة (ثانية)", fr: "Durée (s)", en: "Duration (s)" },
  sound: { ar: "تنبيه صوتي", fr: "Son", en: "Sound" },
  // measurements
  measureTitle: { ar: "قياسات الجسم", fr: "Mensurations", en: "Body Measurements" },
  weightKg: { ar: "الوزن (كغ)", fr: "Poids (kg)", en: "Weight (kg)" },
  waist: { ar: "الخصر (سم)", fr: "Taille (cm)", en: "Waist (cm)" },
  chest: { ar: "الصدر (سم)", fr: "Poitrine (cm)", en: "Chest (cm)" },
  arms: { ar: "الذراعان (سم)", fr: "Bras (cm)", en: "Arms (cm)" },
  thighs: { ar: "الفخذان (سم)", fr: "Cuisses (cm)", en: "Thighs (cm)" },
  hips: { ar: "الوركان (سم)", fr: "Hanches (cm)", en: "Hips (cm)" },
  progressChart: { ar: "مخطّط التقدّم", fr: "Courbe de progression", en: "Progress chart" },
  // activity
  activityTitle: { ar: "النشاط الأسبوعي", fr: "Activité hebdomadaire", en: "Weekly Activity" },
  thisWeek: { ar: "هذا الأسبوع", fr: "Cette semaine", en: "This week" },
  lastWeek: { ar: "الأسبوع الماضي", fr: "Semaine dernière", en: "Last week" },
  completedWorkouts: { ar: "تمارين مكتملة", fr: "Séances terminées", en: "Completed workouts" },
  activeDays: { ar: "أيام نشطة", fr: "Jours actifs", en: "Active days" },
  restDays: { ar: "أيام راحة", fr: "Jours de repos", en: "Rest days" },
  vsLastWeek: { ar: "مقارنة بالأسبوع الماضي", fr: "vs semaine dernière", en: "vs last week" },
  // records
  recordsTitle: { ar: "الأرقام القياسية الشخصية", fr: "Records personnels", en: "Personal Records" },
  exerciseName: { ar: "اسم التمرين", fr: "Nom de l'exercice", en: "Exercise name" },
  bestPerf: { ar: "أفضل أداء", fr: "Meilleure performance", en: "Best performance" },
  allRecords: { ar: "كلّ الأرقام", fr: "Tous les records", en: "All records" },
  // photos
  photosTitle: { ar: "صور التقدّم", fr: "Photos de progression", en: "Progress Photos" },
  addPhoto: { ar: "إضافة صورة", fr: "Ajouter une photo", en: "Add photo" },
  photoPrivate: {
    ar: "خاصّة بك فقط، محفوظة محلياً على جهازك. لا تُنشَر أبداً.",
    fr: "Privées, stockées localement sur votre appareil. Jamais publiées.",
    en: "Private to you, stored locally on your device. Never published.",
  },
  caption: { ar: "تعليق", fr: "Légende", en: "Caption" },
  photoTooLarge: { ar: "الصورة كبيرة جدّاً (الحدّ 6 ميغابايت).", fr: "Image trop volumineuse (max 6 Mo).", en: "Image too large (max 6 MB)." },
  photoBadType: { ar: "صيغة غير مدعومة (PNG/JPEG/WEBP/GIF).", fr: "Format non pris en charge (PNG/JPEG/WEBP/GIF).", en: "Unsupported type (PNG/JPEG/WEBP/GIF)." },
  // core & spine
  coreTitle: { ar: "العناية بالجذع والعمود الفقري", fr: "Soin du dos & gainage", en: "Core & Spine Care" },
  coreIntro: {
    ar: "قسم مخصّص لتتبّع تمارين ثبات الجذع مع مراعاة صحّة العمود الفقري.",
    fr: "Section dédiée au suivi des exercices de stabilité du tronc, respectueux du dos.",
    en: "A dedicated section for tracking core-stability exercises, mindful of spine health.",
  },
  medicalWarning: {
    ar: "تنبيه طبّي: هذه تمارين مُرشّحة للمعلومة فقط، وليست برنامج علاج. لا يقوم التطبيق بوصف برنامج تأهيل ولا يدّعي علاج الانزلاق الغضروفي. يجب أن يراجع اختصاصي مؤهّل مدى ملاءمة أيّ تمرين وتدرّجه. أوقف أيّ تمرين فوراً إذا ازداد الألم أو ظهر تنميل أو ألم يمتدّ في الساق أو ضعف، ولا تستبدل التقييم الطبّي بأيّ توصية تلقائية.",
    fr: "Avertissement médical : exercices candidats à titre informatif, pas un programme de traitement. L'application ne prescrit aucun programme de rééducation et ne prétend pas soigner une hernie discale. La pertinence et la progression de tout exercice doivent être évaluées par un professionnel qualifié. Arrêtez immédiatement tout exercice en cas d'aggravation de la douleur, d'engourdissement, de douleur irradiant dans la jambe ou de faiblesse, et ne remplacez pas l'évaluation médicale par une recommandation automatique.",
    en: "Medical notice: these are candidate exercises for information only, not a treatment program. The app does not prescribe a rehabilitation program and does not claim to cure disc herniation. The suitability and progression of any exercise must be assessed by a qualified clinician. Stop any exercise immediately if pain worsens or numbness, radiating leg pain or weakness appears, and do not replace medical evaluation with any automated recommendation.",
  },
  difficulty: { ar: "المستوى", fr: "Niveau", en: "Difficulty" },
  beginner: { ar: "مبتدئ", fr: "Débutant", en: "Beginner" },
  intermediate: { ar: "متوسّط", fr: "Intermédiaire", en: "Intermediate" },
  modificationInfo: { ar: "تعديل / تسهيل", fr: "Modification", en: "Modification" },
  safetyNotes: { ar: "ملاحظات السلامة", fr: "Consignes de sécurité", en: "Safety notes" },
  clinicalStatus: { ar: "الحالة السريرية", fr: "Statut clinique", en: "Clinical status" },
  statusNone: { ar: "غير محدّد", fr: "Non défini", en: "Not set" },
  statusApproved: { ar: "موافَق عليه سريرياً", fr: "Approuvé cliniquement", en: "Clinically approved" },
  statusModify: { ar: "يتطلّب تعديلاً", fr: "Nécessite une modification", en: "Requires modification" },
  statusExcluded: { ar: "مستبعَد مؤقّتاً", fr: "Temporairement exclu", en: "Temporarily excluded" },
  logSession: { ar: "تسجيل جلسة", fr: "Enregistrer une séance", en: "Log session" },
  durationSec: { ar: "المدّة (ثانية)", fr: "Durée (s)", en: "Duration (s)" },
  painBefore: { ar: "الألم قبل (0–10)", fr: "Douleur avant (0–10)", en: "Pain before (0–10)" },
  painAfter: { ar: "الألم بعد (0–10)", fr: "Douleur après (0–10)", en: "Pain after (0–10)" },
  neuroBefore: { ar: "أعراض عصبية قبل (تنميل/ألم ممتدّ)", fr: "Symptômes neuro avant (engourdissement/irradiation)", en: "Neuro symptoms before (numbness/radiating)" },
  neuroAfter: { ar: "أعراض عصبية بعد", fr: "Symptômes neuro après", en: "Neuro symptoms after" },
  sessionLog: { ar: "سجلّ الجلسات", fr: "Journal des séances", en: "Session log" },
} satisfies Record<string, L3>;
