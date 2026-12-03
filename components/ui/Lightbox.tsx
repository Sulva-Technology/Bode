"use client";

import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import type { ImageRef } from "@/content/types";
import { motionNow, prefersReducedMotion } from "@/lib/gsap";
import { lockScroll, unlockScroll } from "@/lib/lenis";
import { pad2 } from "@/lib/format";
import { Icon } from "./Icon";
import { Media } from "./Media";

interface LightboxProps {
  images: ImageRef[];
  /** Index of the open image, or null when closed. */
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  label: string;
}

const FOCUSABLE = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

/**
 * Accessible image viewer: a modal dialog with a focus trap, Esc to close, arrow
 * keys and swipe to navigate, captions and a "03 / 06" counter.
 */
export function Lightbox({ images, index, onIndexChange, onClose, label }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const pointerStart = useRef<number | null>(null);
  const isOpen = index !== null;

  useEffect(() => {
    if (!isOpen) return;
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    lockScroll();
    closeRef.current?.focus();
    const m = motionNow();
    if (dialogRef.current && m && !prefersReducedMotion()) {
      m.gsap.fromTo(dialogRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" });
    }
    return () => {
      unlockScroll();
      returnFocusRef.current?.focus();
    };
  }, [isOpen]);

  if (index === null) return null;
  const image = images[index];
  const count = images.length;
  const go = (delta: number) => onIndexChange((index + delta + count) % count);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    } else if (event.key === "Tab" && dialogRef.current) {
      const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    pointerStart.current = event.clientX;
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (pointerStart.current === null) return;
    const delta = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1);
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onKeyDown={onKeyDown}
      data-surface="inverted"
      data-lenis-prevent=""
      className="fixed inset-0 z-[75] flex flex-col bg-fg text-bg"
    >
      <div className="container-site flex h-[var(--header-h)] shrink-0 items-center justify-between">
        <p className="label-mono" aria-live="polite">
          {pad2(index + 1)} / {pad2(count)}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className="label-mono inline-flex min-h-11 items-center gap-2">
          Close
          <Icon name="close" size={18} />
        </button>
      </div>
      <div className="relative min-h-0 flex-1 touch-pan-y select-none" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
        <Media key={image.key} image={image} fill fit="contain" sizes="100vw" quality={80} />
      </div>
      <div className="container-site flex shrink-0 items-center justify-between gap-6 py-4 md:py-6">
        <p className="text-small text-bg/80">{image.caption ?? image.alt}</p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous image"
            className="grid size-11 place-items-center border border-bg/30 hover:border-bg"
          >
            <Icon name="arrow-left" size={18} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next image"
            className="grid size-11 place-items-center border border-bg/30 hover:border-bg"
          >
            <Icon name="arrow-right" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
