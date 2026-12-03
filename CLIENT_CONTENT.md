# Client Content Sheet

**Client:** Olabode Olanusi, "Uncle Bode" (Sardeep Consulting Limited)
**Built by:** Sulva Technology
**Pairs with:** `BUILD_BRIEF.md` (every key below matches a `{{KEY}}` placeholder in that build)

---

## How to use this file (for the agency)

1. Fill in the `Answer:` lines. Anything left blank simply stays a placeholder on the site, so you can fill this in bit by bit and apply it as many times as you like.
2. Items marked **[A]** are for the agency to draft and the client to approve. Everything else comes from the client (the number in brackets matches the 8-item checklist sent to him).
3. Lines starting with **Hint** are research notes for you. They are **not** answers and are never published.
4. Answers ending in **[confirm]** were pre-filled from public records or drafted by the agency. Read each one to him, then delete the marker once he agrees. The site can be built with them, but it cannot launch while any [confirm] remains.
5. Put photos in the project's `/public/images/` folder using the exact file names in Section 12.
6. **Never paste passwords, API keys or bank details into this file.** Those go in Vercel's environment settings.
7. When ready, put this file in the project root and tell Claude:
   **"Read CLIENT_CONTENT.md and apply it to the site, following its 'How the builder applies this file' section."**

**Checklist key:** [1] name, title, company · [2] story · [3] photos · [4] logo · [5] work and projects · [6] reviews · [7] email, WhatsApp, socials · [8] domain · [A] agency drafts

---

## Research notes (agency only, never published)

**Identity confirmed (23 October 2026):** the phone number in his Blueprint author bio matches his WhatsApp number.

Sources:
- Blueprint byline, 2025-04-08: https://blueprint.ng/catalysing-nigerias-digital-transformation-developing-a-roadmap/
- BusinessDay byline, 2025-05-01: https://businessday.ng/news/article/catalysing-nigerias-digital-transformation-developing-a-roadmap/
- Peoples Gazette byline, 2025-05-04: https://gazettengr.com/olabode-olanusi-confronting-challenges-in-nigerias-digital-economy/
- Public profile summary (education and career): https://me.sh/profile/olabode-olanusi
- Scholarship listing, 2016-2017: https://www.mmh.com/article/material_handling_education_foundation_2016_2017_scholarship_awards_announc/Tompkins
- PMI-ACP post on his LinkedIn, July 2022: https://www.linkedin.com/posts/olabodeolanusi_pmi-agile-certified-practitioner-pmi-acp-activity-6956901823349706752-EUyH
- Elizbod Global Resources: https://elizbod.com

**Web research update (3 December 2026).** LinkedIn was not used (it blocks automated access). Everything below came from public pages; every answer drafted from them carries the confirm marker.
- Sardeep Consulting website (company one-liner, services, office hours, tagline "Trust fuels transformation", founder photo used for the hero, about and press headshots): https://sardeep.com
- Sardeep team page (founder bio, PMP and PMI-ACP, APM and IMC fellowships, IOM and Walmart experience, X profile): https://sardeep.com/team.html
- Drug Free Project about page (board of trustees; Deputy Chief Impact Officer and Head of Digital Transformation): https://drugfreeproject.org/about.php
- Flash Info NG report on the Kabusa Community Secondary School outreach, May 2026: https://www.flashinfong.com/drug-free-project-leads-major-abuja-school-outreach-urges-youth-to-reject-substance-abuse/
- His 2025 op-eds (listed above) for the vision figure, guiding quote and principles.

**Still not found online:** named client projects, testimonials, hobbies, future goals and the years he received each fellowship. These must come from him.

**Inferred, check with him:** City "Abuja" (Sardeep, Elizbod and the Drug Free Project are all Abuja-based); the talk date 7 May 2026 (the article is dated 9 May and says "on Thursday").

---

## 1. Identity

- **CLIENT_FULL_NAME** (exactly as it should appear on the site) [1]: Olabode Olanusi [confirm]
  - Hint: one LinkedIn result shows him as "Samuel O.", so ask whether he wants "Samuel" included.
- **CLIENT_FIRST_NAME** [1]: Olabode [confirm]
- **CLIENT_LAST_NAME** [1]: Olanusi [confirm]
- **CLIENT_KNOWN_AS** (the short name people use) [1]: Bode
- **CLIENT_TITLE** (for example Founder and Principal Consultant) [1]: Digital Transformation Strategist [confirm]
  - Hint: every one of his newspaper bylines describes him this way. If he founded Sardeep, "Founder, Sardeep Consulting" can sit beside it.
