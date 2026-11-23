"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { usePosterGlitch } from "@/animations/usePosterGlitch";
import type { Artist } from "@/content/types";
import { ease, springSnappy } from "@/lib/motion";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { PosterArt } from "../posters/PosterArt";

interface CursorPosterProps {
  artist: Artist | null;
  /** When set (keyboard focus), the poster is anchored here instead of following the pointer. */
  anchor?: { x: number; y: number } | null;
}

const W = 280;
const H = 350;
const spring = { stiffness: springSnappy.stiffness, damping: springSnappy.damping, mass: springSnappy.mass };

/**
 * Cursor-following poster (§5.3), one per list, portalled to <body>, aria-hidden.
 * Position: raw pointer → useSpring(springSnappy); centre sits 40px right / 20px above the cursor
 * (clamped to the viewport). Rotation sways with pointer velocity (useVelocity → ±12°, spring smoothed).
 * Enter: scale .6→1 + clip inset(50%)→0; switching rows wipes the new poster down over the old;
 * leave: scale →.8, fade (power3.in). Fixed positioning keeps it under the cursor while Lenis scrolls.
 * Not rendered on coarse pointers or under reduced motion (static row thumbnails take over).
 */
export function CursorPoster({ artist, anchor }: CursorPosterProps) {
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = usePrefersReducedMotion();
  const enabled = fine && !reduced;

  const rawX = useMotionValue(-9999);
  const rawY = useMotionValue(-9999);
  const x = useSpring(rawX, spring);
  const y = useSpring(rawY, spring);
  const vx = useVelocity(rawX);
  const rot = useSpring(useTransform(vx, [-2000, 2000], [-12, 12], { clamp: true }), spring);
  const pointer = useRef({ x: -9999, y: -9999 });
  const wasActive = useRef(false);

  useEffect(() => {
    if (!enabled) return;
    const place = (jump: boolean) => {
      const p = pointer.current;
      const cx = anchor ? anchor.x : p.x + 40 + W / 2;
      const cy = anchor ? anchor.y : p.y - 20;
      const tx = Math.min(window.innerWidth - W - 16, Math.max(16, cx - W / 2));
      const ty = Math.min(window.innerHeight - H - 16, Math.max(16, cy - H / 2));
      if (jump) {
        rawX.jump(tx);
        rawY.jump(ty);
        x.jump(tx);
        y.jump(ty);
      } else {
        rawX.set(tx);
        rawY.set(ty);
      }
    };
    // First activation: appear at the cursor instead of springing in from the last position.
    // On deactivation keep the last position, so the exit animation plays in place (with no pointer,
    // e.g. keyboard-only, re-placing would fling the poster to the viewport corner).
    if (artist) place(!wasActive.current);
    wasActive.current = !!artist;
    const onMove = (e: PointerEvent) => {
      pointer.current = { x: e.clientX, y: e.clientY };
      if (artist && !anchor) place(false);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, anchor, artist, rawX, rawY, x, y]);

  const glitchRef = usePosterGlitch(enabled && !!artist, artist?.id ?? null);

  if (!enabled) return null;

  return createPortal(
    <motion.div
      ref={glitchRef}
      aria-hidden="true"
      data-cursor-poster=""
      data-active={artist ? "true" : "false"}
      className="pointer-events-none fixed top-0 left-0 z-40"
      style={{ width: W, height: H, x, y, rotate: rot }}
    >
      <AnimatePresence>
        {artist && (
          <motion.div
            key="shell"
            className="absolute inset-0"
            initial={{ scale: 0.6, opacity: 0, clipPath: "inset(50% 0% 50% 0%)" }}
            animate={{ scale: 1, opacity: 1, clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.45, ease: ease.outExpo } }}
            exit={{ scale: 0.8, opacity: 0, transition: { duration: 0.25, ease: ease.inQuart } }}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={artist.id}
                data-cursor-poster-inner={artist.id}
                className="absolute inset-0 border border-line bg-void"
                initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.35, ease: ease.outExpo } }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
              >
                <PosterArt artist={artist} variant="live" labelled={false} sizes="280px" className="block h-full w-full" />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>,
    document.body,
  );
}
