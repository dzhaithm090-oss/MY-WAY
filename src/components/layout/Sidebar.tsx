"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { Brand } from "./Brand";
import { Badge } from "@/components/ui/Badge";
import { navItems, secondaryNavItems } from "@/lib/navigation";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

/** Shared navigation list, reused by the desktop rail and the mobile drawer. */
export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const t = useTranslation();
  const pathname = usePathname();

  const Row = ({
    href,
    icon: Icon,
    label,
    ready = true,
  }: {
    href: string;
    icon: LucideIcon;
    label: string;
    ready?: boolean;
  }) => {
    const active = pathname === href;
    return (
      <Link
        href={href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors",
          active
            ? "bg-primary text-primary-foreground"
            : "text-foreground/80 hover:bg-muted hover:text-foreground",
        )}
      >
        <Icon className="size-5 shrink-0" strokeWidth={1.75} />
        <span className="flex-1 text-sm font-medium">{label}</span>
        {!ready && (
          <Badge variant={active ? "default" : "outline"} className="text-[10px]">
            {t.common.comingSoon}
          </Badge>
        )}
      </Link>
    );
  };

  return (
    <nav className="flex flex-col gap-1">
      {navItems.map(({ key, href, icon, ready }) => (
        <Row key={key} href={href} icon={icon} label={t.nav[key]} ready={ready} />
      ))}

      {/* Secondary pages — kept reachable from the menu on every screen size. */}
      <div className="my-2 border-t border-border" />
      {secondaryNavItems.map(({ key, href, icon }) => (
        <Row
          key={key}
          href={href}
          icon={icon}
          label={key === "settings" ? t.settings.title : t.achievements.title}
        />
      ))}
    </nav>
  );
}

/** Fixed desktop sidebar (hidden on small screens). */
export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-e border-border bg-card/40 lg:flex lg:flex-col">
      <div className="flex h-16 items-center border-b border-border px-6">
        <Brand />
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <SidebarNav />
      </div>
    </aside>
  );
}
