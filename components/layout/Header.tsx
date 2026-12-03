"use client";

import { useEffect, useRef, useState } from "react";
import { person } from "@/content/person";
import { cn } from "@/lib/cn";
import { whatsappUrl } from "@/lib/whatsapp";
import { Monogram } from "@/components/ui/Monogram";
import { TransitionLink } from "./TransitionLink";
import { useMenu } from "./MenuContext";

/**
 * Monogram and name on the left (the name hides on scroll down, returns on scroll
 * up); Menu and WhatsApp on the right. Transparent over heroes, solid after 40px.
 */
export function Header() {
  const { open, toggle, triggerRef } = useMenu();
  const [solid, setSolid] = useState(false);
  const [nameHidden, setNameHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setSolid(y > 40);
        if (Math.abs(y - lastY.current) > 6) {
          setNameHidden(y > lastY.current && y > 120);
          lastY.current = y;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      data-solid={solid}
      className={cn(
        "site-header fixed inset-x-0 top-0 z-50 h-[var(--header-h)] border-b transition-[background-color,border-color,color] duration-500 ease-expo",
        solid ? "border-line bg-bg" : "border-transparent bg-transparent",
      )}
    >
      <div className="container-site flex h-full items-center justify-between gap-6">
        <TransitionLink href="/" className="flex min-h-11 min-w-0 items-center gap-3" aria-label={`${person.fullName}, home`}>
          <Monogram />
          <span className="block min-w-0 overflow-hidden">
            <span
              className={cn(
                "block truncate text-small font-medium transition-[transform,opacity] duration-500 ease-expo",
                nameHidden && "-translate-y-full opacity-0",
              )}
            >
              {person.fullName}
            </span>
          </span>
        </TransitionLink>
        <div className="flex shrink-0 items-center gap-6 lg:gap-10">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="label-mono hidden min-h-11 items-center hover:text-accent lg:inline-flex"
          >
            WhatsApp
          </a>
          <button
            ref={triggerRef}
            type="button"
            onClick={toggle}
            aria-expanded={open}
            aria-controls="site-menu"
            className="group flex min-h-11 items-center gap-3"
          >
            <span className="label-mono">Menu</span>
            <span aria-hidden="true" className="flex w-7 flex-col gap-[6px]">
              <span className="h-px w-full bg-current transition-transform duration-500 ease-expo group-hover:translate-x-1" />
              <span className="h-px w-full bg-current transition-transform duration-500 ease-expo group-hover:-translate-x-1" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
