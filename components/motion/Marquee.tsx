import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface MarqueeProps {
  items: ReactNode[];
  /** Seconds per loop. */
  duration?: number;
  pauseOnHover?: boolean;
  separator?: ReactNode;
  className?: string;
  itemClassName?: string;
  label?: string;
}

/**
 * Infinite CSS marquee. The second copy is aria-hidden; with reduced motion it is
 * removed and the items sit still and wrap.
 */
export function Marquee({ items, duration = 40, pauseOnHover = false, separator, className, itemClassName, label }: MarqueeProps) {
  const row = (copy: number) => (
    <ul
      className="flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-center"
      aria-hidden={copy === 1 ? true : undefined}
      data-copy={copy}
    >
      {items.map((item, i) => (
        <li key={i} className={cn("flex shrink-0 items-center", itemClassName)}>
          {item}
          {separator ? <span aria-hidden="true">{separator}</span> : null}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={cn("marquee overflow-hidden", className)}
      data-pause-on-hover={pauseOnHover}
      role={label ? "region" : undefined}
      aria-label={label}
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
    >
      <div className="marquee-track flex w-max motion-reduce:w-full motion-reduce:[&>[data-copy='1']]:hidden">
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}
