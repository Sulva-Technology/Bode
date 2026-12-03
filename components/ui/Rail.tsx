"use client";

import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

interface RailProps {
  label: string;
  children: ReactNode;
  /** Inside PinnedTimeline: on desktop the rail is driven by scroll and its controls hide. */
  pinnable?: boolean;
  className?: string;
  trackClassName?: string;
  hint?: string;
}

/**
 * Horizontal scroll-snap rail with a visible scrollbar, a swipe hint and prev/next
 * buttons. Keyboard users can focus the rail and use the arrow keys.
 */
export function Rail({ label, children, pinnable = false, className, trackClassName, hint = "Swipe" }: RailProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  function update() {
    const el = viewportRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }

  function step(direction: 1 | -1) {
    const el = viewportRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <div className={cn("relative", className)}>
      <div
        ref={viewportRef}
        data-rail-viewport
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={update}
        className={cn(
          "rail-scrollbar snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-6",
          "scroll-ps-[var(--edge)]",
          pinnable && "group-data-[pinned=true]/timeline:snap-none group-data-[pinned=true]/timeline:overflow-hidden group-data-[pinned=true]/timeline:pb-0",
        )}
      >
        <ul data-rail-track className={cn("flex w-max gap-4 px-[var(--edge)] md:gap-6 lg:gap-8", trackClassName)}>
          {children}
        </ul>
      </div>
      <div
        className={cn(
          "container-site mt-4 flex items-center justify-between gap-4",
          pinnable && "group-data-[pinned=true]/timeline:hidden",
        )}
      >
        <p className="label-mono flex items-center gap-2 text-muted" aria-hidden="true">
          {hint}
          <Icon name="arrow-right" size={14} />
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={atStart}
            aria-label={`Previous, ${label}`}
            className="grid size-11 place-items-center border border-line transition-colors hover:border-fg disabled:opacity-40"
          >
            <Icon name="arrow-left" size={18} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={atEnd}
            aria-label={`Next, ${label}`}
            className="grid size-11 place-items-center border border-line transition-colors hover:border-fg disabled:opacity-40"
          >
            <Icon name="arrow-right" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
