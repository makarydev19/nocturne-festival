import { media } from "@/content/media";
import type { ExperiencePanelData } from "@/content/types";
import { MediaSlot } from "../ui/MediaSlot";
import { MonoLabel } from "../ui/MonoLabel";
import { ExperienceVisual } from "./ExperienceVisual";

const mediaKey = {
  sound: "experienceSound",
  light: "experienceLight",
  night: "experienceNight",
  dawn: "experienceDawn",
} as const;

interface ExperiencePanelProps {
  panel: ExperiencePanelData;
  index: number;
  total: number;
}

/** One experience panel (§3.5). Hooks: data-exp-panel, data-exp-media, data-exp-title (split chars). */
export function ExperiencePanel({ panel, index }: ExperiencePanelProps) {
  const m = media[mediaKey[panel.id]];
  return (
    <article
      data-exp-panel={index}
      aria-labelledby={`exp-${panel.id}`}
      className="flex flex-col gap-5 bg-void lg:gap-6"
    >
      <div data-exp-media="" className="overflow-hidden border border-line">
        <MediaSlot ratio="4/3" className="lg:aspect-[16/10]" src={m.src} alt={m.alt} fallback={<ExperienceVisual variant={panel.id} />} />
      </div>
      <MonoLabel tone="mute" className="lg:hidden">
        {panel.index}
      </MonoLabel>
      <h3 id={`exp-${panel.id}`} data-exp-title="" className="font-display text-d2 font-black uppercase lg:text-d1">
        {panel.title}
      </h3>
      <p className="max-w-[40ch] text-lead text-bone/90">{panel.body}</p>
      <MonoLabel tone="uv">{panel.meta}</MonoLabel>
    </article>
  );
}
