"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { revealNow } from "@/animations/useReveal";
import { scrambleTo } from "@/animations/scramble";
import { isReducedNow } from "@/animations/prefs";
import { countByDay } from "@/content/artists";
import type { Artist, Day } from "@/content/types";
import { ScrollTrigger } from "@/lib/gsap";
import { DayFilter } from "./DayFilter";
import { LineupList } from "./LineupList";

/**
 * /lineup: day filter + live results count + full list (§3.10). Hooks: data-lineup-count.
 * On filter change: pending row reveals are completed (Framer Motion owns the reflow), the count
 * scrambles to the new number (0.4s) and ScrollTrigger re-measures.
 */
export function LineupBrowser({ artists }: { artists: Artist[] }) {
  const [day, setDay] = useState<Day | "all">("all");
  const counts = useMemo(() => countByDay(artists), [artists]);
  const list = useMemo(() => (day === "all" ? artists : artists.filter((a) => a.day === day)), [artists, day]);
  const rootRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const first = useRef(true);

  const change = (d: Day | "all") => {
    revealNow(rootRef.current?.querySelector("[data-lineup-list]"));
    setDay(d);
  };

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const num = numRef.current;
    if (num && !isReducedNow()) scrambleTo(num, String(list.length), { duration: 0.4, chars: "0123456789", revealDelay: 0.1, speed: 1, lock: null });
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => window.clearTimeout(id);
  }, [list.length, day]);

  return (
    <div ref={rootRef} className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <DayFilter value={day} onChange={change} counts={counts} panelId="lineup-panel" />
        <p className="font-label text-mute" data-lineup-count="">
          <span aria-hidden="true">
            Showing{" "}
            <span key={list.length} ref={numRef} className="tabular">
              {list.length}
            </span>{" "}
            artists
          </span>
          <span className="sr-only" aria-live="polite">
            Showing {list.length} artists
          </span>
        </p>
      </div>
      <LineupList artists={list} id="lineup-panel" role="tabpanel" labelledBy={`day-tab-${day}`} />
    </div>
  );
}
