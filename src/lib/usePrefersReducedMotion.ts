"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
export const REDUCED_STORAGE_KEY = "nocturne:reduced-motion";

function subscribe(cb: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", cb);
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => {
    mql.removeEventListener("change", cb);
    mo.disconnect();
  };
}

/** True when the OS asks for reduced motion OR the footer "Pause motion" toggle set `html.reduced`. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches || document.documentElement.classList.contains("reduced"),
    () => false,
  );
}

/** True only when the user toggled "Pause motion" (html.reduced). */
export function useMotionPaused(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("reduced"),
    () => false,
  );
}

export function setMotionPaused(paused: boolean) {
  document.documentElement.classList.toggle("reduced", paused);
  try {
    if (paused) localStorage.setItem(REDUCED_STORAGE_KEY, "1");
    else localStorage.removeItem(REDUCED_STORAGE_KEY);
  } catch {
    /* storage unavailable: state still applies for this visit */
  }
}
