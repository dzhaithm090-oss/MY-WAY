"use client";

import { useTranslation } from "@/components/providers/LanguageProvider";
import { useNow } from "@/lib/datetime";

export function DashboardFooter() {
  const t = useTranslation();
  const now = useNow();
  const year = now?.getFullYear() ?? "";

  return (
    <footer className="flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
      <span>
        © {year} MA·VIE — {t.footer.rights}
      </span>
      <span>{t.footer.built}</span>
    </footer>
  );
}