- **COMPANY_NAME** (primary company) [1]: Sardeep Consulting Limited
- **COMPANY_URL** (leave blank if Sardeep has no website yet) [1]: https://sardeep.com [confirm]
- **COMPANY_ONE_LINER** (what Sardeep does, max 15 words) [1]: Multidisciplinary consulting for governments, corporations and social enterprises, from strategy to delivery. [confirm]
- **INDUSTRY** [1]: Professional services, digital transformation and operations consulting
- **CITY** (where he is based, even though he consults virtually) [1]: Abuja [confirm]
- **COUNTRY** [1]: Nigeria
- **TIMEZONE** [7]: Africa/Lagos
- **ROLE_1 to ROLE_5** (3 to 5 short roles for the hero marquee, for example Strategist, Consultant, Speaker) [1]:
  - ROLE_1: Founder [confirm]
  - ROLE_2: Strategist [confirm]
  - ROLE_3: Consultant [confirm]
  - ROLE_4: Writer [confirm]
  - ROLE_5: Operations Leader [confirm]
- **POSITIONING_LINE** (one sentence, max 12 words, what he does and for whom) [2][A]: I help institutions turn digital ambition into systems that work. [confirm]
- **SIGNATURE_PHRASE** (footer sign-off, max 6 words) [A]: Even the best deserves better. [confirm]
  - Hint: adapted from the Sardeep website line "Even the best deserves better".
- **CLOSING_CTA_HEADLINE** (closing scene on every page, max 8 words) [A]: Bring me the problem. We'll build the system. [confirm]

### Credits (About page, film-credits style)

- **CREDIT_BACKGROUND** (education or professional background in a short line) [2]: MM Digital Business, Wits Business School; MS Operations Management, University of Arkansas; BSc Psychology, Obafemi Awolowo University [confirm]
- **CREDIT_EXPERTISE** (3 to 5 areas, separated by commas) [2]: Digital transformation, change management, operations management, project management, research [confirm]
- **CREDIT_CERTIFICATIONS** (optional extra credit row) [2]: Project Management Professional (PMP); PMI Agile Certified Practitioner (PMI-ACP) [confirm]
- **CREDIT_FELLOWSHIPS** (optional extra credit row) [2]: Association for Project Management (APM); Institute of Management Consultants (IMC) [confirm]
  - Hint: from his own LinkedIn post, July 2022.
- **CREDIT_OFF_THE_CLOCK** (hobbies in a short line) [2]:
- **CREDIT_FUELLED_BY** (something personal, for example faith, family, a cause) [2]: Social change: substance abuse prevention and youth empowerment [confirm]

---

## 2. Ventures

He is connected to two businesses. The site should explain how they connect through him.

### Venture 1
- name: Sardeep Consulting Limited
- url: https://sardeep.com [confirm]
- role (his title there): Founder & Chief Executive Officer [confirm]
- one_liner (max 15 words): Strategy, digital, governance, talent, ESG and research consulting. Trust fuels transformation. [confirm]
- logo file (in /public/logos/, SVG preferred) [4]:

### Venture 2
- name: Elizbod Global Resources Limited
- url: https://elizbod.com
- role (his title there): Chief Operating Officer [confirm]
- one_liner (max 15 words): Integrated infrastructure, sustainability and global trade company based in Abuja. [confirm]
- logo file (in /public/logos/) [4]:
- Hint: a public profile lists him as COO but marks it "former", while his email is still on the elizbod.com domain. Ask whether he holds the role today. If not, use "Former Chief Operating Officer", or move Elizbod into his milestones and drop it as a venture.

---

## 3. Story [2]

Voice notes are fine. Transcribe them here in his words, first person.

#### INTRO_STATEMENT (Home page statement)
*35 to 50 words. Who he is and why his work matters. Mark three spots for small photos with [img:1], [img:2] and [img:3].*

Answer:
I spent over a decade between Sub-Saharan Africa and the United States learning how institutions really run. [img:1] Now I help governments, corporations and social enterprises turn digital ambition into systems people use, [img:2] and I give the rest of my time to young Nigerians. [img:3] [confirm]


#### ABOUT_HEADLINE
*Max 8 words.*

Answer:
From humanitarian operations to digital transformation. [confirm]


#### ABOUT_LEAD
*40 to 60 words introducing the story.*

Answer:
My path runs from psychology at Obafemi Awolowo University, through humanitarian operations with the International Organization for Migration, to operations management in the United States and back home to build Sardeep Consulting. Every step taught me the same lesson: systems only work when people do. [confirm]


#### CHAPTER_1 (Origins)
*Title max 5 words. Body 120 to 180 words: where he grew up and the first thing he built, ran or led.*

Title: Learning how people think [confirm]
Answer:
I started with psychology at Obafemi Awolowo University. It is an unusual first step for someone who now works on digital systems, but it is the one I lean on most. Strategies succeed or fail on how people respond to them: whether they trust a new process, whether they have the skills to use it, whether anyone explained why it matters.

