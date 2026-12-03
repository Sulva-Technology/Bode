"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { motion, prefersReducedMotion, useMotion } from "@/lib/gsap";

interface RevealProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  /** "fade": the element rises in. "stagger": its direct children rise in one after another. */
  mode?: "fade" | "stagger";
  delay?: number;
  stagger?: number;
  start?: string;
  id?: string;
}

/** Rises content into place once, when it scrolls into view. */
export function Reveal({
  as: Tag = "div",
  className,
  children,
  mode = "fade",
  delay = 0,
  stagger = 0.08,
  start = "top 88%",
  id,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useMotion(({ gsap }) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const targets = mode === "stagger" ? Array.from(el.children) : el;
    gsap.fromTo(
      targets,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: motion.reveal,
        ease: motion.ease,
        delay,
        stagger: mode === "stagger" ? stagger : 0,
        scrollTrigger: { trigger: el, start, once: true },
      },
    );
  }, ref);

  return (
    <Tag ref={ref} id={id} data-reveal={mode} className={className}>
      {children}
    </Tag>
  );
}
