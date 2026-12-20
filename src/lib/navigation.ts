import {
  LayoutDashboard,
  CalendarClock,
  CalendarRange,
  GraduationCap,
  Stethoscope,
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
  { key: "goals", href: "/goals", icon: Target, ready: true },
  { key: "schedule", href: "/schedule", icon: CalendarClock, ready: true },
  { key: "planner", href: "/planner", icon: CalendarRange, ready: true },
  { key: "german", href: "/german", icon: GraduationCap, ready: true },
  { key: "dentistry", href: "/dentistry", icon: Stethoscope, ready: false },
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
