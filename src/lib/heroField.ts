import { noise1D } from "./noise";

export interface HeroFieldPointer {
  x: number;
  y: number;
  /** 0..1 – how present the pointer is (lerp target for enter/leave) */
  strength: number;
}

export interface HeroFieldOptions {
  lines: number;
  points: number;
  pointer?: HeroFieldPointer | null;
}

const smoothstep = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/**
 * Draws one HeroField frame (§4.1) into a 2D context sized in CSS pixels.
 * 48 (desktop) / 28 (mobile) signal lines across the lower 70% of the area.
 * The last 7 lines are lime, like a horizon. Pure: call with t=0 for the static frame.
 */
export function drawHeroField(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, opts: HeroFieldOptions) {
  const { lines, points, pointer } = opts;
  ctx.clearRect(0, 0, w, h);
  const top = h * 0.3;
  const span = h * 0.68;
  const limeFrom = lines - 7;
  const radius = 220;

  for (let i = 0; i < lines; i++) {
    const p = lines > 1 ? i / (lines - 1) : 0;
    const baseY = top + p * span;
    const amp = 2 + 36 * p;
    const isLime = i >= limeFrom;
    if (isLime) {
      const k = (i - limeFrom) / 6;
      ctx.strokeStyle = `rgba(198,255,26,${(0.35 + k * 0.45).toFixed(3)})`;
      ctx.lineWidth = 1.25;
    } else {
      ctx.strokeStyle = `rgba(237,235,242,${(0.06 + (i / lines) * 0.1).toFixed(3)})`;
      ctx.lineWidth = 1;
    }
    ctx.beginPath();
    for (let j = 0; j < points; j++) {
      const x = (j / (points - 1)) * w;
      let y = baseY + Math.sin(x * 0.004 + t * 0.6 + i * 0.35) * amp + noise1D(x * 0.01 + i * 7.31 + t * 0.4) * 6;
      if (pointer && pointer.strength > 0) {
        const d = Math.hypot(x - pointer.x, y - pointer.y);
        if (d < radius) y -= 24 * smoothstep(radius, 0, d) * pointer.strength;
      }
      if (j === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}
