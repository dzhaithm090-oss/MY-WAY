import type { AssistantReply, AssistantRequest } from "./types";
import { localAssistant } from "./localResponder";
import { claudeProvider, hasApiKey } from "./claudeProvider";

/**
 * Server-side assistant selection + safety wrapper.
 *
 * - Uses the real Claude provider when ANTHROPIC_API_KEY is set; otherwise
 *   falls back to the local responder, which is ALWAYS marked `local: true`
 *   so the UI can tell the user AI is not configured. No local reply is ever
 *   presented as real AI.
 * - Best-effort in-memory rate limiting (per server instance).
 * - Network/API errors degrade gracefully to the local responder with an
 *   honest note, instead of crashing the request.
 */
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 20;
const hits: number[] = [];

export function rateLimited(now = Date.now()): boolean {
  while (hits.length > 0 && now - hits[0] > WINDOW_MS) hits.shift();
  if (hits.length >= MAX_PER_WINDOW) return true;
  hits.push(now);
  return false;
}

export interface AiStatus {
  configured: boolean;
  provider: "claude" | "local";
}

export function aiStatus(): AiStatus {
  return { configured: hasApiKey(), provider: hasApiKey() ? "claude" : "local" };
}

export async function serverRespond(request: AssistantRequest): Promise<AssistantReply> {
  if (!hasApiKey()) {
    return localAssistant.respond(request);
  }
  try {
    return await claudeProvider.respond(request);
  } catch {
    // Degrade honestly: local reply, clearly marked not-AI.
    const fallback = await localAssistant.respond(request);
    return { ...fallback, local: true };
  }
}
