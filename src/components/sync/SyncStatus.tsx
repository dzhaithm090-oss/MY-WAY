"use client";

import { Cloud, CloudOff, RefreshCw, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/providers/AuthProvider";
import { useTranslation } from "@/components/providers/LanguageProvider";

/** Compact cloud-sync indicator. Renders nothing in local-only mode. */
export function SyncStatus({ className }: { className?: string }) {
  const { configured, session, syncState, syncError, syncNow } = useAuth();
  const t = useTranslation();
  if (!configured || !session) return null;

  const map = {
    syncing: { icon: RefreshCw, label: t.auth.syncing, cls: "text-sky-600 dark:text-sky-400", spin: true },
    idle: { icon: Cloud, label: t.auth.synced, cls: "text-emerald-600 dark:text-emerald-400", spin: false },
    offline: { icon: CloudOff, label: t.auth.offline, cls: "text-muted-foreground", spin: false },
    error: { icon: TriangleAlert, label: t.auth.syncError, cls: "text-amber-600 dark:text-amber-400", spin: false },
  } as const;
  const s = map[syncState];
  const Icon = s.icon;
  // On error, expose the real message (tooltip) instead of hiding it.
  const tooltip = syncState === "error" && syncError ? `${s.label}: ${syncError}` : s.label;

  return (
    <button
      onClick={syncNow}
      title={tooltip}
      aria-label={tooltip}
      className={cn("inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium hover:bg-muted", s.cls, className)}
    >
      <Icon className={cn("size-4", s.spin && "animate-spin")} strokeWidth={1.75} />
      <span className="hidden sm:inline">{s.label}</span>
    </button>
  );
}
