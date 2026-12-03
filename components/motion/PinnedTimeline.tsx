"use client";

import { useRef, type ReactNode } from "react";
import { prefersReducedMotion, useMotion } from "@/lib/gsap";
import { Rail } from "@/components/ui/Rail";

interface PinnedTimelineProps {
  /** Year ticks along the progress line. */
  ticks: string[];
  label: string;
  /** Section heading, pinned together with the track. */
  header: ReactNode;
  children: ReactNode;
}

/**
 * At 1024px and wider the section pins and the milestones travel horizontally as
 * the visitor scrolls down, with a progress line filling along the top. Narrower
 * screens (and reduced motion) get a scroll-snap rail with a swipe hint.
 */
export function PinnedTimeline({ ticks, label, header, children }: PinnedTimelineProps) {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(({ gsap }) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 64rem)", () => {
      const viewport = el.querySelector<HTMLElement>("[data-rail-viewport]");
      const track = el.querySelector<HTMLElement>("[data-rail-track]");
      const progress = el.querySelector<HTMLElement>("[data-timeline-progress]");
      if (!viewport || !track) return;
      el.dataset.pinned = "true";
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      tl.to(track, { x: () => -distance(), ease: "none" }, 0);
      if (progress) tl.fromTo(progress, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
      return () => {
        delete el.dataset.pinned;
      };
    });
    return () => mm.revert();
  }, ref);

  return (
    <div ref={ref} className="group/timeline relative lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-[calc(var(--header-h)+1rem)]">
      <div className="container-site mb-10 lg:mb-8">{header}</div>
      <div className="container-site mb-8 hidden lg:block" aria-hidden="true">
        <div className="relative h-px bg-line">
          <div data-timeline-progress className="absolute inset-0 origin-left scale-x-0 bg-accent" />
        </div>
        <ol className="mt-3 flex justify-between gap-4 overflow-hidden">
          {ticks.map((tick, i) => (
            <li key={i} className="label-mono min-w-0 truncate text-muted">
              {tick}
            </li>
          ))}
        </ol>
      </div>
      <Rail label={label} pinnable>
        {children}
      </Rail>
    </div>
  );
}
