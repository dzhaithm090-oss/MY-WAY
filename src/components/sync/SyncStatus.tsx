"use client";

import { useState } from "react";
import { Cloud, CloudOff, RefreshCw, TriangleAlert, Copy, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/providers/AuthProvider";
import { useTranslation } from "@/components/providers/LanguageProvider";

/** Compact cloud-sync indicator. Renders nothing in local-only mode. */
export function SyncStatus({ className }: { className?: string }) {
  const { configured, session, syncState, syncError, syncNow } = useAuth();
  const t = useTranslation();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  if (!configured || !session) return null;

  const map = {
    syncing: { icon: RefreshCw, label: t.auth.syncing, cls: "text-sky-600 dark:text-sky-400", spin: true },
    idle: { icon: Cloud, label: t.auth.synced, cls: "text-emerald-600 dark:text-emerald-400", spin: false },
    offline: { icon: CloudOff, label: t.auth.offline, cls: "text-muted-foreground", spin: false },
    error: { icon: TriangleAlert, label: t.auth.syncError, cls: "text-amber-600 dark:text-amber-400", spin: false },
  } as const;
  const s = map[syncState];
  const Icon = s.icon;
  const isError = syncState === "error";

  const copy = async () => {
    if (!syncError) return;
    try {
      await navigator.clipboard?.writeText(syncError);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable — the text is already visible to read/select */
    }
  };

  return (
    <div className={cn("relative inline-flex", className)}>
      <button
        // On error a tap OPENS the detail panel (phones have no hover tooltip);
        // otherwise a tap triggers a manual sync as before.
        onClick={() => (isError ? setOpen((v) => !v) : syncNow())}
        title={isError && syncError ? `${s.label}: ${syncError}` : s.label}
        aria-label={isError && syncError ? `${s.label}: ${syncError}` : s.label}
        className={cn("inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium hover:bg-muted", s.cls)}
      >
        <Icon className={cn("size-4", s.spin && "animate-spin")} strokeWidth={1.75} />
        <span className="hidden sm:inline">{s.label}</span>
      </button>

      {isError && open && syncError && (
        <div className="absolute end-0 top-full z-50 mt-1 w-72 max-w-[85vw] rounded-lg border border-border bg-card p-3 text-start shadow-lg">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-semibold text-muted-foreground">{t.auth.errorDetailTitle}</p>
            <button onClick={() => setOpen(false)} aria-label="×" className="rounded p-0.5 text-muted-foreground hover:bg-muted">
              <X className="size-4" strokeWidth={2} />
            </button>
          </div>
          {/* The server's ORIGINAL message (code + hint included), never a
              generic label — selectable and copyable so it can be reported. */}
          <p className="mt-1.5 max-h-40 overflow-auto whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-foreground">
            {syncError}
          </p>
          <div className="mt-2 flex gap-2">
            <button
              onClick={copy}
              className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] font-medium hover:bg-muted"
            >
              {copied ? <Check className="size-3.5 text-emerald-500" strokeWidth={2} /> : <Copy className="size-3.5" strokeWidth={2} />}
              {copied ? t.auth.copied : t.auth.copy}
            </button>
            <button
              onClick={() => {
                setOpen(false);
                syncNow();
              }}
              className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] font-medium hover:bg-muted"
            >
              <RefreshCw className="size-3.5" strokeWidth={2} />
              {t.auth.retry}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
