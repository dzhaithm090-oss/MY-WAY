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
  skip: string;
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
  aiTutor: string;
  aiExaminer: string;
  aiNotConfigured: string;
  aiLocalTag: string;
  send: string;
  askPlaceholder: string;
  clear: string;
  modeTutor: string;
  modeConversation: string;
  modeOralExam: string;
  modeWriting: string;
  modeFsp: string;
  needsReview: string;
  openTraining: string;
  listen: string;
  listenPrompt: string;
  imagePrompt: string;
  listening: string;
  reading: string;
  imageVocab: string;
  goetheB2: string;
  goetheIntro: string;
  treatmentPlanner: string;
  plannerIntro: string;
  plannerOrder: string;
  plannerCheck: string;
  plannerCorrect: string;
  plannerWrong: string;
  imageQuiz: string;
  imageQuizConsigne: string;
  radiographNote: string;
  micLabel: string;
  micListening: string;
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
    skip: "تخطّي السؤال",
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
    aiTutor: "المدرّس الذكي",
    aiExaminer: "الممتحن الشفهي الذكي",
    aiNotConfigured: "الذكاء الاصطناعي غير مُهيّأ: لم يُضبط مفتاح الخادم (ANTHROPIC_API_KEY). الردود الحالية محلّية مؤقتة وليست من نموذج حقيقي.",
    aiLocalTag: "ردّ محلّي (ليس AI)",
    send: "إرسال",
    askPlaceholder: "اكتب رسالتك…",
    clear: "مسح",
    modeTutor: "مدرّس",
    modeConversation: "محادثة",
    modeOralExam: "امتحان شفهي",
    modeWriting: "تصحيح كتابة",
    modeFsp: "محاكاة FSP",
    needsReview: "يحتاج مراجعة",
    openTraining: "ابدأ تدريب هذا الموضوع",
    listen: "استمع",
    listenPrompt: "استمع ثمّ اكتب المعنى",
    imagePrompt: "ما هذه الكلمة بالألمانية؟",
    listening: "الاستماع",
    reading: "القراءة",
    imageVocab: "مفردات بالصور",
    goetheB2: "تمرين Goethe B2",
    goetheIntro: "تمرين تحضيري بأسلوب Goethe B2 (قراءة/استماع/كتابة/محادثة) — ليس امتحاناً رسمياً من معهد Goethe.",
    treatmentPlanner: "مخطّط العلاج",
    plannerIntro: "رتّب خطوات خطّة العلاج بالترتيب الصحيح حسب الحالة المؤلّفة. حالات تعليمية محاكاة (ليست مرضى حقيقيين).",
    plannerOrder: "اضغط الخطوات بالترتيب الذي تراه صحيحاً:",
    plannerCheck: "تحقّق من الترتيب",
    plannerCorrect: "ترتيب صحيح ✓",
    plannerWrong: "الترتيب غير صحيح. الترتيب الصحيح:",
    imageQuiz: "اختبار الصور",
    imageQuizConsigne: "انظر إلى الصورة ثمّ اختر الإجابة الصحيحة.",
    radiographNote: "لإضافة صور شعاعية/سريرية حقيقية يلزم مصدر مرخّص؛ لم تُضمّن صور مرخّصة. الأسئلة الحالية تعتمد أصولاً أصلية (رموز/مخطّطات) ومعلومات تشريحية واقعية.",
    micLabel: "تحدّث (التعرّف على الكلام من المتصفّح)",
    micListening: "يستمع…",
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
    skip: "Passer la question",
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
    aiTutor: "Tuteur IA",
    aiExaminer: "Examinateur oral IA",
    aiNotConfigured: "IA non configurée : la clé serveur (ANTHROPIC_API_KEY) n'est pas définie. Les réponses actuelles sont locales et temporaires, pas celles d'un vrai modèle.",
    aiLocalTag: "Réponse locale (pas d'IA)",
    send: "Envoyer",
    askPlaceholder: "Écris ton message…",
    clear: "Effacer",
    modeTutor: "Tuteur",
    modeConversation: "Conversation",
    modeOralExam: "Examen oral",
    modeWriting: "Correction d'écrit",
    modeFsp: "Simulation FSP",
    needsReview: "À réviser",
    openTraining: "Lancer l'entraînement de ce sujet",
    listen: "Écouter",
    listenPrompt: "Écoute puis écris la signification",
    imagePrompt: "Quel est ce mot en allemand ?",
    listening: "Compréhension orale",
    reading: "Compréhension écrite",
    imageVocab: "Vocabulaire en images",
    goetheB2: "Entraînement Goethe B2",
    goetheIntro: "Entraînement de type Goethe B2 (lecture/écoute/écriture/expression) — ce n'est pas un examen officiel du Goethe-Institut.",
    treatmentPlanner: "Plan de traitement",
    plannerIntro: "Remets les étapes du plan de traitement dans le bon ordre selon le cas rédigé. Cas pédagogiques simulés (pas de vrais patients).",
    plannerOrder: "Clique les étapes dans l'ordre que tu juges correct :",
    plannerCheck: "Vérifier l'ordre",
    plannerCorrect: "Ordre correct ✓",
    plannerWrong: "Ordre incorrect. Ordre correct :",
    imageQuiz: "Quiz d'images",
    imageQuizConsigne: "Observe l'image, puis choisis la bonne réponse.",
    radiographNote: "Ajouter de vraies radiographies/photos cliniques nécessite une source sous licence ; aucune image sous licence n'est incluse. Les questions actuelles reposent sur des éléments originaux (emojis/schémas) et des informations anatomiques réelles.",
    micLabel: "Parler (reconnaissance vocale du navigateur)",
    micListening: "Écoute…",
  },
};
