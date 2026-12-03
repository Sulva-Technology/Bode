"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

interface CopyButtonProps {
  text: string;
  label: string;
  /** Accessible description of what is being copied, e.g. "short bio". */
  what: string;
  className?: string;
}

/** Copies text with the Clipboard API and announces the result through aria-live. */
export function CopyButton({ text, label, what, className }: CopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2400);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={cn(
          "inline-flex min-h-11 items-center gap-2 border border-line px-4 text-small font-medium transition-colors hover:border-fg",
          status === "copied" && "border-accent text-accent",
          className,
        )}
      >
        <Icon name={status === "copied" ? "check" : "copy"} size={16} />
        {status === "copied" ? "Copied" : status === "failed" ? "Press Ctrl+C to copy" : label}
      </button>
      <span className="sr-only" aria-live="polite" role="status">
        {status === "copied" ? `${what} copied to clipboard` : status === "failed" ? `Could not copy the ${what}` : ""}
      </span>
    </>
  );
}
