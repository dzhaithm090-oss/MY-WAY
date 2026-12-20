"use client";

import { useEffect, useState } from "react";
import { MyWayIcon, MyWayWordmark, MY_WAY_TAGLINE } from "./Logo";

/**
 * MY WAY entry animation. Mounted once inside the persistent app layout, so it
 * plays on a full load / reload but NOT when navigating between pages (the
 * layout — and this component — stay mounted across client navigation).
 *
 * Sequence (~1.8s): background → mark fade+scale → wordmark fade+slide →
 * tagline fade → smooth fade-out into the app. Honors prefers-reduced-motion
 * (near-instant, no transforms). Renders on the server too (themed background +
 * logo in the first paint) so there is no flash or blank screen.
 */
export function SplashScreen() {
  const [phase, setPhase] = useState<"in" | "out" | "done">("in");

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const exitAt = reduced ? 400 : 1550;
    const doneAt = reduced ? 700 : 2000;

    const t1 = setTimeout(() => setPhase("out"), exitAt);
    const t2 = setTimeout(() => setPhase("done"), doneAt);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden
      data-phase={phase}
      className="myway-splash pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-background"
    >
      <style>{splashCss}</style>
      <MyWayIcon className="myway-splash-mark size-20 shadow-lg shadow-primary/20" />
      <MyWayWordmark className="myway-splash-word text-3xl text-foreground" />
      <span className="myway-splash-tag text-sm font-medium tracking-[0.12em] text-muted-foreground">
        {MY_WAY_TAGLINE}
      </span>
    </div>
  );
}

const splashCss = `
.myway-splash { opacity: 1; transition: opacity .45s ease; }
.myway-splash[data-phase="out"] { opacity: 0; }

.myway-splash-mark { opacity: 0; transform: scale(.82); animation: mywayMarkIn .6s cubic-bezier(.22,.61,.36,1) forwards; }
.myway-splash-word { opacity: 0; transform: translateY(10px); animation: mywayRise .55s ease forwards .45s; }
.myway-splash-tag  { opacity: 0; transform: translateY(6px);  animation: mywayRise .5s ease forwards .9s; }

@keyframes mywayMarkIn { to { opacity: 1; transform: scale(1); } }
@keyframes mywayRise   { to { opacity: 1; transform: translateY(0); } }

@media (prefers-reduced-motion: reduce) {
  .myway-splash { transition: opacity .3s ease; }
  .myway-splash-mark, .myway-splash-word, .myway-splash-tag {
    opacity: 1; transform: none; animation: none;
  }
}
`;
