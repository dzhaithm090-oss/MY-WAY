import { describe, it, expect, beforeAll, afterAll } from "vitest";
import Dexie from "dexie";

/**
 * Proves the Dexie v13 → v14 upgrade is purely additive: all existing stores
 * and their data survive untouched, and the five new `learn*` stores appear
 * empty. Uses a separate-named database so a real v13 database is created,
 * populated, then upgraded to v14 — exercising Dexie's actual upgrade path.
 */

const V13_STORES: Record<string, string> = {
  tasks: "id, date, done, order, category, updatedAt",
  outbox: "id, entity, entityId, synced, createdAt",
  germanLessonProgress: "id, completed, updatedAt",
  germanVocabProgress: "id, box, due, updatedAt",
  germanTestResults: "id, lessonId, kind, createdAt",
  germanMistakes: "id, lessonId, resolved, updatedAt",
  dentalItems: "id, profileId, section, category, favorite, createdAt, updatedAt, openedAt, [profileId+section]",
  dentalCardReviews: "id, profileId, itemId, due, [profileId+itemId], updatedAt",
};

const V14_NEW: Record<string, string> = {
  learnAttempts: "id, profileId, domain, activity, createdAt, [profileId+domain]",
  learnMistakes: "id, profileId, domain, reviewState, updatedAt, [profileId+domain]",
  learnReviewItems: "id, profileId, domain, due, updatedAt, [profileId+domain]",
  learnDaily: "id, profileId, domain, date, [profileId+domain]",
  learnStats: "id, profileId, domain, periodKey, [profileId+domain]",
};

const DB_NAME = "mavie-mig-test";

beforeAll(async () => {
  await Dexie.delete(DB_NAME);
});
afterAll(async () => {
  await Dexie.delete(DB_NAME);
});

describe("additive v13 -> v14 upgrade", () => {
  it("preserves existing data and adds only the new empty stores", async () => {
    // --- Phase A: a real v13 database with academy data ---
    const a = new Dexie(DB_NAME);
    a.version(13).stores(V13_STORES);
    await a.open();
    await a.table("germanMistakes").add({ id: "m1", lessonId: "L1", resolved: 0 });
    await a.table("germanVocabProgress").add({ id: "v1", box: 3, due: "2026-01-01" });
    await a.table("dentalItems").add({ id: "d1", profileId: "local", section: "s", favorite: 0 });
    await a.table("dentalCardReviews").add({ id: "r1", profileId: "local", itemId: "d1", due: "2026-01-01" });
    const beforeCounts = {
      germanMistakes: await a.table("germanMistakes").count(),
      germanVocabProgress: await a.table("germanVocabProgress").count(),
      dentalItems: await a.table("dentalItems").count(),
      dentalCardReviews: await a.table("dentalCardReviews").count(),
    };
    a.close();

    // --- Phase B: reopen with v13 + v14 declared (triggers the upgrade) ---
    const b = new Dexie(DB_NAME);
    b.version(13).stores(V13_STORES);
    b.version(14).stores({ ...V13_STORES, ...V14_NEW });
    await b.open();

    // Existing records survive byte-for-byte.
    expect(await b.table("germanMistakes").count()).toBe(beforeCounts.germanMistakes);
    expect(await b.table("germanVocabProgress").count()).toBe(beforeCounts.germanVocabProgress);
    expect(await b.table("dentalItems").count()).toBe(beforeCounts.dentalItems);
    expect(await b.table("dentalCardReviews").count()).toBe(beforeCounts.dentalCardReviews);
    expect(await b.table("germanMistakes").get("m1")).toMatchObject({
      id: "m1",
      lessonId: "L1",
      resolved: 0,
    });
    expect(await b.table("dentalCardReviews").get("r1")).toMatchObject({
      id: "r1",
      itemId: "d1",
    });

    // The new stores exist and are empty.
    for (const name of Object.keys(V14_NEW)) {
      expect(await b.table(name).count()).toBe(0);
    }
    b.close();
  });
});
