# Design notes

## 1. Distinctness audit (olorunleke.com)

Audited live on 23 October 2026 (home, `/about`, `/vision`, `/portfolio`, `/leadership`, `/contact`) by reading the served HTML and CSS.

| Aspect | olorunleke.com | This site |
|---|---|---|
| Palette | Cream `#f2ebdf`, ivory `#f8f3ea`, near-black `#181818`, gold `#c8a96a`, muted `#6b665e`; gold used for rules, glows and accents | Default preset `forest-linen`: linen `#f4f1ea`, deep forest ink `#10241c`, forest accent `#1f5a43`, sage muted `#56635b`. No gold, no glow effects |
| Typefaces | Playfair Display (display) + Inter (text) | Instrument Serif (display) + Geist (text) + Geist Mono (labels) |
| Hero | Name in ALL CAPS on two lines, letter-by-letter reveal, bullet-separated role line ("Geologist • Entrepreneur • MD/CEO"), two buttons, portrait beside | "Title card": mixed-case serif name revealed line by line through masks, italic surname, roles in a marquee bar along the bottom, portrait in the right five columns (full-bleed behind text on mobile) |
| Metaphor | Geology: "From the earth to estates" | Documentary: scenes, chapters, credits, "FIN" |
| Section order (home) | Hero, three-pillar strip (Geology / Mindfire / Skylands), word-by-word statement, "At A Glance / The Essentials", numbered philosophy cards, CTA block | Title card, proof strip (numerals + logo marquee), scroll-scrubbed statement with inline photos, sticky stacking project cards, pinned horizontal journey, one-at-a-time testimonials, featured-in rows, journal teaser, closing scene |
| Headings | Title Case throughout ("Let's Build Something Meaningful.") | Sentence case; first-person copy |
| Animation | Letter-by-letter and word-by-word reveals, glow drop-shadows | Line masks, clip-path image reveals, scrubbed brightness, Flip filtering, pinned scroll, accent page-transition curtain |
| Navigation | Five-link top nav; Leadership only in the footer | "Menu" button opening a full-screen inverted overlay with every page, scene numbers, hover previews, live Lagos clock and open/closed status |
| Contact | Email-first | WhatsApp first, then a validated form with a WhatsApp fallback, then email |

**Collision found and resolved.** The brief's default preset `ink-bone` (`#EFEAE0` / `#141312` / `#6F6A62`) is almost identical to olorunleke.com's cream, near-black and muted grey, and `midnight-brass` uses a brass accent close to its gold `#c8a96a`. The default was therefore switched to **`forest-linen`**, whose deep green ink and accent share nothing with the reference. All three presets still ship; change `site.themePreset` to show the client the others. The fonts do not collide (Instrument Serif and Geist differ from Playfair Display and Inter), so the primary font set is kept.

## 2. Contrast (WCAG 2.2 AA)

Ratios computed with the WCAG relative-luminance formula for every pair the site uses.

