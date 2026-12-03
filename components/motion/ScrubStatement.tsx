"use client";

import { Fragment, useRef } from "react";
import type { ImageRef } from "@/content/types";
import { prefersReducedMotion, useMotion } from "@/lib/gsap";
import { Media } from "@/components/ui/Media";
import { cn } from "@/lib/cn";

interface ScrubStatementProps {
  /** Text with [img:N] tokens marking where inline photos sit. */
  text: string;
  images: ImageRef[];
  className?: string;
}

type Token = { kind: "word"; value: string } | { kind: "image"; index: number };

/** Splits into words, keeping {{PLACEHOLDER: with guidance}} as one token. */
function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  const pattern = /\[img:(\d+)\]|\{\{[^{}]*\}\}|\S+/g;
  for (const match of text.matchAll(pattern)) {
    if (match[1]) tokens.push({ kind: "image", index: Number(match[1]) - 1 });
    else tokens.push({ kind: "word", value: match[0] });
  }
  return tokens;
}

/**
 * The home statement. Words brighten from 20% to 100% as the visitor scrolls
 * (scrubbed) and the small photos inside the sentence scale up as they are reached.
 */
export function ScrubStatement({ text, images, className }: ScrubStatementProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const tokens = tokenize(text);

  useMotion(({ gsap }) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const parts = Array.from(el.querySelectorAll<HTMLElement>("[data-token]"));
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 40%", scrub: 0.6 },
    });
    parts.forEach((part, i) => {
      if (part.dataset.token === "image") {
        tl.fromTo(part, { scale: 0 }, { scale: 1, duration: 1, ease: "power2.out" }, i * 0.5);
      } else {
        tl.fromTo(part, { opacity: 0.2 }, { opacity: 1, duration: 0.8, ease: "none" }, i * 0.5);
      }
    });
  }, ref);

  return (
    <p ref={ref} className={cn("font-display", className)}>
      {tokens.map((token, i) => {
        const space = i < tokens.length - 1 ? " " : "";
        if (token.kind === "image") {
          const image = images[token.index];
          if (!image) return null;
          return (
            <Fragment key={i}>
              <span
                data-token="image"
                className="relative mx-[0.08em] inline-block aspect-[3/2] h-[0.8em] origin-center translate-y-[0.06em] overflow-hidden align-baseline"
              >
                <Media image={image} fill sizes="12rem" />
              </span>
              {space}
            </Fragment>
          );
        }
        return (
          <Fragment key={i}>
            <span data-token="word">{token.value}</span>
            {space}
          </Fragment>
        );
      })}
    </p>
  );
}
