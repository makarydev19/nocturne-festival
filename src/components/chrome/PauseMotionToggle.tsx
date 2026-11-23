"use client";

import { setMotionPaused, useMotionPaused } from "@/lib/usePrefersReducedMotion";

/** Footer "Pause motion" toggle (§7.4). Sets `html.reduced`, persisted in localStorage. */
export function PauseMotionToggle() {
  const paused = useMotionPaused();
  return (
    <button
      type="button"
      aria-pressed={paused}
      onClick={() => setMotionPaused(!paused)}
      data-pause-motion=""
      className="font-label inline-flex min-h-11 items-center gap-2 text-mute transition-colors duration-200 hover:text-lime"
    >
      <span aria-hidden="true" className={`inline-block size-1.5 ${paused ? "bg-mute" : "bg-lime"}`} />
      {paused ? "Resume motion" : "Pause motion"}
    </button>
  );
}
