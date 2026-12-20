"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, Bell } from "lucide-react";
import { MyWayIcon } from "@/components/brand/Logo";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { AchievementsChip } from "@/components/achievements/AchievementsChip";
import { SyncStatus } from "@/components/sync/SyncStatus";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useUserProfile } from "@/components/providers/UserProfileProvider";
import { pageTitleKeyFromPath } from "@/lib/navigation";

export function Topbar({ onOpenMenu }: { onOpenMenu: () => void }) {
  const { dict } = useLanguage();
  const { name } = useUserProfile();
  const pathname = usePathname();

  const titleKey = pageTitleKeyFromPath(pathname);
  const pageTitle =
    titleKey === "settings"
      ? dict.settings.title
      : titleKey === "achievements"
        ? dict.achievements.title
        : dict.nav[titleKey];

  return (
    <header className="sticky top-0 z-30 flex min-h-16 items-center gap-2 border-b border-border bg-background/80 px-4 pt-[env(safe-area-inset-top)] backdrop-blur sm:px-6">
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
        <Button
          variant="ghost"
          size="icon"
          aria-label={dict.common.notifications}
          title={dict.common.notifications}
          className="relative hidden sm:inline-flex"
        >
          <Bell className="size-5" strokeWidth={1.75} />
          <span className="absolute end-2 top-2 size-2 rounded-full bg-accent ring-2 ring-background" />
        </Button>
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
