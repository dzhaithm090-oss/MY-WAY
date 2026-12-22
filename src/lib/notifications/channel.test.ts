// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from "vitest";
import { scheduleOne, scheduleAll, cancelOne } from "./channel";
import type { SystemNotification } from "./types";

const WEB_KEY = "mavie.notif.web";
const webStore = () => JSON.parse(localStorage.getItem(WEB_KEY) || "{}") as Record<string, SystemNotification>;

const notif = (id: string, scope: SystemNotification["scope"]): SystemNotification => ({
  id,
  scope,
  title: "t",
  body: "b",
  at: Date.now() + 60_000,
});

describe("channel one-shot timer preservation (web path)", () => {
  beforeEach(() => localStorage.clear());

  it("keeps one-shot timer notifications when the data-driven schedule is rebuilt", async () => {
    await scheduleOne(notif("timer-fitness-rest", "fitness"));
    await scheduleOne(notif("focus-end", "focus"));

    // A rebuild from real data (no timer ids) must NOT drop the one-shots.
    await scheduleAll([notif("daily-habits", "habits")]);

    const store = webStore();
    expect(store["timer-fitness-rest"]).toBeTruthy();
    expect(store["focus-end"]).toBeTruthy();
    expect(store["daily-habits"]).toBeTruthy();
  });

  it("an empty rebuild still preserves the pending rest timer", async () => {
    await scheduleOne(notif("timer-fitness-rest", "fitness"));
    await scheduleAll([]);
    expect(webStore()["timer-fitness-rest"]).toBeTruthy();
  });

  it("cancelOne removes a specific timer notification", async () => {
    await scheduleOne(notif("timer-fitness-rest", "fitness"));
    await cancelOne("timer-fitness-rest");
    expect(webStore()["timer-fitness-rest"]).toBeUndefined();
  });
});
