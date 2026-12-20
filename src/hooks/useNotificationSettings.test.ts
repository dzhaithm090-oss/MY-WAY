// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useNotificationSettings } from "./useNotificationSettings";

beforeEach(() => localStorage.clear());

describe("useNotificationSettings (persistent per-section toggles)", () => {
  it("defaults every section and the global switch to on", () => {
    const { result } = renderHook(() => useNotificationSettings());
    expect(result.current.settings.global).toBe(true);
    expect(result.current.enabled("goals")).toBe(true);
    expect(result.current.enabled("sleep")).toBe(true);
  });

  it("toggles a single section independently and persists it", () => {
    const { result, unmount } = renderHook(() => useNotificationSettings());
    act(() => result.current.toggleSection("habits"));
    expect(result.current.enabled("habits")).toBe(false);
    expect(result.current.enabled("goals")).toBe(true); // others untouched
    expect(JSON.parse(localStorage.getItem("mavie.notifications")!).sections.habits).toBe(false);
    unmount();
    // Survives a remount (refresh/login).
    const again = renderHook(() => useNotificationSettings());
    expect(again.result.current.enabled("habits")).toBe(false);
  });

  it("global off disables every section's reminders without erasing their saved state", () => {
    const { result } = renderHook(() => useNotificationSettings());
    act(() => result.current.toggleGlobal());
    expect(result.current.settings.global).toBe(false);
    expect(result.current.enabled("goals")).toBe(false);
    expect(result.current.settings.sections.goals).toBe(true); // per-section value preserved
  });
});
