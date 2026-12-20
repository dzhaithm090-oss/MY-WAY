"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { moduleNavItems } from "@/lib/navigation";
import { useTranslation } from "@/components/providers/LanguageProvider";

/**
 * The app's sections as an ordered, vertical list of cards — one card per
 * section (icon + name + short description), in the fixed product order
 * (identical on mobile and desktop, independent of language). Each card links
 * straight to its section.
 */
export function ModuleList() {
  const t = useTranslation();

  return (
    <section>
      <SectionHeader title={t.dashboard.quickAccessTitle} subtitle={t.dashboard.quickAccessSubtitle} />
      <div className="mt-4 space-y-3">
        {moduleNavItems.map(({ key, href, icon: Icon }) => {
          const meta = t.modules[key as keyof typeof t.modules];
          return (
            <Link
              key={key}
              href={href}
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-accent/50 hover:bg-muted/40 active:scale-[0.99]"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-medium leading-tight">{meta?.title ?? t.nav[key]}</p>
                {meta?.desc && <p className="mt-0.5 truncate text-sm text-muted-foreground">{meta.desc}</p>}
              </div>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100" strokeWidth={2} />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
