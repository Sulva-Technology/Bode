"use client";

import type { MouseEvent } from "react";
import { scrollToTarget } from "@/lib/lenis";
import { Icon } from "@/components/ui/Icon";

export function BackToTop({ className }: { className?: string }) {
  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    scrollToTarget(0);
    document.getElementById("top")?.focus({ preventScroll: true });
  }
  return (
    <a href="#top" onClick={onClick} className={className}>
      Back to top
      <Icon name="arrow-up" size={14} />
    </a>
  );
}
