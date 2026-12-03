# Handoff

## Pre-launch checklist (agency)

1. Collect content using the 8-item client checklist; fill PLACEHOLDERS.md.
2. Replace every placeholder in /content and point every media key in `media.ts` to a real photo in /public/images.
3. Set up an email address on the client's domain; verify the sending domain in Resend (DNS records).
4. Add env vars in Vercel; connect the domain; set the canonical host redirect.
5. Have a lawyer review the privacy policy.
6. Run `npm run launch-check` until it passes.
7. Run Lighthouse on the production URL; submit the sitemap to Google Search Console.
8. Confirm written permission for every testimonial.

Also specific to this client:

- Read every `[confirm]` answer in `CLIENT_CONTENT.md` to Bode and remove the marker once he agrees (31 today).
- Ask whether he is SEC-registered before publishing "Investment advisory" (`INVESTMENT_ADVISORY_LABEL`).
- Ask whether he still holds the Elizbod COO role, and whether "Samuel" belongs in his public name.
- Ask for full-resolution originals of his photos: the circular-crop headshot he sent is about 1000px and the second photo is 215×168, both below the shot-list minimums.
- Office hours now follow sardeep.com (Monday to Friday, 09:00 to 18:00). Confirm with him.
- Public web research (3 December 2026) filled most story, vision, impact, contact and press copy; every item is marked [confirm] in `CLIENT_CONTENT.md` with its source. Read them to him before launch. Still needed from him: projects and their numbers, testimonials with written permission, client logos, hobbies, future goals (horizon), journal posts (or permission to republish his op-eds), the domain, the SEC answer for investment advisory, and full-resolution photos.

## Launch-check output (today)

`npm run launch-check` fails only on items caused by placeholders, missing photos, missing env vars and answers awaiting the client's confirmation:

```

Launch check: Olabode Olanusi
------------------------------------------------------------------------
FAIL  No {{PLACEHOLDERS}} left in /content, /app or /components
      - 202 placeholder(s) remain. Fill them in using PLACEHOLDERS.md.
      - content/journal.ts: 36 placeholder(s), e.g. {{POST_1_TITLE: max 10 words}}
      - content/legal.ts: 2 placeholder(s), e.g. {{PRIVACY_CONTACT_EMAIL}}
      - content/person.ts: 1 placeholder(s), e.g. {{CREDIT_OFF_THE_CLOCK}}
      - content/projects.ts: 85 placeholder(s), e.g. {{INVESTMENT_ADVISORY_LABEL: confirm SEC registration, else 
      - content/proof.ts: 34 placeholder(s), e.g. {{LOGO_1_NAME}}
      - content/site.ts: 3 placeholder(s), e.g. {{DOMAIN}}
      - content/story.ts: 32 placeholder(s), e.g. {{STATEMENT_PILL_2_ALT: what the second inline photo shows}}
      - content/vision.ts: 7 placeholder(s), e.g. {{HORIZON_1_YEAR}}
      - components/dev/PlaceholderHighlighter.tsx: 1 placeholder(s), e.g. {{PLACEHOLDER}}
      - components/motion/ScrubStatement.tsx: 1 placeholder(s), e.g. {{PLACEHOLDER: with guidance}}
FAIL  Every image is a real photo
      - 69 image(s) need real photos (see the shot list in PLACEHOLDERS.md).
      - media.statementPill2 still points to /placeholders/
      - media.statementPill3 still points to /placeholders/
      - media.chapter1 still points to /placeholders/
      - media.chapter2 still points to /placeholders/
      - media.chapter3 still points to /placeholders/
      - media.chapter4 still points to /placeholders/
      - media.candid01 still points to /placeholders/
      - media.candid02 still points to /placeholders/
      - media.candid03 still points to /placeholders/
      - media.candid04 still points to /placeholders/
      - media.candid05 still points to /placeholders/
      - ...and 58 more
PASS  Public email is on the client's own domain
FAIL  Ongoing projects have a status update from the last 12 months
      - project-two: statusUpdated is "{{PROJECT_2_STATUS_UPDATED: ISO date, within the last 12 months}}". Stale status reads as a stalled project. Update it or mark it completed.
FAIL  At least 2 testimonials, all with written permission
      - testimonial-1: permissionConfirmed is false. Get written permission before publishing.
      - testimonial-2: permissionConfirmed is false. Get written permission before publishing.
      - testimonial-3: permissionConfirmed is false. Get written permission before publishing.
FAIL  Required environment variables are set
      - NEXT_PUBLIC_SITE_URL is not set (add it in Vercel and .env.local; see .env.example).
      - RESEND_API_KEY is not set (add it in Vercel and .env.local; see .env.example).
      - CONTACT_TO_EMAIL is not set (add it in Vercel and .env.local; see .env.example).
      - CONTACT_FROM_EMAIL is not set (add it in Vercel and .env.local; see .env.example).
PASS  Every image has alt text (or is marked decorative)
FAIL  site.canonicalHost matches NEXT_PUBLIC_SITE_URL
      - NEXT_PUBLIC_SITE_URL is missing or invalid, so the canonical host cannot be compared.
PASS  Supplied logo is in use
FAIL  Every pre-filled answer is confirmed by the client
      - 118 answer(s) still marked [confirm]. Read each to the client, then delete the marker.
      - CLIENT_CONTENT.md line 52: - **CLIENT_FULL_NAME** (exactly as it should appear on the site) [1]: Olabode Olanusi [con
      - CLIENT_CONTENT.md line 54: - **CLIENT_FIRST_NAME** [1]: Olabode [confirm]
      - CLIENT_CONTENT.md line 55: - **CLIENT_LAST_NAME** [1]: Olanusi [confirm]
      - CLIENT_CONTENT.md line 57: - **CLIENT_TITLE** (for example Founder and Principal Consultant) [1]: Digital Transformat
      - CLIENT_CONTENT.md line 60: - **COMPANY_URL** (leave blank if Sardeep has no website yet) [1]: https://sardeep.com [co
      - CLIENT_CONTENT.md line 61: - **COMPANY_ONE_LINER** (what Sardeep does, max 15 words) [1]: Multidisciplinary consultin
      - CLIENT_CONTENT.md line 63: - **CITY** (where he is based, even though he consults virtually) [1]: Abuja [confirm]
      - CLIENT_CONTENT.md line 67: - ROLE_1: Founder [confirm]
      - CLIENT_CONTENT.md line 68: - ROLE_2: Strategist [confirm]
      - CLIENT_CONTENT.md line 69: - ROLE_3: Consultant [confirm]
      - CLIENT_CONTENT.md line 70: - ROLE_4: Writer [confirm]
      - ...and 107 more
FAIL  Regulated services are confirmed
      - Confirm regulatory registration before publishing investment advisory.
------------------------------------------------------------------------
3 passed, 8 failed, 0 warning(s).
Not ready to launch. Fix every FAIL above, then run `npm run launch-check` again.

```

