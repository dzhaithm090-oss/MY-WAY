// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useExpLang, type ExpLang } from "./useExpLang";

beforeEach(() => localStorage.clear());

describe("useExpLang (explanation language follows UI locale until chosen)", () => {
  it("follows the UI locale (fallback) when the user has not chosen one", () => {
    const { result, rerender } = renderHook(({ fb }) => useExpLang(fb), {
      initialProps: { fb: "ar" as ExpLang },
    });
    expect(result.current[0]).toBe("ar");
    // Switching the UI to French must move explanations to French — the bug fix.
    rerender({ fb: "fr" });
    expect(result.current[0]).toBe("fr");
  });

  it("keeps an explicit choice regardless of later UI-locale changes", () => {
    const { result, rerender } = renderHook(({ fb }) => useExpLang(fb), {
      initialProps: { fb: "fr" as ExpLang },
    });
    act(() => result.current[1]("en"));
    expect(result.current[0]).toBe("en");
    expect(localStorage.getItem("mavie.german.explang")).toBe("en");
    rerender({ fb: "ar" });
    expect(result.current[0]).toBe("en"); // explicit choice preserved
  });

  it("hydrates a previously stored explicit choice on mount", () => {
    localStorage.setItem("mavie.german.explang", "fr");
    const { result } = renderHook(() => useExpLang("ar"));
    expect(result.current[0]).toBe("fr");
  });
});
