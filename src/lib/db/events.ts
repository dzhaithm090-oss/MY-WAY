import { db } from "./database";
import { enqueueMutation } from "./outbox";
import { newId, nowIso } from "./ids";
import type { DomainEvent, DomainEventType, EventModule } from "./types";

/**
 * Record a meaningful user action in the domain event log. This log is the
 * single source for the unified History timeline and (later) the Achievements
 * engine.
 *
 * Recording is best-effort: a failure here must never break or roll back the
 * originating write, because History/Achievements are *derived* data — the
 * user's actual task/habit/goal has already been persisted by the caller.
 */
export async function recordEvent(
  module: EventModule,
  type: DomainEventType,
  entityId: string,
  title: string,
): Promise<void> {
  try {
    const event: DomainEvent = {
      id: newId(),
      module,
      type,
      entityId,
      title: title.trim(),
      createdAt: nowIso(),
    };
    await db.events.add(event);
  } catch {
    // Intentionally swallowed: derived data, never worth losing a real write.
  }
}

/** All recorded events, newest first, optionally filtered to a single module. */
export async function listEvents(module?: EventModule): Promise<DomainEvent[]> {
  const all = await db.events.orderBy("createdAt").reverse().toArray();
  return module ? all.filter((e) => e.module === module) : all;
}

/**
 * Delete a single History entry and only that entry.
 *
 * This removes the *derived* history record, not the underlying task / goal /
 * focus session it refers to — those live in their own stores and are left
 * untouched. The delete is persisted to IndexedDB and enqueued on the outbox
 * so cloud sync removes the same row on other devices (last-writer-wins).
 */
export async function deleteEvent(id: string): Promise<void> {
  await db.events.delete(id);
  await enqueueMutation("event", id, "delete", { id });
}
