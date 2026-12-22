import type { AssistantBackend, AssistantReply, AssistantRequest } from "./types";
import { buildSystemPrompt } from "./prompts";

/**
 * SERVER-ONLY real Claude backend. Calls the Anthropic Messages API with the
 * key read from server environment (process.env.ANTHROPIC_API_KEY) — never
 * bundled into client code. If the key is missing it is NOT used (the caller
 * falls back to the clearly-marked local responder); this provider never
 * fabricates a reply and never claims to be AI when it is not.
 *
 * The model is configurable via ANTHROPIC_MODEL; the HTTP shape is the stable
 * public Messages API (anthropic-version 2023-06-01).
 */
const ANTHROPIC_URL = "https://api.anthropic.com/v1/messages";
const DEFAULT_MODEL = "claude-3-5-sonnet-latest";
const MAX_TOKENS = 1024;

export function hasApiKey(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY.trim());
}

export class ClaudeProvider implements AssistantBackend {
  readonly id = "claude";

  async respond(request: AssistantRequest): Promise<AssistantReply> {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not configured");

    const system = buildSystemPrompt(request.context, request.locale);
    const messages = request.messages
      .filter((m) => m.role === "user" || m.role === "assistant")
      .map((m) => ({ role: m.role, content: m.content }));

    const res = await fetch(ANTHROPIC_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || DEFAULT_MODEL,
        max_tokens: MAX_TOKENS,
        system,
        messages,
      }),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw new Error(`Anthropic API error ${res.status}: ${detail.slice(0, 300)}`);
    }

    const data = (await res.json()) as { content?: { type: string; text?: string }[] };
    const text = (data.content ?? [])
      .filter((b) => b.type === "text" && typeof b.text === "string")
      .map((b) => b.text as string)
      .join("\n")
      .trim();

    if (!text) throw new Error("Anthropic API returned an empty message");
    return { content: text, local: false };
  }
}

export const claudeProvider = new ClaudeProvider();
