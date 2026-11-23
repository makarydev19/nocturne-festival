"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { FaqItem as FaqItemData } from "@/content/types";
import { ease } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { Icon } from "../ui/Icon";

interface FaqItemProps {
  item: FaqItemData;
  open: boolean;
  onToggle: () => void;
  id: string;
}

/**
 * FAQ item (§3.8, §7.3): <h3><button aria-expanded aria-controls> + region.
 * Hooks: data-faq-item, data-faq-icon (rotate 45°), data-faq-answer (height auto), data-faq-line (hover underline).
 */
export function FaqItem({ item, open, onToggle, id }: FaqItemProps) {
  const btnId = `${id}-q`;
  const panelId = `${id}-a`;
  const reduced = usePrefersReducedMotion();
  // Keep the region un-hidden until the close animation has finished
  const [closing, setClosing] = useState(false);
  const [prevOpen, setPrevOpen] = useState(open);
  if (prevOpen !== open) {
    setPrevOpen(open);
    setClosing(!open && !reduced);
  }
  return (
    <div data-faq-item="" data-open={open ? "true" : "false"} className="relative border-t border-line">
      <h3>
        <button
          id={btnId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group relative flex w-full items-center justify-between gap-6 py-6 text-left font-display text-h3 font-extrabold text-bone uppercase transition-colors duration-200 hover:text-lime"
        >
          <span>{item.q}</span>
          <Icon
            name="plus"
            size={28}
            data-faq-icon=""
            className={`shrink-0 transition-transform duration-300 ease-out-quart ${open ? "rotate-45 text-lime" : ""}`}
          />
          <span
            aria-hidden="true"
            data-faq-line=""
            className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-lime transition-transform duration-400 ease-out-quart group-hover:scale-x-100"
          />
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={btnId} hidden={!open && !closing} data-faq-answer="">
        <AnimatePresence initial={false} onExitComplete={() => setClosing(false)}>
          {open && (
            <motion.div
              key="answer"
              className="overflow-hidden"
              initial={reduced ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1, transition: { duration: reduced ? 0 : 0.4, ease: ease.outQuart } }}
              exit={reduced ? undefined : { height: 0, opacity: 0, transition: { duration: 0.3, ease: ease.outQuart } }}
            >
              <motion.p
                className="max-w-[56ch] pb-6 text-body text-mute"
                initial={reduced ? false : { y: -8 }}
                animate={{ y: 0, transition: { duration: reduced ? 0 : 0.4, ease: ease.outQuart } }}
                exit={reduced ? undefined : { y: -8, transition: { duration: 0.3 } }}
              >
                {item.a}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
