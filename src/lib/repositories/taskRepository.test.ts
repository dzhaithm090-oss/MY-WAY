import { describe, it, expect, beforeEach } from "vitest";
import { db } from "@/lib/db/database";
import {
  createTask,
  updateTask,
  toggleTask,
  deleteTask,
  moveTask,
  listTasksByDate,
  getTaskStats,
} from "./taskRepository";

const DAY = "2026-12-18";

beforeEach(async () => {
  await db.tasks.clear();
  await db.outbox.clear();
});

describe("taskRepository", () => {
  it("creates a task with defaults and records an outbox entry", async () => {
    const task = await createTask({ title: "  Study German  ", date: DAY });

    expect(task.title).toBe("Study German"); // trimmed
    expect(task.done).toBe(false);
    expect(task.category).toBe("general");
    expect(task.order).toBe(0);

    const stored = await listTasksByDate(DAY);
    expect(stored).toHaveLength(1);
    expect(await db.outbox.where("entityId").equals(task.id).count()).toBe(1);
  });

  it("rejects empty titles", async () => {
    await expect(createTask({ title: "   ", date: DAY })).rejects.toThrow();
  });

  it("appends order within a day", async () => {
    const a = await createTask({ title: "A", date: DAY });
    const b = await createTask({ title: "B", date: DAY });
    expect(a.order).toBe(0);
    expect(b.order).toBe(1);
  });

  it("toggles completion and reflects it in stats", async () => {
    const a = await createTask({ title: "A", date: DAY });
    await createTask({ title: "B", date: DAY });

    await toggleTask(a.id);

    const stats = await getTaskStats(DAY);
    expect(stats.total).toBe(2);
    expect(stats.completed).toBe(1);
    expect(stats.remaining).toBe(1);
    expect(stats.percent).toBe(50);
  });

  it("updates fields", async () => {
    const task = await createTask({ title: "A", date: DAY });
    await updateTask(task.id, { title: "A2", category: "german" });

    const [stored] = await listTasksByDate(DAY);
    expect(stored.title).toBe("A2");
    expect(stored.category).toBe("german");
  });

  it("deletes a task and records the deletion in the outbox", async () => {
    const task = await createTask({ title: "A", date: DAY });
    await deleteTask(task.id);

    expect(await listTasksByDate(DAY)).toHaveLength(0);
    const entries = await db.outbox.where("entityId").equals(task.id).toArray();
    expect(entries.some((e) => e.op === "delete")).toBe(true);
  });

  it("reorders tasks with moveTask", async () => {
    await createTask({ title: "A", date: DAY });
    const b = await createTask({ title: "B", date: DAY });

    await moveTask(b.id, "up");

    const ordered = await listTasksByDate(DAY);
    expect(ordered.map((t) => t.title)).toEqual(["B", "A"]);
  });

  it("keeps days independent", async () => {
    await createTask({ title: "Today", date: DAY });
    await createTask({ title: "Other", date: "2026-12-19" });

    expect(await listTasksByDate(DAY)).toHaveLength(1);
    expect(await listTasksByDate("2026-12-19")).toHaveLength(1);
  });
});
