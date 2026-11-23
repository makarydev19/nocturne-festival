"use client";

import { useId, useState } from "react";
import type { FaqItem as FaqItemData } from "@/content/types";
import { ScrambleText } from "../ui/ScrambleText";
import { FaqItem } from "./FaqItem";

interface FaqProps {
  items: FaqItemData[];
  title?: string;
  index?: string;
  label?: string;
  id?: string;
  className?: string;
}

/** FAQ accordion (§3.8). All closed by default, several can be open. Sticky header on desktop. */
export function Faq({ items, title = "BEFORE YOU ASK", index = "05", label = "FAQ", id = "faq", className = "bg-ink" }: FaqProps) {
  const uid = useId().replace(/:/g, "");
  const [open, setOpen] = useState<Set<number>>(() => new Set());
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section id={id} aria-labelledby={`${id}-title`} data-faq="" className={`section-y ${className}`}>
      <div className="grid-site gap-y-10">
        <div className="col-span-full lg:col-span-4">
          <div className="flex flex-col gap-6 lg:sticky lg:top-[120px]">
            <p className="font-label text-mute" data-reveal="label">
              ({index}) {label}
            </p>
            <ScrambleText as="h2" id={`${id}-title`} text={title} className="font-display text-d1 font-black uppercase" />
          </div>
        </div>
        <div className="col-span-full border-b border-line lg:col-span-7 lg:col-start-6">
          {items.map((item, i) => (
            <FaqItem key={item.q} item={item} id={`${uid}-${i}`} open={open.has(i)} onToggle={() => toggle(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
