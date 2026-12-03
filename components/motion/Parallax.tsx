"use client";

import { useRef, type ReactNode } from "react";
import { prefersReducedMotion, useMotion } from "@/lib/gsap";
import { cn } from "@/lib/cn";

interface ParallaxProps {
  /** Percentage of its own height the content drifts, e.g. -8. */
  amount?: number;
  /** Scale the content from this value to 1 as the section enters (closing scene uses 1.1). */
  scaleFrom?: number;
  className?: string;
  children: ReactNode;
}

/** Scrubbed drift (and optional settle-in scale) for images. */
export function Parallax({ amount = -8, scaleFrom, className, children }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(({ gsap }) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const inner = el.firstElementChild;
    if (!inner) return;
    if (amount !== 0) {
      gsap.fromTo(
        inner,
        { yPercent: 0 },
        { yPercent: amount, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } },
      );
    }
    if (scaleFrom) {
      gsap.fromTo(
        inner,
        { scale: scaleFrom },
        { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 20%", scrub: true } },
      );
    }
  }, ref);

  const positioned = /\b(absolute|fixed|sticky)\b/.test(className ?? "");
  return (
    <div ref={ref} className={cn("overflow-hidden", positioned ? "" : "relative", className)}>
      <div className="relative h-full w-full will-change-transform">{children}</div>
    </div>
  );
}
