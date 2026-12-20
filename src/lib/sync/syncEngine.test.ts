import { describe, it, expect, beforeEach } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { db } from "@/lib/db/database";
import { enqueueMutation } from "@/lib/db/outbox";
import { pushOutbox, pull, bootstrapPush, runSync } from "./syncEngine";

const UID = "user-1";

/** Minimal fake Supabase matching the chain the engine uses. */
function makeFake(pullRows: Record<string, unknown>[] = []) {
  const upserts: Record<string, unknown>[] = [];
  let served = false;
  const builder: Record<string, unknown> = {
    upsert: (rows: Record<string, unknown>[]) => {
      upserts.push(...rows);
      return Promise.resolve({ error: null });
    },
    select: () => builder,
    gt: () => builder,
    order: () => builder,
    range: () => {
      if (served) return Promise.resolve({ data: [], error: null });
      served = true;
      return Promise.resolve({ data: pullRows, error: null });
    },
  };
  const api = { from: () => builder } as unknown as SupabaseClient;
  return { api, upserts };
}

/**
 * Fake that enforces Postgres's real constraint: a single UPSERT command may
 * not contain two rows with the same conflict key (user_id, entity, entity_id)
 * — otherwise it fails with 21000. Lets tests prove the engine never sends a
 * batch that would trigger that error.
 */
function makeStrictUpsertFake() {
  const upserts: Record<string, unknown>[] = [];
  const builder: Record<string, unknown> = {
    upsert: (rows: Record<string, unknown>[]) => {
      const seen = new Set<string>();
      for (const r of rows) {
        const k = `${r.user_id}|${r.entity}|${r.entity_id}`;
        if (seen.has(k)) {
          return Promise.resolve({
            error: { code: "21000", message: "ON CONFLICT DO UPDATE command cannot affect row a second time" },
          });
        }
        seen.add(k);
      }
      upserts.push(...rows);
      return Promise.resolve({ error: null });
    },
    select: () => builder,
    gt: () => builder,
    order: () => builder,
    range: () => Promise.resolve({ data: [], error: null }),
  };
  const api = { from: () => builder } as unknown as SupabaseClient;
  return { api, upserts };
}

beforeEach(async () => {
  await Promise.all([db.tasks.clear(), db.scheduleActivities.clear(), db.outbox.clear(), db.events.clear()]);
  if (typeof localStorage !== "undefined") localStorage.clear();
});

/** Fake whose UPSERT always errors — to prove a failed push loses nothing. */
function makeFailingUpsertFake() {
  const builder: Record<string, unknown> = {
    upsert: () => Promise.resolve({ error: { message: "network down", code: "503" } }),
    select: () => builder,
    gt: () => builder,
    order: () => builder,
    range: () => Promise.resolve({ data: [], error: null }),
  };
  return { from: () => builder } as unknown as SupabaseClient;
}

describe("pushOutbox", () => {
  it("uploads pending mutations and marks them synced", async () => {
    await enqueueMutation("task", "t1", "create", { id: "t1", title: "A", updatedAt: "2026-01-01T00:00:00.000Z" });
    await enqueueMutation("task", "t2", "delete", { id: "t2" });
    const fake = makeFake();

    const n = await pushOutbox(fake.api, UID);
    expect(n).toBe(2);
    expect(fake.upserts).toHaveLength(2);
    const create = fake.upserts.find((r) => r.entity_id === "t1")!;
    expect(create).toMatchObject({ user_id: UID, entity: "task", deleted: false });
    expect((create.payload as { title: string }).title).toBe("A");
    const del = fake.upserts.find((r) => r.entity_id === "t2")!;
    expect(del).toMatchObject({ deleted: true });
    expect(await db.outbox.where("synced").equals(0).count()).toBe(0);
  });

  it("collapses duplicate (entity, entity_id) mutations so a strict UPSERT never fails", async () => {
    // The SAME task edited three times before one sync — the batch would
    // otherwise carry three rows with the same conflict key.
    await enqueueMutation("task", "t1", "create", { id: "t1", title: "A", updatedAt: "2026-01-01T00:00:00.000Z" });
    await enqueueMutation("task", "t1", "update", { id: "t1", title: "B", updatedAt: "2026-01-02T00:00:00.000Z" });
    await enqueueMutation("task", "t1", "update", { id: "t1", title: "C", updatedAt: "2026-01-03T00:00:00.000Z" });
    // A different entity in the same batch must still be pushed.
    await enqueueMutation("goal", "g1", "create", { id: "g1", title: "G", updatedAt: "2026-01-01T00:00:00.000Z" });
    const fake = makeStrictUpsertFake();

    const n = await pushOutbox(fake.api, UID);
    expect(n).toBe(2); // t1 collapsed to one + g1 — no 21000 error thrown
    const t1rows = fake.upserts.filter((r) => r.entity === "task" && r.entity_id === "t1");
    expect(t1rows).toHaveLength(1);
    expect((t1rows[0].payload as { title: string }).title).toBe("C"); // newest wins, no edit lost
    expect(fake.upserts.some((r) => r.entity === "goal" && r.entity_id === "g1")).toBe(true);
    // Every one of the four queued entries is marked synced.
    expect(await db.outbox.where("synced").equals(0).count()).toBe(0);
  });

  it("propagates the server's ORIGINAL error (code + message) and loses nothing", async () => {
    // Reproduces the production symptom: the cloud rejects the upsert with a
    // real Postgres error (e.g. RLS/permission or a missing ON CONFLICT
    // constraint). The engine must surface that exact error — not a generic
    // "Sync Error" — and must not mark anything synced.
    await enqueueMutation("task", "t1", "create", { id: "t1", title: "A", updatedAt: "2026-01-01T00:00:00.000Z" });
    const builder: Record<string, unknown> = {
      upsert: () => Promise.resolve({ error: { code: "42501", message: "permission denied for table records", hint: "grant usage/select/insert to authenticated" } }),
      select: () => builder,
      gt: () => builder,
      order: () => builder,
      range: () => Promise.resolve({ data: [], error: null }),
    };
    const api = { from: () => builder } as unknown as SupabaseClient;

    await expect(pushOutbox(api, UID)).rejects.toMatchObject({
      code: "42501",
      message: expect.stringContaining("permission denied for table records"),
    });
    expect(await db.outbox.where("synced").equals(0).count()).toBe(1); // nothing lost
  });

  it("collapses create+delete of the same id into a single tombstone", async () => {
    await enqueueMutation("task", "t9", "create", { id: "t9", title: "temp", updatedAt: "2026-01-01T00:00:00.000Z" });
    await enqueueMutation("task", "t9", "delete", { id: "t9" });
    const fake = makeStrictUpsertFake();

    const n = await pushOutbox(fake.api, UID);
    expect(n).toBe(1);
    expect(fake.upserts).toHaveLength(1);
    expect(fake.upserts[0]).toMatchObject({ entity_id: "t9", deleted: true }); // delete wins
  });
});

