import type { Phase } from "@/content/types";

/** Phase meter (§3.11). Hooks: data-phase-meter, data-phase-fill (68% lime bar, scaleX-ready). */
export function PhaseMeter({ phases }: { phases: Phase[] }) {
  return (
    <ol data-phase-meter="" aria-label="Ticket phases" className="grid grid-cols-1 border border-line md:grid-cols-3">
      {phases.map((p, i) => (
        <li
          key={p.id}
          aria-current={p.status === "active" ? "step" : undefined}
          className={`relative flex min-h-[112px] flex-col justify-between gap-6 p-5 ${i > 0 ? "border-t border-line md:border-t-0 md:border-l" : ""} ${
            p.status === "active" ? "bg-surface" : ""
          }`}
        >
          <p className={`font-label ${p.status === "active" ? "text-bone" : "text-mute"} ${p.status === "sold-out" ? "line-through decoration-mute/60" : ""}`}>
            {p.status === "active" && <span className="live-dot mr-2 align-middle" aria-hidden="true" />}
            {p.label}
          </p>
          {p.status === "sold-out" && (
            <span className="font-label inline-flex w-fit -rotate-3 border border-danger px-2 py-1 text-danger">Sold out</span>
          )}
          {p.status === "active" && (
            <div className="relative h-1.5 w-full bg-line" role="progressbar" aria-label="Phase 2 sold" aria-valuenow={p.sold} aria-valuemin={0} aria-valuemax={100}>
              <span data-phase-fill="" className="absolute inset-y-0 left-0 origin-left bg-lime" style={{ width: `${p.sold}%` }} />
            </div>
          )}
          {p.status === "upcoming" && <span className="font-label text-mute">Next</span>}
        </li>
      ))}
    </ol>
  );
}
