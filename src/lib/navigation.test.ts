import { describe, it, expect } from "vitest";
import { pageTitleKeyFromPath, bottomNavItems, navItems } from "./navigation";

describe("pageTitleKeyFromPath", () => {
  it("maps the current pathname to a title key (nested routes use the first segment)", () => {
    expect(pageTitleKeyFromPath("/")).toBe("dashboard");
    expect(pageTitleKeyFromPath("/goals")).toBe("goals");
    expect(pageTitleKeyFromPath("/german/lesson/abc")).toBe("german");
    expect(pageTitleKeyFromPath("/settings")).toBe("settings");
    expect(pageTitleKeyFromPath("/achievements")).toBe("achievements");
    expect(pageTitleKeyFromPath("/unknown-route")).toBe("dashboard");
  });
});

describe("bottomNavItems", () => {
  it("is a small subset of real nav items and always includes the dashboard", () => {
    expect(bottomNavItems.length).toBeGreaterThanOrEqual(3);
    expect(bottomNavItems.length).toBeLessThanOrEqual(4);
    expect(bottomNavItems.map((i) => i.key)).toContain("dashboard");
    // Every bottom item is a genuine nav destination (no invented routes).
    for (const b of bottomNavItems) expect(navItems).toContainEqual(b);
  });
});
