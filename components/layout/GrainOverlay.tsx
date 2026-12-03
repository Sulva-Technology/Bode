/** Static film grain over everything. Never intercepts the pointer. */
export function GrainOverlay() {
  return <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-[95]" />;
}