Psychology gave me a habit I still keep. Before I ask what a system should do, I ask who has to live with it, what they fear about the change and what would make their work easier. That question sits underneath every engagement I take on today. It is also why I think of leadership as service: the job is to make other people's work possible. [confirm]


#### CHAPTER_2 (The turning point)
*Title max 5 words. Body 120 to 180 words: the moment that set his direction.*

Title: Operations in the humanitarian sector [confirm]
Answer:
My career began at the International Organization for Migration. I joined as an intern, moved into operations and then into monitoring and evaluation, and worked on multimillion-dollar projects where the stakes were people's lives, not quarterly targets. Those years still shape how I run every project.

The humanitarian sector taught me discipline. A plan means nothing until it is delivered, and delivery means nothing unless you can measure it. I learned to track what actually changed, report it honestly and adjust. It also showed me how intergovernmental organisations make decisions, and how much depends on clear data, coordination and patience. When I write today about policies that look strong on paper but lack monitoring and evaluation, I am writing from that experience. [confirm]


#### CHAPTER_3 (Building Sardeep)
*Title max 5 words. Body 120 to 180 words: why he started Sardeep and what it took.*

Title: Arkansas, Walmart and Elizbod [confirm]
Answer:
In 2016 I received the HMI/MMA Honor Scholarship from the Material Handling Education Foundation, and I completed a Master of Science in Operations Management at the University of Arkansas with a 3.80 GPA. In the United States I worked to improve operational efficiency at Walmart Inc., where operations run at a scale few organisations match.

I brought that experience home as Chief Operating Officer of Elizbod Global Resources Limited, leading improvements in operations and service delivery. Then I moved into digital transformation, advising as a consultant with Pillarworld Securitas, and earned a Master of Management in Digital Business from Wits Business School. Each role sharpened the same skill: finding where a process loses time, money or trust, and fixing it. [confirm]

- Hint: his public path, roughly in order: the International Organization for Migration (intern, operations assistant, then monitoring and evaluation assistant), COO at Elizbod Global Resources, then digital transformation consulting at Pillarworld Securitas. Ask where Sardeep fits in that sequence.

#### CHAPTER_4 (Today)
*Title max 5 words. Body 120 to 180 words: what he does now and what drives him.*

Title: Building Sardeep Consulting [confirm]
Answer:
I founded Sardeep Consulting Limited to bring all of it together: a multidisciplinary firm that helps governments, corporations and social enterprises with strategy, digital and technology, governance and policy, talent, ESG and research. Our principle is simple. Trust fuels transformation. I have spent more than a decade across Sub-Saharan Africa and the United States learning what makes institutions change, and Sardeep is where that learning works for clients.

I am a Project Management Professional, a PMI Agile Certified Practitioner and a Fellow of the Association for Project Management and of the Institute of Management Consultants. I write on Nigeria's digital economy, and I serve on the board of trustees of the Drug Free Project, speaking to students about choosing a drug-free future. [confirm]


#### PULL_QUOTES
*Two lines in his own words, max 20 words each.*

- PULL_QUOTE_1: Digital transformation is not solely about technological investment. [confirm]
- PULL_QUOTE_2: You do not need drugs to belong. [confirm]

#### PRINCIPLES (3 to 5)
*Title max 5 words, then 1 to 2 sentences.*

- PRINCIPLE_1 title: Even the best deserves better [confirm]
  - body: Good is a starting point, not a finish line. I keep asking what the next, better version of a system looks like. [confirm]
- PRINCIPLE_2 title: Trust fuels transformation [confirm]
  - body: Change only sticks when people trust the process. I work in the open and report progress honestly, including when it is slow. [confirm]
- PRINCIPLE_3 title: People before platforms [confirm]
  - body: Technology changes nothing until people can use it, so skills and change management come first, not last. [confirm]
- PRINCIPLE_4 title: Paper is not progress [confirm]
  - body: A strategy on paper is a promise. I measure success by working systems and by results people can see. [confirm]

#### MILESTONES (4 to 8, for the journey timeline)
*Year, short title, one line. Add a photo file name if you have one (Section 12).*

| # | Year | Title | One line | Photo file |
|---|---|---|---|---|
| 1 | | Studied psychology [confirm] | BSc Psychology, Obafemi Awolowo University [confirm] | |
| 2 | | Humanitarian operations [confirm] | Operations and monitoring and evaluation at the International Organization for Migration [confirm] | |
| 3 | 2016 | Honor Scholarship [confirm] | HMI/MMA Honor Scholarship from the Material Handling Education Foundation, University of Arkansas [confirm] | |
| 4 | | Master's in Operations Management [confirm] | MS, University of Arkansas, graduating with a 3.80 GPA [confirm] | |
| 5 | | COO, Elizbod Global Resources [confirm] | Led improvements in operations and service delivery [confirm] | |
| 6 | 2022 | PMI-ACP certified [confirm] | Became a PMI Agile Certified Practitioner [confirm] | |
| 7 | | Master's in Digital Business [confirm] | Master of Management in Digital Business, Wits Business School [confirm] | |
| 8 | 2025 | National bylines [confirm] | Published on Nigeria's digital economy in Blueprint, BusinessDay and Peoples Gazette [confirm] | |

