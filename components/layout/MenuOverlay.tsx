"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { contact } from "@/content/contact";
import { person } from "@/content/person";
import type { EnabledNavItem } from "@/lib/routes";
import { motionNow, prefersReducedMotion } from "@/lib/gsap";
import { lockScroll, unlockScroll } from "@/lib/lenis";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { LiveStatus } from "@/components/ui/LiveStatus";
import { Media } from "@/components/ui/Media";
import { Monogram } from "@/components/ui/Monogram";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { useMenu } from "./MenuContext";
import { TransitionLink } from "./TransitionLink";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen inverted menu: every enabled page as a large serif link with its scene
 * number, a hover preview on desktop, and a live clock with open/closed status.
 * Esc closes, focus is trapped, scroll is locked, focus returns to the trigger.
 */
export function MenuOverlay({ items }: { items: EnabledNavItem[] }) {
  const { open, setOpen, triggerRef } = useMenu();
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(true);
  const wasOpen = useRef(false);
  const [preview, setPreview] = useState<number | null>(null);
  const currentIndex = items.findIndex((item) => item.href === pathname);
  const shownPreview = preview ?? (currentIndex >= 0 ? currentIndex : 0);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    const gsap = motionNow()?.gsap;
    const reduce = prefersReducedMotion() || !gsap;
    const links = overlay.querySelectorAll("[data-menu-link]");
    const fades = overlay.querySelectorAll("[data-menu-fade]");

    if (open) {
      wasOpen.current = true;
      restoreFocus.current = true;
      lockScroll();
      overlay.style.visibility = "visible";
      if (reduce || !gsap) {
        overlay.style.clipPath = "inset(0% 0% 0% 0%)";
      } else {
        gsap.killTweensOf([overlay, links, fades]);
        gsap
          .timeline()
          .fromTo(
            overlay,
            { clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power3.inOut" },
          )
          .fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.06, ease: "expo.out" }, 0.3)
          .fromTo(fades, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, 0.5);
      }
      closeRef.current?.focus({ preventScroll: true });
      return;
    }

    if (!wasOpen.current) return;
    wasOpen.current = false;
    unlockScroll();
    const finish = () => {
      overlay.style.visibility = "hidden";
      if (restoreFocus.current) triggerRef.current?.focus({ preventScroll: true });
    };
    if (reduce || !gsap) {
      finish();
      return;
    }
    gsap.killTweensOf([overlay, links, fades]);
    gsap.to(overlay, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.55, ease: "power3.inOut", onComplete: finish });
  }, [open, triggerRef]);

  function close(returnFocus = true) {
    restoreFocus.current = returnFocus;
    setOpen(false);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== "Tab" || !overlayRef.current) return;
    const focusables = Array.from(overlayRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      (el) => el.offsetParent !== null,
    );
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

  return (
    <div
      ref={overlayRef}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      inert={!open}
      onKeyDown={onKeyDown}
      data-surface="inverted"
      data-lenis-prevent=""
      className="fixed inset-0 z-[60] flex h-svh flex-col overflow-y-auto bg-fg text-bg"
      style={{ visibility: "hidden" }}
    >
      <div className="container-site flex h-[var(--header-h)] shrink-0 items-center justify-between">
        <span className="flex items-center gap-3">
          <Monogram />
          <span className="text-small font-medium">{person.fullName}</span>
        </span>
        <button ref={closeRef} type="button" onClick={() => close()} className="group flex min-h-11 items-center gap-3">
          <span className="label-mono">Close</span>
          <Icon name="close" size={22} className="transition-transform duration-500 ease-expo group-hover:rotate-90" />
        </button>
      </div>

      <div className="container-site grid flex-1 grid-cols-1 gap-8 py-8 lg:grid-cols-12 lg:py-10">
        <nav aria-label="All pages" className="lg:col-span-7">
          <ul className="flex flex-col">
            {items.map((item, i) => {
              const current = item.href === pathname;
              return (
                <li key={item.href} className="border-b border-bg/15 first:border-t">
                  <TransitionLink
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    onClick={() => close(false)}
                    onMouseEnter={() => setPreview(i)}
                    onFocus={() => setPreview(i)}
                    className="group flex items-baseline gap-4 py-2 md:gap-8 md:py-3"
                  >
                    <span className="label-mono w-8 shrink-0 text-bg/60">{item.scene}</span>
                    <span className="block overflow-hidden pb-[0.08em]">
                      <span
                        data-menu-link
                        className={cn(
                          "block font-display text-[clamp(2.25rem,min(7vw,7svh),6.5rem)] leading-[0.95] transition-transform duration-500 ease-expo group-hover:translate-x-4 motion-reduce:group-hover:translate-x-0",
                          current && "italic",
                        )}
                      >
                        {item.label}
                      </span>
                    </span>
                  </TransitionLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="relative hidden lg:col-span-4 lg:col-start-9 lg:block" aria-hidden="true">
          <div className="sticky top-8 aspect-[4/5] w-full overflow-hidden">
            {items.map((item, i) => (
              <div
                key={item.href}
                className="absolute inset-0 transition-[clip-path] duration-700 ease-expo"
                style={{
                  clipPath: i === shownPreview ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                  zIndex: i === shownPreview ? 2 : 1,
                }}
              >
                <Media image={item.preview} fill sizes="30vw" />
              </div>
            ))}
            <p className="label-mono absolute bottom-3 left-3 z-10 bg-fg px-2 py-1 text-bg">{items[shownPreview]?.description}</p>
          </div>
        </div>
      </div>

      <div
        data-menu-fade
        className="container-site grid shrink-0 gap-4 border-t border-bg/15 py-6 text-small md:grid-cols-3 md:items-center"
      >
        <LiveStatus className="label-mono text-bg/80" />
        <SocialLinks className="md:justify-center" itemClassName="label-mono" />
        <a href={`mailto:${contact.emailPublic}`} className="label-mono min-h-11 content-center md:text-right">
          {contact.emailPublic}
        </a>
      </div>
    </div>
  );
}
