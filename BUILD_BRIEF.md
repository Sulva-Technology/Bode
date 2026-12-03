# Personal Brand Website: Master Build Brief

> **How to use this file (for the agency):** Create an empty folder named after the client, put this file in it as `BUILD_BRIEF.md`, open Claude Code in that folder and say:
> **"Read BUILD_BRIEF.md and execute it completely. Do not stop until Section 14 passes."**
> Claude Code is recommended because it can run commands, check its own work and resume from progress files.

---

## 0. Read this first: how you will work

You are building a complete, production-grade personal brand website, from an empty directory to a deploy-ready Next.js project. The client's real content is not available yet, so every client-specific fact is a placeholder (Section 6). **Nothing is blocking you.** Every decision you need is in this document.

### The Nehemiah Rule

When Nehemiah's enemies tried to pull him away from rebuilding the wall, he answered: *"I am doing a great work, so that I cannot come down: why should the work cease, whilst I leave it, and come down to you?"* (Nehemiah 6:3, KJV). The wall was finished in fifty-two days. Work the same way.

1. **Do not stop until the Definition of Done (Section 14) is fully met.** Not after the home page, not after a phase, not to check in, not to summarise progress.
2. **Do not ask questions.** If something is unknown, use the placeholder system and record the assumption in `DESIGN_NOTES.md` under "Assumptions". Then keep building.
3. **Do not ask permission to continue.** Approval for every phase in this brief is already given.
4. **Never abbreviate.** Forbidden: "the other pages follow the same pattern", "// rest of component", `TODO`, `FIXME`, "implement later", "you can add more sections", empty sections, lorem ipsum, "Coming soon" pages, commented-out code. Every page in Section 8 ships complete, styled, animated and responsive.
5. **Verify as you go.** After every phase run `npm run lint`, `npm run typecheck` and `npm run build`. Fix every error and warning before starting the next phase.
6. **Track progress in files.** Your first action is to copy the checklist in Section 13 into `BUILD_PLAN.md`. Tick each box the moment it is genuinely done. After each phase, update `PROGRESS.md` with the current phase, what was just finished and the exact next step.
7. **If you are interrupted** (context limit, session end, crash), the first thing you do when you resume is read `PROGRESS.md` and `BUILD_PLAN.md`, then continue from the exact next step. Never restart from scratch.
8. **Your final message is only allowed after Section 14 passes.** Use the format in Section 15.

*"Whatsoever thy hand findeth to do, do it with thy might"* (Ecclesiastes 9:10). The quality bar: this site should be good enough to submit to Awwwards.

---

## 1. Project context

- **Client:** {{CLIENT_FULL_NAME}}, {{CLIENT_TITLE}} of {{COMPANY_NAME}}, based in {{CITY}}, {{COUNTRY}}. Industry: {{INDUSTRY}}.
- **What the client asked for:** they saw **olorunleke.com** (a personal brand site built for a real estate CEO) and want "something like it".
- **What "like it" means here:** the same *bones*, a completely different *body*.
  - **Keep:** story-led, first-person voice, the person as the brand (not a company brochure), proof of real work, an easy path to start a conversation.
  - **Change:** visual identity, layout patterns, motion language, page rhythm and central metaphor. Nobody who has seen olorunleke.com should feel they are looking at a re-skin.
- **Built by:** Sulva Technology. Footer credit "Site by Sulva Technology" linking to `{{AGENCY_CREDIT_URL}}` (toggle in flags).
- **Audience:** potential clients, investors, partners, journalists and event organisers. Most visit on mobile, many on Nigerian 4G with expensive data. **Performance is a feature, not an afterthought.**

---

## 2. The distinctness mandate

olorunleke.com is the reference, not the template.

### 2.1 Signatures of olorunleke.com you must NOT reproduce

| olorunleke.com does this | This site does this instead |
|---|---|
| Hero: full name in ALL CAPS with letter-by-letter animation, a bullet-separated role line above it, two buttons, portrait beside | "Title card" hero: name in a large serif, mixed case, revealed **line by line** through a mask, roles moving in a marquee bar along the bottom of the screen |
| Earth and geology metaphor ("From the earth to estates") | **Documentary** metaphor: the site is a film about the client, told in scenes and chapters, ending in credits |
| Three-pillar strip under the hero | Proof strip of large numbers and/or partner logos |
| Big statement with a word-by-word reveal | Scroll-scrubbed statement where words brighten as you scroll, with small photos sitting **inside** the sentence |
| "At A Glance / The Essentials" facts list | "Credits" block styled like film end credits |
| Numbered 01/02/03 philosophy cards | Manifesto: one principle per full-width row, very large type, revealed on scroll |
| Numbered 01 to 05 process steps in a grid | Pinned horizontal "journey" timeline |
| "Let's Build Something Meaningful" CTA block | Full-bleed "closing scene" with WhatsApp as the primary action |
| Top nav with five links; Leadership only in the footer | Full-screen menu overlay listing every page, with a live local clock and open/closed status |
| Email-only contact | WhatsApp first, then a real contact form, then email on the client's own domain |

Do not reuse any copy or phrasing from olorunleke.com (for example "No stories, no stress", "From the earth to estates", "Let's build something meaningful", "Igniting a new standard").

### 2.2 Distinctness audit (Phase 1)

If you have web access, open https://www.olorunleke.com and its pages `/about`, `/vision`, `/portfolio`, `/leadership` and `/contact`. In `DESIGN_NOTES.md`, record its colour palette (hex values where you can read them), typefaces, hero composition, section order and animation patterns. Then confirm that this site differs on every one. If the default palette (5.1) or fonts (5.2) collide with olorunleke.com, switch to another preset or the fallback fonts and write down why. If you have no web access, rely on table 2.1 and note that under "Assumptions".

At the end of the build, write a **Distinctness Report** in `DESIGN_NOTES.md` listing at least **10 concrete differences**.

---

## 3. Creative direction: "The Documentary"

**Concept:** the website is a documentary about {{CLIENT_FIRST_NAME}}.

| Page | Role in the film |
|---|---|
| Home | The trailer |
| About | The feature, in four chapters |
| Work | The footage |
| Vision | The director's statement |
| Impact | The festival laurels |
| Press | The press kit |
| Journal | Director's notes |
| Contact | The closing scene |

**Feel:** editorial, cinematic, confident, quiet. It does not shout. Generous whitespace, very large serif display type, small monospaced labels like film slates, slow and precise motion, a subtle film-grain texture over everything.

**Label vocabulary** (mono, uppercase, small): `SCENE 01 / TITLE CARD`, `CHAPTER II`, `NOW SHOWING`, `CREDITS`, `CUT TO`, `FIN`. Use it sparingly; it is seasoning, not the meal. Section labels follow the pattern `SCENE 0X / LABEL`.

If {{INDUSTRY}} suggests a stronger visual metaphor (for example blueprints for construction, or ledgers for finance), you may layer it into imagery and copy, but keep the documentary structure.

---

## 4. Tech stack (use exactly this)

- **Next.js**, latest stable, App Router, TypeScript in strict mode.
- **Tailwind CSS v4**, with tokens defined via `@theme` in `app/globals.css`.
- **GSAP** with ScrollTrigger, SplitText, Flip and Draggable (all GSAP plugins are free), plus `@gsap/react` (`useGSAP`).
- **Lenis** for smooth scrolling, synced to ScrollTrigger.
- `next/font/google` for fonts, `next/image` for every raster image.
- **zod** for validation, **resend** for contact emails.
- **@vercel/analytics** (cookieless, so no consent banner is needed).
- **Not allowed:** UI kits, component libraries, jQuery, three.js or any WebGL (performance budget), icon fonts. Icons are inline SVG components.
- Package manager: npm. Node: current LTS. Deploy target: Vercel.

