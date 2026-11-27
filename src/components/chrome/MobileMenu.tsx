"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { getLenis } from "@/animations/lenis";
import { ease } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { menuNav, site } from "@/content/site";
import { Button } from "../ui/Button";
import { TransitionLink } from "./TransitionLink";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Full-screen mobile menu (§3.0). Focus trapped while open, Esc closes,
 * focus returns to the Menu button (handled by SiteHeader).
 * Hooks: `data-menu-panel` (clip-path circle reveal), `data-menu-link` (yPercent stagger).
 */
const CLOSED = "circle(0% at calc(100% - 36px) 30px)";
const OPEN = "circle(150% at calc(100% - 36px) 30px)";

/** Wrapper: AnimatePresence so the panel can animate out (§5.9). */
export function MobileMenu(props: MobileMenuProps) {
  return <AnimatePresence>{props.open && <MenuPanel key="menu" {...props} />}</AnimatePresence>;
}

function MenuPanel({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const releaseRef = useRef<(() => void) | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;
    const focusables = () =>
      Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const els = focusables();
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      document.body.style.overflow = prevOverflow;
      getLenis()?.start();
    };
    releaseRef.current = release;
    return () => {
      document.removeEventListener("keydown", onKey);
      release();
    };
  }, [open, onClose]);

  return (
    <motion.div
      ref={panelRef}
      initial={reduced ? { opacity: 0 } : { clipPath: CLOSED }}
      animate={reduced ? { opacity: 1, transition: { duration: 0.15 } } : { clipPath: OPEN, transition: { duration: 0.7, ease: ease.inOutQuint } }}
      exit={reduced ? { opacity: 0, transition: { duration: 0.15 } } : { clipPath: CLOSED, transition: { duration: 0.5, ease: ease.inOutQuint } }}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      data-menu-panel=""
      // The panel scrolls natively (short landscape screens) while Lenis is stopped.
      data-lenis-prevent=""
      // Release the scroll lock as soon as a link is tapped, before the link scrolls (capture runs first).
      // Releasing it later, when the 0.5s exit ended, called lenis.start(), whose reset() cancelled the
      // in-flight scroll: "Stages", "Experience" and "FAQ" stopped a few hundred px short of their section.
      onClickCapture={(e) => {
        if ((e.target as HTMLElement).closest("a")) releaseRef.current?.();
      }}
      className="fixed inset-0 z-[45] flex flex-col overflow-y-auto overscroll-contain bg-surface"
    >
      <div className="container-site flex h-[var(--header-h)] shrink-0 items-center justify-between">
        <TransitionLink href="/" onClick={onClose} className="font-display text-2xl font-black uppercase leading-none" ariaLabel="NOCTURNE home">
          NOCTURNE<sup className="ml-0.5 align-super text-[0.45em]">27</sup>
        </TransitionLink>
        <button
          type="button"
          onClick={onClose}
          className="font-label -mr-3 min-h-11 min-w-11 px-3 text-bone transition-colors duration-200 hover:text-lime"
        >
          Close
        </button>
      </div>
      <nav aria-label="Menu" className="container-site flex flex-1 flex-col justify-center py-8">
        <ul className="flex flex-col gap-2">
          {menuNav.map((link, i) => (
            <li key={link.href} className="overflow-hidden">
              <TransitionLink
                href={link.href}
                onClick={onClose}
                className="group flex items-start gap-3 py-1 font-display text-d1 font-black uppercase text-bone transition-colors duration-200 hover:text-lime"
              >
                <motion.span
                  data-menu-link=""
                  className="flex items-start gap-3"
                  initial={reduced ? false : { y: "100%" }}
                  animate={{ y: "0%", transition: { duration: 0.6, ease: ease.outExpo, delay: 0.25 + i * 0.06 } }}
                  exit={reduced ? undefined : { y: "100%", transition: { duration: 0.3, ease: ease.inQuart } }}
                >
                  <span className="font-label mt-2 text-mute group-hover:text-lime">{String(i + 1).padStart(2, "0")}</span>
                  {link.label}
                </motion.span>
              </TransitionLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="container-site flex shrink-0 flex-col gap-4 pb-8">
        <p className="font-label text-mute">{site.metaLine}</p>
        <Button href="/tickets" variant="primary" size="lg" full onClick={onClose}>
          Get tickets
        </Button>
      </div>
    </motion.div>
  );
}
