"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import { DESKTOP_QUERY, isReducedNow } from "./prefs";

type Loop = gsap.core.Timeline;

/** section → "active panel changed" callback owned by the live gsap context */
const syncers = new WeakMap<HTMLElement, (i: number) => void>();

/** Idle loop for one panel visual (§5.5). Created paused; played only while that panel is active. */
function buildLoop(panel: Element): Loop | null {
  const tl = gsap.timeline({ paused: true });
  const bars = panel.querySelectorAll("[data-exp-anim='bars'] rect");
  const beams = panel.querySelector("[data-exp-anim='beams']");
  const dots = Array.from(panel.querySelectorAll<SVGCircleElement>("[data-exp-anim='dots'] circle"));
  const sun = panel.querySelector("[data-exp-anim='sun']");
  if (bars.length) {
    tl.to(bars, { scaleY: 0.85, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: { each: 0.04, yoyo: true, repeat: -1 } }, 0);
  } else if (beams) {
    tl.fromTo(beams, { rotation: -2 }, { rotation: 2, svgOrigin: "400 -40", duration: 4, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);
  } else if (dots.length) {
    // 20 random dots change opacity every 0.6s (soft, small: no flashing)
    tl.to({}, {
      duration: 0.6,
      repeat: -1,
      onRepeat: () => {
        gsap.utils.shuffle([...dots]).slice(0, 20).forEach((d) => gsap.to(d, { opacity: gsap.utils.random(0.25, 1), duration: 0.5, ease: "sine.inOut" }));
      },
    });
  } else if (sun) {
    tl.to(sun, { y: -12, duration: 6, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);
  } else return null;
  return tl;
}

/**
 * Experience (§5.5). Desktop ≥1024 (motion on): the section pins for +=300% with scrub 0.8 and snap
 * to each panel; panels are stacked into one grid cell (`data-exp-pinned`), each incoming panel wipes up
 * with clip-path while its visual settles from 1.15 and its title chars rise; the outgoing panel scales to
 * .94 / fades to .3. Active index is reported through `onActive` (counter scramble + progress live in React).
 * Mobile/tablet: no pin, panels fade up and visuals settle from 1.08. Idle loops run only for the active
 * panel while the section is on screen. Reduced motion: nothing (static stacked panels).
 */
export function useExperiencePin(scope: RefObject<HTMLElement | null>, reduced: boolean, active: number, onActive: (i: number) => void) {
  // Plain layout effect (not useGSAP): the gsap.matchMedia lives at top level instead of nested inside a
  // useGSAP context, which avoided a context cycle when Activity hides / re-shows the page.
  useLayoutEffect(
    () => {
      const section = scope.current;
      if (!section || isReducedNow()) return;
      const panels = Array.from(section.querySelectorAll<HTMLElement>("[data-exp-panel]"));
      const pin = section.querySelector<HTMLElement>("[data-exp-pin]");
      if (!panels.length || !pin) return;

      const ctx = gsap.context(() => {});
      const loops = panels.map(buildLoop);
      let onScreen = false;
      let current = 0;
      const syncLoops = () => loops.forEach((l, i) => (onScreen && i === current ? l?.play() : l?.pause()));
      syncers.set(section, (i: number) => {
        current = i;
        syncLoops();
      });
      ctx.add(() => {
        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onToggle: (s) => {
            onScreen = s.isActive;
            syncLoops();
          },
        });
      });

      const mm = gsap.matchMedia();
      mm.add(DESKTOP_QUERY, () => {
        section.setAttribute("data-exp-pinned", "");
        const splits = panels.map((p) => {
          const title = p.querySelector<HTMLElement>("[data-exp-title]");
          return title ? SplitText.create(title, { type: "chars", mask: "chars" }) : null;
        });
        const tl = gsap.timeline({ defaults: { ease: "none" } });
        panels.slice(1).forEach((p) => gsap.set(p, { clipPath: "inset(100% 0% 0% 0%)" }));
        panels.forEach((p, i) => {
          if (i === 0) return;
          const prev = panels[i - 1];
          const at = i - 1;
          const visual = p.querySelector("[data-exp-media] svg, [data-exp-media] img");
          tl.fromTo(p, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, at);
          if (visual) tl.fromTo(visual, { scale: 1.15 }, { scale: 1, duration: 1 }, at);
          const chars = splits[i]?.chars;
          if (chars?.length) tl.fromTo(chars, { yPercent: 100 }, { yPercent: 0, duration: 0.6, stagger: 0.02 }, at + 0.2);
          tl.to(prev, { scale: 0.94, opacity: 0.3, duration: 1 }, at);
        });
        let last = 0;
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "+=300%",
          pin,
          scrub: 0.8,
          anticipatePin: 1,
          animation: tl,
          snap: { snapTo: 1 / (panels.length - 1), duration: { min: 0.2, max: 0.6 }, ease: "power3.inOut" },
          onUpdate: (self) => {
            const i = Math.round(self.progress * (panels.length - 1));
            if (i !== last) {
              last = i;
              onActive(i);
            }
          },
        });
        return () => section.removeAttribute("data-exp-pinned");
      });
      mm.add("(max-width: 1023.98px)", () => {
        panels.forEach((p) => {
          const visual = p.querySelector("[data-exp-media] svg, [data-exp-media] img");
          const tl = gsap.timeline({ scrollTrigger: { trigger: p, start: "top 88%", once: true } });
          tl.fromTo(p, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: "power3.out", clearProps: "transform,opacity,visibility" }, 0);
          if (visual) tl.fromTo(visual, { scale: 1.08 }, { scale: 1, duration: 1, ease: "expo.out" }, 0);
        });
      });

      return () => {
        mm.revert();
        ctx.revert();
        loops.forEach((l) => l?.kill());
        syncers.delete(section);
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- rebuild only when motion preference flips
    [reduced],
  );

  // keep the idle loops in sync with the React-side active index
  useEffect(() => {
    const section = scope.current;
    if (section) syncers.get(section)?.(active);
  }, [scope, active, reduced]);
}
