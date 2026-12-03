"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import { motionNow, prefersReducedMotion } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";

interface TransitionApi {
  navigate: (href: string) => void;
}

const TransitionContext = createContext<TransitionApi | null>(null);

export function useTransitionApi(): TransitionApi | null {
  return useContext(TransitionContext);
}

function labelFor(labels: Record<string, string>, href: string): string {
  const path = href.split(/[?#]/)[0].replace(/\/$/, "") || "/";
  return labels[path] ?? "";
}

interface ProviderProps {
  /** Path -> page name for the curtain, built on the server from nav, projects and posts. */
  labels: Record<string, string>;
  children: ReactNode;
}

/**
 * Accent curtain between pages. Internal links play the cover, then push; the
 * pathname listener plays the reveal. Back/forward only plays the reveal.
 * Added delay stays under 900ms. Off with reduced motion.
 */
export function PageTransitionProvider({ labels, children }: ProviderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const coveredRef = useRef(false);
  const busyRef = useRef(false);
  const lastPathRef = useRef(pathname);

  const navigate = useCallback(
    (href: string) => {
      const overlay = overlayRef.current;
      const label = labelRef.current;
      const gsap = motionNow()?.gsap;
      if (!overlay || !label || !gsap || busyRef.current || prefersReducedMotion()) {
        router.push(href);
        return;
      }
      busyRef.current = true;
      coveredRef.current = true;
      label.textContent = labelFor(labels, href);
      gsap
        .timeline()
        .set(overlay, { visibility: "visible", clipPath: "inset(100% 0% 0% 0%)" })
        .set(label, { yPercent: 110 })
        .to(overlay, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.4, ease: "power3.inOut" })
        .to(label, { yPercent: 0, duration: 0.45, ease: "expo.out" }, 0.12)
        .add(() => router.push(href), 0.4);
    },
    [router, labels],
  );

  useEffect(() => {
    if (lastPathRef.current === pathname) return;
    lastPathRef.current = pathname;
    const overlay = overlayRef.current;
    const label = labelRef.current;
    if (!overlay || !label) return;
    const fromCover = coveredRef.current;
    coveredRef.current = false;
    const m = motionNow();
    if (!m || prefersReducedMotion()) {
      overlay.style.visibility = "hidden";
      busyRef.current = false;
      return;
    }
    const { gsap, ScrollTrigger } = m;
    if (fromCover) {
      getLenis()?.scrollTo(0, { immediate: true, force: true });
    } else {
      label.textContent = labelFor(labels, pathname);
      gsap.set(overlay, { visibility: "visible", clipPath: "inset(0% 0% 0% 0%)" });
      gsap.set(label, { yPercent: 0 });
    }
    const timeline = gsap
      .timeline({
        delay: fromCover ? 0.08 : 0,
        onComplete: () => {
          gsap.set(overlay, { visibility: "hidden" });
          busyRef.current = false;
          ScrollTrigger.refresh();
        },
      })
      .to(label, { yPercent: -110, duration: 0.35, ease: "power3.in" }, 0)
      .to(overlay, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.45, ease: "power3.inOut" }, 0.05);
    return () => {
      timeline.progress(1);
    };
  }, [pathname, labels]);

  const api = useMemo(() => ({ navigate }), [navigate]);

  return (
    <TransitionContext.Provider value={api}>
      {children}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[80] grid place-items-center bg-accent text-accent-fg"
        style={{ visibility: "hidden" }}
      >
        <span className="block overflow-hidden px-4 pb-[0.1em]">
          <span ref={labelRef} className="block text-center font-display text-display-l italic" />
        </span>
      </div>
    </TransitionContext.Provider>
  );
}
