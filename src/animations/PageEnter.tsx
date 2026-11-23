"use client";

import { animate } from "motion/react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { ease } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { PageReadyContext } from "./PageReady";
import { isReducedNow } from "./prefs";
import { consumePendingEnter } from "./routeFlags";
import { useReveal } from "./useReveal";
import { useScramble } from "./useScramble";

/**
 * Page wrapper rendered by `app/template.tsx` (§5.11 step 3).
 * - After a column wipe: opacity 0→1, y 40→0 (0.7s, expo-out, 0.25s delay). Reduced: 150ms crossfade.
 * - First load / back-forward: no enter animation (the hero owns the load sequence).
 * - Owns the page-level `data-reveal` and `data-scramble` engines. With cacheComponents, Next keeps up to
 *   3 routes mounted inside <Activity>: effects clean up when a page is hidden and re-run when it is shown,
 *   so every trigger is created once per visible page and killed with it.
 */
export function PageEnter({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const pathname = usePathname();
  // The page segment can hydrate in a later commit than this template wrapper (it suspends in `next dev`).
  // The reveal/scramble engines mutate the DOM (SplitText, inline styles), so they wait for the page's
  // <PageReady /> marker; otherwise React reports a hydration mismatch. Failsafe after 3s.
  const [pageReady, setPageReady] = useState(false);
  const markReady = useCallback(() => setPageReady(true), []);
  useEffect(() => {
    if (pageReady) return;
    const id = window.setTimeout(markReady, 3000);
    return () => window.clearTimeout(id);
  }, [pageReady, markReady]);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const kind = consumePendingEnter();
    let controls: ReturnType<typeof animate> | null = null;
    if (kind === "wipe" && !isReducedNow()) {
      controls = animate(el, { opacity: [0, 1], y: [40, 0] }, { duration: 0.7, ease: ease.outExpo, delay: 0.25 });
    } else if (kind) {
      controls = animate(el, { opacity: [0, 1] }, { duration: 0.15 });
    }
    const clear = () => {
      el.style.transform = "";
      el.style.opacity = "";
    };
    controls?.then(() => {
      clear();
      ScrollTrigger.refresh();
    });
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      controls?.stop();
      clear();
    };
  }, [pathname]);

  useReveal(ref, reduced, { enabled: pageReady });
  useScramble(ref, reduced, pageReady);

  return (
    <PageReadyContext.Provider value={markReady}>
      <div ref={ref} data-page-enter="">
        {children}
      </div>
    </PageReadyContext.Provider>
  );
}
