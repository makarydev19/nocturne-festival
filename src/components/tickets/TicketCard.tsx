"use client";

import { motion } from "motion/react";
import { useRef } from "react";
import { isReducedNow } from "@/animations/prefs";
import { scrambleTo } from "@/animations/scramble";
import { useTilt } from "@/animations/useTilt";
import { gsap } from "@/lib/gsap";
import { site } from "@/content/site";
import type { Tier } from "@/content/types";
import { useToast } from "../ui/Toast";

/**
 * Ticket card (§3.6, §3.12). Perforated stub with mask notches at 62% height.
 * Hooks (§5.6): data-ticket-card (tilt root, perspective on parent), data-ticket-inner (translateZ content),
 * data-ticket-glare (radial glare layer, uses --gx/--gy), data-ticket-price (digits scramble).
 */
export function TicketCard({ tier }: { tier: Tier }) {
  const toast = useToast();
  const featured = tier.featured;
  const tilt = useTilt();
  const priceRef = useRef<HTMLSpanElement>(null);
  const onEnter = () => {
    const el = priceRef.current;
    if (!tilt.enabled || !el || isReducedNow() || gsap.isTweening(el)) return;
    scrambleTo(el, String(tier.price), { duration: 0.4, chars: "0123456789", revealDelay: 0.1, speed: 1, lock: null });
  };

  return (
    <motion.article
      data-ticket-card={tier.id}
      {...tilt.handlers}
      onPointerEnter={(e) => {
        tilt.handlers.onPointerEnter?.(e);
        onEnter();
      }}
      style={tilt.enabled ? { rotateX: tilt.rotateX, rotateY: tilt.rotateY, scale: tilt.scale, transformPerspective: 1000 } : undefined}
      aria-labelledby={`tier-${tier.id}`}
      className={`ticket-notched group relative flex h-[600px] flex-col border bg-surface transition-colors duration-200 ${
        featured ? "border-lime" : "border-line hover:border-bone/40"
      }`}
    >
      {tilt.enabled && (
        <motion.span
          aria-hidden="true"
          data-ticket-glare=""
          className="pointer-events-none absolute inset-0"
          style={{ background: tilt.glareBg, opacity: tilt.glare }}
        />
      )}
      <div data-ticket-inner="" className="relative grid h-full flex-1 grid-rows-[62%_38%]">
        <div className="flex flex-col gap-3 p-6 pb-5">
          <div className="min-h-6">
            {tier.tag && (
              <span
                className={`font-label inline-flex h-6 items-center rounded-sm px-2 ${
                  featured ? "bg-lime text-void" : "border border-line text-bone"
                }`}
              >
                {tier.tag}
              </span>
            )}
          </div>
          <h3 id={`tier-${tier.id}`} className="font-display text-h3 font-black uppercase">
            {tier.name}
          </h3>
          <p className="text-small text-mute">{tier.tagline}</p>
          <p className="mt-auto flex items-start font-display text-[56px] leading-[0.9] font-black text-bone lg:text-[72px]">
            <span className="mt-[0.08em] text-[0.5em] leading-none">€</span>
            <span ref={priceRef} data-ticket-price={tier.price} className="tabular">
              {tier.price}
            </span>
          </p>
          <p className="font-label text-mute">Next phase €{tier.nextPrice}</p>
        </div>
        <div className="relative flex flex-col gap-4 px-6 pt-5 pb-5">
          <span aria-hidden="true" className="absolute inset-x-5 top-0 border-t border-dashed border-line" />
          <ul className="flex flex-col gap-1.5 text-small text-bone">
            {tier.includes.map((inc) => (
              <li key={inc} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 bg-lime" />
                <span>{inc}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => toast(site.toast)}
            className={`mt-auto inline-flex h-12 w-full items-center justify-center rounded-pill text-small font-medium transition-[box-shadow,color,border-color,background-color] duration-200 ${
              featured
                ? "focus-ring-on-lime bg-lime text-void hover:shadow-[0_0_0_6px_rgba(198,255,26,.15)]"
                : "border border-bone/70 text-bone hover:border-lime hover:text-lime"
            }`}
          >
            <span className="btn-label-stack" data-btn-label-stack="">
              <span data-btn-label="">{tier.cta}</span>
              <span data-btn-label-clone="" aria-hidden="true">
                {tier.cta}
              </span>
            </span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
