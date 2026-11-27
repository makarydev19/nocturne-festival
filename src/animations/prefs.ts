/**
 * Motion preference helpers shared by every animation hook.
 * "Reduced" = OS `prefers-reduced-motion: reduce` OR the footer "Pause motion" toggle (`html.reduced`).
 * Hooks read this synchronously (so the very first layout effect after hydration already knows),
 * and also depend on `usePrefersReducedMotion()` so they revert / rebuild when it flips.
 */
export const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";
export const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
export const DESKTOP_QUERY = "(min-width: 1024px)";

export function isReducedNow(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(REDUCE_QUERY).matches || document.documentElement.classList.contains("reduced");
}

/** Touch-first devices (phones, tablets): no hover, coarse pointer. */
export const TOUCH_QUERY = "(hover: none) and (pointer: coarse)";
export function isTouchDevice(): boolean {
  return typeof window !== "undefined" && window.matchMedia(TOUCH_QUERY).matches;
}

export function isFinePointer(): boolean {
  return typeof window !== "undefined" && window.matchMedia(FINE_POINTER_QUERY).matches;
}

export const expoOut = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** Characters used by the decode / glitch effects (§5). */
export const CHARS = {
  eyebrow: "01<>/_\\#",
  glitch: "NOCTURNE#%&/7",
  digits: "0123456789",
} as const;
