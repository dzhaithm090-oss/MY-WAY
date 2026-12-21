import type { LearnDomain } from "@/lib/db/types";

/**
 * The learning domains the shared engine serves. They are kept strictly
 * independent — the engine shares CODE, never data or UI. There is no unified
 * list that mixes German and Dental.
 */
export const LEARN_DOMAINS: readonly LearnDomain[] = ["german", "dental"] as const;
