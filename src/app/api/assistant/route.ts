import { localAssistant } from "@/lib/assistant/localResponder";
import type { AssistantRequest } from "@/lib/assistant/types";

/**
 * Server-side assistant endpoint — the integration point for the real model.
 *
 * In phase S2 this handler will call Claude (Anthropic) using an API key read
 * from SERVER environment only (e.g. process.env.ANTHROPIC_API_KEY). The key is
 * never bundled into client code or exposed to the browser. For now it returns
 * the same temporary local stub, so the end-to-end contract already works.
 *
 * POST handlers are not cached and run at request time, so this is compatible
 * with Cache Components (no `dynamic` export needed).
 */
export async function POST(request: Request): Promise<Response> {
  let body: AssistantRequest;
  try {
    body = (await request.json()) as AssistantRequest;
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const reply = await localAssistant.respond({
    messages: Array.isArray(body?.messages) ? body.messages : [],
    context: body?.context ?? null,
    locale: typeof body?.locale === "string" ? body.locale : "ar",
  });

  return Response.json(reply);
}
