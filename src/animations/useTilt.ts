"use client";

import { useMotionTemplate, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import type { PointerEvent } from "react";
import { springSnappy } from "@/lib/motion";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const spring = { stiffness: springSnappy.stiffness, damping: springSnappy.damping, mass: springSnappy.mass };

export interface Tilt {
  enabled: boolean;
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
  scale: MotionValue<number>;
  glare: MotionValue<number>;
  glareBg: MotionValue<string>;
  handlers: {
    onPointerMove?: (e: PointerEvent<HTMLElement>) => void;
    onPointerEnter?: (e: PointerEvent<HTMLElement>) => void;
    onPointerLeave?: () => void;
  };
}

/**
 * Ticket hover tilt + glare (§5.6), Framer Motion. Pointer → -0.5…0.5, rotateY = px·14°, rotateX = −py·10°,
 * scale 1.02, all through springSnappy; glare follows via --gx/--gy (useMotionTemplate) and fades in.
 * Fine pointers ≥768px only; off under reduced motion (border colour change remains, CSS).
 */
export function useTilt(): Tilt {
  const fine = useMediaQuery("(hover: hover) and (pointer: fine) and (min-width: 768px)");
  const reduced = usePrefersReducedMotion();
  const enabled = fine && !reduced;

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const hover = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, (v) => v * 14), spring);
  const rotateX = useSpring(useTransform(py, (v) => -v * 10), spring);
  const scale = useSpring(useTransform(hover, [0, 1], [1, 1.02]), spring);
  const glare = useSpring(hover, { stiffness: 200, damping: 30 });
  const gx = useTransform(px, (v) => `${(v + 0.5) * 100}%`);
  const gy = useTransform(py, (v) => `${(v + 0.5) * 100}%`);
  const glareBg = useMotionTemplate`radial-gradient(400px circle at ${gx} ${gy}, rgba(198,255,26,.12), transparent 60%)`;

  const move = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  return {
    enabled,
    rotateX,
    rotateY,
    scale,
    glare,
    glareBg,
    handlers: enabled
      ? {
          onPointerMove: move,
          onPointerEnter: (e) => {
            move(e);
            hover.set(1);
          },
          onPointerLeave: () => {
            px.set(0);
            py.set(0);
            hover.set(0);
          },
        }
      : {},
  };
}
