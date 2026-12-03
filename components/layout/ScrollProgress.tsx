"use client";

import { useRef } from "react";
import { useMotion } from "@/lib/gsap";

/** A 2px accent bar at the top of long pages, tracking reading progress. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(({ gsap }) => {
    const bar = ref.current;
    if (!bar) return;
    gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: document.documentElement, start: 0, end: "max", scrub: true },
      },
    );
  }, ref);

  return <div ref={ref} aria-hidden="true" className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left scale-x-0 bg-accent" />;
}
