"use client";

import { AnimatePresence, motion } from "motion/react";
import type { Stage, StageId } from "@/content/types";
import { ease } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

interface StageMapProps {
  stages: Stage[];
  active: StageId | null;
  onActivate: (id: StageId | null) => void;
}

const PINS: Record<StageId, { x: number; y: number }> = {
  TH: { x: 280, y: 205 },
  VA: { x: 570, y: 395 },
  CT: { x: 610, y: 190 },
  YA: { x: 255, y: 415 },
};

const GATE = { x: 300, y: 560 };

/** Walking routes from Gate B to each zone (dashed lime). */
const ROUTES: Record<StageId, string> = {
  YA: `M${GATE.x} ${GATE.y - 14} L300 520 L255 470 L255 ${PINS.YA.y + 12}`,
  TH: `M${GATE.x} ${GATE.y - 14} L300 520 L450 520 L450 310 L280 310 L280 ${PINS.TH.y + 12}`,
  VA: `M${GATE.x} ${GATE.y - 14} L300 520 L570 520 L570 ${PINS.VA.y + 12}`,
  CT: `M${GATE.x} ${GATE.y - 14} L300 520 L450 520 L450 310 L610 310 L610 ${PINS.CT.y + 12}`,
};

const LIME = "#C6FF1A";
const BONE = "#EDEBF2";
const LINE = "#2A2A35";
const SURFACE = "#15151C";

/**
 * Kessler Works site plan (§4.4), 800×600.
 * Hooks: data-map-grid, data-map-outline, data-stage-zone="TH|VA|CT|YA", data-stage-pin, data-stage-pin-ring,
 * data-stage-label, data-stage-route, data-map-gate. Pins mirror the cards and are aria-hidden.
 */
