import { useId } from "react";
import { dayLabels } from "@/content/site";
import { stageById } from "@/content/stages";
import type { Day, StageId } from "@/content/types";
import { mulberry32, r2 } from "@/lib/prng";
import { motifs } from "./motifs";

interface ArtistPosterProps {
  seed: number;
  name: string;
  day: Day;
  stage: StageId;
  time: string;
  variant?: "static" | "live";
  className?: string;
  /** set false when the poster duplicates info already exposed (e.g. CursorPoster) */
  labelled?: boolean;
}

const PALETTES = {
  A: { fg: "#C6FF1A", glow: "#7B3BFF" },
  B: { fg: "#EDEBF2", glow: "#7B3BFF" },
};

function splitName(name: string): string[] {
  const upper = name.toUpperCase();
  if (upper.length <= 12) return [upper];
  const idx = upper.indexOf(" ");
  if (idx === -1) return [upper];
  return [upper.slice(0, idx), upper.slice(idx + 1)];
}

const toTitle = (s: string) => s.toLowerCase().replace(/(^|\s|&)\S/g, (m) => m.toUpperCase());

/**
 * Generative artist poster (§4.3). 320×400, deterministic from `seed` (mulberry32).
 * `variant="live"` adds the glitch slice group (`data-poster-glitch`, clip rect `data-poster-glitch-strip`)
 * whose strip `y` the animation layer moves.
 */
export function ArtistPoster({ seed, name, day, stage, time, variant = "static", className = "", labelled = true }: ArtistPosterProps) {
  const uid = useId().replace(/:/g, "");
  const rnd = mulberry32(seed);
  const pal = rnd() < 0.5 ? PALETTES.A : PALETTES.B;
  const gx = r2(rnd() * 320);
  const gy = r2(rnd() * 260);
  const gr = r2(180 + rnd() * 80);
  const motifIndex = Math.floor(rnd() * 4);
  const Motif = motifs[motifIndex];
  // Motif randomness is drawn from a forked stream so the glitch copy matches exactly.
  const motifSeed = Math.floor(rnd() * 2 ** 31);
  const glitchY = r2(60 + rnd() * 200);
  const lines = splitName(name);
  const stageInfo = stageById[stage];
  const dayInfo = dayLabels[day];
  const ariaLabel = `Generative poster for ${toTitle(name)}, ${dayInfo.long}, ${toTitle(stageInfo.name)}`;

  const nameBaselines = lines.length === 2 ? [328, 364] : [362];

  return (
    <svg
      viewBox="0 0 320 400"
      className={className}
      role={labelled ? "img" : undefined}
      aria-label={labelled ? ariaLabel : undefined}
      aria-hidden={labelled ? undefined : true}
      data-poster=""
      data-motif={motifIndex}
    >
      <defs>
        <radialGradient id={`${uid}-glow`} cx={gx} cy={gy} r={gr} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={pal.glow} stopOpacity={0.75} />
          <stop offset="1" stopColor={pal.glow} stopOpacity={0} />
        </radialGradient>
        {variant === "live" && (
          <clipPath id={`${uid}-strip`}>
            <rect data-poster-glitch-strip="" x="0" y={glitchY} width="320" height="12" />
          </clipPath>
        )}
      </defs>
      <rect width="320" height="400" fill="#07070A" />
      <rect width="320" height="400" fill={`url(#${uid}-glow)`} />
      <Motif seed={motifSeed} fg={pal.fg} glow={pal.glow} />
      {variant === "live" && (
        <g data-poster-glitch="" clipPath={`url(#${uid}-strip)`} transform="translate(6 0)">
          <Motif seed={motifSeed} fg={pal.glow} glow={pal.glow} />
        </g>
      )}
      <rect x="12.5" y="12.5" width="295" height="375" fill="none" stroke="#2A2A35" strokeWidth={1} />
      <g fontFamily="var(--font-mono)" fontSize="9" letterSpacing="1" fill="#EDEBF2" fillOpacity={0.6}>
        <text x="24" y="30">
          NOCTURNE 27
        </text>
        <text x="296" y="30" textAnchor="end">
          {dayInfo.short} {dayInfo.date}
        </text>
      </g>
      <g fontFamily="var(--font-display)" fontWeight={900} fontSize="44" fill="#EDEBF2">
        {lines.map((l, i) => (
          <text key={i} x="12" y={nameBaselines[i]} textLength={296} lengthAdjust="spacingAndGlyphs">
            {l}
          </text>
        ))}
      </g>
      <text x="24" y="380" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="1" fill="#C6FF1A">
        {stageInfo.code} {stageInfo.name} · {time}
      </text>
    </svg>
  );
}
