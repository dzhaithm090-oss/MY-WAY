import { describe, it, expect, beforeEach } from "vitest";
import { db } from "@/lib/db/database";
import * as repo from "./scheduleRepository";

const P = "p1";
const base = (over: Partial<repo.ActivityInput> = {}): repo.ActivityInput => ({
  title: "Study",
  categoryKey: "studying",
  date: "2026-01-05", // Monday
  start: "09:00",
  end: "10:30",
  profileId: P,
  ...over,
});

beforeEach(async () => {
  await Promise.all([
    db.scheduleActivities.clear(),
    db.scheduleTemplates.clear(),
    db.scheduleCategories.clear(),
    db.outbox.clear(),
  ]);
});

describe("activities", () => {
  it("creates a single activity and enqueues one outbox mutation", async () => {
    const rows = await repo.createActivity(base());
    expect(rows).toHaveLength(1);
    expect(rows[0].seriesId).toBeUndefined();
    expect(rows[0].status).toBe("planned");
    expect(await db.outbox.count()).toBe(1);
    expect(await repo.listActivities(P)).toHaveLength(1);
  });

  it("isolates activities by profile", async () => {
    await repo.createActivity(base({ profileId: "pa" }));
    await repo.createActivity(base({ profileId: "pb" }));
    expect(await repo.listActivities("pa")).toHaveLength(1);
    expect(await repo.listActivities("pb")).toHaveLength(1);
  });

  it("computes duration from start/end", () => {
    expect(repo.durationMin({ start: "09:00", end: "10:30" })).toBe(90);
    expect(repo.durationMin({ start: "09:00" })).toBe(0);
  });
});

describe("recurrence (materialized occurrences)", () => {
  it("expands daily until an end date", () => {
    const dates = repo.expandDates("2026-01-05", { freq: "daily", until: "2026-01-08" });
    expect(dates).toEqual(["2026-01-05", "2026-01-06", "2026-01-07", "2026-01-08"]);
  });

  it("expands selected weekdays only", () => {
    // 2026-01-05 Mon .. 2026-01-11 Sun; pick Mon(1) & Wed(3)
    const dates = repo.expandDates("2026-01-05", { freq: "weekdays", weekdays: [1, 3], until: "2026-01-11" });
    expect(dates).toEqual(["2026-01-05", "2026-01-07"]);
  });

  it("creates a shared series and supports edit/delete of one vs all", async () => {
    const rows = await repo.createActivity(base(), { freq: "daily", until: "2026-01-07" });
    expect(rows).toHaveLength(3);
    const seriesId = rows[0].seriesId;
    expect(seriesId).toBeTruthy();
    expect(rows.every((r) => r.seriesId === seriesId)).toBe(true);

    // edit whole series title; per-occurrence dates preserved
    await repo.updateActivity(rows[0].id, { title: "Deep study" }, "series");
    const afterEdit = await repo.listActivities(P);
    expect(afterEdit.every((r) => r.title === "Deep study")).toBe(true);
    expect(afterEdit.map((r) => r.date)).toEqual(["2026-01-05", "2026-01-06", "2026-01-07"]);

    // delete one occurrence only
    await repo.deleteActivity(rows[1].id, "one");
    expect(await repo.listActivities(P)).toHaveLength(2);

    // delete remaining series
    await repo.deleteActivity(rows[0].id, "series");
    expect(await repo.listActivities(P)).toHaveLength(0);
  });
});

describe("duplicate / move / bulk / reschedule", () => {
  it("duplicates to another day as a standalone planned activity", async () => {
    const [a] = await repo.createActivity(base({ status: "completed" }));
    const copy = await repo.duplicateActivity(a.id, "2026-01-09");
    expect(copy?.date).toBe("2026-01-09");
    expect(copy?.seriesId).toBeUndefined();
    expect(copy?.status).toBe("planned");
  });

  it("moves an activity to another day", async () => {
    const [a] = await repo.createActivity(base());
    await repo.moveActivity(a.id, "2026-01-10", "11:00");
    const moved = await db.scheduleActivities.get(a.id);
    expect(moved?.date).toBe("2026-01-10");
    expect(moved?.start).toBe("11:00");
  });

  it("bulk-adds several activities", async () => {
    await repo.bulkAdd("2026-01-05", [
      { title: "A", start: "08:00" },
      { title: "B", start: "09:00" },
      { title: "", start: "10:00" }, // skipped
    ], P);
    expect(await repo.listActivities(P)).toHaveLength(2);
  });

  it("reschedules overdue incomplete activities to today", async () => {
    await repo.createActivity(base({ date: "2026-01-01", status: "planned" }));
    await repo.createActivity(base({ date: "2026-01-02", status: "completed" })); // not moved
    const moved = await repo.rescheduleOverdue("2026-01-06", P);
    expect(moved).toBe(1);
    const list = await repo.listActivities(P);
    expect(list.find((a) => a.status === "planned")?.date).toBe("2026-01-06");
  });
});

describe("overlap detection", () => {
  it("detects intersecting time ranges on the same day", async () => {
    const all = await (async () => {
      await repo.createActivity(base({ start: "09:00", end: "10:00" }));
      return repo.listActivities(P);
    })();
    expect(repo.findOverlaps(all, { date: "2026-01-05", start: "09:30", end: "10:30" })).toHaveLength(1);
    expect(repo.findOverlaps(all, { date: "2026-01-05", start: "10:00", end: "11:00" })).toHaveLength(0);
    expect(repo.findOverlaps(all, { date: "2026-01-06", start: "09:30", end: "10:30" })).toHaveLength(0);
  });
});

describe("templates & categories", () => {
  it("saves, lists, applies and deletes a template", async () => {
    const tpl = await repo.saveTemplate("Morning", [
      { title: "Wake", categoryKey: "wakeup", start: "07:00", end: "07:30" },
      { title: "Study", categoryKey: "studying", start: "08:00", end: "10:00" },
    ], undefined, P);
    expect((await repo.listTemplates(P))).toHaveLength(1);
    await repo.applyTemplate(tpl.items, "2026-01-05", P);
    expect(await repo.listActivities(P)).toHaveLength(2);
    await repo.deleteTemplate(tpl.id);
    expect(await repo.listTemplates(P)).toHaveLength(0);
  });

  it("creates and deletes a custom category", async () => {
    const c = await repo.saveCategory("Clinic prep", "#123456", undefined, P);
    expect((await repo.listCategories(P))).toHaveLength(1);
    await repo.deleteCategory(c.id);
    expect(await repo.listCategories(P)).toHaveLength(0);
  });
});
