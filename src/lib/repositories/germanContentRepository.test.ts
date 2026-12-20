import { describe, it, expect, beforeEach } from "vitest";
import { db } from "@/lib/db/database";
import {
  importContentPack,
  importFromText,
  listImportedLessons,
  deleteImportedLesson,
} from "./germanContentRepository";
import { sampleContentPack } from "@/lib/german/importSchema";

beforeEach(async () => {
  await db.germanImportedLessons.clear();
  await db.outbox.clear();
});

describe("germanContentRepository", () => {
  it("imports a validated pack with outbox entries", async () => {
    const n = await importContentPack(sampleContentPack());
    expect(n).toBe(1);
    expect(await listImportedLessons()).toHaveLength(1);
    expect(await db.outbox.where("entity").equals("germanContent").count()).toBe(1);
  });

  it("rejects invalid JSON without writing anything", async () => {
    const res = await importFromText("{bad json");
    expect(res.ok).toBe(false);
    expect(res.errors.length).toBeGreaterThan(0);
    expect(await listImportedLessons()).toHaveLength(0);
  });

  it("rejects a structurally invalid pack", async () => {
    const res = await importFromText(JSON.stringify({ version: 1, lessons: [] }));
    expect(res.ok).toBe(false);
    expect(await listImportedLessons()).toHaveLength(0);
  });

  it("deletes an imported lesson and queues the delete", async () => {
    await importContentPack(sampleContentPack());
    const [row] = await listImportedLessons();
    await deleteImportedLesson(row.id);
    expect(await listImportedLessons()).toHaveLength(0);
    expect(await db.outbox.where("entity").equals("germanContent").count()).toBe(2); // put + delete
  });
});
