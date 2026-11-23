"use client";

import { useLayoutEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useHeroIntro } from "./useHeroIntro";

/** Invisible marker rendered inside the (server) Hero; attaches the hero motion to its section. */
export function HeroMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  const scope = useRef<HTMLElement | null>(null);
  const reduced = usePrefersReducedMotion();
  useLayoutEffect(() => {
    scope.current = marker.current?.closest<HTMLElement>("[data-hero]") ?? null;
  }, []);
  useHeroIntro(scope, reduced);
  return <span ref={marker} hidden />;
}
