"use client";

import { useLayoutEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useVelocityMarquee } from "./useVelocityMarquee";

/** Invisible marker rendered inside the (server) VelocityMarquee section. */
export function MarqueeMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  const scope = useRef<HTMLElement | null>(null);
  const reduced = usePrefersReducedMotion();
  useLayoutEffect(() => {
    scope.current = marker.current?.closest<HTMLElement>("[data-marquee]") ?? null;
  }, []);
  useVelocityMarquee(scope, reduced);
  return <span ref={marker} hidden />;
}
