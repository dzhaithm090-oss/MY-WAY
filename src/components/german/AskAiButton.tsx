"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAssistant } from "@/components/providers/AssistantProvider";

/**
 * Inline entry point to the (temporary, clearly-labelled) MY WAY assistant,
 * pre-filling a contextual prompt. This is the Deutsch AI assistant surface:
 * it prepares the interface for the future real backend (phase S2) without
 * pretending a real model is connected — the panel still shows its local badge.
 */
export function AskAiButton({ prompt, label }: { prompt: string; label: string }) {
  const { setOpen, send } = useAssistant();
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="gap-1.5 text-xs"
      onClick={() => {
        setOpen(true);
        void send(prompt);
      }}
    >
      <Sparkles className="size-3.5" strokeWidth={2} />
      {label}
    </Button>
  );
}
