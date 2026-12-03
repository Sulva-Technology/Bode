"use client";

import { useState } from "react";
import type { ImageRef } from "@/content/types";
import { cn } from "@/lib/cn";
import { Label } from "@/components/ui/Label";
import { Lightbox } from "@/components/ui/Lightbox";
import { Media } from "@/components/ui/Media";
import { RevealImage } from "@/components/motion/RevealImage";

/** Asymmetric editorial placement for up to six images, repeating after that. */
const LAYOUT = [
  "col-span-4 md:col-span-5 lg:col-span-5",
  "col-span-3 col-start-2 md:col-span-6 md:col-start-3 lg:col-span-6 lg:col-start-7 lg:mt-[18vh]",
  "col-span-4 md:col-span-6 lg:col-span-7",
  "col-span-3 md:col-span-4 md:col-start-5 lg:col-span-4 lg:col-start-9 lg:-mt-[10vh]",
  "col-span-4 md:col-span-5 md:col-start-2 lg:col-span-4 lg:col-start-2",
  "col-span-3 col-start-2 md:col-span-6 md:col-start-3 lg:col-span-6 lg:col-start-7 lg:mt-[12vh]",
];

const SIZES = [
  "(min-width: 1024px) 40vw, 100vw",
  "(min-width: 1024px) 48vw, 75vw",
  "(min-width: 1024px) 56vw, 100vw",
  "(min-width: 1024px) 32vw, 75vw",
  "(min-width: 1024px) 32vw, 100vw",
  "(min-width: 1024px) 48vw, 75vw",
];

export function Gallery({ images, title = "Behind the scenes" }: { images: ImageRef[]; title?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  if (!images.length) return null;
  return (
    <section aria-labelledby="gallery-title" className="border-t border-line py-20 md:py-28 lg:py-36">
      <div className="container-site">
        <Label className="mb-6">B-ROLL</Label>
        <h2 id="gallery-title" className="mb-12 font-display text-h2 md:mb-16">
          {title}
        </h2>
        <ul className="grid-site gap-y-10 md:gap-y-16">
          {images.map((image, i) => (
            <li key={image.key} className={cn(LAYOUT[i % LAYOUT.length])}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                data-cursor="View"
                aria-label={`Open image ${i + 1} of ${images.length}${image.alt ? `: ${image.alt}` : ""}`}
                className="group block w-full text-left"
              >
                <RevealImage delay={(i % 2) * 0.12}>
                  <Media
                    image={image}
                    sizes={SIZES[i % SIZES.length]}
                    className="transition-transform duration-700 ease-expo group-hover:scale-[1.03]"
                  />
                </RevealImage>
                {image.caption ? <span className="label-mono mt-3 block text-muted">{image.caption}</span> : null}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox images={images} index={open} onIndexChange={setOpen} onClose={() => setOpen(null)} label={title} />
    </section>
  );
}
