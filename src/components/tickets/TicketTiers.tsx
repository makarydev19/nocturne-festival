"use client";

import { useEffect, useRef, useState } from "react";
import { isReducedNow } from "@/animations/prefs";
import { gsap, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import type { Phase, Tier } from "@/content/types";
import { TicketCard } from "./TicketCard";

interface TicketTiersProps {
  tiers: Tier[];
  phase: Phase;
}

/**
 * Tier cards (§3.6). Desktop: 4-up row (2×2 on tablet). Mobile: scroll-snap carousel,
 * featured tier first, dot indicators reflect the snapped card.
 * Hooks: data-ticket-tiers (perspective parent), data-ticket-dot.
 */
export function TicketTiers({ tiers }: TicketTiersProps) {
  // Mobile order: featured first (§3.6). Desktop keeps data order via CSS `order`.
  const mobileOrder = [...tiers].sort((a, b) => Number(b.featured) - Number(a.featured));
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const reduced = usePrefersReducedMotion();

  // Entry (§5.6): y 60→0, opacity, rotateX 12°→0 (perspective on the <ul>), stagger 0.1 at top 80%
  useGSAP(
    () => {
      const ul = scrollerRef.current;
      if (!ul || isReducedNow()) return;
      const slides = ul.querySelectorAll("[data-ticket-slide]");
      // opacity (not autoAlpha) keeps the CTAs in the tab order before the entry plays; focus completes it.
      const tween = gsap.fromTo(
        slides,
        { y: 60, opacity: 0, rotateX: 12, transformOrigin: "50% 100%" },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.1,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: ul, start: "top 80%", once: true },
        },
      );
      const onFocusIn = () => {
        if (tween.progress() < 1) {
          tween.scrollTrigger?.kill();
          tween.progress(1);
        }
      };
      ul.addEventListener("focusin", onFocusIn);
      return () => ul.removeEventListener("focusin", onFocusIn);
    },
    { dependencies: [reduced], revertOnUpdate: true },
  );

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const items = Array.from(scroller.querySelectorAll<HTMLElement>("[data-ticket-slide]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio > 0.6) setCurrent(Number((e.target as HTMLElement).dataset.ticketSlide));
        }
      },
      { root: scroller, threshold: [0.6] },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTo = (i: number) => {
    const scroller = scrollerRef.current;
    const el = scroller?.querySelector<HTMLElement>(`[data-ticket-slide="${i}"]`);
    if (!scroller || !el) return;
    scroller.scrollTo({ left: el.offsetLeft - scroller.offsetLeft - (scroller.clientWidth - el.clientWidth) / 2, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col gap-6">
      <ul
        ref={scrollerRef}
        data-ticket-tiers=""
        aria-label="Ticket tiers"
        className="no-scrollbar -mx-[var(--margin)] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--margin)] md:mx-0 md:grid md:snap-none md:grid-cols-2 md:gap-[var(--gutter)] md:overflow-visible md:px-0 lg:grid-cols-4"
        style={{ perspective: "1000px", scrollPaddingInline: "var(--margin)" }}
      >
        {tiers.map((tier) => {
          const mIdx = mobileOrder.indexOf(tier);
          return (
            <li
              key={tier.id}
              data-ticket-slide={mIdx}
              className="w-[82vw] max-w-[360px] shrink-0 snap-center md:w-auto md:max-w-none md:order-none!"
              style={{ order: mIdx }}
            >
              <TicketCard tier={tier} />
            </li>
          );
        })}
      </ul>
      <div className="flex justify-center gap-1 md:hidden" role="group" aria-label="Choose ticket">
        {mobileOrder.map((t, i) => (
          <button
            key={t.id}
            type="button"
            data-ticket-dot={i}
            aria-label={`Show ${t.name}`}
            aria-current={current === i ? "true" : undefined}
            onClick={() => goTo(i)}
            className={`font-label inline-flex min-h-11 min-w-11 flex-col items-center justify-center gap-1.5 transition-colors duration-200 ${
              current === i ? "text-lime" : "text-mute"
            }`}
          >
            {String(i + 1).padStart(2, "0")}
            <span aria-hidden="true" className={`block h-px w-6 origin-left bg-current transition-transform duration-300 ease-out-quart ${current === i ? "scale-x-100" : "scale-x-[0.3333]"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
