"use client";

import { useEffect, useRef } from "react";
import { person } from "@/content/person";
import { loadMotion } from "@/lib/gsap";
import { releaseIntro } from "@/lib/intro";
import { lockScroll, unlockScroll } from "@/lib/lenis";
import { PRELOADER_KEY } from "@/lib/constants";

/**
 * First visit per session only: a film slate with a 00-100 counter, the name and an
 * accent line sweeping across, then a curtain lifts to reveal the hero mid-animation.
 * Server-rendered but hidden unless the head script added html.is-preloading, so
 * crawlers and no-JS visitors never see it.
 */
export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const nameRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = ref.current;
    if (!el || !html.classList.contains("is-preloading")) {
      releaseIntro();
      return;
    }
    lockScroll();
    let cancelled = false;
    let finished = false;
    let tl: gsap.core.Timeline | null = null;
    const count = { v: 0 };
    const finish = () => {
      finished = true;
      html.classList.remove("is-preloading");
      unlockScroll();
      try {
        sessionStorage.setItem(PRELOADER_KEY, "1");
      } catch {
        // Storage can be unavailable (private mode); the preloader simply shows again.
      }
    };
    loadMotion().then(({ gsap }) => {
      if (cancelled) return;
      tl = gsap
        .timeline({ onComplete: finish })
        .to(count, {
          v: 100,
          duration: 1.2,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counterRef.current) counterRef.current.textContent = String(Math.round(count.v)).padStart(2, "0");
          },
        })
        .fromTo(
          nameRef.current,
          { opacity: 0, yPercent: 40 },
          { opacity: 1, yPercent: 0, duration: 0.9, ease: "expo.out" },
          0.1,
        )
        .fromTo(lineRef.current, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power3.inOut" }, 0.1)
        .add(releaseIntro, 1.2)
        .to(el, { yPercent: -100, duration: 0.6, ease: "power3.inOut" }, 1.2);
    });
    return () => {
      cancelled = true;
      tl?.kill();
      // Keep the class: a remount (React Strict Mode) replays the preloader; the head script's failsafe still clears it.
      if (!finished) unlockScroll();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="preloader fixed inset-0 z-[90] flex-col justify-between bg-fg p-4 text-bg md:p-8 lg:p-12"
    >
      <div className="label-mono flex justify-between text-bg/70">
        <span>SCENE 01 / TITLE CARD</span>
        <span>TAKE 1</span>
      </div>
      <p ref={nameRef} className="mx-auto max-w-[14ch] text-center font-display text-display-l">
        {person.fullName}
      </p>
      <div>
        <span ref={lineRef} className="mb-6 block h-px w-full origin-left scale-x-0 bg-accent" />
        <div className="label-mono flex items-end justify-between text-bg/70">
          <span ref={counterRef} className="font-mono text-h3 text-bg">
            00
          </span>
          <span>NOW SHOWING</span>
        </div>
      </div>
    </div>
  );
}
