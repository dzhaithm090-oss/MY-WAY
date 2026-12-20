import { db } from "@/lib/db/database";
import { enqueueMutation } from "@/lib/db/outbox";
import { recordEvent } from "@/lib/db/events";
import { newId, nowIso } from "@/lib/db/ids";
import type { Task, TaskCategory } from "@/lib/db/types";

/**
 * The only way the app touches task storage. UI/hooks call these functions;
 * they never use Dexie directly. Every write also records an outbox entry so
 * the change is durable and sync-ready.
 */

export interface NewTaskInput {
  title: string;
  date: string; // YYYY-MM-DD
  time?: string;
  category?: TaskCategory;
  notes?: string;
}

export type TaskPatch = Partial<
  Pick<Task, "title" | "notes" | "done" | "category" | "time" | "order">
>;

export async function createTask(input: NewTaskInput): Promise<Task> {
  const title = input.title.trim();
  if (!title) throw new Error("Task title is required");

  // Append to the end of the day.
  const count = await db.tasks.where("date").equals(input.date).count();

  const task: Task = {
    id: newId(),
    title,
    notes: input.notes?.trim() || undefined,
    done: false,
    category: input.category ?? "general",
    date: input.date,
    time: input.time || undefined,
    order: count,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };

  await db.tasks.add(task);
  await enqueueMutation("task", task.id, "create", task);
  return task;
}

export async function updateTask(id: string, patch: TaskPatch): Promise<void> {
  const changes = { ...patch, updatedAt: nowIso() };
  const updated = await db.tasks.update(id, changes);
  if (updated) await enqueueMutation("task", id, "update", changes);
}

export async function toggleTask(id: string): Promise<void> {
  const task = await db.tasks.get(id);
  if (!task) return;
  const done = !task.done;
  await updateTask(id, { done });
  // Only completing a task is a History/achievement-worthy event.
  if (done) await recordEvent("planner", "task.completed", id, task.title);
}

export async function deleteTask(id: string): Promise<void> {
  const existed = await db.tasks.get(id);
  if (!existed) return;
  await db.tasks.delete(id);
  await enqueueMutation("task", id, "delete", { id });
}

/** Swap a task with its neighbour in the same day. */
export async function moveTask(id: string, direction: "up" | "down"): Promise<void> {
  const task = await db.tasks.get(id);
  if (!task) return;

  const siblings = await db.tasks.where("date").equals(task.date).sortBy("order");
  const index = siblings.findIndex((s) => s.id === id);
  const neighbour = direction === "up" ? siblings[index - 1] : siblings[index + 1];
  if (!neighbour) return;

  await db.transaction("rw", db.tasks, async () => {
    await db.tasks.update(task.id, { order: neighbour.order, updatedAt: nowIso() });
    await db.tasks.update(neighbour.id, { order: task.order, updatedAt: nowIso() });
  });
  await enqueueMutation("task", task.id, "update", { order: neighbour.order });
  await enqueueMutation("task", neighbour.id, "update", { order: task.order });
}

/** All tasks for a given day, ordered. */
export function listTasksByDate(date: string): Promise<Task[]> {
  return db.tasks.where("date").equals(date).sortBy("order");
}

export interface TaskStats {
  total: number;
  completed: number;
  remaining: number;
  percent: number;
}

export async function getTaskStats(date: string): Promise<TaskStats> {
  const tasks = await db.tasks.where("date").equals(date).toArray();
  const total = tasks.length;
  const completed = tasks.filter((t) => t.done).length;
  return {
    total,
    completed,
    remaining: total - completed,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
}
