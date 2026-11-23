"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "../ui/Button";

/**
 * Mobile-only sticky ticket bar (§3.7). Shown after the hero leaves the viewport,
 * hidden while a tickets section (`[data-tickets-section]`) or the footer is visible.
 * Body padding-bottom reserves its 64px at <768px.
 */
export function StickyTicketBar({ fromPrice }: { fromPrice: number }) {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const watched = Array.from(
      document.querySelectorAll<HTMLElement>("[data-hero], [data-tickets-section], [data-site-footer]"),
    );
    const inView = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) inView.add(e.target);
        else inView.delete(e.target);
      }
      setVisible(inView.size === 0);
    });
    watched.forEach((el) => io.observe(el));
    const raf = watched.length ? 0 : requestAnimationFrame(() => setVisible(true));
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return (
    <div
      data-sticky-ticket-bar=""
      data-visible={visible ? "true" : "false"}
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 h-[var(--ticket-bar-h)] border-t border-line bg-surface transition-transform duration-300 ease-out-quart md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="container-site flex h-full items-center justify-between gap-4">
        <p className="flex items-baseline gap-2">
          <span className="font-label text-mute">From</span>
          <span className="font-display text-[22px] leading-none font-extrabold">€{fromPrice}</span>
        </p>
        <Button href="/tickets" variant="primary">
          Get tickets
        </Button>
      </div>
    </div>
  );
}
