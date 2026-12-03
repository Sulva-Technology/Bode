"use client";

import { useRef } from "react";
import type { Award } from "@/content/types";
import { prefersReducedMotion, useMotion } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type Point = [number, number];

const STEM: [Point, Point, Point, Point] = [
  [100, 188],
  [42, 176],
  [14, 112],
  [44, 30],
];

function bezier(t: number): Point {
  const [p0, p1, p2, p3] = STEM;
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]];
}

/** Almond-shaped leaves along the stem, alternating sides. */
function leaves(): string[] {
  const out: string[] = [];
  for (let i = 0; i < 7; i += 1) {
    const t = 0.14 + i * 0.12;
    const [x, y] = bezier(t);
    const [nx, ny] = bezier(t + 0.01);
    const len = Math.hypot(nx - x, ny - y) || 1;
    const tx = (nx - x) / len;
    const ty = (ny - y) / len;
    const side = i % 2 === 0 ? 1 : -1;
    const px = -ty * side;
    const py = tx * side;
    const size = 20 - i * 1.2;
    const tip: Point = [x + (tx * 0.6 + px) * size, y + (ty * 0.6 + py) * size];
    const c1: Point = [x + (tx * 0.9 + px * 0.2) * size, y + (ty * 0.9 + py * 0.2) * size];
    const c2: Point = [x + (px * 0.9 - tx * 0.1) * size, y + (py * 0.9 - ty * 0.1) * size];
    const f = (p: Point) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
    out.push(`M${f([x, y])} Q${f(c1)} ${f(tip)} Q${f(c2)} ${f([x, y])}`);
  }
  return out;
}

const STEM_PATH = `M${STEM[0].join(" ")} C${STEM[1].join(" ")} ${STEM[2].join(" ")} ${STEM[3].join(" ")}`;
const LEAVES = leaves();

function Laurel() {
  const branch = (
    <>
      <path d={STEM_PATH} pathLength={1} data-draw="" />
      {LEAVES.map((d, i) => (
        <path key={i} d={d} pathLength={1} data-draw="" />
      ))}
    </>
  );
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      className="absolute inset-0 h-full w-full text-muted"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    >
      <g>{branch}</g>
      <g transform="translate(200 0) scale(-1 1)">{branch}</g>
    </svg>
  );
}

/** Recognition: each award framed by a laurel outline in --muted that draws itself on scroll. */
export function Laurels({ awards }: { awards: Award[] }) {
  const ref = useRef<HTMLUListElement>(null);

  useMotion(({ gsap }) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    el.querySelectorAll<HTMLElement>("[data-award]").forEach((award) => {
      const paths = award.querySelectorAll("[data-draw]");
      gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 1.6,
        stagger: 0.04,
        ease: "power2.inOut",
        scrollTrigger: { trigger: award, start: "top 85%", once: true },
      });
    });
  }, ref);

  return (
    <ul
      ref={ref}
      className={cn(
        "grid grid-cols-1 gap-12 md:gap-8",
        awards.length === 1 && "md:mx-auto md:max-w-md",
        awards.length === 2 && "md:grid-cols-2",
        awards.length >= 3 && "md:grid-cols-3",
      )}
    >
      {awards.map((award, i) => (
        <li key={i} data-award="" className="relative mx-auto aspect-square w-full max-w-[22rem]">
          <Laurel />
          <div className="absolute inset-[18%] flex flex-col items-center justify-center text-center">
            {award.year !== undefined ? <p className="label-mono text-muted">{String(award.year)}</p> : null}
            <h3 className={cn(award.year !== undefined && "mt-3", "font-display text-h3")}>{award.name}</h3>
            <p className="mt-3 text-small text-muted">{award.issuer}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
