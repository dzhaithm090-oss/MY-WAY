/**
 * MY WAY AI assistant — interface & integration architecture.
 *
 * The assistant is designed to be available *inside every module* (see
 * docs/ARCHITECTURE.md §5.1). This file defines the storage-agnostic, backend-
 * agnostic contract. Phase F2 ships a temporary LOCAL responder; phase S2 swaps
 * in a server-backed implementation that calls Claude — with the API key kept
 * ONLY in server environment, never in client code — behind this same
 * interface, without changing the UI or any module.
 */

export type AssistantRole = "user" | "assistant";

export interface AssistantMessage {
  id: string;
  role: AssistantRole;
  content: string;
  createdAt: string;
  /** True when produced by the temporary LOCAL responder (not a real model). */
  local?: boolean;
}

/** The user's current location/data, published by the active module. */
export interface AssistantContext {
  /** Module key, e.g. "planner", "german", "dashboard". */
  module: string;
  /** Already-localized label for display, e.g. "Planner". Optional. */
  label?: string;
  /** Arbitrary grounding data (counts, current item, …) for the responder. */
  data?: Record<string, unknown>;
}

export interface AssistantRequest {
  messages: AssistantMessage[];
  context: AssistantContext | null;
  locale: string;
}

export interface AssistantReply {
  content: string;
  /** True when the reply came from the temporary local stub, not a real model. */
  local: boolean;
}

/**
 * Pluggable assistant backend. Implementations: a local offline stub (F2) and,
 * later, a server-backed Claude implementation (S2). The app depends only on
 * this interface, so swapping backends touches no module or UI code.
 */
export interface AssistantBackend {
  readonly id: string;
  respond(request: AssistantRequest): Promise<AssistantReply>;
}
