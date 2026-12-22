"use client";

import { useEffect } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { buildWidgetSnapshot } from "@/lib/widgets/snapshot";
import { publishWidgetSnapshot } from "@/lib/widgets/bridge";

/**
 * Keeps the widget snapshot fresh. It rebuilds and publishes the snapshot on
 * mount and whenever the app becomes visible/focused (so widgets pick up
 * changes to tasks, habits, goals, etc. the next time iOS refreshes them).
 * Renders nothing and never blocks the UI.
 */
export function WidgetSync() {
  const { locale } = useLanguage();

  useEffect(() => {
    let cancelled = false;
    const sync = () => {
      buildWidgetSnapshot(locale === "fr" ? "fr" : "ar")
        .then((s) => {
          if (!cancelled) void publishWidgetSnapshot(s);
        })
        .catch(() => {
          /* snapshot is best-effort; never surface an error to the user */
        });
    };

    sync();
    const onVisible = () => {
      if (document.visibilityState === "visible") sync();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", sync);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", sync);
    };
  }, [locale]);

  return null;
}
