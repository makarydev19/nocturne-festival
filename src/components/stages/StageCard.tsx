import { formatCapacity } from "@/content/stages";
import type { Stage, StageId } from "@/content/types";

interface StageCardProps {
  stage: Stage;
  active: boolean;
  onActivate: (id: StageId | null) => void;
}

/** Stage card (§3.4). Hover/focus/tap highlights its map pin. Hook: data-stage-card. */
export function StageCard({ stage, active, onActivate }: StageCardProps) {
  return (
    <li
      tabIndex={0}
      data-stage-card={stage.id}
      data-active={active ? "true" : undefined}
      onPointerEnter={(e) => e.pointerType === "mouse" && onActivate(stage.id)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onActivate(null)}
      onFocus={() => onActivate(stage.id)}
      onBlur={() => onActivate(null)}
      onClick={() => onActivate(stage.id)}
      className="group relative cursor-pointer py-6 outline-offset-[-2px]"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-px transition-colors duration-200 ${active ? "bg-lime" : "bg-line group-hover:bg-bone/40"}`}
      />
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-label text-lime">{stage.code}</p>
          <p className="font-label text-mute">
            {formatCapacity(stage.capacity)} · {stage.hours}
          </p>
        </div>
        <h3 className={`font-display text-h3 font-extrabold uppercase transition-colors duration-200 ${active ? "text-lime" : "text-bone"}`}>
          {stage.name}
        </h3>
        <p className="max-w-[48ch] text-small text-mute">{stage.description}</p>
      </div>
    </li>
  );
}
