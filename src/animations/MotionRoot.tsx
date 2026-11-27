"use client";

import Lenis from "lenis";
import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { setLenis, scrollToTarget } from "./lenis";
import { DESKTOP_QUERY, isFinePointer, isReducedNow, isTouchDevice } from "./prefs";
import { scrambleTo } from "./scramble";
import { useReveal } from "./useReveal";

/**
 * Global motion layer, mounted once in the root layout (it survives route changes, so Lenis, the
 * ticker bridge and the chrome effects are created exactly once and torn down on unmount):
 * - Lenis smooth scroll driven by gsap.ticker, feeding ScrollTrigger (§5 libraries). Off when reduced,
 *   and off on touch-first devices: with `syncTouch: false` it never smoothed touch there, it only
 *   added non-passive window touch listeners (each touch scroll waited on the main thread) and an
 *   <html> class rewrite (full style recalc) at each scroll start / stop. Anchors still ease natively.
 * - Same-page anchor links (`#top`, `#faq` …) scroll through Lenis.
 * - ScrollTrigger.refresh() once web fonts are ready.
 * - Header hide on scroll down / show on scroll up past 400px (§5.9).
 * - Nav link hover scramble (§5.9).
 * - Footer: `data-reveal` engine + giant wordmark scrub with lime clip sweep (§5.8).
 */
export function MotionRoot() {
  const reduced = usePrefersReducedMotion();
  const footerRef = useRef<HTMLElement | null>(null);

  // Boot marker: from here on, CSS pre-hide rules stop applying (JS owns initial states).
  useLayoutEffect(() => {
    document.documentElement.classList.add("motion-booted");
    footerRef.current = document.querySelector<HTMLElement>("[data-site-footer]");
  }, []);

  // ── Lenis ⇄ GSAP ticker ⇄ ScrollTrigger
  useEffect(() => {
    if (reduced || isReducedNow() || isTouchDevice()) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, syncTouch: false, autoRaf: false });
    setLenis(lenis);
    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    lenis.on("scroll", ScrollTrigger.update);
    return () => {
      gsap.ticker.remove(onTick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      setLenis(null);
    };
  }, [reduced]);

  // ── Fonts → refresh measurements once
  useEffect(() => {
    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) ScrollTrigger.refresh();
    });
    return () => {
      alive = false;
    };
  }, []);

  // ── Plain same-page anchors (back to top, etc.) through Lenis
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash || url.hash === "#main") return;
      const id = decodeURIComponent(url.hash.slice(1));
      const target = id === "top" ? 0 : document.getElementById(id);
      if (target === null) return;
      e.preventDefault();
      scrollToTarget(target, { offset: -72 });
      window.history.replaceState(window.history.state, "", url.hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // ── Header: hide on scroll down, show on scroll up (power3.out 0.4s)
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-site-header]");
    if (!header || reduced || isReducedNow()) return;
    let last = window.scrollY;
    let hidden = false;
    const set = (hide: boolean) => {
      if (hide === hidden) return;
      hidden = hide;
      gsap.to(header, { yPercent: hide ? -100 : 0, duration: 0.4, ease: "power3.out", overwrite: true });
    };
    const onScroll = () => {
      const y = window.scrollY;
      const d = y - last;
      if (Math.abs(d) < 4) return;
      last = y;
      if (y < 400 || d < 0) set(false);
      else if (!header.contains(document.activeElement) && !document.getElementById("mobile-menu")) set(true);
    };
    const onFocus = () => set(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    header.addEventListener("focusin", onFocus);
    return () => {
      window.removeEventListener("scroll", onScroll);
      header.removeEventListener("focusin", onFocus);
      gsap.killTweensOf(header);
      gsap.set(header, { clearProps: "transform" });
    };
  }, [reduced]);

  // ── Nav link hover scramble (0.3s, uppercase pool; width frozen so the nav never shifts)
  useEffect(() => {
    if (reduced || isReducedNow() || !isFinePointer()) return;
    const onOver = (e: PointerEvent) => {
      const span = (e.target as Element | null)?.closest?.("[data-nav-link]") as HTMLElement | null;
      if (!span) return;
      const from = e.relatedTarget as Node | null;
      const link = span.closest("a");
      if (from && link?.contains(from)) return;
      if (gsap.isTweening(span)) return;
      const text = (span.dataset.text ??= span.textContent ?? "");
      scrambleTo(span, text, { duration: 0.3, revealDelay: 0, speed: 1, lock: null, lockWidth: true });
    };
    document.addEventListener("pointerover", onOver);
    return () => document.removeEventListener("pointerover", onOver);
  }, [reduced]);

  // ── Footer reveals (measured after the page's pin → negative refresh priority)
  useReveal(footerRef, reduced, { refreshPriority: -10 });

  // ── Footer giant wordmark: chars rise on scrub, then a lime fill sweeps through (clip-path)
  useGSAP(
    () => {
      const footer = footerRef.current;
      if (!footer || isReducedNow()) return;
      const wrap = footer.querySelector<HTMLElement>("[data-footer-wordmark-wrap]");
      const chars = footer.querySelectorAll<HTMLElement>("[data-footer-wordmark] [data-char]");
      const fill = footer.querySelector<HTMLElement>("[data-footer-wordmark-fill]");
      const fillChars = fill?.querySelectorAll<HTMLElement>("[data-char]");
      if (!wrap || !chars.length || !fill || !fillChars) return;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        // Phones / tablets: the wordmark is only ~80px tall, so "bottom bottom" was an ~80px scrub that a
        // single flick crossed in a frame or two (the chars and the lime sweep just popped in). Below
        // desktop, run it to the end of the page (~3x the range) with a short catch-up instead.
        scrollTrigger: window.matchMedia(DESKTOP_QUERY).matches
          ? { trigger: wrap, start: "top bottom", end: "bottom bottom", scrub: true, refreshPriority: -10 }
          : { trigger: wrap, start: "top bottom", end: "max", scrub: 0.6, refreshPriority: -10 },
      });
      tl.fromTo([chars, fillChars], { yPercent: 60 }, { yPercent: 0, duration: 0.7, stagger: (i) => (i % chars.length) * 0.04 }, 0);
      tl.fromTo(fill, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.42 }, ">");
    },
    { dependencies: [reduced], revertOnUpdate: true },
  );

  return null;
}
