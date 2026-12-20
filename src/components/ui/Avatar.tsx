import { cn } from "@/lib/utils";

/** Simple initials avatar (no image dependency for Phase 2). */
export function Avatar({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const initial = name.trim().charAt(0) || "·";
  return (
    <span
      className={cn(
        "flex size-9 shrink-0 select-none items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground",
        className,
      )}
      aria-hidden
    >
      {initial}
    </span>
  );
}
