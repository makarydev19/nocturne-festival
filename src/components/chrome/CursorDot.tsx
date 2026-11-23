"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { springSoft } from "@/lib/motion";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type Mode = "dot" | "link" | "hidden" | "text";
const spring = { stiffness: springSoft.stiffness, damping: springSoft.damping };

/**
 * Decorative cursor dot (§5.10): 10px lime, mix-blend difference, follows through springSoft.
 * Grows 3.2× over links/buttons, hides over the lineup list (the poster takes over), becomes a 2×24 bar
 * over text inputs. Fine pointers only, never under reduced motion. The native cursor always stays visible.
 */
export function CursorDot() {
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = usePrefersReducedMotion();
  const enabled = fine && !reduced;
  const x = useSpring(useMotionValue(-100), spring);
  const y = useSpring(useMotionValue(-100), spring);
  const [mode, setMode] = useState<Mode>("dot");
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setSeen(true);
      const t = e.target as Element | null;
      const next: Mode = t?.closest?.("[data-lineup-list]")
        ? "hidden"
        : t?.closest?.("input[type='email'], input[type='text'], textarea")
          ? "text"
          : t?.closest?.("a, button, [role='tab'], [data-stage-card]")
            ? "link"
            : "dot";
      setMode((m) => (m === next ? m : next));
    };
    const onLeave = () => setSeen(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return <div aria-hidden="true" data-cursor-dot="" hidden />;

  const variants = {
    dot: { scaleX: 1, scaleY: 1, opacity: 1 },
    link: { scaleX: 3.2, scaleY: 3.2, opacity: 1 },
    hidden: { scaleX: 0, scaleY: 0, opacity: 0 },
    text: { scaleX: 0.2, scaleY: 2.4, opacity: 1 },
  };

  return (
    <motion.div
      aria-hidden="true"
      data-cursor-dot=""
      className="pointer-events-none fixed top-0 left-0 z-[56] size-2.5 rounded-full bg-lime mix-blend-difference"
      style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      initial={false}
      animate={seen ? variants[mode] : variants.hidden}
      transition={{ duration: 0.2, ease: [0.25, 1, 0.5, 1] }}
    />
  );
}
