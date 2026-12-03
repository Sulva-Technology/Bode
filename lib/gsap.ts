"use client";

import { useEffect, useEffectEvent, type RefObject } from "react";

/**
 * GSAP is loaded lazily, right after hydration, so it stays out of the first-load
 * bundle. Components describe their animation in `useMotion`; it runs inside a GSAP
 * context once the runtime has arrived and is reverted automatically on unmount.
 */

type Gsap = typeof import("gsap").gsap;
type ScrollTriggerStatic = typeof import("gsap/ScrollTrigger").ScrollTrigger;
type SplitTextStatic = typeof import("gsap/SplitText").SplitText;
export type FlipStatic = typeof import("gsap/Flip").Flip;
export type DraggableStatic = typeof import("gsap/Draggable").Draggable;

export interface Motion {
  gsap: Gsap;
  ScrollTrigger: ScrollTriggerStatic;
}

/** Motion tokens from the brief (Section 5.4). */
export const motion = {
  ease: "expo.out",
  easeInOut: "power3.inOut",
  ui: 0.3,
  standard: 0.6,
  reveal: 1.1,
  titleCard: 1.6,
  lineStagger: 0.08,
} as const;

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

let core: Promise<Motion> | null = null;
let ready: Motion | null = null;

export function loadMotion(): Promise<Motion> {
  core ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: motion.ease, duration: motion.standard });
    ScrollTrigger.config({ ignoreMobileResize: true });
    ready = { gsap, ScrollTrigger };
    return ready;
  });
  return core;
}

/** The runtime if it has already loaded (for event handlers), otherwise null. */
export function motionNow(): Motion | null {
  return ready;
}

export async function loadSplitText(): Promise<SplitTextStatic> {
  const [{ gsap }, { SplitText }] = await Promise.all([loadMotion(), import("gsap/SplitText")]);
  gsap.registerPlugin(SplitText);
  return SplitText;
}

export async function loadFlip(): Promise<FlipStatic> {
  const [{ gsap }, { Flip }] = await Promise.all([loadMotion(), import("gsap/Flip")]);
  gsap.registerPlugin(Flip);
  return Flip;
}

export async function loadDraggable(): Promise<DraggableStatic> {
  const [{ gsap }, { Draggable }, { InertiaPlugin }] = await Promise.all([
    loadMotion(),
    import("gsap/Draggable"),
    import("gsap/InertiaPlugin"),
  ]);
  gsap.registerPlugin(Draggable, InertiaPlugin);
  return Draggable;
}

export interface MotionApi extends Motion {
  context: gsap.Context;
  /** Runs `run` inside this context once `load` resolves, unless the component has unmounted. */
  defer: <T>(load: Promise<T>, run: (value: T) => void | (() => void)) => void;
}

/**
 * Runs `setup` in a GSAP context scoped to `scope`, once the runtime has loaded.
 * Return a function from `setup` for extra cleanup. Re-runs when `key` changes.
 */
export function useMotion(
  setup: (api: MotionApi) => void | (() => void),
  scope: RefObject<Element | null>,
  key: string | number | null = null,
): void {
  const start = useEffectEvent((m: Motion, isActive: () => boolean) => {
    let cleanup: void | (() => void);
    const context = m.gsap.context(() => undefined, scope.current ?? undefined);
    const defer: MotionApi["defer"] = (load, run) => {
      load.then((value) => {
        if (isActive()) context.add(() => run(value));
      });
    };
    context.add(() => {
      cleanup = setup({ ...m, context, defer });
    });
    return () => {
      if (typeof cleanup === "function") cleanup();
      context.revert();
    };
  });

  useEffect(() => {
    let active = true;
    let stop: (() => void) | null = null;
    loadMotion().then((m) => {
      if (active) stop = start(m, () => active);
    });
    return () => {
      active = false;
      stop?.();
    };
  }, [key]);
}
