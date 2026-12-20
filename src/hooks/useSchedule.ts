"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/database";
import { localProfileId } from "@/lib/db/profile";
import { dateFromKey } from "@/lib/dates";
import type { ScheduleActivity } from "@/lib/db/types";

export function useActivities(): ScheduleActivity[] | undefined {
  return useLiveQuery(async () => {
    const rows = await db.scheduleActivities.where("profileId").equals(localProfileId()).toArray();
    return rows.sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start));
  }, []);
}

export function useTemplates() {
  return useLiveQuery(async () => {
    const rows = await db.scheduleTemplates.where("profileId").equals(localProfileId()).toArray();
    return rows.sort((a, b) => a.name.localeCompare(b.name));
  }, []);
}

export function useCategories() {
  return useLiveQuery(async () => db.scheduleCategories.where("profileId").equals(localProfileId()).toArray(), []);
}

/* ------------------------- reminder engine ---------------------------- */

export type NotifPermission = "default" | "granted" | "denied" | "unsupported";

const FIRED_KEY = "mavie.schedule.fired";
/** Catch-up window: fire a reminder up to 10 min late, but never flood old ones. */
const GRACE_MS = 10 * 60 * 1000;

function loadFired(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    return new Set(JSON.parse(localStorage.getItem(FIRED_KEY) ?? "[]"));
  } catch {
    return new Set();
  }
}
function saveFired(s: Set<string>) {
  try {
    localStorage.setItem(FIRED_KEY, JSON.stringify([...s].slice(-500)));
  } catch {
    /* ignore quota */
  }
}

function reminderTimeMs(a: ScheduleActivity): number {
  const [h, m] = a.start.split(":").map(Number);
  const d = dateFromKey(a.date);
  d.setHours(h || 0, (m || 0) - (a.reminderMinutes ?? 0), 0, 0);
  return d.getTime();
}

/** Key uniquely identifying a scheduled reminder occurrence (prevents dupes). */
const firedKeyOf = (a: ScheduleActivity) => `${a.id}|${a.date}|${a.start}|${a.reminderMinutes ?? 0}`;

export interface ReminderBanner {
  activity: ScheduleActivity;
  firedKey: string;
}

/**
 * In-app + Web Notification reminder engine. Works while the app is open
 * (foreground tab or focused window). Background/push is intentionally NOT
 * claimed — there is no service worker or push server in this project yet.
 */
export function useReminderEngine(activities: ScheduleActivity[] | undefined) {
  const [permission, setPermission] = useState<NotifPermission>("default");
  const [banners, setBanners] = useState<ReminderBanner[]>([]);
  const firedRef = useRef<Set<string>>(new Set());
  const snoozedRef = useRef<Map<string, number>>(new Map()); // firedKey -> extra ms

  useEffect(() => {
    firedRef.current = loadFired();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of browser permission on mount
    setPermission(typeof Notification === "undefined" ? "unsupported" : (Notification.permission as NotifPermission));
  }, []);

  const requestPermission = useCallback(async () => {
    if (typeof Notification === "undefined") return setPermission("unsupported");
    const p = await Notification.requestPermission();
    setPermission(p as NotifPermission);
  }, []);

  useEffect(() => {
    if (!activities) return;
    const check = () => {
      const now = Date.now();
      const fired = firedRef.current;
      let changed = false;
      const newlyDue: ReminderBanner[] = [];

      for (const a of activities) {
        if (a.reminderEnabled !== 1) continue;
        if (a.status === "completed" || a.status === "cancelled") continue;
        const key = firedKeyOf(a);
        if (fired.has(key)) continue;
        const target = reminderTimeMs(a) + (snoozedRef.current.get(key) ?? 0);
        if (now < target) continue;
        // Due now. If it's more than GRACE late, mark fired silently (no flood).
        if (now - target > GRACE_MS) {
          fired.add(key);
          changed = true;
          continue;
        }
        fired.add(key);
        changed = true;
        newlyDue.push({ activity: a, firedKey: key });
        if (permission === "granted" && typeof Notification !== "undefined") {
          try {
            new Notification(a.title, { body: `${a.start}${a.location ? " · " + a.location : ""}`, tag: key });
          } catch {
            /* notification failed; in-app banner still shows */
          }
        }
      }

      if (newlyDue.length) setBanners((b) => [...b, ...newlyDue]);
      if (changed) saveFired(fired);
    };
    check();
    const id = setInterval(check, 30_000);
    return () => clearInterval(id);
  }, [activities, permission]);

  const dismiss = useCallback((key: string) => {
    setBanners((b) => b.filter((x) => x.firedKey !== key));
  }, []);

  const snooze = useCallback((key: string) => {
    // Re-arm this reminder 5 minutes from now.
    snoozedRef.current.set(key, Date.now() + 5 * 60_000 - reminderTimeBase(key));
    firedRef.current.delete(key);
    saveFired(firedRef.current);
    setBanners((b) => b.filter((x) => x.firedKey !== key));
  }, []);

  return { permission, requestPermission, banners, dismiss, snooze };
}

/** Parse the base reminder time out of a firedKey (`id|date|start|mins`). */
function reminderTimeBase(key: string): number {
  const [, date, start, mins] = key.split("|");
  const [h, m] = start.split(":").map(Number);
  const d = dateFromKey(date);
  d.setHours(h || 0, (m || 0) - Number(mins || 0), 0, 0);
  return d.getTime();
}
