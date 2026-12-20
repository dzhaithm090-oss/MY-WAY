import { db } from "./database";
import { newId, nowIso } from "./ids";
import type { OutboxOp, SyncEntity } from "./types";

/**
 * Record a mutation durably so it can be synced to the cloud later. Entries
 * persist until a future sync worker marks them `synced`. Every write across
 * every module records one, so no change can be silently lost once sync lands.
 */
export async function enqueueMutation(
  entity: SyncEntity,
  entityId: string,
  op: OutboxOp,
  payload: unknown,
): Promise<void> {
  await db.outbox.add({
    id: newId(),
    entity,
    entityId,
    op,
    payload,
    createdAt: nowIso(),
    synced: 0,
  });
}

/** Count of mutations still waiting to sync (0 when everything is local-only). */
export function pendingMutationCount(): Promise<number> {
  return db.outbox.where("synced").equals(0).count();
}

/**
 * Remove already-synced mutations so the durable outbox cannot grow without
 * bound over months of use. Only entries confirmed synced (synced = 1) are
 * deleted; anything still pending (synced = 0) is never touched, so no unsent
 * change can be lost. Returns how many were pruned.
 */
export function pruneSyncedOutbox(): Promise<number> {
  return db.outbox.where("synced").equals(1).delete();
}
