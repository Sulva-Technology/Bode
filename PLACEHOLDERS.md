# Placeholders

Every client-specific value lives in `/content`. Unknown values are written as `{{KEY}}` or `{{KEY: guidance}}`; run `npm run dev` to see them outlined on each page, and `npm run launch-check` to list what is left.

**Status:** **Done** = real content in place. **Received** = applied from `CLIENT_CONTENT.md` but still marked `[confirm]` there (the client must approve it). **Missing** = still a placeholder.

**Source** maps to the 8-item client checklist: (1) name, title and company · (2) story · (3) photos · (4) logo · (5) work and projects · (6) reviews · (7) email, WhatsApp and socials · (8) domain · **Agency** = Sulva Technology drafts, client approves.

## Counts by source

| Source | Done | Received | Missing |
|---|---|---|---|
| 1 Name, title, company | 5 | 6 | 5 |
| 2 Story | 1 | 6 | 11 |
| 3 Photos | 0 | 0 | 76 image keys |
| 4 Logo | 0 | 0 | 2 |
| 5 Work and projects | 2 | 1 | 7 |
| 6 Reviews | 0 | 0 | 1 |
| 7 Email, WhatsApp, socials | 6 | 1 | 4 |
| 8 Domain | 0 | 0 | 2 |
| Agency | 0 | 3 | 11 |
| Legal | 1 | 0 | 3 |

Placeholder occurrences in source files right now: **311** (from `npm run launch-check`).

## Identity

| Key | Description | Used on | Source | Status |
|---|---|---|---|---|
| CLIENT_FULL_NAME | Olabode Olanusi | Everywhere, metadata, JSON-LD | 1 | Received |
| CLIENT_FIRST_NAME | Olabode | Hero line 1, CTAs, copy | 1 | Received |
| CLIENT_LAST_NAME | Olanusi | Hero line 2 | 1 | Received |
| CLIENT_KNOWN_AS | Bode | Credits, JSON-LD `alternateName` | 1 | Done |
| CLIENT_TITLE | Digital Transformation Strategist | Hero, footer, credits, titles | 1 | Received |
| COMPANY_NAME | SarDeep Consulting Limited | Hero, About, Work, JSON-LD | 1 | Done |
| COMPANY_URL | Company website | Work, footer | 1 | Missing |
| COMPANY_ONE_LINER | What SarDeep does, max 15 words | Work, Press | 1 | Missing |
| INDUSTRY | Professional services, digital transformation and operations consulting | Metadata, copy | 1 | Done |
| CITY | Base city | Hero bar, contact, JSON-LD | 1 | Missing |
| COUNTRY | Nigeria | Hero bar, contact, JSON-LD | 1 | Done |
| TIMEZONE | Africa/Lagos | Menu clock, open/closed status | 7 | Done |
| ROLES | Strategist, Consultant, Writer, Operations Leader | Hero marquee | 1 | Received |
| POSITIONING_LINE | "I help institutions turn digital ambition into systems that work." | Hero, OG image | 2 + Agency | Received |
| SIGNATURE_PHRASE | Sign-off, max 6 words | Footer, 404 | Agency | Missing |
| CLOSING_CTA_HEADLINE | Max 8 words | Closing scene on every page | Agency | Missing |
| CREDITS | Background, Expertise, Certifications received; Off the clock, Fuelled by missing | About credits, Press quick facts | 1 + 2 | Received (partial) |
| VENTURES | SarDeep (role, one-liner, URL missing); Elizbod (COO, one-liner) | Work, footer | 1 | Received (partial) |

## Story (2)

| Key | Description | Status |
|---|---|---|
| INTRO_STATEMENT | 35 to 50 words with 3 `[img:N]` insertion points | Missing |
| ABOUT_HEADLINE | Max 8 words | Missing |
| ABOUT_LEAD | 40 to 60 words | Missing |
| CHAPTER_1 to CHAPTER_4 | Title + body (120 to 180 words each) | Missing |
| PULL_QUOTES | 2 quotes, max 20 words each | Missing |
| PRINCIPLES | 3 to 5: title + 1 to 2 sentences | Missing |
| MILESTONES | 8 rows applied; years 1, 2, 4, 5, 7 missing | Received |
| HOBBIES | 2 to 4: name, one line, image | Missing |

