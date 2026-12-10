"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * The shared tick clock for the hero scenes.
 *
 * Returns the current tick, looping 0 … end-1 every `tick` ms.
 * - Reduced motion: returns `staticFrame` and never starts the interval.
 * - Pauses while the scene is off-screen (IntersectionObserver, threshold 0.2,
 *   when a `target` ref is given) and while the tab is hidden.
 */
export function useSceneClock(
  end: number,
  tick = 250,
  staticFrame = end - 2,
  target?: RefObject<Element | null>,
): number {
  const [t, setT] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(staticFrame);
      return;
    }

    let onScreen = true;
    let id: ReturnType<typeof setInterval> | null = null;

    const sync = () => {
      const run = onScreen && !document.hidden;
      if (run && id === null) {
        id = setInterval(() => setT((v) => (v + 1) % end), tick);
      } else if (!run && id !== null) {
        clearInterval(id);
        id = null;
      }
    };

    let io: IntersectionObserver | null = null;
    const el = target?.current;
    if (el && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        ([entry]) => {
          onScreen = entry.isIntersecting;
          sync();
        },
        { threshold: 0.2 },
      );
      io.observe(el);
    }

    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      document.removeEventListener("visibilitychange", sync);
      io?.disconnect();
      if (id !== null) clearInterval(id);
    };
  }, [end, tick, staticFrame, target]);

  return t;
}

export default useSceneClock;
