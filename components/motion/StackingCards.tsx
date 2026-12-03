"use client";

import { useRef, type ReactNode } from "react";
import { prefersReducedMotion, useMotion } from "@/lib/gsap";
import { cn } from "@/lib/cn";

interface StackingCardsProps {
  className?: string;
  children: ReactNode;
}

/**
 * Desktop: every [data-stack-card] child sticks at 12vh while the next slides over it;
 * the cards underneath scale to 0.94 and darken. Below 1024px: a plain vertical stack.
 */
export function StackingCards({ className, children }: StackingCardsProps) {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(({ gsap }) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 64rem)", () => {
      const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-stack-card]"));
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const inner = card.querySelector<HTMLElement>("[data-stack-inner]");
        const shade = card.querySelector<HTMLElement>("[data-stack-shade]");
        const scroll = { trigger: next, start: "top bottom", end: "top 12%", scrub: true };
        if (inner) gsap.fromTo(inner, { scale: 1 }, { scale: 0.94, ease: "none", scrollTrigger: scroll });
        if (shade) gsap.fromTo(shade, { opacity: 0 }, { opacity: 0.35, ease: "none", scrollTrigger: scroll });
      });
    });
    return () => mm.revert();
  }, ref);

  return (
    <div ref={ref} className={cn("relative", className)}>
      {children}
    </div>
  );
}
