import type { Locale } from "@/i18n/config";

/**
 * Central locale/number-formatting configuration for MY WAY.
 *
 * Requirement: when Arabic is selected the interface stays RTL and the text
 * stays Arabic, but ALL numbers (dates, times, stats, counters, percentages,
 * progress, charts) must use Western digits (0-9), not Arabic-Indic (٠-٩).
 *
 * We achieve that with the `ar-DZ-u-nu-latn` locale: Arabic language + the
 * Latin ("latn") numbering system. French is unchanged (`fr-FR`).
 */
export function intlLocale(locale: Locale): string {
  return locale === "ar" ? "ar-DZ-u-nu-latn" : "fr-FR";
}

/** Format a number with Western digits in both locales (grouping included). */
export function formatNumber(
  value: number,
  locale: Locale,
  options?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(intlLocale(locale), options).format(value);
}

/** Format an integer percentage, e.g. 68 -> "68%" (Western digits). */
export function formatPercent(value: number, locale: Locale): string {
  return `${formatNumber(Math.round(value), locale)}%`;
}
