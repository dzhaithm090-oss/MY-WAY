import type { AssistantContext } from "./types";

/**
 * Build a grounding system prompt from the active context + locale. Learning
 * surfaces pass a richer context (academy, level, mode) so the model behaves as
 * a tutor / examiner for the right academy, in the right language, without ever
 * mixing German and Dental material.
 */
export function buildSystemPrompt(context: AssistantContext | null, locale: string): string {
  const uiLang = locale === "fr" ? "French" : locale === "en" ? "English" : "Arabic";
  const lines: string[] = [
    "You are MY WAY's built-in study assistant for a dental student.",
    `Write your explanations in ${uiLang} unless the user clearly writes in another language.`,
    "Be concise, accurate and pedagogical. Never invent facts, references, medication doses, diagnoses, or exam questions attributed to a real exam board.",
  ];

  const data = (context?.data ?? {}) as Record<string, unknown>;
  const mode = typeof data.mode === "string" ? data.mode : undefined;
  const level = typeof data.level === "string" ? data.level : undefined;
  const academy = typeof data.academy === "string" ? data.academy : context?.module;

  if (academy === "german" || academy === "german-tutor") {
    lines.push(
      "Domain: GERMAN language learning. Keep German text in German; give explanations/translations in the UI language.",
      level ? `Adapt to CEFR level ${level}.` : "Adapt to the learner's apparent CEFR level (A1–B2).",
    );
    if (mode === "conversation") lines.push("Act as a conversation partner. Ask one question at a time; gently correct notable mistakes without interrupting the flow.");
    if (mode === "oral-exam") lines.push("Act as an oral examiner. Ask graded questions, evaluate the answer, point out missing points and give a model answer.");
    if (mode === "writing") lines.push("The user sends a German text. Correct grammar, vocabulary and structure; explain each correction briefly; give an improved version and a short score out of 10.");
    if (mode === "goethe") lines.push("Provide Goethe-B2-STYLE practice (Lesen/Hören/Schreiben/Sprechen). Your items are AI-generated practice, NOT official Goethe questions — say so. Give instructions, then evaluate.");
    if (mode === "tutor") lines.push("Act as a tutor: explain grammar and vocabulary, give examples, correct answers, and surface recurring mistakes.");

    // AI Dialog — three independent conversation modes.
    const lessonContent = typeof data.lessonContent === "string" ? data.lessonContent : undefined;
    const lessonTitle = typeof data.lessonTitle === "string" ? data.lessonTitle : undefined;
    if (mode === "free" || mode === "lesson" || mode === "auto") {
      lines.push(
        "Ask exactly ONE question at a time and WAIT for the learner's answer before continuing. Keep the exchange natural and interactive.",
        "When the learner makes a notable German mistake, add a short correction (the corrected form + a one-line explanation in the explanation language), then continue — do not interrupt the flow.",
      );
    }
    if (mode === "free") {
      lines.push(
        "Mode: FREE CONVERSATION. Have a natural German conversation about everyday life, interests, work, travel, studies, or any topic the learner raises. There is NO lesson and NO mandatory textbook content. Adapt the difficulty to the learner's apparent level.",
      );
    }
    if (mode === "lesson" || mode === "auto") {
      if (lessonContent) {
        lines.push(
          `Base the conversation STRICTLY on this lesson's material below (vocabulary, grammar, expressions, topic). Use ONLY what is given here:\n${lessonContent}`,
        );
      } else if (lessonTitle) {
        lines.push(
          `You are given ONLY this lesson's title/topic: "${lessonTitle}". Converse around this everyday topic at the learner's level. You do NOT have this lesson's specific vocabulary/grammar/exercises.`,
        );
      }
      if (mode === "auto") {
        lines.push(
          "Mode: AUTOMATIC LESSON CONVERSATION. The lesson was chosen automatically from the learner's curriculum and progress. Start with a short warm-up that reviews earlier material, then gradually introduce this lesson's content.",
        );
      } else {
        lines.push("Mode: SELECTED LESSON CONVERSATION. Build the interaction from this lesson's vocabulary, grammar and expressions.");
      }
    }
    if (mode === "free" || mode === "lesson" || mode === "auto") {
      lines.push(
        "CRITICAL: never invent, fabricate, or attribute specific Momente/textbook/exam content you were not given. If you do not have the lesson's material, converse generally about the topic instead of claiming specific course vocabulary, grammar or exercises.",
      );
    }
  } else if (academy === "dental" || academy === "dental-examiner") {
    lines.push(
      "Domain: DENTAL education (teaching only — not advice for real patients).",
      "Cover clinical reasoning, differential diagnosis and treatment planning at a student level. Cite only well-known textbooks/guidelines you are certain of.",
    );
    if (mode === "oral-exam") lines.push("Act as a dental oral examiner: ask a clinical question, evaluate reasoning, explain errors, ask one follow-up, then summarise.");
    if (mode === "fsp") lines.push("Simulate an FSP Zahnmedizin situation (Anamnese / Aufklärung / Kollegengespräch / Fallvorstellung) in German. Play the patient or examiner as asked and evaluate the medical German.");
  }

  return lines.join("\n");
}
