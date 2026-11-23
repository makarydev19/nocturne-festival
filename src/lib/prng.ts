/** mulberry32: tiny deterministic PRNG. Same seed → same sequence on server and client. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Round to 2 decimals so SVG attribute strings stay short and stable. */
export const r2 = (n: number) => Math.round(n * 100) / 100;
