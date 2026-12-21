/**
 * Shared Learning Engine — Knowledge Map data (Phase 1), pure computation.
 *
 * Produces a data-driven map (not a static drawing) per domain: one node per
 * topic group, carrying how many cards exist, how many were attempted and the
 * learner's accuracy, plus a mastery state. Built from read-only cards and the
 * engine's own attempts. Rendering is a later phase.
 */
import type { RecallCard, LearnDomain } from "./types";
import type { LearnAttempt } from "@/lib/db/types";

export type MasteryState = "untouched" | "weak" | "learning" | "mastered";

export interface KnowledgeNode {
  group: string;
  cardCount: number;
  attempted: number;
  accuracy: number; // 0..1 over attempts in this group
  state: MasteryState;
}

export interface KnowledgeMap {
  domain: LearnDomain;
  nodes: KnowledgeNode[];
}

function stateFor(attempted: number, accuracy: number): MasteryState {
  if (attempted === 0) return "untouched";
  if (accuracy >= 0.85) return "mastered";
  if (accuracy >= 0.5) return "learning";
  return "weak";
}

export function buildKnowledgeMap(
  domain: LearnDomain,
  cards: readonly RecallCard[],
  attempts: readonly LearnAttempt[],
): KnowledgeMap {
  const cardGroup = new Map<string, string>();
  const groups = new Map<string, { cardCount: number }>();
  for (const c of cards) {
    cardGroup.set(c.id, c.group);
    const g = groups.get(c.group) ?? { cardCount: 0 };
    g.cardCount += 1;
    groups.set(c.group, g);
  }

  const stat = new Map<string, { attempted: number; correct: number }>();
  for (const a of attempts) {
    if (a.domain !== domain) continue;
    const group = a.sourceId ? cardGroup.get(a.sourceId) : undefined;
    if (!group) continue;
    const s = stat.get(group) ?? { attempted: 0, correct: 0 };
    s.attempted += 1;
    s.correct += a.correct ? 1 : 0;
    stat.set(group, s);
  }

  const nodes: KnowledgeNode[] = [...groups.entries()]
    .map(([group, g]) => {
      const s = stat.get(group) ?? { attempted: 0, correct: 0 };
      const accuracy = s.attempted > 0 ? s.correct / s.attempted : 0;
      return {
        group,
        cardCount: g.cardCount,
        attempted: s.attempted,
        accuracy: Math.round(accuracy * 100) / 100,
        state: stateFor(s.attempted, accuracy),
      };
    })
    .sort((a, b) => a.group.localeCompare(b.group));

  return { domain, nodes };
}
