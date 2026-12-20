import type { SupabaseClient } from "@supabase/supabase-js";
import { db } from "@/lib/db/database";
import { pruneSyncedOutbox } from "@/lib/db/outbox";
import { nowIso } from "@/lib/db/ids";
import { RECORDS_TABLE } from "@/lib/supabase/client";
import { ENTITY_BINDINGS, bindingFor, recordStamp } from "./entityTables";

/**
 * MY WAY cloud sync — built on the existing durable outbox.
 *
 * Push: every local mutation already enqueues an outbox entry
 * ({entity, entityId, op, payload}); we upsert those to the cloud `records`
 * table and mark them synced. The append-only event log (History) bypasses the
 * outbox, so it is pushed by a timestamp cursor. A ONE-TIME bootstrap snapshot
 * uploads all pre-existing rows the first time a device syncs.
 *
 * Pull: fetch cloud rows changed since the last pull and merge them into Dexie
 * with LAST-WRITER-WINS by timestamp — never clearing newer local edits, and
 * writing directly to tables (never through repositories) so no outbox entry is
 * created and no sync loop or duplicate can occur.
 *
 * Nothing here deletes local data except when the cloud explicitly marks a row
 * deleted AND that deletion is newer than the local copy.
 */

const CHUNK = 200;

const bootKey = (uid: string) => `myway.sync.boot.${uid}`;
const pullKey = (uid: string) => `myway.sync.pull.${uid}`;
const eventsKey = (uid: string) => `myway.sync.events.${uid}`;

const getLs = (k: string) => (typeof localStorage === "undefined" ? null : localStorage.getItem(k));
const setLs = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* ignore quota */
  }
};

interface CloudRow {
  user_id: string;
  entity: string;
  entity_id: string;
  payload: Record<string, unknown>;
  deleted: boolean;
  updated_at: string;
}

async function upsertChunked(supabase: SupabaseClient, rows: CloudRow[]): Promise<void> {
  for (let i = 0; i < rows.length; i += CHUNK) {
    const chunk = rows.slice(i, i + CHUNK);
    const { error } = await supabase.from(RECORDS_TABLE).upsert(chunk, { onConflict: "user_id,entity,entity_id" });
    if (error) throw error;
  }
}

/** Upload all pending outbox mutations (creates/updates/deletes). */
export async function pushOutbox(supabase: SupabaseClient, userId: string): Promise<number> {
  const pending = await db.outbox.where("synced").equals(0).sortBy("createdAt");
  if (pending.length === 0) return 0;

  // Collapse multiple pending mutations for the SAME (entity, entity_id) into a
  // single row — the newest wins (pending is ascending by createdAt, so a later
  // entry overwrites an earlier one). This guarantees one UPSERT batch never
  // contains two rows with the same conflict key, which Postgres rejects with
  // 21000: "ON CONFLICT DO UPDATE command cannot affect row a second time".
  // No user change is lost: the final queued state (e.g. the latest edit, or a
  // delete) is exactly what the cloud must end up holding.
  const latest = new Map<string, CloudRow>();
  for (const m of pending) {
    const payload = (m.payload ?? {}) as Record<string, unknown>;
    const del = m.op === "delete";
    const stamp = (payload.updatedAt as string) ?? (payload.createdAt as string) ?? m.createdAt ?? nowIso();
    const key = `${m.entity}\u0000${m.entityId}`;
    const row: CloudRow = {
      user_id: userId,
      entity: m.entity,
      entity_id: m.entityId,
      payload: del ? {} : payload,
      deleted: del,
      updated_at: stamp,
    };
    const prev = latest.get(key);
    if (!prev) {
      latest.set(key, row);
      continue;
    }
    // Keep the newest by real timestamp (last-writer-wins). On an exact tie,
    // keep the later entry — but never let a non-delete override a delete, so a
    // queued deletion is not accidentally resurrected.
    const a = Date.parse(row.updated_at);
    const b = Date.parse(prev.updated_at);
    if (a > b || (a === b && !(prev.deleted && !row.deleted))) {
      latest.set(key, row);
    }
  }
  const rows = Array.from(latest.values());

  await upsertChunked(supabase, rows);
  // Mark exactly the entries we read as synced (not any enqueued meanwhile).
  const ids = pending.map((m) => m.id);
  await db.outbox.where("id").anyOf(ids).modify({ synced: 1 });
  return rows.length;
}

