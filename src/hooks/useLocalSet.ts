"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * A persistent set of string ids in localStorage (favorites, completed items,
 * progress markers). Same preference-storage pattern used across the app; no DB
 * change. Returns the set plus toggle/has helpers.
 */
export function useLocalSet(key: string) {
  const [set, setSet] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from storage
      setSet(new Set(JSON.parse(localStorage.getItem(key) ?? "[]")));
    } catch {
      /* ignore */
    }
  }, [key]);

  const persist = useCallback(
    (next: Set<string>) => {
      setSet(next);
      try {
        localStorage.setItem(key, JSON.stringify([...next]));
      } catch {
        /* ignore quota/unavailable */
      }
    },
    [key],
  );

  const toggle = useCallback(
    (id: string) =>
      setSet((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        try {
          localStorage.setItem(key, JSON.stringify([...next]));
        } catch {
          /* ignore */
        }
        return next;
      }),
    [key],
  );

  const has = useCallback((id: string) => set.has(id), [set]);

  return { set, has, toggle, persist } as const;
}
