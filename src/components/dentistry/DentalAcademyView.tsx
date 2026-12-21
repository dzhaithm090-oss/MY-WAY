"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Star,
  ArrowLeft,
  Clock,
  Sparkles,
  Trash2,
  RefreshCw,
  X,
  FileText,
  ExternalLink,
  Pencil,
  Brain,
  RotateCcw,
  Lightbulb,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import {
  useDentalItems,
  useDentalFavorites,
  useDentalSearch,
  useDentalRecent,
  useDentalContinue,
  useDentalCounts,
  useDentalReviews,
} from "@/hooks/useDental";
import { rateCard, revisionStats, dueCardIds, type CardRating } from "@/lib/repositories/dentalReviewRepository";
import { useNow } from "@/lib/datetime";
import { toDateKey } from "@/lib/dates";
import {
  addItem,
  updateItem,
  deleteItem,
  toggleFavorite,
  touchItem,
  readDentalFile,
  FileTooLargeError,
  FileTypeError,
} from "@/lib/repositories/dentalRepository";
import { DENTAL_SECTIONS, DENTAL_CATEGORIES, sectionConfig } from "@/lib/dental/config";
import type { DentalCategory, DentalFile, DentalItem, DentalSection } from "@/lib/db/types";
import { cn } from "@/lib/utils";
import { DentalFacts } from "./DentalFacts";
import { factOfTheDay, triText, FACT_UI, CATEGORY_LABELS, DENTAL_FACTS } from "@/lib/dental/facts";
import { AcademyModule } from "./AcademyModule";
import { ClinicalCases, ExamPrep } from "./ClinicalCasesExam";
import { DentalDocuments } from "./DentalDocuments";
import { ACADEMY_MODULES, type AcademyKey } from "@/lib/dental/academy";
import type { Tri } from "@/lib/dental/academy/types";
import {
  GraduationCap,
  Stethoscope,
  ClipboardList,
  ClipboardCheck,
  Pill,
  Wrench,
  Layers,
  ScanLine,
  Library as LibraryIcon,
  Award,
} from "lucide-react";

type View =
  | { type: "home" }
  | { type: "section"; section: DentalSection }
  | { type: "favorites" }
  | { type: "facts" }
  | { type: "academy"; module: AcademyKey }
  | { type: "cases" }
  | { type: "exam" }
  | { type: "documents" }
  | { type: "search" };

/** Academy library entries shown on the home grid (title + icon + target view). */
const ACADEMY_NAV: { view: View; name: Tri; Icon: typeof GraduationCap }[] = [
  { view: { type: "academy", module: "specialties" }, name: ACADEMY_MODULES.specialties.name, Icon: GraduationCap },
  { view: { type: "cases" }, name: { fr: "Cas cliniques", ar: "حالات سريرية", en: "Clinical cases" }, Icon: Stethoscope },
  { view: { type: "academy", module: "protocols" }, name: ACADEMY_MODULES.protocols.name, Icon: ClipboardList },
  { view: { type: "academy", module: "pharmacology" }, name: ACADEMY_MODULES.pharmacology.name, Icon: Pill },
  { view: { type: "academy", module: "instruments" }, name: ACADEMY_MODULES.instruments.name, Icon: Wrench },
  { view: { type: "academy", module: "materials" }, name: ACADEMY_MODULES.materials.name, Icon: Layers },
  { view: { type: "documents" }, name: { fr: "Documents médicaux", ar: "وثائق طبية", en: "Medical documents" }, Icon: FileText },
  { view: { type: "academy", module: "radiology" }, name: ACADEMY_MODULES.radiology.name, Icon: ScanLine },
  { view: { type: "exam" }, name: { fr: "Préparation examens", ar: "تحضير الامتحانات", en: "Exam prep" }, Icon: ClipboardCheck },
  { view: { type: "academy", module: "library" }, name: ACADEMY_MODULES.library.name, Icon: LibraryIcon },
  { view: { type: "academy", module: "formations" }, name: ACADEMY_MODULES.formations.name, Icon: Award },
];

