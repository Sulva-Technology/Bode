"use client";

import { useRef } from "react";
import type { Ph } from "@/content/types";
import { prefersReducedMotion, useMotion } from "@/lib/gsap";

interface CounterProps {
  value: number | Ph;
  prefix?: string;
  suffix?: string;
  className?: string;
}

const formatter = new Intl.NumberFormat("en-GB");

/**
 * Server-renders the final value. Counts up client-side only once in view, so it can
 * never show 0 if JavaScript fails. Placeholder strings render as plain text.
 */
export function Counter({ value, prefix = "", suffix = "", className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const isNumber = typeof value === "number";

  useMotion(({ gsap, ScrollTrigger }) => {
    const target = numberRef.current;
    if (!isNumber || !target || prefersReducedMotion()) return;
    const state = { v: 0 };
    ScrollTrigger.create({
      trigger: ref.current,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.fromTo(
          state,
          { v: 0 },
          {
            v: value,
            duration: 1.6,
            ease: "expo.out",
            onUpdate: () => {
              target.textContent = formatter.format(Math.round(state.v));
            },
          },
        );
      },
    });
  }, ref);

  return (
    <span ref={ref} className={className}>
      {prefix}
      <span ref={numberRef}>{isNumber ? formatter.format(value) : value}</span>
      {suffix}
    </span>
  );
}
