/** Fixed film grain + scanlines (§4.2). `data-grain` is the hook for the 8fps "boil" (§5.12). */
export function GrainOverlay() {
  return <div className="grain" aria-hidden="true" data-grain="" />;
}
