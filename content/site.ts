import type { SiteConfig } from "./types";

export const site: SiteConfig = {
  domain: "{{DOMAIN}}",
  canonicalHost: "{{CANONICAL_HOST}}",
  // forest-linen is the default because ink-bone and midnight-brass sit too close to
  // olorunleke.com's cream, near-black and gold palette (see DESIGN_NOTES.md).
  themePreset: "forest-linen",
  brandAccent: undefined,
  logoSvg: undefined,
  metaDescription:
    "Olabode Olanusi is a digital transformation strategist and founder of SarDeep Consulting, helping Nigerian institutions turn digital ambition into results.",
  ogTagline: "Digital ambition, turned into systems that work.",
  signaturePhrase: "{{SIGNATURE_PHRASE: max 6 words}}",
  closingCtaHeadline: "{{CLOSING_CTA_HEADLINE: max 8 words}}",
  responseTime: "{{RESPONSE_TIME}}",
  agencyName: "Sulva Technology",
  agencyCreditUrl: "{{AGENCY_CREDIT_URL}}",
  closingScene: {
    desktop: { key: "closingSceneDesktop", alt: "", decorative: true },
    mobile: { key: "closingSceneMobile", alt: "", decorative: true },
  },
};
