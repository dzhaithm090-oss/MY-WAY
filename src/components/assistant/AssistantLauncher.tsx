"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, Send, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistant } from "@/components/providers/AssistantProvider";
import { cn } from "@/lib/utils";

/**
 * Dockable assistant surface, present on every in-app route via AppShell.
 * Collapsed to a floating button; expands to a chat panel. Clearly marks the
 * current (temporary, local) assistant so nothing is passed off as a real model.
 */
export function AssistantLauncher() {
  const { dict: t } = useLanguage();
  const { open, setOpen, messages, busy, send, context } = useAssistant();
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, busy, open]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = input;
    setInput("");
    await send(text);
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t.assistant.open}
        title={t.assistant.open}
        className="fixed bottom-20 end-4 z-30 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:bottom-4"
      >
        <Bot className="size-6" strokeWidth={1.75} />
      </button>
    );
  }

  const navLabels = t.nav as Record<string, string>;
  const ctxLabel = context.label ?? navLabels[context.module] ?? context.module;

  return (
    <div className="fixed bottom-20 end-4 z-30 flex h-[70vh] max-h-[560px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl lg:bottom-4">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-border p-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Bot className="size-5" strokeWidth={1.75} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-sm font-semibold">{t.assistant.title}</h2>
            <Badge variant="outline" className="text-[10px]">
              {t.assistant.localBadge}
            </Badge>
          </div>
          <p className="truncate text-xs text-muted-foreground">
            {t.assistant.contextLabel}: {ctxLabel}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          aria-label={t.assistant.close}
          onClick={() => setOpen(false)}
        >
          <X className="size-5" strokeWidth={1.75} />
        </Button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-3">
        {messages.length === 0 && (
          <div className="rounded-lg bg-muted/60 p-3 text-xs text-muted-foreground">
            {t.assistant.empty}
            <p className="mt-2">{t.assistant.localNote}</p>
          </div>
        )}
        {messages.map((m) => (
          <div
            key={m.id}
            className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}
          >
            <div
              className={cn(
                "max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm",
                m.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground",
              )}
            >
              {m.content}
            </div>
          </div>
        ))}
        {busy && <p className="text-xs text-muted-foreground">{t.assistant.thinking}</p>}
      </div>

      {/* Composer */}
      <form onSubmit={submit} className="flex items-center gap-2 border-t border-border p-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.assistant.placeholder}
          aria-label={t.assistant.placeholder}
          className="h-10 min-w-0 flex-1 rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
        <Button
          type="submit"
          size="icon"
          disabled={!input.trim() || busy}
          aria-label={t.assistant.send}
        >
          <Send className="size-4 rtl:-scale-x-100" strokeWidth={2} />
        </Button>
      </form>
    </div>
  );
}
