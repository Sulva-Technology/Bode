import type { Metadata } from "next";
import { person } from "@/content/person";
import { site } from "@/content/site";
import { hasPh } from "./format";

/** The public origin from NEXT_PUBLIC_SITE_URL, falling back to localhost in development. */
export function siteOrigin(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  if (raw && !hasPh(raw)) {
    try {
      return new URL(raw);
    } catch {
      // An invalid value falls through to the canonical host or localhost.
    }
  }
  if (!hasPh(site.canonicalHost)) return new URL(`https://${site.canonicalHost}`);
  return new URL("http://localhost:3000");
}

/** Absolute URL on the canonical host, used for canonicals, sitemap, OG and JSON-LD. */
export function absoluteUrl(path = "/"): string {
  const origin = hasPh(site.canonicalHost) ? siteOrigin().origin : `https://${site.canonicalHost}`;
  return new URL(path, origin).toString();
}

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is instead of "{title} | {name}". */
  absoluteTitle?: boolean;
  noindex?: boolean;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
}

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noindex = false,
  type = "website",
  publishedTime,
}: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${person.fullName}`;
  const url = absoluteUrl(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: person.fullName,
      locale: "en_NG",
      type,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
  };
}
