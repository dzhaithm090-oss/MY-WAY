"use client";

import { useMemo, useState } from "react";
import { Search, Star, ArrowLeft, BookOpen } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { useExplainLocale } from "@/components/providers/ExplanationLanguageProvider";
import { useLocalSet } from "@/hooks/useLocalSet";
import { entryMatches, triText, type AcademyModule as Mod, type Entry } from "@/lib/dental/academy/types";

const UI = {
  all: { fr: "Tout", ar: "الكل", en: "All" },
  favorites: { fr: "Favoris", ar: "المفضّلة", en: "Favorites" },
  search: { fr: "Rechercher…", ar: "بحث…", en: "Search…" },
  none: { fr: "Aucun résultat.", ar: "لا نتائج.", en: "No results." },
  references: { fr: "Références", ar: "المراجع", en: "References" },
  back: { fr: "Retour", ar: "رجوع", en: "Back" },
};

/** Generic list + detail renderer shared by most academy modules. */
export function AcademyModule({ mod }: { mod: Mod }) {
  const { explainLocale: locale } = useExplainLocale();
  const tr = (t: { fr: string; ar: string; en: string }) => triText(t, locale);
  const favs = useLocalSet(`mavie.dental.fav.${mod.key}`);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string>("all");
  const [open, setOpen] = useState<Entry | null>(null);

  const list = useMemo(
    () =>
      mod.entries
        .filter((e) => (group === "all" ? true : group === "fav" ? favs.set.has(e.id) : e.group === group))
        .filter((e) => entryMatches(e, query, locale)),
    [mod.entries, group, favs.set, query, locale],
  );

  if (open) {
    return <EntryDetail entry={open} tr={tr} isFav={favs.has(open.id)} onFav={() => favs.toggle(open.id)} onBack={() => setOpen(null)} />;
  }

  return (
    <div className="space-y-4">
      {mod.blurb && <p className="text-sm text-muted-foreground">{tr(mod.blurb)}</p>}

      <div className="relative">
        <Search className="pointer-events-none absolute inset-y-0 start-3 my-auto size-4 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={tr(UI.search)}
          className="h-10 w-full rounded-lg border border-border bg-background ps-9 pe-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      {(mod.groups?.length || favs.set.size > 0) && (
        <div className="flex flex-wrap gap-1.5">
          <Chip active={group === "all"} onClick={() => setGroup("all")} label={tr(UI.all)} />
          <Chip active={group === "fav"} onClick={() => setGroup("fav")} label={`${tr(UI.favorites)} (${favs.set.size})`} />
          {mod.groups?.map((g) => (
            <Chip key={g.key} active={group === g.key} onClick={() => setGroup(g.key)} label={tr(g.label)} />
          ))}
        </div>
      )}

      {list.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">{tr(UI.none)}</p>
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2">
          {list.map((e) => (
            <li key={e.id}>
              <Card className="flex items-start gap-3 p-3">
                <button type="button" onClick={() => setOpen(e)} className="min-w-0 flex-1 text-start" title={tr(e.title)}>
                  <p className="text-sm font-medium leading-snug">{tr(e.title)}</p>
                  {e.subtitle && <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{tr(e.subtitle)}</p>}
                  {e.tags && e.tags.length > 0 && (
                    <span className="mt-1 flex flex-wrap gap-1">
                      {e.tags.map((tg, i) => (
                        <span key={i} className="rounded-full bg-sky-500/10 px-2 py-0.5 text-[10px] text-sky-700 dark:text-sky-300">
                          {tr(tg)}
                        </span>
                      ))}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => favs.toggle(e.id)}
                  aria-label={tr(UI.favorites)}
                  className="shrink-0 rounded p-1 text-muted-foreground hover:bg-muted"
                >
                  <Star className={cn("size-4", favs.has(e.id) && "fill-amber-400 text-amber-500")} strokeWidth={2} />
                </button>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function EntryDetail({
  entry,
  tr,
  isFav,
  onFav,
  onBack,
}: {
  entry: Entry;
  tr: (t: { fr: string; ar: string; en: string }) => string;
  isFav: boolean;
  onFav: () => void;
  onBack: () => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2">
        <button type="button" onClick={onBack} className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted hover:text-foreground">
          <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={2} />
        </button>
        <div className="min-w-0 flex-1">
          <h2 className="flex items-center gap-2 text-lg font-semibold leading-tight">
            <BookOpen className="size-5 shrink-0 text-sky-500" strokeWidth={1.75} />
            {tr(entry.title)}
          </h2>
          {entry.subtitle && <p className="mt-1 text-sm text-muted-foreground">{tr(entry.subtitle)}</p>}
        </div>
        <button type="button" onClick={onFav} aria-label="favorite" className="shrink-0 rounded p-1.5 text-muted-foreground hover:bg-muted">
          <Star className={cn("size-5", isFav && "fill-amber-400 text-amber-500")} strokeWidth={2} />
        </button>
      </div>

      {entry.blocks.map((b, i) => (
        <Card key={i} className="p-4">
          <h3 className="text-sm font-semibold text-sky-700 dark:text-sky-300">{tr(b.heading)}</h3>
          {b.body && <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">{tr(b.body)}</p>}
          {b.bullets && b.bullets.length > 0 && (
            <ul className={cn("mt-2 space-y-1 ps-5 text-sm text-foreground/90", b.ordered ? "list-decimal" : "list-disc")}>
              {b.bullets.map((bu, j) => (
                <li key={j}>{tr(bu)}</li>
              ))}
            </ul>
          )}
        </Card>
      ))}

      {entry.references && entry.references.length > 0 && (
        <Card className="p-4">
          <h3 className="text-sm font-semibold text-muted-foreground">{tr(UI.references)}</h3>
          <ul className="mt-1.5 list-disc space-y-1 ps-5 text-xs text-muted-foreground">
            {entry.references.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}

function Chip({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
        active ? "border-sky-500 bg-sky-500 text-white" : "border-border text-muted-foreground hover:bg-muted",
      )}
    >
      {label}
    </button>
  );
}
