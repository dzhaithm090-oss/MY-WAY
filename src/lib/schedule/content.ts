/**
 * My Schedule content & UI strings, trilingual (ar/fr/en) via the same L3 shape
 * the German/Fitness modules use; the display language is chosen with the
 * shared `useExpLang` hook (seeded from the app locale), so Arabic, French and
 * English are all supported without changing the global ar/fr UI dictionary.
 */

export type L3 = { ar: string; fr: string; en: string };
export type SchedLang = "ar" | "fr" | "en";

export const tr = (o: L3, lang: SchedLang): string => o[lang];

/* --------------------------- Categories ------------------------------- */

export interface Category {
  key: string;
  label: L3;
  color: string; // hex
}

export const CATEGORIES: Category[] = [
  { key: "studying", label: { ar: "الدراسة", fr: "Étude", en: "Studying" }, color: "#6366f1" },
  { key: "university", label: { ar: "محاضرات الجامعة", fr: "Cours à la fac", en: "University Classes" }, color: "#4f46e5" },
  { key: "dentalClinic", label: { ar: "عيادة الأسنان", fr: "Clinique dentaire", en: "Dental Clinic" }, color: "#0ea5e9" },
  { key: "clinicalPractice", label: { ar: "التدريب السريري", fr: "Pratique clinique", en: "Clinical Practice" }, color: "#0284c7" },
  { key: "german", label: { ar: "تعلّم الألمانية", fr: "Allemand", en: "German Learning" }, color: "#8b5cf6" },
  { key: "examPrep", label: { ar: "تحضير الامتحانات", fr: "Préparation aux examens", en: "Exam Preparation" }, color: "#db2777" },
  { key: "reading", label: { ar: "القراءة", fr: "Lecture", en: "Reading" }, color: "#7c3aed" },
  { key: "homework", label: { ar: "الواجبات", fr: "Devoirs", en: "Homework" }, color: "#9333ea" },
  { key: "gym", label: { ar: "النادي الرياضي", fr: "Salle de sport", en: "Gym" }, color: "#059669" },
  { key: "cardio", label: { ar: "تمارين القلب", fr: "Cardio", en: "Cardio" }, color: "#10b981" },
  { key: "core", label: { ar: "تمارين الجذع", fr: "Gainage", en: "Core Exercises" }, color: "#14b8a6" },
  { key: "walking", label: { ar: "المشي", fr: "Marche", en: "Walking" }, color: "#22c55e" },
  { key: "meals", label: { ar: "الوجبات", fr: "Repas", en: "Meals" }, color: "#f59e0b" },
  { key: "sleep", label: { ar: "النوم", fr: "Sommeil", en: "Sleep" }, color: "#64748b" },
  { key: "wakeup", label: { ar: "الاستيقاظ", fr: "Réveil", en: "Wake Up" }, color: "#f97316" },
  { key: "rest", label: { ar: "الراحة", fr: "Repos", en: "Rest" }, color: "#94a3b8" },
  { key: "appointments", label: { ar: "مواعيد شخصية", fr: "Rendez-vous perso", en: "Personal Appointments" }, color: "#e11d48" },
  { key: "shopping", label: { ar: "التسوّق", fr: "Courses", en: "Shopping" }, color: "#d97706" },
  { key: "family", label: { ar: "وقت العائلة", fr: "Famille", en: "Family Time" }, color: "#ec4899" },
  { key: "social", label: { ar: "أنشطة اجتماعية", fr: "Activités sociales", en: "Social Activities" }, color: "#f43f5e" },
  { key: "religious", label: { ar: "أنشطة دينية", fr: "Activités religieuses", en: "Religious Activities" }, color: "#16a34a" },
  { key: "travel", label: { ar: "السفر", fr: "Voyage", en: "Travel" }, color: "#0891b2" },
  { key: "projects", label: { ar: "المشاريع", fr: "Projets", en: "Projects" }, color: "#2563eb" },
  { key: "admin", label: { ar: "مهام إدارية", fr: "Tâches administratives", en: "Administrative Tasks" }, color: "#475569" },
  { key: "freeTime", label: { ar: "وقت حرّ", fr: "Temps libre", en: "Free Time" }, color: "#84cc16" },
  { key: "other", label: { ar: "أخرى", fr: "Autre", en: "Other" }, color: "#9ca3af" },
];

const CAT_MAP = new Map(CATEGORIES.map((c) => [c.key, c]));

export const categoryLabel = (key: string, lang: SchedLang, customName?: string): string => {
  if (key.startsWith("custom:")) return customName ?? key.slice(7);
  const c = CAT_MAP.get(key);
  return c ? tr(c.label, lang) : key;
};

