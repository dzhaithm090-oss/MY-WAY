"use client";

import { Languages } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { localeNames } from "@/i18n/config";

export function LanguageToggle() {
  const { locale, toggleLocale, dict } = useLanguage();
  // Show the language the user would switch TO.
  const target = locale === "ar" ? "fr" : "ar";

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLocale}
      aria-label={dict.common.language}
      title={dict.common.language}
    >
      <Languages className="size-4" strokeWidth={1.75} />
      <span className="text-sm font-medium">{localeNames[target]}</span>
    </Button>
  );
}
