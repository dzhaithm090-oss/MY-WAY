"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Sidebar, SidebarNav } from "./Sidebar";
import { Topbar } from "./Topbar";
import { MobileBottomNav } from "./MobileBottomNav";
import { Brand } from "./Brand";
import { Button } from "@/components/ui/Button";
import { AssistantLauncher } from "@/components/assistant/AssistantLauncher";
import { WidgetSync } from "@/components/widgets/WidgetSync";
import { NotificationSync } from "@/components/notifications/NotificationSync";
import { useTranslation } from "@/components/providers/LanguageProvider";

/**
 * Responsive application shell: a fixed sidebar on desktop and a slide-in
 * drawer on mobile, with a sticky top bar. RTL/LTR aware via logical
 * properties (border-e, ms-auto, …).
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = useTranslation();

  return (
    <div className="flex h-dvh overflow-hidden">
      <Sidebar />

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-hidden
          />
          <aside className="absolute inset-y-0 start-0 flex w-72 max-w-[80%] flex-col border-e border-border bg-card shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-border px-4">
              <Brand />
              <Button
                variant="ghost"
                size="icon"
                aria-label={t.common.closeMenu}
                onClick={() => setMobileOpen(false)}
              >
                <X className="size-5" strokeWidth={1.75} />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <SidebarNav onNavigate={() => setMobileOpen(false)} />
            </div>
          </aside>
        </div>
      )}

      <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-x-hidden">
        <Topbar onOpenMenu={() => setMobileOpen(true)} />
        {/* Only the main content scrolls; the sidebar and top bar stay fixed.
            overscroll-contain prevents scroll chaining / double-scroll on iOS.
            Extra bottom padding on mobile clears the fixed bottom nav; desktop
            has no bottom bar so only the safe-area inset applies. */}
        <main className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-[env(safe-area-inset-bottom)]">
          {children}
        </main>
      </div>

      {/* Mobile-only bottom navigation (desktop uses the sidebar). */}
      <MobileBottomNav onOpenMenu={() => setMobileOpen(true)} />

      {/* AI assistant: present on every in-app route */}
      <AssistantLauncher />

      {/* Keeps the native-widget snapshot in sync (no UI). */}
      <WidgetSync />

      {/* Drives real system notifications from real data (no UI). */}
      <NotificationSync />
    </div>
  );
}
