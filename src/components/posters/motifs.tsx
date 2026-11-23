import { mulberry32, r2 } from "@/lib/prng";

export interface MotifProps {
  /** Seed for this motif's own PRNG stream. A fresh generator is created on every render,
   * so rendering is pure (StrictMode double render / server vs client give identical output). */
  seed: number;
  fg: string;
  glow: string;
}

/** Motif area: y 36 → 290 (§4.3). Each motif derives its randomness from `seed` only. */
const AREA = { top: 36, bottom: 290 };

export function RingsMotif({ seed, fg }: MotifProps) {
  const rnd = mulberry32(seed);
  const count = 6 + Math.floor(rnd() * 6);
  const cx = r2(160 + (rnd() * 80 - 40));
  const cy = r2(160 + (rnd() * 80 - 40));
  const step = 14 + rnd() * 10;
  const rings = Array.from({ length: count }, (_, i) => r2(step * (i + 1)));
  const dotRing = rings[Math.floor(rnd() * rings.length)];
  const angle = rnd() * Math.PI * 2;
  const dotR = r2(10 + rnd() * 14);
  return (
    <g>
      {rings.map((r, i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={fg} strokeWidth={i % 2 === 0 ? 1 : 3} />
      ))}
      <circle cx={r2(cx + Math.cos(angle) * dotRing)} cy={r2(cy + Math.sin(angle) * dotRing)} r={dotR} fill={fg} />
    </g>
  );
}

export function EqualiserMotif({ seed, fg, glow }: MotifProps) {
  const rnd = mulberry32(seed);
  const n = 18;
  const x0 = 24;
  const step = (296 - x0 - 10) / (n - 1);
  const bars = Array.from({ length: n }, (_, i) => ({ x: r2(x0 + i * step), h: r2(Math.min(20 + rnd() * 200, AREA.bottom - AREA.top - 14)) }));
  const capped = Math.floor(rnd() * n);
  return (
    <g>
      {bars.map((b, i) =>
        i % 3 === 0 ? (
          <rect key={i} x={b.x} y={r2(AREA.bottom - b.h)} width={10} height={b.h} fill={fg} />
        ) : (
          <rect key={i} x={b.x + 0.5} y={r2(AREA.bottom - b.h + 0.5)} width={9} height={b.h - 1} fill="none" stroke={fg} strokeWidth={1} />
        ),
      )}
      <rect x={bars[capped].x} y={r2(AREA.bottom - bars[capped].h - 14)} width={10} height={10} fill={glow} />
    </g>
  );
}

export function HalftoneMotif({ seed, fg }: MotifProps) {
  const rnd = mulberry32(seed);
  const n = 16;
  const sp = 18;
  const ox = 160 - ((n - 1) * sp) / 2;
  const oy = 163 - ((n - 1) * sp) / 2;
  const fx = ox + rnd() * (n - 1) * sp;
  const fy = oy + rnd() * (n - 1) * sp;
  const dmax = Math.hypot((n - 1) * sp, (n - 1) * sp) * 0.75;
  const dots: { x: number; y: number; r: number }[] = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const x = ox + i * sp;
      const y = oy + j * sp;
      const r = Math.max(0, 7 * (1 - Math.hypot(x - fx, y - fy) / dmax));
      if (r > 0.3) dots.push({ x: r2(x), y: r2(y), r: r2(r) });
    }
  }
  const ang = ((-20 + (rnd() * 30 - 15)) * Math.PI) / 180;
  const len = 200;
  return (
    <g>
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={fg} />
      ))}
      <line
        x1={r2(160 - Math.cos(ang) * len)}
        y1={r2(163 - Math.sin(ang) * len)}
        x2={r2(160 + Math.cos(ang) * len)}
        y2={r2(163 + Math.sin(ang) * len)}
        stroke={fg}
        strokeWidth={2}
      />
    </g>
  );
}

export function OrbitMotif({ seed, fg }: MotifProps) {
  const rnd = mulberry32(seed);
  const n = 5 + Math.floor(rnd() * 4);
  const cx = 160;
  const cy = 163;
  const ellipses = Array.from({ length: n }, (_, i) => {
    const ry = 20 + rnd() * 40;
    const a = rnd() * Math.PI * 2;
    return { rot: r2(i * (180 / n)), ry: r2(ry), px: r2(Math.cos(a) * 120), py: r2(Math.sin(a) * ry) };
  });
  return (
    <g>
      {ellipses.map((e, i) => (
        <g key={i} transform={`rotate(${e.rot} ${cx} ${cy})`}>
          <ellipse cx={cx} cy={cy} rx={120} ry={e.ry} fill="none" stroke={fg} strokeWidth={1} />
          <circle cx={r2(cx + e.px)} cy={r2(cy + e.py)} r={6} fill={fg} />
        </g>
      ))}
    </g>
  );
}

export const motifs = [RingsMotif, EqualiserMotif, HalftoneMotif, OrbitMotif];
