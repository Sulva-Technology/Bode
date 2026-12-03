# Olabode Olanusi: personal brand website

A documentary-style personal brand site for Olabode "Bode" Olanusi, built by Sulva Technology with Next.js 16 (App Router), Tailwind CSS 4, GSAP, Lenis, zod and Resend. The site is a film about Bode: Home is the trailer, About the feature in four chapters, Work the footage, Vision the director's statement, Impact the laurels, Press the press kit, Journal the director's notes and Contact the closing scene.

## Commands

```bash
npm install            # install dependencies (Node 22.18 or newer)
npm run dev            # local development at http://localhost:3000 (placeholders are outlined)
npm run build          # production build
npm run start          # serve the production build
npm run lint           # ESLint, zero warnings allowed
npm run typecheck      # TypeScript strict
npm run placeholders   # regenerate placeholder SVGs and the placeholder headshots.zip
npm run links          # check every internal link and anchor in the build (run build first)
npm run launch-check   # pre-launch gate: fails until the site is ready to go live
```

## Editing content

All client copy and facts live in `/content`. Pages never hard-code them.

| File | What it holds |
|---|---|
| `content/person.ts` | Name, title, company, roles, credits, bios, ventures, portrait |
| `content/story.ts` | Home statement, About headline and lead, chapters, pull quotes, principles, milestones, hobbies, gallery |
| `content/vision.ts` | Vision, mission, problem, commitments, horizon, audience, guiding quote |
| `content/projects.ts` | Work intro, service pillars, categories, projects |
| `content/proof.ts` | Stats, logos, testimonials, impact lead, boards, talks, awards, community |
| `content/press.ts` | Press items, headshots, headshot zip path |
| `content/journal.ts` | Journal posts as structured blocks |
| `content/contact.ts` | Email, phone, WhatsApp, office, hours, socials, enquiry types, FAQs |
| `content/site.ts` | Domain, canonical host, theme preset, meta description, OG tagline, sign-off, closing headline |
| `content/legal.ts` | Privacy policy facts |
| `content/flags.ts` | Feature switches |
| `content/nav.ts` | Pages in the menu, footer, sitemap and transitions |

Anything still unknown is written `{{KEY}}` or `{{KEY: guidance}}`. In `npm run dev`, every placeholder on a page is outlined and counted in the bottom-left corner. `PLACEHOLDERS.md` lists every key with its status and source. To apply a filled-in client sheet, put `CLIENT_CONTENT.md` in the project root and follow its "How the builder applies this file" section.

Collections can grow or shrink freely (projects, milestones, testimonials, FAQs...). A section whose data becomes empty hides itself.

## Swapping in a real photo

1. Put the file in `public/images/`, e.g. `public/images/hero-portrait.jpg`.
2. In `content/media.ts`, change that key's line:
   ```ts
   heroPortrait: { src: "/images/hero-portrait.jpg", width: 1600, height: 2000, ratio: "4:5", minSize: "1600×2000", usedOn: "Home hero, OG image" },
   ```
   Set `width` and `height` to the photo's real pixel size.
3. Give it real alt text where the image is referenced in `/content` (for example `person.portrait.alt`).

The photo shot list (key, ratio, minimum size, where it is used) is in `PLACEHOLDERS.md`. Replace `public/press/headshots.zip` with a zip of the real headshots.

## Changing the theme

Set `themePreset` in `content/site.ts` to `"forest-linen"` (default), `"ink-bone"` or `"midnight-brass"`, then run `npm run placeholders` so placeholder images match. To use a brand colour, set `brandAccent: "#1F5A43"`; it overrides the accent in every preset. Check its contrast (see `DESIGN_NOTES.md`).

## Feature switches

`content/flags.ts` turns the preloader, custom cursor, film grain, Journal, Press, Impact and the agency credit on or off. Turning a page off removes it from the menu, footer, sitemap and Home, and its route returns 404.

## Environment variables

Copy `.env.example` to `.env.local` for local work and add the same keys in Vercel (Project Settings, Environment Variables):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Full public URL, e.g. `https://bodeolanusi.com`. Must match `site.canonicalHost`. |
| `RESEND_API_KEY` | API key from resend.com, used by `/api/contact`. |
| `CONTACT_TO_EMAIL` | Where enquiries are delivered (private). |
| `CONTACT_FROM_EMAIL` | A verified sender on the client's own domain. |

Without the Resend variables the contact form still works: it shows a WhatsApp fallback that keeps the visitor's message, so no lead is lost.

## Deploying to Vercel

1. Import the GitHub repository in Vercel (framework preset: Next.js; defaults are correct).
2. Add the four environment variables.
3. Add the domain in Vercel's Domains settings and redirect the non-canonical host (www or apex) to the canonical one. `next.config.ts` also redirects it once `site.canonicalHost` is set.
4. Verify the sending domain in Resend (DNS records), then send a test message from `/contact`.
5. Run `npm run launch-check` locally until it passes, then promote to production.

## Project map

```
app/          routes, metadata, OG images, sitemap, robots, API route
components/   layout (shell), motion (animation primitives), sections (page sections), ui, dev
content/      all client content and the media registry
lib/          SEO, JSON-LD, formatting, hours, WhatsApp, lazy GSAP runtime, contact schema
scripts/      placeholders, launch-check, link check
public/       placeholders/, images/, press/, logos/
qa/           screenshots from the QA pass
```

See `HANDOFF.md` for the pre-launch checklist and known limitations, and `DESIGN_NOTES.md` for the design decisions.
