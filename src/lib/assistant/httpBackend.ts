import type { AssistantBackend, AssistantReply, AssistantRequest } from "./types";

/**
 * CLIENT backend: posts to the server route `/api/assistant`, so the API key
 * never reaches the browser. On any network/parse failure it returns a safe
 * reply marked `local: true` so the assistant UI never breaks and never
 * misrepresents a failure as a real AI answer.
 */
export class HttpBackend implements AssistantBackend {
  readonly id = "http";

  async respond(request: AssistantRequest): Promise<AssistantReply> {
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(request),
      });
      if (!res.ok) throw new Error(`assistant route ${res.status}`);
      const data = (await res.json()) as Partial<AssistantReply>;
      if (typeof data.content !== "string") throw new Error("bad reply");
      return { content: data.content, local: data.local !== false };
    } catch {
      const msg =
        request.locale === "fr"
          ? "Assistant indisponible pour le moment. Réessaie dans un instant."
          : "المساعد غير متاح حالياً. أعد المحاولة بعد قليل.";
      return { content: msg, local: true };
    }
  }
}

export const httpBackend = new HttpBackend();
