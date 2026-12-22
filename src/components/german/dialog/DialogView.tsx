"use client";

import { useMemo, useState } from "react";
import { MessageCircle, BookOpen, Sparkles, GraduationCap, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { useCatalog, useLessonProgress } from "@/hooks/useGerman";
import { LESSONS } from "@/lib/german/content";
import type { CurriculumLesson } from "@/lib/german/curriculum";
import { describeLessonForPrompt, pickAutoLessons } from "@/lib/german/dialog";
import { DialogConversation, type ExplainLang } from "./DialogConversation";
import { cn } from "@/lib/utils";

type View = "home" | "free" | "lessonPick" | "lesson" | "auto";

export function DialogView() {
  const { dict, locale } = useLanguage();
  const d = dict.german.dialog;
  const L: ExplainLang = locale === "fr" ? "fr" : "ar";

  const catalog = useCatalog();
  const lessonProgress = useLessonProgress();

  const [view, setView] = useState<View>("home");
  const [explain, setExplain] = useState<ExplainLang>(L);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useAssistantContext({ module: "german", data: { view: "dialog" } });

  const completed = useMemo(
    () => new Set((lessonProgress ?? []).filter((l) => l.completed === 1).map((l) => l.id)),
    [lessonProgress],
  );

  const level = useMemo(() => LESSONS.find((l) => !completed.has(l.id))?.level ?? "A1", [completed]);

  const momenteBooks = useMemo(() => catalog.filter((b) => b.isMomente), [catalog]);

  const autoPlan = useMemo(() => pickAutoLessons(catalog, completed), [catalog, completed]);
  const autoFocus = autoPlan.find((p) => p.kind === "new") ?? autoPlan[0];

  const selectedLessons = useMemo(() => {
    const all: CurriculumLesson[] = momenteBooks.flatMap((b) => b.units.flatMap((u) => u.lessons));
    return selectedIds.map((id) => all.find((l) => l.id === id)).filter((l): l is CurriculumLesson => !!l);
  }, [momenteBooks, selectedIds]);

  // ---- Conversation screens ----
  if (view === "free") {
    return (
      <Container className="max-w-2xl py-6">
        <DialogConversation mode="free" explainLocale={explain} level={level} onExit={() => setView("home")} />
      </Container>
    );
  }

  if (view === "lesson" && selectedLessons.length > 0) {
    const descriptors = selectedLessons.map((l) => describeLessonForPrompt(l, explain));
    const block = descriptors.filter((x) => x.hasContent).map((x) => x.block).join("\n\n----\n\n");
    const title = descriptors.map((x) => x.titleDe).join(" + ");
    return (
      <Container className="max-w-2xl py-6">
        <DialogConversation
          mode="lesson"
          explainLocale={explain}
          level={level}
          lessonTitle={title}
          lessonBlock={block || undefined}
          lessonId={selectedLessons[0].id}
          onExit={() => setView("lessonPick")}
        />
      </Container>
    );
  }

  if (view === "auto" && autoFocus) {
    const desc = describeLessonForPrompt(autoFocus.lesson, explain);
    return (
      <Container className="max-w-2xl py-6">
        <DialogConversation
          mode="auto"
          explainLocale={explain}
          level={level}
          lessonTitle={desc.titleDe}
          lessonBlock={desc.block || undefined}
          lessonId={autoFocus.lesson.id}
          onExit={() => setView("home")}
        />
      </Container>
    );
  }

  // ---- Lesson picker (mode 2) ----
  if (view === "lessonPick") {
    return (
      <Container className="max-w-3xl space-y-5 py-6">
        <Header title={d.mode2Title} subtitle={d.lessonPickHint} onBack={() => setView("home")} backLabel={d.back} />
        <div className="space-y-4">
          {momenteBooks.map((b) => (
            <Card key={b.id} className="p-4">
              <p className="mb-2 text-sm font-semibold">{b.title.de}</p>
              <div className="space-y-1">
                {b.units.flatMap((u) => u.lessons).map((l) => {
                  const picked = selectedIds.includes(l.id);
                  const has = !!l.content;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() =>
                        setSelectedIds((prev) => (prev.includes(l.id) ? prev.filter((x) => x !== l.id) : [...prev, l.id]))
                      }
                      className={cn(
                        "flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-start text-sm transition-colors",
                        picked ? "border-accent bg-accent/10" : "border-border hover:bg-muted",
                      )}
                    >
                      <span className={cn("flex size-4 shrink-0 items-center justify-center rounded border", picked ? "border-accent bg-accent text-accent-foreground" : "border-muted-foreground/40")}>
                        {picked && <Check className="size-3" strokeWidth={3} />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{l.title?.de ?? l.id}</span>
                        {l.title?.[L] && <span className="block truncate text-xs text-muted-foreground">{l.title[L]}</span>}
                      </span>
                      <Badge variant={has ? "accent" : "outline"} className="shrink-0 text-[10px]">
                        {has ? d.hasContentTag : d.noContentTag}
                      </Badge>
                    </button>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>
        <div className="sticky bottom-4 flex items-center justify-between gap-3 rounded-xl border border-border bg-card/95 p-3 shadow-lg backdrop-blur">
          <span className="text-sm text-muted-foreground">
            {d.selectedCount.replace("{n}", String(selectedIds.length))}
          </span>
          <Button disabled={selectedIds.length === 0} onClick={() => setView("lesson")}>
            {d.start}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">{d.combineHint}</p>
      </Container>
    );
  }

  // ---- Home: three clearly separated modes ----
  return (
    <Container className="max-w-3xl space-y-6 py-6">
      <div className="flex items-start gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-accent/15 text-accent-foreground ring-1 ring-accent/25">
          <MessageCircle className="size-6" strokeWidth={1.75} />
        </span>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{d.title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{d.subtitle}</p>
        </div>
      </div>

      {/* Explanation language */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-muted-foreground">{d.explainLang}:</span>
        <div className="inline-flex overflow-hidden rounded-lg border border-border">
          {(["ar", "fr", "en"] as ExplainLang[]).map((lng) => (
            <button
              key={lng}
              type="button"
              onClick={() => setExplain(lng)}
              aria-pressed={lng === explain}
              className={cn(
                "px-3 py-1 text-xs font-semibold uppercase transition-colors",
                lng === explain ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted",
              )}
            >
              {lng}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4">
        <ModeCard
          icon={MessageCircle}
          n="1"
          title={d.mode1Title}
          desc={d.mode1Desc}
          cta={d.start}
          onClick={() => setView("free")}
        />
        <ModeCard
          icon={BookOpen}
          n="2"
          title={d.mode2Title}
          desc={d.mode2Desc}
          cta={d.choose}
          onClick={() => setView("lessonPick")}
        />
        <ModeCard
          icon={Sparkles}
          n="3"
          title={d.mode3Title}
          desc={d.mode3Desc}
          cta={d.start}
          disabled={!autoFocus}
          note={!autoFocus ? d.autoEmpty : undefined}
          onClick={() => setView("auto")}
        >
          {autoFocus && (
            <ul className="mt-3 space-y-1">
              {autoPlan.map((p) => (
                <li key={p.lesson.id} className="flex items-center gap-2 text-xs">
                  <Badge variant={p.kind === "new" ? "accent" : "outline"} className="text-[10px]">
                    {p.kind === "new" ? d.newTag : d.reviewTag}
                  </Badge>
                  <span className="truncate text-muted-foreground">{p.lesson.title?.de ?? p.lesson.id}</span>
                </li>
              ))}
            </ul>
          )}
        </ModeCard>
      </div>
    </Container>
  );
}

function Header({ title, subtitle, onBack, backLabel }: { title: string; subtitle: string; onBack: () => void; backLabel: string }) {
  return (
    <div className="space-y-2">
      <Button variant="ghost" size="sm" onClick={onBack} className="gap-1.5">
        <GraduationCap className="size-4" strokeWidth={2} />
        {backLabel}
      </Button>
      <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
      <p className="text-sm text-muted-foreground">{subtitle}</p>
    </div>
  );
}

function ModeCard({
  icon: Icon,
  n,
  title,
  desc,
  cta,
  onClick,
  disabled,
  note,
  children,
}: {
  icon: typeof MessageCircle;
  n: string;
  title: string;
  desc: string;
  cta: string;
  onClick: () => void;
  disabled?: boolean;
  note?: string;
  children?: React.ReactNode;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-start gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-foreground ring-1 ring-accent/25">
          <Icon className="size-5" strokeWidth={1.75} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-[10px]">{n}</Badge>
            <h2 className="text-base font-semibold">{title}</h2>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
          {children}
          {note && <p className="mt-2 text-xs text-amber-600 dark:text-amber-400">{note}</p>}
        </div>
        <Button className="shrink-0" onClick={onClick} disabled={disabled}>
          {cta}
        </Button>
      </div>
    </Card>
  );
}
