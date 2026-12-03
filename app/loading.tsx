/** Minimal: a 2px accent line across the top. Most pages are static, so it is rarely seen. */
export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="fixed inset-x-0 top-0 z-[56] h-[2px] overflow-hidden">
      <div className="h-full w-1/3 animate-[loading_1.1s_var(--ease-inout)_infinite] bg-accent" />
    </div>
  );
}
