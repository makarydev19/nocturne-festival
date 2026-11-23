"use client";

import { useRef } from "react";
import { useHeroField } from "@/animations/useHeroField";

interface HeroFieldProps {
  lines?: number;
  interactive?: boolean;
}

/**
 * HeroField canvas (§4.1). The RAF loop, pointer bulge and pause logic live in
 * `src/animations/useHeroField.ts` (reduced motion → one static frame at t=0). Hook: `data-hero-field`.
 */
export function HeroField({ lines }: HeroFieldProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  useHeroField(ref, lines);
  return <canvas ref={ref} aria-hidden="true" data-hero-field="" className="absolute inset-0 h-full w-full" />;
}
