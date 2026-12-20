import { AppShell } from "@/components/layout/AppShell";

/**
 * Shared shell for all in-app pages: sidebar + top bar wrap every route,
 * so navigation between the dashboard and modules keeps the chrome in place.
 */
export default function AppLayout({ children }: LayoutProps<"/">) {
  return <AppShell>{children}</AppShell>;
}
