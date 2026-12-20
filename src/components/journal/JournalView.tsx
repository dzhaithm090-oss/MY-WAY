"use client";

import { useState } from "react";
import { Search, Trash2, NotebookPen, Angry, Frown, Meh, Smile, Laugh, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useNow, formatDayLabel } from "@/lib/datetime";
import { toDateKey, dateFromKey } from "@/lib/dates";
import { useJournalEntries } from "@/hooks/useJournal";
import {
  createJournalEntry,
  deleteJournalEntry,
} from "@/lib/repositories/journalRepository";
import type { Mood } from "@/lib/db/types";
import { cn } from "@/lib/utils";

const MOODS: { value: Mood; icon: LucideIcon; tint: string }[] = [
  { value: 1, icon: Angry, tint: "text-rose-500" },
  { value: 2, icon: Frown, tint: "text-orange-500" },
  { value: 3, icon: Meh, tint: "text-amber-500" },
  { value: 4, icon: Smile, tint: "text-lime-600 dark:text-lime-400" },
  { value: 5, icon: Laugh, tint: "text-emerald-600 dark:text-emerald-400" },
];

export function JournalView() {
  const { dict: t, locale } = useLanguage();
  const now = useNow();

  const [query, setQuery] = useState("");
  const entries = useJournalEntries(query);

  const [mood, setMood] = useState<Mood>(3);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const moodLabel = (m: Mood) => t.journal[`mood${m}` as const];

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim() || !now) return;
    await createJournalEntry({ date: toDateKey(now), body, mood, title });
    setTitle("");
    setBody("");
    setMood(3);
  };

  return (
    <Container className="max-w-3xl space-y-6 py-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t.journal.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t.journal.subtitle}</p>
      </div>

      {/* Composer */}
      <Card className="p-5">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <span className="text-xs font-medium text-muted-foreground">{t.journal.moodLabel}</span>
            <div className="mt-2 flex items-center gap-2">
              {MOODS.map(({ value, icon: Icon, tint }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setMood(value)}
                  aria-label={moodLabel(value)}
                  aria-pressed={mood === value}
                  title={moodLabel(value)}
                  className={cn(
                    "flex size-11 items-center justify-center rounded-xl border transition-colors",
                    mood === value ? "border-accent bg-accent/10" : "border-border hover:bg-muted",
                  )}
                >
                  <Icon className={cn("size-6", tint)} strokeWidth={1.75} />
                </button>
              ))}
            </div>
          </div>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.journal.titlePlaceholder}
            className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={t.journal.bodyPlaceholder}
            rows={4}
            className="w-full resize-y rounded-lg border border-border bg-background p-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
          <div className="flex justify-end">
            <Button type="submit" disabled={!body.trim()}>
              {t.journal.save}
            </Button>
          </div>
        </form>
      </Card>

      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute inset-y-0 start-3 my-auto size-4 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.journal.searchPlaceholder}
          aria-label={t.journal.searchPlaceholder}
          className="h-10 w-full rounded-lg border border-border bg-card ps-9 pe-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      {/* Entries */}
      {entries && entries.length === 0 && (
        <Card className="flex flex-col items-center p-10 text-center">
          <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
            <NotebookPen className="size-6" strokeWidth={1.5} />
          </span>
          <h2 className="mt-4 font-semibold">
            {query ? t.journal.searchPlaceholder : t.journal.emptyTitle}
          </h2>
          {!query && <p className="mt-1 text-sm text-muted-foreground">{t.journal.emptyDesc}</p>}
        </Card>
      )}

      <div className="space-y-3">
        {entries?.map((entry) => {
          const moodMeta = MOODS.find((m) => m.value === entry.mood) ?? MOODS[2];
          const MoodIcon = moodMeta.icon;
          return (
            <Card key={entry.id} className="p-5">
              <div className="flex items-start gap-3">
                <MoodIcon className={cn("size-6 shrink-0", moodMeta.tint)} strokeWidth={1.75} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      {formatDayLabel(dateFromKey(entry.date), locale)}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteJournalEntry(entry.id)}
                      aria-label={t.common.delete}
                      title={t.common.delete}
                      className="rounded-md p-1 text-muted-foreground hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                  {entry.title && <h3 className="mt-1 font-semibold">{entry.title}</h3>}
                  <p className="mt-1 whitespace-pre-wrap text-sm text-foreground/90">{entry.body}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </Container>
  );
}
