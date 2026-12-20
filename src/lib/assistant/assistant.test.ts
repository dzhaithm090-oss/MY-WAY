import { describe, it, expect } from "vitest";
import { routeModuleFromPath, resolveContext } from "./context";
import { localAssistant } from "./localResponder";
import type { AssistantContext } from "./types";

describe("assistant context resolution", () => {
  it("derives the module from the route", () => {
    expect(routeModuleFromPath("/")).toBe("dashboard");
    expect(routeModuleFromPath("")).toBe("dashboard");
    expect(routeModuleFromPath("/planner")).toBe("planner");
    expect(routeModuleFromPath("/german/lesson/3")).toBe("german");
  });

  it("prefers a registered context over the route fallback", () => {
    expect(resolveContext(null, "habits")).toEqual({ module: "habits" });
    const registered: AssistantContext = { module: "goals", data: { n: 1 } };
    expect(resolveContext(registered, "habits")).toBe(registered);
  });
});

describe("local assistant (temporary stub)", () => {
  it("always flags replies as local and returns content", async () => {
    const r = await localAssistant.respond({ messages: [], context: null, locale: "ar" });
    expect(r.local).toBe(true);
    expect(r.content.length).toBeGreaterThan(0);
  });

  it("echoes the latest user question and is grounded by context", async () => {
    const r = await localAssistant.respond({
      messages: [
        { id: "1", role: "user", content: "كيف أضيف مهمة؟", createdAt: "t" },
      ],
      context: { module: "planner" },
      locale: "ar",
    });
    expect(r.local).toBe(true);
    expect(r.content).toContain("كيف أضيف مهمة؟");
  });

  it("responds in French when the locale is fr", async () => {
    const r = await localAssistant.respond({
      messages: [{ id: "1", role: "user", content: "Bonjour", createdAt: "t" }],
      context: { module: "planner" },
      locale: "fr",
    });
    expect(r.local).toBe(true);
    expect(r.content).toContain("Bonjour");
    expect(r.content).toContain("planning"); // French planner hint
  });
});
