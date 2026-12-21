"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, ArrowLeft } from "lucide-react";
import { MyWayIcon } from "@/components/brand/Logo";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { AchievementsChip } from "@/components/achievements/AchievementsChip";
import { SyncStatus } from "@/components/sync/SyncStatus";
import { NotificationCenter } from "@/components/notifications/NotificationCenter";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useUserProfile } from "@/components/providers/UserProfileProvider";
import { pageTitleKeyFromPath } from "@/lib/navigation";

export function Topbar({ onOpenMenu }: { onOpenMenu: () => void }) {
  const { dict } = useLanguage();
  const { name } = useUserProfile();
  const pathname = usePathname();
  const router = useRouter();

  // A global Back control lives in the (always-visible) top bar, so every
  // internal page can be left from any scroll position without scrolling up.
  // It preserves history (router.back); when there is no in-app history to go
  // back to, it falls back to the section root, else the dashboard.
  const showBack = pathname !== "/";
  const goBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
      return;
    }
    const seg = pathname.split("/").filter(Boolean)[0];
    router.push(seg ? `/${seg}` : "/");
  };

  const titleKey = pageTitleKeyFromPath(pathname);
  const pageTitle =
    titleKey === "settings"
      ? dict.settings.title
      : titleKey === "achievements"
        ? dict.achievements.title
        : dict.nav[titleKey];

  return (
    <header className="sticky top-0 z-30 flex min-h-16 items-center gap-2 border-b border-border bg-background/80 px-4 pt-[env(safe-area-inset-top)] backdrop-blur sm:px-6">
      {showBack && (
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0"
          data-testid="global-back-button"
          aria-label={dict.common.back}
          title={dict.common.back}
          onClick={goBack}
        >
          <ArrowLeft className="size-5 rtl:-scale-x-100" strokeWidth={1.75} />
        </Button>
      )}
      <Button
        variant="ghost"
        size="icon"
        className="shrink-0 lg:hidden"
        data-testid="mobile-menu-button"
        aria-label={dict.common.openMenu}
        onClick={onOpenMenu}
      >
        <Menu className="size-5" strokeWidth={1.75} />
      </Button>

      {/* Mobile: compact brand mark + current page title (desktop shows the
          brand in the sidebar and needs neither here). */}
      <Link href="/" aria-label={dict.nav.dashboard} className="shrink-0 lg:hidden">
        <MyWayIcon className="size-8" />
      </Link>
      <h1 className="min-w-0 flex-1 truncate text-base font-semibold lg:hidden">{pageTitle}</h1>

      {/* Search — decorative placeholder for Phase 2 (no backend yet). */}
      <div className="relative hidden flex-1 md:block md:max-w-sm">
        <Search className="pointer-events-none absolute inset-y-0 start-3 my-auto size-4 text-muted-foreground" />
        <input
          type="search"
          placeholder={dict.common.search}
          aria-label={dict.common.search}
          className="h-10 w-full rounded-lg border border-border bg-card ps-9 pe-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      <div className="ms-auto flex items-center gap-1 sm:gap-2">
        <SyncStatus />
        {/* Streak chip and bell are secondary on phones — hidden to prevent the
            bar overflowing on narrow screens (both remain on sm and up). */}
        <span className="hidden sm:inline-flex">
          <AchievementsChip />
        </span>
        <LanguageToggle />
        <ThemeToggle />
        <NotificationCenter />
        <Link
          href="/settings"
          title={dict.settings.title}
          aria-label={dict.settings.title}
          className="ms-1 flex items-center gap-2 rounded-lg p-1 transition-colors hover:bg-muted"
        >
          <Avatar name={name} />
          <span className="hidden text-sm font-medium lg:inline">{name}</span>
        </Link>
      </div>
    </header>
  );
}
