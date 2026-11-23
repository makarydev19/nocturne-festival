/** Cheap 1D value noise in [-1, 1] with smooth interpolation. */
const PERM_SIZE = 256;
const values: number[] = (() => {
  let s = 1337;
  const out: number[] = [];
  for (let i = 0; i < PERM_SIZE; i++) {
    s = (s * 16807) % 2147483647;
    out.push((s / 2147483647) * 2 - 1);
  }
  return out;
})();

export function noise1D(x: number): number {
  const i = Math.floor(x);
  const f = x - i;
  const a = values[((i % PERM_SIZE) + PERM_SIZE) % PERM_SIZE];
  const b = values[(((i + 1) % PERM_SIZE) + PERM_SIZE) % PERM_SIZE];
  const u = f * f * (3 - 2 * f);
  return a + (b - a) * u;
}
