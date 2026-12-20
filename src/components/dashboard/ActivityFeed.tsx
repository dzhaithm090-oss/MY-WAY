"use client";

import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { getTypeMeta } from "@/lib/dashboard-meta";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

export function ActivityFeed() {
  const t = useTranslation();

  return (
    <Card className="p-6">
      <SectionHeader
        title={t.dashboard.activityTitle}
        subtitle={t.dashboard.activitySubtitle}
        action={
          <Badge variant="outline" className="text-[10px]">
            {t.common.sample}
          </Badge>
        }
      />
      <ol className="mt-4 flex flex-col">
        {t.dashboard.activity.map((item, i) => {
          const meta = getTypeMeta(item.type);
          const last = i === t.dashboard.activity.length - 1;
          return (
            <li key={item.title} className="flex gap-3">
              <span className="flex flex-col items-center">
                <span
                  className={cn(
                    "flex size-8 items-center justify-center rounded-full",
                    meta.tint,
                  )}
                >
                  <meta.icon className="size-4" strokeWidth={1.75} />
                </span>
                {!last && <span className="my-1 w-px flex-1 bg-border" />}
              </span>
              <span className={cn("flex flex-col", last ? "pb-0" : "pb-4")}>
                <span className="text-sm font-medium leading-snug">
                  {item.title}
                </span>
                <span className="mt-0.5 text-xs text-muted-foreground">
                  {item.time}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
