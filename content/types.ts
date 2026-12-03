import type { MediaKey } from "./media";

/** A placeholder awaiting client content: a KEY in double curly braces, optionally with guidance. */
export type Ph = `{{${string}}}`;

export type ThemePreset = "ink-bone" | "midnight-brass" | "forest-linen";

export type { MediaKey };

export interface ImageRef {
  key: MediaKey;
  /** "" only when decorative is true. */
  alt: string;
  decorative?: boolean;
  caption?: string;
}

export interface SiteConfig {
  domain: string;
  canonicalHost: string;
  themePreset: ThemePreset;
  /** Optional hex that overrides --accent in every preset. */
  brandAccent?: string;
  /** Optional path to a supplied logo in /public, e.g. "/brand/logo.svg". Replaces the monogram. */
  logoSvg?: string;
  metaDescription: string;
  ogTagline: string;
  signaturePhrase: string;
  closingCtaHeadline: string;
  responseTime: string;
  agencyName: string;
  agencyCreditUrl: string;
  /** Art-directed closing-scene image: 21:9 on desktop, 4:5 on mobile. */
  closingScene: { desktop: ImageRef; mobile: ImageRef };
}

export type FlagKey = "preloader" | "cursor" | "grain" | "journal" | "press" | "impact" | "agencyCredit";

export interface Venture {
  name: string;
  url?: string;
  role: string;
  oneLiner: string;
  logo?: ImageRef;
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
  portrait: ImageRef;
  /** The businesses the person leads, shown on Work and in the footer. */
  ventures: Venture[];
}

export interface Chapter {
  numeral: "I" | "II" | "III" | "IV";
  title: string;
  body: string[];
  image: ImageRef;
}
export interface Principle {
  title: string;
  body: string;
}
export interface Milestone {
  year: number | Ph;
  title: string;
  line: string;
  image: ImageRef;
}
export interface Hobby {
  name: string;
  line: string;
  image: ImageRef;
}

export interface Story {
  /** Contains the tokens [img:1] [img:2] [img:3] where the inline photos sit. */
  introStatement: string;
  statementImages: [ImageRef, ImageRef, ImageRef];
  aboutHeadline: string;
  aboutLead: string;
  aboutPortrait: ImageRef;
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
  /** Optional supporting figure shown beside the problem statement. */
  problemFigure?: { value: number | Ph; prefix?: string; suffix?: string; label: string; source: string };
  commitments: { title: string; body: string }[];
  horizon: { year: number | Ph; goal: string }[];
  audienceStatement: string;
  guidingQuote?: { text: string; source: string };
  heroImage: ImageRef;
}

export interface Stat {
  value: number | Ph;
  prefix?: string;
  suffix?: string;
  label: string;
}

export type ProjectStatus = "completed" | "ongoing" | "planned";

export interface Project {
  slug: string;
  title: string;
  category: string;
  location: string;
  year: number | Ph;
  status: ProjectStatus;
  /** ISO date, e.g. "2026-09-01". */
  statusUpdated: string | Ph;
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

export interface Service {
  title: string;
  body: string;
  /** What the pillar includes, listed under its title. */
  items?: string[];
}

export interface WorkContent {
  intro: string;
  services: Service[];
  categories: string[];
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

export interface Logo {
  name: string;
  image: ImageRef;
  url?: string;
}

export interface PressItem {
  outlet: string;
  headline: string;
  date: string | Ph;
  url: string;
}
export interface Talk {
  event: string;
  title: string;
  date: string | Ph;
  city: string;
  url?: string;
  image?: ImageRef;
}
export interface Award {
  name: string;
  issuer: string;
  /** Optional: leave out for honours without a single year, such as fellowships. */
  year?: number | Ph;
}
export interface BoardRole {
  organisation: string;
  role: string;
  years: string;
}
export interface CommunityItem {
  initiative: string;
  body: string;
  image: ImageRef;
}

export interface Proof {
  stats: Stat[];
  logos: Logo[];
  testimonials: Testimonial[];
  impactLead: string;
  boardRoles: BoardRole[];
  talks: Talk[];
  awards: Award[];
  community: CommunityItem[];
}

export interface PressKit {
  items: PressItem[];
  headshots: ImageRef[];
  /** Path in /public to a zip of every headshot. */
  headshotsZip: string;
}

export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
export type SocialNetwork = "linkedin" | "instagram" | "x" | "youtube" | "tiktok" | "facebook";

export interface Contact {
  emailPublic: string;
  phoneDisplay: string;
  /** Digits only, country code first, e.g. 234XXXXXXXXXX. */
  whatsappIntl: string;
  whatsappPrefill: string;
  officeAddress?: string;
  mapsUrl?: string;
  /** 24-hour "HH:MM" in the person's timezone. Days that are absent are closed. */
  officeHours: Partial<Record<Weekday, { open: string; close: string }>>;
  socials: Partial<Record<SocialNetwork, string>>;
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

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string | Ph;
  cover: ImageRef;
  blocks: PostBlock[];
}

export interface Legal {
  legalName: string;
  dataProtectionLaw: string;
  privacyContactEmail: string;
  effectiveDate: string;
  retentionPeriod: string;
}

export interface NavItem {
  href: string;
  label: string;
  /** Short line used as the default description for the page. */
  description: string;
  preview: ImageRef;
  /** When set, the page only exists while this flag is on. */
  flag?: FlagKey;
}
