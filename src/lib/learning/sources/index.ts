import type { DomainSource, LearnDomain, ExpLocale, RecallCard } from "../types";
import { germanSource } from "./german";
import { dentalSource } from "./dental";

/** Registry of read-only domain sources, kept strictly separate. */
const SOURCES: Record<LearnDomain, DomainSource> = {
  german: germanSource,
  dental: dentalSource,
};

export function getSource(domain: LearnDomain): DomainSource {
  return SOURCES[domain];
}

/** Read-only cards for one domain in the chosen explanation locale. */
export function getCards(domain: LearnDomain, locale: ExpLocale): RecallCard[] {
  return SOURCES[domain].cards(locale);
}

export { germanSource } from "./german";
export { dentalSource } from "./dental";
export { clinicalCases, type ClinicalCaseView, type CaseBlock } from "./dentalCases";
