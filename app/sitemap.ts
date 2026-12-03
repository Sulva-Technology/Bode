import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { enabledNav, enabledPosts } from "@/lib/routes";
import { isoDate } from "@/lib/format";
import { absoluteUrl } from "@/lib/seo";

const BUILT = new Date();

function dated(value: string): Date {
  const iso = isoDate(value);
  return iso ? new Date(iso) : BUILT;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...enabledNav.map((item) => item.href), "/privacy"].map((path) => ({
    url: absoluteUrl(path),
    lastModified: BUILT,
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));
  const work = projects.map((project) => ({
    url: absoluteUrl(`/work/${project.slug}`),
    lastModified: dated(String(project.statusUpdated)),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  const notes = enabledPosts.map((post) => ({
    url: absoluteUrl(`/journal/${post.slug}`),
    lastModified: dated(String(post.date)),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [...pages, ...work, ...notes];
}
