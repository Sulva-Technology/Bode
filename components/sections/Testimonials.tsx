"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { Testimonial } from "@/content/types";
import { loadSplitText, motion, prefersReducedMotion, useMotion } from "@/lib/gsap";
import { pad2 } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Media } from "@/components/ui/Media";

interface TestimonialsProps {
  items: Testimonial[];
  label?: string;
  title?: string;
}

/**
 * SCENE 06 / In their words. One testimonial at a time: prev/next buttons, arrow keys
 * and swipe, a "01 / 03" counter, no autoplay, a crossfade with a line reveal.
 */
export function Testimonials({ items, label = "SCENE 06 / In their words", title = "In their words" }: TestimonialsProps) {
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const touched = useRef(false);
  const pointerStart = useRef<number | null>(null);
  const count = items.length;

  useMotion(
    ({ gsap, defer }) => {
      const el = ref.current;
      if (!el || !touched.current || prefersReducedMotion()) return;
      const quote = el.querySelector<HTMLElement>(`[data-quote="${index}"] [data-quote-text]`);
      const meta = el.querySelector<HTMLElement>(`[data-quote="${index}"] [data-quote-meta]`);
      if (!quote) return;
      defer(loadSplitText(), (SplitText) => {
        const split = SplitText.create(quote, { type: "lines", mask: "lines", aria: "hidden" });
        gsap.from(split.lines, { yPercent: 110, duration: 0.9, stagger: motion.lineStagger, ease: motion.ease });
        if (meta) gsap.from(meta, { opacity: 0, y: 12, duration: 0.6, delay: 0.25, ease: motion.ease });
        return () => split.revert();
      });
    },
    ref,
    index,
  );

  if (!count) return null;

  function go(delta: number) {
    touched.current = true;
    setIndex((current) => (current + delta + count) % count);
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    pointerStart.current = event.clientX;
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (pointerStart.current === null) return;
    const delta = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1);
  }

  return (
    <section
      ref={ref}
      aria-labelledby="testimonials-title"
      aria-roledescription="carousel"
      onKeyDown={onKeyDown}
      className="border-t border-line py-20 md:py-28 lg:py-36"
    >
      <div className="container-site">
        <div className="mb-12 flex items-end justify-between gap-6 md:mb-16">
          <div>
            <Label className="mb-6">{label}</Label>
            <h2 id="testimonials-title" className="font-display text-h2">
              {title}
            </h2>
          </div>
          <p className="label-mono text-muted" aria-live="polite" aria-atomic="true">
            <span className="sr-only">Testimonial </span>
            {pad2(index + 1)} <span aria-hidden="true">/</span>
            <span className="sr-only"> of </span> {pad2(count)}
          </p>
        </div>

        <div className="grid touch-pan-y" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          {items.map((item, i) => {
            const active = i === index;
            return (
              <figure
                key={item.id}
                data-quote={i}
                aria-roledescription="slide"
                aria-label={`${pad2(i + 1)} of ${pad2(count)}`}
                aria-hidden={active ? undefined : true}
                inert={!active}
                className={cn(
                  "col-start-1 row-start-1 grid-site gap-y-10 transition-opacity duration-700 ease-expo",
                  active ? "opacity-100" : "pointer-events-none opacity-0",
                )}
              >
                <blockquote className="col-span-4 md:col-span-8 lg:col-span-10">
                  <p data-quote-text className="font-display text-h2">
                    <span aria-hidden="true">“</span>
                    {item.quote}
                    <span aria-hidden="true">”</span>
                  </p>
                </blockquote>
                <figcaption data-quote-meta className="col-span-4 flex items-center gap-4 md:col-span-8">
                  <span className="relative size-14 shrink-0 overflow-hidden">
                    <Media image={item.avatar} fill sizes="56px" />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-small text-muted">
                      {item.role}, {item.company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {count > 1 ? (
          <div className="mt-12 flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="grid size-12 place-items-center border border-line transition-colors hover:border-fg"
            >
              <Icon name="arrow-left" size={18} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="grid size-12 place-items-center border border-line transition-colors hover:border-fg"
            >
              <Icon name="arrow-right" size={18} />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
