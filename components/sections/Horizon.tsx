"use client";

import { useRef } from "react";
import type { Vision } from "@/content/types";
import { prefersReducedMotion, useMotion } from "@/lib/gsap";
import { Label } from "@/components/ui/Label";

/** Future goals on a vertical timeline; the connecting line draws itself as you scroll. */
export function Horizon({ goals }: { goals: Vision["horizon"] }) {
  const ref = useRef<HTMLElement>(null);

  useMotion(({ gsap }) => {
    const el = ref.current;
    const line = el?.querySelector("[data-horizon-line]");
    if (!el || !line || prefersReducedMotion()) return;
    gsap.fromTo(
      line,
      { strokeDashoffset: 1 },
      {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: { trigger: el.querySelector("ol"), start: "top 70%", end: "bottom 60%", scrub: true },
      },
    );
  }, ref);

  if (!goals.length) return null;
  return (
    <section ref={ref} aria-labelledby="horizon-title" className="border-t border-line py-20 md:py-28 lg:py-36">
      <div className="container-site">
        <Label className="mb-6">THE HORIZON</Label>
        <h2 id="horizon-title" className="mb-14 font-display text-h2 md:mb-20">
          Where this is going
        </h2>
        <div className="relative">
          <svg
            aria-hidden="true"
            className="absolute bottom-0 left-[0.45rem] top-2 h-[calc(100%-0.5rem)] w-px overflow-visible md:left-[calc(25%-1px)]"
            preserveAspectRatio="none"
            viewBox="0 0 1 100"
          >
            <line x1="0.5" y1="0" x2="0.5" y2="100" stroke="var(--line)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line
              data-horizon-line
              x1="0.5"
              y1="0"
              x2="0.5"
              y2="100"
              stroke="var(--accent)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset="0"
            />
          </svg>
          <ol className="flex flex-col gap-16 md:gap-24">
            {goals.map((goal, i) => (
              <li key={i} className="relative grid grid-cols-1 gap-4 pl-10 md:grid-cols-4 md:gap-8 md:pl-0">
                <span aria-hidden="true" className="absolute left-0 top-3 size-4 border border-fg bg-bg md:left-[calc(25%-0.5rem)]" />
                <p className="font-display text-display-l leading-none md:pr-10 md:text-right">{String(goal.year)}</p>
                <p className="measure text-lead md:col-span-3 md:pl-12 md:pt-3">{goal.goal}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
