"use client";

import { useRef, useState } from "react";
import type { ImageRef } from "@/content/types";
import { media } from "@/content/media";
import { loadDraggable, motionNow, prefersReducedMotion, useMotion } from "@/lib/gsap";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Lightbox } from "@/components/ui/Lightbox";
import { Media } from "@/components/ui/Media";

/**
 * Desktop: a horizontal drag carousel (Draggable with inertia, cursor "Drag").
 * Mobile and reduced motion: a scroll-snap rail. Clicking an image opens the lightbox.
 */
export function ProjectGallery({ images, title }: { images: ImageRef[]; title: string }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const draggedAt = useRef(0);
  const draggable = useRef<Draggable | null>(null);
  const [open, setOpen] = useState<number | null>(null);

  useMotion(({ gsap, defer }) => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track || prefersReducedMotion()) return;
    defer(loadDraggable(), (Draggable) => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 64rem) and (pointer: fine)", () => {
        viewport.dataset.drag = "true";
        viewport.scrollLeft = 0;
        const [instance] = Draggable.create(track, {
          type: "x",
          bounds: viewport,
          inertia: true,
          edgeResistance: 0.85,
          dragClickables: true,
          minimumMovement: 6,
          onDragStart: () => {
            draggedAt.current = Date.now();
          },
          onDragEnd: () => {
            draggedAt.current = Date.now();
          },
        });
        draggable.current = instance;
        return () => {
          instance.kill();
          draggable.current = null;
          gsap.set(track, { x: 0 });
          delete viewport.dataset.drag;
        };
      });
      return () => mm.revert();
    });
  }, viewportRef);

  function shift(direction: 1 | -1) {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const amount = viewport.clientWidth * 0.7 * direction;
    const gsap = motionNow()?.gsap;
    if (draggable.current && gsap) {
      const min = Math.min(0, viewport.clientWidth - track.scrollWidth);
      const x = gsap.utils.clamp(min, 0, Number(gsap.getProperty(track, "x")) - amount);
      gsap.to(track, { x, duration: 0.8, ease: "expo.out", onUpdate: () => draggable.current?.update() });
    } else {
      viewport.scrollBy({ left: amount, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  }

  /** Keeps keyboard focus visible while the track is driven by Draggable. */
  function reveal(index: number) {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const item = track?.children[index] as HTMLElement | undefined;
    const gsap = motionNow()?.gsap;
    if (!draggable.current || !gsap || !viewport || !track || !item) return;
    const x = Number(gsap.getProperty(track, "x"));
    const left = item.offsetLeft + x;
    const right = left + item.offsetWidth;
    if (left >= 0 && right <= viewport.clientWidth) return;
    const min = Math.min(0, viewport.clientWidth - track.scrollWidth);
    const target = gsap.utils.clamp(min, 0, -item.offsetLeft + viewport.clientWidth * 0.1);
    gsap.to(track, { x: target, duration: 0.6, ease: "expo.out", onUpdate: () => draggable.current?.update() });
  }

  if (!images.length) return null;

  return (
    <section aria-labelledby="gallery-title" className="border-t border-line py-20 md:py-28">
      <div className="container-site mb-10 flex items-end justify-between gap-6 md:mb-14">
        <div>
          <Label className="mb-6">THE FOOTAGE</Label>
          <h2 id="gallery-title" className="font-display text-h2">
            Gallery
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => shift(-1)}
            aria-label="Scroll gallery back"
            className="grid size-11 place-items-center border border-line hover:border-fg"
          >
            <Icon name="arrow-left" size={18} />
          </button>
          <button
            type="button"
            onClick={() => shift(1)}
            aria-label="Scroll gallery forward"
            className="grid size-11 place-items-center border border-line hover:border-fg"
          >
            <Icon name="arrow-right" size={18} />
          </button>
        </div>
      </div>
      <div
        ref={viewportRef}
        role="region"
        aria-label={`${title} gallery`}
        tabIndex={0}
        data-cursor="Drag"
        className="rail-scrollbar snap-x snap-mandatory overflow-x-auto pb-6 scroll-ps-[var(--edge)] data-[drag=true]:snap-none data-[drag=true]:overflow-hidden data-[drag=true]:pb-0"
      >
        <ul ref={trackRef} className="flex w-max gap-4 px-[var(--edge)] md:gap-6">
          {images.map((image, i) => {
            const asset = media[image.key];
            return (
              <li key={image.key} className="shrink-0 snap-start">
                <button
                  type="button"
                  onFocus={() => reveal(i)}
                  onClick={() => {
                    if (Date.now() - draggedAt.current < 250) return;
                    setOpen(i);
                  }}
                  aria-label={`Open image ${i + 1} of ${images.length}${image.alt ? `: ${image.alt}` : ""}`}
                  className="group block"
                >
                  <span
                    className="relative block h-[52vh] max-h-[40rem] min-h-[18rem] overflow-hidden"
                    style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
                  >
                    <Media
                      image={image}
                      fill
                      sizes="(min-width: 1024px) 50vw, 85vw"
                      className="transition-transform duration-700 ease-expo group-hover:scale-[1.03]"
                    />
                  </span>
                  {image.caption ? <span className="label-mono mt-3 block max-w-[40ch] text-left text-muted">{image.caption}</span> : null}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <Lightbox images={images} index={open} onIndexChange={setOpen} onClose={() => setOpen(null)} label={`${title} gallery`} />
    </section>
  );
}
