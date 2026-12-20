"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/database";
import { localProfileId } from "@/lib/db/profile";
import type {
  FitnessWorkout,
  FitnessExercise,
  FitnessMeasurement,
  FitnessRecord,
  FitnessPhoto,
  FitnessCoreStatus,
  FitnessCoreLog,
} from "@/lib/db/types";

const byDateDesc = (a: { date: string; createdAt: string }, b: { date: string; createdAt: string }) =>
  b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt);

export function useWorkouts(): FitnessWorkout[] | undefined {
  return useLiveQuery(async () => {
    const rows = await db.fitnessWorkouts.where("profileId").equals(localProfileId()).toArray();
    return rows.sort(byDateDesc);
  }, []);
}

export function useExercises(): FitnessExercise[] | undefined {
  return useLiveQuery(async () => {
    const rows = await db.fitnessExercises.where("profileId").equals(localProfileId()).toArray();
    return rows.sort((a, b) => a.name.localeCompare(b.name));
  }, []);
}

export function useMeasurements(): FitnessMeasurement[] | undefined {
  return useLiveQuery(async () => {
    const rows = await db.fitnessMeasurements.where("profileId").equals(localProfileId()).toArray();
    return rows.sort((a, b) => a.date.localeCompare(b.date)); // chronological
  }, []);
}

export function useRecords(): FitnessRecord[] | undefined {
  return useLiveQuery(async () => {
    const rows = await db.fitnessRecords.where("profileId").equals(localProfileId()).toArray();
    return rows.sort(byDateDesc);
  }, []);
}

export function usePhotos(): FitnessPhoto[] | undefined {
  return useLiveQuery(async () => {
    const rows = await db.fitnessPhotos.where("profileId").equals(localProfileId()).toArray();
    return rows.sort(byDateDesc);
  }, []);
}

export function useCoreStatus(): FitnessCoreStatus[] | undefined {
  return useLiveQuery(() => db.fitnessCoreStatus.where("profileId").equals(localProfileId()).toArray(), []);
}

export function useCoreLogs(): FitnessCoreLog[] | undefined {
  return useLiveQuery(async () => {
    const rows = await db.fitnessCoreLogs.where("profileId").equals(localProfileId()).toArray();
    return rows.sort(byDateDesc);
  }, []);
}
