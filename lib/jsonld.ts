import { contact } from "@/content/contact";
import { media } from "@/content/media";
import { person } from "@/content/person";
import type { Post, Project } from "@/content/types";
import { externalHref, isoDate } from "./format";
import { absoluteUrl } from "./seo";

function sameAs(): string[] {
  return Object.values(contact.socials).filter((url): url is string => Boolean(externalHref(url)));
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": absoluteUrl("/#person"),
    name: person.fullName,
    alternateName: person.knownAs,
    jobTitle: person.title,
    worksFor: { "@id": absoluteUrl("/#organization") },
    address: {
      "@type": "PostalAddress",
      addressLocality: person.city,
      addressCountry: person.country,
    },
    image: absoluteUrl(media[person.portrait.key].src),
    url: absoluteUrl("/"),
    sameAs: sameAs(),
  };
}

export function organizationJsonLd() {
  const url = externalHref(person.company.url);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: person.company.name,
    description: person.company.oneLiner,
    ...(url ? { url } : {}),
    founder: { "@id": absoluteUrl("/#person") },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleJsonLd(post: Post) {
  const published = isoDate(String(post.date));
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: absoluteUrl(media[post.cover.key].src),
    ...(published ? { datePublished: published, dateModified: published } : {}),
    author: { "@id": absoluteUrl("/#person"), "@type": "Person", name: person.fullName },
    publisher: { "@id": absoluteUrl("/#person") },
    mainEntityOfPage: absoluteUrl(`/journal/${post.slug}`),
  };
}

export function projectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    image: absoluteUrl(media[project.cover.key].src),
    creator: { "@id": absoluteUrl("/#person") },
    url: absoluteUrl(`/work/${project.slug}`),
  };
}
