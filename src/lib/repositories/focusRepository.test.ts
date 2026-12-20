import { describe, it, expect, beforeEach } from "vitest";
import { db } from "@/lib/db/database";
import { logFocusSession, getFocusStats, listFocusSessions } from "./focusRepository";
import { listEvents } from "@/lib/db/events";
import { toDateKey } from "@/lib/dates";

const DAY = toDateKey(new Date());

beforeEach(async () => {
  await db.focusSessions.clear();
  await db.outbox.clear();
  await db.events.clear();
});

describe("focusRepository", () => {
  it("logs a session with an outbox entry and a domain event", async () => {
    const started = new Date(Date.now() - 25 * 60 * 1000).toISOString();
    const s = await logFocusSession({ minutes: 25, startedAt: started, taskTitle: "  Anatomy  " });

    expect(s.minutes).toBe(25);
    expect(s.taskTitle).toBe("Anatomy"); // trimmed
    expect(await listFocusSessions()).toHaveLength(1);

    expect(await db.outbox.where("entityId").equals(s.id).count()).toBe(1);

    const events = await listEvents("focus");
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({
      module: "focus",
      type: "focus.completed",
      entityId: s.id,
      title: "Anatomy",
    });
  });

  it("clamps minutes to at least 1 and keeps taskTitle optional", async () => {
    const s = await logFocusSession({ minutes: 0, startedAt: new Date().toISOString() });
    expect(s.minutes).toBe(1);
    expect(s.taskTitle).toBeUndefined();
  });

  it("aggregates today's sessions and minutes", async () => {
    await logFocusSession({ minutes: 25, startedAt: new Date().toISOString() });
    await logFocusSession({ minutes: 15, startedAt: new Date().toISOString() });

    const stats = await getFocusStats(DAY);
    expect(stats.sessions).toBe(2);
    expect(stats.minutes).toBe(40);

    // a different day stays separate
    expect((await getFocusStats("2000-01-01")).sessions).toBe(0);
  });
});
