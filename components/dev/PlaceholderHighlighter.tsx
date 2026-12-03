"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const PATTERN = /\{\{[^{}]+\}\}/g;
const HAS_PLACEHOLDER = /\{\{[^{}]+\}\}/;

function highlight(): number {
  document.querySelectorAll("[data-ph-el]").forEach((el) => el.removeAttribute("data-ph-el"));

  // Elements whose visible text was split into lines keep the full text in aria-label.
  document.querySelectorAll<HTMLElement>("[aria-label*='{{']").forEach((el) => {
    if (el.closest("[data-ph-ignore]")) return;
    if (HAS_PLACEHOLDER.test(el.getAttribute("aria-label") ?? "")) el.setAttribute("data-ph-el", "");
  });

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || parent.closest("script, style, [data-ph-ignore], mark[data-ph], [aria-hidden='true']")) {
        return NodeFilter.FILTER_REJECT;
      }
      return HAS_PLACEHOLDER.test(node.nodeValue ?? "") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);

  for (const node of nodes) {
    const text = node.nodeValue ?? "";
    const fragment = document.createDocumentFragment();
    let last = 0;
    for (const match of text.matchAll(PATTERN)) {
      const index = match.index ?? 0;
      fragment.append(text.slice(last, index));
      const mark = document.createElement("mark");
      mark.dataset.ph = "";
      mark.textContent = match[0];
      fragment.append(mark);
      last = index + match[0].length;
    }
    fragment.append(text.slice(last));
    node.replaceWith(fragment);
  }

  return document.querySelectorAll("mark[data-ph]").length + document.querySelectorAll("[data-ph-el]").length;
}

/**
 * Development only: outlines every {{PLACEHOLDER}} on the page after each route change
 * and shows a count in the bottom-left corner. Renders nothing in production.
 */
export function PlaceholderHighlighter() {
  const pathname = usePathname();
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;
    const timer = window.setTimeout(() => setCount(highlight()), 1200);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  if (process.env.NODE_ENV !== "development" || count === null) return null;
  return (
    <div
      data-ph-ignore=""
      role="status"
      className="label-mono fixed bottom-4 left-4 z-[105] border border-dashed border-accent bg-bg px-3 py-2 text-fg"
    >
      {count} placeholder{count === 1 ? "" : "s"} on this page
    </div>
  );
}
