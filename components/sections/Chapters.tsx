"use client";

import { useRef, useState } from "react";
import type { Chapter } from "@/content/types";
import { useMotion } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { Label } from "@/components/ui/Label";
import { Media } from "@/components/ui/Media";
import { RevealText } from "@/components/motion/RevealText";

interface ChaptersProps {
  chapters: Chapter[];
  pullQuotes: string[];
}

/** Two chapters per sticky block, with a full-width pull quote between blocks. */
function groups(chapters: Chapter[]): Chapter[][] {
  const out: Chapter[][] = [];
  for (let i = 0; i < chapters.length; i += 2) out.push(chapters.slice(i, i + 2));
  return out;
}

/**
 * Chapters I to IV. Desktop: the left column is sticky and crossfades the numeral,
 * title and image as each chapter takes over; the right column scrolls the text.
 * A small fixed indicator reads "Chapter II of IV". Mobile: stacked.
 */
export function Chapters({ chapters, pullQuotes }: ChaptersProps) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const total = chapters[chapters.length - 1]?.numeral ?? "IV";

  useMotion(({ ScrollTrigger }) => {
    const el = ref.current;
    if (!el) return;
    ScrollTrigger.create({
      trigger: el,
      start: "top 60%",
      end: "bottom 40%",
      onToggle: (self) => setInView(self.isActive),
    });
    el.querySelectorAll<HTMLElement>("[data-chapter]").forEach((article) => {
      ScrollTrigger.create({
        trigger: article,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => {
          if (self.isActive) setActive(Number(article.dataset.chapter));
        },
      });
    });
  }, ref);

  return (
    <section ref={ref} aria-label="The story in four chapters" className="relative border-t border-line">
      {groups(chapters).map((group, g) => (
        <div key={g}>
          <div className="container-site grid-site">
            <div className="hidden lg:col-span-5 lg:block">
              <div className="sticky top-[calc(var(--header-h)+2rem)] flex h-[calc(100svh-var(--header-h)-4rem)] flex-col py-8">
                {group.map((chapter) => {
                  const i = chapters.indexOf(chapter);
                  const first = chapters.indexOf(group[0]);
                  const last = chapters.indexOf(group[group.length - 1]);
                  const shown = Math.min(Math.max(active, first), last) === i;
                  return (
                    <div
                      key={chapter.numeral}
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-0 flex flex-col py-8 transition-opacity duration-700 ease-expo",
                        shown ? "opacity-100" : "opacity-0",
                      )}
                    >
                      <p className="font-display text-display-xl italic">{chapter.numeral}</p>
                      <p className="mt-4 max-w-[14ch] font-display text-h2">{chapter.title}</p>
                      <div className="relative mt-8 min-h-0 flex-1">
                        <Media image={chapter.image} fill sizes="38vw" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
              {group.map((chapter) => {
                const i = chapters.indexOf(chapter);
                return (
                  <article
                    key={chapter.numeral}
                    data-chapter={i}
                    aria-labelledby={`chapter-${i}`}
                    className="flex flex-col justify-center border-b border-line py-16 last:border-b-0 md:py-24 lg:min-h-svh lg:border-b-0"
                  >
                    <p aria-hidden="true" className="font-display text-display-xl italic lg:hidden">
                      {chapter.numeral}
                    </p>
                    <h2 id={`chapter-${i}`} className="mt-4 lg:mt-0">
                      <Label as="span" className="mb-4 block">
                        Chapter {chapter.numeral}
                      </Label>
                      <span className="block font-display text-h2 lg:sr-only">{chapter.title}</span>
                    </h2>
                    <div className="relative mt-8 aspect-[4/5] w-full overflow-hidden lg:hidden">
                      <Media image={chapter.image} fill sizes="(min-width: 768px) 80vw, 100vw" />
                    </div>
                    <div className="mt-8 flex max-w-[62ch] flex-col gap-6 text-body lg:mt-6">
                      {chapter.body.map((paragraph, p) => (
                        <p key={p} className={p === 0 ? "text-lead" : "text-muted"}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {pullQuotes[g] ? (
            <div className="border-y border-line py-20 md:py-28 lg:py-36">
              <div className="container-site">
                <figure>
                  <RevealText as="blockquote" className="max-w-[22ch] font-display text-display-l italic">
                    “{pullQuotes[g]}”
                  </RevealText>
                  <figcaption className="label-mono mt-8 text-muted">In my own words</figcaption>
                </figure>
              </div>
            </div>
          ) : null}
        </div>
      ))}

      <p
        aria-hidden="true"
        className={cn(
          "label-mono pointer-events-none fixed bottom-5 left-4 z-30 bg-bg px-3 py-2 transition-opacity duration-500 md:left-8",
          inView ? "opacity-100" : "opacity-0",
        )}
      >
        Chapter {chapters[active]?.numeral} of {total}
      </p>
    </section>
  );
}
