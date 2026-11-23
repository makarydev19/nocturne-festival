"use client";

import { AnimatePresence, motion } from "motion/react";
import { forwardRef, type FocusEvent } from "react";
import { ease } from "@/lib/motion";
import { dayLabels } from "@/content/site";
import { stageById } from "@/content/stages";
import type { Artist } from "@/content/types";
import { PosterArt } from "../posters/PosterArt";

interface LineupRowProps {
  artist: Artist;
  index: number;
  /** desktop hover/focus highlight */
  active: boolean;
  onActivate: (id: string | null, anchor?: { x: number; y: number } | null) => void;
  /** mobile tap-to-expand */
  expanded: boolean;
  onToggle: (id: string) => void;
  /** Filter reflow (§5.3): stagger slot for entering rows (null = no enter animation). */
  enterIndex?: number | null;
  /** Layout / presence animations on (false under reduced motion). */
  motionOn?: boolean;
}

/**
 * Lineup row (§3.3). Desktop: focusable 12-col row (`data-lineup-hit`) with CSS hover/focus states.
 * Mobile: <button aria-expanded> that toggles an inline 4:5 poster (`data-lineup-expand`).
 * Hooks: data-lineup-row, data-lineup-index, data-lineup-name, data-reveal="rule" (top border).
 */
export const LineupRow = forwardRef<HTMLLIElement, LineupRowProps>(function LineupRow(
  { artist, index, active, onActivate, expanded, onToggle, enterIndex = null, motionOn = false },
  ref,
) {
  const stage = stageById[artist.stage];
  const day = dayLabels[artist.day];
  const idx = String(index + 1).padStart(2, "0");
  const metaId = `lineup-meta-${artist.id}`;
  const panelId = `lineup-poster-${artist.id}`;
  const where = `${day.short} · ${stage.name}`;

  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (!el.matches(":focus-visible")) return;
    const anchorFor = (r: DOMRect) => ({ x: r.right - 180, y: r.top + r.height * 0.6 });
    onActivate(artist.id, anchorFor(el.getBoundingClientRect()));
    // Re-measure once the browser has scrolled the focused row into view.
    requestAnimationFrame(() => {
      if (document.activeElement === el) onActivate(artist.id, anchorFor(el.getBoundingClientRect()));
    });
  };

  return (
    <motion.li
      ref={ref}
      layout={motionOn ? "position" : false}
      initial={motionOn && enterIndex !== null ? { opacity: 0, y: 16 } : false}
      animate={{ opacity: 1, y: 0, x: 0, transition: { duration: 0.35, ease: ease.outExpo, delay: (enterIndex ?? 0) * 0.03 } }}
      exit={motionOn ? { opacity: 0, x: -24, transition: { duration: 0.2, ease: ease.inQuart } } : undefined}
      transition={{ layout: { duration: 0.45, ease: ease.outExpo } }}
      data-lineup-row={artist.id}
      data-active={active ? "true" : undefined}
      className="relative"
    >
      <span aria-hidden="true" data-reveal="rule" className="absolute inset-x-0 top-0 h-px origin-left bg-line" />

      {/* Desktop / tablet row */}
      <div
        data-lineup-hit=""
        tabIndex={0}
        aria-describedby={metaId}
        onPointerEnter={() => onActivate(artist.id, null)}
        onPointerLeave={() => onActivate(null)}
        onFocus={onFocus}
        onBlur={() => onActivate(null)}
        className="relative hidden grid-cols-12 items-center gap-x-[var(--gutter)] py-7 outline-offset-[-2px] transition-opacity duration-300 md:grid"
      >
        <span key={idx} data-lineup-index="" className="font-label col-span-1 text-mute">
          {idx}
        </span>
        <span
          data-lineup-name=""
          className="col-span-7 font-display text-d2 font-extrabold text-bone uppercase"
          style={{ transition: "color 200ms var(--ease-out-quart), transform 400ms var(--ease-out-quart)" }}
        >
          {artist.name}
        </span>
        <span id={metaId} className="col-span-4 grid grid-cols-2 items-center gap-x-[var(--gutter)]">
          <span className="font-label text-uv-300">{artist.genre}</span>
          <span className="font-label text-right text-mute">{where}</span>
        </span>
        <span className="row-thumb pointer-events-none absolute top-1/2 right-0 h-[120px] w-[96px] -translate-y-1/2" aria-hidden="true">
          <PosterArt artist={artist} labelled={false} sizes="96px" className="h-full w-full" />
        </span>
      </div>

      {/* Mobile row */}
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => onToggle(artist.id)}
        className="flex w-full flex-col items-start gap-2 py-5 text-left md:hidden"
      >
        <span className="font-label flex w-full justify-between gap-3 text-mute">
          <span>{idx}</span>
          <span>{where}</span>
        </span>
        <span data-lineup-name="" className={`font-display text-d2 font-extrabold uppercase ${expanded ? "text-lime" : "text-bone"}`}>
          {artist.name}
        </span>
        <span className="font-label text-uv-300">{artist.genre}</span>
      </button>
      <div id={panelId} data-lineup-expand="" hidden={!expanded && !motionOn} className="md:hidden">
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="poster"
              className="overflow-hidden"
              initial={motionOn ? { height: 0, opacity: 0 } : false}
              animate={{ height: "auto", opacity: 1, transition: { duration: motionOn ? 0.4 : 0, ease: ease.outExpo } }}
              exit={motionOn ? { height: 0, opacity: 0, transition: { duration: 0.3, ease: ease.outQuart } } : undefined}
            >
              <motion.div
                className="origin-top-left pb-6"
                initial={motionOn ? { scale: 0.96 } : false}
                animate={{ scale: 1, transition: { duration: 0.4, ease: ease.outExpo } }}
              >
                <PosterArt artist={artist} className="block w-full max-w-[320px]" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.li>
  );
});
