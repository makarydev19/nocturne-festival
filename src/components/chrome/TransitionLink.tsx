"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { scrollToTarget } from "@/animations/lenis";
import { routeLabel, useRouteTransition } from "./RouteTransition";

interface TransitionLinkProps {
  href: string;
  label?: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
  ariaCurrent?: "page" | undefined;
}

/**
 * Internal link that routes through <RouteTransition> (§5.11).
 * Same-route hash links fall through to native behaviour (Lenis hooks in later).
 */
export function TransitionLink({ href, label, children, className, onClick, ariaLabel, ariaCurrent }: TransitionLinkProps) {
  const { navigate } = useRouteTransition();
  const pathname = usePathname();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const [path, hash] = href.split("#");
    const targetPath = path || "/";
    if (targetPath === pathname) {
      // Same-route: skip the overlay, scroll with Lenis (native when reduced)
      e.preventDefault();
      if (hash) {
        scrollToTarget(`#${hash}`, { offset: -72 });
        window.history.replaceState(window.history.state, "", `#${hash}`);
      } else scrollToTarget(0);
      return;
    }
    e.preventDefault();
    navigate(href, label ?? routeLabel(href));
  };

  return (
    <Link
      href={href}
      className={className}
      onClick={handleClick}
      aria-label={ariaLabel}
      aria-current={ariaCurrent}
      data-transition-link=""
    >
      {children}
    </Link>
  );
}
