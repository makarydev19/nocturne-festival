"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { isReducedNow } from "./prefs";
import { scrambleTo } from "./scramble";

/**
 * Stage map draw-on (§5.4), one timeline played once at `top 75%`:
 * dot grid → site outline draw (then crossfades to a dashed copy) → zones (TH, CT, VA, YA)
 * → pins (back.out) → labels decode → walking routes draw (then crossfade to their dashes).
 * Reduced motion: no-op (map fully drawn on render). Hover/focus linking stays React state.
 */
export function useStageMapReveal(scope: RefObject<HTMLElement | null>, reduced: boolean) {
  useGSAP(
    () => {
      const root = scope.current;
      const svg = root?.querySelector<SVGSVGElement>("[data-stage-map]");
      if (!svg || isReducedNow()) return;
      const q = <T extends Element>(sel: string) => Array.from(svg.querySelectorAll<T>(sel));
      const grid = svg.querySelector("[data-map-grid]");
      const outline = svg.querySelector<SVGPathElement>("[data-map-outline]");
      const zoneOrder = ["TH", "CT", "VA", "YA"];
      const zones = zoneOrder
        .map((id) => svg.querySelector(`[data-stage-zone="${id}"] [data-zone-reveal]`))
        .filter((z): z is Element => !!z);
      const dots = q<SVGCircleElement>("[data-pin-dot]");
      const labels = q<SVGTextElement>("[data-stage-label]");
      const routes = q<SVGPathElement>("[data-stage-route]");
      const extras = [svg.querySelector("[data-map-gate]"), svg.querySelector("[data-map-compass]"), svg.querySelector("[data-map-deco]")].filter(Boolean);

      // Draw a dashed path solid via dashoffset, then crossfade to a dashed clone of itself.
      const clones: SVGPathElement[] = [];
      const drawThenDash = (path: SVGPathElement, duration: number, drawEase: string) => {
        const len = path.getTotalLength();
        const clone = path.cloneNode() as SVGPathElement;
        clone.removeAttribute("data-map-outline");
        clone.removeAttribute("data-stage-route");
        clone.style.opacity = "0";
        path.after(clone);
        clones.push(clone);
        const t = gsap.timeline();
        t.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration, ease: drawEase });
        t.to(path, { opacity: 0, duration: 0.4, ease: "power1.inOut" });
        t.to(clone, { opacity: 1, duration: 0.4, ease: "power1.inOut" }, "<");
        return t;
      };

      const labelText = labels.map((l) => l.textContent ?? "");
      gsap.set(labels, { autoAlpha: 0 });

      const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: "top 75%", once: true } });
      if (grid) tl.fromTo(grid, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, 0);
      if (extras.length) tl.fromTo(extras, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, 0.2);
      if (outline) tl.add(drawThenDash(outline, 1.4, "power2.inOut"), 0.1);
      tl.fromTo(zones, { scale: 0.92, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: 0.6, ease: "expo.out", stagger: 0.12 }, 0.6);
      tl.fromTo(dots, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.5, ease: "back.out(2)", stagger: 0.12 }, ">-0.3");
      labels.forEach((l, i) => {
        tl.set(l, { autoAlpha: 1 }, `<+=${i === 0 ? 0 : 0.1}`);
        tl.add(scrambleTo(l, labelText[i], { duration: 0.5, revealDelay: 0.1, speed: 0.8, lock: null }), "<");
      });
      routes.forEach((r, i) => tl.add(drawThenDash(r, 1, "power2.out"), i === 0 ? ">-0.2" : "<+=0.15"));

      return () => clones.forEach((c) => c.remove());
    },
    { dependencies: [reduced], revertOnUpdate: true },
  );
}
