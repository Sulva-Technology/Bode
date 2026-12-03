"use client";

import { useRef, useState, type ReactNode } from "react";
import type { ImageRef } from "@/content/types";
import { prefersReducedMotion, useMotion } from "@/lib/gsap";
import { Media } from "@/components/ui/Media";

interface CursorPreviewProps {
  /** One entry per row (by data-preview-index); undefined rows show no thumbnail. */
  images: (ImageRef | undefined)[];
  children: ReactNode;
  className?: string;
}

/**
 * Desktop hover: a thumbnail of the hovered row follows the cursor. Rows mark
 * themselves with data-preview-index. Fine pointers only, never with reduced motion.
 */
export function CursorPreview({ images, children, className }: CursorPreviewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useMotion(
    ({ gsap }) => {
      const el = ref.current;
      const float = floatRef.current;
      if (!el || !float) return;
      if (prefersReducedMotion() || !window.matchMedia("(pointer: fine) and (min-width: 64rem)").matches) return;
      const xTo = gsap.quickTo(float, "x", { duration: 0.5, ease: "power3.out" });
      const yTo = gsap.quickTo(float, "y", { duration: 0.5, ease: "power3.out" });
      const move = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        xTo(event.clientX - rect.left);
        yTo(event.clientY - rect.top);
        const row = (event.target as Element).closest<HTMLElement>("[data-preview-index]");
        const index = row ? Number(row.dataset.previewIndex) : null;
        setActive(index !== null && images[index] ? index : null);
      };
      const leave = () => setActive(null);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    },
    ref,
    images.length,
  );

  return (
    <div ref={ref} className={`relative ${className ?? ""}`}>
      {children}
      <div
        ref={floatRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-10 hidden w-64 -translate-x-1/2 -translate-y-1/2 lg:block"
      >
        {images.map((image, i) =>
          image ? (
            <div
              key={i}
              className="absolute inset-x-0 top-0 aspect-[3/2] overflow-hidden transition-[clip-path,opacity] duration-500 ease-expo"
              style={{
                clipPath: active === i ? "inset(0% 0% 0% 0%)" : "inset(50% 50% 50% 50%)",
                opacity: active === i ? 1 : 0,
              }}
            >
              <Media image={{ ...image, alt: "", decorative: true }} fill sizes="16rem" />
            </div>
          ) : null,
        )}
      </div>
    </div>
  );
}
