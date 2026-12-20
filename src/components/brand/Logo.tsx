import { cn } from "@/lib/utils";

/**
 * MY WAY brand mark — an original, soft-geometric glyph: the letter **M** drawn
 * as a continuous path whose right leg rises and ends on a raised waypoint
 * (the lavender accent node). It reads at once as "M" and as a personal route
 * climbing toward a goal — the journey, progress and making your own way —
 * while staying minimal and premium. Recognizable without the wordmark.
 *
 * The stroke uses `currentColor` (so it adapts to light/dark and to a navy
 * tile); the waypoint node uses the theme accent (soft periwinkle/lavender).
 */
export function MyWayMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} role="img" aria-label="MY WAY">
      <path
        d="M8 37 L16 13 L24 26 L32 13 L40 24"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="13" r="3.4" fill="var(--color-accent)" />
    </svg>
  );
}

/** The mark inside a premium navy tile (used for the app icon / avatar). */
export function MyWayIcon({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center justify-center rounded-2xl bg-primary text-primary-foreground", className)}>
      <MyWayMark className="size-[60%]" />
    </span>
  );
}

/** Letter-spaced wordmark with the accent dot between the two words. */
export function MyWayWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-semibold tracking-[0.22em]", className)}>
      MY<span className="text-accent">·</span>WAY
    </span>
  );
}

/** Full lockup: icon tile + wordmark. */
export function MyWayLogo({ className, iconClassName, wordClassName }: { className?: string; iconClassName?: string; wordClassName?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <MyWayIcon className={cn("size-9", iconClassName)} />
      <MyWayWordmark className={cn("text-lg", wordClassName)} />
    </span>
  );
}

/** Brand tagline (used on the splash screen and About only — not every page). */
export const MY_WAY_TAGLINE = "Your Life. Your Way.";