describe("key-path integrity — IDBObjectStore 'put' (regression for the production error)", () => {
  // Reproduces: "Failed to execute 'put' on 'IDBObjectStore': Evaluating the
  // object store's key path did not yield a value." Cause: an `update` mutation
  // enqueued only a field patch WITHOUT its `id`; pushed to the cloud and pulled
  // back, `table.put(patch)` had no primary key.

  it("push: repairs a partial update (no id) by substituting the full local record", async () => {
    await db.tasks.put({ id: "t1", title: "Keep me", done: 0, order: 0, category: "general", date: "2026-01-02", updatedAt: "2026-02-01T00:00:00.000Z" } as never);
    // The exact buggy shape: moveTask/updateTask enqueued a patch with no id.
    await enqueueMutation("task", "t1", "update", { order: 5 });
    const fake = makeFake();

    await pushOutbox(fake.api, UID);
    const row = fake.upserts.find((r) => r.entity === "task" && r.entity_id === "t1")!;
    expect(row).toBeTruthy();
    const payload = row.payload as Record<string, unknown>;
    expect(payload.id).toBe("t1"); // primary key present → pull's put() cannot throw
    expect(payload.title).toBe("Keep me"); // full record, not just { order } → no field loss
    expect(await db.outbox.where("synced").equals(0).count()).toBe(0);
  });

  it("push: skips (does not corrupt the cloud with) a keyless patch whose record is gone", async () => {
    await enqueueMutation("task", "ghost", "update", { order: 9 }); // no id, no local record
    const fake = makeFake();

    const n = await pushOutbox(fake.api, UID);
    expect(n).toBe(0);
    expect(fake.upserts.some((r) => r.entity_id === "ghost")).toBe(false); // nothing keyless sent
    expect(await db.tasks.get("ghost")).toBeUndefined();
  });

  it("pull: skips a malformed cloud row (no id) instead of throwing, and keeps syncing", async () => {
    await db.tasks.put({ id: "keep", title: "local", done: 0, order: 0, updatedAt: "2026-01-01T00:00:00.000Z" } as never);
    const fake = makeFake([
      // The poison row that wedged production: non-deleted, payload has no id.
      { entity: "task", entity_id: "keep", payload: { order: 5 }, deleted: false, updated_at: "2026-03-01T00:00:00+00:00" },
      // A healthy row that must still be applied in the same batch.
      { entity: "task", entity_id: "good", payload: { id: "good", title: "from-cloud", done: 0, order: 1, updatedAt: "2026-03-02T00:00:00+00:00" }, deleted: false, updated_at: "2026-03-02T00:00:00+00:00" },
    ]);

    // Must NOT throw the IDBObjectStore key-path error.
    const applied = await pull(fake.api, UID);
    expect(applied).toBe(1); // only the healthy row applied; malformed skipped
    expect((await db.tasks.get("keep"))?.title).toBe("local"); // partial cloud data did not clobber it
    expect((await db.tasks.get("good"))?.title).toBe("from-cloud");
  });
});

