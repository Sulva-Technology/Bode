"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { person } from "@/content/person";
import { whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { useMenu } from "./MenuContext";

function FloatingButton() {
  const { open } = useMenu();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    if (!hero) {
      const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const shown = visible && !open;
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${person.firstName} on WhatsApp`}
      tabIndex={shown ? undefined : -1}
      aria-hidden={shown ? undefined : true}
      className={cn(
        "fixed bottom-5 right-4 z-40 grid size-14 place-items-center rounded-pill bg-accent text-accent-fg shadow-[0_8px_30px_-12px_var(--fg)] transition-[transform,opacity] duration-500 ease-expo hover:scale-105 md:bottom-8 md:right-8",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <Icon name="whatsapp" size={26} />
    </a>
  );
}

/** Fixed WhatsApp button. Appears once the hero leaves the viewport; hidden on Contact and while the menu is open. */
export function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname === "/contact" || pathname === "/contact/thank-you") return null;
  return <FloatingButton key={pathname} />;
}
