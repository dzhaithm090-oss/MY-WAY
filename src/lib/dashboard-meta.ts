import {
  Activity,
  BookOpen,
  CalendarClock,
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  Circle,
  Droplets,
  Dumbbell,
  Flame,
  GraduationCap,
  HeartPulse,
  ListChecks,
  NotebookPen,
  Stethoscope,
  StickyNote,
  Target,
  Timer,
  User,
  type LucideIcon,
} from "lucide-react";

/**
 * Visual metadata for the category/type strings used across the dashboard
 * sample data. Kept restrained (one soft tint per family) so the premium
 * Navy/Beige/Gold feel is preserved while categories stay scannable.
 */
export interface TypeMeta {
  icon: LucideIcon;
  /** Tailwind classes for a tinted icon chip (works in light & dark). */
  tint: string;
}

const SKY = "bg-sky-500/10 text-sky-600 dark:text-sky-400";
const EMERALD = "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
const AMBER = "bg-amber-500/10 text-amber-600 dark:text-amber-400";
const VIOLET = "bg-violet-500/10 text-violet-600 dark:text-violet-400";
const ROSE = "bg-rose-500/10 text-rose-600 dark:text-rose-400";
const STONE = "bg-muted text-muted-foreground";

export const typeMeta: Record<string, TypeMeta> = {
  // general / uncategorized
  general: { icon: Circle, tint: STONE },
  // life areas
  fitness: { icon: Dumbbell, tint: EMERALD },
  health: { icon: HeartPulse, tint: EMERALD },
  german: { icon: GraduationCap, tint: SKY },
  dentistry: { icon: Stethoscope, tint: SKY },
  habits: { icon: Flame, tint: AMBER },
  journal: { icon: NotebookPen, tint: VIOLET },
  personal: { icon: User, tint: VIOLET },
  note: { icon: StickyNote, tint: STONE },
  // task / activity markers
  task: { icon: CheckCircle2, tint: EMERALD },
  goal: { icon: Target, tint: ROSE },
  // overview tiles
  tasks: { icon: ListChecks, tint: EMERALD },
  study: { icon: BookOpen, tint: VIOLET },
  streak: { icon: Flame, tint: AMBER },
  focus: { icon: Timer, tint: VIOLET },
  calendar: { icon: CalendarDays, tint: SKY },
  schedule: { icon: CalendarClock, tint: SKY },
  planner: { icon: CalendarRange, tint: SKY },
  // weekly goals
  reading: { icon: BookOpen, tint: SKY },
  water: { icon: Droplets, tint: SKY },
};

const FALLBACK: TypeMeta = { icon: Activity, tint: STONE };

export function getTypeMeta(type: string): TypeMeta {
  return typeMeta[type] ?? FALLBACK;
}
