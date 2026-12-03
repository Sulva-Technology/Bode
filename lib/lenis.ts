"use client";

import type Lenis from "lenis";

/** The single Lenis instance, set by the SmoothScroll provider. Null with reduced motion. */
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null): void {
  instance = lenis;
}

export function getLenis(): Lenis | null {
  return instance;
}

/** Scroll to a position or element, smoothly when Lenis is running. */
export function scrollToTarget(target: number | string | HTMLElement, immediate = false): void {
  if (instance) {
    instance.scrollTo(target, { immediate, force: true, offset: 0 });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
    return;
  }
  const element = typeof target === "string" ? document.querySelector(target) : target;
  element?.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
}

let lockCount = 0;

/** Locks page scroll (menu, lightbox). Nested locks are counted. */
export function lockScroll(): void {
  lockCount += 1;
  if (lockCount === 1) {
    instance?.stop();
    document.documentElement.classList.add("scroll-locked");
  }
}

export function unlockScroll(): void {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    instance?.start();
    document.documentElement.classList.remove("scroll-locked");
  }
}
