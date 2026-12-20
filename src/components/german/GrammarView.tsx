"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { AskAiButton } from "./AskAiButton";
import { GERMAN_LEVELS, allGrammar } from "@/lib/german/content";

export function GrammarView() {
  const { dict: t, locale } = useLanguage();
  const L = locale === "fr" ? "fr" : "ar";
  const grammar = allGrammar();

  useAssistantContext({ module: "german", data: { view: "grammar" } });

  return (
    <Container className="max-w-3xl space-y-6 py-6">
      <Link href="/german" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={2} />
        {t.german.backToAcademy}
      </Link>

      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t.german.grammarTitle}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t.german.grammarSubtitle}</p>
      </div>

      {GERMAN_LEVELS.map((level) => {
        const points = grammar.filter((g) => g.level === level);
        if (points.length === 0) return null;
        return (
          <section key={level} className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="accent">{level}</Badge>
            </div>
            {points.map((g) => (
              <Card key={g.id} className="p-5">
                <h3 className="text-base font-semibold">{g.title[L]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">{g.explanation[L]}</p>
                <ul className="mt-3 space-y-2">
                  {g.examples.map((ex, i) => (
                    <li key={i} className="rounded-lg bg-muted px-3 py-2 text-sm">
                      <span className="font-medium">{ex.de}</span>
                      <span className="block text-xs text-muted-foreground">{ex[L]}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3">
                  <AskAiButton
                    prompt={`${t.german.explainGrammar}: ${g.title[L]}`}
                    label={t.german.askAi}
                  />
                </div>
              </Card>
            ))}
          </section>
        );
      })}
    </Container>
  );
}
