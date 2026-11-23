"use client";

import { useRef, useState } from "react";
import { useStageMapReveal } from "@/animations/useStageMapReveal";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { stages, stagesCopy } from "@/content/stages";
import { media } from "@/content/media";
import type { StageId } from "@/content/types";
import { MediaSlot } from "../ui/MediaSlot";
import { SectionHeader } from "../ui/SectionHeader";
import { StageCard } from "./StageCard";
import { StageMap } from "./StageMap";

/** Stages (§3.4). Shared `activeStage` state links cards ↔ pins. Hooks: data-stages, data-reveal="stagger" on cards. */
export function StagesSection() {
  const [active, setActive] = useState<StageId | null>(null);
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  useStageMapReveal(ref, reduced);

  return (
    <section ref={ref} id="stages" aria-labelledby="stages-title" data-stages="" className="section-y bg-ink">
      <SectionHeader id="stages-title" index={stagesCopy.index} label={stagesCopy.label} title={stagesCopy.title} layout="stack" />
      <div className="grid-site mt-6">
        <p data-reveal="lines" className="col-span-full max-w-[60ch] text-body text-mute md:col-span-5">
          {stagesCopy.intro}
        </p>
      </div>
      <div className="grid-site mt-12 gap-y-10 lg:mt-16">
        <figure className="col-span-full flex flex-col gap-3 lg:col-span-7">
          <div className="border border-line">
            <MediaSlot
              ratio="4/3"
              src={media.stageMap.src}
              alt={media.stageMap.alt}
              fallback={<StageMap stages={stages} active={active} onActivate={setActive} />}
            />
          </div>
          <figcaption className="font-label text-mute">{stagesCopy.mapCaption}</figcaption>
        </figure>
        <ul data-reveal="stagger" className="col-span-full flex flex-col lg:col-span-5 lg:col-start-8">
          {stages.map((s) => (
            <StageCard key={s.id} stage={s} active={active === s.id} onActivate={setActive} />
          ))}
        </ul>
      </div>
    </section>
  );
}
