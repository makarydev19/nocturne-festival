"use client";

import { useEffect, useRef, useState } from "react";
import { isReducedNow } from "@/animations/prefs";
import { scrambleTo } from "@/animations/scramble";
import { useExperiencePin } from "@/animations/useExperiencePin";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { experienceCopy } from "@/content/experience";
import type { ExperiencePanelData } from "@/content/types";
import { ExperiencePanel } from "./ExperiencePanel";

/**
 * Experience (§3.5). Static build: left column is CSS-sticky on desktop and the panels flow vertically
 * (no pin), with the active index tracked by IntersectionObserver.
 * Animation hooks (desktop ≥1024 pin, §5.5): data-exp-section (trigger), data-exp-pin (pinned viewport),
 * data-exp-stack (panels to stack into one grid cell), data-exp-panel, data-exp-index (outlined counter),
 * data-exp-progress + data-exp-progress-seg (4 segments, scaleX fill).
 */
export function ExperiencePinned({ panels }: { panels: ExperiencePanelData[] }) {
  const [active, setActive] = useState(0);
  const stackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const indexRef = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const pinned = desktop && !reduced;
  useExperiencePin(sectionRef, reduced, active, setActive);

  // Counter decodes to each new index (the span is keyed by value, so React never writes into a scrambled node)
  const firstIndex = useRef(true);
  useEffect(() => {
    if (firstIndex.current) {
      firstIndex.current = false;
      return;
    }
    const el = indexRef.current;
    if (el && !isReducedNow()) scrambleTo(el, String(active + 1).padStart(2, "0"), { duration: 0.45, chars: "0123456789", revealDelay: 0.1, speed: 1, lock: null });
  }, [active]);

  useEffect(() => {
    if (pinned) return; // the pin timeline reports the active panel instead
    const els = stackRef.current?.querySelectorAll<HTMLElement>("[data-exp-panel]");
    if (!els?.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.expPanel));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pinned]);

  const total = panels.length;

  return (
    <section ref={sectionRef} id="experience" aria-labelledby="experience-title" data-exp-section="" className="section-y relative">
      <div data-exp-pin="" className="grid-site gap-y-10">
        <div className="col-span-full lg:col-span-5">
          <div className="flex flex-col gap-8 lg:sticky lg:top-[120px]">
            <h2 id="experience-title" className="font-label text-mute" data-reveal="label">
              ({experienceCopy.index}) {experienceCopy.label}
            </h2>
            <p aria-hidden="true" className="hidden items-baseline gap-3 lg:flex">
              <span key={active} ref={indexRef} data-exp-index="" className="text-outline font-display text-d1 font-black tabular">
                {String(active + 1).padStart(2, "0")}
              </span>
              <span className="font-label text-mute">/ {String(total).padStart(2, "0")}</span>
            </p>
            <div data-exp-progress="" aria-hidden="true" className="hidden max-w-[320px] grid-cols-4 gap-2 lg:grid">
              {panels.map((p, i) => (
                <span key={p.id} className="relative block h-px bg-line">
                  <span
                    data-exp-progress-seg={i}
                    className={`absolute inset-0 origin-left bg-lime transition-transform duration-400 ${i <= active ? "scale-x-100" : "scale-x-0"}`}
                  />
                </span>
              ))}
            </div>
          </div>
        </div>
        <div ref={stackRef} data-exp-stack="" className="col-span-full flex flex-col gap-[var(--space-8)] lg:col-span-7 lg:col-start-6 lg:gap-[var(--space-10)]">
          {panels.map((p, i) => (
            <ExperiencePanel key={p.id} panel={p} index={i} total={total} />
          ))}
        </div>
      </div>
    </section>
  );
}
