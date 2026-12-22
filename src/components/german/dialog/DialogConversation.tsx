"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, Volume2, VolumeX, ArrowLeft, Send } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { httpBackend } from "@/lib/assistant/httpBackend";
import type { AssistantMessage } from "@/lib/assistant/types";
import { newId, nowIso } from "@/lib/db/ids";
import { recordDialogSession } from "@/lib/german/dialogProgress";
import { cn } from "@/lib/utils";

export type DialogMode = "free" | "lesson" | "auto";
export type ExplainLang = "ar" | "fr" | "en";

// Minimal Web Speech API typing (not in the DOM lib).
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

function speakGerman(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE";
    const de = window.speechSynthesis.getVoices().find((v) => v.lang?.toLowerCase().startsWith("de"));
    if (de) u.voice = de;
    window.speechSynthesis.speak(u);
  } catch {
    /* TTS best-effort */
  }
}

export interface DialogConversationProps {
  mode: DialogMode;
  explainLocale: ExplainLang;
  /** German lesson title for the prompt (lesson/auto modes). */
  lessonTitle?: string;
  /** Real authored content block, or "" when the lesson has none. */
  lessonBlock?: string;
  /** CEFR-ish level label passed to the model. */
  level?: string;
  /** Lesson id, for lightweight progress tracking. */
  lessonId?: string;
  onExit: () => void;
}

/**
 * Shared conversation surface for all three AI Dialog modes: same interface,
 * correction system (model-driven), multilingual explanations (via explainLocale),
 * voice input (mic) + output (TTS), and progress tracking. Talks to the REAL
 * server backend (/api/assistant → Claude when configured, else honest local
 * fallback, which is labelled).
 */
export function DialogConversation({
  mode,
  explainLocale,
  lessonTitle,
  lessonBlock,
  level,
  lessonId,
  onExit,
}: DialogConversationProps) {
  const { dict } = useLanguage();
  const d = dict.german.dialog;

  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [hiddenIds, setHiddenIds] = useState<Set<string>>(() => new Set());
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [speak, setSpeak] = useState(false);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const startedRef = useRef(false);
  const micSupported = getSRCtor() !== null;
  const ttsSupported = typeof window !== "undefined" && "speechSynthesis" in window;

  function context() {
    const data: Record<string, unknown> = { academy: "german", mode };
    if (level) data.level = level;
    if (lessonTitle) data.lessonTitle = lessonTitle;
    if (lessonBlock) data.lessonContent = lessonBlock;
    return { module: "german-dialog", data };
  }

  async function exchange(history: AssistantMessage[]) {
    setBusy(true);
    try {
      const reply = await httpBackend.respond({ messages: history, context: context(), locale: explainLocale });
      const msg: AssistantMessage = {
        id: newId(),
        role: "assistant",
        content: reply.content,
        createdAt: nowIso(),
        local: reply.local,
      };
      setMessages((prev) => [...prev, msg]);
      if (speak) speakGerman(reply.content);
    } finally {
      setBusy(false);
    }
  }

  // AI status + auto kickoff (the AI asks the first question).
  useEffect(() => {
    let alive = true;
    fetch("/api/assistant")
      .then((r) => r.json())
      .then((s: { configured?: boolean }) => alive && setConfigured(Boolean(s.configured)))
      .catch(() => alive && setConfigured(false));

    if (!startedRef.current) {
      startedRef.current = true;
      const kickoff =
        mode === "free"
          ? "Beginnen wir ein lockeres Gespräch auf Deutsch. Stell mir bitte eine erste, einfache Frage."
          : "Lass uns auf Deutsch üben. Stell mir bitte die erste Frage.";
      const seed: AssistantMessage = { id: newId(), role: "user", content: kickoff, createdAt: nowIso() };
      setHiddenIds((prev) => new Set(prev).add(seed.id));
      setMessages([seed]);
      void exchange([seed]);
      recordDialogSession(mode, lessonId);
    }
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, busy]);

  function toggleMic() {
    const Ctor = getSRCtor();
    if (!Ctor) return;
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    const rec = new Ctor();
    rec.lang = "de-DE";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => setInput((prev) => (prev ? prev + " " : "") + e.results[0][0].transcript);
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  }

  async function send() {
    const content = input.trim();
    if (!content || busy) return;
    const userMsg: AssistantMessage = { id: newId(), role: "user", content, createdAt: nowIso() };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput("");
    await exchange(history);
  }

  const visible = messages.filter((m) => !hiddenIds.has(m.id));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="ghost" size="sm" onClick={onExit} className="gap-1.5">
          <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={2} />
          {d.back}
        </Button>
        <Badge variant="accent" className="text-[11px]">
          {mode === "free" ? d.mode1Short : mode === "lesson" ? d.mode2Short : d.mode3Short}
        </Badge>
        {lessonTitle && <span className="truncate text-xs text-muted-foreground">{lessonTitle}</span>}
        {ttsSupported && (
          <Button
            variant={speak ? "accent" : "outline"}
            size="sm"
            className="ms-auto gap-1.5"
            onClick={() => {
              if (speak) window.speechSynthesis.cancel();
              setSpeak((v) => !v);
            }}
            aria-pressed={speak}
          >
            {speak ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
            {d.speak}
          </Button>
        )}
      </div>

      {configured === false && (
        <Card className="border-amber-500/40 bg-amber-500/10 p-3 text-xs">{d.aiNotConfigured}</Card>
      )}

      <Card className="flex h-[26rem] flex-col p-3">
        <div ref={scrollRef} className="flex-1 space-y-2 overflow-y-auto pe-1">
          {visible.length === 0 && !busy && (
            <p className="px-2 py-6 text-center text-sm text-muted-foreground">{d.starting}</p>
          )}
          {visible.map((m) => (
            <div key={m.id} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap",
                  m.role === "user" ? "bg-accent text-accent-foreground" : "border border-border bg-muted/40",
                )}
              >
                {m.content}
                {m.role === "assistant" && (
                  <span className="mt-1.5 flex items-center gap-2">
                    {ttsSupported && (
                      <button
                        type="button"
                        onClick={() => speakGerman(m.content)}
                        className="text-muted-foreground hover:text-foreground"
                        aria-label={d.listen}
                        title={d.listen}
                      >
                        <Volume2 className="size-3.5" />
                      </button>
                    )}
                    {m.local && (
                      <Badge variant="outline" className="w-fit text-[10px]">
                        {d.aiLocalTag}
                      </Badge>
                    )}
                  </span>
                )}
              </div>
            </div>
          ))}
          {busy && <p className="text-xs text-muted-foreground">{d.thinking}</p>}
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
            placeholder={listening ? d.micListening : d.placeholder}
            disabled={busy}
            className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {micSupported && (
            <Button
              type="button"
              variant={listening ? "accent" : "outline"}
              size="icon"
              aria-label={d.micLabel}
              title={d.micLabel}
              onClick={toggleMic}
              disabled={busy}
            >
              <Mic className={cn("size-4", listening && "animate-pulse")} />
            </Button>
          )}
          <Button type="button" size="icon" onClick={() => void send()} disabled={busy || !input.trim()} aria-label={d.send}>
            <Send className="size-4 rtl:-scale-x-100" strokeWidth={2} />
          </Button>
        </div>
      </Card>
    </div>
  );
}
