"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * A 10px dot that follows the pointer with slight lag. Over [data-cursor] elements it
 * grows into a 72px circle with that label ("View", "Read", "Drag", "Play"). The
 * native cursor always stays visible; the dot hides over form fields.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!dot || !label) return;
    const xTo = gsap.quickTo(dot, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(dot, "y", { duration: 0.35, ease: "power3.out" });
    let current = "";
    let hidden = true;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (hidden) {
        hidden = false;
        gsap.set(dot, { x: event.clientX, y: event.clientY });
        gsap.to(dot, { opacity: 1, duration: 0.3 });
      }
      xTo(event.clientX);
      yTo(event.clientY);
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const field = target?.closest("input, textarea, select, [contenteditable='true']");
      const host = target?.closest<HTMLElement>("[data-cursor]");
      const next = field ? "__field" : (host?.dataset.cursor ?? "");
      if (next === current) return;
      current = next;
      if (next === "__field") {
        gsap.to(dot, { opacity: 0, duration: 0.2 });
        return;
      }
      label.textContent = next;
      gsap.to(dot, { opacity: 1, width: next ? 72 : 10, height: next ? 72 : 10, duration: 0.45, ease: "expo.out" });
      gsap.to(label, { opacity: next ? 1 : 0, duration: 0.25 });
    };

    const onLeave = () => {
      hidden = true;
      gsap.to(dot, { opacity: 0, duration: 0.3 });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] grid size-[10px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-pill bg-accent text-accent-fg opacity-0"
    >
      <span ref={labelRef} className="label-mono text-[0.625rem] opacity-0" />
    </div>
  );
}
