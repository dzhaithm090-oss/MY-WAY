"use client";

import { Check, ChevronUp, ChevronDown, Trash2 } from "lucide-react";
import type { Task } from "@/lib/db/types";
import { getTypeMeta } from "@/lib/dashboard-meta";
import { cn } from "@/lib/utils";

interface TaskRowProps {
  task: Task;
  categoryLabel: string;
  onToggle: (id: string) => void;
  onDelete?: (id: string) => void;
  onMoveUp?: (id: string) => void;
  onMoveDown?: (id: string) => void;
  /** Hide reorder/delete controls (compact dashboard view). */
  compact?: boolean;
  labels?: { moveUp: string; moveDown: string; delete: string };
}

export function TaskRow({
  task,
  categoryLabel,
  onToggle,
  onDelete,
  onMoveUp,
  onMoveDown,
  compact = false,
  labels,
}: TaskRowProps) {
  const meta = getTypeMeta(task.category);

  return (
    <div className="group flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3 transition-colors hover:bg-muted/50">
      <button
        type="button"
        onClick={() => onToggle(task.id)}
        aria-pressed={task.done}
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors",
          task.done ? "border-accent bg-accent text-accent-foreground" : "border-border hover:border-accent",
        )}
      >
        {task.done && <Check className="size-3.5" strokeWidth={3} />}
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "truncate text-sm font-medium transition-colors",
            task.done && "text-muted-foreground line-through",
          )}
        >
          {task.title}
        </p>
        <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
          <span className={cn("inline-flex items-center gap-1 rounded px-1.5 py-0.5", meta.tint)}>
            <meta.icon className="size-3" strokeWidth={2} />
            {categoryLabel}
          </span>
          {task.time && <span className="tabular-nums">{task.time}</span>}
        </div>
      </div>

      {!compact && (
        <div className="flex items-center gap-0.5 opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100">
          {onMoveUp && (
            <button
              type="button"
              onClick={() => onMoveUp(task.id)}
              aria-label={labels?.moveUp}
              title={labels?.moveUp}
              className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <ChevronUp className="size-4" />
            </button>
          )}
          {onMoveDown && (
            <button
              type="button"
              onClick={() => onMoveDown(task.id)}
              aria-label={labels?.moveDown}
              title={labels?.moveDown}
              className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <ChevronDown className="size-4" />
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(task.id)}
              aria-label={labels?.delete}
              title={labels?.delete}
              className="rounded-md p-1.5 text-muted-foreground hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400"
            >
              <Trash2 className="size-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
