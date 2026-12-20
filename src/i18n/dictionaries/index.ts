import type { Locale } from "../config";
import { ar, type Dictionary } from "./ar";
import { fr } from "./fr";

export const dictionaries: Record<Locale, Dictionary> = { ar, fr };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
