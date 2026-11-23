"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ease } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

interface CountdownProps {
  target: string;
  label?: string;
  srText?: string;
}

type Parts = { d: number; h: number; m: number; s: number } | "live" | null;

function diff(target: number): Parts {
  const ms = target - Date.now();
  if (ms <= 0) return "live";
  const s = Math.floor(ms / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

const units = [
  { key: "d", label: "Days" },
  { key: "h", label: "Hrs" },
  { key: "m", label: "Min" },
  { key: "s", label: "Sec" },
] as const;

/**
 * Countdown chip (§3.1). Ticks every second (digits swap instantly; the animation layer
 * wraps each `[data-digit]` in AnimatePresence). Digits are aria-hidden; the <p> carries a static sentence.
 */
export function Countdown({ target, label = "Doors open in", srText = "Doors open 6 August 2027 at 18:00." }: CountdownProps) {
  const [parts, setParts] = useState<Parts>(null);
  const reduced = usePrefersReducedMotion();
  const roll = { duration: reduced ? 0 : 0.45, ease: ease.outExpo };

  useEffect(() => {
    const t = new Date(target).getTime();
    const tick = () => setParts(diff(t));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  return (
    <div data-countdown="" className="flex w-full flex-col gap-3 lg:w-auto lg:items-end">
      <p className="font-label flex items-center gap-2 text-mute">
        <span className="live-dot" data-countdown-dot="" aria-hidden="true" />
        <span aria-hidden="true">{label}</span>
        <span className="sr-only">{srText}</span>
      </p>
      {parts === "live" ? (
        <p className="font-display text-[40px] leading-none font-black text-lime lg:text-[56px]" data-countdown-live="">
          WE ARE LIVE
        </p>
      ) : (
        <div
          aria-hidden="true"
          className="grid w-full grid-cols-4 border border-line bg-surface lg:inline-grid lg:w-auto lg:grid-cols-[repeat(4,auto)] lg:rounded-pill lg:px-2 xl:px-3 min-[90rem]:px-4"
        >
          {units.map((u, i) => {
            const value = parts ? String(parts[u.key]).padStart(2, "0") : "--";
            return (
              <div
                key={u.key}
                data-countdown-cell={u.key}
                className={`flex flex-col items-center gap-1 px-2 py-3 lg:px-2 lg:py-3 xl:px-3 min-[90rem]:px-4 ${i > 0 ? "border-l border-line" : ""}`}
              >
                <span className="tabular flex font-display text-[40px] leading-none font-black text-lime lg:text-[44px] xl:text-[52px] min-[90rem]:text-[56px]">
                  {value.split("").map((ch, j) => (
                    <span key={j} className="relative inline-block overflow-hidden" data-digit-cell="">
                      {/* Only changed digits roll: exit up, enter from below (§5.0 countdown ticking) */}
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={ch}
                          className="inline-block"
                          data-digit={ch}
                          initial={reduced ? false : { y: "100%" }}
                          animate={{ y: "0%", opacity: 1, transition: roll }}
                          exit={reduced ? undefined : { y: "-100%", opacity: 0, transition: roll }}
                        >
                          {ch}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  ))}
                </span>
                <span className="font-label text-mute">{u.label}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
