"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { motion, prefersReducedMotion, useMotion } from "@/lib/gsap";
import { whenIntroReady } from "@/lib/intro";
import { cn } from "@/lib/cn";

interface RevealImageProps {
  className?: string;
  innerClassName?: string;
  children: ReactNode;
  trigger?: "scroll" | "intro";
  delay?: number;
  duration?: number;
  style?: CSSProperties;
}

/** Clip-path reveal from the bottom edge, with the image settling from scale 1.15 to 1. */
export function RevealImage({
  className,
  innerClassName,
  children,
  trigger = "scroll",
  delay = 0,
  duration = motion.reveal,
  style,
}: RevealImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useMotion(({ gsap }) => {
    const el = ref.current;
    const inner = innerRef.current;
    if (!el || !inner || prefersReducedMotion()) return;
    const tl = gsap.timeline({
      paused: trigger === "intro",
      delay,
      scrollTrigger: trigger === "scroll" ? { trigger: el, start: "top 90%", once: true } : undefined,
    });
    tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration, ease: motion.ease }).fromTo(
      inner,
      { scale: 1.15 },
      { scale: 1, duration: duration + 0.4, ease: motion.ease },
      0,
    );
    if (trigger === "intro") return whenIntroReady(() => tl.play());
  }, ref);

  return (
    <div ref={ref} data-reveal="image" className={cn("relative overflow-hidden", className)} style={style}>
      <div ref={innerRef} className={cn("relative h-full w-full", innerClassName)}>
        {children}
      </div>
    </div>
  );
}
