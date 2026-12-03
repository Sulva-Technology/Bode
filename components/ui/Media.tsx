import Image from "next/image";
import { media } from "@/content/media";
import type { ImageRef } from "@/content/types";
import { cn } from "@/lib/cn";

interface MediaProps {
  image: ImageRef;
  /** Accurate `sizes` for responsive loading, e.g. "(min-width: 1024px) 40vw, 100vw". */
  sizes: string;
  /** Above-the-fold LCP image: loads eagerly with high fetch priority. */
  priority?: boolean;
  /** Fill the positioned parent instead of using intrinsic size. */
  fill?: boolean;
  className?: string;
  quality?: 70 | 75 | 80;
  /** How a filled image sits in its box. */
  fit?: "cover" | "contain";
}

/** Every raster image goes through next/image. Placeholder SVGs are served unoptimised. */
export function Media({
  image,
  sizes,
  priority = false,
  fill = false,
  className,
  quality = 75,
  fit = "cover",
}: MediaProps) {
  const asset = media[image.key];
  const unoptimized = asset.src.startsWith("/placeholders/") || asset.src.endsWith(".svg");
  const alt = image.decorative ? "" : image.alt;
  const shared = {
    src: asset.src,
    sizes,
    quality,
    unoptimized,
    loading: priority ? ("eager" as const) : ("lazy" as const),
    fetchPriority: priority ? ("high" as const) : undefined,
    draggable: false,
  };
  if (fill) {
    return (
      <Image {...shared} alt={alt} fill className={cn(fit === "cover" ? "object-cover" : "object-contain", className)} />
    );
  }
  return <Image {...shared} alt={alt} width={asset.width} height={asset.height} className={cn("h-auto w-full", className)} />;
}

export function mediaRatio(image: ImageRef): string {
  const asset = media[image.key];
  return `${asset.width} / ${asset.height}`;
}
