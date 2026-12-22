"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  Layers,
  RefreshCw,
  CheckCircle2,
  Circle,
  Flame,
  TrendingUp,
  Sparkles,
  ArrowRight,
  PlayCircle,
  Library,
  FileCog,
  Clock,
  AlertTriangle,
  MessageCircle,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { StatCard } from "@/components/ui/StatCard";
import { buttonClasses } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { useLessonProgress, useVocabProgress, useCatalog, useOpenMistakes } from "@/hooks/useGerman";
import { useEvents } from "@/hooks/useEvents";
import { useNow, toDateKey, formatTimeLabel } from "@/lib/datetime";
import { formatNumber } from "@/lib/format";
import {
  GERMAN_LEVELS,
  LESSONS,
  unitsByLevel,
  getLesson,
  type GermanLevel,
} from "@/lib/german/content";
import { lessonCount, isAwaiting, type Book } from "@/lib/german/curriculum";
import { deriveGermanStats } from "@/lib/german/stats";

export function GermanDashboard() {
  const { dict: t, locale } = useLanguage();
  const L = locale === "fr" ? "fr" : "ar";

  const lessons = useLessonProgress();
  const vocab = useVocabProgress();
  const events = useEvents("german");
  const catalog = useCatalog();
  const openMistakes = useOpenMistakes();
  const mistakeCount = (openMistakes ?? []).length;
  const now = useNow();

  const momente = catalog.filter((b) => b.isMomente);
  const goethe = catalog.find((b) => b.id === "goethe-b2");
  const zahnmedizin = catalog.find((b) => b.id === "zahnmedizin");
  const specialized = [goethe, zahnmedizin].filter((b): b is NonNullable<typeof b> => !!b);

  useAssistantContext({ module: "german", data: { view: "dashboard" } });

  const completed = useMemo(
    () => new Set((lessons ?? []).filter((l) => l.completed === 1).map((l) => l.id)),
    [lessons],
  );

  const stats = useMemo(
    () =>
      now
        ? deriveGermanStats(lessons ?? [], vocab ?? [], now)
        : deriveGermanStats([], [], new Date(0)),
    [lessons, vocab, now],
  );

  const todayKey = now ? toDateKey(now) : null;
  const dueCount = todayKey
    ? (vocab ?? []).filter((v) => v.due <= todayKey).length
    : 0;

  const nextLesson = LESSONS.find((l) => !completed.has(l.id));
  const allDone = !nextLesson;
  const currentLevel: GermanLevel = nextLesson?.level ?? "B2";
  const continueHref = nextLesson ? `/german/lesson/${nextLesson.id}` : "/german/review";

  return (
    <Container className="max-w-5xl space-y-8 py-6">
      {/* Header */}
      <div className="flex items-start gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-accent/15 text-accent-foreground ring-1 ring-accent/25">
          <GraduationCap className="size-6" strokeWidth={1.75} />
        </span>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{t.german.title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{t.german.subtitle}</p>
        </div>
      </div>

      {/* Hero: level + progress + continue */}
      <Card className="bg-brand-glow p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground">{t.german.level}</p>
            <div className="mt-1 flex items-center gap-2">
              <Badge variant="accent" className="text-sm">{currentLevel}</Badge>
              <span className="text-sm text-muted-foreground">
                {formatNumber(stats.lessonsCompleted, locale)} / {formatNumber(stats.totalLessons, locale)} {t.german.lessons}
              </span>
            </div>
          </div>
          <Link href={continueHref} className={buttonClasses({ className: "gap-2" })}>
            <PlayCircle className="size-4" strokeWidth={2} />
            {allDone ? t.german.reviewStart : nextLesson && completed.size === 0 ? t.german.startLearning : t.german.continue}
            <ArrowRight className="size-4 rtl:-scale-x-100" strokeWidth={2} />
          </Link>
        </div>

        <div className="mt-5">
          <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
            <span>{t.german.overallProgress}</span>
            <span className="tabular-nums">{formatNumber(stats.overallProgress, locale)}%</span>
          </div>
          <Progress value={stats.overallProgress} />
        </div>

        {/* Daily goal */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4 text-sm">
          <Sparkles className="size-4 text-accent-foreground" strokeWidth={2} />
          <span className="font-medium">{t.german.dailyGoal}:</span>
          {dueCount > 0 ? (
            <Link href="/german/review" className="text-accent-foreground underline-offset-2 hover:underline">
              {formatNumber(dueCount, locale)} {t.german.dueToday}
            </Link>
          ) : (
            <span className="text-muted-foreground">{t.german.dailyGoalDone}</span>
          )}
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={CheckCircle2} label={t.german.stats.lessonsCompleted} value={formatNumber(stats.lessonsCompleted, locale)} />
        <StatCard icon={BookOpen} label={t.german.stats.vocabLearned} value={formatNumber(stats.vocabLearned, locale)} />
        <StatCard icon={Flame} label={t.german.stats.streak} value={`${formatNumber(stats.streak, locale)} ${t.german.stats.streakUnit}`} />
        <StatCard icon={TrendingUp} label={t.german.stats.overall} value={`${formatNumber(stats.overallProgress, locale)}%`} />
      </div>

      {/* Quick links */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <QuickLink href="/german/dialog" icon={MessageCircle} title={t.german.dialog.quickTitle} desc={t.german.dialog.quickSubtitle} />
        <QuickLink href="/german/vocabulary" icon={BookOpen} title={t.german.vocabularyTitle} desc={t.german.vocabularySubtitle} />
        <QuickLink href="/german/grammar" icon={Layers} title={t.german.grammarTitle} desc={t.german.grammarSubtitle} />
        <QuickLink href="/german/review" icon={RefreshCw} title={t.german.reviewTitle} desc={t.german.reviewSubtitle} />
        <QuickLink
          href="/german/mistakes"
          icon={AlertTriangle}
          title={t.german.mistakes.title}
          desc={mistakeCount > 0 ? `${formatNumber(mistakeCount, locale)} ${t.german.mistakes.openCount}` : t.german.mistakes.subtitle}
        />
        <QuickLink href="/german/manage" icon={FileCog} title={t.german.manage.title} desc={t.german.manage.subtitle} />
      </div>

      {/* Momente curriculum (primary path) */}
      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">{t.german.momenteTitle}</h2>
          <p className="text-sm text-muted-foreground">{t.german.momenteSubtitle}</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {momente.map((b) => (
            <BookTrackCard key={b.id} book={b} t={t} L={L} locale={locale} />
          ))}
        </div>
      </section>

      {/* Specialized tracks (Goethe B2 + dental German) */}
      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">{t.german.specializedTitle}</h2>
          <p className="text-sm text-muted-foreground">{t.german.specializedSubtitle}</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {specialized.map((b) => (
            <BookTrackCard key={b.id} book={b} t={t} L={L} locale={locale} />
          ))}
        </div>
      </section>

      {/* Supplementary (original) lessons */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">{t.german.supplementaryTitle}</h2>
          <p className="text-sm text-muted-foreground">{t.german.supplementarySubtitle}</p>
        </div>
        {GERMAN_LEVELS.map((level) => {
          const units = unitsByLevel(level);
          const levelLessons = units.flatMap((u) => u.lessonIds);
          const doneInLevel = levelLessons.filter((id) => completed.has(id)).length;
          return (
            <Card key={level} className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="accent">{level}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {formatNumber(units.length, locale)} {t.german.units} · {formatNumber(levelLessons.length, locale)} {t.german.lessons}
                  </span>
                </div>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {formatNumber(doneInLevel, locale)} / {formatNumber(levelLessons.length, locale)} {t.german.completed}
                </span>
              </div>

              <div className="mt-4 space-y-4">
                {units.map((unit) => (
                  <div key={unit.id}>
                    <p className="mb-2 text-sm font-medium">{unit.title[L]}</p>
                    <ul className="space-y-1.5">
                      {unit.lessonIds.map((lid) => {
                        const lesson = getLesson(lid);
                        if (!lesson) return null;
                        const done = completed.has(lid);
                        return (
                          <li key={lid}>
                            <Link
                              href={`/german/lesson/${lid}`}
                              className="group flex items-center gap-3 rounded-lg border border-border bg-background px-3 py-2.5 transition-colors hover:bg-muted"
                            >
                              {done ? (
                                <CheckCircle2 className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400" strokeWidth={2} />
                              ) : (
                                <Circle className="size-5 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                              )}
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-medium">{lesson.title[L]}</span>
                                <span className="block truncate text-xs text-muted-foreground">{lesson.title.de}</span>
                              </span>
                              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100" strokeWidth={2} />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </section>

      {/* Recent activity */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold tracking-tight">{t.german.recentActivity}</h2>
        <Card className="p-5">
          {events && events.length === 0 && (
            <p className="text-sm text-muted-foreground">{t.german.noActivity}</p>
          )}
          <ul className="divide-y divide-border">
            {(events ?? []).slice(0, 6).map((e) => (
              <li key={e.id} className="flex items-center gap-3 py-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent-foreground">
                  <GraduationCap className="size-4" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{t.history.events[e.type]}</span>
                  {e.title && <span className="block truncate text-xs text-muted-foreground">{e.title}</span>}
                </span>
                <time className="shrink-0 text-xs text-muted-foreground">
                  {formatTimeLabel(new Date(e.createdAt), locale)}
                </time>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </Container>
  );
}

function BookTrackCard({
  book,
  t,
  L,
  locale,
}: {
  book: Book;
  t: ReturnType<typeof useLanguage>["dict"];
  L: "ar" | "fr";
  locale: ReturnType<typeof useLanguage>["locale"];
}) {
  const count = lessonCount(book);
  const awaiting = isAwaiting(book.meta) && count === 0;
  return (
    <Link href={`/german/track/${book.id}`}>
      <Card className="flex h-full items-center justify-between gap-3 p-4 transition-shadow hover:shadow-md">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent-foreground ring-1 ring-accent/25">
            <Library className="size-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{book.title[L]}</p>
            <p className="truncate text-xs text-muted-foreground">
              {count > 0 ? `${formatNumber(count, locale)} ${t.german.lessons}` : book.meta.sourceBook}
            </p>
          </div>
        </div>
        {awaiting ? (
          <Badge variant="outline" className="shrink-0 gap-1 text-[10px] text-amber-600 dark:text-amber-400">
            <Clock className="size-3" strokeWidth={2} />
            {t.german.classification["awaiting-source"]}
          </Badge>
        ) : (
          <Badge variant="accent" className="shrink-0 text-[10px]">{formatNumber(count, locale)}</Badge>
        )}
      </Card>
    </Link>
  );
}

function QuickLink({
  href,
  icon: Icon,
  title,
  desc,
}: {
  href: string;
  icon: typeof BookOpen;
  title: string;
  desc: string;
}) {
  return (
    <Link href={href}>
      <Card className="h-full p-5 transition-shadow hover:shadow-md">
        <span className="flex size-10 items-center justify-center rounded-lg bg-accent/15 text-accent-foreground ring-1 ring-accent/25">
          <Icon className="size-5" strokeWidth={1.75} />
        </span>
        <p className="mt-3 text-sm font-semibold">{title}</p>
        <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
      </Card>
    </Link>
  );
}