export const categoryColor = (key: string, customColor?: string): string => {
  if (key.startsWith("custom:")) return customColor ?? "#9ca3af";
  return CAT_MAP.get(key)?.color ?? "#9ca3af";
};

/* ------------------------ Predefined templates ------------------------ */

export interface TemplateItemDef {
  title: L3;
  categoryKey: string;
  start: string;
  end?: string;
}
export interface TemplateDef {
  key: string;
  name: L3;
  items: TemplateItemDef[];
}

const T = (ar: string, fr: string, en: string): L3 => ({ ar, fr, en });

export const PREDEFINED_TEMPLATES: TemplateDef[] = [
  {
    key: "study-day",
    name: T("يوم دراسة", "Journée d'étude", "Study Day"),
    items: [
      { title: T("الاستيقاظ", "Réveil", "Wake up"), categoryKey: "wakeup", start: "07:00", end: "07:30" },
      { title: T("فطور", "Petit-déjeuner", "Breakfast"), categoryKey: "meals", start: "07:30", end: "08:00" },
      { title: T("دراسة", "Étude", "Study session"), categoryKey: "studying", start: "08:30", end: "11:30" },
      { title: T("غداء", "Déjeuner", "Lunch"), categoryKey: "meals", start: "12:30", end: "13:15" },
      { title: T("دراسة", "Étude", "Study session"), categoryKey: "studying", start: "15:00", end: "18:00" },
      { title: T("قراءة", "Lecture", "Reading"), categoryKey: "reading", start: "21:00", end: "22:00" },
    ],
  },
  {
    key: "university-day",
    name: T("يوم جامعي", "Journée à la fac", "University Day"),
    items: [
      { title: T("الاستيقاظ", "Réveil", "Wake up"), categoryKey: "wakeup", start: "06:30", end: "07:00" },
      { title: T("محاضرات", "Cours", "Classes"), categoryKey: "university", start: "08:00", end: "12:00" },
      { title: T("غداء", "Déjeuner", "Lunch"), categoryKey: "meals", start: "12:00", end: "13:00" },
      { title: T("محاضرات", "Cours", "Classes"), categoryKey: "university", start: "13:30", end: "16:30" },
      { title: T("مراجعة", "Révision", "Review"), categoryKey: "studying", start: "18:00", end: "19:30" },
    ],
  },
  {
    key: "clinic-day",
    name: T("يوم عيادة", "Journée clinique", "Clinic Day"),
    items: [
      { title: T("الاستيقاظ", "Réveil", "Wake up"), categoryKey: "wakeup", start: "06:30", end: "07:00" },
      { title: T("عيادة الأسنان", "Clinique dentaire", "Dental clinic"), categoryKey: "dentalClinic", start: "08:00", end: "13:00" },
      { title: T("غداء", "Déjeuner", "Lunch"), categoryKey: "meals", start: "13:00", end: "14:00" },
      { title: T("تدريب سريري", "Pratique clinique", "Clinical practice"), categoryKey: "clinicalPractice", start: "14:00", end: "17:00" },
    ],
  },
  {
    key: "exam-prep-day",
    name: T("يوم تحضير امتحان", "Journée de révision", "Exam Preparation Day"),
    items: [
      { title: T("مراجعة مكثّفة", "Révision intensive", "Intensive review"), categoryKey: "examPrep", start: "08:00", end: "11:00" },
      { title: T("راحة", "Pause", "Break"), categoryKey: "rest", start: "11:00", end: "11:30" },
      { title: T("حلّ تمارين", "Exercices", "Practice problems"), categoryKey: "examPrep", start: "11:30", end: "13:00" },
      { title: T("مراجعة", "Révision", "Review"), categoryKey: "examPrep", start: "15:00", end: "18:00" },
    ],
  },
  {
    key: "german-day",
    name: T("يوم ألمانية", "Journée allemand", "German Learning Day"),
    items: [
      { title: T("مفردات", "Vocabulaire", "Vocabulary"), categoryKey: "german", start: "09:00", end: "10:00" },
      { title: T("قواعد", "Grammaire", "Grammar"), categoryKey: "german", start: "10:30", end: "11:30" },
      { title: T("استماع ومحادثة", "Écoute & oral", "Listening & speaking"), categoryKey: "german", start: "16:00", end: "17:00" },
    ],
  },
  {
    key: "gym-day",
    name: T("يوم نادٍ رياضي", "Journée sport", "Gym Day"),
    items: [
      { title: T("تمرين قوّة", "Musculation", "Strength workout"), categoryKey: "gym", start: "17:00", end: "18:30" },
      { title: T("تمارين الجذع", "Gainage", "Core exercises"), categoryKey: "core", start: "18:30", end: "18:50" },
    ],
  },
  {
    key: "rest-day",
    name: T("يوم راحة", "Journée de repos", "Rest Day"),
    items: [
      { title: T("نوم كافٍ", "Sommeil", "Sleep in"), categoryKey: "sleep", start: "07:00", end: "09:00" },
      { title: T("مشي خفيف", "Marche légère", "Light walk"), categoryKey: "walking", start: "10:00", end: "10:45" },
      { title: T("وقت حرّ", "Temps libre", "Free time"), categoryKey: "freeTime", start: "15:00", end: "18:00" },
    ],
  },
  {
    key: "weekend",
    name: T("جدول نهاية الأسبوع", "Week-end", "Weekend Schedule"),
    items: [
      { title: T("وقت العائلة", "Famille", "Family time"), categoryKey: "family", start: "10:00", end: "12:00" },
      { title: T("تسوّق", "Courses", "Shopping"), categoryKey: "shopping", start: "16:00", end: "17:30" },
      { title: T("نشاط اجتماعي", "Social", "Social activity"), categoryKey: "social", start: "20:00", end: "22:00" },
    ],
  },
  {
    key: "productive-day",
    name: T("يوم منتج", "Journée productive", "Productive Day"),
    items: [
      { title: T("الاستيقاظ", "Réveil", "Wake up"), categoryKey: "wakeup", start: "06:00", end: "06:30" },
      { title: T("عمل عميق", "Travail profond", "Deep work"), categoryKey: "projects", start: "07:00", end: "10:00" },
      { title: T("دراسة", "Étude", "Study"), categoryKey: "studying", start: "10:30", end: "12:30" },
      { title: T("نادٍ رياضي", "Sport", "Gym"), categoryKey: "gym", start: "17:00", end: "18:30" },
      { title: T("قراءة", "Lecture", "Reading"), categoryKey: "reading", start: "21:00", end: "22:00" },
    ],
  },
];

