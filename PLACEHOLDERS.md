# Placeholders

Every client-specific value lives in `/content`. Unknown values are written as `{{KEY}}` or `{{KEY: guidance}}`; run `npm run dev` to see them outlined on each page, and `npm run launch-check` to list what is left.

**Status:** **Done** = real content in place. **Received** = applied from `CLIENT_CONTENT.md` but still marked `[confirm]` there (the client must approve it). **Missing** = still a placeholder.

**Source** maps to the 8-item client checklist: (1) name, title and company · (2) story · (3) photos · (4) logo · (5) work and projects · (6) reviews · (7) email, WhatsApp and socials · (8) domain · **Agency** = Sulva Technology drafts, client approves.

## Counts by source

| Source | Done | Received | Missing |
|---|---|---|---|
| 1 Name, title, company | 5 | 13 | 0 |
| 2 Story | 1 | 21 | 2 |
| 3 Photos | 0 | 7 | 69 image keys |
| 4 Logo | 0 | 0 | 2 |
| 5 Work and projects | 2 | 6 | 3 |
| 6 Reviews | 0 | 0 | 1 |
| 7 Email, WhatsApp, socials | 6 | 6 | 0 |
| 8 Domain | 0 | 0 | 2 |
| Agency | 0 | 13 | 1 |
| Legal | 1 | 1 | 2 |

Placeholder occurrences in source files right now: **202** (from `npm run launch-check`), down from 311 after the public web research of 3 December 2026. Sources are listed in the Research notes of `CLIENT_CONTENT.md`; every researched or drafted answer is marked [confirm] there.

## Identity

| Key | Description | Used on | Source | Status |
|---|---|---|---|---|
| CLIENT_FULL_NAME | Olabode Olanusi | Everywhere, metadata, JSON-LD | 1 | Received |
| CLIENT_FIRST_NAME | Olabode | Hero line 1, CTAs, copy | 1 | Received |
| CLIENT_LAST_NAME | Olanusi | Hero line 2 | 1 | Received |
| CLIENT_KNOWN_AS | Bode | Credits, JSON-LD `alternateName` | 1 | Done |
| CLIENT_TITLE | Digital Transformation Strategist | Hero, footer, credits, titles | 1 | Received |
| COMPANY_NAME | Sardeep Consulting Limited | Hero, About, Work, JSON-LD | 1 | Done |
| COMPANY_URL | https://sardeep.com | Work, footer | 1 | Received |
| COMPANY_ONE_LINER | From sardeep.com | Work, Press | 1 | Received |
| INDUSTRY | Professional services, digital transformation and operations consulting | Metadata, copy | 1 | Done |
| CITY | Abuja (inferred) | Hero bar, contact, JSON-LD | 1 | Received |
| COUNTRY | Nigeria | Hero bar, contact, JSON-LD | 1 | Done |
| TIMEZONE | Africa/Lagos | Menu clock, open/closed status | 7 | Done |
| ROLES | Founder, Strategist, Consultant, Writer, Operations Leader | Hero marquee | 1 | Received |
| POSITIONING_LINE | "I help institutions turn digital ambition into systems that work." | Hero, OG image | 2 + Agency | Received |
| SIGNATURE_PHRASE | "Even the best deserves better." | Footer, 404 | Agency | Received |
| CLOSING_CTA_HEADLINE | "Bring me the problem. We'll build the system." | Closing scene on every page | Agency | Received |
| CREDITS | All received except Off the clock | About credits, Press quick facts | 1 + 2 | Received (partial) |
| VENTURES | Sardeep (Founder & CEO); Elizbod (COO) | Work, footer | 1 | Received |

## Story (2)

| Key | Description | Status |
|---|---|---|
| INTRO_STATEMENT | 35 to 50 words with 3 `[img:N]` insertion points | Received |
| ABOUT_HEADLINE | Max 8 words | Received |
| ABOUT_LEAD | 40 to 60 words | Received |
| CHAPTER_1 to CHAPTER_4 | Title + body (120 to 180 words each) | Received |
| PULL_QUOTES | 2 quotes, max 20 words each | Received |
| PRINCIPLES | 4 applied | Received |
| MILESTONES | 8 rows applied; years 1, 2, 4, 5, 7 missing | Received |
| HOBBIES | 2 to 4: name, one line, image | Missing |

## Vision (2 + Agency)

| Key | Description | Status |
|---|---|---|
| VISION_STATEMENT | Applied | Received |
| MISSION_STATEMENT | Applied | Received |
| PROBLEM_STATEMENT | Applied | Received |
| PROBLEM_FIGURE | About 20%, ICT share of GDP (his Peoples Gazette op-ed) | Received |
| COMMITMENTS | 3: title + one sentence | Received |
| HORIZON | 3 goals with target years | Missing |
| AUDIENCE_STATEMENT | 25 to 40 words | Received |
| GUIDING_QUOTE + SOURCE | From his Peoples Gazette op-ed | Received |

## Work (5)

| Key | Description | Status |
|---|---|---|
| WORK_INTRO | 40 to 60 words | Received |
| SERVICES | Three pillars and their items applied | Done |
| PILLAR_1 to 3 DESCRIPTION | One sentence each | Received (Agency) |
| INVESTMENT_ADVISORY_LABEL | Needs SEC registration answer | Missing |
| CATEGORIES | 2 to 5 project categories | Missing |
| PROJECTS (3 seeded) | Every field per project | Missing |

## Proof (5, 6)

