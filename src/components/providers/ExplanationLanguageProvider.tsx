"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { isLocale, localeDirection, type Locale } from "@/i18n/config";
import { useLanguage } from "./LanguageProvider";

/**
 * Explanation language — the language in which multilingual CONTENT explanations
 * (e.g. the Dental Academy lessons) are shown. It is DISTINCT from:
 *   - the app interface language (LanguageProvider / topbar toggle), and
 *   - the original/technical content language (kept inside the content itself).
 *
 * By default it follows the interface language, so nothing changes until the
 * user explicitly picks one from the content-level sticky bar. Once chosen it
 * is persisted and stays independent of the interface language.
 */

const STORAGE_KEY = "mavie.explainLocale";

interface ExplanationLanguageValue {
  explainLocale: Locale;
  explainDir: "rtl" | "ltr";
  setExplainLocale: (locale: Locale) => void;
}

const Ctx = createContext<ExplanationLanguageValue | null>(null);

export function ExplanationLanguageProvider({ children }: { children: React.ReactNode }) {
  const { locale: appLocale } = useLanguage();
  const [explainLocale, setExplain] = useState<Locale>(appLocale);
  const touchedRef = useRef(false);

  // Mount: apply a previously chosen explanation language (independent choice).
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) {
      touchedRef.current = true;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setExplain(stored);
    }
  }, []);

  // Until the user chooses explicitly, track the interface language.
  useEffect(() => {
    if (!touchedRef.current) setExplain(appLocale);
  }, [appLocale]);

  const setExplainLocale = useCallback((next: Locale) => {
    touchedRef.current = true;
    setExplain(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<ExplanationLanguageValue>(
    () => ({ explainLocale, explainDir: localeDirection[explainLocale], setExplainLocale }),
    [explainLocale, setExplainLocale],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useExplainLocale(): ExplanationLanguageValue {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useExplainLocale must be used within an ExplanationLanguageProvider");
  return ctx;
}
