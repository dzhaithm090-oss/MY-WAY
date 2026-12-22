import { serverRespond, aiStatus, rateLimited } from "@/lib/assistant/serverBackend";
import type { AssistantRequest } from "@/lib/assistant/types";

/**
 * Server-side assistant endpoint.
 *
 * Calls the real Claude provider when ANTHROPIC_API_KEY is present (key read
 * from SERVER env only, never sent to the browser); otherwise returns the
 * local responder's reply, always marked `local: true`. Includes best-effort
 * rate limiting and graceful error handling.
 *
 * GET returns the AI configuration status so the UI can show whether real AI
 * is enabled — without ever exposing the key.
 */
export async function GET(): Promise<Response> {
  return Response.json(aiStatus());
}

export async function POST(request: Request): Promise<Response> {
  if (rateLimited()) {
    return Response.json({ error: "Rate limit exceeded. Try again shortly." }, { status: 429 });
  }

  let body: AssistantRequest;
  try {
    body = (await request.json()) as AssistantRequest;
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  try {
    const reply = await serverRespond({
      messages: Array.isArray(body?.messages) ? body.messages : [],
      context: body?.context ?? null,
      locale: typeof body?.locale === "string" ? body.locale : "ar",
    });
    return Response.json(reply);
  } catch {
    return Response.json({ error: "Assistant failed to respond" }, { status: 502 });
  }
}