const ACADEMY_TITLES: Record<string, Tri> = {
  cases: { fr: "Cas cliniques", ar: "حالات سريرية", en: "Clinical cases" },
  exam: { fr: "Préparation examens", ar: "تحضير الامتحانات", en: "Exam prep" },
  documents: { fr: "Documents médicaux", ar: "وثائق طبية", en: "Medical documents" },
};

interface Draft {
  id?: string;
  section: DentalSection;
  title: string;
  category: DentalCategory | "";
  fields: Record<string, string>;
  files: DentalFile[];
  links: string[];
  favorite: boolean;
}

const isImage = (mime: string) => mime.startsWith("image/");
const isVideo = (mime: string) => mime.startsWith("video/");

function draftFromItem(item: DentalItem): Draft {
  return {
    id: item.id,
    section: item.section,
    title: item.title,
    category: item.category ?? "",
    fields: { ...item.fields },
    files: [...item.files],
    links: item.links.length ? [...item.links] : [],
    favorite: item.favorite,
  };
}

function emptyDraft(section: DentalSection): Draft {
  return { section, title: "", category: "", fields: {}, files: [], links: [], favorite: false };
}

export function DentalAcademyView() {
  const { dict, locale } = useLanguage();
  const d = dict.dental;
  const [view, setView] = useState<View>({ type: "home" });
  const [query, setQuery] = useState("");
  const [editor, setEditor] = useState<Draft | null>(null);

  useAssistantContext({ module: "dentistry", data: { view: view.type } });

  const counts = useDentalCounts();

  async function openItem(item: DentalItem) {
    await touchItem(item.id);
    setEditor(draftFromItem(item));
  }

  return (
    <Container className="max-w-5xl space-y-6 py-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {view.type !== "home" && (
            <button
              type="button"
              onClick={() => setView({ type: "home" })}
              aria-label={d.backToAcademy}
              className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={2} />
            </button>
          )}
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              {view.type === "section"
                ? d.sections[view.section]
                : view.type === "favorites"
                  ? d.sections.favorites
                  : view.type === "facts"
                    ? triText(FACT_UI.title, locale)
                    : view.type === "academy"
                      ? triText(ACADEMY_MODULES[view.module].name, locale)
                      : view.type === "cases" || view.type === "exam" || view.type === "documents"
                        ? triText(ACADEMY_TITLES[view.type], locale)
                        : view.type === "search"
                          ? d.smartSearch
                          : d.title}
            </h1>
            {view.type === "home" && <p className="mt-1 text-sm text-muted-foreground">{d.subtitle}</p>}
          </div>
        </div>
        <Button
          onClick={() =>
            setEditor(emptyDraft(view.type === "section" ? view.section : "lessons"))
          }
          className="gap-1.5"
        >
          <Plus className="size-4" strokeWidth={2.2} />
          {d.addButton}
        </Button>
      </div>

      {/* Search bar — always available */}
      <div className="relative">
        <Search className="pointer-events-none absolute inset-y-0 start-3 my-auto size-4 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setView(e.target.value.trim() ? { type: "search" } : { type: "home" });
          }}
          placeholder={d.searchPlaceholder}
          className="h-11 w-full rounded-xl border border-border bg-background ps-9 pe-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      {view.type === "home" && <HomeView counts={counts} onOpenSection={(s) => setView(s)} onOpenItem={openItem} />}
      {view.type === "search" && <SearchResults query={query} onOpenItem={openItem} />}
      {view.type === "favorites" && <FavoritesList onOpenItem={openItem} />}
      {view.type === "section" && <SectionList section={view.section} onOpenItem={openItem} />}
      {view.type === "facts" && <DentalFacts />}
      {view.type === "academy" && <AcademyModule mod={ACADEMY_MODULES[view.module]} />}
      {view.type === "cases" && <ClinicalCases />}
      {view.type === "exam" && <ExamPrep />}
      {view.type === "documents" && <DentalDocuments />}

      {editor && <ItemEditor initial={editor} onClose={() => setEditor(null)} />}
    </Container>
  );
}

/* ------------------------------- Home ---------------------------------- */

