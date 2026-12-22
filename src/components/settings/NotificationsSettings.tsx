"use client";

import { useEffect, useState } from "react";
import { BellRing, Check } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useNotificationSettings, NOTIF_SECTIONS } from "@/hooks/useNotificationSettings";
import { useReminderTimes } from "@/hooks/useReminderTimes";
import type { ReminderTimes } from "@/lib/notifications/scheduler";
import type { PermissionState } from "@/lib/notifications/types";
import { channelName, getPermission, requestPermission, notifyNow } from "@/lib/notifications/channel";
import { cn } from "@/lib/utils";

const TIME_FIELDS = [
  { key: "habits", labelKey: "timeHabits" },
  { key: "sleep", labelKey: "timeSleep" },
  { key: "journal", labelKey: "timeJournal" },
  { key: "german", labelKey: "timeGerman" },
  { key: "dentistry", labelKey: "timeDentistry" },
  { key: "goalsHour", labelKey: "timeGoalsHour" },
] as const satisfies ReadonlyArray<{ key: keyof ReminderTimes; labelKey: string }>;

export function NotificationsSettings() {
  const { dict } = useLanguage();
  const sys = dict.notifications.system;
  const sectionLabels = dict.notifications.sections;
  const { settings, toggleGlobal, toggleSection } = useNotificationSettings();
  const { times, setTime } = useReminderTimes();

  const [permission, setPermission] = useState<PermissionState>("default");
  const [channel, setChannel] = useState<"native" | "web" | "none">("none");
  const [tested, setTested] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of runtime channel + OS permission
    setChannel(channelName());
    void getPermission().then(setPermission);
  }, []);

  const statusText =
    permission === "granted"
      ? sys.statusGranted
      : permission === "denied"
        ? sys.statusDenied
        : permission === "unsupported"
          ? sys.statusUnsupported
          : sys.statusDefault;

  const channelText = channel === "native" ? sys.channelNative : channel === "web" ? sys.channelWeb : sys.channelNone;

  const handleEnable = async () => {
    const p = await requestPermission();
    setPermission(p);
  };

  const handleTest = async () => {
    await notifyNow({ title: sys.testTitle, body: sys.testBody, href: "/" });
    setTested(true);
    window.setTimeout(() => setTested(false), 2500);
  };

  return (
    <Card className="p-6">
      <SectionHeader title={sys.heading} subtitle={sys.description} />

      {/* Permission + channel */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-muted/40 p-3">
        <div className="min-w-0 text-sm">
          <p className="font-medium">
            {sys.statusLabel}: <span className="text-muted-foreground">{statusText}</span>
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">{channelText}</p>
        </div>
        {permission !== "granted" && permission !== "unsupported" && (
          <Button onClick={handleEnable}>
            <BellRing className="size-4" strokeWidth={2} /> {sys.enable}
          </Button>
        )}
        {permission === "granted" && (
          <Button variant="outline" onClick={handleTest}>
            {tested ? (
              <>
                <Check className="size-4" strokeWidth={2.5} /> {sys.testBody}
              </>
            ) : (
              sys.test
            )}
          </Button>
        )}
      </div>

      {channel === "web" && (
        <p className="mt-3 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300">
          {sys.iosNote}
        </p>
      )}

      {/* Per-section toggles */}
      <div className="mt-5 space-y-0.5">
        <ToggleRow label={sys.heading} on={settings.global} onToggle={toggleGlobal} bold />
        <div className="my-1 border-t border-border" />
        {NOTIF_SECTIONS.map((s) => (
          <ToggleRow
            key={s}
            label={sectionLabels[s]}
            on={settings.global && settings.sections[s]}
            disabled={!settings.global}
            onToggle={() => toggleSection(s)}
          />
        ))}
      </div>

      {/* Daily reminder times */}
      <div className="mt-6">
        <p className="text-sm font-semibold">{sys.timesHeading}</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {TIME_FIELDS.map((f) => (
            <label key={f.key} className="flex items-center justify-between gap-2 rounded-lg border border-border px-3 py-2">
              <span className="text-sm">{sys[f.labelKey]}</span>
              <input
                type="time"
                value={times[f.key]}
                onChange={(e) => setTime(f.key, e.target.value)}
                disabled={!settings.global}
                className="rounded-md border border-border bg-background px-2 py-1 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
              />
            </label>
          ))}
        </div>
      </div>
    </Card>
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
