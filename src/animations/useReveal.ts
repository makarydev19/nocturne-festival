"use client";

import type { RefObject } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { isReducedNow } from "./prefs";
import { detached, scrambleTo } from "./scramble";

/** JS has taken over this element's initial state (CSS pre-hide in globals.css stops applying). */
const READY = "data-motion-ready";
/** The reveal finished; the element is never hidden again (survives Activity hide / re-show). */
const DONE = "data-revealed";

const finishers = new WeakMap<Element, () => void>();

/**
 * Immediately completes a pending reveal (used before Framer Motion takes over a list, e.g. lineup filters,
 * so the two libraries never fight over the same element).
 */
export function revealNow(el: Element | null | undefined) {
  if (!el) return;
  finishers.get(el)?.();
  el.querySelectorAll<HTMLElement>(`[data-reveal="rule"]:not([${DONE}])`).forEach((r) => {
    gsap.killTweensOf(r);
    gsap.set(r, { clearProps: "transform" });
    r.setAttribute(DONE, "");
  });
}

interface RevealOptions {
  /** Lower = refreshed later. Footer triggers use a negative value so they measure after the page pin. */
  refreshPriority?: number;
  /** When false the engine waits (e.g. until the scoped subtree has hydrated). Default true. */
  enabled?: boolean;
}

/**
 * Generic `data-reveal` engine (§5.2). Scans a scope for `lines | fade-up | stagger | label | rule`
 * and attaches once-only ScrollTriggers. Initial hidden states only exist while
 * `html.js-motion:not(.reduced)` and are dropped as soon as the element is `data-revealed`.
 * Reduced motion (OS or Pause toggle): no-op, everything is in its final state.
 */
export function useReveal(scope: RefObject<HTMLElement | null>, reduced: boolean, opts: RevealOptions = {}) {
  const priority = opts.refreshPriority ?? 0;
  const enabled = opts.enabled ?? true;

  useGSAP(
    () => {
      const root = scope.current;
      if (!root || !enabled || isReducedNow()) return;
      const all = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]")).filter((el) => !el.hasAttribute(DONE));
      const of = (kind: string) => all.filter((el) => el.dataset.reveal === kind);
      const done = (el: Element) => {
        el.setAttribute(DONE, "");
        finishers.delete(el);
      };

      // ── lines: SplitText masked lines (autoSplit re-splits on resize / font swap, keeping progress)
      for (const el of of("lines")) {
        el.setAttribute(READY, "");
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 105,
              duration: 0.9,
              ease: "expo.out",
              stagger: 0.06,
              scrollTrigger: { trigger: el, start: "top 85%", once: true, refreshPriority: priority },
              onComplete: () => done(el),
            });
          },
        });
      }

      // ── fade-up
      // Hidden states use opacity only (never visibility), so links inside not-yet-revealed content stay
      // in the tab order; focusing one completes its reveal (see the focusin handler below).
      for (const el of of("fade-up")) {
        el.setAttribute(READY, "");
        const tween = gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true, refreshPriority: priority },
            onComplete: () => {
              gsap.set(el, { clearProps: "transform,opacity,visibility" });
              done(el);
            },
          },
        );
        finishers.set(el, () => {
          tween.scrollTrigger?.kill();
          tween.progress(1);
        });
      }

      // ── stagger: direct children, batched so long lists (42 lineup rows) reveal as they enter
      for (const el of of("stagger")) {
        const kids = Array.from(el.children) as HTMLElement[];
        if (!kids.length) continue;
        gsap.set(kids, { y: 32, opacity: 0 });
        el.setAttribute(READY, "");
        let remaining = kids.length;
        const batch = ScrollTrigger.batch(kids, {
          start: "top 92%",
          once: true,
          onEnter: detached((items: Element[]) => {
            gsap.to(items, {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.08,
              overwrite: true,
              onComplete: () => {
                gsap.set(items, { clearProps: "transform,opacity,visibility" });
                remaining -= items.length;
                if (remaining <= 0) done(el);
              },
            });
          }),
        });
        finishers.set(el, () => {
          batch.forEach((t) => t.kill());
          gsap.killTweensOf(kids);
          gsap.set(kids, { clearProps: "transform,opacity,visibility" });
          done(el);
        });
      }

      // ── label: mono labels decode in place (same length → no reflow; height locked anyway)
      for (const el of of("label")) {
        const text = el.textContent ?? "";
        el.setAttribute(READY, "");
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          refreshPriority: priority,
          onEnter: detached(() => {
            scrambleTo(el, text, { duration: 0.6, revealDelay: 0.2, speed: 0.6 });
            done(el);
          }),
        });
      }

      // ── keyboard: focusing an element inside a pending reveal finishes that reveal immediately
      const onFocusIn = (e: FocusEvent) => {
        for (let n = e.target as Element | null; n && n !== root; n = n.parentElement) finishers.get(n)?.();
      };
      root.addEventListener("focusin", onFocusIn);

      // ── rule: 1px borders draw from the left
      const rules = of("rule");
      if (rules.length) {
        gsap.set(rules, { scaleX: 0, transformOrigin: "0% 50%" });
        rules.forEach((r) => r.setAttribute(READY, ""));
        ScrollTrigger.batch(rules, {
          start: "top 95%",
          once: true,
          onEnter: detached((items: Element[]) => {
            gsap.to(items, {
              scaleX: 1,
              duration: 1,
              ease: "expo.inOut",
              stagger: 0.05,
              onComplete: () => {
                gsap.set(items, { clearProps: "transform" });
                items.forEach(done);
              },
            });
          }),
        });
      }

      return () => root.removeEventListener("focusin", onFocusIn);
    },
    { dependencies: [reduced, enabled], revertOnUpdate: true },
  );
}
