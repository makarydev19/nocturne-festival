"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { getLenis, scrollToTarget } from "@/animations/lenis";
import { isReducedNow } from "@/animations/prefs";
import { setPendingEnter } from "@/animations/routeFlags";
import { gsap } from "@/lib/gsap";

type RouteState = "idle" | "covering" | "revealing";

interface RouteTransitionContextValue {
  /** Navigate to `href`. The animation layer replaces the body of this with the column wipe (§5.11). */
  navigate: (href: string, label?: string) => void;
  state: RouteState;
  label: string;
}

const RouteTransitionContext = createContext<RouteTransitionContextValue | null>(null);

export function useRouteTransition() {
  const ctx = useContext(RouteTransitionContext);
  if (!ctx) throw new Error("useRouteTransition must be used inside <RouteTransition>");
  return ctx;
}

/** With cacheComponents, hidden (Activity) pages keep their DOM: focus the visible <h1>. */
const focusPageHeading = () => {
  if (window.location.hash) return;
  const h1 = Array.from(document.querySelectorAll<HTMLElement>("main h1")).find((h) => h.getClientRects().length > 0);
  h1?.focus({ preventScroll: true });
};

const pageNames: Record<string, string> = { "/": "Home", "/lineup": "Lineup", "/tickets": "Tickets" };

export const routeLabel = (href: string) => {
  const path = href.split("#")[0] || "/";
  if (path.startsWith("/lineup")) return "LINEUP";
  if (path.startsWith("/tickets")) return "TICKETS";
  return "NOCTURNE";
};

/**
 * Route transition provider + overlay (§5.11).
 * Leave: 5 lime columns scaleY 0→1 from the bottom (0.5s, expo.inOut, 0.05s stagger L→R) while the
 * destination label decodes; `<main>` is inert while covered. Navigate: router.push + instant scroll to top.
 * Enter: once the new pathname has rendered, hold 0.1s, then the columns collapse to the top with the same
 * ease and stagger; template.tsx fades/rises the page in. One cover + one reveal per navigation (§7.4).
 * Reduced motion / Pause toggle: no columns, a 150ms crossfade of the page only.
 * Focus moves to the new page's <h1> and a live region announces the page.
 */
export function RouteTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState<RouteState>("idle");
  const [label, setLabel] = useState("NOCTURNE");
  const [announcement, setAnnouncement] = useState("");
  const firstRender = useRef(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const pendingHash = useRef<string | null>(null);
  const busy = useRef(false);
  const fallback = useRef(0);

  const reveal = useCallback(() => {
    window.clearTimeout(fallback.current);
    const overlay = overlayRef.current;
    const finish = () => {
      busy.current = false;
      document.querySelector("main")?.removeAttribute("inert");
      setState("idle");
      focusPageHeading(); // <main> was inert while covered, so focus moves now
      const hash = pendingHash.current;
      pendingHash.current = null;
      if (hash) window.setTimeout(() => scrollToTarget(hash, { offset: -72 }), 400);
    };
    if (!overlay) return finish();
    setState("revealing");
    const cols = overlay.querySelectorAll("[data-route-col]");
    const lbl = overlay.querySelector("[data-route-label]");
    gsap
      .timeline({ delay: 0.1, onComplete: finish })
      .to(lbl, { autoAlpha: 0, duration: 0.2, ease: "power2.out" }, 0)
      .set(cols, { transformOrigin: "50% 0%" }, 0)
      .to(cols, { scaleY: 0, duration: 0.5, ease: "expo.inOut", stagger: 0.05 }, 0);
  }, []);

  const navigate = useCallback(
    (href: string, nextLabel?: string) => {
      if (busy.current) return;
      const [, hash] = href.split("#");
      pendingHash.current = hash ? `#${hash}` : null;
      const go = () => {
        router.push(href, { scroll: false });
        getLenis()?.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
      };
      if (isReducedNow()) {
        setPendingEnter("fade");
        go();
        if (pendingHash.current) {
          const h = pendingHash.current;
          pendingHash.current = null;
          window.setTimeout(() => scrollToTarget(h, { offset: -72, immediate: true }), 300);
        }
        return;
      }
      busy.current = true;
      setLabel(nextLabel ?? routeLabel(href));
      setState("covering");
      document.querySelector("main")?.setAttribute("inert", "");
      const overlay = overlayRef.current;
      const cols = overlay?.querySelectorAll("[data-route-col]") ?? [];
      const lbl = overlay?.querySelector<HTMLElement>("[data-route-label]");
      const text = nextLabel ?? routeLabel(href);
      const tl = gsap.timeline({
        onComplete: () => {
          setPendingEnter("wipe");
          go();
          // Safety net: never leave the cover up if the route does not change (e.g. same pathname)
          fallback.current = window.setTimeout(reveal, 2500);
        },
      });
      tl.set(cols, { transformOrigin: "50% 100%" }, 0)
        .fromTo(cols, { scaleY: 0 }, { scaleY: 1, duration: 0.5, ease: "expo.inOut", stagger: 0.05 }, 0);
      if (lbl) {
        tl.fromTo(lbl, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }, 0.3).to(
          lbl,
          { duration: 0.4, ease: "none", scrambleText: { text, chars: "upperCase", revealDelay: 0.1, speed: 0.8, tweenLength: false } },
          0.3,
        );
      }
    },
    [router, reveal],
  );

  // New page rendered → reveal (two frames so the page has painted under the cover)
  useEffect(() => {
    if (!busy.current) return;
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => {
        getLenis()?.resize();
        getLenis()?.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
        reveal();
      });
    });
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
  }, [pathname, reveal]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const name = pageNames[pathname] ?? "New";
    const id = window.setTimeout(() => {
      setAnnouncement(`Loaded ${name} page`);
      if (!busy.current) focusPageHeading();
    }, 60);
    return () => window.clearTimeout(id);
  }, [pathname]);

  const value = useMemo(() => ({ navigate, state, label }), [navigate, state, label]);

  return (
    <RouteTransitionContext.Provider value={value}>
      {children}
      <div
        ref={overlayRef}
        aria-hidden="true"
        data-route-overlay=""
        data-state={state}
        className="pointer-events-none fixed inset-0 z-[60] flex"
      >
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} data-route-col={i} className="h-full flex-1 origin-bottom scale-y-0 bg-lime" />
        ))}
        <span
          data-route-label=""
          className="absolute inset-0 grid place-items-center font-display text-d1 font-black uppercase text-void opacity-0"
        >
          {label}
        </span>
      </div>
      <p className="sr-only" aria-live="polite" data-route-announcer="">
        {announcement}
      </p>
    </RouteTransitionContext.Provider>
  );
}
