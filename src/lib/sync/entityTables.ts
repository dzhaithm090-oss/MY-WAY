import { db } from "@/lib/db/database";
import type { Table } from "dexie";

/**
 * Maps each sync entity to its Dexie table. Covers every SyncEntity plus the
 * append-only `event` log (History), which is not routed through the outbox but
 * is still synced so History appears on all devices. This is the single source
 * of truth for which local tables participate in cloud sync.
 */
export interface EntityBinding {
  entity: string;
  table: () => Table<Record<string, unknown>, string>;
  /** Field holding the record's last-change timestamp (ISO string). */
  stamp: "updatedAt" | "createdAt";
}

/* eslint-disable @typescript-eslint/no-explicit-any */
const t = (fn: () => Table<any, string>): (() => Table<Record<string, unknown>, string>) =>
  fn as () => Table<Record<string, unknown>, string>;

export const ENTITY_BINDINGS: EntityBinding[] = [
  { entity: "task", table: t(() => db.tasks), stamp: "updatedAt" },
  { entity: "habit", table: t(() => db.habits), stamp: "updatedAt" },
  { entity: "habitEntry", table: t(() => db.habitEntries), stamp: "updatedAt" },
  { entity: "goal", table: t(() => db.goals), stamp: "updatedAt" },
  { entity: "milestone", table: t(() => db.milestones), stamp: "updatedAt" },
  { entity: "journal", table: t(() => db.journal), stamp: "updatedAt" },
  { entity: "focus", table: t(() => db.focusSessions), stamp: "createdAt" },
  { entity: "event", table: t(() => db.events), stamp: "createdAt" },
  { entity: "germanLesson", table: t(() => db.germanLessonProgress), stamp: "updatedAt" },
  { entity: "germanVocab", table: t(() => db.germanVocabProgress), stamp: "updatedAt" },
  { entity: "germanContent", table: t(() => db.germanImportedLessons), stamp: "updatedAt" },
  { entity: "germanTest", table: t(() => db.germanTestResults), stamp: "createdAt" },
  { entity: "germanMistake", table: t(() => db.germanMistakes), stamp: "updatedAt" },
  { entity: "germanNote", table: t(() => db.germanNotes), stamp: "updatedAt" },
  { entity: "germanMaterial", table: t(() => db.germanLessonMaterials), stamp: "updatedAt" },
  { entity: "fitnessWorkout", table: t(() => db.fitnessWorkouts), stamp: "updatedAt" },
  { entity: "fitnessExercise", table: t(() => db.fitnessExercises), stamp: "updatedAt" },
  { entity: "fitnessMeasurement", table: t(() => db.fitnessMeasurements), stamp: "updatedAt" },
  { entity: "fitnessRecord", table: t(() => db.fitnessRecords), stamp: "createdAt" },
  { entity: "fitnessPhoto", table: t(() => db.fitnessPhotos), stamp: "updatedAt" },
  { entity: "fitnessCoreStatus", table: t(() => db.fitnessCoreStatus), stamp: "updatedAt" },
  { entity: "fitnessCoreLog", table: t(() => db.fitnessCoreLogs), stamp: "createdAt" },
  { entity: "scheduleActivity", table: t(() => db.scheduleActivities), stamp: "updatedAt" },
  { entity: "scheduleTemplate", table: t(() => db.scheduleTemplates), stamp: "updatedAt" },
  { entity: "scheduleCategory", table: t(() => db.scheduleCategories), stamp: "updatedAt" },
  { entity: "dentalItem", table: t(() => db.dentalItems), stamp: "updatedAt" },
  { entity: "dentalCardReview", table: t(() => db.dentalCardReviews), stamp: "updatedAt" },
  { entity: "aiChallenge", table: t(() => db.aiChallenges), stamp: "updatedAt" },
  { entity: "aiLetter", table: t(() => db.aiLetters), stamp: "updatedAt" },
  { entity: "aiEnergy", table: t(() => db.aiEnergy), stamp: "updatedAt" },
];
/* eslint-enable @typescript-eslint/no-explicit-any */

const BY_ENTITY = new Map(ENTITY_BINDINGS.map((b) => [b.entity, b]));

export const bindingFor = (entity: string): EntityBinding | undefined => BY_ENTITY.get(entity);

/** Best-effort change timestamp for a record (ISO string). */
export function recordStamp(row: Record<string, unknown>, stamp: EntityBinding["stamp"]): string {
  const v = (row[stamp] ?? row.updatedAt ?? row.createdAt) as string | undefined;
  return v ?? new Date(0).toISOString();
}
