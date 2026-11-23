"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Live poster glitch (§5.3): while the cursor poster is visible, the glitch slice's clip strip jumps
 * through 3 random y positions every 1.2s (0.08s per jump, stepped). Position shift only, never a
 * luminance flash. Returns a ref for the poster wrapper.
 */
export function usePosterGlitch(active: boolean, key: string | null) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!active || !root) return;
    let timers: number[] = [];
    const cycle = () => {
      const strips = root.querySelectorAll<SVGRectElement>("[data-poster-glitch-strip]");
      const strip = strips[strips.length - 1];
      if (!strip || document.hidden) return;
      const base = strip.getAttribute("y") ?? "120";
      timers = [0, 80, 160].map((ms) =>
        window.setTimeout(() => strip.setAttribute("y", String(Math.round(gsap.utils.random(40, 280)))), ms),
      );
      timers.push(window.setTimeout(() => strip.setAttribute("y", base), 240));
    };
    const id = window.setInterval(cycle, 1200);
    return () => {
      window.clearInterval(id);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [active, key]);

  return ref;
}