| Preset | Pair | Ratio | Needed | Result |
|---|---|---|---|---|
| forest-linen | fg on bg (body) | 14.42:1 | 4.5:1 | Pass |
| forest-linen | muted on bg (secondary text) | 5.59:1 | 4.5:1 | Pass |
| forest-linen | muted on bg-raised | 5.02:1 | 4.5:1 | Pass |
| forest-linen | accent on bg (links, errors) | 7.16:1 | 4.5:1 | Pass |
| forest-linen | accent-fg on accent (buttons) | 7.16:1 | 4.5:1 | Pass |
| forest-linen | bg on fg (menu, inverted) | 14.42:1 | 4.5:1 | Pass |
| forest-linen | on-image on scrim over white | 3.68:1 | 3.0:1 | Pass |
| ink-bone | fg on bg (body) | 15.48:1 | 4.5:1 | Pass |
| ink-bone | muted on bg (secondary text) | 5.12:1 (was 4.48 with #6F6A62; adjusted to #66615A) | 4.5:1 | Pass |
| ink-bone | muted on bg-raised | 4.67:1 (was 4.08; adjusted to #66615A) | 4.5:1 | Pass |
| ink-bone | accent on bg (links, errors) | 10.67:1 | 4.5:1 | Pass |
| ink-bone | accent-fg on accent (buttons) | 10.67:1 | 4.5:1 | Pass |
| ink-bone | bg on fg (menu, inverted) | 15.48:1 | 4.5:1 | Pass |
| ink-bone | on-image on scrim over white | 3.92:1 | 3.0:1 | Pass |
| midnight-brass | fg on bg (body) | 15.57:1 | 4.5:1 | Pass |
| midnight-brass | muted on bg (secondary text) | 5.57:1 | 4.5:1 | Pass |
| midnight-brass | muted on bg-raised | 5.16:1 | 4.5:1 | Pass |
| midnight-brass | accent on bg (links, errors) | 6.67:1 | 4.5:1 | Pass |
| midnight-brass | accent-fg on accent (buttons) | 6.67:1 | 4.5:1 | Pass |
| midnight-brass | bg on fg (menu, inverted) | 15.57:1 | 4.5:1 | Pass |
| midnight-brass | on-image on scrim over white | 5.09:1 | 3.0:1 | Pass |

Notes:
- The `ink-bone` muted shade was darkened from `#6F6A62` to `#66615A` (brief: "adjust the shade, not the design").
- On-image text uses `#F4F1EA` over the preset scrim; ratios are measured against the scrim over pure white, the worst case.
- Intentional exception: the home statement's words start at 20% opacity and brighten to full contrast as they scroll into reading position (brief 8.1). Lighthouse flags this one element; screen readers get the full text throughout.

## 3. Assumptions

- **Next.js version.** The brief's "latest stable" at build time is Next.js 16. 16.0 to 16.4.4 carry published security advisories (GHSA-mfr8-8qww-v76h and others), so the project is pinned to the patched **16.5.0**.
- **`next lint` no longer exists** in Next 16; `npm run lint` runs `eslint . --max-warnings=0` (brief Section 4 allows this).
- **`priority` is deprecated** on `next/image` in Next 16. The hero and other above-the-fold images use `loading="eager"` plus `fetchPriority="high"`, the documented replacement.
- **Cache Components is off.** Next 16's scaffold enables `cacheComponents`, which keeps old routes mounted in hidden Activity boundaries; that conflicts with pinned ScrollTriggers and page-transition timing. Every page is still statically generated.
- **GSAP is loaded lazily** through a small `useMotion` hook in `lib/gsap.ts` instead of `@gsap/react`'s `useGSAP`. It gives the same guarantees (a GSAP context scoped to a ref, automatic revert on unmount) but keeps GSAP and its plugins out of the first-load bundle (about 50 KB gzip per route). `@gsap/react` is therefore not installed.
- **Preloader and LCP.** While the first-visit preloader covers the screen, the page paints in its final state underneath so the largest paint is immediate; JavaScript sets the animation start states before the curtain lifts. On a first visit the curtain itself is the hero portrait's reveal.
- **Client content** came from `CLIENT_CONTENT.md`. Answers marked `[confirm]` are applied but `launch-check` fails until each marker is removed.
- **Office hours** follow the hours published on sardeep.com: Monday to Friday, 9am to 6pm, Lagos time.
- **Web research (3 December 2026).** Story, vision, impact, contact and press copy was drafted from public sources (sardeep.com, its team page, the Drug Free Project, Flash Info NG and his op-eds). LinkedIn was not used. City "Abuja" is inferred from where his organisations are based, and the talk date of 7 May 2026 is inferred from the report. All are marked [confirm].
- **Company spelling** follows his own website: "Sardeep Consulting Limited".
- **Photos.** The hero, about, menu and press portraits use the 1310×1638 founder photo from sardeep.com (colour, plus a black-and-white treatment for About and the second press headshot). It is below the 1600×2000 minimum but sharp at the sizes shown; swap in the original when it arrives. The client's small arms-crossed photo (215×143) fills the first inline statement photo. Every other key stays on a labelled placeholder.
- **Awards without a year.** `Award.year` is optional so fellowships can sit in the laurels without an invented date.
- **Public email** `bode@elizbod.com` is on a company domain (it passes the webmail check). If the site centres on Sardeep or on Bode personally, an address on the new site's domain is better.
- **WhatsApp prefill** uses "Bode", as supplied.
- **Talk images.** Two of the three seeded talks have images, so both the thumbnail-follows-cursor state and the no-image state can be judged.

## 4. Distinctness report

Concrete differences from olorunleke.com:

1. **Palette:** forest green ink and accent on linen, instead of cream, near-black and gold.
2. **Typefaces:** Instrument Serif, Geist and Geist Mono, instead of Playfair Display and Inter.
3. **Hero name:** mixed case, revealed line by line through masks with an italic surname, instead of ALL CAPS revealed letter by letter.
4. **Hero roles:** an infinite marquee bar along the bottom of the screen, instead of a bullet-separated line above the name.
5. **Metaphor:** a documentary (scenes, chapters, credits, FIN), instead of geology ("from the earth to estates").
6. **Navigation:** a full-screen inverted menu with scene numbers, hover previews, a live Lagos clock and open/closed status, instead of a five-link top bar.
7. **Under the hero:** a proof strip of large numerals and a logo marquee, instead of a three-pillar strip.
8. **Statement:** scroll-scrubbed word brightness with small photos inside the sentence, instead of a word-by-word reveal.
9. **Facts:** "Credits" styled like film end credits (label right in mono, value left in serif), instead of "At A Glance / The Essentials".
10. **Philosophy:** a manifesto of full-width, unnumbered rows in very large type, instead of numbered 01/02/03 cards.
11. **Process/journey:** a pinned horizontal timeline that scrolls sideways as you scroll down, instead of numbered 01 to 05 steps in a grid.
12. **Projects:** sticky stacking cards on Home and a Flip-animated, shareable `?category=` filter on Work, instead of static grids.
13. **Call to action:** a full-bleed "closing scene" with WhatsApp as the primary action on every page, instead of a "Let's Build Something Meaningful" email block.
14. **Contact:** WhatsApp first, a validated form with a WhatsApp fallback that never loses a lead, then email, instead of email only.
15. **Motion between pages:** an accent curtain showing the destination's name, plus a film-slate preloader, neither of which the reference has.
16. **Recognition:** awards framed by SVG laurels that draw themselves on scroll.
17. **Corners and rules:** 0-radius edges and 1px hairline rules like a printed programme, instead of soft cards and gold glows.
18. **Copy:** sentence-case, first-person headings; none of the reference's phrasing is reused.