| Key | Description | Status |
|---|---|---|
| STATS | 10+ years, 2 continents, 3 newspapers, 2 fellowships | Received |
| TESTIMONIALS (3 seeded) | With written permission | Missing |
| LOGOS (6 seeded) | Clients or partners with permission | Missing (source 4) |
| PRESS_ITEMS | Peoples Gazette, BusinessDay, Blueprint | Done |
| TALKS | Drug Free Project school talk, Abuja, May 2026 | Received |
| AWARDS | HMI/MMA Honor Scholarship 2016; APM and IMC fellowships (no year shown) | Received |
| BOARDS_ROLES | Drug Free Project: trustee; Deputy Chief Impact Officer | Received |
| COMMUNITY | Drug Free Project (photo still a placeholder) | Received |
| IMPACT_LEAD | 40 to 60 words | Received (Agency) |

## Contact (7)

| Key | Description | Status |
|---|---|---|
| EMAIL_PUBLIC | bode@elizbod.com | Done |
| PHONE_DISPLAY | +234 805 458 2781 | Done |
| WHATSAPP_INTL | 2348054582781 | Done |
| WHATSAPP_PREFILL | "Hello Bode, I found you through your website and I'd like to talk about " | Done |
| OFFICE_ADDRESS / MAPS_URL | None: shows "Consulting virtually" | Done |
| OFFICE_HOURS | Mon to Fri 09:00 to 18:00 (sardeep.com) | Received |
| SOCIALS | LinkedIn and X applied; others hidden | Received |
| ENQUIRY_TYPES | Four applied, plus "Something else" | Done |
| FAQS | 5 drafted | Received (Agency) |
| RESPONSE_TIME | "within one working day" | Received |
| CONTACT_HEADLINE / CONTACT_LEAD | Max 8 words / 25 to 40 words | Received (Agency) |

## Press kit (2 + Agency)

| Key | Description | Status |
|---|---|---|
| BIO_SHORT | Rewritten from sardeep.com | Received |
| BIO_LONG | Rewritten from sardeep.com and the Drug Free Project | Received |
| HEADSHOTS_ZIP | 2 of 3 headshots real; zip rebuilt by `npm run placeholders` | Received (partial) |
| MEDIA_CONTACT | Olabode Olanusi, bode@elizbod.com | Received |

## Site and brand (4, 8)

| Key | Description | Status |
|---|---|---|
| DOMAIN | e.g. bodeolanusi.com | Missing |
| CANONICAL_HOST | Apex recommended | Missing |
| THEME_PRESET | `forest-linen` (default; see DESIGN_NOTES.md) | Done |
| BRAND_ACCENT | Optional hex | Not needed |
| LOGO_SVG | Optional; monogram "OO" used until supplied | Missing |
| META_DESCRIPTION | Applied (155 characters) | Received |
| OG_TAGLINE | "Digital ambition, turned into systems that work." | Received |
| AGENCY_CREDIT_URL | Sulva Technology link | Missing (Agency) |

## Journal (Agency, optional)

| Key | Description | Status |
|---|---|---|
| POST_1 / POST_2 | slug, title, excerpt, date, cover, body blocks | Missing |

## Legal

| Key | Description | Status |
|---|---|---|
| LEGAL_NAME | Sardeep Consulting Limited | Received |
| DATA_PROTECTION_LAW | Nigeria Data Protection Act 2023 | Done |
| PRIVACY_CONTACT_EMAIL | | Missing |
| PRIVACY_EFFECTIVE_DATE | Launch date | Missing |

## Photo shot list (3)

Drop files into `/public/images/` and change one line in `content/media.ts` per photo (see README). Real photos are in place for heroPortrait, aboutPortrait, statementPill1, menuHome, menuAbout, pressHeadshot01 and pressHeadshot02 (the portraits come from the founder photo on sardeep.com, 1310×1638, below the 1600×2000 minimum: ask for the original). The other 69 keys are placeholders.

| Key | Ratio | Min size | Used on |
|---|---|---|---|
| heroPortrait | 4:5 | 1600×2000 | Home hero, OG image |
| aboutPortrait | 3:4 | 1500×2000 | About hero |
| statementPill1 to 3 | 3:2 | 600×400 | Home statement (inline photos) |
| chapter1 to 4 | 4:5 | 1200×1500 | About chapters |
| candid01 to 06 | mixed 4:5 and 3:2 | 1600 long edge | About gallery |
| milestone01 to 08 | 3:2 | 1200×800 | Journey timeline |
| hobby01 to 03 | 1:1 | 1000×1000 | About |
| project1Cover to project3Cover | 16:9 | 2400×1350 | Work, project hero, OG |
| project{N}Gallery01 to 06 | mixed | 1800 long edge | Project gallery (6, 5 and 4 seeded) |
| testimonialAvatar01 to 03 | 1:1 | 400×400 | Testimonials |
| visionHero | 16:9 | 2400×1350 | Vision |
| community01 to 02 | 3:2 | 1600×1067 | Impact |
| talk01 to 02 | 3:2 | 1200×800 | Impact speaking hover |
| closingSceneDesktop / closingSceneMobile | 21:9 / 4:5 | 2400×1029 / 1200×1500 | Closing scene |
| menuHome to menuContact (8) | 4:5 | 1000×1250 | Menu overlay hover preview |
| pressHeadshot01 to 03 | 4:5 | 2000×2500 | Press kit |
| post1Cover, post2Cover, post1Image01, post2Image01 | 16:9 / 3:2 | 2400×1350 / 1800×1200 | Journal |
| logo01 to 06 | SVG | n/a | Proof strip |
