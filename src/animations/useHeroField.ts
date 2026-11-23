"use client";

import { useEffect, type RefObject } from "react";
import { drawHeroField, type HeroFieldPointer } from "@/lib/heroField";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { isReducedNow } from "./prefs";

/**
 * HeroField RAF loop (§4.1). Draws with `drawHeroField`, DPR capped at 2, resizes via ResizeObserver.
 * - Runs only while the canvas is on screen (IntersectionObserver) and the tab is visible.
 * - Mobile (<768px): 28 lines × 80 points, ≤30fps (every other frame).
 * - Pointer bulge: pointer position lerped at 0.08 per frame, strength eases in/out on enter/leave.
 * - Reduced motion / Pause toggle: a single static frame at t=0 (loop never starts or is stopped).
 */
export function useHeroField(ref: RefObject<HTMLCanvasElement | null>, lines?: number) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let mobile = false;
    let t = 0;
    const pointer: HeroFieldPointer = { x: -9999, y: -9999, strength: 0 };
    const target: HeroFieldPointer = { x: -9999, y: -9999, strength: 0 };

    const draw = () =>
      drawHeroField(ctx, w, h, t, { lines: lines ?? (mobile ? 28 : 48), points: mobile ? 80 : 120, pointer: pointer.strength > 0.001 ? pointer : null });

    const size = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      mobile = w < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    size();
    draw();

    const animated = !reduced && !isReducedNow();
    let raf = 0;
    let running = false;
    let onScreen = true;
    let last = 0;
    let frame = 0;

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      t += dt;
      frame++;
      if (mobile && frame % 2) return; // ≤30fps on mobile
      pointer.x += (target.x - pointer.x) * 0.08;
      pointer.y += (target.y - pointer.y) * 0.08;
      pointer.strength += (target.strength - pointer.strength) * 0.08;
      draw();
    };
    const start = () => {
      if (running || !animated || !onScreen || document.hidden) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const ro = new ResizeObserver(() => {
      size();
      draw();
    });
    ro.observe(canvas);

    if (!animated) {
      return () => ro.disconnect();
    }

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    const host = canvas.closest<HTMLElement>("[data-hero]") ?? canvas;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      if (target.strength === 0) {
        pointer.x = e.clientX - r.left;
        pointer.y = e.clientY - r.top;
      }
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      target.strength = 1;
    };
    const onLeave = () => {
      target.strength = 0;
    };
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [ref, lines, reduced]);
}