- Hint: he needs to fill the missing years and confirm the order. Founding Sardeep and his Pillarworld Securitas consulting may deserve rows of their own in place of the psychology degree.

#### HOBBIES (2 to 4)

| # | Hobby | One line | Photo file |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |

---

## 4. Vision [2][A]

- **VISION_STATEMENT** (max 20 words): A Nigeria whose institutions run on digital systems that serve every citizen, in every city and village. [confirm]
- **MISSION_STATEMENT** (max 40 words): To help governments, development organisations and businesses design, deliver and sustain digital transformation that produces measurable results. [confirm]

#### PROBLEM_STATEMENT
*60 to 90 words: the problem he exists to solve for his clients.*

Answer:
Nigeria's digital economy is growing fast, but much of that growth stalls inside institutions: policies that never become working systems, infrastructure that skips rural communities, and teams without the skills to run what gets built. I work in that gap. I help public bodies, intergovernmental organisations and businesses turn digital ambition into measurable results, from strategy and roadmap through change management to delivery. [confirm]

- Hint: drafted from the themes of his 2025 op-eds. Read it to him and adjust it into his own words.

- **PROBLEM_FIGURE** (optional number beside the problem): About 20%, ICT's share of Nigeria's GDP in the second quarter of 2024. Source: Cited in my Peoples Gazette op-ed, May 2025 [confirm]

#### COMMITMENTS (3)
- COMMITMENT_1 title: Results you can measure [confirm]
  - sentence: Every roadmap I deliver carries its own monitoring and evaluation, so progress is proven rather than assumed. [confirm]
- COMMITMENT_2 title: Every community counts [confirm]
  - sentence: I design for the rural town as well as the city, because inclusion is the point of digital transformation. [confirm]
- COMMITMENT_3 title: Skills that stay [confirm]
  - sentence: I build the capability of the teams who will run the system long after the engagement ends. [confirm]

#### HORIZON (3 future goals with target years)
- HORIZON_1 year:
  - goal:
- HORIZON_2 year:
  - goal:
- HORIZON_3 year:
  - goal:

- **AUDIENCE_STATEMENT** (who he builds for, 25 to 40 words): I build for public bodies, intergovernmental organisations and businesses that want digital ambition to become working systems, and for the citizens who depend on those systems every day. [confirm]
- **GUIDING_QUOTE** (optional, scripture, a mentor or his own words): The time for Nigeria's leaders to undertake decisive action is now. [confirm]
- **GUIDING_QUOTE_SOURCE**: Olabode Olanusi, Peoples Gazette, May 2025 [confirm]

---

## 5. Work [5]

- **WORK_INTRO** (40 to 60 words): I take on transformation work that has to survive contact with reality: digital roadmaps for public bodies, delivery and change programmes for organisations, and operations that need to run better. Through Sardeep Consulting I bring strategy, delivery and measurement together, because a plan only counts once it works. [confirm]

### Services, grouped into three pillars

His WhatsApp profile lists nine services. Grouped like this for the site (he approves the grouping):

| Pillar | Includes |
|---|---|
| Digital Transformation | Digital transformation, digital innovation, emerging technology, cybersecurity |
| Delivery & Change | Project management, change management |
| Operations & Supply Chain | Supply chain and operations management, procurement and brokerage, investment advisory |

- **PILLAR_1_DESCRIPTION** (one sentence on the outcome a client gets) [A]: A clear, costed roadmap from digital ambition to working systems, with the security and governance to keep them running. [confirm]
- **PILLAR_2_DESCRIPTION** [A]: Programmes delivered on time and on budget, with teams who understand the change and are ready to run it. [confirm]
- **PILLAR_3_DESCRIPTION** [A]: Leaner operations and supply chains that cut waste, lower cost and improve the service people receive. [confirm]
- **GROUPING_APPROVED** (yes or no) [1]:
- **INVESTMENT_ADVISORY_LABEL** [1]:
  - Hint: in Nigeria, offering investment advice generally requires SEC registration. Ask whether he is registered. If yes, keep "Investment advisory". If no, use "Strategic advisory" or remove it.

- **CATEGORIES** (2 to 5 project categories, separated by commas, for example Public Sector, Fintech, Supply Chain):

### Projects (3 to 6)
*One block per project. Status is completed, ongoing or planned. "status_updated" is the date the status was last true, as YYYY-MM-DD.*

