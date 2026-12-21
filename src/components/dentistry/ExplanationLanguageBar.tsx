"use client";

import { Languages } from "lucide-react";
import { useExplainLocale } from "@/components/providers/ExplanationLanguageProvider";
import { localeNames, type Locale } from "@/i18n/config";
import { triText } from "@/lib/dental/facts";
import { cn } from "@/lib/utils";

/**
 * Sticky, content-level switcher for the EXPLANATION language (fr/ar). It stays
 * visible while the content scrolls, changes explanations instantly (a React
 * state change — no reload, scroll position preserved), and is independent of
 * the app interface language. Labelled in the active interface locale is not
 * needed here: it is self-describing and trilingual.
 */
const LABEL = { fr: "Langue d'explication", ar: "لغة الشرح", en: "Explanation language" };
const LOCALES: Locale[] = ["fr", "ar"];

export function ExplanationLanguageBar() {
  const { explainLocale, setExplainLocale } = useExplainLocale();

  return (
    <div className="sticky top-0 z-20 -mx-4 flex items-center gap-2 border-b border-border bg-background/85 px-4 py-2 backdrop-blur sm:mx-0 sm:rounded-lg sm:border">
      <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        <Languages className="size-4" strokeWidth={1.75} />
        {triText(LABEL, explainLocale)}
      </span>
      <div className="ms-auto flex gap-1">
        {LOCALES.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setExplainLocale(l)}
            aria-pressed={explainLocale === l}
            className={cn(
              "rounded-md px-3 py-1 text-xs font-semibold transition-colors",
              explainLocale === l
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {localeNames[l]}
          </button>
        ))}
      </div>
    </div>
  );
}
