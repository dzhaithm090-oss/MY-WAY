/**
 * Shared Learning Engine — public surface (Phase 0).
 *
 * Phase 0 ships only the isolated foundation: storage types (in db/types.ts),
 * the `learn*` tables (db/database.ts v14), the storage repository
 * (repositories/learningRepository.ts), the backup/restore utility and the
 * domain list. No learning FEATURE (Active Recall, Daily Challenge, Oral
 * Examiner, Knowledge Map…) is implemented yet — those arrive in later phases.
 */
export * from "./backup";
export { LEARN_DOMAINS } from "./domains";