#### PROJECT 1
- slug (short, lowercase, hyphens, for example ministry-digital-rollout):
- title:
- client or sector (write "Confidential" if it cannot be named):
- category:
- location:
- year:
- status:
- status_updated:
- role (his role on the project):
- summary (max 25 words):
- overview (60 to 120 words):
- challenge (60 to 120 words):
- approach (60 to 120 words):
- outcome (60 to 120 words, numbers where possible):
- stat_1 (value, label, for example 40%, faster approvals):
- stat_2:
- stat_3:
- external_url (optional):
- cover photo file:
- gallery photo files (4 to 6, separated by commas):

#### PROJECT 2
- slug:
- title:
- client or sector:
- category:
- location:
- year:
- status:
- status_updated:
- role:
- summary:
- overview:
- challenge:
- approach:
- outcome:
- stat_1:
- stat_2:
- stat_3:
- external_url:
- cover photo file:
- gallery photo files:

#### PROJECT 3
- slug:
- title:
- client or sector:
- category:
- location:
- year:
- status:
- status_updated:
- role:
- summary:
- overview:
- challenge:
- approach:
- outcome:
- stat_1:
- stat_2:
- stat_3:
- external_url:
- cover photo file:
- gallery photo files:

*Copy the block for projects 4 to 6 if needed.*

---

## 6. Proof [5][6]

### STATS (3 to 4 headline numbers)
| # | Value (number only) | Prefix or suffix (for example + or %) | Label |
|---|---|---|---|
| 1 | 10 | + | Years of international experience [confirm] |
| 2 | 2 |  | Continents worked across: Africa and North America [confirm] |
| 3 | 3 |  | National newspapers carrying my bylines [confirm] |
| 4 | 2 |  | Professional fellowships: APM and IMC [confirm] |

### TESTIMONIALS (at least 2, ideally 3) [6]
*Get written permission for each one. The site will not launch without it.*

#### TESTIMONIAL 1
- name:
- role:
- company:
- quote (25 to 60 words):
- photo file (square):
- linked project slug (optional):
- permission confirmed (yes or no):

#### TESTIMONIAL 2
- name:
- role:
- company:
- quote:
- photo file:
- linked project slug:
- permission confirmed:

#### TESTIMONIAL 3
- name:
- role:
- company:
- quote:
- photo file:
- linked project slug:
- permission confirmed:

### LOGOS (clients or partners he has permission to show) [4]
| # | Name | Logo file (in /public/logos/) | Link |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |

### PRESS_ITEMS (articles, interviews, op-eds)
| # | Outlet | Headline | Date (YYYY-MM-DD) | Link |
|---|---|---|---|---|
| 1 | Peoples Gazette | Confronting challenges in Nigeria's digital economy | 2025-05-04 | https://gazettengr.com/olabode-olanusi-confronting-challenges-in-nigerias-digital-economy/ |
| 2 | BusinessDay | Catalysing Nigeria's Digital Transformation: Developing a Roadmap | 2025-05-01 | https://businessday.ng/news/article/catalysing-nigerias-digital-transformation-developing-a-roadmap/ |
| 3 | Blueprint | Catalysing Nigeria's digital transformation: Developing a roadmap | 2025-04-08 | https://blueprint.ng/catalysing-nigerias-digital-transformation-developing-a-roadmap/ |

- Hint: all three carry his byline. BusinessDay and Blueprint ran the same piece, so the site could show it once with "Also published in Blueprint". Ask whether he has written anywhere else.

### TALKS (speaking engagements)
| # | Event | Talk title | Date | City | Link | Photo file |
|---|---|---|---|---|---|---|
| 1 | Drug Free Project school outreach, Kabusa Community Secondary School [confirm] | Choosing a Drug-Free Future | 2026-05-07 [confirm] | Abuja | https://www.flashinfong.com/drug-free-project-leads-major-abuja-school-outreach-urges-youth-to-reject-substance-abuse/ | |

### AWARDS
| # | Award | Issuer | Year |
|---|---|---|---|
| 1 | HMI/MMA Honor Scholarship [confirm] | Material Handling Education Foundation | 2016 |
| 2 | Fellowship [confirm] | Association for Project Management (APM) | |
| 3 | Fellowship [confirm] | Institute of Management Consultants (IMC) | |

### BOARDS_ROLES (boards, committees, associations)
| # | Organisation | Role | Years |
|---|---|---|---|
| 1 | Drug Free Project | Member, Board of Trustees [confirm] | 2025 to present [confirm] |
| 2 | Drug Free Project | Deputy Chief Impact Officer and Head of Digital Transformation [confirm] | 2025 to present [confirm] |

