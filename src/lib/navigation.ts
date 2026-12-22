import {
  LayoutDashboard,
  CalendarClock,
  CalendarRange,
  GraduationCap,
  Stethoscope,
  BookOpen,
  Brain,
  Sparkles,
  Flame,
  Target,
  Dumbbell,
  NotebookPen,
  History,
  Timer,
  Trophy,
  Settings,
  type LucideIcon,
} from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

/** Keys match the `nav` section of the dictionaries. */
export type NavKey = keyof Dictionary["nav"];

/** Keys match the `modules` section of the dictionaries. */
export type ModuleKey = keyof Dictionary["modules"];

export interface NavItem {
  key: NavKey;
  href: string;
  icon: LucideIcon;
  /** Whether the module is implemented (false still shows a "soon" badge). */
  ready: boolean;
}

// Fixed order (same on mobile & desktop, independent of language), per product
// decision: Accueil, My Goals, Mon planning (schedule), Mon planificateur
// (planner), Deutsch, Dentistry, Fitness, Habits, Journal, Focus, History.
export const navItems: NavItem[] = [
  { key: "dashboard", href: "/", icon: LayoutDashboard, ready: true },
  { key: "ai", href: "/ai", icon: Sparkles, ready: true },
  { key: "goals", href: "/goals", icon: Target, ready: true },
  { key: "schedule", href: "/schedule", icon: CalendarClock, ready: true },
  { key: "planner", href: "/planner", icon: CalendarRange, ready: true },
  { key: "german", href: "/german", icon: GraduationCap, ready: true },
  { key: "dentistry", href: "/dentistry", icon: Stethoscope, ready: true },
  { key: "dentalAcademy", href: "/dental-academy", icon: BookOpen, ready: true },
  { key: "learning", href: "/learning", icon: Brain, ready: true },
  { key: "fitness", href: "/fitness", icon: Dumbbell, ready: true },
  { key: "habits", href: "/habits", icon: Flame, ready: true },
  { key: "journal", href: "/journal", icon: NotebookPen, ready: true },
  { key: "focus", href: "/focus", icon: Timer, ready: true },
  { key: "history", href: "/history", icon: History, ready: true },
];

/** Everything except the home dashboard — used for quick-access tiles. */
export const moduleNavItems = navItems.filter((item) => item.key !== "dashboard");

/**
 * Secondary destinations that are real pages but not "modules": reachable from
 * the top bar on desktop, yet they must ALSO appear in the nav list so every
 * page is reachable from the mobile menu (no hidden/unreachable routes). Their
 * labels reuse existing dictionary titles (settings/achievements).
 */
export interface SecondaryNavItem {
  key: "achievements" | "settings";
  href: string;
  icon: LucideIcon;
}

export const secondaryNavItems: SecondaryNavItem[] = [
  { key: "achievements", href: "/achievements", icon: Trophy },
  { key: "settings", href: "/settings", icon: Settings },
];

/**
 * Primary destinations shown in the mobile bottom navigation bar, in a fixed,
 * direction-independent order: Accueil, Mes objectifs, Mon emploi du temps,
 * Deutsch Academy, Dental Academy, Learning Center, Focus Center. A trailing
 * "More" slot (added in the component) opens the full drawer, so every other
 * section stays one tap away. The bar scrolls horizontally when these do not
 * all fit. Keys are filtered from `navItems`, which preserves that order, so
 * every entry is a real, existing route (no invented destinations).
 */
export const bottomNavItems: NavItem[] = navItems.filter((i) =>
  (["dashboard", "goals", "schedule", "german", "dentalAcademy", "learning", "focus"] as NavKey[]).includes(i.key),
);

/**
 * Resolve the current page's title key from a pathname's first segment, so the
 * mobile header can show "where am I". Returns a NavKey, "settings",
 * "achievements", or "dashboard" as a fallback.
 */
export function pageTitleKeyFromPath(pathname: string): NavKey | "settings" | "achievements" {
  const seg = pathname.split("/").filter(Boolean)[0];
  if (!seg) return "dashboard";
  if (seg === "settings" || seg === "achievements") return seg;
  const match = navItems.find((i) => i.href === `/${seg}`);
  return match ? match.key : "dashboard";
}

/** Maps a route segment to its module dictionary key (for placeholder pages). */
export const moduleKeyByPath: Record<string, ModuleKey> = {
  planner: "planner",
  german: "german",
  dentistry: "dentistry",
  habits: "habits",
  goals: "goals",
  fitness: "fitness",
  journal: "journal",
};
