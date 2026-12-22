"use client";

import { useEffect, useRef, useState } from "react";
import { Mic } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { newId, nowIso } from "@/lib/db/ids";
import { httpBackend } from "@/lib/assistant/httpBackend";
import type { AssistantMessage } from "@/lib/assistant/types";
import type { LearnDomain, ExpLocale } from "@/lib/learning";
import type { HubLabels } from "./labels";

type Mode = "tutor" | "conversation" | "oral-exam" | "writing" | "fsp";

// Minimal typing for the browser Web Speech API (not in the DOM lib).
interface SREvent {
  results: { 0: { 0: { transcript: string } } };
}
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: SREvent) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}
type SRCtor = new () => SpeechRecognitionLike;

function getSRCtor(): SRCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: SRCtor; webkitSpeechRecognition?: SRCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

const MODES: Record<LearnDomain, Mode[]> = {
  german: ["tutor", "conversation", "oral-exam", "writing"],
  dental: ["oral-exam", "fsp"],
};

/**
 * AI learning surface wired to the REAL server backend (/api/assistant → Claude
 * when ANTHROPIC_API_KEY is set, else the honest local fallback). It shows the
 * live AI status, keeps conversation context, and labels every local (non-AI)
 * reply so nothing is misrepresented as AI. Domain-scoped: German and Dental
 * never share a system prompt or history.
 */
export function AiTutorPanel({
  domain,
  locale,
  labels,
}: {
  domain: LearnDomain;
  locale: ExpLocale;
  labels: HubLabels;
}) {
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [mode, setMode] = useState<Mode>(MODES[domain][0]);
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const micSupported = getSRCtor() !== null;

  function toggleMic() {
    const Ctor = getSRCtor();
    if (!Ctor) return;
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    const rec = new Ctor();
    rec.lang = domain === "german" ? "de-DE" : locale === "fr" ? "fr-FR" : "ar-SA";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => setInput((prev) => (prev ? prev + " " : "") + e.results[0][0].transcript);
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  }

  useEffect(() => {
    let alive = true;
    fetch("/api/assistant")
      .then((r) => r.json())
      .then((s: { configured?: boolean }) => {
        if (alive) setConfigured(Boolean(s.configured));
      })
      .catch(() => {
        if (alive) setConfigured(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, busy]);

  async function send() {
    const content = input.trim();
    if (!content || busy) return;
    const userMsg: AssistantMessage = { id: newId(), role: "user", content, createdAt: nowIso() };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput("");
    setBusy(true);
    try {
      const reply = await httpBackend.respond({
        messages: history,
        context: { module: `${domain}-ai`, data: { academy: domain, mode } },
        locale,
      });
      setMessages((prev) => [
        ...prev,
        { id: newId(), role: "assistant", content: reply.content, createdAt: nowIso(), local: reply.local },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex flex-wrap overflow-hidden rounded-lg border border-border">
          {MODES[domain].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              aria-pressed={m === mode}
              className={cn(
                "px-3 py-1 text-xs font-semibold transition-colors",
                m === mode ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted",
              )}
            >
              {m === "tutor"
                ? labels.modeTutor
                : m === "conversation"
                  ? labels.modeConversation
                  : m === "oral-exam"
                    ? labels.modeOralExam
                    : m === "writing"
                      ? labels.modeWriting
                      : labels.modeFsp}
            </button>
          ))}
        </div>
        {messages.length > 0 && (
          <Button variant="ghost" size="sm" className="ms-auto" onClick={() => setMessages([])}>
            {labels.clear}
          </Button>
        )}
      </div>

      {configured === false && (
        <Card className="border-amber-500/40 bg-amber-500/10 p-3 text-xs">{labels.aiNotConfigured}</Card>
      )}

      <Card className="flex h-[22rem] flex-col p-3">
        <div ref={scrollRef} className="flex-1 space-y-2 overflow-y-auto pe-1">
          {messages.map((m) => (
            <div key={m.id} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[85%] rounded-lg px-3 py-2 text-sm whitespace-pre-wrap",
                  m.role === "user" ? "bg-accent text-accent-foreground" : "border border-border bg-muted/40",
                )}
              >
                {m.content}
                {m.role === "assistant" && m.local && (
                  <Badge variant="outline" className="mt-1.5 block w-fit text-[10px]">
                    {labels.aiLocalTag}
                  </Badge>
                )}
              </div>
            </div>
          ))}
          {busy && <p className="text-xs text-muted-foreground">{labels.loading}</p>}
        </div>
        <div className="mt-2 flex gap-2 border-t border-border pt-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void send();
              }
            }}
            placeholder={listening ? labels.micListening : labels.askPlaceholder}
            disabled={busy}
            className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {micSupported && (
            <Button
              type="button"
              variant={listening ? "accent" : "outline"}
              size="icon"
              aria-label={labels.micLabel}
              title={labels.micLabel}
              onClick={toggleMic}
              disabled={busy}
            >
              <Mic className={cn("size-4", listening && "animate-pulse")} />
            </Button>
          )}
          <Button type="button" onClick={() => void send()} disabled={busy || !input.trim()}>
            {labels.send}
          </Button>
        </div>
      </Card>
    </div>
  );
}
