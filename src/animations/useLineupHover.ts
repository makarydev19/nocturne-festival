"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "@/lib/gsap";
import { CHARS, isFinePointer, isReducedNow } from "./prefs";
import { scrambleTo } from "./scramble";

/**
 * Lineup row hover (§5.3): the index number scrambles once (0.3s, digits). The name shift, lime colour
 * and sibling dimming are CSS (globals.css). Fine pointers only, off under reduced motion.
 */
export function useLineupHover(listRef: RefObject<HTMLElement | null>, reduced: boolean) {
  useEffect(() => {
    const list = listRef.current;
    if (!list || reduced || isReducedNow() || !isFinePointer()) return;
    const onOver = (e: PointerEvent) => {
      const hit = (e.target as Element | null)?.closest?.("[data-lineup-hit]");
      if (!hit) return;
      const from = e.relatedTarget as Node | null;
      if (from && hit.contains(from)) return;
      const idx = hit.querySelector<HTMLElement>("[data-lineup-index]");
      if (!idx || gsap.isTweening(idx)) return;
      const text = (idx.dataset.text ??= idx.textContent ?? "");
      scrambleTo(idx, text, { duration: 0.3, chars: CHARS.digits, revealDelay: 0, speed: 1 });
    };
    list.addEventListener("pointerover", onOver);
    return () => list.removeEventListener("pointerover", onOver);
  }, [listRef, reduced]);
}
