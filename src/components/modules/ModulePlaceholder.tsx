"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { getTypeMeta } from "@/lib/dashboard-meta";
import type { ModuleKey } from "@/lib/navigation";
import { useTranslation } from "@/components/providers/LanguageProvider";

/**
 * Consistent "coming soon" screen for modules not yet implemented.
 * The architecture stays modular: each module gets its own route and can be
 * filled in later without touching the shell.
 */
export function ModulePlaceholder({ moduleKey }: { moduleKey: ModuleKey }) {
  const t = useTranslation();
  const mod = t.modules[moduleKey];
  const Icon = getTypeMeta(moduleKey).icon;

  return (
    <Container className="py-10">
      <div className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border border-border bg-card bg-brand-glow p-8 text-center sm:p-12">
        <span className="flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <Icon className="size-8" strokeWidth={1.5} />
        </span>
        <Badge variant="accent" className="mt-5">
          {t.common.comingSoon}
        </Badge>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">{mod.title}</h1>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">{mod.desc}</p>
        <p className="mt-1 max-w-md text-xs text-muted-foreground">
          {t.common.moduleSoonNote}
        </p>
        <Link href="/" className={buttonClasses({ className: "mt-6" })}>
          <ArrowRight className="size-4 rtl:rotate-180" strokeWidth={2} />
          {t.common.backHome}
        </Link>
      </div>
    </Container>
  );
}