function HomeView({
  counts,
  onOpenSection,
  onOpenItem,
}: {
  counts: Record<string, number> | undefined;
  onOpenSection: (v: View) => void;
  onOpenItem: (item: DentalItem) => void;
}) {
  const { dict, locale } = useLanguage();
  const d = dict.dental;
  const cont = useDentalContinue(3);
  const recent = useDentalRecent(6);
  const now = useNow();
  const fact = factOfTheDay(toDateKey(now ?? new Date()));

  return (
    <div className="space-y-6">
      {/* Fact of the day */}
      <button
        type="button"
        onClick={() => onOpenSection({ type: "facts" })}
        className="block w-full rounded-xl border border-sky-500/30 bg-sky-500/5 p-4 text-start transition-colors hover:bg-sky-500/10"
      >
        <span className="flex items-center gap-2 text-sky-600 dark:text-sky-400">
          <Lightbulb className="size-4" strokeWidth={2} />
          <span className="text-xs font-semibold">{triText(FACT_UI.factOfDay, locale)}</span>
          <span className="ms-auto text-[11px] text-sky-700/80 dark:text-sky-300/80">{triText(CATEGORY_LABELS[fact.category], locale)}</span>
        </span>
        <p className="mt-1.5 text-sm font-medium leading-snug">{triText(fact.title, locale)}</p>
        <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{triText(fact.body, locale)}</p>
      </button>

      {/* Continue learning */}
      {cont && cont.length > 0 && (
        <section className="space-y-2">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <Clock className="size-4" strokeWidth={2} /> {d.continueLearning}
          </h2>
          <div className="grid gap-2 sm:grid-cols-3">
            {cont.map((it) => (
              <CompactItem key={it.id} item={it} onOpen={onOpenItem} />
            ))}
          </div>
        </section>
      )}

      {/* Recently added */}
      {recent && recent.length > 0 && (
        <section className="space-y-2">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <Sparkles className="size-4" strokeWidth={2} /> {d.recentlyAdded}
          </h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {recent.map((it) => (
              <CompactItem key={it.id} item={it} showSection onOpen={onOpenItem} />
            ))}
          </div>
        </section>
      )}

      {/* Section grid */}
      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-muted-foreground">{d.sectionsHeading}</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {DENTAL_SECTIONS.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => onOpenSection({ type: "section", section: s.key })}
                className="group flex flex-col items-start gap-2 rounded-xl border border-border bg-card p-4 text-start transition-colors hover:border-accent hover:bg-accent/5"
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-accent/10 text-accent-foreground">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <span className="text-sm font-medium leading-tight">{d.sections[s.key]}</span>
                <span className="text-xs text-muted-foreground">{counts?.[s.key] ?? 0}</span>
              </button>
            );
          })}
          {/* Favorites card */}
          <button
            type="button"
            onClick={() => onOpenSection({ type: "favorites" })}
            className="group flex flex-col items-start gap-2 rounded-xl border border-border bg-card p-4 text-start transition-colors hover:border-amber-400 hover:bg-amber-400/5"
          >
            <span className="flex size-10 items-center justify-center rounded-lg bg-amber-400/15 text-amber-500">
              <Star className="size-5" strokeWidth={1.75} />
            </span>
            <span className="text-sm font-medium leading-tight">{d.sections.favorites}</span>
            <span className="text-xs text-muted-foreground">{counts?.favorites ?? 0}</span>
          </button>
          {/* Did you know? */}
          <button
            type="button"
            onClick={() => onOpenSection({ type: "facts" })}
            className="group flex flex-col items-start gap-2 rounded-xl border border-border bg-card p-4 text-start transition-colors hover:border-sky-400 hover:bg-sky-400/5"
          >
            <span className="flex size-10 items-center justify-center rounded-lg bg-sky-400/15 text-sky-500">
              <Lightbulb className="size-5" strokeWidth={1.75} />
            </span>
            <span className="text-sm font-medium leading-tight">{triText(FACT_UI.title, locale)}</span>
            <span className="text-xs text-muted-foreground">{DENTAL_FACTS.length}</span>
          </button>
        </div>
      </section>

      {/* Academy library */}
      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-muted-foreground">
          {triText({ fr: "Académie dentaire", ar: "الأكاديمية السنّية", en: "Dental academy" }, locale)}
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {ACADEMY_NAV.map((a, i) => {
            const Icon = a.Icon;
            return (
              <button
                key={i}
                type="button"
                onClick={() => onOpenSection(a.view)}
                className="group flex flex-col items-start gap-2 rounded-xl border border-border bg-card p-4 text-start transition-colors hover:border-sky-400 hover:bg-sky-400/5"
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <span className="text-sm font-medium leading-tight">{triText(a.name, locale)}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/* ----------------------------- Item lists ------------------------------ */

function SectionList({ section, onOpenItem }: { section: DentalSection; onOpenItem: (i: DentalItem) => void }) {
  const items = useDentalItems(section);
  if (section === "flashcards") return <FlashcardsSection items={items} onOpenItem={onOpenItem} />;
  return <ItemGrid items={items} onOpenItem={onOpenItem} />;
}

/* ------------------------- Flashcards & revision ------------------------ */

function FlashcardsSection({
  items,
  onOpenItem,
}: {
  items: DentalItem[] | undefined;
  onOpenItem: (i: DentalItem) => void;
}) {
  const { dict } = useLanguage();
  const r = dict.dental.revision;
  const reviews = useDentalReviews();
  const now = useNow();
  const todayKey = now ? toDateKey(now) : null;
  const [running, setRunning] = useState(false);

  if (!items || !reviews || !todayKey) return <p className="py-8 text-center text-sm text-muted-foreground">…</p>;

  const ids = items.map((i) => i.id);
  const stats = revisionStats(ids, reviews, todayKey);
  const queue = dueCardIds(ids, reviews, todayKey);

  return (
    <div className="space-y-4">
      {items.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted-foreground">{r.noCards}</p>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            <RevStat value={stats.due} label={r.due} />
            <RevStat value={stats.newCards} label={r.newCards} />
            <RevStat value={stats.weak} label={r.weak} tone="warn" />
            <RevStat value={stats.reviewedToday} label={r.reviewedToday} tone="good" />
            <RevStat value={stats.total} label={dict.dental.sections.flashcards} />
          </div>
          <Button onClick={() => setRunning(true)} disabled={queue.length === 0} className="w-full gap-2">
            <Brain className="size-4" strokeWidth={2} />
            {queue.length > 0 ? `${r.start} · ${queue.length}` : r.allDone}
          </Button>
          <ItemGrid items={items} onOpenItem={onOpenItem} />
        </>
      )}

      {running && todayKey && (
        <RevisionRunner items={items} queue={queue} todayKey={todayKey} onClose={() => setRunning(false)} />
      )}
    </div>
  );
}

function RevStat({ value, label, tone }: { value: number; label: string; tone?: "warn" | "good" }) {
  return (
    <div className="rounded-xl border border-border bg-card p-2.5 text-center">
      <p className={cn("text-lg font-semibold", tone === "warn" && "text-amber-600 dark:text-amber-400", tone === "good" && "text-emerald-600 dark:text-emerald-400")}>
        {value}
      </p>
      <p className="mt-0.5 text-[10px] leading-tight text-muted-foreground">{label}</p>
    </div>
  );
}

function RevisionRunner({
  items,
  queue,
  todayKey,
  onClose,
}: {
  items: DentalItem[];
  queue: string[];
  todayKey: string;
  onClose: () => void;
}) {
  const { dict } = useLanguage();
  const r = dict.dental.revision;
  const d = dict.dental;
  const byId = new Map(items.map((i) => [i.id, i]));
  // A local working queue so ratings advance without waiting on the live query.
  const [pending, setPending] = useState<string[]>(queue);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(0);
  const total = queue.length;

  const currentId = pending[0];
  const card = currentId ? byId.get(currentId) : undefined;

  async function rate(rating: CardRating) {
    if (!currentId) return;
    await rateCard(currentId, rating, todayKey);
    // "again" keeps the card for later in the session; others remove it.
    setPending((p) => (rating === "again" ? [...p.slice(1), currentId] : p.slice(1)));
    setRevealed(false);
    if (rating !== "again") setDone((n) => n + 1);
  }

  const finished = !card;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div
        className="flex h-[85vh] w-full max-w-lg flex-col rounded-t-2xl bg-card sm:h-auto sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border p-4">
          <span className="text-sm font-medium text-muted-foreground">
            {r.progress.replace("{done}", String(done)).replace("{total}", String(total))}
          </span>
          <button type="button" onClick={onClose} aria-label={d.cancel} className="rounded-md p-1 hover:bg-muted">
            <X className="size-5" strokeWidth={2} />
          </button>
        </div>

        {finished ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <RotateCcw className="size-8 text-emerald-500" strokeWidth={1.5} />
            <p className="text-sm font-medium">{r.allDone}</p>
            <Button onClick={onClose} variant="outline">{d.backToAcademy}</Button>
          </div>
        ) : (
          <>
            <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-5">
              <div>
                <p className="text-xs font-semibold text-muted-foreground">{d.fields.question}</p>
                <p className="mt-1 whitespace-pre-wrap text-lg font-medium">{card.fields.question || card.title || d.untitled}</p>
              </div>
              {card.files.filter((f) => isImage(f.mimeType)).map((f) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={f.id} src={f.dataUrl} alt={card.title} className="max-h-48 w-full rounded-lg object-contain" />
              ))}
              {revealed && (
                <div className="border-t border-border pt-4">
                  <p className="text-xs font-semibold text-muted-foreground">{d.fields.answer}</p>
                  <p className="mt-1 whitespace-pre-wrap text-base">{card.fields.answer || "—"}</p>
                </div>
              )}
            </div>

            <div className="border-t border-border p-4">
              {!revealed ? (
                <Button onClick={() => setRevealed(true)} className="w-full">{r.showAnswer}</Button>
              ) : (
                <div className="grid grid-cols-4 gap-2">
                  <button type="button" onClick={() => void rate("again")} className="rounded-lg border border-rose-300 py-2.5 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:border-rose-900 dark:hover:bg-rose-950">{r.again}</button>
                  <button type="button" onClick={() => void rate("hard")} className="rounded-lg border border-amber-300 py-2.5 text-xs font-medium text-amber-600 hover:bg-amber-50 dark:border-amber-900 dark:hover:bg-amber-950">{r.hard}</button>
                  <button type="button" onClick={() => void rate("good")} className="rounded-lg border border-sky-300 py-2.5 text-xs font-medium text-sky-600 hover:bg-sky-50 dark:border-sky-900 dark:hover:bg-sky-950">{r.good}</button>
                  <button type="button" onClick={() => void rate("easy")} className="rounded-lg border border-emerald-300 py-2.5 text-xs font-medium text-emerald-600 hover:bg-emerald-50 dark:border-emerald-900 dark:hover:bg-emerald-950">{r.easy}</button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function FavoritesList({ onOpenItem }: { onOpenItem: (i: DentalItem) => void }) {
  const items = useDentalFavorites();
  return <ItemGrid items={items} showSection onOpenItem={onOpenItem} />;
}

function SearchResults({ query, onOpenItem }: { query: string; onOpenItem: (i: DentalItem) => void }) {
  const items = useDentalSearch(query);
  return <ItemGrid items={items} showSection onOpenItem={onOpenItem} />;
}

function ItemGrid({
  items,
  showSection,
  onOpenItem,
}: {
  items: DentalItem[] | undefined;
  showSection?: boolean;
  onOpenItem: (i: DentalItem) => void;
}) {
  const { dict } = useLanguage();
  const d = dict.dental;
  if (!items) return <p className="py-8 text-center text-sm text-muted-foreground">…</p>;
  if (items.length === 0) return <p className="py-10 text-center text-sm text-muted-foreground">{d.empty}</p>;
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it) => (
        <ItemCard key={it.id} item={it} showSection={showSection} onOpen={onOpenItem} />
      ))}
    </div>
  );
}

function CompactItem({
  item,
  showSection,
  onOpen,
}: {
  item: DentalItem;
  showSection?: boolean;
  onOpen: (i: DentalItem) => void;
}) {
  const { dict } = useLanguage();
  const d = dict.dental;
  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className="flex w-full items-center gap-3 rounded-lg border border-border bg-card p-3 text-start transition-colors hover:bg-muted"
    >
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{item.title || d.untitled}</span>
        {showSection && <span className="block text-xs text-muted-foreground">{d.sections[item.section]}</span>}
      </span>
    </button>
  );
}

function ItemCard({
  item,
  showSection,
  onOpen,
}: {
  item: DentalItem;
  showSection?: boolean;
  onOpen: (i: DentalItem) => void;
}) {
  const { dict } = useLanguage();
  const d = dict.dental;
  const cfg = sectionConfig(item.section);
  const firstImage = item.files.find((f) => isImage(f.mimeType));
  const firstVideo = !firstImage ? item.files.find((f) => isVideo(f.mimeType)) : undefined;
  const snippet = Object.values(item.fields).find((v) => v.trim()) ?? "";

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <button type="button" onClick={() => onOpen(item)} className="flex flex-1 flex-col text-start">
        {firstImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={firstImage.dataUrl} alt={item.title} className="h-28 w-full object-cover" />
        ) : firstVideo ? (
          <video src={firstVideo.dataUrl} muted playsInline className="h-28 w-full bg-black object-contain" />
        ) : null}
        <div className="flex flex-1 flex-col gap-1.5 p-3">
          <div className="flex items-start justify-between gap-2">
            <span className="line-clamp-2 text-sm font-medium">{item.title || d.untitled}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {showSection && <Badge variant="outline" className="text-[10px]">{d.sections[item.section]}</Badge>}
            {item.category && (
              <Badge className="bg-accent/10 text-[10px] text-accent-foreground">{d.categories[item.category]}</Badge>
            )}
          </div>
          {snippet && <p className="line-clamp-2 text-xs text-muted-foreground">{snippet}</p>}
          <div className="mt-auto flex items-center gap-3 pt-1 text-[11px] text-muted-foreground">
            {cfg.hasFiles && item.files.length > 0 && (
              <span className="inline-flex items-center gap-1">
                <FileText className="size-3" strokeWidth={2} /> {item.files.length}
              </span>
            )}
            {item.links.length > 0 && (
              <span className="inline-flex items-center gap-1">
                <ExternalLink className="size-3" strokeWidth={2} /> {item.links.length}
              </span>
            )}
          </div>
        </div>
      </button>
      <button
        type="button"
        onClick={() => void toggleFavorite(item.id)}
        aria-label={item.favorite ? d.unfavorite : d.favorite}
        title={item.favorite ? d.unfavorite : d.favorite}
        className="absolute end-1.5 top-1.5 rounded-full bg-background/80 p-1.5 backdrop-blur transition-colors"
      >
        <Star
          className={cn("size-4", item.favorite ? "fill-amber-400 text-amber-400" : "text-muted-foreground")}
          strokeWidth={2}
        />
      </button>
    </div>
  );
}

