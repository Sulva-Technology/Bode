"use client";

import { useEffect, type ReactNode } from "react";
import { loadMotion, prefersReducedMotion } from "@/lib/gsap";
import { setLenis } from "@/lib/lenis";

/**
 * One Lenis instance, driven by gsap.ticker and synced to ScrollTrigger.
 * Disabled with reduced motion. Refreshes ScrollTrigger once fonts and images load.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const refresh = () => {
      loadMotion().then(({ ScrollTrigger }) => ScrollTrigger.refresh());
    };
    document.fonts?.ready.then(refresh).catch(() => undefined);
    window.addEventListener("load", refresh, { once: true });

    if (prefersReducedMotion()) {
      return () => window.removeEventListener("load", refresh);
    }

    // Lenis loads after hydration so it stays out of the first-load bundle.
    let cancelled = false;
    let teardown = () => {};
    Promise.all([import("lenis"), loadMotion()]).then(([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
      if (cancelled) return;
      const lenis = new Lenis({ autoRaf: false, lerp: 0.11, wheelMultiplier: 1, touchMultiplier: 1.2 });
      const onScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onScroll);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);
      teardown = () => {
        gsap.ticker.remove(tick);
        lenis.off("scroll", onScroll);
        lenis.destroy();
        setLenis(null);
      };
    });

    return () => {
      cancelled = true;
      window.removeEventListener("load", refresh);
      teardown();
    };
  }, []);

  return <>{children}</>;
}
