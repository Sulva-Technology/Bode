import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface TagProps {
  className?: string;
  tone?: "default" | "accent" | "on-image";
  children: ReactNode;
}

/** A pill-shaped tag (one of the two places corners are rounded). */
export function Tag({ className, tone = "default", children }: TagProps) {
  return (
    <span
      className={cn(
        "label-mono inline-flex items-center gap-2 rounded-pill border px-3 py-1.5",
        tone === "default" && "border-line text-fg",
        tone === "accent" && "border-accent bg-accent text-accent-fg",
        tone === "on-image" && "border-on-image/40 text-on-image",
        className,
      )}
    >
      {children}
    </span>
  );
}
