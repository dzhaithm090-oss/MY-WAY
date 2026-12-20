"use client";

import { useState } from "react";
import { History as HistoryIcon, Trash2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { deleteEvent } from "@/lib/db/events";
import { useEvents, type EventFilter } from "@/hooks/useEvents";
import { getTypeMeta } from "@/lib/dashboard-meta";
import { formatLongDate, formatTimeLabel } from "@/lib/datetime";
import { toDateKey, dateFromKey } from "@/lib/dates";
import type { NavKey } from "@/lib/navigation";
import type { DomainEvent, EventModule } from "@/lib/db/types";
import { cn } from "@/lib/utils";

/** Map an event module to a `dashboard-meta` icon/tint key. */
const MODULE_META_KEY: Record<EventModule, string> = {
  planner: "planner",
  habits: "habits",
  goals: "goal",
  journal: "journal",
  focus: "focus",
  german: "german",
  dentistry: "dentistry",
  fitness: "fitness",
};

/** Modules that have a sidebar label we can reuse for the filter chips. */
const MODULE_NAV_KEY: Partial<Record<EventModule, NavKey>> = {
  planner: "planner",
  habits: "habits",
  goals: "goals",
  journal: "journal",
  german: "german",
  dentistry: "dentistry",
  fitness: "fitness",
};

export function HistoryView() {
  const { dict: t, locale } = useLanguage();
  const [filter, setFilter] = useState<EventFilter>("all");
  const events = useEvents(filter);
  const allEvents = useEvents("all");

  // Publish this module's context to the AI assistant (richer than the
  // route-derived fallback): the number of recorded activities.
  useAssistantContext({ module: "history", data: { count: allEvents?.length ?? 0 } });

  const moduleLabel = (m: EventModule): string => {
    const key = MODULE_NAV_KEY[m];
    return key ? t.nav[key] : m;
  };

  // Chips: "all" + every module that has actually produced an event.
  const presentModules = Array.from(
    new Set((allEvents ?? []).map((e) => e.module)),
  );

  // Group the (already newest-first) events by calendar day.
  const groups: { key: string; items: DomainEvent[] }[] = [];
  const byKey = new Map<string, DomainEvent[]>();
  for (const e of events ?? []) {
    const k = toDateKey(new Date(e.createdAt));
    let bucket = byKey.get(k);
    if (!bucket) {
      bucket = [];
      byKey.set(k, bucket);
      groups.push({ key: k, items: bucket });
    }
    bucket.push(e);
  }

  return (
    <Container className="max-w-3xl space-y-6 py-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t.history.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t.history.subtitle}</p>
      </div>

      {/* Module filter */}
      <div className="flex flex-wrap gap-2">
        <FilterChip
          label={t.history.all}
          active={filter === "all"}
          onClick={() => setFilter("all")}
        />
        {presentModules.map((m) => (
          <FilterChip
            key={m}
            label={moduleLabel(m)}
            active={filter === m}
            onClick={() => setFilter(m)}
          />
        ))}
      </div>

      {/* Empty state */}
      {events && events.length === 0 && (
        <Card className="flex flex-col items-center p-10 text-center">
          <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
            <HistoryIcon className="size-6" strokeWidth={1.5} />
          </span>
          <h2 className="mt-4 font-semibold">{t.history.emptyTitle}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{t.history.emptyDesc}</p>
        </Card>
      )}

      {/* Timeline grouped by day */}
      <div className="space-y-6">
        {groups.map((group) => (
          <section key={group.key}>
            <h2 className="mb-2 text-xs font-medium text-muted-foreground">
              {formatLongDate(dateFromKey(group.key), locale)}
            </h2>
            <Card className="divide-y divide-border p-0">
              {group.items.map((event) => {
                const meta = getTypeMeta(MODULE_META_KEY[event.module]);
                const Icon = meta.icon;
                return (
                  <div key={event.id} className="group flex items-center gap-3 p-4">
                    <span
                      className={cn(
                        "flex size-9 shrink-0 items-center justify-center rounded-lg",
                        meta.tint,
                      )}
                    >
                      <Icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">
                        {t.history.events[event.type]}
                      </p>
                      {event.title && (
                        <p className="truncate text-sm text-muted-foreground">
                          {event.title}
                        </p>
                      )}
                    </div>
                    <time className="shrink-0 text-xs text-muted-foreground">
                      {formatTimeLabel(new Date(event.createdAt), locale)}
                    </time>
                    <button
                      type="button"
                      aria-label={t.history.delete}
                      title={t.history.delete}
                      onClick={() => {
                        if (window.confirm(t.history.confirmDelete)) {
                          void deleteEvent(event.id);
                        }
                      }}
                      className="flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-red-500/10 hover:text-red-600 focus-visible:opacity-100 dark:hover:text-red-400 sm:opacity-0 sm:group-hover:opacity-100"
                    >
                      <Trash2 className="size-4" strokeWidth={1.75} />
                    </button>
                  </div>
                );
              })}
            </Card>
          </section>
        ))}
      </div>
    </Container>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border text-foreground/80 hover:bg-muted",
      )}
    >
      {label}
    </button>
  );
}
