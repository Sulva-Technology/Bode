import type { NavItem } from "./types";

/**
 * The single source for every page in the menu, footer, sitemap and transitions.
 * Items with a `flag` disappear everywhere when that flag is off in flags.ts.
 */
export const navItems: NavItem[] = [
  { href: "/", label: "Home", description: "The trailer", preview: { key: "menuHome", alt: "", decorative: true } },
  { href: "/about", label: "About", description: "The feature, in four chapters", preview: { key: "menuAbout", alt: "", decorative: true } },
  { href: "/work", label: "Work", description: "The footage", preview: { key: "menuWork", alt: "", decorative: true } },
  { href: "/vision", label: "Vision", description: "The director's statement", preview: { key: "menuVision", alt: "", decorative: true } },
  { href: "/impact", label: "Impact", description: "Leadership, speaking and recognition", preview: { key: "menuImpact", alt: "", decorative: true }, flag: "impact" },
  { href: "/press", label: "Press", description: "The press kit", preview: { key: "menuPress", alt: "", decorative: true }, flag: "press" },
  { href: "/journal", label: "Journal", description: "Director's notes", preview: { key: "menuJournal", alt: "", decorative: true }, flag: "journal" },
  { href: "/contact", label: "Contact", description: "The closing scene", preview: { key: "menuContact", alt: "", decorative: true } },
];