## Vision (2 + Agency)

| Key | Description | Status |
|---|---|---|
| VISION_STATEMENT | Applied | Received |
| MISSION_STATEMENT | Applied | Received |
| PROBLEM_STATEMENT | Applied | Received |
| PROBLEM_FIGURE | Optional supporting number + source | Missing |
| COMMITMENTS | 3: title + one sentence | Missing |
| HORIZON | 3 goals with target years | Missing |
| AUDIENCE_STATEMENT | 25 to 40 words | Missing |
| GUIDING_QUOTE + SOURCE | Optional | Missing |

## Work (5)

| Key | Description | Status |
|---|---|---|
| WORK_INTRO | 40 to 60 words | Missing |
| SERVICES | Three pillars and their items applied | Done |
| PILLAR_1 to 3 DESCRIPTION | One sentence each | Missing (Agency) |
| INVESTMENT_ADVISORY_LABEL | Needs SEC registration answer | Missing |
| CATEGORIES | 2 to 5 project categories | Missing |
| PROJECTS (3 seeded) | Every field per project | Missing |

## Proof (5, 6)

| Key | Description | Status |
|---|---|---|
| STATS | 3 to 4 headline numbers | Missing |
| TESTIMONIALS (3 seeded) | With written permission | Missing |
| LOGOS (6 seeded) | Clients or partners with permission | Missing (source 4) |
| PRESS_ITEMS | Peoples Gazette, BusinessDay, Blueprint | Done |
| TALKS (3 seeded) | Event, title, date, city, link, photo | Missing |
| AWARDS | HMI/MMA Honor Scholarship, 2016 | Received |
| BOARDS_ROLES (3 seeded) | Organisation, role, years | Missing |
| COMMUNITY (2 seeded) | Initiative, paragraph, photo | Missing |
| IMPACT_LEAD | 40 to 60 words | Missing (Agency) |

## Contact (7)

| Key | Description | Status |
|---|---|---|
| EMAIL_PUBLIC | bode@elizbod.com | Done |
| PHONE_DISPLAY | +234 805 458 2781 | Done |
| WHATSAPP_INTL | 2348054582781 | Done |
| WHATSAPP_PREFILL | "Hello Bode, I found you through your website and I'd like to talk about " | Done |
| OFFICE_ADDRESS / MAPS_URL | None: shows "Consulting virtually" | Done |
| OFFICE_HOURS | Seeded Mon to Fri; confirm real hours | Missing |
| SOCIALS | LinkedIn applied; others hidden | Received |
| ENQUIRY_TYPES | Four applied, plus "Something else" | Done |
| FAQS (5 seeded) | Question + answer | Missing |
| RESPONSE_TIME | e.g. "within 24 hours" | Missing |
| CONTACT_HEADLINE / CONTACT_LEAD | Max 8 words / 25 to 40 words | Missing (Agency) |

## Press kit (2 + Agency)

| Key | Description | Status |
|---|---|---|
| BIO_SHORT | Applied (48 words) | Received |
| BIO_LONG | Applied (167 words) | Received |
| HEADSHOTS_ZIP | `/public/press/headshots.zip` is a placeholder archive | Missing |
| MEDIA_CONTACT | Name + email | Missing |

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
| LEGAL_NAME | Data controller | Missing |
| DATA_PROTECTION_LAW | Nigeria Data Protection Act 2023 | Done |
| PRIVACY_CONTACT_EMAIL | | Missing |
| PRIVACY_EFFECTIVE_DATE | Launch date | Missing |

## Photo shot list (3)

Drop files into `/public/images/` and change one line in `content/media.ts` per photo (see README). All 76 keys below are placeholders today.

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