`package.json` scripts:

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint --max-warnings=0",
  "typecheck": "tsc --noEmit",
  "placeholders": "node scripts/generate-placeholders.mjs",
  "launch-check": "node scripts/launch-check.mjs",
  "links": "node scripts/check-links.mjs"
}
```

If the installed Next.js version has replaced `next lint`, use the equivalent ESLint CLI command with zero warnings allowed.

If a `frontend-design` skill is available to you, load it before Phase 1 and apply it within the constraints of this brief.

---

## 5. Design system

### 5.1 Theme presets

Colours are CSS variables on `:root[data-theme="..."]`, selected by `site.themePreset` in `content/site.ts`. Ship all three presets so the client can be shown options by changing one line. **Default: `ink-bone`.** Each preset is a fixed palette; do not switch on OS dark mode.

| Token | `ink-bone` (default, light) | `midnight-brass` (dark) | `forest-linen` (light) |
|---|---|---|---|
| `--bg` | #EFEAE0 | #0D0F12 | #F4F1EA |
| `--bg-raised` | #E6E0D3 | #15181D | #EAE5DA |
| `--fg` | #141312 | #ECE7DD | #10241C |
| `--muted` | #6F6A62 | #8C8A85 | #56635B |
| `--line` | rgba(20,19,18,0.14) | rgba(236,231,221,0.14) | rgba(16,36,28,0.14) |
| `--accent` | #5E1A1D (oxblood) | #B8925A (brass) | #1F5A43 (forest) |
| `--accent-fg` | #EFEAE0 | #0D0F12 | #F4F1EA |
| `--scrim` | rgba(10,9,8,0.55) | rgba(0,0,0,0.6) | rgba(8,20,15,0.55) |

`{{BRAND_ACCENT}}` (optional): if the client supplies a brand colour, it overrides `--accent` in every preset. Check WCAG AA contrast for every text and background pair you actually use (4.5:1 for body text, 3:1 for large text and UI). Record the results in `DESIGN_NOTES.md`. If a pair fails, adjust the shade, not the design.

### 5.2 Typography

- **Display:** Instrument Serif (400, normal and italic). Names, headlines, manifesto, quotes. Italic is for single emphasis words or one line, never whole paragraphs.
- **Text and UI:** Geist (400, 500, 600).
- **Labels:** Geist Mono (400, 500), uppercase, letter-spacing 0.12em.
- **Fallback set** (use if the distinctness audit finds a collision): Fraunces, Manrope, JetBrains Mono.

| Token | Size | Line height | Use |
|---|---|---|---|
| `display-xl` | clamp(3.5rem, 11vw, 11rem) | 0.9 | Hero name, footer wordmark, 404 |
| `display-l` | clamp(2.75rem, 7vw, 6.5rem) | 0.95 | Page titles, manifesto rows |
| `h2` | clamp(2rem, 4.5vw, 4rem) | 1.0 | Section headings, testimonial quotes |
| `h3` | clamp(1.5rem, 2.4vw, 2.25rem) | 1.1 | Card titles |
| `lead` | clamp(1.125rem, 1.5vw, 1.4rem) | 1.5 | Intros |
| `body` | 1.0625rem | 1.65 | Paragraphs (max 68ch) |
| `small` | 0.875rem | 1.5 | Meta |
| `label` | 0.75rem | 1.2 | Mono labels |

Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs.

**Long-name test:** every layout must work with the placeholder strings **and** with a sample real name of 25 or more characters (use "Oluwaseyi Adebayo-Williams" in a temporary test, then revert). Nothing may overflow horizontally.

### 5.3 Layout

- Grid: 12 columns at ≥1024px, 8 at tablet, 4 on mobile. Gutters 16px / 24px / 32px. Side padding 16px mobile, 32px tablet, 48px desktop. Max content width 1600px.
- Breakpoints: 390 (design base), 768, 1024, 1440, 1920.
- **Corners: 0 radius everywhere**, except pills/tags (999px) and the WhatsApp button (circle). The sharp editorial edge is part of the identity.
- Hairline rules (1px `--line`) separate sections and rows, like a printed film programme.
- No horizontal page scroll at any width, ever.
- Use `svh` units for full-height sections so mobile browser bars do not cause jumps.

### 5.4 Motion language

- Easing: `expo.out` (cubic-bezier(0.16, 1, 0.3, 1)) for reveals; `power3.inOut` for transitions.
- Durations: 0.3s UI, 0.6s standard, 1.1s reveals, 1.6s title card. Line stagger 0.08s.
- Text reveals are **line by line** through masks (SplitText `type: "lines"` with overflow-hidden wrappers). Never letter by letter.
- Image reveals: `clip-path: inset(100% 0 0 0)` to `inset(0)`, combined with scale 1.15 to 1.
- Scroll reveals run once. Scrubbed effects are explicitly scrubbed.
- **`prefers-reduced-motion: reduce`:** disable Lenis, preloader, page transitions, custom cursor, pinning and scrubbing; show final states immediately; at most a 0.2s opacity fade.
- **No-JS safety:** all content is server-rendered in its final, readable state. Animations only hide elements after JavaScript has loaded (add a `js` class to `<html>` early and scope initial hidden states to `.js`).

### 5.5 Texture and details

- **Film grain:** fixed, `pointer-events: none` overlay using inline SVG `feTurbulence` noise at 4 to 6% opacity. Static, not animated. Toggle via flags.
- Text selection: accent background, `--accent-fg` text.
- Focus ring: 2px solid `--accent`, 3px offset, always visible on keyboard focus (`:focus-visible`).
- Favicon and app icons generated from the monogram (6.4).

---

## 6. The placeholder system

### 6.1 Rules

- **All client-specific content lives in `/content/*.ts`**, typed by `/content/types.ts`. Pages and components never hard-code client facts or copy. Fixed UI microcopy (button labels, form labels) may live in components.
- Unknown atomic values use `{{KEY}}`. Unknown long-form values use `{{KEY: guidance}}`, for example: `{{ORIGIN_STORY: 120 to 180 words, first person, where you grew up and the first thing you ever built or sold}}`.
- Fields that may hold a placeholder are typed `T | Ph`, where `type Ph = \`{{${string}}}\``. Components must handle both (for example, a Counter only animates real numbers and renders placeholder strings as plain text).
- Never use empty arrays. Seed every collection with placeholder entries at the counts in 6.3, so every layout can be judged at its real density.
- **Images:** every image is referenced by key through `/content/media.ts`. Until real photos arrive, keys point to generated SVG placeholders in `/public/placeholders/`. Swapping in a real photo is a one-line change.

### 6.2 Dev visibility and launch safety

**`components/dev/PlaceholderHighlighter.tsx`** (development only): a client component that, after each route change, walks text nodes with a TreeWalker, wraps every `{{...}}` match in `<mark data-ph>` with a dashed accent outline, and shows a small fixed badge in the bottom-left corner: "N placeholders on this page". Renders nothing in production.

**`scripts/launch-check.mjs`** prints a clear report and exits with code 1 if any of the following is true:

1. Any `{{` remains in `/content`, `/app` or `/components`.
2. Any media key still points to `/placeholders/`.
3. `EMAIL_PUBLIC` ends in gmail.com, yahoo.com, yahoo.co.uk, hotmail.com, outlook.com or icloud.com. Message: "Use an address on the client's own domain. Free webmail undermines credibility."
4. Any project with status `ongoing` has a `statusUpdated` date older than 12 months. Message: "Stale status reads as a stalled project. Update it or mark it completed."
5. Fewer than 2 testimonials, or any testimonial with `permissionConfirmed: false`.
6. Missing env vars: `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
7. Any `ImageRef` without `alt` text, unless it is marked `decorative: true` with `alt: ""`.
8. `site.canonicalHost` does not match the host in `NEXT_PUBLIC_SITE_URL`.
9. The default monogram is still in use while `LOGO_SVG` was supplied (a warning, not a failure).

`launch-check` is **not** part of `build`, so preview deploys work with placeholders. It is run before going live.

**`scripts/check-links.mjs`** crawls the built site (or the route list plus content) and fails on any broken internal link or anchor.

### 6.3 Master placeholder table

Write these tables into `PLACEHOLDERS.md` with an extra **Status** column (Missing / Received / Done).

The **Source** column maps to the 8-item checklist already sent to the client:
**(1)** name, title and company · **(2)** story · **(3)** photos · **(4)** logo · **(5)** work and projects · **(6)** reviews · **(7)** email, WhatsApp and socials · **(8)** domain.
**"Agency"** means Sulva Technology drafts it and the client approves.

**Identity**

| Key | Description | Used on | Source |
|---|---|---|---|
| CLIENT_FULL_NAME | Public full name | Everywhere, metadata, JSON-LD | 1 |
| CLIENT_FIRST_NAME | First name | Hero line 1, CTAs, copy | 1 |
| CLIENT_LAST_NAME | Last name | Hero line 2 | 1 |
| CLIENT_KNOWN_AS | Short name people use | Credits, JSON-LD `alternateName` | 1 |
| CLIENT_TITLE | e.g. Founder & CEO | Hero, footer, credits, titles | 1 |
| COMPANY_NAME | Primary company | Hero, About, Work, JSON-LD | 1 |
| COMPANY_URL | Company website | Work, footer | 1 |
| COMPANY_ONE_LINER | What the company does, max 15 words | Work, Press | 1 |
| INDUSTRY | Sector | Metadata, copy | 1 |
| CITY / COUNTRY | Base location | Hero bar, contact, JSON-LD | 1 |
| TIMEZONE | IANA zone, default `Africa/Lagos` | Menu clock, open/closed status | 7 |
| ROLES | 3 to 5 short roles, e.g. "Founder", "Investor", "Speaker" | Hero marquee | 1 |
| POSITIONING_LINE | One sentence, max 12 words: what they do and for whom | Hero, OG image | 2 + Agency |
| SIGNATURE_PHRASE | Sign-off, max 6 words | Footer, 404 | Agency |
| CLOSING_CTA_HEADLINE | Max 8 words | Closing scene on every page | Agency |
| CREDITS | Label/value pairs: Background, Expertise, Off the clock, Fuelled by | About credits, Press quick facts | 1 + 2 |

**Story (2)**

| Key | Description |
|---|---|
| INTRO_STATEMENT | 35 to 50 words for the home statement, with 3 `[img:N]` insertion points |
| ABOUT_HEADLINE | Max 8 words |
| ABOUT_LEAD | 40 to 60 words |
| CHAPTER_1 to CHAPTER_4 | Title (max 5 words) + body (120 to 180 words each): origin, turning point, building {{COMPANY_NAME}}, today |
| PULL_QUOTES | 2 quotes in the client's own words, max 20 words each |
| PRINCIPLES | 3 to 5: title (max 5 words) + 1 to 2 sentences |
| MILESTONES | 4 to 8: year, title, one line, image |
| HOBBIES | 2 to 4: name, one line, image |

**Vision (2 + Agency)**

| Key | Description |
|---|---|
| VISION_STATEMENT | Max 20 words |
| MISSION_STATEMENT | Max 40 words |
| PROBLEM_STATEMENT | 60 to 90 words: the problem they exist to solve |
| COMMITMENTS | 3: title + one sentence |
| HORIZON | 3 future goals with target years |
| AUDIENCE_STATEMENT | Who they build for, 25 to 40 words |
| GUIDING_QUOTE + SOURCE | Optional; scripture, a mentor or their own words |

**Work (5)**

| Key | Description |
|---|---|
| WORK_INTRO | 40 to 60 words |
| SERVICES | 3 to 6: title + one sentence |
| CATEGORIES | 2 to 5 project categories |
| PROJECTS (seed 3) | slug, title, category, location, year, status (`completed` / `ongoing` / `planned`), statusUpdated (ISO date), role, summary (max 25 words), overview, challenge, approach, outcome (60 to 120 words each), stats (2 to 3), cover, gallery (4 to 6), testimonialId, externalUrl (optional) |

**Proof (5, 6)**

| Key | Description |
|---|---|
| STATS | 3 to 4: value (number), prefix/suffix, label. e.g. 12 / + / "Years building" |
| TESTIMONIALS (seed 3) | name, role, company, quote (25 to 60 words), avatar, projectSlug (optional), permissionConfirmed |
| LOGOS | 4 to 8: name, SVG path, url (clients, partners or media) |
| PRESS_ITEMS (seed 3) | outlet, headline, date, url |
| TALKS (seed 3) | event, title, date, city, url, image (optional) |
| AWARDS (seed 3) | name, issuer, year |
| BOARDS_ROLES (seed 3) | organisation, role, years |
| COMMUNITY (seed 2) | initiative, one paragraph, image |
| IMPACT_LEAD | 40 to 60 words |

**Contact (7)**

| Key | Description |
|---|---|
| EMAIL_PUBLIC | On the client's own domain |
| PHONE_DISPLAY | Human-readable format |
| WHATSAPP_INTL | Digits only, country code first, e.g. 234XXXXXXXXXX |
| WHATSAPP_PREFILL | Default: "Hello {{CLIENT_FIRST_NAME}}, I found you through your website and I'd like to talk about " |
| OFFICE_ADDRESS | Optional; hidden if empty |
| MAPS_URL | Google Maps link (no embedded iframe) |
| OFFICE_HOURS | Open/close per weekday |
| SOCIALS | linkedin, instagram, x, youtube, tiktok, facebook; empty ones are omitted automatically |
| ENQUIRY_TYPES | 4 to 6 options for the form select |
| FAQS (seed 5) | Question + answer (30 to 70 words) |
| RESPONSE_TIME | e.g. "within 24 hours" |
| CONTACT_HEADLINE / CONTACT_LEAD | Max 8 words / 25 to 40 words |

**Press kit (2 + Agency)**

| Key | Description |
|---|---|
| BIO_SHORT | 50 words, third person |
| BIO_LONG | 150 to 200 words, third person |
| HEADSHOTS_ZIP | File at `/public/press/headshots.zip` |
| MEDIA_CONTACT | Name + email |

**Site and brand (4, 8)**

| Key | Description |
|---|---|
| DOMAIN | e.g. clientname.com |
| CANONICAL_HOST | Apex by default; the other host 301-redirects to it |
| THEME_PRESET | `ink-bone` / `midnight-brass` / `forest-linen` |
| BRAND_ACCENT | Optional hex |
| LOGO_SVG | Optional; if missing, a monogram is generated |
| META_DESCRIPTION | 150 to 160 characters (Agency) |
| OG_TAGLINE | Max 10 words (Agency) |
| AGENCY_CREDIT_URL | Sulva Technology link |

**Journal (Agency, optional)**

| Key | Description |
|---|---|
| POST_1 / POST_2 | slug, title, excerpt, date, cover, body blocks |

**Legal**

| Key | Description |
|---|---|
| LEGAL_NAME | Data controller name |
| DATA_PROTECTION_LAW | Default "Nigeria Data Protection Act 2023" |
| PRIVACY_CONTACT_EMAIL | |
| PRIVACY_EFFECTIVE_DATE | |

### 6.4 Placeholder images and monogram

**`scripts/generate-placeholders.mjs`** writes SVGs to `/public/placeholders/` using the active preset's `--bg-raised` and `--muted`: flat fill, a 1px inset frame, light diagonal hatching, and a centred mono label with the key, ratio and minimum size (for example `HERO PORTRAIT / 4:5 / MIN 1600×2000`). They must read clearly as placeholders, never as broken images. Render placeholder SVGs through `next/image` with `unoptimized` when the src starts with `/placeholders/`.

**Monogram:** if `LOGO_SVG` is missing, generate a monogram from the client's initials in the display serif inside a thin square frame. Use it in the header and for `app/icon.tsx` and `app/apple-icon.tsx` (via `ImageResponse`).

**Image manifest** (also listed in `PLACEHOLDERS.md` and `README.md` as the photo shot list):

| Key | Ratio | Min size | Used on |
|---|---|---|---|
| heroPortrait | 4:5 | 1600×2000 | Home hero, OG image |
| aboutPortrait | 3:4 | 1500×2000 | About hero |
| statementPill1 to 3 | 3:2 | 600×400 | Home statement (inline photos) |
| chapter1 to 4 | 4:5 | 1200×1500 | About chapters |
| candid01 to 06 | mixed 4:5 and 3:2 | 1600 long edge | About gallery |
| milestone01 to 06 | 3:2 | 1200×800 | Journey timeline |
| hobby01 to 03 | 1:1 | 1000×1000 | About |
| project{N}Cover | 16:9 | 2400×1350 | Work, project hero, OG |
| project{N}Gallery01 to 06 | mixed | 1800 long edge | Project gallery |
| testimonialAvatar01 to 03 | 1:1 | 400×400 | Testimonials |
| visionHero | 16:9 | 2400×1350 | Vision |
| community01 to 02 | 3:2 | 1600×1067 | Impact |
| closingScene | 21:9 desktop, 4:5 mobile (art-directed) | 2400×1029 / 1200×1500 | Closing scene |
| menuPreview per page | 4:5 | 1000×1250 | Menu overlay hover preview |
| pressHeadshot01 to 03 | 4:5 | 2000×2500 | Press kit |
| logos/* | SVG | n/a | Proof strip |

---

## 7. Project structure

```
/app
  layout.tsx                  # fonts, theme attribute, providers, shell
  template.tsx                # page transition reveal hook-in (if used)
  globals.css                 # Tailwind v4 @theme tokens, presets, base styles
  page.tsx                    # Home
  about/page.tsx
  work/page.tsx
  work/[slug]/page.tsx
  work/[slug]/opengraph-image.tsx
  vision/page.tsx
  impact/page.tsx
  press/page.tsx
  journal/page.tsx
  journal/[slug]/page.tsx
  journal/[slug]/opengraph-image.tsx
  contact/page.tsx
  contact/thank-you/page.tsx
  privacy/page.tsx
  not-found.tsx
  error.tsx
  global-error.tsx
  loading.tsx
  api/contact/route.ts
  opengraph-image.tsx
  icon.tsx
  apple-icon.tsx
  sitemap.ts
  robots.ts
/components
  /layout     Header, MenuOverlay, Footer, ClosingScene, Preloader, PageTransition,
              TransitionLink, SmoothScroll, Cursor, WhatsAppButton, GrainOverlay,
              SkipLink, ScrollProgress
  /motion     RevealText, RevealImage, ScrubStatement, Counter, Marquee, Magnetic,
              Parallax, StackingCards, PinnedTimeline
  /sections   one file per page section (HomeHero, ProofStrip, Statement, SelectedWork,
              Journey, Testimonials, FeaturedIn, JournalTeaser, Chapters, Credits,
              Manifesto, OffTheClock, Gallery, ...)
  /ui         Button, Label, Tag, StatusBadge, Accordion, Lightbox, Rail, CopyButton,
              Field, Select, Checkbox, Radio, Container, Section, Icon
  /dev        PlaceholderHighlighter
/content      types.ts, site.ts, flags.ts, person.ts, story.ts, vision.ts, projects.ts,
              proof.ts, press.ts, journal.ts, contact.ts, legal.ts, media.ts, nav.ts
/lib          seo.ts, jsonld.ts, whatsapp.ts, hours.ts, gsap.ts, cn.ts, format.ts
/public       /placeholders, /images, /press, /logos
/scripts      generate-placeholders.mjs, launch-check.mjs, check-links.mjs
/qa           screenshots from Phase 16 (if a browser tool is available)
BUILD_BRIEF.md  BUILD_PLAN.md  PROGRESS.md  DESIGN_NOTES.md  PLACEHOLDERS.md
README.md  HANDOFF.md  .env.example  .gitignore
```

`content/flags.ts`:

```ts
export const flags = {
  preloader: true,
  cursor: true,
  grain: true,
  journal: true,
  press: true,
  impact: true,
  agencyCredit: true,
} as const;
```

Navigation, sitemap, home sections and footer are all generated from `nav.ts` plus `flags`, so disabling a flag removes the page everywhere with no dead links. Any section whose data is empty after real content arrives is hidden automatically; never render an empty shell.

---

## 8. Pages and screens (build every single one)

**On every page:** Header, Menu overlay, Closing Scene (except Contact and Thank-you), Footer, WhatsApp button, grain, page transition, skip link. Exactly one `<h1>` per page.

### 8.0 Global screens and components

**Preloader** (first visit per session only, tracked in sessionStorage)
A film slate. A mono counter from 00 to 100 in the bottom-left, the client's name in display type fading up in the centre, and a thin accent line sweeping across. Maximum 1.8 seconds, then a curtain lifts to reveal the hero mid-animation. It is an overlay added on the client, so crawlers and no-JS users see content immediately. Skipped with reduced motion and on all later navigations.

**Header**
Left: monogram plus name (the name hides on scroll down and returns on scroll up). Right: a "Menu" text button with a two-line icon, plus a small "WhatsApp" text link on desktop. Transparent over heroes; after 40px of scroll it gets a `--bg` background and a bottom hairline. Height 64px mobile, 80px desktop. Over dark hero images, header text switches to light (driven by a `data-header="light"` attribute on the section beneath).

**Menu overlay**
Full screen, inverted colours (`--fg` background, `--bg` text). Every enabled page as a large serif link (`display-l`) with a mono scene number ("01 Home", "02 About" ...). On desktop, hovering a link previews that page's `menuPreview` image in the right column with a clip-path reveal. Bottom row: live local time in {{CITY}} (updates every minute, uses TIMEZONE), "Open now" or "Closed" from OFFICE_HOURS, socials and email. Opens with a clip-path wipe from the top (0.7s) and staggered links. Esc closes it, focus is trapped inside, body scroll is locked, and focus returns to the trigger on close.

**Page transition**
On internal navigation, an accent curtain wipes up showing the destination page's name in display type for about 0.4 seconds, then wipes off. Implement with a `TransitionLink` component that plays the cover animation and then calls `router.push`, plus a pathname listener that plays the reveal. Back/forward navigation skips the cover and only plays the reveal. Total added delay must stay under 900ms. Disabled with reduced motion.

**Custom cursor** (only when `(pointer: fine)` and motion allowed)
A 10px dot that follows with slight lag; over elements with `data-cursor="View"` (or "Read", "Drag", "Play") it grows into a 72px circle showing that label. The native cursor stays visible over text inputs and the cursor never hides real UI.

**WhatsApp button**
Fixed bottom-right, 56px circle, accent fill, inline SVG glyph. Opens `https://wa.me/{{WHATSAPP_INTL}}?text=` with the encoded WHATSAPP_PREFILL in a new tab. Appears after the hero leaves the viewport; hidden on Contact (WhatsApp is already the primary action there) and while the menu is open. `aria-label="Chat with {{CLIENT_FIRST_NAME}} on WhatsApp"`. Must not cover the cookie-free footer links on mobile (add bottom padding to the footer).

**Closing Scene** (shared section before the footer)
Full-bleed, art-directed `closingScene` image (21:9 desktop, 4:5 mobile via `<picture>` or two `next/image` instances) under a `--scrim` gradient. Label `FIN / NEXT SCENE`, headline {{CLOSING_CTA_HEADLINE}} in `display-l`, a line promising a reply {{RESPONSE_TIME}}, and two buttons: primary "Chat on WhatsApp", secondary "Send a message" (to /contact). The image scales from 1.1 to 1 as the section enters.

**Footer**
Row 1: the client's name in `display-xl` across the full width, clipped at the bottom edge so roughly 70% shows, rising into place as it scrolls in. Row 2: four columns: Pages, Connect (socials), Contact (email, phone, WhatsApp, address) and {{SIGNATURE_PHRASE}}. Row 3: © current year {{CLIENT_FULL_NAME}}, Privacy, "Back to top", and "Site by Sulva Technology".

**Scroll progress**: a 2px accent bar at the top of long pages (About, project detail, journal posts).

**Lightbox**: accessible dialog with focus trap, Esc to close, arrow keys and swipe to navigate, captions, counter "03 / 06".

### 8.1 Home `/`

**Purpose:** the trailer. Within 60 seconds a visitor knows who {{CLIENT_FIRST_NAME}} is, sees proof, and has two easy ways to get in touch.

1. **SCENE 01 / Title card (hero).** Height 100svh. `heroPortrait` fills the right 5 columns on desktop; on mobile it sits full-bleed behind the text under a gradient scrim. Left side: mono label `NOW SHOWING`, then {{CLIENT_FIRST_NAME}} on line one and *{{CLIENT_LAST_NAME}}* in italic on line two, in `display-xl`, revealed line by line (1.6s total). Below: {{POSITIONING_LINE}} in `lead`. Buttons: "Work with {{CLIENT_FIRST_NAME}}" (to /contact, magnetic) and "Watch the story" (to /about). Bottom bar, full width with a top hairline: on the left "{{CITY}}, {{COUNTRY}}"; in the middle an infinite marquee of ROLES separated by " / "; on the right "Scroll". The portrait reveals with clip-path and drifts with a gentle scrubbed parallax (yPercent -8).
2. **SCENE 02 / Proof strip.** STATS as large serif numerals with mono labels in a 4-column row (2×2 on mobile), separated by hairlines. Numbers are server-rendered at their **final values**; the count-up runs client-side only when in view and can never show 0 if JavaScript fails. Below the stats, a slow marquee of LOGOS in `--muted` (pauses on hover, and is static with reduced motion).
3. **SCENE 03 / The statement.** INTRO_STATEMENT set large (from `h2` on mobile up to `display-l` on desktop). Words start at 20% opacity and brighten to 100% as the user scrolls (scrubbed). At each `[img:N]` token, a small inline photo (`statementPillN`, 3:2, height 0.8em, 0 radius) sits inside the sentence and scales up from 0 as it is reached. Below: "Read the full story" link.
4. **SCENE 04 / Selected work.** Heading "Selected work" with a count, e.g. "(03)". The first 3 PROJECTS as **sticky stacking cards**: each card is a full-width panel (cover image across 7 columns, text across 5) that sticks at `top: 12vh` while the next card slides over it; cards underneath scale to 0.94 and darken slightly. Each card shows category label, title (`h2`), location, year, status badge, summary and "View project" (cursor "View"). On mobile, a plain vertical stack with image reveals. Link: "All work".
5. **SCENE 05 / The journey.** On ≥1024px a **pinned horizontal timeline**: the section pins and MILESTONES travel horizontally as the user scrolls vertically. Each milestone card has the year in display type, image, title and one line. A progress line with year ticks fills along the top. On mobile and tablet, a horizontal scroll-snap rail with a visible "Swipe" hint, visible scrollbar and prev/next buttons.
6. **SCENE 06 / In their words.** TESTIMONIALS shown one at a time: the quote in the display serif at `h2` size, avatar, name, role and company. Prev/next buttons, arrow keys and swipe; counter "01 / 03"; no autoplay; crossfade plus line reveal.
7. **SCENE 07 / Featured in** (only if PRESS_ITEMS exist). Hairline-separated rows: outlet, headline, date and an arrow linking out. On desktop hover, the row's text shifts right and the arrow turns accent.
8. **SCENE 08 / From the journal** (only if the journal flag is on). Latest 3 posts: date, title, reading time.
9. **Closing Scene.**

**Acceptance:** the hero image has `priority` and `fetchPriority="high"`; fonts cause no layout shift; every section has a deliberately designed mobile layout, not just stacked desktop columns.

### 8.2 About `/about`

1. **Hero.** Label `THE FEATURE / A STORY IN FOUR CHAPTERS`. {{ABOUT_HEADLINE}} in `display-l`. `aboutPortrait` large on the right with a reveal. {{ABOUT_LEAD}} below the headline.
2. **Chapters I to IV.** Desktop: two columns. The left column is sticky and shows the chapter's Roman numeral in `display-xl`, the chapter title and the chapter image, which crossfades as each chapter takes over. The right column scrolls the chapter text (max 62ch). PULL_QUOTES appear between chapters as large italic serif blocks spanning the full width. A small fixed indicator reads "Chapter II of IV" while in this section. Mobile: each chapter stacked as numeral, title, image, text.
3. **Credits.** Styled like film end credits: centred, two columns per row, the label right-aligned in mono and the value left-aligned in the serif (Full name, Known as, Title, Company, Based in, then the CREDITS pairs). Rows fade up in sequence as they enter.
4. **Manifesto.** Label `WHAT I STAND ON`. Each PRINCIPLE is a full-width row: the title in `display-l`, mask-revealed as it enters, with its explanation to the right on desktop and below on mobile. Hairlines between rows. On desktop hover, the title shifts 16px right and turns accent. **No numbering.**
5. **Off the clock.** HOBBIES as a 3-column grid of square images with captions (1 column on mobile).
6. **Gallery.** candid01 to 06 in an asymmetric editorial grid (mixed column spans), with staggered reveals; clicking opens the Lightbox.
7. **Closing Scene.**

### 8.3 Work `/work`

1. **Hero.** Label `THE FOOTAGE`, title "Work", {{WORK_INTRO}}.
2. **What I do.** SERVICES as hairline rows: title (`h3`) on the left, sentence on the right. No numbering.
3. **Filter bar.** "All" plus CATEGORIES as pill buttons with `aria-pressed`. Filtering is client-side with a GSAP Flip layout animation. The `?category=` query param stays in sync so filtered views can be shared.
4. **Project grid.** Two columns on desktop with alternating offsets (the second column starts 15vh lower) for an editorial rhythm; one column on mobile. Each card: cover image cropped to 4:3, title, category, location, year and StatusBadge. Hover: image scales to 1.05; cursor "View".
   **StatusBadge** formats: "Completed {{year}}", "Ongoing · updated {{Mon YYYY}}", "Planned".
5. **Closing Scene.**

### 8.4 Project detail `/work/[slug]`

Static params from PROJECTS, per-project metadata and OG image (cover plus title). Unknown slugs call `notFound()`.

1. **Hero.** Full-bleed cover (100svh desktop, 70svh mobile), title in `display-l` bottom-left over a scrim, label `SCENE / {{category}}`.
2. **Meta row.** A hairline grid: Role, Location, Year, Status (with updated date) and Visit (externalUrl, if present).
3. **Story.** Overview in `lead`, then Challenge, Approach and Outcome as three blocks with mono labels in a left column and text on the right.
4. **Stats.** 2 to 3 large numerals (SSR-safe Counter).
5. **Gallery.** Desktop: horizontal drag carousel (GSAP Draggable with inertia, cursor "Drag"); mobile: scroll-snap rail. Click opens the Lightbox.
6. **Testimonial** linked to the project, if `testimonialId` is set.
7. **Next project.** A full-width block with the next project's title in `display-l`; on desktop hover its cover reveals behind the title. Wraps from the last project to the first.
8. **Closing Scene.**

### 8.5 Vision `/vision`

1. **Hero.** `visionHero` full-bleed under a scrim, label `DIRECTOR'S STATEMENT`, VISION_STATEMENT in `display-l` with a line reveal.
2. **Mission.** MISSION_STATEMENT in `lead`, mono label on the left.
3. **The problem.** PROBLEM_STATEMENT in body text, with one supporting figure if available.
4. **Commitments.** The 3 COMMITMENTS as tall columns divided by vertical hairlines, each with a short title and sentence; staggered reveal. Not cards, not numbered.
5. **Horizon.** HORIZON goals on a vertical timeline with target years in display type; the connecting line draws itself as you scroll (scrubbed SVG stroke).
6. **Who I build for.** AUDIENCE_STATEMENT in large serif.
7. **Guiding words.** GUIDING_QUOTE centred in italic display type with the source in mono. Hidden if empty.
8. **Closing Scene.**

### 8.6 Impact `/impact` (leadership, speaking, recognition, community)

1. **Hero.** Label `LAURELS`, title "Leadership & impact", {{IMPACT_LEAD}}.
2. **Roles and boards.** BOARDS_ROLES as a hairline table: organisation, role, years.
3. **Speaking.** TALKS as rows: date, event, talk title, city, with an external link. On desktop hover, a thumbnail follows the cursor if the talk has an image.
4. **Recognition.** AWARDS in a 3-column grid, each framed by an SVG laurel outline drawn in `--muted` (the laurel draws on scroll), with award name, issuer and year.
5. **Community.** COMMUNITY initiatives as alternating image and text rows.
6. **Closing Scene.**

### 8.7 Press `/press`

1. **Hero.** Label `PRESS KIT`, title "Press & media", subline: "Everything a journalist or event organiser needs, in one place."
2. **Featured in.** PRESS_ITEMS rows (as on Home).
3. **Bios.** BIO_SHORT and BIO_LONG side by side on desktop, stacked on mobile, each with a "Copy bio" button (Clipboard API, "Copied" state, announced via `aria-live`).
4. **Headshots.** pressHeadshot01 to 03 in a grid, each with a "Download" link, plus "Download all" for HEADSHOTS_ZIP.
5. **Quick facts.** The credits data in compact form.
6. **Media contact.** MEDIA_CONTACT with Email and WhatsApp buttons.
7. **Closing Scene.**

### 8.8 Journal `/journal` and `/journal/[slug]` (flag: `journal`)

- **Index.** Label `DIRECTOR'S NOTES`, title "Notes". Posts as large rows: date (mono), title (`h3`), excerpt and reading time. On desktop hover, the post's cover thumbnail follows the cursor.
- **Post.** Title in `display-l`, meta (date and reading time), cover image, then the body rendered from structured blocks defined in `content/journal.ts` (paragraph, heading, quote, image with caption, list), max 68ch. Scroll progress bar, share links (WhatsApp, LinkedIn, X, copy link), "Next note" at the end, Closing Scene. `Article` JSON-LD.
- Seed 2 placeholder posts with realistic length (at least 6 blocks each, including one quote and one image).
- If the flag is off: the routes return 404, and nav, sitemap and the Home teaser omit them.

### 8.9 Contact `/contact`

Two columns on desktop, stacked on mobile.

**Left column**
- Label `THE CLOSING SCENE`, {{CONTACT_HEADLINE}} in `display-l`, {{CONTACT_LEAD}}.
- Channels in priority order:
  1. **WhatsApp**: a large primary button "Chat on WhatsApp", with the number shown beneath.
  2. **Email**: EMAIL_PUBLIC as a mailto link plus a copy button.
  3. **Phone**: `tel:` link.
  4. **Office**: OFFICE_ADDRESS with an "Open in Maps" link (MAPS_URL). No embedded map iframe.
  5. **Socials.**
- Office hours table with a live status computed in TIMEZONE: "Open now" or "Closed. Opens {{day}} at {{time}}". Reply promise: {{RESPONSE_TIME}}.

**Right column: the form**
- Fields: Full name (required), Email (required), Phone/WhatsApp (optional, `type="tel"`), Enquiry type (select from ENQUIRY_TYPES, required), Message (required, minimum 20 characters, with a character counter), Preferred contact method (radio: WhatsApp / Email / Call), consent checkbox linking to /privacy (required), and a hidden honeypot field.
- Labels are always visible (never placeholder-only). Inline errors linked with `aria-describedby`; an error summary at the top on a failed submit that receives focus; a submit button with a loading state.
- On success, navigate to `/contact/thank-you`.

**Below both columns:** the FAQS as an accessible accordion (button, `aria-expanded`, region) with animated height.

**API `app/api/contact/route.ts`**
- POST with a JSON body, validated by a zod schema that mirrors the form.
- Honeypot filled: return 200 and do nothing.
- Basic in-memory rate limit per IP (5 per 10 minutes). Note in HANDOFF that serverless memory is per-instance.
- Send with Resend from CONTACT_FROM_EMAIL to CONTACT_TO_EMAIL, `reply_to` set to the sender. Subject: "New {enquiryType} enquiry from {name}". Send both HTML and plain text, listing every field.
- If RESEND_API_KEY is missing or sending fails: return 503 with `{ "fallback": "whatsapp" }`. The form then shows: "Messages can't be sent right now. Reach {{CLIENT_FIRST_NAME}} instantly on WhatsApp," with the WhatsApp button, and keeps the user's text in the fields. **Never lose a lead silently.**
- Never log message bodies in production.

### 8.10 Thank you `/contact/thank-you`

Label `THAT'S A WRAP`. Headline "Message received." Line: "{{CLIENT_FIRST_NAME}} usually replies {{RESPONSE_TIME}}." Buttons: "Continue on WhatsApp" and "Back to home". A small "While you wait" row linking to About and Work. `noindex`.

### 8.11 Privacy `/privacy`

A clean, readable legal page (max 72ch) with a sticky table of contents on desktop. Sections: who we are (LEGAL_NAME); what we collect (contact form fields, cookieless analytics); why; legal basis under DATA_PROTECTION_LAW; how long we keep it; who we share it with (Resend for email, Vercel for hosting); your rights; contact (PRIVACY_CONTACT_EMAIL); effective date (PRIVACY_EFFECTIVE_DATE). In HANDOFF (not on the page), note: "Have a lawyer review the privacy policy before launch."

### 8.12 404 `not-found.tsx`

Full screen. Label `SCENE NOT FOUND`. Headline in italic `display-xl`: "This scene was cut." Line: "The page you're looking for didn't make the final edit." Buttons: "Back to the start" and "See the work". Behind the text, a very large outlined "404" (stroke only, `--line` colour).

### 8.13 Error `error.tsx` and `global-error.tsx`

Label `TECHNICAL DIFFICULTIES`. "Something went wrong on our side." Buttons: "Try again" (reset), "Go home", and a WhatsApp link. `global-error.tsx` must include its own `<html>` and `<body>` and minimal inline styles.

### 8.14 Loading `loading.tsx`

Minimal: a 2px accent progress line across the top. Most pages are static, so it is rarely seen.

---

## 9. SEO and sharing

- `metadataBase` comes from `NEXT_PUBLIC_SITE_URL`. Every page has a unique title, description, canonical URL, Open Graph and Twitter card.
  - Home title: "{{CLIENT_FULL_NAME}} | {{CLIENT_TITLE}}, {{COMPANY_NAME}}"
  - Other pages: "{Page} | {{CLIENT_FULL_NAME}}"
- **One canonical host.** Canonicals, sitemap, OG URLs and JSON-LD all use `site.canonicalHost`. Add a 301 redirect from the other host (www to apex, or the reverse) in `next.config` using `has: [{ type: "host" }]`, and note in HANDOFF to configure the same in Vercel's domain settings.
- `app/sitemap.ts`: every enabled route plus projects and posts, with `lastModified`. `app/robots.ts`: allow all, link the sitemap, disallow `/api` and `/contact/thank-you`.
- OG images (1200×630): home uses the portrait, name and OG_TAGLINE in the active theme; projects and posts use their cover and title; other pages use a shared generator with the page title.
- JSON-LD: `Person` on Home and About (name, alternateName, jobTitle, worksFor, address locality and country, image, url, sameAs = socials); `Organization` for COMPANY_NAME; `BreadcrumbList` on project and post pages; `Article` on posts.
- **No meta keywords tag. No hidden text. No keyword-stuffed paragraphs.** Descriptions are written for humans.

---

## 10. Accessibility (WCAG 2.2 AA)

- **SplitText must stay readable to machines.** Every split element keeps its full text in `aria-label` on the parent, and the generated line spans are `aria-hidden="true"`. Screen readers and crawlers must read "Ada Okafor", never "AdaOkafor" or fragments. Revert SplitText on resize (re-split) and on unmount.
- Semantic landmarks, a skip link, visible focus, and full keyboard support for the menu, carousels, rails, lightbox, accordion and filters.
- Touch targets at least 44×44px.
- Contrast verified per 5.1.
- Every meaningful image has descriptive alt text built from content (for example "{{CLIENT_FULL_NAME}} on site at {{project title}}"); decorative images use `alt=""`.
- Reduced motion fully respected (5.4).
- Forms: visible labels, linked errors, `aria-live` status messages.
- Do a keyboard-only pass on every page.

---

## 11. Performance budget (Nigerian 4G is the benchmark)

- Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO 100.
- LCP < 2.5s, CLS < 0.05, INP < 200ms.
- First-load JS ≤ 180KB gzipped per route. Record the numbers from the build output in HANDOFF.
- Load GSAP plugins only in the components that use them. Load the cursor, lightbox, preloader and page transition code client-side only, after hydration.
- Images: AVIF/WebP via `next/image`, accurate `sizes`, the hero with `priority`, everything else lazy. No image over 300KB delivered to mobile.
- Fonts via `next/font` with `display: "swap"`, latin subset, only the listed weights.
- No third-party scripts except Vercel Analytics.
- Every page statically generated; only `/api/contact` is dynamic.

---

## 12. Code quality rules

- TypeScript strict, no `any`, no `@ts-ignore`.
- Server components by default; `"use client"` only where interaction or animation needs it.
- All GSAP code lives inside `useGSAP` with a scope ref, so cleanup is automatic. Call `ScrollTrigger.refresh()` after fonts load (`document.fonts.ready`) and after key images load.
- One Lenis instance in a provider, driven by `gsap.ticker`, with `lenis.on("scroll", ScrollTrigger.update)`.
- Small components named by purpose. No raw colour values or font sizes in components; use tokens.
- ESLint passes with zero warnings.
- `.gitignore`, `.env.example` (every variable with a comment), and a README.

`.env.example`:

```
NEXT_PUBLIC_SITE_URL=https://{{DOMAIN}}   # must match site.canonicalHost
RESEND_API_KEY=                            # from resend.com
CONTACT_TO_EMAIL=                          # where enquiries are delivered (private)
CONTACT_FROM_EMAIL=                        # a verified sender on the client's domain
```

---

## 13. Build phases

**Copy this checklist into `BUILD_PLAN.md` as your first action and tick boxes as you go. Run lint, typecheck and build at the end of every phase.**

**Phase 0: Setup**
- [ ] Scaffold Next.js (TypeScript, App Router, Tailwind v4, ESLint)
- [ ] Install gsap, @gsap/react, lenis, zod, resend, @vercel/analytics
- [ ] Create the folder structure (Section 7), BUILD_PLAN.md, PROGRESS.md, DESIGN_NOTES.md, .env.example
- [ ] Verify

**Phase 1: Distinctness audit and design system**
- [ ] Distinctness audit (2.2) recorded in DESIGN_NOTES.md
- [ ] Three theme presets, tokens, type scale, grid, globals, grain, focus, selection
- [ ] Fonts wired, with fallbacks ready
- [ ] Contrast checks recorded
- [ ] Verify

**Phase 2: Content layer and placeholders**
- [ ] `types.ts` with the full content model (Appendix A)
- [ ] Every content file seeded at the counts in 6.3
- [ ] `media.ts`, `generate-placeholders.mjs` written and run; every SVG generated
- [ ] Monogram, `icon.tsx`, `apple-icon.tsx`
- [ ] PlaceholderHighlighter (dev only)
- [ ] `launch-check.mjs` and `check-links.mjs`
- [ ] PLACEHOLDERS.md written
- [ ] Verify

**Phase 3: Global shell**
- [ ] SmoothScroll provider, GSAP setup, reduced-motion handling, `js` class
- [ ] Header, Menu overlay (clock and open/closed), Footer, Skip link, Scroll progress
- [ ] Preloader, Page transition, Cursor, WhatsApp button, Closing Scene, Lightbox
- [ ] Keyboard test of the menu
- [ ] Verify

**Phase 4: Motion and UI primitives**
- [ ] RevealText (accessible), RevealImage, ScrubStatement with inline images, Counter (SSR-safe), Marquee, Magnetic, Parallax, StackingCards, PinnedTimeline
- [ ] Button, Label, Tag, StatusBadge, Accordion, Rail, CopyButton, Field, Select, Checkbox, Radio, Container, Section, Icon
- [ ] Verify

**Phase 5 to 12: Pages** (verify after each)
- [ ] Home, all 9 sections (8.1)
- [ ] About (8.2)
- [ ] Work index (8.3)
- [ ] Project detail, all 3 seeded projects (8.4)
- [ ] Vision (8.5)
- [ ] Impact (8.6)
- [ ] Press (8.7)
- [ ] Journal index and 2 posts (8.8)
- [ ] Contact, API route, WhatsApp fallback (8.9)
- [ ] Thank you (8.10)
- [ ] Privacy (8.11)
- [ ] 404, error, global-error, loading (8.12 to 8.14)

**Phase 13: SEO**
- [ ] Metadata on every route, canonical host and redirect, sitemap, robots, OG images, JSON-LD

**Phase 14: Accessibility pass** (Section 10)
- [ ] Keyboard-only pass on every route
- [ ] Screen-reader text check of split headings
- [ ] Reduced-motion pass on every route

**Phase 15: Performance pass** (Section 11)
- [ ] Bundle sizes recorded from the build output
- [ ] Image `sizes` and priorities checked
- [ ] Lighthouse mobile run if a browser tool is available; results recorded

**Phase 16: QA**
- [ ] Every route at 390, 768, 1024, 1440 and 1920 wide: no overflow, overlaps or clipped text (save screenshots to `/qa/` if a browser tool is available)
- [ ] Long-name test (5.2) passed, then reverted
- [ ] JavaScript-disabled pass: all content readable
- [ ] `npm run links`: zero broken links
- [ ] Contact form: success, validation errors and the 503 WhatsApp fallback all work
- [ ] All three theme presets checked on Home, then the default restored
- [ ] Every flag toggled off and on once: no dead links, no empty sections

**Phase 17: Handoff**
- [ ] README.md: how to edit content, swap images, change the theme preset, set env vars, deploy to Vercel, run launch-check
- [ ] HANDOFF.md: pre-launch checklist (below), launch-check output, bundle sizes, known limitations
- [ ] Distinctness Report (10+ differences) in DESIGN_NOTES.md
- [ ] PLACEHOLDERS.md final, with counts by source

**HANDOFF.md must include this pre-launch checklist for the agency:**
1. Collect content using the 8-item client checklist; fill PLACEHOLDERS.md.
2. Replace every placeholder in /content and point every media key in `media.ts` to a real photo in /public/images.
3. Set up an email address on the client's domain; verify the sending domain in Resend (DNS records).
4. Add env vars in Vercel; connect the domain; set the canonical host redirect.
5. Have a lawyer review the privacy policy.
6. Run `npm run launch-check` until it passes.
7. Run Lighthouse on the production URL; submit the sitemap to Google Search Console.
8. Confirm written permission for every testimonial.

---

## 14. Definition of Done

Every one of these must be true before you finish:

1. Every route exists and is complete, styled, animated and responsive: `/`, `/about`, `/work`, `/work/[3 slugs]`, `/vision`, `/impact`, `/press`, `/journal`, `/journal/[2 slugs]`, `/contact`, `/contact/thank-you`, `/privacy`, plus the 404, error and global-error screens.
2. Every global screen exists: preloader, header, menu overlay, page transition, cursor, WhatsApp button, closing scene, footer, scroll progress, lightbox.
3. `npm run lint`, `npm run typecheck` and `npm run build` pass with zero errors and zero warnings.
4. `npm run links` passes.
5. `npm run launch-check` runs and fails **only** on items caused by placeholders and missing env vars, all listed in HANDOFF.md.
6. The codebase contains no `TODO`, `FIXME`, lorem ipsum, "coming soon", or commented-out blocks.
7. Every box in BUILD_PLAN.md is ticked.
8. The Distinctness Report lists at least 10 concrete differences from olorunleke.com.
9. Reduced-motion and keyboard-only passes are done on every route.

If any item fails, fix it and re-check. Do not finish with a failing item.

---

## 15. Final message format

Only when Section 14 passes, reply with:

1. A one-paragraph summary of what was built.
2. A route table: route | sections | status.
3. Commands: install, dev, build, placeholders, launch-check, links.
4. Placeholder count by source (1 to 8, and Agency) from PLACEHOLDERS.md.
5. First-load JS per route from the build output.
6. The pre-launch checklist from HANDOFF.md.

---

## Appendix A: content model (starting point for `content/types.ts`)

```ts
export type Ph = `{{${string}}}`;
export type ThemePreset = "ink-bone" | "midnight-brass" | "forest-linen";

export type MediaKey = string; // narrowed to a union generated from media.ts
export interface ImageRef {
  key: MediaKey;
  alt: string;          // "" only when decorative is true
  decorative?: boolean;
  caption?: string;
}

export interface SiteConfig {
  domain: string;
  canonicalHost: string;
  themePreset: ThemePreset;
  brandAccent?: string;
  metaDescription: string;
  ogTagline: string;
  signaturePhrase: string;
  closingCtaHeadline: string;
  responseTime: string;
  agencyCreditUrl: string;
}

export interface Person {
  fullName: string;
  firstName: string;
  lastName: string;
  knownAs: string;
  title: string;
  company: { name: string; url: string; oneLiner: string };
  industry: string;
  city: string;
  country: string;
  timezone: string;
  roles: string[];
  positioningLine: string;
  credits: { label: string; value: string }[];
  bioShort: string;
  bioLong: string;
  mediaContact: { name: string; email: string };
}

export interface Chapter { numeral: "I" | "II" | "III" | "IV"; title: string; body: string[]; image: ImageRef }
export interface Principle { title: string; body: string }
export interface Milestone { year: number | Ph; title: string; line: string; image: ImageRef }
export interface Hobby { name: string; line: string; image: ImageRef }

export interface Story {
  introStatement: string; // contains [img:1] [img:2] [img:3]
  statementImages: [ImageRef, ImageRef, ImageRef];
  aboutHeadline: string;
  aboutLead: string;
  chapters: [Chapter, Chapter, Chapter, Chapter];
  pullQuotes: string[];
  principles: Principle[];
  milestones: Milestone[];
  hobbies: Hobby[];
  gallery: ImageRef[];
}

export interface Vision {
  visionStatement: string;
  missionStatement: string;
  problemStatement: string;
  commitments: { title: string; body: string }[];
  horizon: { year: number | Ph; goal: string }[];
  audienceStatement: string;
  guidingQuote?: { text: string; source: string };
  heroImage: ImageRef;
}

export interface Stat { value: number | Ph; prefix?: string; suffix?: string; label: string }
export type ProjectStatus = "completed" | "ongoing" | "planned";

export interface Project {
  slug: string;
  title: string;
  category: string;
  location: string;
  year: number | Ph;
  status: ProjectStatus;
  statusUpdated: string | Ph; // ISO date
  role: string;
  summary: string;
  overview: string;
  challenge: string;
  approach: string;
  outcome: string;
  stats: Stat[];
  cover: ImageRef;
  gallery: ImageRef[];
  testimonialId?: string;
  externalUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: ImageRef;
  projectSlug?: string;
  permissionConfirmed: boolean;
}

export interface PressItem { outlet: string; headline: string; date: string | Ph; url: string }
export interface Talk { event: string; title: string; date: string | Ph; city: string; url?: string; image?: ImageRef }
export interface Award { name: string; issuer: string; year: number | Ph }
export interface BoardRole { organisation: string; role: string; years: string }
export interface CommunityItem { initiative: string; body: string; image: ImageRef }

export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
export interface Contact {
  emailPublic: string;
  phoneDisplay: string;
  whatsappIntl: string;
  whatsappPrefill: string;
  officeAddress?: string;
  mapsUrl?: string;
  officeHours: Partial<Record<Weekday, { open: string; close: string }>>;
  socials: Partial<Record<"linkedin" | "instagram" | "x" | "youtube" | "tiktok" | "facebook", string>>;
  enquiryTypes: string[];
  faqs: { q: string; a: string }[];
  contactHeadline: string;
  contactLead: string;
}

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "image"; image: ImageRef }
  | { type: "list"; items: string[] };

export interface Post { slug: string; title: string; excerpt: string; date: string | Ph; cover: ImageRef; blocks: PostBlock[] }
```

## Appendix B: seed example (`content/person.ts`)

```ts
import type { Person } from "./types";

export const person: Person = {
  fullName: "{{CLIENT_FULL_NAME}}",
  firstName: "{{CLIENT_FIRST_NAME}}",
  lastName: "{{CLIENT_LAST_NAME}}",
  knownAs: "{{CLIENT_KNOWN_AS}}",
  title: "{{CLIENT_TITLE}}",
  company: {
    name: "{{COMPANY_NAME}}",
    url: "{{COMPANY_URL}}",
    oneLiner: "{{COMPANY_ONE_LINER: max 15 words, what the company does}}",
  },
  industry: "{{INDUSTRY}}",
  city: "{{CITY}}",
  country: "{{COUNTRY}}",
  timezone: "Africa/Lagos",
  roles: ["{{ROLE_1}}", "{{ROLE_2}}", "{{ROLE_3}}", "{{ROLE_4}}"],
  positioningLine: "{{POSITIONING_LINE: max 12 words, what you do and for whom}}",
  credits: [
    { label: "Background", value: "{{CREDIT_BACKGROUND}}" },
    { label: "Expertise", value: "{{CREDIT_EXPERTISE: 3 to 5 areas separated by commas}}" },
    { label: "Off the clock", value: "{{CREDIT_OFF_THE_CLOCK}}" },
    { label: "Fuelled by", value: "{{CREDIT_FUELLED_BY}}" },
  ],
  bioShort: "{{BIO_SHORT: 50 words, third person}}",
  bioLong: "{{BIO_LONG: 150 to 200 words, third person}}",
  mediaContact: { name: "{{MEDIA_CONTACT_NAME}}", email: "{{MEDIA_CONTACT_EMAIL}}" },
};
```

## Appendix C: voice and microcopy

- First person on every page except the Press bios (third person).
- Short sentences, concrete nouns, real numbers. Banned words: passionate, innovative, leverage, synergy, world-class, cutting-edge, dynamic, seamless, revolutionary, game-changer.
- Placeholder guidance describes the *shape* of the copy; once real content arrives, every headline must be specific to the client.
- Fixed UI microcopy (not placeholders): "Chat on WhatsApp", "Send a message", "Work with {{CLIENT_FIRST_NAME}}", "Watch the story", "View project", "All work", "Read the full story", "Copy bio", "Download", "Download all", "Back to top", "Menu", "Close".

---

*"Except the LORD build the house, they labour in vain that build it"* (Psalm 127:1). Build it with excellence, finish every room, and hand over a house the client is proud to live in.
