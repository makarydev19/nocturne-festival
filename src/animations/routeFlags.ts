/**
 * Hand-off between <RouteTransition> (sets the flag right before router.push) and the page-enter
 * wrapper in template.tsx (consumes it once the new page has mounted / been re-shown by Activity).
 */
export type EnterKind = "wipe" | "fade" | null;

let pending: EnterKind = null;

export const setPendingEnter = (k: EnterKind) => {
  pending = k;
};

export const consumePendingEnter = (): EnterKind => {
  const k = pending;
  pending = null;
  return k;
};
