"use client";

import Link from "next/link";
import {
  Sparkles,
  Brain,
  CalendarClock,
  HeartHandshake,
  Trophy,
  Newspaper,
  BatteryCharging,
  Mailbox,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { useUserProfile } from "@/components/providers/UserProfileProvider";
import { useAiSnapshot } from "@/hooks/useAi";
import { nextAction, todayRecommendations } from "@/lib/ai/intelligence";
import { InsightLine, InsightList, fmt } from "./shared";

type ToolKey = "manager" | "time" | "coach" | "challenges" | "briefing" | "energy" | "future";

const TOOLS: { key: ToolKey; href: string; icon: LucideIcon }[] = [
  { key: "manager", href: "/ai/manager", icon: Brain },
  { key: "time", href: "/ai/time", icon: CalendarClock },
  { key: "coach", href: "/ai/coach", icon: HeartHandshake },
  { key: "challenges", href: "/ai/challenges", icon: Trophy },
  { key: "briefing", href: "/ai/briefing", icon: Newspaper },
  { key: "energy", href: "/ai/energy", icon: BatteryCharging },
  { key: "future", href: "/ai/future", icon: Mailbox },
];

export function AiDashboard() {
  const { dict } = useLanguage();
  const a = dict.ai;
  const { name } = useUserProfile();
  const snapshot = useAiSnapshot();
  useAssistantContext({ module: "ai", data: { view: "dashboard" } });

  const next = snapshot ? nextAction(snapshot) : null;
  const recs = snapshot ? todayRecommendations(snapshot) : [];
  const activeGoals = snapshot ? snapshot.goals.filter((g) => g.goal.status === "active") : [];
  const avgProgress =
    activeGoals.length > 0
      ? Math.round(activeGoals.reduce((n, g) => n + g.progress, 0) / activeGoals.length)
      : 0;

  return (
    <Container className="max-w-4xl space-y-6 py-6">
      {/* Header */}
      <section className="relative overflow-hidden rounded-2xl border border-border bg-card bg-brand-glow p-6 sm:p-8">
        <div className="flex items-center gap-2 text-accent-foreground">
          <Sparkles className="size-5" strokeWidth={1.75} />
          <span className="text-sm font-medium">{name ? `${a.greeting} · ${name}` : a.greeting}</span>
        </div>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{a.title}</h1>
        <p className="mt-1 max-w-xl text-sm text-muted-foreground">{a.subtitle}</p>
      </section>

      {/* Next action + today recommendations */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="p-5">
          <h2 className="text-sm font-semibold text-muted-foreground">{a.nextAction}</h2>
          <div className="mt-3">
            {next ? (
              <ul className="space-y-2">
                <InsightLine insight={next} />
              </ul>
            ) : (
              <p className="text-sm text-emerald-600 dark:text-emerald-400">{a.nothingPending}</p>
            )}
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="text-sm font-semibold text-muted-foreground">{a.todayTitle}</h2>
          <div className="mt-3">
            <InsightList insights={recs} />
          </div>
        </Card>
      </div>

      {/* Goals summary */}
      <Card className="p-5">
        <h2 className="text-sm font-semibold text-muted-foreground">{a.goalsSummary}</h2>
        <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
          <span>{fmt(a.activeGoals, { count: activeGoals.length })}</span>
          <span className="text-muted-foreground">{fmt(a.avgProgress, { pct: avgProgress })}</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${avgProgress}%` }} />
        </div>
      </Card>

      {/* Tool grid */}
      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-muted-foreground">{a.toolsTitle}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map(({ key, href, icon: Icon }) => (
            <Link
              key={key}
              href={href}
              className="group flex items-start gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-accent hover:bg-accent/5"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-foreground">
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium leading-tight">{a.tools[key].title}</span>
                  <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100" strokeWidth={2} />
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{a.tools[key].desc}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </Container>
  );
}
