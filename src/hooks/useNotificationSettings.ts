"use client";

import { useCallback, useEffect, useState } from "react";

/** The sections the user can independently toggle reminders for. */
export const NOTIF_SECTIONS = [
  "german",
  "dentistry",
  "goals",
  "habits",
  "journal",
  "focus",
  "fitness",
  "sleep",
  "routines",
] as const;

export type NotifSection = (typeof NOTIF_SECTIONS)[number];

export interface NotificationSettings {
  global: boolean;
  sections: Record<NotifSection, boolean>;
}

const KEY = "mavie.notifications";

function defaults(): NotificationSettings {
  return {
    global: true,
    sections: Object.fromEntries(NOTIF_SECTIONS.map((s) => [s, true])) as Record<NotifSection, boolean>,
  };
}

function parse(raw: string | null): NotificationSettings {
  if (!raw) return defaults();
  try {
    const p = JSON.parse(raw) as Partial<NotificationSettings>;
    const base = defaults();
    return {
      global: typeof p.global === "boolean" ? p.global : base.global,
      // Merge so a newly added section defaults to ON without wiping saved ones.
      sections: { ...base.sections, ...(p.sections ?? {}) },
    };
  } catch {
    return defaults();
  }
}

/**
 * Persistent per-section notification preferences (localStorage, same pattern
 * as the app's other preferences). Survives refresh and login; no DB change.
 */
export function useNotificationSettings() {
  const [settings, setSettings] = useState<NotificationSettings>(defaults);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from storage
    setSettings(parse(typeof localStorage === "undefined" ? null : localStorage.getItem(KEY)));
  }, []);

  const persist = useCallback((updater: (prev: NotificationSettings) => NotificationSettings) => {
    setSettings((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* ignore quota/unavailable */
      }
      return next;
    });
  }, []);

  const toggleGlobal = useCallback(() => persist((s) => ({ ...s, global: !s.global })), [persist]);
  const toggleSection = useCallback(
    (s: NotifSection) => persist((prev) => ({ ...prev, sections: { ...prev.sections, [s]: !prev.sections[s] } })),
    [persist],
  );

  /** True when reminders for a section should be shown. */
  const enabled = useCallback(
    (s: NotifSection) => settings.global && settings.sections[s],
    [settings],
  );

  return { settings, enabled, toggleGlobal, toggleSection } as const;
}
