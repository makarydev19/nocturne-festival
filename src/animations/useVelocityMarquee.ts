"use client";

import type { RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { isFinePointer, isReducedNow } from "./prefs";

/**
 * Velocity marquee (§5.1). One gsap.ticker callback moves each `[data-marquee-row]` by
 * `speed * dir * boost * dt`, wrapped to the width of one copy. A single ScrollTrigger reads scroll velocity:
 * boost = clamp(1, 6, 1 + |v|/400) (quickTo 0.6s), skewX = clamp(-12, 12, v / -150) (quickTo 0.5s),
 * scrolling up reverses both rows. Hover slows to 0.25× (0.4s). The ticker only runs while the section
 * is on screen. Reduced motion: static rows (overflow clipped), no skew.
 */
export function useVelocityMarquee(scope: RefObject<HTMLElement | null>, reduced: boolean) {
  useGSAP(
    () => {
      const section = scope.current;
      if (!section || isReducedNow()) return;
      const rows = Array.from(section.querySelectorAll<HTMLElement>("[data-marquee-row]"));
      if (!rows.length) return;

      const state = { boost: 1, hover: 1, dir: 1 };
      const setBoost = gsap.quickTo(state, "boost", { duration: 0.6, ease: "power3.out" });
      const items = rows.map((row) => {
        const copy = row.querySelector<HTMLElement>("[data-marquee-copy]");
        return {
          row,
          dir: Number(row.dataset.direction) || -1,
          speed: Number(row.dataset.speed) || 60,
          width: copy?.offsetWidth ?? row.offsetWidth / 2,
          x: 0,
          setX: gsap.quickSetter(row, "x", "px") as (v: number) => void,
          skew: gsap.quickTo(row, "skewX", { duration: 0.5, ease: "power3.out" }),
        };
      });
      const measure = () => items.forEach((it) => (it.width = it.row.querySelector<HTMLElement>("[data-marquee-copy]")?.offsetWidth ?? it.width));

      let lastVelocityAt = 0;
      let settled = true;
      const tick = (_t: number, deltaMs: number) => {
        const dt = Math.min(deltaMs, 50) / 1000;
        if (!settled && performance.now() - lastVelocityAt > 140) {
          settled = true;
          setBoost(1);
          items.forEach((it) => it.skew(0));
        }
        for (const it of items) {
          if (!it.width) continue;
          it.x = gsap.utils.wrap(-it.width, 0, it.x + it.speed * it.dir * state.dir * state.boost * state.hover * dt);
          it.setX(it.x);
        }
      };

      let ticking = false;
      const play = (on: boolean) => {
        if (on === ticking) return;
        ticking = on;
        rows.forEach((r) => (r.style.willChange = on ? "transform" : ""));
        if (on) gsap.ticker.add(tick);
        else gsap.ticker.remove(tick);
      };

      ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => play(self.isActive),
        onUpdate: (self) => {
          const v = self.getVelocity();
          if (Math.abs(v) < 1) return;
          lastVelocityAt = performance.now();
          settled = false;
          state.dir = v < 0 ? -1 : 1;
          setBoost(gsap.utils.clamp(1, 6, 1 + Math.abs(v) / 400));
          const sk = gsap.utils.clamp(-12, 12, v / -150);
          items.forEach((it) => it.skew(sk));
        },
        onRefresh: measure,
      });

      const cleanups: (() => void)[] = [];
      if (isFinePointer()) {
        const enter = () => gsap.to(state, { hover: 0.25, duration: 0.4, ease: "power3.out", overwrite: "auto" });
        const leave = () => gsap.to(state, { hover: 1, duration: 0.4, ease: "power3.out", overwrite: "auto" });
        section.addEventListener("pointerenter", enter);
        section.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          section.removeEventListener("pointerenter", enter);
          section.removeEventListener("pointerleave", leave);
        });
      }

      return () => {
        play(false);
        cleanups.forEach((fn) => fn());
      };
    },
    { dependencies: [reduced], revertOnUpdate: true },
  );
}