### COMMUNITY (initiatives, mentoring, giving back)
#### COMMUNITY 1
- initiative: Drug Free Project [confirm]
- paragraph (40 to 80 words): The Drug Free Project works to prevent drug and substance abuse among young Nigerians through school outreach, community sensitisation and advocacy. As a trustee and its head of digital transformation, I help it reach more students, measure what changes and carry one message into every classroom: you do not need drugs to belong. [confirm]
- photo file:

#### COMMUNITY 2
- initiative:
- paragraph:
- photo file:

- **IMPACT_LEAD** (40 to 60 words introducing the Impact page) [A]: The work I am proudest of is not billed. I serve on the board of the Drug Free Project, taking prevention into schools and communities, and I write in national newspapers so that the case for better public systems is argued in the open, where citizens can hold it to account. [confirm]

*If he has no talks, awards or boards yet, say so here and the Impact page will be switched off (Section 11).*

---

## 7. Contact [7]

- **EMAIL_PUBLIC**: bode@elizbod.com
  - Hint: this is on the Elizbod domain. If the site centres on Sardeep or on him personally, consider an address on the new site's domain (for example hello@yourdomain.com).
- **PHONE_DISPLAY**: +234 805 458 2781
- **WHATSAPP_INTL** (digits only, country code first): 2348054582781
- **WHATSAPP_PREFILL** (the message visitors start with): Hello Bode, I found you through your website and I'd like to talk about
- **OFFICE_ADDRESS**: None. He consults virtually.
- **MAPS_URL**: None
- **RESPONSE_TIME** (for example within 24 hours): within one working day [confirm]
- **CONTACT_HEADLINE** (max 8 words) [A]: Tell me what needs to work better. [confirm]
- **CONTACT_LEAD** (25 to 40 words) [A]: Leaders in government, intergovernmental organisations and business get in touch when a system, programme or operation needs to deliver. Send a short note and I will reply personally with the next step. [confirm]

### OFFICE_HOURS (Lagos time, or write "closed")
- Monday: 09:00 to 18:00 [confirm]
- Tuesday: 09:00 to 18:00 [confirm]
- Wednesday: 09:00 to 18:00 [confirm]
- Thursday: 09:00 to 18:00 [confirm]
- Friday: 09:00 to 18:00 [confirm]
- Saturday: closed [confirm]
- Sunday: closed [confirm]
  - Hint: taken from the hours on sardeep.com.

### SOCIALS (full links; leave blank to hide)
- linkedin: https://www.linkedin.com/in/olabodeolanusi [confirm]
- facebook (his page is "Sardeep Consulting Limited", paste the full link):
- instagram:
- x: https://x.com/olabode_olanusi [confirm]
- youtube:
- tiktok:

### ENQUIRY_TYPES (4 to 6 options for the contact form)
- 1: Digital transformation
- 2: Project and change management
- 3: Operations and supply chain
- 4: Speaking or media
- 5:
- 6:

### FAQS (5)
*Answers 30 to 70 words. Good topics: how engagements work, pricing approach, remote work, timelines, industries served.*

- FAQ_1 question: Who do you work with? [confirm]
  - answer: Government ministries and agencies, intergovernmental organisations, corporations and social enterprises. If you are responsible for a system that people depend on and it is not working as well as it should, we should talk. [confirm]
- FAQ_2 question: Do you work outside Nigeria? [confirm]
  - answer: Yes. I have delivered work across Sub-Saharan Africa and in the United States, and most engagements combine remote work with time on site when the work needs it. [confirm]
- FAQ_3 question: What does a first conversation look like? [confirm]
  - answer: A short call, usually thirty minutes, to understand the problem, the people involved and what success would look like. If I am not the right fit, I will tell you plainly and point you to someone who is. [confirm]
- FAQ_4 question: How do engagements usually run? [confirm]
  - answer: Most start with a diagnostic that ends in a clear roadmap, then move into delivery with agreed milestones and measures. Some clients keep me on afterwards in an advisory role while their own teams run the system. [confirm]
- FAQ_5 question: Can I book you to speak or write? [confirm]
  - answer: Yes. I speak on digital transformation, public sector reform and youth empowerment, and I write regularly for national newspapers. Choose "Speaking or media" in the form with the date, audience and format. [confirm]

---

## 8. Press kit [2][A]

#### BIO_SHORT
*50 words, third person.*

Answer:
Olabode Olanusi is the founder and chief executive of Sardeep Consulting Limited and a digital transformation strategist. With over a decade of experience across Sub-Saharan Africa and the United States, he helps governments, corporations and social enterprises turn digital ambition into working systems. [confirm]


#### BIO_LONG
*150 to 200 words, third person.*

Answer:
Olabode Olanusi is the founder and chief executive of Sardeep Consulting Limited, a multidisciplinary consulting firm working with governments, corporations and social enterprises. A digital transformation strategist, he brings over a decade of international experience across Sub-Saharan Africa and the United States, and experience across the private, public and intergovernmental sectors.

