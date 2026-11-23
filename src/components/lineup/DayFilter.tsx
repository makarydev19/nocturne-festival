"use client";

import { motion } from "motion/react";
import { useRef, type KeyboardEvent } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { dayLabels } from "@/content/site";
import type { Day } from "@/content/types";

type Value = Day | "all";

interface DayFilterProps {
  value: Value;
  onChange: (d: Value) => void;
  counts: Record<Value, number>;
  panelId: string;
}

const options: { value: Value; label: string }[] = [
  { value: "all", label: "All" },
  { value: "fri", label: dayLabels.fri.tab },
  { value: "sat", label: dayLabels.sat.tab },
  { value: "sun", label: dayLabels.sun.tab },
];

/**
 * Day filter tabs (§3.10): role=tablist, arrow-key navigation, roving tabindex.
 * Hooks: data-day-tab, data-tab-pill (active fill; animation layer → layoutId="tab-pill").
 */
export function DayFilter({ value, onChange, counts, panelId }: DayFilterProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = usePrefersReducedMotion();

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % options.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + options.length) % options.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = options.length - 1;
    if (next < 0) return;
    e.preventDefault();
    onChange(options[next].value);
    refs.current[next]?.focus();
  };

  return (
    <div className="no-scrollbar -mx-[var(--margin)] overflow-x-auto px-[var(--margin)] md:mx-0 md:px-0">
      <div role="tablist" aria-label="Filter lineup by day" className="flex w-max gap-2 py-1">
        {options.map((o, i) => {
          const selected = value === o.value;
          return (
            <button
              key={o.value}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`day-tab-${o.value}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              data-day-tab={o.value}
              onClick={() => onChange(o.value)}
              onKeyDown={(e) => onKey(e, i)}
              className={`relative inline-flex h-11 items-center gap-2 rounded-pill border px-5 text-small font-medium whitespace-nowrap transition-colors duration-200 ${
                selected
                  ? "focus-ring-on-lime border-lime text-void"
                  : "border-line text-bone hover:border-bone/60 hover:text-lime"
              }`}
            >
              {selected && (
                <motion.span
                  layoutId="tab-pill"
                  data-tab-pill=""
                  aria-hidden="true"
                  className="absolute inset-0 -z-0 rounded-pill bg-lime"
                  transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
              <span className="relative">{o.label}</span>
              <span className={`font-label relative ${selected ? "text-void/70" : "text-mute"}`}>{counts[o.value]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
