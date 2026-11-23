import { mulberry32, r2 } from "@/lib/prng";

type Variant = "sound" | "light" | "night" | "dawn";

const LIME = "#C6FF1A";
const UV = "#7B3BFF";
const BONE = "#EDEBF2";
const VOID = "#07070A";

function Sound() {
  const bars = Array.from({ length: 64 }, (_, i) => r2(Math.abs(Math.sin(i * 0.22) * Math.cos(i * 0.07)) * 200 + 8));
  const w = 800 / 64;
  return (
    <>
      <defs>
        <radialGradient id="exp-sound-glow" cx="400" cy="250" r="260" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={UV} stopOpacity={0.6} />
          <stop offset="1" stopColor={UV} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx="400" cy="250" r="260" fill="url(#exp-sound-glow)" />
      <g data-exp-anim="bars">
        {bars.map((h, i) => {
          const centre = i >= 28 && i < 36;
          return (
            <rect
              key={i}
              x={r2(i * w + w * 0.2)}
              y={r2(250 - h)}
              width={r2(w * 0.6)}
              height={r2(h * 2)}
              fill={centre ? LIME : BONE}
              fillOpacity={centre ? 1 : 0.8}
              style={{ transformOrigin: "center", transformBox: "fill-box" }}
            />
          );
        })}
      </g>
    </>
  );
}

function Light() {
  const origin = { x: 400, y: -40 };
  const xs = Array.from({ length: 9 }, (_, i) => i * 100);
  return (
    <>
      <g fill={UV} fillOpacity={0.35}>
        {[1, 4, 6].map((i) => (
          <path key={i} d={`M${origin.x} ${origin.y} L${xs[i]} 500 L${xs[i + 1]} 500 Z`} />
        ))}
      </g>
      <g data-exp-anim="beams" style={{ transformOrigin: "400px -40px" }}>
        {xs.map((x, i) => (
          <line key={i} x1={origin.x} y1={origin.y} x2={x} y2={500} stroke={LIME} strokeWidth={1.5} strokeOpacity={i % 2 === 0 ? 0.9 : 0.2} />
        ))}
      </g>
      <line x1="0" y1="460" x2="800" y2="460" stroke={BONE} strokeOpacity={0.6} />
    </>
  );
}

function Night() {
  const rnd = mulberry32(2027);
  const dots = Array.from({ length: 220 }, () => ({
    x: r2(rnd() * 800),
    y: r2(rnd() * 500),
    r: r2(0.6 + rnd() * 1.2),
    o: r2(0.2 + rnd() * 0.6),
  }));
  return (
    <>
      <g data-exp-anim="dots">
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={BONE} fillOpacity={d.o} />
        ))}
      </g>
      <g stroke={LIME} strokeWidth={3} fill={VOID}>
        <rect x="370" y="195" width="60" height="110" rx="10" />
        <line x1="392" y1="210" x2="408" y2="210" />
        <line x1="350" y1="320" x2="450" y2="180" />
      </g>
    </>
  );
}

function Dawn() {
  const bands: { y: number; color: string }[] = [];
  let bottom = 500;
  const lerp = (a: number, b: number, t: number) => Math.round(a + (b - a) * t);
  for (let k = 0; k < 14; k++) {
    const t = k / 13;
    const gap = 2 + 10 * t;
    const y = bottom - 12;
    const c = `rgb(${lerp(0x7b, 0xc6, t)},${lerp(0x3b, 0xff, t)},${lerp(0xff, 0x1a, t)})`;
    bands.push({ y: r2(y), color: c });
    bottom = y - gap;
  }
  return (
    <>
      <defs>
        <mask id="exp-dawn-mask">
          {bands.map((b, i) => (
            <rect key={i} x="0" y={b.y} width="800" height="12" fill="#fff" />
          ))}
        </mask>
      </defs>
      {bands.map((b, i) => (
        <rect key={i} x="0" y={b.y} width="800" height="12" fill={b.color} fillOpacity={0.55} />
      ))}
      <g mask="url(#exp-dawn-mask)">
        <path data-exp-anim="sun" d="M310 380 A90 90 0 0 1 490 380 Z" fill={LIME} />
      </g>
      <g fill={VOID}>
        <rect x="560" y="150" width="30" height="350" />
        <rect x="554" y="150" width="42" height="12" />
      </g>
    </>
  );
}

/** Experience panel visuals (§4.5), 800×500. Hooks: data-exp-visual, data-exp-anim (idle loop targets). */
export function ExperienceVisual({ variant }: { variant: Variant }) {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 block h-full w-full bg-void"
      aria-hidden="true"
      data-exp-visual={variant}
    >
      {variant === "sound" && <Sound />}
      {variant === "light" && <Light />}
      {variant === "night" && <Night />}
      {variant === "dawn" && <Dawn />}
    </svg>
  );
}
