"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import type { Project } from "@/content/types";
import { loadFlip, motionNow, prefersReducedMotion, type FlipStatic } from "@/lib/gsap";
import { useQueryParam } from "@/lib/url-state";
import { cn } from "@/lib/cn";
import { ProjectCard } from "./ProjectCard";

interface ProjectBrowserProps {
  projects: Project[];
  categories: string[];
}

/**
 * Filter bar ("All" plus categories, aria-pressed pills) over a two-column grid.
 * Filtering is client-side with a Flip layout animation, synced to ?category=.
 */
export function ProjectBrowser({ projects, categories }: ProjectBrowserProps) {
  const [param, setParam] = useQueryParam("category");
  const active = param && categories.includes(param) ? param : null;
  const gridRef = useRef<HTMLUListElement>(null);
  const flipRef = useRef<FlipStatic | null>(null);
  const flipState = useRef<ReturnType<FlipStatic["getState"]> | null>(null);
  const visible = projects.filter((p) => !active || p.category === active);

  useEffect(() => {
    loadFlip().then((Flip) => {
      flipRef.current = Flip;
    });
  }, []);

  function choose(category: string | null) {
    if (category === active) return;
    const Flip = flipRef.current;
    if (Flip && gridRef.current && !prefersReducedMotion()) {
      flipState.current = Flip.getState(gridRef.current.querySelectorAll("[data-flip-id]"));
    }
    setParam(category);
  }

  useLayoutEffect(() => {
    const state = flipState.current;
    const Flip = flipRef.current;
    const m = motionNow();
    if (!state || !Flip || !m || !gridRef.current) return;
    const { gsap } = m;
    flipState.current = null;
    Flip.from(state, {
      targets: gridRef.current.querySelectorAll("[data-flip-id]"),
      duration: 0.7,
      ease: "power3.inOut",
      absolute: true,
      onEnter: (elements) => gsap.fromTo(elements, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "expo.out" }),
      onLeave: (elements) => gsap.to(elements, { opacity: 0, duration: 0.3 }),
    });
  }, [active]);

  const pill = (label: string, value: string | null) => {
    const pressed = active === value;
    return (
      <button
        key={label}
        type="button"
        aria-pressed={pressed}
        onClick={() => choose(value)}
        className={cn(
          "inline-flex min-h-11 items-center rounded-pill border px-5 text-small font-medium transition-colors duration-300",
          pressed ? "border-fg bg-fg text-bg" : "border-line hover:border-fg",
        )}
      >
        {label}
      </button>
    );
  };

  return (
    <section aria-labelledby="projects-title" className="border-t border-line py-20 md:py-28">
      <div className="container-site">
        <div className="mb-12 flex flex-col gap-8 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="projects-title" className="font-display text-h2">
            Projects <span className="label-mono align-middle text-muted">({String(visible.length).padStart(2, "0")})</span>
          </h2>
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {pill("All", null)}
            {categories.map((category) => pill(category, category))}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          {active ? `Showing ${visible.length} ${active} projects` : `Showing all ${projects.length} projects`}
        </p>
        <ul ref={gridRef} className="project-grid grid grid-cols-1 gap-x-8 gap-y-16 pb-[2vh] lg:grid-cols-2 lg:gap-y-24">
          {projects.map((project) => {
            const hidden = Boolean(active && project.category !== active);
            return (
              <li key={project.slug} data-flip-id={project.slug} hidden={hidden}>
                <ProjectCard project={project} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