He began his career with the International Organization for Migration, working in operations and in monitoring and evaluation on multimillion-dollar projects. In the United States he worked to improve operational efficiency at Walmart Inc. He went on to serve as Chief Operating Officer of Elizbod Global Resources Limited and to advise on digital transformation as a consultant with Pillarworld Securitas.

Olanusi holds a Master of Management in Digital Business from Wits Business School, a Master of Science in Operations Management from the University of Arkansas and a BSc in Psychology from Obafemi Awolowo University. He is a Project Management Professional, a PMI Agile Certified Practitioner, and a Fellow of the Association for Project Management and of the Institute of Management Consultants. His writing on Nigeria's digital economy has appeared in BusinessDay, Blueprint and Peoples Gazette, and he serves on the board of trustees of the Drug Free Project. [confirm]


- **MEDIA_CONTACT_NAME**: Olabode Olanusi [confirm]
- **MEDIA_CONTACT_EMAIL**: bode@elizbod.com [confirm]
- **HEADSHOTS_ZIP** (put a zip of 3 headshots at /public/press/headshots.zip; write "done" when added):

---

## 9. Site and brand [4][8][A]

- **DOMAIN** (for example bodeolanusi.com) [8]:
  - Hint: a personal-name domain works best for a site that spans both Sardeep and Elizbod.
- **CANONICAL_HOST** (apex is recommended, meaning yourdomain.com without www):
- **THEME_PRESET** (ink-bone, midnight-brass or forest-linen):
  - Hint: midnight-brass suits a strategist and consultant. Show him both and let him pick.
