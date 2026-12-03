"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

interface AccordionProps {
  items: { q: string; a: string }[];
  className?: string;
  headingLevel?: "h3" | "h4";
}

/** Accessible accordion: buttons with aria-expanded controlling labelled regions. */
export function Accordion({ items, className, headingLevel: Heading = "h3" }: AccordionProps) {
  const baseId = useId();
  const [open, setOpen] = useState<Set<number>>(() => new Set());

  function toggle(index: number) {
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  return (
    <div className={cn("border-t border-line", className)}>
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const buttonId = `${baseId}-button-${i}`;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div key={i} className="border-b border-line">
            <Heading className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="group flex min-h-16 w-full items-center justify-between gap-6 py-6 text-left font-display text-h3"
              >
                <span>{item.q}</span>
                <Icon
                  name="plus"
                  size={22}
                  className={cn(
                    "shrink-0 transition-transform duration-500 ease-expo group-hover:text-accent",
                    isOpen && "rotate-45",
                  )}
                />
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="accordion-panel"
              data-open={isOpen}
              inert={!isOpen}
            >
              <div>
                <p className="measure pb-8 text-muted">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
