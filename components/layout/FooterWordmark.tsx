"use client";

import { useRef } from "react";
import { prefersReducedMotion, useMotion } from "@/lib/gsap";

/**
 * The name across the full width in display type, clipped at the bottom edge so
 * about 70% shows, rising into place as the footer scrolls in.
 */
export function FooterWordmark({ first, last }: { first: string; last: string }) {
  const name = `${first} ${last}`;
  const ref = useRef<HTMLDivElement>(null);

  useMotion(({ gsap }) => {
    const el = ref.current;
    const text = el?.firstElementChild;
    if (!el || !text || prefersReducedMotion()) return;
    gsap.fromTo(
      text,
      { yPercent: 45 },
      { yPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: true } },
    );
  }, ref);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="overflow-hidden"
      style={{
        ["--chars" as string]: Math.max(name.length, 6),
        ["--chars-split" as string]: Math.max(first.length, last.length, 6),
      }}
    >
      <p className="fit-wordmark whitespace-nowrap font-display leading-[0.9] tracking-[-0.02em]">
        <span className="block md:inline">{first}</span> <span className="block md:inline">{last}</span>
      </p>
    </div>
  );
}
