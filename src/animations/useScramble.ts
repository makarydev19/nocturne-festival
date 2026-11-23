"use client";

import type { RefObject } from "react";
import { ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";
import { isFinePointer, isReducedNow } from "./prefs";
import { detached, scrambleTo } from "./scramble";

/**
 * `useScramble` (§5.0 "Scramble text utility"). Drives every `[data-scramble-root] > [data-scramble]`
 * in a scope: `inView` decodes on ScrollTrigger enter (top 80%, once), `load` decodes 0.35s after mount
 * (page <h1>s, after the route wipe). Hovering a headline replays it (0.6s, 2s cooldown, fine pointers).
 * The animated span is aria-hidden; the accessible name lives in the sr-only sibling.
 */
export function useScramble(scope: RefObject<HTMLElement | null>, reduced: boolean, enabled = true) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root || !enabled || isReducedNow()) return;
      const cleanups: (() => void)[] = [];

      root.querySelectorAll<HTMLElement>("[data-scramble]").forEach((span) => {
        const text = span.dataset.text ?? span.textContent ?? "";
        const host = span.closest<HTMLElement>("[data-scramble-root]") ?? span.parentElement;
        const run = detached((duration: number, delay: number) => scrambleTo(span, text, { duration, delay, lock: host }));
        const mode = span.dataset.scramble;

        if (mode === "load") {
          run(0.9, 0.35);
        } else if (mode === "inView") {
          ScrollTrigger.create({ trigger: host ?? span, start: "top 80%", once: true, onEnter: () => run(0.9, 0) });
        }

        if (host && isFinePointer()) {
          let last = 0;
          const onEnter = () => {
            const now = performance.now();
            if (now - last < 2000 || gsap.isTweening(span)) return;
            last = now;
            run(0.6, 0);
          };
          host.addEventListener("pointerenter", onEnter);
          cleanups.push(() => host.removeEventListener("pointerenter", onEnter));
        }
      });

      return () => cleanups.forEach((fn) => fn());
    },
    { dependencies: [reduced, enabled], revertOnUpdate: true },
  );
}