/* ------------------------------- Editor -------------------------------- */

function ItemEditor({ initial, onClose }: { initial: Draft; onClose: () => void }) {
  const { dict } = useLanguage();
  const d = dict.dental;
  const [draft, setDraft] = useState<Draft>(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const cfg = sectionConfig(draft.section);

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setDraft((p) => ({ ...p, [key]: value }));
  const setField = (k: string, v: string) => setDraft((p) => ({ ...p, fields: { ...p.fields, [k]: v } }));

  const accept = cfg.imagesOnly
    ? "image/png,image/jpeg,image/webp,image/gif"
    : "image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm,video/quicktime,video/ogg,application/pdf,.doc,.docx,.ppt,.pptx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation";

  async function addFiles(list: FileList | null) {
    if (!list || list.length === 0) return;
    setError(null);
    setBusy(true);
    try {
      const next: DentalFile[] = [];
      for (const file of Array.from(list)) {
        try {
          next.push(await readDentalFile(file, cfg.imagesOnly));
        } catch (e) {
          setError(e instanceof FileTooLargeError ? d.fileTooLarge : e instanceof FileTypeError ? d.fileBadType : d.fileBadType);
        }
      }
      if (next.length) setDraft((p) => ({ ...p, files: [...p.files, ...next] }));
    } finally {
      setBusy(false);
    }
  }

  async function replaceFile(id: string, list: FileList | null) {
    const file = list?.[0];
    if (!file) return;
    setError(null);
    setBusy(true);
    try {
      const rec = await readDentalFile(file, cfg.imagesOnly);
      setDraft((p) => ({ ...p, files: p.files.map((f) => (f.id === id ? { ...rec, id } : f)) }));
    } catch (e) {
      setError(e instanceof FileTooLargeError ? d.fileTooLarge : d.fileBadType);
    } finally {
      setBusy(false);
    }
  }

  const removeFile = (id: string) => setDraft((p) => ({ ...p, files: p.files.filter((f) => f.id !== id) }));
  const setLink = (i: number, v: string) => setDraft((p) => ({ ...p, links: p.links.map((l, idx) => (idx === i ? v : l)) }));
  const addLink = () => setDraft((p) => ({ ...p, links: [...p.links, ""] }));
  const removeLink = (i: number) => setDraft((p) => ({ ...p, links: p.links.filter((_, idx) => idx !== i) }));

  async function save() {
    if (!draft.title.trim()) {
      setError(d.requiredTitle);
      return;
    }
    setBusy(true);
    try {
      const payload = {
        section: draft.section,
        title: draft.title,
        category: draft.category || undefined,
        fields: draft.fields,
        files: draft.files,
        links: draft.links,
        favorite: draft.favorite,
      };
      if (draft.id) await updateItem(draft.id, payload);
      else await addItem(payload);
      onClose();
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!draft.id) return;
    if (typeof window !== "undefined" && !window.confirm(d.deleteConfirm)) return;
    setBusy(true);
    try {
      await deleteItem(draft.id);
      onClose();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true">
      <div className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-card shadow-2xl sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-border p-4">
          <h2 className="text-base font-semibold">{draft.id ? d.editTitle : d.newTitle}</h2>
          <button type="button" onClick={onClose} aria-label={d.cancel} className="text-muted-foreground hover:text-foreground">
            <X className="size-5" strokeWidth={2} />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {/* Section (for new items created from the global +Add) */}
          {!draft.id && (
            <Field label={d.fieldSection}>
              <select
                value={draft.section}
                onChange={(e) => set("section", e.target.value as DentalSection)}
                className={inputCls}
              >
                {DENTAL_SECTIONS.map((s) => (
                  <option key={s.key} value={s.key}>
                    {d.sections[s.key]}
                  </option>
                ))}
              </select>
            </Field>
          )}

          <Field label={d.fieldTitle}>
            <input
              value={draft.title}
              onChange={(e) => set("title", e.target.value)}
              placeholder={d.titlePlaceholder}
              className={inputCls}
              autoFocus
            />
          </Field>

          {cfg.hasCategory && (
            <Field label={d.fieldCategory}>
              <select value={draft.category} onChange={(e) => set("category", e.target.value as DentalCategory | "")} className={inputCls}>
                <option value="">{d.categoryNone}</option>
                {DENTAL_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {d.categories[c]}
                  </option>
                ))}
              </select>
            </Field>
          )}

          {draft.section === "pharma" && (
            <p className="rounded-lg border border-amber-300 bg-amber-50 p-2.5 text-[11px] leading-relaxed text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
              {d.pharmaNote}
            </p>
          )}

          {cfg.fields.map((f) => (
            <Field key={f.key} label={d.fields[f.key as keyof typeof d.fields]}>
              {f.multiline ? (
                <textarea
                  value={draft.fields[f.key] ?? ""}
                  onChange={(e) => setField(f.key, e.target.value)}
                  rows={3}
                  className={cn(inputCls, "min-h-[72px] resize-y py-2")}
                />
              ) : (
                <input value={draft.fields[f.key] ?? ""} onChange={(e) => setField(f.key, e.target.value)} className={inputCls} />
              )}
            </Field>
          ))}

          {/* Links */}
          {cfg.hasLinks && (
            <Field label={d.linksLabel}>
              <div className="space-y-2">
                {draft.links.map((l, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      value={l}
                      onChange={(e) => setLink(i, e.target.value)}
                      placeholder={d.linkPlaceholder}
                      inputMode="url"
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={() => removeLink(i)}
                      aria-label={d.removeFile}
                      className="shrink-0 rounded-lg border border-border px-2 text-muted-foreground hover:text-rose-600"
                    >
                      <Trash2 className="size-4" strokeWidth={2} />
                    </button>
                  </div>
                ))}
                <button type="button" onClick={addLink} className="text-xs font-medium text-accent-foreground hover:underline">
                  + {d.addLink}
                </button>
              </div>
            </Field>
          )}

          {/* Files */}
          {cfg.hasFiles && (
            <Field label={d.filesLabel}>
              <div className="space-y-2">
                {draft.files.length > 0 && (
                  <ul className="grid grid-cols-3 gap-2">
                    {draft.files.map((f) => (
                      <li key={f.id} className="group relative overflow-hidden rounded-lg border border-border bg-muted">
                        {isImage(f.mimeType) ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={f.dataUrl} alt={f.name} className="aspect-square w-full object-cover" />
                        ) : isVideo(f.mimeType) ? (
                          <video src={f.dataUrl} controls playsInline className="aspect-square w-full bg-black object-contain" />
                        ) : (
                          <a
                            href={f.dataUrl}
                            download={f.name}
                            className="flex aspect-square flex-col items-center justify-center gap-1 p-2 text-center"
                          >
                            <FileText className="size-6 text-muted-foreground" strokeWidth={1.5} />
                            <span className="line-clamp-2 break-all text-[10px] text-muted-foreground">{f.name}</span>
                          </a>
                        )}
                        <div className="absolute end-1 top-1 flex flex-col gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                          <label aria-label={d.replace} title={d.replace} className="inline-flex cursor-pointer rounded bg-background/85 p-1 text-muted-foreground backdrop-blur hover:text-accent-foreground">
                            <input type="file" accept={accept} className="hidden" disabled={busy} onChange={(e) => { void replaceFile(f.id, e.target.files); e.target.value = ""; }} />
                            <RefreshCw className="size-3.5" strokeWidth={2} />
                          </label>
                          <button type="button" onClick={() => removeFile(f.id)} aria-label={d.removeFile} title={d.removeFile} className="inline-flex rounded bg-background/85 p-1 text-muted-foreground backdrop-blur hover:text-rose-600">
                            <Trash2 className="size-3.5" strokeWidth={2} />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                <label className={cn("inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-muted", busy && "pointer-events-none opacity-60")}>
                  <input type="file" accept={accept} multiple className="hidden" disabled={busy} onChange={(e) => { void addFiles(e.target.files); e.target.value = ""; }} />
                  <Plus className="size-4" strokeWidth={2} />
                  {d.addFile}
                </label>
                <p className="text-[11px] text-muted-foreground">{d.localNote}</p>
              </div>
            </Field>
          )}

          {/* Favorite */}
          <button
            type="button"
            onClick={() => set("favorite", !draft.favorite)}
            className="inline-flex items-center gap-2 text-sm font-medium"
          >
            <Star className={cn("size-5", draft.favorite ? "fill-amber-400 text-amber-400" : "text-muted-foreground")} strokeWidth={2} />
            {draft.favorite ? d.unfavorite : d.favorite}
          </button>

          {error && (
            <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-2 text-xs text-rose-700 dark:text-rose-300">{error}</p>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-border p-4">
          {draft.id ? (
            <Button variant="outline" onClick={() => void remove()} disabled={busy} className="gap-1.5 text-rose-600 dark:text-rose-400">
              <Trash2 className="size-4" strokeWidth={2} /> {d.deleteItem}
            </Button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose} disabled={busy}>
              {d.cancel}
            </Button>
            <Button onClick={() => void save()} disabled={busy} className="gap-1.5">
              <Pencil className="size-4" strokeWidth={2} /> {d.save}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

const inputCls =
  "h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}
