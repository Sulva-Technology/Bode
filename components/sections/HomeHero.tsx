"use client";

import { useRef } from "react";
import { person } from "@/content/person";
import { motion, prefersReducedMotion, useMotion } from "@/lib/gsap";
import { whenIntroReady } from "@/lib/intro";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { Media } from "@/components/ui/Media";
import { Magnetic } from "@/components/motion/Magnetic";
import { Marquee } from "@/components/motion/Marquee";
import { Parallax } from "@/components/motion/Parallax";

/**
 * SCENE 01 / Title card. The name in large serif, revealed line by line through
 * masks; roles moving in a marquee bar along the bottom; the portrait on the right
 * (full-bleed behind the text on mobile).
 */
export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const chars = Math.max(person.firstName.length, person.lastName.length, 6);

  useMotion(({ gsap }) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const q = gsap.utils.selector(el);
    const tl = gsap.timeline({ paused: true, defaults: { ease: motion.ease } });
    // On a first visit the preloader curtain is the portrait's reveal, so it paints at once
    // (fast largest paint) and only settles in scale; later visits get the clip-path reveal.
    const curtain = document.documentElement.classList.contains("is-preloading");
    if (!curtain) {
      tl.fromTo(
        q("[data-hero-portrait]"),
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: motion.titleCard },
        0,
      );
    }
    tl.fromTo(q("[data-hero-portrait-inner]"), { scale: 1.15 }, { scale: 1, duration: motion.titleCard + 0.4 }, 0)
      .fromTo(q("[data-hero-label]"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: motion.standard }, 0.1)
      .fromTo(
        q("[data-reveal='line']"),
        { yPercent: 115, y: 0 },
        { yPercent: 0, y: 0, duration: 1.2, stagger: motion.lineStagger },
        0.2,
      )
      .fromTo(q("[data-hero-after]"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1 }, 0.75);
    return whenIntroReady(() => tl.play());
  }, ref);

  return (
    <section
      ref={ref}
      data-hero
      data-header="light-mobile"
      aria-labelledby="hero-name"
      className="relative isolate flex min-h-svh flex-col overflow-hidden text-on-image lg:h-svh lg:min-h-[46rem] lg:text-fg"
    >
      {/* Portrait: full-bleed behind the text on mobile, right five columns on desktop. */}
      <div className="absolute inset-0 -z-10 lg:inset-y-0 lg:left-auto lg:right-0 lg:w-[42vw] lg:pb-16 lg:pt-[var(--header-h)]">
        <div data-hero-portrait data-reveal="image" className="relative h-full w-full overflow-hidden">
          <Parallax amount={-8} className="absolute inset-0">
            <div data-hero-portrait-inner className="absolute inset-0">
              <Media image={person.portrait} fill priority sizes="(min-width: 1024px) 42vw, 100vw" />
            </div>
          </Parallax>
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-scrim via-scrim/70 to-scrim/10 lg:hidden" />
      </div>

      <div className="container-site flex flex-1 flex-col justify-end pb-10 pt-[calc(var(--header-h)+3rem)] lg:justify-center lg:pb-16">
        <div className="grid-site">
          <div className="col-span-4 md:col-span-7 lg:col-span-7">
            <Label className="mb-6 text-on-image-muted lg:mb-10 lg:text-muted" as="p">
              <span data-hero-label data-reveal="fade" className="inline-block">
                NOW SHOWING
              </span>
            </Label>
            <h1 id="hero-name" className="fit-name font-display leading-[0.9] tracking-[-0.02em]" style={{ ["--chars" as string]: chars }}>
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-reveal="line" className="block whitespace-nowrap">
                  {person.firstName}
                </span>
              </span>{" "}
              <span className="block overflow-hidden pb-[0.1em]">
                <em data-reveal="line" className="block whitespace-nowrap italic">
                  {person.lastName}
                </em>
              </span>
            </h1>
            <p data-hero-after data-reveal="fade" className="mt-6 max-w-[34ch] text-lead text-on-image-muted lg:mt-10 lg:text-muted">
              {person.positioningLine}
            </p>
            <div data-hero-after data-reveal="fade" className="mt-8 flex flex-col gap-3 md:flex-row lg:mt-12">
              <Magnetic className="w-full md:w-auto">
                <Button href="/contact" icon="arrow-right" className="w-full md:w-auto">
                  Work with {person.firstName}
                </Button>
              </Magnetic>
              <Button
                href="/about"
                variant="secondary"
                className="max-lg:border-on-image max-lg:text-on-image max-lg:hover:bg-on-image max-lg:hover:text-fg"
              >
                Watch the story
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div data-hero-after data-reveal="fade" className="container-site">
        <div className="grid grid-cols-2 items-center gap-y-3 border-t border-on-image/30 py-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)] lg:gap-8 lg:border-line">
          <p className="label-mono truncate">
            {person.city}, {person.country}
          </p>
          <Marquee
            className="order-last col-span-2 lg:order-none lg:col-span-1"
            items={person.roles.map((role) => (
              <span key={role} className="label-mono whitespace-nowrap">
                {role}
              </span>
            ))}
            separator={<span className="label-mono px-3">/</span>}
            duration={26}
            label="Roles"
          />
          <p className="label-mono flex items-center justify-end gap-2" aria-hidden="true">
            Scroll
            <span className="inline-block h-px w-8 bg-current" />
          </p>
        </div>
      </div>
    </section>
  );
}
