"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageProvider";
import { newId, nowIso } from "@/lib/db/ids";
import { localAssistant } from "@/lib/assistant/localResponder";
import { routeModuleFromPath, resolveContext } from "@/lib/assistant/context";
import type {
  AssistantBackend,
  AssistantContext,
  AssistantMessage,
} from "@/lib/assistant/types";

/**
 * Active assistant backend. Phase F2 ships the offline LOCAL stub. In phase S2
 * a server-backed implementation (calling Claude with a key kept only in server
 * env) is swapped in here, behind the same AssistantBackend interface via
 * `/api/assistant` — the provider API, the panel and module code do not change.
 */
const backend: AssistantBackend = localAssistant;

interface AssistantContextValue {
  open: boolean;
  setOpen: (value: boolean) => void;
  toggle: () => void;
  messages: AssistantMessage[];
  busy: boolean;
  send: (text: string) => Promise<void>;
  clear: () => void;
  /** The active grounding context (registered module, else route-derived). */
  context: AssistantContext;
  /** Used by `useAssistantContext` so a module can publish richer context. */
  setRegisteredContext: (ctx: AssistantContext | null) => void;
  backendId: string;
}

const AssistantCtx = createContext<AssistantContextValue | null>(null);

export function AssistantProvider({ children }: { children: React.ReactNode }) {
  const { locale } = useLanguage();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [registered, setRegistered] = useState<AssistantContext | null>(null);

  const routeModule = routeModuleFromPath(pathname ?? "/");
  const context = useMemo(
    () => resolveContext(registered, routeModule),
    [registered, routeModule],
  );

  // Refs keep `send` stable while always reading the latest history/context.
  // Synced in effects (never during render) so the ref rule is satisfied.
  const messagesRef = useRef(messages);
  const contextRef = useRef(context);
  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);
  useEffect(() => {
    contextRef.current = context;
  }, [context]);

  const send = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content || busy) return;
      const userMsg: AssistantMessage = {
        id: newId(),
        role: "user",
        content,
        createdAt: nowIso(),
      };
      const history = [...messagesRef.current, userMsg];
      setMessages(history);
      setBusy(true);
      try {
        const reply = await backend.respond({
          messages: history,
          context: contextRef.current,
          locale,
        });
        setMessages((prev) => [
          ...prev,
          {
            id: newId(),
            role: "assistant",
            content: reply.content,
            createdAt: nowIso(),
            local: reply.local,
          },
        ]);
      } finally {
        setBusy(false);
      }
    },
    [busy, locale],
  );

  const clear = useCallback(() => setMessages([]), []);
  const toggle = useCallback(() => setOpen((v) => !v), []);

  const value = useMemo<AssistantContextValue>(
    () => ({
      open,
      setOpen,
      toggle,
      messages,
      busy,
      send,
      clear,
      context,
      setRegisteredContext: setRegistered,
      backendId: backend.id,
    }),
    [open, toggle, messages, busy, send, clear, context],
  );

  return <AssistantCtx.Provider value={value}>{children}</AssistantCtx.Provider>;
}

export function useAssistant(): AssistantContextValue {
  const ctx = useContext(AssistantCtx);
  if (!ctx) {
    throw new Error("useAssistant must be used within an AssistantProvider");
  }
  return ctx;
}

/**
 * Modules call this to publish their current context to the assistant. The
 * context is cleared automatically when the module unmounts, falling back to
 * the route-derived module.
 */
export function useAssistantContext(ctx: AssistantContext): void {
  const { setRegisteredContext } = useAssistant();
  const serialized = JSON.stringify(ctx);
  useEffect(() => {
    setRegisteredContext(JSON.parse(serialized) as AssistantContext);
    return () => setRegisteredContext(null);
  }, [serialized, setRegisteredContext]);
}
