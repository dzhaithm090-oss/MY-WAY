import type { AssistantBackend, AssistantReply, AssistantRequest } from "./types";

/**
 * TEMPORARY LOCAL ASSISTANT (phase F2).
 *
 * This is NOT a real AI model. It is an offline, heuristic placeholder that
 * keeps the assistant surfaces working — and honest — until phase S2 wires the
 * real Claude backend server-side. It never fabricates facts; every reply is
 * clearly marked local (`local: true`) and the UI labels it as temporary.
 */

type Lang = "ar" | "fr" | "en";
const toLang = (locale: string): Lang => (locale === "fr" ? "fr" : locale === "en" ? "en" : "ar");

const MODULE_HINT: Record<Lang, Record<string, string>> = {
  ar: {
    dashboard: "من لوحة التحكم ترى ملخص يومك ومهامه.",
    planner: "أضف مهام يومك وأعد ترتيبها من المخطط.",
    habits: "تابع عاداتك يوميًا للحفاظ على سلسلتك.",
    goals: "قسّم أهدافك إلى مراحل لمتابعة تقدّمك.",
    journal: "دوّن مزاجك وأفكارك في اليوميات.",
    history: "يعرض السجل كل ما أنجزته عبر MY WAY.",
    german: "في أكاديمية الألمانية (A1–B2): دروس ومفردات وقواعد ومراجعة بالبطاقات.",
    "german-dialog": "حوار الألمانية: تدرّب بالمحادثة (حرّة، درس Momente، أو تلقائي).",
    dentistry: "وحدة طب الأسنان قيد التطوير وستتوفر قريبًا.",
    fitness: "وحدة اللياقة قيد التطوير وستتوفر قريبًا.",
    settings: "يمكنك تعديل اسمك وتفضيلاتك من الإعدادات.",
  },
  fr: {
    dashboard: "Le tableau de bord résume votre journée et vos tâches.",
    planner: "Ajoutez et réorganisez vos tâches du jour dans le planning.",
    habits: "Validez vos habitudes chaque jour pour garder votre série.",
    goals: "Découpez vos objectifs en étapes pour suivre votre progression.",
    journal: "Notez votre humeur et vos pensées dans le journal.",
    history: "L'historique regroupe tout ce que vous avez accompli.",
    german: "L'Académie d'allemand (A1–B2) : leçons, vocabulaire, grammaire et révision par cartes.",
    "german-dialog": "Dialogue allemand : entraîne-toi en conversation (libre, leçon Momente, ou automatique).",
    dentistry: "Le module de dentisterie arrive bientôt.",
    fitness: "Le module de forme arrive bientôt.",
    settings: "Modifiez votre nom et vos préférences dans les paramètres.",
  },
  en: {
    dashboard: "The dashboard sums up your day and its tasks.",
    planner: "Add and reorder today's tasks in the planner.",
    habits: "Check off your habits each day to keep your streak.",
    goals: "Break your goals into steps to track your progress.",
    journal: "Note your mood and thoughts in the journal.",
    history: "History gathers everything you've accomplished in MY WAY.",
    german: "In the German Academy (A1–B2): lessons, vocabulary, grammar and flashcard review.",
    "german-dialog": "German dialog: practise by conversation (free, Momente lesson, or automatic).",
    dentistry: "The dentistry module is under development and coming soon.",
    fitness: "The fitness module is under development and coming soon.",
    settings: "Change your name and preferences in the settings.",
  },
};

const INTRO: Record<Lang, string> = {
  ar: "أنا مساعد MY WAY المحلي المؤقت. سيصل المساعد الذكي الكامل في مرحلة لاحقة.",
  fr: "Je suis l'assistant local temporaire de MY WAY. L'assistant IA complet arrivera plus tard.",
  en: "I'm MY WAY's temporary local assistant. The full AI assistant will arrive later.",
};

const NOTE: Record<Lang, string> = {
  ar: "(مساعد محلي مؤقت — بلا اتصال بنموذج ذكي بعد.)",
  fr: "(Assistant local temporaire — pas encore connecté à un modèle IA.)",
  en: "(Temporary local assistant — not connected to an AI model yet.)",
};

function lastUserMessage(req: AssistantRequest): string {
  for (let i = req.messages.length - 1; i >= 0; i -= 1) {
    if (req.messages[i].role === "user") return req.messages[i].content.trim();
  }
  return "";
}

function compose(req: AssistantRequest): string {
  const l = toLang(req.locale);
  const question = lastUserMessage(req);
  const moduleKey = req.context?.module;
  const hint = (moduleKey && MODULE_HINT[l][moduleKey]) || "";

  if (!question) {
    return [INTRO[l], hint, NOTE[l]].filter(Boolean).join(" ");
  }

  const ack: Record<Lang, string> = {
    ar: `تلقيت سؤالك: «${question}».`,
    fr: `J'ai bien reçu votre question : « ${question} ».`,
    en: `I've received your question: “${question}”.`,
  };
  const genericHelp: Record<Lang, string> = {
    ar: "أنا هنا للمساعدة داخل كل وحدة من MY WAY.",
    fr: "Je suis là pour vous aider dans chaque module de MY WAY.",
    en: "I'm here to help across every MY WAY module.",
  };
  return `${ack[l]} ${hint || genericHelp[l]} ${NOTE[l]}`;
}

export const localAssistant: AssistantBackend = {
  id: "local-stub",
  async respond(request: AssistantRequest): Promise<AssistantReply> {
    return { content: compose(request), local: true };
  },
};
