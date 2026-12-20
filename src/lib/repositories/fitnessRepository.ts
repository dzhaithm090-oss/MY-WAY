/**
 * Fitness repository — local-first CRUD for the Fitness section, mirroring the
 * project's established repository pattern (Dexie writes + sync outbox so every
 * change is durable and portable to S2). All records carry `profileId`; reads
 * default to the current local profile. Progress photos reuse the proven image
 * validation from the German materials repository and are stored locally only.
 */

import { db } from "@/lib/db/database";
import { enqueueMutation } from "@/lib/db/outbox";
import { newId, nowIso } from "@/lib/db/ids";
import { localProfileId } from "@/lib/db/profile";
import { dateFromKey } from "@/lib/dates";
import {
  ALLOWED_IMAGE_TYPES,
  MAX_MATERIAL_BYTES,
  MaterialTooLargeError,
  MaterialTypeError,
} from "./germanMaterialsRepository";
import type {
  FitnessWorkout,
  FitnessExercise,
  FitnessMeasurement,
  FitnessRecord,
  FitnessPhoto,
  FitnessCoreStatus,
  FitnessCoreLog,
  FitnessDayType,
  CoreStatus,
  WorkoutExercise,
} from "@/lib/db/types";

export {
  ALLOWED_IMAGE_TYPES,
  MAX_MATERIAL_BYTES,
  MaterialTooLargeError as PhotoTooLargeError,
  MaterialTypeError as PhotoTypeError,
};

/* ------------------------------ Workouts ------------------------------ */

export interface SaveWorkoutInput {
  id?: string;
  date: string;
  title: string;
  type?: FitnessDayType;
  muscleGroups?: string[];
  exercises?: WorkoutExercise[];
  note?: string;
  energy?: number;
  performance?: string;
  profileId?: string;
}

