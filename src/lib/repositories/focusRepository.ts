import { db } from "@/lib/db/database";
import { enqueueMutation } from "@/lib/db/outbox";
import { recordEvent } from "@/lib/db/events";
import { newId, nowIso } from "@/lib/db/ids";
import { toDateKey } from "@/lib/dates";
import type { FocusSession } from "@/lib/db/types";

export interface LogFocusInput {
  minutes: number;
  startedAt: string;
  endedAt?: string;
  taskId?: string;
  taskTitle?: string;
}

/**
 * Persist a completed focus phase. Like every other write, it records a durable
 * outbox entry (sync-ready) and emits a domain event so it flows into History
 * and the achievements engine.
 */
export async function logFocusSession(input: LogFocusInput): Promise<FocusSession> {
  const endedAt = input.endedAt ?? nowIso();
  const session: FocusSession = {
    id: newId(),
    date: toDateKey(new Date(endedAt)),
    startedAt: input.startedAt,
    endedAt,
    minutes: Math.max(1, Math.round(input.minutes)),
    taskId: input.taskId,
    taskTitle: input.taskTitle?.trim() || undefined,
    createdAt: nowIso(),
  };
  await db.focusSessions.add(session);
  await enqueueMutation("focus", session.id, "create", session);
  await recordEvent("focus", "focus.completed", session.id, session.taskTitle ?? "");
  return session;
}

export function listFocusSessions(): Promise<FocusSession[]> {
  return db.focusSessions.orderBy("createdAt").reverse().toArray();
}

export interface FocusDayStats {
  sessions: number;
  minutes: number;
}

export async function getFocusStats(dateKey: string): Promise<FocusDayStats> {
  const all = await db.focusSessions.where("date").equals(dateKey).toArray();
  return {
    sessions: all.length,
    minutes: all.reduce((sum, s) => sum + s.minutes, 0),
  };
}
