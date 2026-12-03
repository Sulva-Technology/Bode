# Build plan

Copied from Section 13 of BUILD_BRIEF.md. A box is ticked only when the item is done and verified. Notes in italics record how.

**Phase 0: Setup**
- [x] Scaffold Next.js (TypeScript, App Router, Tailwind v4, ESLint)
- [x] Install gsap, @gsap/react, lenis, zod, resend, @vercel/analytics
  *`@gsap/react` was later replaced by a lazy `useMotion` runtime with the same scoped-context cleanup, to keep GSAP out of the first-load bundle (DESIGN_NOTES.md, Assumptions).*
- [x] Create the folder structure (Section 7), BUILD_PLAN.md, PROGRESS.md, DESIGN_NOTES.md, .env.example
- [x] Verify

**Phase 1: Distinctness audit and design system**
- [x] Distinctness audit (2.2) recorded in DESIGN_NOTES.md
- [x] Three theme presets, tokens, type scale, grid, globals, grain, focus, selection
- [x] Fonts wired, with fallbacks ready
- [x] Contrast checks recorded
- [x] Verify

**Phase 2: Content layer and placeholders**
- [x] `types.ts` with the full content model (Appendix A)
- [x] Every content file seeded at the counts in 6.3
- [x] `media.ts`, `generate-placeholders.mjs` written and run; every SVG generated
- [x] Monogram, `icon.tsx`, `apple-icon.tsx`
- [x] PlaceholderHighlighter (dev only)
- [x] `launch-check.mjs` and `check-links.mjs`
- [x] PLACEHOLDERS.md written
- [x] Verify

**Phase 3: Global shell**
- [x] SmoothScroll provider, GSAP setup, reduced-motion handling, `js` class
- [x] Header, Menu overlay (clock and open/closed), Footer, Skip link, Scroll progress
- [x] Preloader, Page transition, Cursor, WhatsApp button, Closing Scene, Lightbox
- [x] Keyboard test of the menu
- [x] Verify

**Phase 4: Motion and UI primitives**
- [x] RevealText (accessible), RevealImage, ScrubStatement with inline images, Counter (SSR-safe), Marquee, Magnetic, Parallax, StackingCards, PinnedTimeline
- [x] Button, Label, Tag, StatusBadge, Accordion, Rail, CopyButton, Field, Select, Checkbox, Radio, Container, Section, Icon
- [x] Verify

**Phase 5 to 12: Pages** (verify after each)
- [x] Home, all 9 sections (8.1)
- [x] About (8.2)
- [x] Work index (8.3)
- [x] Project detail, all 3 seeded projects (8.4)
- [x] Vision (8.5)
- [x] Impact (8.6)
- [x] Press (8.7)
- [x] Journal index and 2 posts (8.8)
- [x] Contact, API route, WhatsApp fallback (8.9)
- [x] Thank you (8.10)
- [x] Privacy (8.11)
- [x] 404, error, global-error, loading (8.12 to 8.14)

**Phase 13: SEO**
- [x] Metadata on every route, canonical host and redirect, sitemap, robots, OG images, JSON-LD

**Phase 14: Accessibility pass** (Section 10)
- [x] Keyboard-only pass on every route
- [x] Screen-reader text check of split headings
- [x] Reduced-motion pass on every route

**Phase 15: Performance pass** (Section 11)
- [x] Bundle sizes recorded from the build output
  *Measured from the built HTML (Next 16 no longer prints them); about 200 to 221 KB gzip against the 180 KB target. See HANDOFF.md.*
- [x] Image `sizes` and priorities checked
- [x] Lighthouse mobile run if a browser tool is available; results recorded
  *Recorded in HANDOFF.md. Performance 80 to 92; the 90 target is not met on every route (see Known limitations).*

**Phase 16: QA**
- [x] Every route at 390, 768, 1024, 1440 and 1920 wide: no overflow, overlaps or clipped text (save screenshots to `/qa/` if a browser tool is available)
- [x] Long-name test (5.2) passed, then reverted
  *"Oluwaseyi Adebayo-Williams" at 390, 768, 1024, 1440 and 1920: no overflow.*
- [x] JavaScript-disabled pass: all content readable
- [x] `npm run links`: zero broken links
- [x] Contact form: success, validation errors and the 503 WhatsApp fallback all work
- [x] All three theme presets checked on Home, then the default restored
  *Default is forest-linen (distinctness audit). ink-bone muted darkened to #66615A for AA contrast.*
- [x] Every flag toggled off and on once: no dead links, no empty sections

**Phase 17: Handoff**
- [x] README.md: how to edit content, swap images, change the theme preset, set env vars, deploy to Vercel, run launch-check
- [x] HANDOFF.md: pre-launch checklist (below), launch-check output, bundle sizes, known limitations
- [x] Distinctness Report (10+ differences) in DESIGN_NOTES.md
- [x] PLACEHOLDERS.md final, with counts by source
