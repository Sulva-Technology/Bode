"use client";

/**
 * Coordinates the first-visit preloader with the hero title card, so the hero
 * is revealed mid-animation as the curtain lifts.
 */
let released = false;
const waiting = new Set<() => void>();

function preloading(): boolean {
  return typeof document !== "undefined" && document.documentElement.classList.contains("is-preloading");
}

export function whenIntroReady(callback: () => void): () => void {
  if (released || !preloading()) {
    callback();
    return () => {};
  }
  waiting.add(callback);
  return () => {
    waiting.delete(callback);
  };
}

export function releaseIntro(): void {
  released = true;
  waiting.forEach((callback) => callback());
  waiting.clear();
}