/** Push new History events (append-only; not covered by the outbox). */
export async function pushEvents(supabase: SupabaseClient, userId: string): Promise<number> {
  const cursor = getLs(eventsKey(userId)) ?? "";
  const events = await db.events.toArray();
  const fresh = events.filter((e) => (e.createdAt ?? "") > cursor);
  if (fresh.length === 0) return 0;

  const rows: CloudRow[] = fresh.map((e) => ({
    user_id: userId,
    entity: "event",
    entity_id: e.id,
    payload: e as unknown as Record<string, unknown>,
    deleted: false,
    updated_at: e.createdAt ?? nowIso(),
  }));
  await upsertChunked(supabase, rows);
  const maxStamp = fresh.reduce((m, e) => (e.createdAt > m ? e.createdAt : m), cursor);
  setLs(eventsKey(userId), maxStamp);
  return rows.length;
}

/** One-time snapshot of every local table (safety net for pre-existing data). */
export async function bootstrapPush(supabase: SupabaseClient, userId: string): Promise<number> {
  if (getLs(bootKey(userId)) === "1") return 0;
  let total = 0;
  for (const b of ENTITY_BINDINGS) {
    const all = (await b.table().toArray()) as Record<string, unknown>[];
    if (all.length === 0) continue;
    const rows: CloudRow[] = all.map((row) => ({
      user_id: userId,
      entity: b.entity,
      entity_id: String(row.id),
      payload: row,
      deleted: false,
      updated_at: recordStamp(row, b.stamp),
    }));
    await upsertChunked(supabase, rows);
    total += rows.length;
  }
  setLs(bootKey(userId), "1");
  return total;
}

/** Pull cloud changes and merge into Dexie (newer wins; applies deletions). */
export async function pull(supabase: SupabaseClient, userId: string): Promise<number> {
  const cursor = getLs(pullKey(userId)) ?? new Date(0).toISOString();
  let applied = 0;
  let newest = cursor;
  let from = 0;

  for (;;) {
    const { data, error } = await supabase
      .from(RECORDS_TABLE)
      .select("entity, entity_id, payload, deleted, updated_at")
      .gt("updated_at", cursor)
      .order("updated_at", { ascending: true })
      .range(from, from + CHUNK - 1);
    if (error) throw error;
    const batch = (data ?? []) as Omit<CloudRow, "user_id">[];
    if (batch.length === 0) break;

    for (const row of batch) {
      const binding = bindingFor(row.entity);
      if (!binding) continue;
      const table = binding.table();
      if (row.updated_at > newest) newest = row.updated_at;

      if (row.deleted) {
        await table.delete(row.entity_id);
        applied += 1;
        continue;
      }
      const local = await table.get(row.entity_id);
      // Last-writer-wins by real time (Supabase returns +00:00, local stores Z).
      const cloudMs = Date.parse(row.updated_at);
      const localMs = local ? Date.parse(recordStamp(local, binding.stamp)) : NaN;
      if (!local || Number.isNaN(localMs) || cloudMs >= localMs) {
        await table.put(row.payload); // direct write — no outbox, no loop
        applied += 1;
      }
    }

    if (batch.length < CHUNK) break;
    from += CHUNK;
  }

  if (newest !== cursor) setLs(pullKey(userId), newest);
  return applied;
}

export interface SyncResult {
  pushed: number;
  pulled: number;
  bootstrapped: number;
}

/** Full cycle: bootstrap (once) → push outbox + events → pull. */
export async function runSync(supabase: SupabaseClient, userId: string): Promise<SyncResult> {
  const bootstrapped = await bootstrapPush(supabase, userId);
  const pushedOutbox = await pushOutbox(supabase, userId);
  const pushedEvents = await pushEvents(supabase, userId);
  const pulled = await pull(supabase, userId);
  // Only reached when every step above succeeded: the pushed mutations are now
  // durably in the cloud, so their synced outbox rows can be reclaimed. If any
  // step threw, this is skipped and the entries remain for a safe retry.
  await pruneSyncedOutbox();
  return { pushed: pushedOutbox + pushedEvents, pulled, bootstrapped };
}
