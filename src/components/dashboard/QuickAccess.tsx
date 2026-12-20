"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { moduleNavItems } from "@/lib/navigation";
import { useTranslation } from "@/components/providers/LanguageProvider";

export function QuickAccess() {
  const t = useTranslation();

  return (
    <Card className="p-6">
      <SectionHeader
        title={t.dashboard.quickAccessTitle}
        subtitle={t.dashboard.quickAccessSubtitle}
      />
      <div className="mt-4 grid grid-cols-2 gap-3">
        {moduleNavItems.map(({ key, href, icon: Icon }) => (
          <Link
            key={key}
            href={href}
            className="group flex flex-col gap-2 rounded-xl border border-border bg-background/40 p-3 transition-colors hover:border-accent/40 hover:bg-muted/60"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="size-5" strokeWidth={1.75} />
            </span>
            <span className="text-sm font-medium leading-tight">{t.nav[key]}</span>
          </Link>
        ))}
      </div>
    </Card>
  );
}