/* ------------------------------ UI strings ---------------------------- */

export const S = {
  title: { ar: "جدولي", fr: "Mon emploi du temps", en: "My Schedule" },
  subtitle: { ar: "نظّم يومك وأسبوعك ومواعيدك.", fr: "Organisez votre jour, votre semaine et vos rendez-vous.", en: "Organize your day, week and appointments." },
  // views
  day: { ar: "اليوم", fr: "Jour", en: "Day" },
  week: { ar: "الأسبوع", fr: "Semaine", en: "Week" },
  templates: { ar: "القوالب", fr: "Modèles", en: "Templates" },
  today: { ar: "اليوم", fr: "Aujourd'hui", en: "Today" },
  prev: { ar: "السابق", fr: "Précédent", en: "Previous" },
  next: { ar: "التالي", fr: "Suivant", en: "Next" },
  // dashboard
  todaysActivities: { ar: "أنشطة اليوم", fr: "Activités du jour", en: "Today's activities" },
  nextUp: { ar: "التالي", fr: "À venir", en: "Next up" },
  pending: { ar: "قيد الانتظار", fr: "En attente", en: "Pending" },
  completed: { ar: "مكتملة", fr: "Terminées", en: "Completed" },
  overdue: { ar: "متأخّرة", fr: "En retard", en: "Overdue" },
  daySummary: { ar: "إجمالي وقت اليوم", fr: "Temps total du jour", en: "Daily time total" },
  // actions
  quickAdd: { ar: "إضافة سريعة", fr: "Ajout rapide", en: "Quick Add" },
  detailedAdd: { ar: "إضافة مفصّلة", fr: "Ajout détaillé", en: "Detailed Add" },
  add: { ar: "إضافة", fr: "Ajouter", en: "Add" },
  save: { ar: "حفظ", fr: "Enregistrer", en: "Save" },
  edit: { ar: "تعديل", fr: "Modifier", en: "Edit" },
  delete: { ar: "حذف", fr: "Supprimer", en: "Delete" },
  duplicate: { ar: "تكرار", fr: "Dupliquer", en: "Duplicate" },
  cancel: { ar: "إلغاء", fr: "Annuler", en: "Cancel" },
  close: { ar: "إغلاق", fr: "Fermer", en: "Close" },
  advancedOptions: { ar: "خيارات متقدّمة", fr: "Options avancées", en: "Advanced options" },
  confirmDelete: { ar: "هل تريد الحذف؟", fr: "Confirmer la suppression ?", en: "Delete this?" },
  none: { ar: "لا شيء بعد.", fr: "Rien pour l'instant.", en: "Nothing yet." },
  noActivities: { ar: "لا أنشطة في هذا اليوم.", fr: "Aucune activité ce jour.", en: "No activities on this day." },
  // fields
  activityTitle: { ar: "العنوان", fr: "Titre", en: "Title" },
  category: { ar: "الفئة", fr: "Catégorie", en: "Category" },
  subcategory: { ar: "فئة فرعية", fr: "Sous-catégorie", en: "Subcategory" },
  date: { ar: "التاريخ", fr: "Date", en: "Date" },
  startTime: { ar: "وقت البدء", fr: "Heure de début", en: "Start time" },
  endTime: { ar: "وقت الانتهاء", fr: "Heure de fin", en: "End time" },
  duration: { ar: "المدّة", fr: "Durée", en: "Duration" },
  location: { ar: "المكان", fr: "Lieu", en: "Location" },
  description: { ar: "الوصف", fr: "Description", en: "Description" },
  notes: { ar: "ملاحظات", fr: "Notes", en: "Notes" },
  priority: { ar: "الأولوية", fr: "Priorité", en: "Priority" },
  status: { ar: "الحالة", fr: "Statut", en: "Status" },
  color: { ar: "لون مخصّص", fr: "Couleur", en: "Custom color" },
  relatedGoal: { ar: "هدف/مشروع مرتبط", fr: "Objectif/projet lié", en: "Related goal/project" },
  // priority
  low: { ar: "منخفضة", fr: "Basse", en: "Low" },
  medium: { ar: "متوسّطة", fr: "Moyenne", en: "Medium" },
  high: { ar: "عالية", fr: "Haute", en: "High" },
  // status
  planned: { ar: "مخطّط", fr: "Planifié", en: "Planned" },
  inProgress: { ar: "قيد التنفيذ", fr: "En cours", en: "In Progress" },
  completedStatus: { ar: "مكتمل", fr: "Terminé", en: "Completed" },
  postponed: { ar: "مؤجّل", fr: "Reporté", en: "Postponed" },
  cancelled: { ar: "ملغى", fr: "Annulé", en: "Cancelled" },
  // recurrence
  recurrence: { ar: "التكرار", fr: "Récurrence", en: "Recurrence" },
  recNone: { ar: "بدون", fr: "Aucune", en: "None" },
  recDaily: { ar: "يومياً", fr: "Quotidienne", en: "Daily" },
  recWeekly: { ar: "أسبوعياً", fr: "Hebdomadaire", en: "Weekly" },
  recWeekdays: { ar: "أيام محدّدة", fr: "Jours choisis", en: "Selected weekdays" },
  recUntil: { ar: "ينتهي في", fr: "Jusqu'au", en: "Until" },
  editSeries: { ar: "تعديل السلسلة كاملة", fr: "Modifier toute la série", en: "Edit whole series" },
  editOne: { ar: "هذا الحدث فقط", fr: "Cette occurrence", en: "This occurrence only" },
  deleteSeries: { ar: "حذف السلسلة كاملة", fr: "Supprimer la série", en: "Delete whole series" },
  deleteOne: { ar: "حذف هذا فقط", fr: "Supprimer celle-ci", en: "Delete this one" },
  // reminders
  reminder: { ar: "التذكير", fr: "Rappel", en: "Reminder" },
  reminderOff: { ar: "بدون تذكير", fr: "Sans rappel", en: "No reminder" },
  atTime: { ar: "عند الموعد", fr: "À l'heure", en: "At activity time" },
  min5: { ar: "قبل 5 دقائق", fr: "5 min avant", en: "5 min before" },
  min10: { ar: "قبل 10 دقائق", fr: "10 min avant", en: "10 min before" },
  min15: { ar: "قبل 15 دقيقة", fr: "15 min avant", en: "15 min before" },
  min30: { ar: "قبل 30 دقيقة", fr: "30 min avant", en: "30 min before" },
  customMin: { ar: "دقائق مخصّصة", fr: "Minutes perso.", en: "Custom minutes" },
  enableNotifications: { ar: "تفعيل الإشعارات", fr: "Activer les notifications", en: "Enable notifications" },
  notifBlocked: { ar: "الإشعارات محظورة في المتصفّح. ستظهر التذكيرات داخل التطبيق.", fr: "Notifications bloquées. Les rappels s'afficheront dans l'app.", en: "Notifications blocked. Reminders will show in-app." },
  notifGranted: { ar: "الإشعارات مفعّلة.", fr: "Notifications activées.", en: "Notifications enabled." },
  notifNote: { ar: "تعمل التذكيرات عندما يكون التطبيق مفتوحاً. الإشعارات في الخلفية غير مدعومة بعد.", fr: "Les rappels fonctionnent quand l'app est ouverte. Les notifications en arrière-plan ne sont pas encore prises en charge.", en: "Reminders work while the app is open. Background notifications are not supported yet." },
  snooze: { ar: "تأجيل 5 دقائق", fr: "Reporter 5 min", en: "Snooze 5 min" },
  dismiss: { ar: "إغلاق", fr: "Ignorer", en: "Dismiss" },
  reminderDue: { ar: "تذكير", fr: "Rappel", en: "Reminder" },
  // search / filter
  search: { ar: "بحث بالعنوان…", fr: "Rechercher par titre…", en: "Search by title…" },
  filterCategory: { ar: "الفئة", fr: "Catégorie", en: "Category" },
  filterPriority: { ar: "الأولوية", fr: "Priorité", en: "Priority" },
  all: { ar: "الكل", fr: "Tous", en: "All" },
  showCompleted: { ar: "إظهار المكتملة", fr: "Afficher terminées", en: "Show completed" },
  overlapWarning: { ar: "تنبيه: يتعارض هذا النشاط مع نشاط آخر. هل تريد المتابعة؟", fr: "Attention : cette activité en chevauche une autre. Continuer ?", en: "Warning: this activity overlaps another. Continue anyway?" },
  rescheduleOverdue: { ar: "إعادة جدولة المتأخّرة إلى اليوم", fr: "Replanifier en retard à aujourd'hui", en: "Reschedule overdue to today" },
  // templates
  templatesTitle: { ar: "قوالب الجدول", fr: "Modèles d'emploi du temps", en: "Schedule Templates" },
  applyTo: { ar: "تطبيق على تاريخ", fr: "Appliquer à une date", en: "Apply to date" },
  apply: { ar: "تطبيق", fr: "Appliquer", en: "Apply" },
  preview: { ar: "معاينة", fr: "Aperçu", en: "Preview" },
  applyWarnExisting: { ar: "يوجد أنشطة في هذا اليوم. سيُضاف القالب دون حذفها. متابعة؟", fr: "Des activités existent déjà ce jour. Le modèle sera ajouté sans les supprimer. Continuer ?", en: "This day already has activities. The template will be added without deleting them. Continue?" },
  saveAsTemplate: { ar: "حفظ يوم كقالب", fr: "Enregistrer le jour comme modèle", en: "Save day as template" },
  myTemplates: { ar: "قوالبي", fr: "Mes modèles", en: "My templates" },
  predefined: { ar: "قوالب جاهزة", fr: "Modèles prédéfinis", en: "Predefined" },
  templateName: { ar: "اسم القالب", fr: "Nom du modèle", en: "Template name" },
  activitiesCount: { ar: "نشاط", fr: "activités", en: "activities" },
  // bulk / repeat
  repeatOn: { ar: "تكرار على الأيام", fr: "Répéter les jours", en: "Repeat on weekdays" },
  bulkAdd: { ar: "إضافة دفعة", fr: "Ajout groupé", en: "Bulk Add" },
  bulkHint: { ar: "سطر لكلّ نشاط: العنوان، الوقت (HH:MM)", fr: "Une ligne par activité : titre, heure (HH:MM)", en: "One line per activity: title, time (HH:MM)" },
  moveHint: { ar: "اسحب النشاط إلى يوم آخر لنقله.", fr: "Glissez l'activité vers un autre jour.", en: "Drag an activity to another day to move it." },
  repeatPrevDay: { ar: "تكرار اليوم السابق", fr: "Répéter la veille", en: "Repeat previous day" },
} satisfies Record<string, L3>;

/* weekday short labels (Mon-first) */
export const WEEKDAYS: L3[] = [
  { ar: "إث", fr: "Lun", en: "Mon" },
  { ar: "ثل", fr: "Mar", en: "Tue" },
  { ar: "أر", fr: "Mer", en: "Wed" },
  { ar: "خم", fr: "Jeu", en: "Thu" },
  { ar: "جم", fr: "Ven", en: "Fri" },
  { ar: "سب", fr: "Sam", en: "Sat" },
  { ar: "أح", fr: "Dim", en: "Sun" },
];
