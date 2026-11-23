import { gsap } from "@/lib/gsap";

interface ScrambleOpts {
  duration?: number;
  chars?: string;
  revealDelay?: number;
  speed?: number;
  delay?: number;
  /** Block element whose height is locked while scrambling (defaults to the target when it is an HTMLElement). */
  lock?: HTMLElement | null;
  /** Also freeze the target's own width (inline targets become inline-block while scrambling). */
  lockWidth?: boolean;
}

/**
 * Scrambles an element back to its own text. The element's box height is locked for the duration
 * so proportional glyph swaps can never re-wrap the line (no layout shift).
 * Only use on elements whose text React will not change afterwards (or that are keyed by their value).
 */
export function scrambleTo(el: HTMLElement | SVGElement, text: string, opts: ScrambleOpts = {}) {
  const html = opts.lock !== undefined ? opts.lock : el instanceof HTMLElement ? el : null;
  let locked = false;
  const target = el instanceof HTMLElement ? el : null;
  let widthLocked = false;
  const unlockWidth = () => {
    if (target && widthLocked) {
      target.style.width = "";
      target.style.display = "";
      widthLocked = false;
    }
  };
  const spaces: number[] = [];
  for (let i = 0; i < text.length; i++) if (text[i] === " ") spaces.push(i);
  return gsap.to(el, {
    duration: opts.duration ?? 0.9,
    delay: opts.delay ?? 0,
    ease: "none",
    scrambleText: {
      text,
      chars: opts.chars ?? "upperCase",
      revealDelay: opts.revealDelay ?? 0.15,
      speed: opts.speed ?? 0.5,
      tweenLength: false,
    },
    onStart() {
      if (html && !html.style.height) {
        html.style.height = `${html.offsetHeight}px`;
        locked = true;
      }
      if (opts.lockWidth && target && !target.style.width) {
        const w = target.getBoundingClientRect().width;
        if (getComputedStyle(target).display === "inline") target.style.display = "inline-block";
        target.style.width = `${w}px`;
        widthLocked = true;
      }
    },
    // ScrambleText fills the unrevealed part with random glyphs and no spaces, so a long heading would
    // become one unbreakable word and overflow its column. Put the original word spaces back each frame.
    onUpdate: spaces.length
      ? () => {
          const cur = el.textContent ?? "";
          if (cur.length !== text.length) return;
          let out = cur;
          for (const i of spaces) if (out[i] !== " ") out = out.slice(0, i) + " " + out.slice(i + 1);
          if (out !== cur) el.textContent = out;
        }
      : undefined,
    onComplete() {
      if (html && locked) html.style.height = "";
      unlockWidth();
    },
    onInterrupt() {
      if (html && locked) html.style.height = "";
      unlockWidth();
      el.textContent = text;
    },
  });
}

const ignoreCtx = typeof window !== "undefined" ? gsap.context(() => {}) : null;

/**
 * Wraps a deferred callback (ScrollTrigger onEnter, batch, delayedCall) so the tweens it creates are not
 * recorded into whatever gsap.context happens to be executing when it fires (ScrollTriggers can fire
 * synchronously while another hook's context is running, which would otherwise nest contexts into each
 * other). Those tweens only ever animate *to* the final, visible state, so they need no revert.
 */
export function detached<A extends unknown[]>(fn: (...args: A) => void) {
  return (...args: A) => {
    if (!ignoreCtx) return fn(...args);
    ignoreCtx.ignore(() => fn(...args));
  };
}
