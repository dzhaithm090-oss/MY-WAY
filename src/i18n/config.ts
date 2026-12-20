/**
 * Internationalization configuration for MY WAY.
 *
 * Arabic (ar) is the DEFAULT language and renders right-to-left (RTL).
 * French (fr) is prepared and renders left-to-right (LTR).
 *
 * This is a lightweight, context-based i18n layer (no locale routing).
 * It can be migrated to next-intl with [locale] segments later without
 * touching the dictionaries themselves.
 */

export const locales = ["ar", "fr"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ar";

export const localeDirection: Record<Locale, "rtl" | "ltr"> = {
  ar: "rtl",
  fr: "ltr",
};

/** Native display name for each locale, used in the language switcher. */
export const localeNames: Record<Locale, string> = {
  ar: "العربية",
  fr: "Français",
};

/** localStorage key used to persist the user's language choice. */
export const LOCALE_STORAGE_KEY = "mavie.locale";

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "ar" || value === "fr";
}
