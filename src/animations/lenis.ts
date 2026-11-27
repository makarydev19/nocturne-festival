import type Lenis from "lenis";

/**
 * Module singleton for the one Lenis instance (created by <MotionRoot>, which lives in the root layout
 * and therefore survives route changes and Activity hiding). `null` under reduced motion and on touch
 * devices → native scroll.
 */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;

/** Scroll to a target with Lenis when available, natively otherwise. */
export function scrollToTarget(target: number | string | HTMLElement, opts: { immediate?: boolean; offset?: number } = {}) {
  const lenis = instance;
  const offset = opts.offset ?? 0;
  if (lenis) {
    lenis.scrollTo(target, {
      offset,
      immediate: opts.immediate,
      force: true,
      duration: 1.2,
      easing: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    });
    return;
  }
  let top = 0;
  if (typeof target === "number") top = target;
  else {
    const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
    if (!el) return;
    top = el.getBoundingClientRect().top + window.scrollY + offset;
  }
  // No Lenis (touch devices, reduced motion / Pause motion): native eased scroll unless reduced or immediate.
  const html = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches || html.classList.contains("reduced");
  window.scrollTo({ top, behavior: opts.immediate || reduced ? "auto" : "smooth" });
}
