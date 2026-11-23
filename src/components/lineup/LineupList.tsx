"use client";

import { AnimatePresence, LayoutGroup } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { useLineupHover } from "@/animations/useLineupHover";
import type { Artist } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { CursorPoster } from "./CursorPoster";
import { LineupRow } from "./LineupRow";

interface LineupListProps {
  artists: Artist[];
  limit?: number;
  id?: string;
  role?: "tabpanel";
  labelledBy?: string;
}

/**
 * Lineup list (§3.3 / §3.10). One CursorPoster per list. Mobile: one poster open at a time.
 * Filter reflow (§5.3): LayoutGroup + AnimatePresence (popLayout); entering rows fade/rise with a 0.03s
 * stagger capped at 12 rows. Hooks: `.lineup` + data-lineup-list (data-reveal="stagger" on the <ul>).
 */
export function LineupList({ artists, limit, id, role, labelledBy }: LineupListProps) {
  const list = limit ? artists.slice(0, limit) : artists;
  const [activeId, setActiveId] = useState<string | null>(null);
  const [anchor, setAnchor] = useState<{ x: number; y: number } | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const reduced = usePrefersReducedMotion();
  const listRef = useRef<HTMLUListElement>(null);
  useLineupHover(listRef, reduced);

  // Rows that were not in the previous render are "entering" (filter change) and get a stagger slot.
  const ids = list.map((a) => a.id).join("|");
  const [seen, setSeen] = useState(ids);
  const [entering, setEntering] = useState<Map<string, number>>(() => new Map());
  if (seen !== ids) {
    const prev = new Set(seen.split("|"));
    const next = new Map<string, number>();
    let n = 0;
    for (const a of list) if (!prev.has(a.id)) next.set(a.id, n++);
    setSeen(ids);
    setEntering(next);
  }

  const onActivate = useCallback((next: string | null, a?: { x: number; y: number } | null) => {
    setActiveId(next);
    setAnchor(a ?? null);
  }, []);

  const onToggle = useCallback((next: string) => setOpenId((cur) => (cur === next ? null : next)), []);

  const active = list.find((a) => a.id === activeId) ?? null;
  const motionOn = !reduced;

  return (
    <div id={id} role={role} aria-labelledby={labelledBy} tabIndex={role ? -1 : undefined}>
      <LayoutGroup>
        <ul ref={listRef} className="lineup relative" data-lineup-list="" data-reveal="stagger">
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((artist, i) => {
              const slot = entering.get(artist.id);
              return (
                <LineupRow
                  key={artist.id}
                  artist={artist}
                  index={i}
                  active={artist.id === activeId}
                  onActivate={onActivate}
                  expanded={openId === artist.id}
                  onToggle={onToggle}
                  motionOn={motionOn}
                  enterIndex={slot !== undefined && slot < 12 ? slot : null}
                />
              );
            })}
          </AnimatePresence>
          <li aria-hidden="true" className="relative h-px">
            <span data-reveal="rule" className="absolute inset-x-0 top-0 h-px origin-left bg-line" />
          </li>
        </ul>
      </LayoutGroup>
      <CursorPoster artist={active} anchor={anchor} />
    </div>
  );
}
