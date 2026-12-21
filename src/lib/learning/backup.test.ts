import { describe, it, expect, beforeEach } from "vitest";
import Dexie from "dexie";
import { db } from "@/lib/db/database";
import {
  exportBackup,
  verifyBackupShape,
  verifyRestorable,
  restoreBackup,
  type AcademyBackup,
} from "./backup";
import type { GermanMistake, DentalItem, GermanVocabProgress } from "@/lib/db/types";

function makeTempDb(names: string[]): Dexie {
  const temp = new Dexie(`mavie_restore_check_${Date.now()}_${Math.random()}`);
  temp.version(1).stores(Object.fromEntries(names.map((n) => [n, "id"])));
  return temp;
}

beforeEach(async () => {
  await Promise.all(db.tables.map((t) => t.clear()));
  // Seed representative academy data across several stores.
  await db.germanMistakes.add({ id: "m1" } as unknown as GermanMistake);
  await db.germanMistakes.add({ id: "m2" } as unknown as GermanMistake);
  await db.dentalItems.add({ id: "d1" } as unknown as DentalItem);
  await db.germanVocabProgress.add({ id: "v1" } as unknown as GermanVocabProgress);
});

const localSnap = {
  "mavie.profile.id": "local",
  "mavie.dental.cases.done": '["c1","c2"]',
  "mavie.explainLocale": "fr",
};

describe("exportBackup", () => {
  it("captures every store and the localStorage snapshot with matching counts", async () => {
    const backup = await exportBackup(db, localSnap);
    expect(backup.schema).toBe("mavie.backup/v1");
    expect(backup.counts.stores.germanMistakes).toBe(2);
    expect(backup.counts.stores.dentalItems).toBe(1);
    expect(backup.counts.stores.germanVocabProgress).toBe(1);
    expect(backup.counts.storesTotal).toBe(4);
    expect(backup.counts.local).toBe(3);
    // Every declared table is represented, even empty ones.
    expect(Object.keys(backup.stores).length).toBe(db.tables.length);
  });
});

describe("verifyBackupShape", () => {
  it("passes a consistent backup and fails a tampered one", async () => {
    const backup = await exportBackup(db, localSnap);
    expect(verifyBackupShape(backup).ok).toBe(true);

    const tampered: AcademyBackup = structuredClone(backup);
    tampered.counts.stores.germanMistakes = 99;
    const res = verifyBackupShape(tampered);
    expect(res.ok).toBe(false);
    expect(res.problems.join(" ")).toContain("germanMistakes");
  });
});

describe("verifyRestorable (temp-db dry run)", () => {
  it("confirms every row round-trips without touching real data", async () => {
    const backup = await exportBackup(db, localSnap);
    const res = await verifyRestorable(backup, makeTempDb);
    expect(res.ok).toBe(true);
    expect(res.perStore.germanMistakes).toEqual({ expected: 2, actual: 2 });
    // Real data is intact after the dry run.
    expect(await db.germanMistakes.count()).toBe(2);
  });
});

describe("restoreBackup", () => {
  it("restores all stores and localStorage keys after a wipe", async () => {
    const backup = await exportBackup(db, localSnap);

    // Simulate data loss.
    await Promise.all(db.tables.map((t) => t.clear()));
    expect(await db.germanMistakes.count()).toBe(0);

    const applied: Record<string, string> = {};
    const result = await restoreBackup(db, backup, (k, v) => {
      applied[k] = v;
    });

    expect(await db.germanMistakes.count()).toBe(2);
    expect(await db.dentalItems.count()).toBe(1);
    expect(await db.germanVocabProgress.count()).toBe(1);
    expect(result.localWritten).toBe(3);
    expect(applied["mavie.dental.cases.done"]).toBe('["c1","c2"]');
  });

  it("refuses an invalid backup", async () => {
    const bad = { schema: "wrong" } as unknown as AcademyBackup;
    await expect(restoreBackup(db, bad, () => {})).rejects.toThrow();
  });
});
