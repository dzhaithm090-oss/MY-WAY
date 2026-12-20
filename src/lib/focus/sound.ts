/**
 * Optional, best-effort phase-end chime via the Web Audio API — no asset file.
 * Browsers gate audio behind a user gesture, so `primeAudio()` is called on
 * the user's Start action to unlock the context; `playChime()` then works for
 * subsequent automatic phase transitions. Everything is wrapped so a blocked
 * or unsupported context fails silently (the sound is optional).
 */

type AudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

let ctx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    const w = window as AudioWindow;
    const Ctor = window.AudioContext ?? w.webkitAudioContext;
    if (!Ctor) return null;
    ctx = ctx ?? new Ctor();
    return ctx;
  } catch {
    return null;
  }
}

/** Unlock/resume the audio context from a user gesture (e.g. Start). */
export function primeAudio(): void {
  const c = getContext();
  if (c && c.state === "suspended") void c.resume();
}

/** Play a short two-tone chime. Silent no-op if audio is unavailable/blocked. */
export function playChime(): void {
  const c = getContext();
  if (!c) return;
  try {
    if (c.state === "suspended") void c.resume();
    const now = c.currentTime;
    const gain = c.createGain();
    gain.connect(c.destination);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);

    const osc = c.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.setValueAtTime(1175, now + 0.18);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.52);
  } catch {
    /* ignore */
  }
}
