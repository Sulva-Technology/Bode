"use client";

import { useRef, type ReactNode } from "react";
import { loadSplitText, motion, prefersReducedMotion, useMotion } from "@/lib/gsap";
import { whenIntroReady } from "@/lib/intro";

type Tag = "h1" | "h2" | "h3" | "h4" | "blockquote";

interface RevealTextProps {
  as?: Tag;
  id?: string;
  className?: string;
  children: ReactNode;
  /** "scroll": when it enters the viewport. "intro": after the preloader, on first paint. */
  trigger?: "scroll" | "intro";
  delay?: number;
  duration?: number;
  stagger?: number;
}

/**
 * Line-by-line mask reveal. The parent keeps its full text in aria-label and the
 * generated line elements are aria-hidden, so screen readers and crawlers always
 * read whole words. Re-splits on resize and reverts on unmount.
 */
export function RevealText({
  as = "h2",
  id,
  className,
  children,
  trigger = "scroll",
  delay = 0,
  duration = motion.reveal,
  stagger = motion.lineStagger,
}: RevealTextProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  // Every allowed tag accepts the same ref and props; narrow the union for JSX.
  const Element = as as "h2";

  useMotion(({ gsap, defer }) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const label = (el.textContent ?? "").replace(/\s+/g, " ").trim();
    el.setAttribute("aria-label", label);

    defer(loadSplitText(), (SplitText) => {
      let released = trigger !== "intro";
      let current: gsap.core.Tween | null = null;
      const split = SplitText.create(el, {
        type: "lines",
        mask: "lines",
        aria: "hidden",
        autoSplit: true,
        onSplit(self) {
          gsap.set(el, { visibility: "visible" });
          current = gsap.from(self.lines, {
            yPercent: 115,
            duration,
            stagger,
            delay,
            ease: motion.ease,
            paused: !released,
            scrollTrigger: trigger === "scroll" ? { trigger: el, start: "top 90%", once: true } : undefined,
          });
          return current;
        },
      });
      const stopWaiting =
        trigger === "intro"
          ? whenIntroReady(() => {
              released = true;
              current?.play();
            })
          : () => {};
      return () => {
        stopWaiting();
        split.revert();
      };
    });
  }, ref);

  return (
    <Element ref={ref} id={id} data-reveal="text" className={className}>
      {children}
    </Element>
  );
}
