"use client";

import Link from "next/link";
import { ArrowLeft, XCircle, CheckCircle2, Check, Trash2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { useOpenMistakes } from "@/hooks/useGerman";
import { clearMistake, clearResolvedMistakes } from "@/lib/repositories/germanLearningRepository";

/** Cross-track mistake review: every wrong answer, from any lesson, until mastered. */
export function MistakesView() {
  const { dict: t } = useLanguage();
  const mistakes = useOpenMistakes();

  useAssistantContext({ module: "german", data: { view: "mistakes" } });

  const list = mistakes ?? [];

  return (
    <Container className="max-w-2xl space-y-6 py-6">
      <Link href="/german" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={2} />
        {t.german.backToAcademy}
      </Link>

      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{t.german.mistakes.title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{t.german.mistakes.subtitle}</p>
        </div>
        {list.length > 0 && (
          <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground" onClick={() => void clearResolvedMistakes()}>
            <Trash2 className="size-4" strokeWidth={2} />
            {t.german.mistakes.clearResolved}
          </Button>
        )}
      </div>

      {list.length === 0 ? (
        <Card className="p-8 text-center">
          <CheckCircle2 className="mx-auto size-10 text-emerald-600 dark:text-emerald-400" strokeWidth={1.75} />
          <p className="mt-3 text-sm text-muted-foreground">{t.german.mistakes.empty}</p>
        </Card>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">
            {t.german.mistakes.openCount}: <span className="font-semibold text-foreground">{list.length}</span>
          </p>
          <ul className="space-y-3">
            {list.map((m) => (
              <li key={m.id}>
                <Card className="space-y-2 p-4">
                  <p className="text-sm font-semibold">{m.promptDe}</p>
                  <p className="flex items-center gap-1.5 text-sm text-rose-600 dark:text-rose-400">
                    <XCircle className="size-4 shrink-0" strokeWidth={2} />
                    <span className="text-muted-foreground">{t.german.mistakes.yourAnswer}:</span> {m.givenAnswer || "—"}
                  </p>
                  <p className="flex items-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="size-4 shrink-0" strokeWidth={2} />
                    <span className="text-muted-foreground">{t.german.mistakes.correctAnswer}:</span> {m.correctAnswer}
                  </p>
                  <div className="flex justify-end">
                    <Button size="sm" variant="outline" className="gap-1.5" onClick={() => void clearMistake(m.id)}>
                      <Check className="size-4" strokeWidth={2} />
                      {t.german.mistakes.gotIt}
                    </Button>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </>
      )}
    </Container>
  );
}
