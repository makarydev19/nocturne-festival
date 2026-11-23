"use client";

import type { RefObject } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { CHARS, isFinePointer, isReducedNow } from "./prefs";
import { detached, scrambleTo } from "./scramble";

/**
 * Home hero (§5.0): load sequence (0 → 1.8s), glitch scramble, idle glitch, scroll-out scrub and
 * pointer-driven UV haze drift. Reduced motion: nothing runs, everything is in its final state.
 */
export function useHeroIntro(scope: RefObject<HTMLElement | null>, reduced: boolean) {
  useGSAP(
    () => {
      const hero = scope.current;
      if (!hero || isReducedNow()) return;
      const q = <T extends Element = HTMLElement>(sel: string) => hero.querySelector<T>(sel);
      const haze = q("[data-hero-haze]");
      const canvas = q<HTMLCanvasElement>("[data-hero-field]");
      const fieldWrap = canvas?.parentElement ?? null;
      const eyebrow = q("[data-hero-eyebrow]");
      const mega = q("[data-hero-mega]");
      const chars = gsap.utils.toArray<HTMLElement>(hero.querySelectorAll("[data-hero-mega] [data-char]"));
      const lines = gsap.utils.toArray<HTMLElement>(hero.querySelectorAll("[data-hero-line]"));
      const countdown = q("[data-countdown]");
      const ctas = q("[data-hero-cta]");
      const hint = q("[data-scroll-hint]");
      const headerInner = document.querySelector<HTMLElement>("[data-site-header] > div");
      if (!mega || !chars.length) return;

      let idleCall: gsap.core.Tween | null = null;
      let inView = true;

      // ── Idle glitch: every 6–9s, 1–2 chars scramble for 0.25s + one UV clip slice for 120ms (§5.0, §7.4)
      const fireIdle = detached(() => {
        if (inView && !document.hidden) {
          const picks = gsap.utils.shuffle([...chars]).slice(0, gsap.utils.random(1, 2, 1));
          picks.forEach((c) => scrambleTo(c, c.dataset.char ?? "", { duration: 0.25, chars: CHARS.glitch, revealDelay: 0, speed: 1, lock: null, lockWidth: true }));
          const slice = picks[0];
          slice.style.setProperty("--slice", `${gsap.utils.random(5, 80, 1)}%`);
          slice.setAttribute("data-glitch", "");
          gsap.delayedCall(0.12, () => slice.removeAttribute("data-glitch"));
        }
        idleCall = gsap.delayedCall(gsap.utils.random(6, 9), fireIdle);
      });

      // ── Load sequence
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => {
          gsap.set(mega, { clearProps: "clipPath" });
          idleCall = gsap.delayedCall(gsap.utils.random(6, 9), fireIdle);
        },
      });
      if (fieldWrap) tl.fromTo(fieldWrap, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2, ease: "power2.out" }, 0);
      if (haze) tl.fromTo(haze, { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.6 }, 0);
      if (eyebrow) {
        tl.add(
          scrambleTo(eyebrow, eyebrow.textContent ?? "", { duration: 0.9, chars: CHARS.eyebrow, revealDelay: 0.2, speed: 0.6, lock: eyebrow.parentElement }),
          0.1,
        );
      }
      tl.set(mega, { clipPath: "inset(-30% -10% 0% -10%)" }, 0);
      tl.fromTo(chars, { yPercent: 110, rotate: 6, autoAlpha: 1 }, { yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.045 }, 0.15);
      // Glitch scramble: every char independently for 0.35s, random order
      gsap.utils.shuffle(chars.map((_, i) => i)).forEach((ci, order) => {
        const c = chars[ci];
        tl.add(scrambleTo(c, c.dataset.char ?? "", { duration: 0.35, chars: CHARS.glitch, revealDelay: 0, speed: 1, lock: null, lockWidth: true }), 0.55 + order * 0.045);
      });
      if (countdown) tl.fromTo(countdown, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6 }, 1.1);
      if (ctas) tl.fromTo(ctas.children, { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.08 }, 1.25);
      if (headerInner) tl.fromTo(headerInner, { y: -20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, clearProps: "transform,opacity,visibility" }, 1.4);
      if (hint) tl.fromTo(hint, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: "power2.out" }, 1.6);

      // Lines (date, venue, lead): SplitText masked lines, yPercent 100→0 from 0.9s
      lines.forEach((el, i) => {
        gsap.set(el, { autoAlpha: 1 });
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.fromTo(self.lines, { yPercent: 100 }, { yPercent: 0, duration: 0.8, ease: "expo.out", stagger: 0.06, delay: 0.9 + i * 0.06 }),
        });
      });

      // ── Scroll-out scrub (char spread instead of letter-spacing)
      const out = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
      });
      out.to(mega, { yPercent: -30 }, 0);
      out.to(chars, { x: (i: number) => (i - 3.5) * 12 }, 0);
      if (canvas) out.fromTo(canvas, { opacity: 1 }, { opacity: 0.2 }, 0);
      if (countdown) out.to(countdown, { yPercent: -55 }, 0);

      // Idle glitch pauses while the hero is off-screen (and when the tab is hidden, see fireIdle)
      ScrollTrigger.create({ trigger: hero, start: "top bottom", end: "bottom top", onToggle: (s) => (inView = s.isActive) });

      // ── UV haze drifts with the pointer (desktop / fine pointer)
      const cleanups: (() => void)[] = [];
      if (haze && isFinePointer()) {
        const qx = gsap.quickTo(haze, "x", { duration: 1.2, ease: "power3.out" });
        const qy = gsap.quickTo(haze, "y", { duration: 1.2, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          if (!inView) return;
          qx(((e.clientX / window.innerWidth) * 2 - 1) * 30);
          qy(((e.clientY / window.innerHeight) * 2 - 1) * 30);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        cleanups.push(() => window.removeEventListener("pointermove", onMove));
      }

      return () => {
        idleCall?.kill();
        chars.forEach((c) => c.removeAttribute("data-glitch"));
        cleanups.forEach((fn) => fn());
      };
    },
    { dependencies: [reduced], revertOnUpdate: true },
  );
}
