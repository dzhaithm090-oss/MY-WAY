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

/** Persisted across lessons via localStorage; starts from `fallback`. */
export function useExpLang(fallback: ExpLang): readonly [ExpLang, (l: ExpLang) => void] {
  const [lang, setLang] = useState<ExpLang>(fallback);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY);
      if (isExpLang(stored)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from storage on mount
        setLang(stored);
      }
    } catch {
      /* storage unavailable — keep fallback */
    }
  }, []);

  const update = useCallback((l: ExpLang) => {
    setLang(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  return [lang, update] as const;
}
