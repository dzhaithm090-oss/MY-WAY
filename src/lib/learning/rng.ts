/**
 * Tiny deterministic PRNG helpers, so the Daily Challenge and recall sessions
 * are reproducible for a given seed (e.g. the date) and never "repeat randomly".
 * Pure and dependency-free.
 */

/** FNV-1a-ish string hash → unsigned 32-bit int. */
export function hashSeed(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** mulberry32: a small, fast, deterministic PRNG. Returns values in [0, 1). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministically shuffle a copy of `items` using the given seed. */
export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const out = items.slice();
  const rand = mulberry32(seed);
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Deterministically pick up to `n` items from `items` using a string seed. */
export function seededPick<T>(items: readonly T[], n: number, seed: string): T[] {
  if (n <= 0 || items.length === 0) return [];
  return seededShuffle(items, hashSeed(seed)).slice(0, Math.min(n, items.length));
}