export function StageMap({ stages, active, onActivate }: StageMapProps) {
  // The pulse ring mounts on activation, so it pulses exactly once per activation (§5.4)
  const reduced = usePrefersReducedMotion();
  const zoneStyle = (id: StageId) => ({
    opacity: active && active !== id ? 0.4 : 1,
    transition: "opacity 300ms var(--ease-out-quart), fill 200ms var(--ease-out-quart)",
  });
  const zoneFill = (id: StageId) => (active === id ? "rgba(198,255,26,.08)" : SURFACE);

  return (
    <svg viewBox="0 0 800 600" role="img" aria-labelledby="stage-map-title stage-map-desc" className="block h-full w-full" data-stage-map="">
      <title id="stage-map-title">Site plan of Kessler Works</title>
      <desc id="stage-map-desc">
        Four stages: Turbine Hall (S1), The Vault (S2), Cooling Tower (S3) and The Yard (S4). Entry via Gate B on Havenstraat, at the south edge.
      </desc>
      <defs>
        <pattern id="map-dots" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="1" fill={LINE} />
        </pattern>
        <pattern id="map-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke={LINE} strokeWidth="1" />
        </pattern>
      </defs>

      <rect data-map-grid="" width="800" height="600" fill="url(#map-dots)" />

      <path
        data-map-outline=""
        d="M60 80 L520 60 L740 140 L760 520 L300 560 L40 470 Z"
        fill="none"
        stroke={LINE}
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />

      {/* Decorative: chimney + rail line */}
      <g aria-hidden="true" data-map-deco="">
        <rect x="455" y="40" width="18" height="120" fill={SURFACE} stroke={BONE} strokeOpacity={0.3} />
        <g stroke={LINE} strokeWidth="1.5">
          <line x1="20" y1="578" x2="780" y2="578" />
          <line x1="20" y1="588" x2="780" y2="588" />
          {Array.from({ length: 39 }, (_, i) => (
            <line key={i} x1={20 + i * 20} y1="574" x2={20 + i * 20} y2="592" strokeWidth="1" />
          ))}
        </g>
      </g>

      {/* Zones */}
      <g data-stage-zone="TH" style={zoneStyle("TH")} onPointerEnter={() => onActivate("TH")} onPointerLeave={() => onActivate(null)}>
        <g data-zone-reveal="">
        <rect x="120" y="120" width="320" height="170" fill={zoneFill("TH")} stroke={BONE} strokeOpacity={0.3} />
        {[200, 280, 360].map((x) => (
          <line key={x} x1={x} y1="130" x2={x} y2="280" stroke={BONE} strokeOpacity={0.15} />
        ))}
        </g>
      </g>
      <g data-stage-zone="VA" style={zoneStyle("VA")} onPointerEnter={() => onActivate("VA")} onPointerLeave={() => onActivate(null)}>
        <g data-zone-reveal="">
        <rect x="470" y="330" width="200" height="130" fill={zoneFill("VA")} stroke={BONE} strokeOpacity={0.3} />
        <rect x="470.5" y="330.5" width="199" height="129" fill="url(#map-hatch)" />
        </g>
      </g>
      <g data-stage-zone="CT" style={zoneStyle("CT")} onPointerEnter={() => onActivate("CT")} onPointerLeave={() => onActivate(null)}>
        <g data-zone-reveal="">
        <circle cx="610" cy="190" r="78" fill={zoneFill("CT")} stroke={BONE} strokeOpacity={0.3} />
        <circle cx="610" cy="190" r="58" fill="none" stroke={BONE} strokeOpacity={0.3} />
        </g>
      </g>
      <g data-stage-zone="YA" style={zoneStyle("YA")} onPointerEnter={() => onActivate("YA")} onPointerLeave={() => onActivate(null)}>
        <g data-zone-reveal="">
        <path d="M90 340 L400 330 L420 500 L110 500 Z" fill={zoneFill("YA")} stroke={BONE} strokeOpacity={0.3} />
        </g>
      </g>

      {/* Walking routes */}
      <g fill="none" stroke={LIME} strokeWidth="1.25" strokeDasharray="4 6" strokeOpacity={0.55} aria-hidden="true">
        {stages.map((s) => (
          <path key={s.id} data-stage-route={s.id} d={ROUTES[s.id]} />
        ))}
      </g>

      {/* Gate B */}
      <g data-map-gate="" aria-hidden="true">
        <path d={`M${GATE.x} ${GATE.y - 12} L${GATE.x + 10} ${GATE.y + 4} L${GATE.x - 10} ${GATE.y + 4} Z`} fill={LIME} />
        <text x={GATE.x + 18} y={GATE.y + 2} fontFamily="var(--font-mono)" fontSize="13" letterSpacing="1.5" fill={LIME}>
          GATE B
        </text>
      </g>

      {/* Pins */}
      <g aria-hidden="true">
        {stages.map((s) => {
          const p = PINS[s.id];
          const on = active === s.id;
          return (
            <g key={s.id} data-stage-pin={s.id} data-active={on ? "true" : undefined} onPointerEnter={() => onActivate(s.id)} onPointerLeave={() => onActivate(null)}>
              <circle data-stage-pin-ring="" cx={p.x} cy={p.y} r="14" fill="none" stroke={LIME} strokeWidth="1.5" opacity={on && reduced ? 0.8 : 0} />
              <AnimatePresence>
                {on && !reduced && (
                  <motion.circle
                    key={`pulse-${s.id}`}
                    cx={p.x}
                    cy={p.y}
                    r="14"
                    fill="none"
                    stroke={LIME}
                    strokeWidth="1.5"
                    style={{ transformBox: "fill-box", transformOrigin: "center" }}
                    initial={{ scale: 1, opacity: 0.8 }}
                    animate={{ scale: 2.2, opacity: 0, transition: { duration: 0.9, ease: ease.outExpo } }}
                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  />
                )}
              </AnimatePresence>
              <circle data-pin-dot="" cx={p.x} cy={p.y} r="7" fill={on ? LIME : BONE} style={{ transition: "fill 200ms" }} />
              <text
                data-stage-label=""
                x={p.x + 18}
                y={p.y + 4}
                fontFamily="var(--font-mono)"
                fontSize="13"
                letterSpacing="1.5"
                fill={on ? LIME : BONE}
                style={{ transition: "fill 200ms" }}
              >
                {s.code} {s.name}
              </text>
            </g>
          );
        })}
      </g>

      {/* Compass */}
      <g transform="translate(730 70)" aria-hidden="true" data-map-compass="">
        <circle r="22" fill="none" stroke={LINE} />
        <path d="M0 -16 L6 6 L0 2 L-6 6 Z" fill={BONE} />
        <text y="-28" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="12" fill={BONE}>
          N
        </text>
      </g>
    </svg>
  );
}