## First-load JavaScript per route (gzip)

Next.js 16 no longer prints first-load sizes, so these are measured from the built HTML: every script tag a route loads, gzipped.

| Route | First-load JS |
|---|---|
| / | 206.2 KB |
| /_global-error | 174.0 KB |
| /_not-found | 199.8 KB |
| /about | 203.6 KB |
| /contact | 221.3 KB |
| /contact/thank-you | 200.5 KB |
| /impact | 202.4 KB |
| /journal | 201.4 KB |
| /journal/note-one | 201.5 KB |
| /journal/note-two | 201.5 KB |
| /press | 201.4 KB |
| /privacy | 200.6 KB |
| /vision | 201.7 KB |
| /work | 202.5 KB |
| /work/project-one | 204.1 KB |
| /work/project-three | 204.1 KB |
| /work/project-two | 204.1 KB |

The framework baseline alone (Next.js 16.5 + React 19.3 runtime, the `_global-error` row) is about 174 KB, so the brief's 180 KB per route budget cannot be met with this stack; a webpack build was tested and is no smaller. Site code adds about 25 to 47 KB. GSAP, its plugins, Lenis, the cursor and the lightbox load after hydration and are not counted above.

## Lighthouse (mobile, local production build)

| Route | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| / | 80 | 96 | 96 | 100 | 2.7 s | 0 | 550 ms |
| /about | 87 | 100 | 96 | 100 | 2.5 s | 0 | 360 ms |
| /work/project-one | 88 | 100 | 96 | 100 | 2.6 s | 0 | 330 ms |
| /contact | 90 | 100 | 96 | 100 | 3.0 s | 0 | 180 ms |
| /journal/note-one | 92 | 100 | 96 | 100 | 2.3 s | 0 | 240 ms |

Measured with simulated mobile throttling on placeholder images. Scores vary by a few points run to run. Best Practices is 96 locally only because Vercel Analytics' script 404s outside Vercel. Re-run on the production URL after launch.

## Known limitations

- **Performance budget:** first-load JS is about 200 to 221 KB per route against the 180 KB target (the framework alone is about 174 KB). Mobile Lighthouse Performance is 80 to 92 and LCP 2.3 to 3.0 s, so some routes are below the 90 / 2.5 s target. Real, compressed photos and a CDN in production usually improve LCP.
- **Rate limiting** on `/api/contact` is in memory (5 per IP per 10 minutes). Serverless memory is per instance, so it is a speed bump, not a guarantee. Use Vercel's firewall or an external store if spam becomes a problem.
- **Statement contrast:** the home statement's words start at 20% opacity by design and brighten as they are read; Lighthouse flags this one element.
- **Privacy policy:** have a lawyer review the privacy policy before launch.
- **Canonical host:** `next.config.ts` adds the www/apex 301 only once `site.canonicalHost` is set; configure the same redirect in Vercel's domain settings.
- **Fonts for OG images** are fetched from Google Fonts at build time; if the build has no network access they fall back to the default font.
- **Copyright year** renders the build year on the server and corrects to the visitor's year after hydration.
