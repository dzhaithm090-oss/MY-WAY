import { describe, it, expect, beforeEach } from "vitest";
import { db } from "@/lib/db/database";
import * as repo from "./fitnessRepository";
import { MAX_MATERIAL_BYTES } from "./germanMaterialsRepository";

const PNG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA=";
const P = "p1";

beforeEach(async () => {
  await Promise.all([
    db.fitnessWorkouts.clear(),
    db.fitnessExercises.clear(),
    db.fitnessMeasurements.clear(),
    db.fitnessRecords.clear(),
    db.fitnessPhotos.clear(),
    db.fitnessCoreStatus.clear(),
    db.fitnessCoreLogs.clear(),
    db.outbox.clear(),
  ]);
});

describe("fitness workouts", () => {
  it("creates, completes, edits and deletes a workout with outbox entries", async () => {
    const w = await repo.saveWorkout({
      date: "2026-01-05",
      title: "Push day",
      type: "train",
      muscleGroups: ["chest", "triceps"],
      exercises: [{ id: "e1", name: "Bench", sets: 3, reps: 8, weight: 60 }],
      profileId: P,
    });
    expect(w.weekday).toBe(1); // 2026-01-05 is a Monday
    expect(await db.outbox.count()).toBe(1);

    await repo.setWorkoutDone(w.id, true);
    expect((await db.fitnessWorkouts.get(w.id))?.done).toBe(1);

    await repo.saveWorkout({ id: w.id, date: w.date, title: "Push A", profileId: P });
    expect((await db.fitnessWorkouts.get(w.id))?.title).toBe("Push A");
    // edit preserves done + exercises
    expect((await db.fitnessWorkouts.get(w.id))?.done).toBe(1);
    expect((await db.fitnessWorkouts.get(w.id))?.exercises).toHaveLength(1);

    await repo.deleteWorkout(w.id);
    expect(await repo.listWorkouts(P)).toHaveLength(0);
  });

  it("isolates workouts by profile", async () => {
    await repo.saveWorkout({ date: "2026-01-01", title: "A", profileId: "pa" });
    await repo.saveWorkout({ date: "2026-01-01", title: "B", profileId: "pb" });
    expect(await repo.listWorkouts("pa")).toHaveLength(1);
    expect(await repo.listWorkouts("pb")).toHaveLength(1);
  });
});

describe("exercise library", () => {
  it("adds, lists sorted, and deletes", async () => {
    await repo.saveExercise({ name: "Zercher", profileId: P });
    await repo.saveExercise({ name: "Arnold press", primaryMuscles: ["shoulders"], profileId: P });
    const list = await repo.listExercises(P);
    expect(list.map((e) => e.name)).toEqual(["Arnold press", "Zercher"]);
    expect(list[0].custom).toBe(1);
    await repo.deleteExercise(list[0].id);
    expect(await repo.listExercises(P)).toHaveLength(1);
  });
});

describe("measurements", () => {
  it("stores one set per day (updates same day) and lists chronologically", async () => {
    await repo.saveMeasurement("2026-01-02", { weight: 80 }, P);
    await repo.saveMeasurement("2026-01-01", { weight: 81 }, P);
    await repo.saveMeasurement("2026-01-02", { weight: 79, waist: 85 }, P); // same day → update
    const list = await repo.listMeasurements(P);
    expect(list).toHaveLength(2);
    expect(list.map((m) => m.date)).toEqual(["2026-01-01", "2026-01-02"]); // chronological
    expect(list[1].weight).toBe(79);
    expect(list[1].waist).toBe(85);
  });
});

describe("personal records", () => {
  it("keeps the best (heaviest) record per exercise", async () => {
    await repo.addRecord({ exerciseName: "Squat", weight: 100, reps: 5, date: "2026-01-01", profileId: P });
    await repo.addRecord({ exerciseName: "Squat", weight: 120, reps: 3, date: "2026-01-08", profileId: P });
    await repo.addRecord({ exerciseName: "Deadlift", weight: 140, reps: 2, date: "2026-01-08", profileId: P });
    const best = repo.bestRecords(await repo.listRecords(P));
    expect(best.find((r) => r.exerciseName === "Squat")?.weight).toBe(120);
    expect(best).toHaveLength(2);
  });
});

describe("progress photos", () => {
  it("adds and lists a private photo, newest date first", async () => {
    await repo.addPhoto({ date: "2026-01-01", dataUrl: PNG, mimeType: "image/png", profileId: P });
    await repo.addPhoto({ date: "2026-02-01", dataUrl: PNG, mimeType: "image/png", caption: "month 2", profileId: P });
    const list = await repo.listPhotos(P);
    expect(list.map((p) => p.date)).toEqual(["2026-02-01", "2026-01-01"]);
  });

  it("rejects bad type and oversize", async () => {
    await expect(
      repo.addPhoto({ date: "2026-01-01", dataUrl: "data:application/pdf;base64,AA", mimeType: "application/pdf", profileId: P }),
    ).rejects.toBeInstanceOf(repo.PhotoTypeError);
    await expect(
      repo.addPhoto({ date: "2026-01-01", dataUrl: "data:image/png;base64," + "A".repeat(MAX_MATERIAL_BYTES + 1), mimeType: "image/png", profileId: P }),
    ).rejects.toBeInstanceOf(repo.PhotoTooLargeError);
    expect(await repo.listPhotos(P)).toHaveLength(0);
  });
});

describe("core & spine", () => {
  it("sets clinical status (one per exercise/profile) and logs sessions with pain fields", async () => {
    await repo.setCoreStatus("bird-dog", "approved", P);
    await repo.setCoreStatus("bird-dog", "modify", P); // overwrite, not duplicate
    const statuses = await repo.listCoreStatus(P);
    expect(statuses).toHaveLength(1);
    expect(statuses[0].status).toBe("modify");

    const log = await repo.addCoreLog({
      exerciseKey: "bird-dog",
      date: "2026-01-05",
      sets: 2,
      reps: 10,
      painBefore: 3,
      painAfter: 2,
      neuroBefore: "mild tingling",
      profileId: P,
    });
    expect(log.painAfter).toBe(2);
    expect((await repo.listCoreLogs(P))).toHaveLength(1);
    await repo.deleteCoreLog(log.id);
    expect(await repo.listCoreLogs(P)).toHaveLength(0);
  });
});
