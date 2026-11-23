"use client";

import { createContext, useContext, useLayoutEffect } from "react";

/** Provided by `PageEnter`; called once the page segment has hydrated (or client-rendered). */
export const PageReadyContext = createContext<(() => void) | null>(null);

/**
 * Hydration marker rendered at the end of every page. Its layout effect only runs in the commit where the
 * page subtree itself is hydrated, which can be later than the template wrapper (`next dev` suspends the
 * page segment). `PageEnter` waits for this before its DOM-mutating reveal/scramble engines start,
 * so they never touch server HTML that React has not hydrated yet.
 */
export function PageReady() {
  const signal = useContext(PageReadyContext);
  useLayoutEffect(() => {
    signal?.();
  }, [signal]);
  return null;
}
