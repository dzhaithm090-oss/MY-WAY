"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Lightbulb, Shuffle, Star, Search } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useExplainLocale } from "@/components/providers/ExplanationLanguageProvider";
import {
  DENTAL_FACTS,
  FACT_CATEGORIES,
  FACT_UI,
  CATEGORY_LABELS,
  triText,
  pickRandomIndex,
  factMatches,
  type FactCategory,
} from "@/lib/dental/facts";

const FAV_KEY = "mavie.dental.factFavs";

/** Persistent favorites (localStorage, same pattern as other app preferences). */
function useFactFavorites() {
  const [favs, setFavs] = useState<Set<string>>(new Set());
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration
      setFavs(new Set(JSON.parse(localStorage.getItem(FAV_KEY) ?? "[]")));
    } catch {
      /* ignore */
    }
  }, []);
  const toggle = useCallback((id: string) => {
    setFavs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem(FAV_KEY, JSON.stringify([...next]));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);
  return { favs, toggle };
}

export function DentalFacts() {
  const { explainLocale: locale } = useExplainLocale();
  const tr = useCallback((t: { fr: string; ar: string; en: string }) => triText(t, locale), [locale]);
  const { favs, toggle } = useFactFavorites();

  const [idx, setIdx] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));
  const [cat, setCat] = useState<FactCategory | "all" | "fav">("all");
  const [query, setQuery] = useState("");

  const featured = DENTAL_FACTS[idx];

  const another = () => {
    const next = pickRandomIndex(DENTAL_FACTS.length, seen);
    setSeen((s) => {
      const n = new Set(s);
      if (n.size >= DENTAL_FACTS.length) n.clear();
      n.add(next);
      return n;
    });
    setIdx(next);
  };

  const list = useMemo(
    () =>
      DENTAL_FACTS.filter((f) => (cat === "all" ? true : cat === "fav" ? favs.has(f.id) : f.category === cat)).filter((f) =>
        factMatches(f, query, locale),
      ),
    [cat, favs, query, locale],
  );

  return (
    <div className="space-y-5">
      {/* Featured "Did you know?" card */}
      <Card className="relative overflow-hidden border-sky-500/30 bg-sky-500/5 p-5">
        <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400">
          <Lightbulb className="size-5" strokeWidth={2} />
          <span className="text-sm font-semibold">{tr(FACT_UI.title)}</span>
          <span className="ms-auto rounded-full bg-sky-500/10 px-2 py-0.5 text-[11px] font-medium text-sky-700 dark:text-sky-300">
            {tr(CATEGORY_LABELS[featured.category])}
          </span>
        </div>
        <h3 className="mt-3 text-base font-semibold leading-snug">{tr(featured.title)}</h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/90">{tr(featured.body)}</p>
        {featured.reference && (
          <p className="mt-2 text-xs text-muted-foreground">
            {tr(FACT_UI.reference)}: {featured.reference}
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <Button size="sm" onClick={another} className="gap-1.5">
            <Shuffle className="size-4" strokeWidth={2} /> {tr(FACT_UI.another)}
          </Button>
          <Button size="sm" variant="outline" onClick={() => toggle(featured.id)} className="gap-1.5">
            <Star className={cn("size-4", favs.has(featured.id) && "fill-amber-400 text-amber-500")} strokeWidth={2} />
            {favs.has(featured.id) ? tr(FACT_UI.saved) : tr(FACT_UI.save)}
          </Button>
        </div>
      </Card>

      {/* Search + category filters */}
      <div className="relative">
        <Search className="pointer-events-none absolute inset-y-0 start-3 my-auto size-4 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={tr(FACT_UI.search)}
          className="h-10 w-full rounded-lg border border-border bg-background ps-9 pe-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>
      <div className="flex flex-wrap gap-1.5">
        <Chip active={cat === "all"} onClick={() => setCat("all")} label={tr(FACT_UI.all)} />
        <Chip active={cat === "fav"} onClick={() => setCat("fav")} label={`${tr(FACT_UI.favoritesOnly)} (${favs.size})`} />
        {FACT_CATEGORIES.map((c) => (
          <Chip key={c} active={cat === c} onClick={() => setCat(c)} label={tr(CATEGORY_LABELS[c])} />
        ))}
      </div>

      {/* Fact list */}
      {list.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">{tr(FACT_UI.none)}</p>
      ) : (
        <ul className="space-y-2">
          {list.map((f) => (
            <li key={f.id}>
              <Card className="flex items-start gap-3 p-3">
                <button
                  type="button"
                  onClick={() => setIdx(DENTAL_FACTS.indexOf(f))}
                  className="min-w-0 flex-1 text-start"
                  title={tr(f.title)}
                >
                  <p className="text-sm font-medium leading-snug">{tr(f.title)}</p>
                  <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{tr(f.body)}</p>
                  <span className="mt-1 inline-block text-[11px] text-sky-600 dark:text-sky-400">{tr(CATEGORY_LABELS[f.category])}</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggle(f.id)}
                  aria-label={tr(FACT_UI.save)}
                  className="shrink-0 rounded p-1 text-muted-foreground hover:bg-muted"
                >
                  <Star className={cn("size-4", favs.has(f.id) && "fill-amber-400 text-amber-500")} strokeWidth={2} />
                </button>
              </Card>
            </li>
          ))}
        </ul>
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