- **BRAND_ACCENT** (optional brand colour as a hex code, for example #1F5A43):
- **LOGO_SVG** (file in /public/logos/, or leave blank to use the monogram) [4]:
- **META_DESCRIPTION** (150 to 160 characters, for Google) [A]: Olabode Olanusi is a digital transformation strategist and founder of Sardeep Consulting, helping Nigerian institutions turn digital ambition into results. [confirm]
- **OG_TAGLINE** (max 10 words, for link previews on WhatsApp and LinkedIn) [A]: Digital ambition, turned into systems that work. [confirm]
- **AGENCY_CREDIT_URL** (Sulva Technology link for the footer credit) [A]:

---

## 10. Journal (optional) [A]

*Two short articles in his voice. If he does not want a journal, write "off" and it will be removed.*

- Hint: his 2025 op-eds could seed these two posts, each with a line crediting where it first appeared. Ask him to confirm he is free to republish them.

- **JOURNAL** (on or off):

#### POST_1
- slug:
- title:
- excerpt (max 30 words):
- date (YYYY-MM-DD):
- cover photo file:
- body (paste the article; use "## " for subheadings and "> " for quotes):


#### POST_2
- slug:
- title:
- excerpt:
- date:
- cover photo file:
- body:


---

## 11. Legal and switches

- **LEGAL_NAME** (who controls visitor data, usually the company) : Sardeep Consulting Limited [confirm]
- **DATA_PROTECTION_LAW**: Nigeria Data Protection Act 2023
- **PRIVACY_CONTACT_EMAIL**:
- **PRIVACY_EFFECTIVE_DATE** (YYYY-MM-DD, the launch date):

### Feature switches (on or off)
- preloader: on
- cursor: on
- grain: on
- journal:
- press:
- impact:
- agencyCredit: on

---

## 12. Photos [3]

Drop files into `/public/images/` with these exact names (JPG or WebP, largest size you have). Tick each one when added.

| Done | File name | Shape | Minimum size | What it should show |
|---|---|---|---|---|
| [x] | hero-portrait.jpg | Portrait 4:5 | 1600×2000 | Strong professional portrait, plain or office background |
| [x] | about-portrait.jpg | Portrait 3:4 | 1500×2000 | A second, warmer portrait |
| [ ] | statement-1.jpg (added), statement-2.jpg, statement-3.jpg | Landscape 3:2 | 600×400 | Small moments: at work, with a team, on a call |
| [ ] | chapter-1.jpg to chapter-4.jpg | Portrait 4:5 | 1200×1500 | One per life chapter (old photos are welcome) |
| [ ] | candid-01.jpg to candid-06.jpg | Mixed | 1600 long edge | Natural shots: speaking, meetings, travel |
| [ ] | milestone-01.jpg to milestone-08.jpg | Landscape 3:2 | 1200×800 | One per milestone |
| [ ] | hobby-01.jpg to hobby-03.jpg | Square | 1000×1000 | Off-the-clock life |
| [ ] | project-1-cover.jpg (and 2, 3...) | Wide 16:9 | 2400×1350 | Project hero image |
| [ ] | project-1-gallery-01.jpg ... | Mixed | 1800 long edge | Project detail shots |
| [ ] | testimonial-01.jpg to testimonial-03.jpg | Square | 400×400 | Faces of the people quoted |
| [ ] | vision-hero.jpg | Wide 16:9 | 2400×1350 | Wide, atmospheric image that fits his vision |
| [ ] | community-01.jpg, community-02.jpg | Landscape 3:2 | 1600×1067 | Community work |
| [ ] | closing-scene-wide.jpg | Ultra-wide 21:9 | 2400×1029 | Closing scene on desktop |
| [ ] | closing-scene-tall.jpg | Portrait 4:5 | 1200×1500 | Closing scene on mobile |
| [ ] | press-headshot-01.jpg and 02.jpg (added), 03.jpg | Portrait 4:5 | 2000×2500 | High-resolution headshots for media |

**Alt text:** for each photo, write one line describing it below (for example "hero-portrait.jpg: Bode in a navy suit at his desk"). The builder uses these for accessibility and Google.

Alt text:
- hero-portrait.jpg: Olabode Olanusi smiling, in a dark suit and white shirt [confirm]
- about-portrait.jpg: black-and-white version of the same portrait [confirm]
- statement-1.jpg: Olabode Olanusi in a white shirt, arms crossed [confirm]
- press-headshot-01.jpg: Olabode Olanusi smiling, in a dark suit and white shirt [confirm]
- press-headshot-02.jpg: Olabode Olanusi, black-and-white headshot in a dark suit and white shirt [confirm]
- (add more lines as photos arrive)

Photo notes (agency, 3 December 2026): the hero, about, press and menu portraits now use the 1310×1638 founder photo from https://sardeep.com (his own company site). It is below the 1600×2000 minimum, so ask for the original file. statement-1.jpg is the small arms-crossed photo he sent. Earlier note: the client has sent a studio headshot (about 1000px, inside a black circular crop) and a small arms-crossed photo (215×168). Ask for the original uncropped files at 2000px or larger; the headshot can then fill hero-portrait.jpg, about-portrait.jpg and press-headshot-01.jpg, and the small photo can fill statement-1.jpg.

---

## How the builder applies this file

**For Claude, when asked to apply this file.** Do every step without stopping to ask questions.

1. **Read the whole file.** Ignore the "Research notes" section, every line that starts with "Hint", every line in italics, and every blank answer.
   **[confirm] markers:** apply those answers with the marker removed, list every one in your report under "Awaiting client confirmation", and make `launch-check` fail while any [confirm] remains in this file.
2. **Two answer formats.** A top-level field's value is the text after the colon on its line. A long-form field's value is everything between its `Answer:` line and the next heading. Sub-fields (`- name: value`) take the text after the first colon. Table rows map column by column.
3. **Replace placeholders.** For each answered key, replace the matching `{{KEY}}` or `{{KEY: guidance}}` in `/content`. Never touch placeholders whose answer is blank.
4. **Lists.** For collections (roles, principles, milestones, projects, testimonials, stats, FAQs and so on), replace the seeded placeholder entries with the answered ones. If fewer entries are answered than were seeded, remove the unused placeholder entries only once **at least one** real entry exists for that collection; otherwise leave the placeholders in place.
5. **Use his words.** Answers are final copy. Fix obvious typos and punctuation only. If an answer exceeds its word limit, keep it and list it in your report rather than cutting it.
6. **Ventures.** If `Person.ventures` does not exist yet, add `ventures: { name: string; url?: string; role: string; oneLiner: string; logo?: ImageRef }[]` to the content model, seed it from Section 2, add a "Ventures" section to the Work page above "What I do" (one row per venture: name in the display serif, role in mono, one-liner, link), and add a ventures row to the footer. Match the existing design system and motion rules.
7. **Service pillars.** Render SERVICES as the three pillars in Section 5, each showing its included items beneath the title. Use INVESTMENT_ADVISORY_LABEL in place of "investment advisory"; if that answer is blank, keep it as a placeholder and add a launch-check failure: "Confirm regulatory registration before publishing investment advisory".
8. **No office address.** If OFFICE_ADDRESS says none, hide the office block and the maps link and show the label "Consulting virtually" in that position.
9. **Photos.** For every file listed in Section 12 that exists in `/public/images/`, point its media key in `media.ts` to that file and use the alt text from Section 12. Leave missing ones on their placeholders.
10. **Switches.** Apply Section 11 to `content/flags.ts`.
11. **Verify.** Run `npm run lint`, `npm run typecheck`, `npm run build` and `npm run links`; fix anything you broke. Then run `npm run launch-check`.
12. **Report.** Reply with: keys applied (count), keys still blank (grouped by checklist number), answers over their word limit, photos still missing, and the launch-check result. Also update `PLACEHOLDERS.md` statuses to match.
