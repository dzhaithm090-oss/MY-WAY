/**
 * Shared Learning Engine — public surface.
 *
 * Phase 0: isolated storage (`learn*` tables, v14), the storage repository and
 * the verified backup/restore utility.
 * Phase 1: the engine services below — read-only domain sources, additive SRS,
 * Active Recall, Daily Challenge, Study Battle, analytics, learning history,
 * knowledge-map data and a read-only mistakes bridge. All write only to the
 * isolated tables, read the academies read-only, and keep German and Dental
 * strictly separate. No feature UI and no academy wiring yet (that is Phase 2).
 */
export * from "./backup";
export { LEARN_DOMAINS } from "./domains";

export type {
  ExpLocale,
  LearnDomain,
  RecallCard,
  RecallChoice,
  DomainSource,
} from "./types";

export { getSource, getCards, germanSource, dentalSource, clinicalCases } from "./sources";
export type { ClinicalCaseView, CaseBlock } from "./sources";
export { schedule, addDays, INITIAL_SRS, type Grade, type SrsState } from "./srs";
export { buildRecallSession, gradeAnswer, normalizeAnswer } from "./recall";
export { dailyCards, DAILY_SIZE } from "./daily";
export { computeMetrics, isoWeekKey, type LearnMetrics } from "./analytics";
export { comparePeriods, type BattleResult, type MetricDelta } from "./battle";
export { buildHistory, type HistoryEntry } from "./history";
export { buildKnowledgeMap, type KnowledgeMap, type KnowledgeNode } from "./knowledgeMap";
export {
  readExistingGermanMistakes,
  listEngineMistakes,
  weakPoints,
  type MistakeView,
} from "./mistakes";
export * as engine from "./service";
export type { HubSummary } from "./service";
