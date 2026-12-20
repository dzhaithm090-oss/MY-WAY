"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Library, Clock, Stethoscope, FileCog } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { useCatalog } from "@/hooks/useGerman";
import { formatNumber } from "@/lib/format";
import {
  lessonCount,
  isAwaiting,
  LESSON_SECTIONS,
  CLINICAL_SECTION,
  type CurriculumLesson,
} from "@/lib/german/curriculum";
import { lessonHasContent } from "@/lib/german/learning";
import { cn } from "@/lib/utils";

type Locale = "ar" | "fr";

export function TrackView({ bookId }: { bookId: string }) {
  const { dict: t, locale } = useLanguage();
  const L: Locale = locale === "fr" ? "fr" : "ar";
  const book = useCatalog().find((b) => b.id === bookId);

  useAssistantContext({ module: "german", data: { view: "track", bookId } });

  if (!book) {
    return (
      <Container className="max-w-2xl py-10 text-center">
        <p className="text-muted-foreground">404</p>
        <Link href="/german" className="mt-4 inline-block text-sm text-accent-foreground hover:underline">
          {t.german.backToAcademy}
        </Link>
      </Container>
    );
  }

  const Icon = book.id === "zahnmedizin" ? Stethoscope : Library;
  const count = lessonCount(book);

  return (
    <Container className="max-w-3xl space-y-6 py-6">
      <Link href="/german" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={2} />
        {t.german.backToAcademy}
      </Link>

      {/* Header */}
      <div className="flex items-start gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-accent/15 text-accent-foreground ring-1 ring-accent/25">
          <Icon className="size-6" strokeWidth={1.75} />
        </span>
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight">{book.title[L]}</h1>
          <p className="text-sm text-muted-foreground">{book.title.de}</p>
          {book.subtitle && <p className="mt-0.5 text-sm text-muted-foreground">{book.subtitle[L]}</p>}
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge className="text-[10px]">
              {t.german.classification[book.meta.classification]}
            </Badge>
            <span className="text-xs text-muted-foreground">
              {formatNumber(book.units.length, locale)} {t.german.track.unitsLabel} · {formatNumber(count, locale)} {t.german.track.lessonsLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Empty (e.g. Momente volume awaiting its source material) */}
      {book.units.length === 0 && (
        <Card className="flex flex-col items-start gap-3 border-amber-500/30 bg-amber-500/5 p-5">
          <Badge variant="outline" className="gap-1 text-[10px] text-amber-600 dark:text-amber-400">
            <Clock className="size-3" strokeWidth={2} />
            {t.german.classification["awaiting-source"]}
          </Badge>
          <p className="text-sm text-muted-foreground">{t.german.track.awaitingUnits}</p>
          <Link href="/german/manage" className={buttonClasses({ variant: "outline", size: "sm", className: "gap-1.5" })}>
            <FileCog className="size-4" strokeWidth={2} />
            {t.german.openManager}
          </Link>
        </Card>
      )}

      {/* Units + lessons */}
      <div className="space-y-5">
        {book.units.map((unit) => (
          <section key={unit.id} className="space-y-2">
            <div>
              <h2 className="text-base font-semibold">{unit.title ? unit.title[L] : unit.meta.unit}</h2>
              {unit.meta.unit && <p className="text-xs text-muted-foreground">{unit.meta.unit}</p>}
            </div>
            <ul className="space-y-2">
              {unit.lessons.map((lesson) => (
                <LessonRow key={lesson.id} lesson={lesson} L={L} t={t} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Container>
  );
}

function LessonRow({
  lesson,
  L,
  t,
}: {
  lesson: CurriculumLesson;
  L: Locale;
  t: ReturnType<typeof useLanguage>["dict"];
}) {
  const authored = lessonHasContent(lesson);
  // A lesson with content (authored or imported) is no longer awaiting source.
  const awaiting = isAwaiting(lesson.meta) && !authored;
  const sectionKeys = [...LESSON_SECTIONS, ...(lesson.clinical ? [CLINICAL_SECTION] : [])];
  const title = lesson.title;

  const inner = (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{title ? title.de : t.german.track.lessonShell}</p>
          {title && <p className="truncate text-xs text-muted-foreground">{title[L]}</p>}
        </div>
        {awaiting ? (
          <Badge variant="outline" className="shrink-0 gap-1 text-[10px] text-amber-600 dark:text-amber-400">
            <Clock className="size-3" strokeWidth={2} />
            {t.german.classification["awaiting-source"]}
          </Badge>
        ) : authored ? (
          <Badge className="shrink-0 gap-1 bg-accent/15 text-[10px] text-accent-foreground">
            {t.german.track.ready}
            <ArrowRight className="size-3 rtl:-scale-x-100" strokeWidth={2} />
          </Badge>
        ) : (
          <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground rtl:-scale-x-100" strokeWidth={2} />
        )}
      </div>

      {/* Agreed lesson structure */}
      <div className="mt-3">
        <p className="mb-1.5 text-[11px] font-medium text-muted-foreground">{t.german.track.plannedStructure}</p>
        <div className="flex flex-wrap gap-1">
          {sectionKeys.map((k) => (
            <span
              key={k}
              className={cn(
                "rounded px-1.5 py-0.5 text-[10px]",
                k === CLINICAL_SECTION
                  ? "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {t.german.sections[k]}
            </span>
          ))}
        </div>
        {awaiting && <p className="mt-2 text-[11px] text-muted-foreground">{t.german.track.awaitingContent}</p>}
      </div>
    </Card>
  );

  // A verified supplementary lesson is already playable; link to its interface.
  if (lesson.supplementaryLessonId && !awaiting) {
    return (
      <li>
        <Link href={`/german/lesson/${lesson.supplementaryLessonId}`} className="block">
          {inner}
        </Link>
      </li>
    );
  }
  // An authored curriculum lesson opens in the full lesson engine.
  if (authored) {
    return (
      <li>
        <Link href={`/german/course/${lesson.id}`} className="block">
          {inner}
        </Link>
      </li>
    );
  }
  return <li>{inner}</li>;
}
