"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useTranslation } from "@/components/providers/LanguageProvider";
import type { Insight } from "@/lib/ai/intelligence";
import { cn } from "@/lib/utils";

/** Replace {name} placeholders with values (Western digits throughout). */
export function fmt(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
}

const toneCls: Record<NonNullable<Insight["tone"]>, string> = {
  info: "text-foreground",
  good: "text-emerald-600 dark:text-emerald-400",
  warn: "text-amber-600 dark:text-amber-400",
};
const dotCls: Record<NonNullable<Insight["tone"]>, string> = {
  info: "bg-accent",
  good: "bg-emerald-500",
  warn: "bg-amber-500",
};

/** Render one localized insight token. */
export function InsightLine({ insight }: { insight: Insight }) {
  const t = useTranslation();
  const template = (t.ai.insights as Record<string, string>)[insight.key] ?? insight.key;
  const tone = insight.tone ?? "info";
  return (
    <li className="flex items-start gap-2 text-sm">
      <span className={cn("mt-1.5 size-1.5 shrink-0 rounded-full", dotCls[tone])} aria-hidden />
      <span className={toneCls[tone]}>{fmt(template, insight.vars)}</span>
    </li>
  );
}

export function InsightList({ insights, empty }: { insights: Insight[]; empty?: string }) {
  if (insights.length === 0 && empty) {
    return <p className="text-sm text-muted-foreground">{empty}</p>;
  }
  return (
    <ul className="space-y-2">
      {insights.map((ins, i) => (
        <InsightLine key={`${ins.key}-${i}`} insight={ins} />
      ))}
    </ul>
  );
}

/** Shared workspace frame for each tool: back link to the AI dashboard + header. */
export function AiToolShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const t = useTranslation();
  return (
    <Container className="max-w-3xl space-y-5 py-6">
      <div className="space-y-2">
        <Link
          href="/ai"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={2} />
          {t.ai.backToAi}
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {children}
    </Container>
  );
}

export const aiInputCls =
  "h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring";

export function AiField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

/** Loading placeholder shared by tools while the snapshot resolves. */
export function AiLoading() {
  return <p className="py-10 text-center text-sm text-muted-foreground">…</p>;
}
