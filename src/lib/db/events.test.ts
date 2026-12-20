import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { db } from "./database";
import { recordEvent, listEvents, deleteEvent } from "./events";

describe("deleteEvent", () => {
  beforeEach(async () => {
    await db.events.clear();
    await db.outbox.clear();
  });

  it("deletes only the targeted history entry and leaves the rest", async () => {
    await recordEvent("goals", "goal.completed", "g1", "First goal");
    await recordEvent("habits", "habit.checked", "h1", "Morning run");
    await recordEvent("focus", "focus.completed", "f1", "Deep work");

    const before = await listEvents();
    expect(before).toHaveLength(3);
    const victim = before.find((e) => e.entityId === "h1")!;

    await deleteEvent(victim.id);

    const after = await listEvents();
    expect(after).toHaveLength(2);
    expect(after.map((e) => e.entityId).sort()).toEqual(["f1", "g1"]);
    // The removed row is really gone from storage, not just hidden.
    expect(await db.events.get(victim.id)).toBeUndefined();
  });

  it("enqueues a tombstone so the deletion syncs to other devices", async () => {
    await recordEvent("journal", "journal.created", "j1", "A note");
    const [e] = await listEvents();

    await deleteEvent(e.id);

    const pending = await db.outbox.toArray();
    const del = pending.find((m) => m.entity === "event" && m.entityId === e.id);
    expect(del).toBeDefined();
    expect(del!.op).toBe("delete");
  });
});
