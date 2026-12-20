"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bell, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useNotifications } from "@/hooks/useNotifications";
import { useNotificationSettings, NOTIF_SECTIONS } from "@/hooks/useNotificationSettings";
import { cn } from "@/lib/utils";

const fmt = (t: string, v?: Record<string, string | number>) =>
  v ? t.replace(/\{(\w+)\}/g, (_, k) => (v[k] !== undefined ? String(v[k]) : `{${k}}`)) : t;

/** Dashboard-header notification center: reminders + per-section settings. */
export function NotificationCenter() {
  const { dict } = useLanguage();
  const n = dict.notifications;
  const { items, unread } = useNotifications();
  const { settings, toggleGlobal, toggleSection } = useNotificationSettings();
  const [open, setOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click (and let a second bell click toggle it off).
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const templates = n.items as Record<string, string>;

  return (
    <div ref={ref} className="relative inline-flex">
      <Button
        variant="ghost"
        size="icon"
        aria-label={dict.common.notifications}
        title={dict.common.notifications}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="relative"
      >
        <Bell className="size-5" strokeWidth={1.75} />
        {unread > 0 && (
          <span className="absolute end-2 top-2 size-2 rounded-full bg-accent ring-2 ring-background" />
        )}
      </Button>

      {open && (
        <div className="absolute end-0 top-full z-50 mt-1 w-80 max-w-[90vw] rounded-xl border border-border bg-card p-2 text-start shadow-lg">
          <div className="flex items-center justify-between px-2 py-1.5">
            <span className="text-sm font-semibold">{n.title}</span>
            <button
              type="button"
              onClick={() => setShowSettings((s) => !s)}
              aria-label={n.settings}
              title={n.settings}
              className={cn("rounded p-1 text-muted-foreground hover:bg-muted", showSettings && "bg-muted text-foreground")}
            >
              <Settings2 className="size-4" strokeWidth={2} />
            </button>
          </div>

          {!showSettings ? (
            items.length === 0 ? (
              <p className="px-2 py-6 text-center text-sm text-muted-foreground">{n.empty}</p>
            ) : (
              <ul className="space-y-1">
                {items.map((it) => (
                  <li key={it.id}>
                    <Link
                      href={it.href}
                      onClick={() => setOpen(false)}
                      className="flex items-start gap-2 rounded-lg px-2 py-2 text-sm hover:bg-muted"
                    >
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      <span>{fmt(templates[it.key] ?? it.key, it.vars)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )
          ) : (
            <div className="space-y-0.5 p-1">
              <ToggleRow label={n.all} on={settings.global} onToggle={toggleGlobal} bold />
              <div className="my-1 border-t border-border" />
              {NOTIF_SECTIONS.map((s) => (
                <ToggleRow
                  key={s}
                  label={n.sections[s]}
                  on={settings.global && settings.sections[s]}
                  disabled={!settings.global}
                  onToggle={() => toggleSection(s)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ToggleRow({
  label,
  on,
  onToggle,
  disabled,
  bold,
}: {
  label: string;
  on: boolean;
  onToggle: () => void;
  disabled?: boolean;
  bold?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={disabled}
      role="switch"
      aria-checked={on}
      className={cn(
        "flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-muted disabled:opacity-50",
        bold && "font-medium",
      )}
    >
      <span>{label}</span>
      <span className={cn("relative h-5 w-9 shrink-0 rounded-full transition-colors", on ? "bg-accent" : "bg-muted-foreground/30")}>
        <span className={cn("absolute top-0.5 size-4 rounded-full bg-white transition-all", on ? "start-[1.125rem]" : "start-0.5")} />
      </span>
    </button>
  );
}
