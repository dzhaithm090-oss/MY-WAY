"use client";

import { useCallback, useEffect, useState } from "react";

/** Explanation/translation language inside a lesson — independent of the app
 *  UI locale, and independent of the German content (which never changes). */
export type ExpLang = "ar" | "fr" | "en";

export const EXP_LANGS: ExpLang[] = ["ar", "fr", "en"];

const KEY = "mavie.german.explang";

function isExpLang(v: unknown): v is ExpLang {
  return v === "ar" || v === "fr" || v === "en";
}

/**
 * Explanation language for lesson content. Until the user EXPLICITLY picks one,
 * it follows the app UI locale (`fallback`), so switching the interface to
 * French also moves explanations to French — fixing the bug where Arabic
 * explanations stayed visible in French mode. Once the user chooses a specific
 * explanation language it is persisted and kept, independent of the UI locale.
 */
export function useExpLang(fallback: ExpLang): readonly [ExpLang, (l: ExpLang) => void] {
  const [explicit, setExplicit] = useState<ExpLang | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY);
      if (isExpLang(stored)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from storage on mount
        setExplicit(stored);
      }
    } catch {
      /* storage unavailable — fall back to the UI locale */
    }
  }, []);

  const update = useCallback((l: ExpLang) => {
    setExplicit(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  // No explicit choice → mirror the UI locale (reactive to language switches).
  const lang = explicit ?? fallback;
  return [lang, update] as const;
}
