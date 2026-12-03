import { flags } from "@/content/flags";
import { navItems } from "@/content/nav";
import { posts } from "@/content/journal";
import { projects } from "@/content/projects";
import type { FlagKey, NavItem } from "@/content/types";
import { pad2 } from "./format";

export function isEnabled(flag: FlagKey | undefined): boolean {
  return flag ? flags[flag] : true;
}

export interface EnabledNavItem extends NavItem {
  /** Mono scene number, renumbered so disabled pages leave no gaps. */
  scene: string;
}

export const enabledNav: EnabledNavItem[] = navItems
  .filter((item) => isEnabled(item.flag))
  .map((item, index) => ({ ...item, scene: pad2(index + 1) }));

export const enabledPosts = flags.journal ? posts : [];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getPost(slug: string) {
  return enabledPosts.find((post) => post.slug === slug);
}

const EXTRA_LABELS: Record<string, string> = {
  "/privacy": "Privacy",
  "/contact/thank-you": "Thank you",
};

/** Path -> name shown on the page-transition curtain, for every route on the site. */
export function routeLabels(): Record<string, string> {
  const labels: Record<string, string> = { ...EXTRA_LABELS };
  for (const item of enabledNav) labels[item.href] = item.label;
  for (const project of projects) labels[`/work/${project.slug}`] = project.title;
  for (const post of enabledPosts) labels[`/journal/${post.slug}`] = post.title;
  return labels;
}
