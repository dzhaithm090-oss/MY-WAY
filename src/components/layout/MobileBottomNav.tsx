"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MoreHorizontal } from "lucide-react";
import { bottomNavItems } from "@/lib/navigation";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

/**
 * Mobile-only fixed bottom navigation. Gives one-tap access to the primary
 * sections, with a "More" slot that opens the full drawer (every other page).
 * Hidden from `lg` up (desktop uses the sidebar). RTL/LTR safe (flex row).
 * Items keep a comfortable minimum width and spread to fill the bar when there
 * is room; when there are too many to fit (e.g. on a narrow phone) the bar
 * scrolls horizontally instead of cramming them — the scrollbar is hidden.
 * Honors the iPhone home-indicator safe area, every target is ≥ 44px, and the
 * app's <main> adds matching bottom padding so nothing hides behind it.
 */
export function MobileBottomNav({ onOpenMenu }: { onOpenMenu: () => void }) {
  const t = useTranslation();
  const pathname = usePathname();

  const itemCls = (active: boolean) =>
    cn(
      "relative flex min-h-[3.25rem] min-w-[4.75rem] flex-1 flex-col items-center justify-center gap-1 px-1 py-1.5 text-[10px] font-medium transition-colors",
      active ? "text-primary" : "text-muted-foreground hover:text-foreground",
    );

  return (
    <nav
      aria-label={t.common.openMenu}
      data-testid="mobile-bottom-nav"
      className="fixed inset-x-0 bottom-0 z-40 flex items-stretch overflow-x-auto border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {bottomNavItems.map(({ key, href, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link key={key} href={href} aria-current={active ? "page" : undefined} className={itemCls(active)}>
            {active && <span className="absolute inset-x-4 top-0 h-0.5 rounded-full bg-primary" aria-hidden />}
            <Icon className="size-5" strokeWidth={active ? 2.25 : 1.75} />
            <span className="max-w-full truncate">{t.nav[key]}</span>
          </Link>
        );
      })}

      <button type="button" onClick={onOpenMenu} aria-label={t.common.openMenu} className={itemCls(false)}>
        <MoreHorizontal className="size-5" strokeWidth={1.75} />
        <span>{t.common.more}</span>
      </button>
    </nav>
  );
}
