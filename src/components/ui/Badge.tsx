import { cn } from "@/lib/utils";

type Variant = "default" | "accent" | "outline";

const variants: Record<Variant, string> = {
  default: "bg-muted text-muted-foreground",
  accent: "bg-accent/15 text-accent-foreground ring-1 ring-accent/30",
  outline: "border border-border text-muted-foreground",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
