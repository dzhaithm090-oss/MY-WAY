/**
 * UI chrome labels for the Learning Hub, in the app's two interface locales
 * (ar/fr). Learning CONTENT (cards) is translated by the engine sources in the
 * chosen explanation locale; these are only the surrounding controls.
 */
export type UiLocale = "ar" | "fr";

export interface HubLabels {
  title: string;
  subtitle: string;
  german: string;
  dental: string;
  explain: string;
  activities: string;
  dailyChallenge: string;
  activeRecall: string;
  review: string;
  mistakes: string;
  analytics: string;
  knowledgeMap: string;
  history: string;
  studyBattle: string;
  due: string;
  weak: string;
  accuracy: string;
  attempts: string;
  dailyDone: string;
  dailyTodo: string;
  totalCards: string;
  start: string;
  open: string;
  back: string;
  noCards: string;
  noData: string;
  yourAnswer: string;
  check: string;
  reveal: string;
  correct: string;
  wrong: string;
  theAnswer: string;
  next: string;
  finish: string;
  sessionDone: string;
  score: string;
  restart: string;
  thisWeek: string;
  lastWeek: string;
  improved: string;
  declined: string;
  flat: string;
  correctCount: string;
  dailyCompleted: string;
  bestScore: string;
  cards: string;
  attempted: string;
  mastered: string;
  learning: string;
  weakState: string;
  untouched: string;
  attempt: string;
  loading: string;
  clinicalCases: string;
  caseLabel: string;
  treatmentPlan: string;
  nextCase: string;
  references: string;
  caseIntro: string;
}

export const LABELS: Record<UiLocale, HubLabels> = {
  ar: {
    title: "مركز التعلّم",
    subtitle: "تدرّب واختبر نفسك وتابع تقدّمك — لكلّ أكاديمية بياناتها المستقلّة.",
    german: "الألمانية",
    dental: "الأسنان",
    explain: "لغة الشرح",
    activities: "الأنشطة",
    dailyChallenge: "تحدّي اليوم",
    activeRecall: "الاستدعاء النشط",
    review: "المراجعة المستحقّة",
    mistakes: "مراجعة الأخطاء",
    analytics: "التحليلات",
    knowledgeMap: "خريطة المعرفة",
    history: "سجلّ التعلّم",
    studyBattle: "معركة التقدّم",
    due: "مستحقّ اليوم",
    weak: "نقاط ضعف",
    accuracy: "الدقّة",
    attempts: "المحاولات",
    dailyDone: "أنجزتَ تحدّي اليوم",
    dailyTodo: "لم تُنجِز تحدّي اليوم بعد",
    totalCards: "إجمالي البطاقات",
    start: "ابدأ",
    open: "افتح",
    back: "رجوع",
    noCards: "لا توجد بطاقات لهذا النشاط الآن.",
    noData: "لا توجد بيانات بعد — ابدأ التدرّب لتظهر نتائجك هنا.",
    yourAnswer: "إجابتك",
    check: "تحقّق",
    reveal: "أظهِر الإجابة",
    correct: "إجابة صحيحة",
    wrong: "إجابة خاطئة",
    theAnswer: "الإجابة الصحيحة",
    next: "التالي",
    finish: "إنهاء",
    sessionDone: "انتهت الجلسة",
    score: "النتيجة",
    restart: "إعادة",
    thisWeek: "هذا الأسبوع",
    lastWeek: "الأسبوع الماضي",
    improved: "تحسّن",
    declined: "تراجع",
    flat: "ثابت",
    correctCount: "الإجابات الصحيحة",
    dailyCompleted: "تحدّيات مُنجَزة",
    bestScore: "أفضل نتيجة",
    cards: "بطاقات",
    attempted: "جُرّبت",
    mastered: "مُتقَن",
    learning: "قيد التعلّم",
    weakState: "ضعيف",
    untouched: "لم يُبدأ",
    attempt: "محاولة",
    loading: "جارٍ التحميل…",
    clinicalCases: "محاكاة الحالات السريرية",
    caseLabel: "حالة",
    treatmentPlan: "خطّة العلاج",
    nextCase: "الحالة التالية",
    references: "المراجع",
    caseIntro: "حالات تعليمية محاكاة (ليست مرضى حقيقيين). حلّل الحالة ثمّ اختر التشخيص قبل ظهور التصحيح والخطّة.",
  },
  fr: {
    title: "Centre d'apprentissage",
    subtitle: "Entraîne-toi, teste-toi et suis ta progression — chaque académie a ses propres données.",
    german: "Allemand",
    dental: "Dentaire",
    explain: "Langue d'explication",
    activities: "Activités",
    dailyChallenge: "Défi du jour",
    activeRecall: "Rappel actif",
    review: "Révisions dues",
    mistakes: "Révision des erreurs",
    analytics: "Analyses",
    knowledgeMap: "Carte des connaissances",
    history: "Historique d'apprentissage",
    studyBattle: "Battle de progression",
    due: "Dû aujourd'hui",
    weak: "Points faibles",
    accuracy: "Précision",
    attempts: "Tentatives",
    dailyDone: "Défi du jour terminé",
    dailyTodo: "Défi du jour non terminé",
    totalCards: "Total des cartes",
    start: "Commencer",
    open: "Ouvrir",
    back: "Retour",
    noCards: "Aucune carte pour cette activité pour l'instant.",
    noData: "Pas encore de données — commence à t'entraîner pour voir tes résultats ici.",
    yourAnswer: "Ta réponse",
    check: "Vérifier",
    reveal: "Afficher la réponse",
    correct: "Bonne réponse",
    wrong: "Mauvaise réponse",
    theAnswer: "La bonne réponse",
    next: "Suivant",
    finish: "Terminer",
    sessionDone: "Session terminée",
    score: "Score",
    restart: "Recommencer",
    thisWeek: "Cette semaine",
    lastWeek: "Semaine dernière",
    improved: "En hausse",
    declined: "En baisse",
    flat: "Stable",
    correctCount: "Bonnes réponses",
    dailyCompleted: "Défis terminés",
    bestScore: "Meilleur score",
    cards: "cartes",
    attempted: "tentées",
    mastered: "Maîtrisé",
    learning: "En cours",
    weakState: "Faible",
    untouched: "Non commencé",
    attempt: "tentative",
    loading: "Chargement…",
    clinicalCases: "Simulateur de cas cliniques",
    caseLabel: "Cas",
    treatmentPlan: "Plan de traitement",
    nextCase: "Cas suivant",
    references: "Références",
    caseIntro: "Cas pédagogiques simulés (pas de vrais patients). Analyse le cas puis choisis le diagnostic avant la correction et le plan.",
  },
};
