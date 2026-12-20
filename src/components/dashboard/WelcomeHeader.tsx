"use client";

import Link from "next/link";
import { CalendarDays, Plus } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useUserProfile } from "@/components/providers/UserProfileProvider";
import { useNow, formatLongDate, greetingKey } from "@/lib/datetime";

export function WelcomeHeader() {
  const { dict, locale } = useLanguage();
  const { name } = useUserProfile();
  const now = useNow();

  const greeting = now ? dict.greetings[greetingKey(now)] : "";
  const dateLabel = now ? formatLongDate(now, locale) : "";
  const comma = locale === "ar" ? "،" : ",";

  return (
    <section className="relative overflow-hidden rounded-2xl border border-border bg-card bg-brand-glow p-6 sm:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {greeting ? `${greeting}${comma} ` : ""}
            <span className="text-accent-foreground">{name}</span>
          </h1>
          <p className="mt-1 text-sm font-medium text-muted-foreground">
            {dict.user.role}
          </p>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            {dict.dashboard.welcomeSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-1.5 text-sm font-medium">
            <CalendarDays className="size-4 text-accent" strokeWidth={1.75} />
            <span className="min-w-28">{dateLabel || "…"}</span>
          </span>
          <Link href="/planner" className={buttonClasses({ className: "hidden sm:inline-flex" })}>
            <Plus className="size-4" strokeWidth={2} />
            {dict.common.add}
          </Link>
        </div>
      </div>
    </section>
  );
}
