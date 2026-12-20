// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { MobileBottomNav } from "./MobileBottomNav";
import { bottomNavItems } from "@/lib/navigation";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));
vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

afterEach(cleanup);

describe("MobileBottomNav", () => {
  it("renders one link per bottom item plus a More button that opens the drawer", async () => {
    const onOpenMenu = vi.fn();
    render(
      <LanguageProvider>
        <MobileBottomNav onOpenMenu={onOpenMenu} />
      </LanguageProvider>,
    );

    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href")).sort();
    expect(hrefs).toEqual(bottomNavItems.map((i) => i.href).sort());

    await userEvent.setup().click(screen.getByRole("button"));
    expect(onOpenMenu).toHaveBeenCalledTimes(1);
  });
});
