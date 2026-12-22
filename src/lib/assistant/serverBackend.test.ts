import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { serverRespond, aiStatus, rateLimited } from "./serverBackend";
import type { AssistantRequest } from "./types";

const req: AssistantRequest = {
  messages: [{ id: "1", role: "user", content: "Hallo", createdAt: "x" }],
  context: { module: "german-tutor", data: { academy: "german", mode: "tutor", level: "A2" } },
  locale: "fr",
};

const originalKey = process.env.ANTHROPIC_API_KEY;
const originalFetch = globalThis.fetch;

beforeEach(() => {
  delete process.env.ANTHROPIC_API_KEY;
});
afterEach(() => {
  if (originalKey === undefined) delete process.env.ANTHROPIC_API_KEY;
  else process.env.ANTHROPIC_API_KEY = originalKey;
  globalThis.fetch = originalFetch;
  vi.restoreAllMocks();
});

describe("aiStatus / fallback without a key", () => {
  it("reports not-configured and returns a local reply marked local:true", async () => {
    expect(aiStatus().configured).toBe(false);
    const reply = await serverRespond(req);
    expect(reply.local).toBe(true);
    expect(reply.content.length).toBeGreaterThan(0);
  });
});

describe("real Claude path (mocked fetch, no network)", () => {
  it("calls Anthropic with a server-side key and returns local:false", async () => {
    process.env.ANTHROPIC_API_KEY = "sk-ant-test";
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ content: [{ type: "text", text: "Voici la correction." }] }),
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const reply = await serverRespond(req);
    expect(reply).toEqual({ content: "Voici la correction.", local: false });

    // The key travels in the header, never in the body, and only server-side.
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toContain("api.anthropic.com");
    expect((init.headers as Record<string, string>)["x-api-key"]).toBe("sk-ant-test");
    expect(init.body).not.toContain("sk-ant-test");
  });

  it("degrades to an honest local reply on API error", async () => {
    process.env.ANTHROPIC_API_KEY = "sk-ant-test";
    globalThis.fetch = vi
      .fn()
      .mockResolvedValue({ ok: false, status: 500, text: async () => "boom" }) as unknown as typeof fetch;
    const reply = await serverRespond(req);
    expect(reply.local).toBe(true);
  });
});

describe("rate limiting", () => {
  it("blocks after the per-window limit", () => {
    const base = 10_000_000;
    let blockedAt = -1;
    for (let i = 0; i < 25; i++) {
      if (rateLimited(base + i) && blockedAt < 0) blockedAt = i;
    }
    expect(blockedAt).toBeGreaterThan(0);
  });
});