describe("pull (last-writer-wins, non-destructive, no loop)", () => {
  it("writes newer cloud rows, keeps newer local rows, applies deletes, enqueues nothing", async () => {
    // local task is OLD → should be overwritten by newer cloud copy
    await db.tasks.put({ id: "t1", title: "old-local", done: 0, order: 0, updatedAt: "2026-01-01T00:00:00.000Z" } as never);
    // local task is NEW → must NOT be clobbered by older cloud copy
    await db.tasks.put({ id: "t2", title: "new-local", done: 0, order: 1, updatedAt: "2026-06-01T00:00:00.000Z" } as never);
    // local task to be deleted by cloud tombstone
    await db.tasks.put({ id: "t3", title: "doomed", done: 0, order: 2, updatedAt: "2026-01-01T00:00:00.000Z" } as never);
    await db.outbox.clear();

    const fake = makeFake([
      { entity: "task", entity_id: "t1", payload: { id: "t1", title: "new-cloud", done: 0, order: 0, updatedAt: "2026-03-01T00:00:00+00:00" }, deleted: false, updated_at: "2026-03-01T00:00:00+00:00" },
      { entity: "task", entity_id: "t2", payload: { id: "t2", title: "stale-cloud", done: 0, order: 1, updatedAt: "2026-02-01T00:00:00+00:00" }, deleted: false, updated_at: "2026-02-01T00:00:00+00:00" },
      { entity: "task", entity_id: "t3", payload: {}, deleted: true, updated_at: "2026-07-01T00:00:00+00:00" },
      { entity: "scheduleActivity", entity_id: "a1", payload: { id: "a1", title: "from-cloud", date: "2026-01-05", start: "09:00", priority: "medium", status: "planned", reminderEnabled: 0, profileId: "local", createdAt: "x", updatedAt: "2026-05-01T00:00:00+00:00" }, deleted: false, updated_at: "2026-05-01T00:00:00+00:00" },
    ]);

    const applied = await pull(fake.api, UID);
    expect(applied).toBe(3); // t1 written + t3 deleted + a1 written; t2 skipped (local newer)
    expect((await db.tasks.get("t1"))?.title).toBe("new-cloud"); // overwritten (newer)
    expect((await db.tasks.get("t2"))?.title).toBe("new-local"); // preserved (local newer)
    expect(await db.tasks.get("t3")).toBeUndefined(); // deleted
    expect((await db.scheduleActivities.get("a1"))?.title).toBe("from-cloud"); // routed to right table
    expect(await db.outbox.count()).toBe(0); // pull never enqueues → no sync loop
  });
});

describe("runSync (full cycle: integrity + hygiene)", () => {
  it("prunes synced outbox entries after a fully successful cycle", async () => {
    await enqueueMutation("task", "t1", "create", { id: "t1", title: "A", updatedAt: "2026-01-01T00:00:00.000Z" });
    const fake = makeFake();

    const res = await runSync(fake.api, UID);
    expect(res.pushed).toBeGreaterThanOrEqual(1);
    // Confirmed in the cloud → the synced rows are reclaimed, nothing pending.
    expect(await db.outbox.count()).toBe(0);
    expect(await db.outbox.where("synced").equals(0).count()).toBe(0);
  });

  it("keeps pending mutations (loses nothing) when a push fails, and does not prune", async () => {
    await enqueueMutation("task", "t1", "create", { id: "t1", title: "A", updatedAt: "2026-01-01T00:00:00.000Z" });

    await expect(runSync(makeFailingUpsertFake(), UID)).rejects.toBeTruthy();
    // The failed cycle left the entry unsent and un-pruned, ready for retry.
    expect(await db.outbox.where("synced").equals(0).count()).toBe(1);
  });

  it("is idempotent: a second run after a transient failure sends the change once, then prunes", async () => {
    await enqueueMutation("task", "t1", "create", { id: "t1", title: "A", updatedAt: "2026-01-01T00:00:00.000Z" });
    await expect(runSync(makeFailingUpsertFake(), UID)).rejects.toBeTruthy();

    const fake = makeFake();
    await runSync(fake.api, UID);
    const t1 = fake.upserts.filter((r) => r.entity === "task" && r.entity_id === "t1");
    expect(t1).toHaveLength(1); // exactly one cloud row — no duplication
    expect(await db.outbox.count()).toBe(0); // pruned after success
  });
});

describe("bootstrapPush", () => {
  it("snapshots existing local rows exactly once", async () => {
    await db.tasks.put({ id: "t1", title: "A", done: 0, order: 0, updatedAt: "2026-01-01T00:00:00.000Z" } as never);
    await db.outbox.clear();
    const fake = makeFake();

    const n1 = await bootstrapPush(fake.api, UID);
    expect(n1).toBeGreaterThanOrEqual(1);
    expect(fake.upserts.some((r) => r.entity === "task" && r.entity_id === "t1")).toBe(true);

    if (typeof localStorage !== "undefined") {
      const n2 = await bootstrapPush(fake.api, UID);
      expect(n2).toBe(0); // flag set → not repeated
    }
  });
});
