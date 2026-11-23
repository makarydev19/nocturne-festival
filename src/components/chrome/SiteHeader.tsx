"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { primaryNav, site } from "@/content/site";
import { Button } from "../ui/Button";
import { MobileMenu } from "./MobileMenu";
import { TransitionLink } from "./TransitionLink";

/**
 * Global header (§3.0). Gets a blurred void background after 80px of scroll (CSS transition).
 * Hooks: `data-site-header` (hide on scroll down / show on up, §5.9), `data-nav-link` (scramble on hover).
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  const isActive = (href: string) => !href.includes("#") && pathname === href;

  return (
    <>
      <header
        data-site-header=""
        data-scrolled={scrolled ? "true" : "false"}
        className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-200 ${
          scrolled ? "border-line bg-void/80 backdrop-blur-[12px]" : "border-transparent bg-transparent"
        }`}
      >
        <div className="container-site relative flex h-[var(--header-h)] items-center justify-between gap-6">
          <TransitionLink
            href="/"
            className="font-display text-2xl leading-none font-black uppercase md:text-[28px]"
            ariaLabel="NOCTURNE 27, home"
          >
            NOCTURNE<sup className="ml-0.5 align-super text-[0.45em]">27</sup>
          </TransitionLink>

          <p className="font-label pointer-events-none absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 text-mute xl:block">
            {site.metaLine}
          </p>

          <div className="hidden items-center gap-8 md:flex">
            <nav aria-label="Primary">
              <ul className="flex items-center gap-6 lg:gap-8">
                {primaryNav.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <li key={link.href}>
                      <TransitionLink
                        href={link.href}
                        ariaCurrent={active ? "page" : undefined}
                        className={`group relative inline-flex min-h-11 items-center text-[15px] font-medium transition-colors duration-200 hover:text-lime ${
                          active ? "text-bone" : "text-bone/85"
                        }`}
                      >
                        <span data-nav-link="">{link.label}</span>
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 bottom-2 h-px origin-left bg-[image:var(--grad-lime-edge)] transition-transform duration-200 ${
                            active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                          }`}
                        />
                      </TransitionLink>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <Button href="/tickets" variant="primary">
              Get tickets
            </Button>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="font-label -mr-3 min-h-11 min-w-11 px-3 text-bone transition-colors duration-200 hover:text-lime md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
