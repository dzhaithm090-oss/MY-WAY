import { describe, it, expect } from "vitest";
import { WIDGET_LINKS, widgetDeepLink, resolveWidgetPath } from "./deeplinks";

describe("widget deep links", () => {
  it("maps every section to an existing in-app route", () => {
    for (const path of Object.values(WIDGET_LINKS)) {
      expect(path.startsWith("/")).toBe(true);
    }
  });

  it("builds and resolves a myway:// deep link round-trip", () => {
    expect(widgetDeepLink("goals")).toBe("myway://goals");
    expect(resolveWidgetPath("myway://goals")).toBe("/goals");
    expect(resolveWidgetPath("myway://dental")).toBe("/dental-academy");
  });

  it("returns null for unknown or malformed links", () => {
    expect(resolveWidgetPath("myway://unknown")).toBeNull();
    expect(resolveWidgetPath("https://example.com")).toBeNull();
    expect(resolveWidgetPath("")).toBeNull();
  });
});
