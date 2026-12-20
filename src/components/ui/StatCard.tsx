import type { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "./Card";
import { Badge } from "./Badge";
import { cn } from "@/lib/utils";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
  /** e.g. "+12%" — positive is treated as an up-trend. */
  delta?: string;
  trend?: "up" | "down";
  /** When set, shows a small badge marking the value as illustrative. */
  sampleLabel?: string;
}

export function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  delta,
  trend = "up",
  sampleLabel,
}: StatCardProps) {
  const TrendIcon = trend === "up" ? TrendingUp : TrendingDown;

  return (
    <Card className="p-5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-10 items-center justify-center rounded-lg bg-accent/15 text-accent-foreground ring-1 ring-accent/25">
          <Icon className="size-5" strokeWidth={1.75} />
        </span>
        {sampleLabel ? (
          <Badge variant="outline" className="text-[10px]">
            {sampleLabel}
          </Badge>
        ) : (
          delta && (
            <span
              className={cn(
                "inline-flex items-center gap-1 text-xs font-medium",
                trend === "up" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400",
              )}
            >
              <TrendIcon className="size-3.5" />
              {delta}
            </span>
          )
        )}
      </div>
      <div className="mt-4">
        <p className="text-2xl font-semibold tracking-tight">{value}</p>
        <p className="mt-1 text-sm font-medium text-foreground/80">{label}</p>
        {hint && <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>}
      </div>
    </Card>
  );
}
