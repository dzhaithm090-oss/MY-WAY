"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { GERMAN_LEVELS, vocabByLevel, type GermanLevel } from "@/lib/german/content";
import { cn } from "@/lib/utils";

const ARTICLE_TINT: Record<string, string> = {
  der: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  die: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  das: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
};

export function VocabularyView() {
  const { dict: t, locale } = useLanguage();
  const L = locale === "fr" ? "fr" : "ar";
  const [level, setLevel] = useState<GermanLevel>("A1");
  const words = vocabByLevel(level);

  useAssistantContext({ module: "german", data: { view: "vocabulary", level } });

  return (
    <Container className="max-w-3xl space-y-6 py-6">
      <Link href="/german" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={2} />
        {t.german.backToAcademy}
      </Link>

      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{t.german.vocabularyTitle}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{t.german.vocabularySubtitle}</p>
        </div>
        <Link href="/german/review" className={buttonClasses({ variant: "outline", size: "sm", className: "gap-1.5" })}>
          <RefreshCw className="size-4" strokeWidth={2} />
          {t.german.reviewStart}
        </Link>
      </div>

      {/* Level filter */}
      <div className="flex gap-2">
        {GERMAN_LEVELS.map((lv) => (
          <button
            key={lv}
            type="button"
            onClick={() => setLevel(lv)}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors",
              level === lv ? "border-accent bg-accent/15 text-accent-foreground" : "border-border text-muted-foreground hover:bg-muted",
            )}
          >
            {lv}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {words.map((v) => (
          <Card key={v.id} className="p-4">
            <div className="flex flex-wrap items-baseline gap-2">
              {v.article && (
                <span className={cn("rounded px-1.5 py-0.5 text-xs font-semibold", ARTICLE_TINT[v.article])}>
                  {v.article}
                </span>
              )}
              <span className="text-base font-semibold">{v.de}</span>
            </div>
            {v.plural && (
              <p className="mt-0.5 text-xs text-muted-foreground">
                {t.german.plural}: {v.plural}
              </p>
            )}
            <p className="mt-1 text-sm text-foreground/80">{v[L]}</p>
            <p className="mt-1.5 text-xs italic text-muted-foreground">“{v.example}”</p>
          </Card>
        ))}
      </div>

      <Badge variant="outline" className="text-xs">{t.german.aiNote}</Badge>
    </Container>
  );
}
