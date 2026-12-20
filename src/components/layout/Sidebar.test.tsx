// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { SidebarNav } from "./Sidebar";
import { navItems, secondaryNavItems } from "@/lib/navigation";

// Keep routing out of jsdom: a stable path, and a Link that is a plain anchor
// which fires its onClick without triggering real navigation.
vi.mock("next/navigation", () => ({ usePathname: () => "/" }));
vi.mock("next/link", () => ({
  default: ({ href, onClick, children, ...rest }: { href: string; onClick?: (e: unknown) => void; children: ReactNode }) => (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  ),
}));

afterEach(cleanup);

const renderNav = (onNavigate?: () => void) =>
  render(
    <LanguageProvider>
      <SidebarNav onNavigate={onNavigate} />
    </LanguageProvider>,
  );

describe("SidebarNav — mobile menu & desktop rail", () => {
  it("renders a link for EVERY app route, with no page hidden from the menu", () => {
    renderNav();
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    for (const { href } of [...navItems, ...secondaryNavItems]) {
      expect(hrefs).toContain(href);
    }
  });

  it("includes Settings and Achievements (previously only top-bar icons)", () => {
    renderNav();
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs).toContain("/settings");
    expect(hrefs).toContain("/achievements");
  });

  it("closes the drawer (calls onNavigate) when a destination is tapped", async () => {
    const onNavigate = vi.fn();
    renderNav(onNavigate);
    const user = userEvent.setup();
    await user.click(screen.getAllByRole("link")[0]);
    expect(onNavigate).toHaveBeenCalledTimes(1);
  });
});