/** Create or update a workout / planned day. */
export async function saveWorkout(input: SaveWorkoutInput): Promise<FitnessWorkout> {
  const now = nowIso();
  const existing = input.id ? await db.fitnessWorkouts.get(input.id) : undefined;
  const record: FitnessWorkout = {
    id: existing?.id ?? newId(),
    profileId: existing?.profileId ?? input.profileId ?? localProfileId(),
    date: input.date,
    weekday: dateFromKey(input.date).getDay(),
    title: input.title.trim(),
    type: input.type ?? existing?.type ?? "train",
    muscleGroups: input.muscleGroups ?? existing?.muscleGroups ?? [],
    exercises: input.exercises ?? existing?.exercises ?? [],
    done: existing?.done ?? 0,
    completedAt: existing?.completedAt,
    note: input.note?.trim() || existing?.note,
    energy: input.energy ?? existing?.energy,
    performance: input.performance?.trim() || existing?.performance,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
  await db.fitnessWorkouts.put(record);
  await enqueueMutation("fitnessWorkout", record.id, existing ? "update" : "create", record);
  return record;
}

/** Toggle a workout's completed flag. */
export async function setWorkoutDone(id: string, done: boolean): Promise<void> {
  const existing = await db.fitnessWorkouts.get(id);
  if (!existing) return;
  const record: FitnessWorkout = {
    ...existing,
    done: done ? 1 : 0,
    completedAt: done ? nowIso() : undefined,
    updatedAt: nowIso(),
  };
  await db.fitnessWorkouts.put(record);
  await enqueueMutation("fitnessWorkout", id, "update", record);
}

export async function deleteWorkout(id: string): Promise<void> {
  await db.fitnessWorkouts.delete(id);
  await enqueueMutation("fitnessWorkout", id, "delete", { id });
}

export async function listWorkouts(profileId: string = localProfileId()): Promise<FitnessWorkout[]> {
  const rows = await db.fitnessWorkouts.where("profileId").equals(profileId).toArray();
  return rows.sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
}

/* ------------------------------ Library ------------------------------- */

export interface SaveExerciseInput {
  id?: string;
  name: string;
  primaryMuscles?: string[];
  secondaryMuscles?: string[];
  instructions?: string;
  profileId?: string;
}

export async function saveExercise(input: SaveExerciseInput): Promise<FitnessExercise> {
  const now = nowIso();
  const existing = input.id ? await db.fitnessExercises.get(input.id) : undefined;
  const record: FitnessExercise = {
    id: existing?.id ?? newId(),
    profileId: existing?.profileId ?? input.profileId ?? localProfileId(),
    name: input.name.trim(),
    primaryMuscles: input.primaryMuscles ?? existing?.primaryMuscles ?? [],
    secondaryMuscles: input.secondaryMuscles ?? existing?.secondaryMuscles ?? [],
    instructions: input.instructions?.trim() || existing?.instructions,
    custom: 1,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
  await db.fitnessExercises.put(record);
  await enqueueMutation("fitnessExercise", record.id, existing ? "update" : "create", record);
  return record;
}

export async function deleteExercise(id: string): Promise<void> {
  await db.fitnessExercises.delete(id);
  await enqueueMutation("fitnessExercise", id, "delete", { id });
}

export async function listExercises(profileId: string = localProfileId()): Promise<FitnessExercise[]> {
  const rows = await db.fitnessExercises.where("profileId").equals(profileId).toArray();
  return rows.sort((a, b) => a.name.localeCompare(b.name));
}

/* ---------------------------- Measurements ---------------------------- */

export type MeasurementFields = Pick<
  FitnessMeasurement,
  "weight" | "waist" | "chest" | "arms" | "thighs" | "hips"
>;

export async function saveMeasurement(
  date: string,
  fields: MeasurementFields,
  profileId: string = localProfileId(),
): Promise<FitnessMeasurement> {
  const now = nowIso();
  // One measurement set per day: update when the day already exists.
  const existing = (
    await db.fitnessMeasurements.where("[profileId+date]").equals([profileId, date]).toArray()
  )[0];
  const record: FitnessMeasurement = {
    id: existing?.id ?? newId(),
    profileId,
    date,
    ...fields,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
  await db.fitnessMeasurements.put(record);
  await enqueueMutation("fitnessMeasurement", record.id, existing ? "update" : "create", record);
  return record;
}

export async function deleteMeasurement(id: string): Promise<void> {
  await db.fitnessMeasurements.delete(id);
  await enqueueMutation("fitnessMeasurement", id, "delete", { id });
}

export async function listMeasurements(
  profileId: string = localProfileId(),
): Promise<FitnessMeasurement[]> {
  const rows = await db.fitnessMeasurements.where("profileId").equals(profileId).toArray();
  return rows.sort((a, b) => a.date.localeCompare(b.date)); // chronological
}

/* --------------------------- Personal records ------------------------- */

export interface AddRecordInput {
  exerciseName: string;
  weight: number;
  reps: number;
  date: string;
  profileId?: string;
}

export async function addRecord(input: AddRecordInput): Promise<FitnessRecord> {
  const record: FitnessRecord = {
    id: newId(),
    profileId: input.profileId ?? localProfileId(),
    exerciseName: input.exerciseName.trim(),
    weight: input.weight,
    reps: input.reps,
    date: input.date,
    createdAt: nowIso(),
  };
  await db.fitnessRecords.put(record);
  await enqueueMutation("fitnessRecord", record.id, "create", record);
  return record;
}

export async function deleteRecord(id: string): Promise<void> {
  await db.fitnessRecords.delete(id);
  await enqueueMutation("fitnessRecord", id, "delete", { id });
}

export async function listRecords(profileId: string = localProfileId()): Promise<FitnessRecord[]> {
  const rows = await db.fitnessRecords.where("profileId").equals(profileId).toArray();
  return rows.sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
}

/** Best (heaviest) record per exercise name. */
export function bestRecords(records: FitnessRecord[]): FitnessRecord[] {
  const best = new Map<string, FitnessRecord>();
  for (const r of records) {
    const key = r.exerciseName.toLowerCase();
    const cur = best.get(key);
    if (!cur || r.weight > cur.weight || (r.weight === cur.weight && r.reps > cur.reps)) {
      best.set(key, r);
    }
  }
  return [...best.values()].sort((a, b) => a.exerciseName.localeCompare(b.exerciseName));
}

/* ----------------------------- Progress photos ------------------------ */

export interface AddPhotoInput {
  date: string;
  dataUrl: string;
  mimeType: string;
  caption?: string;
  fileName?: string;
  profileId?: string;
}

export async function addPhoto(input: AddPhotoInput): Promise<FitnessPhoto> {
  if (!(ALLOWED_IMAGE_TYPES as readonly string[]).includes(input.mimeType)) {
    throw new MaterialTypeError();
  }
  if (input.dataUrl.length > MAX_MATERIAL_BYTES) {
    throw new MaterialTooLargeError();
  }
  const now = nowIso();
  const record: FitnessPhoto = {
    id: newId(),
    profileId: input.profileId ?? localProfileId(),
    date: input.date,
    dataUrl: input.dataUrl,
    mimeType: input.mimeType,
    caption: input.caption?.trim() || undefined,
    fileName: input.fileName,
    createdAt: now,
    updatedAt: now,
  };
  await db.fitnessPhotos.put(record);
  await enqueueMutation("fitnessPhoto", record.id, "create", record);
  return record;
}

export async function updatePhoto(
  id: string,
  patch: { caption?: string; date?: string },
): Promise<void> {
  const existing = await db.fitnessPhotos.get(id);
  if (!existing) return;
  const record: FitnessPhoto = {
    ...existing,
    caption: patch.caption !== undefined ? patch.caption.trim() || undefined : existing.caption,
    date: patch.date ?? existing.date,
    updatedAt: nowIso(),
  };
  await db.fitnessPhotos.put(record);
  await enqueueMutation("fitnessPhoto", id, "update", record);
}

export async function deletePhoto(id: string): Promise<void> {
  await db.fitnessPhotos.delete(id);
  await enqueueMutation("fitnessPhoto", id, "delete", { id });
}

export async function listPhotos(profileId: string = localProfileId()): Promise<FitnessPhoto[]> {
  const rows = await db.fitnessPhotos.where("profileId").equals(profileId).toArray();
  // Newest photo date first (chronological gallery, most recent on top).
  return rows.sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
}

/* --------------------------- Core & Spine Care ------------------------ */

export async function setCoreStatus(
  exerciseKey: string,
  status: CoreStatus,
  profileId: string = localProfileId(),
): Promise<void> {
  const record: FitnessCoreStatus = {
    id: `${profileId}:${exerciseKey}`,
    profileId,
    exerciseKey,
    status,
    updatedAt: nowIso(),
  };
  await db.fitnessCoreStatus.put(record);
  await enqueueMutation("fitnessCoreStatus", record.id, "update", record);
}

export async function listCoreStatus(
  profileId: string = localProfileId(),
): Promise<FitnessCoreStatus[]> {
  return db.fitnessCoreStatus.where("profileId").equals(profileId).toArray();
}

export interface AddCoreLogInput {
  exerciseKey: string;
  date: string;
  sets?: number;
  reps?: number;
  durationSec?: number;
  painBefore?: number;
  painAfter?: number;
  neuroBefore?: string;
  neuroAfter?: string;
  note?: string;
  profileId?: string;
}

export async function addCoreLog(input: AddCoreLogInput): Promise<FitnessCoreLog> {
  const record: FitnessCoreLog = {
    id: newId(),
    profileId: input.profileId ?? localProfileId(),
    exerciseKey: input.exerciseKey,
    date: input.date,
    sets: input.sets,
    reps: input.reps,
    durationSec: input.durationSec,
    painBefore: input.painBefore,
    painAfter: input.painAfter,
    neuroBefore: input.neuroBefore?.trim() || undefined,
    neuroAfter: input.neuroAfter?.trim() || undefined,
    note: input.note?.trim() || undefined,
    createdAt: nowIso(),
  };
  await db.fitnessCoreLogs.put(record);
  await enqueueMutation("fitnessCoreLog", record.id, "create", record);
  return record;
}

export async function deleteCoreLog(id: string): Promise<void> {
  await db.fitnessCoreLogs.delete(id);
  await enqueueMutation("fitnessCoreLog", id, "delete", { id });
}

export async function listCoreLogs(profileId: string = localProfileId()): Promise<FitnessCoreLog[]> {
  const rows = await db.fitnessCoreLogs.where("profileId").equals(profileId).toArray();
  return rows.sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
}
