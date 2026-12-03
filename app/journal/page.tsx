import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { flags } from "@/content/flags";
import { person } from "@/content/person";
import { enabledPosts } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { ClosingScene } from "@/components/layout/ClosingScene";
import { PageHero } from "@/components/sections/PageHero";
import { PostRows } from "@/components/sections/PostRows";

export const metadata: Metadata = pageMetadata({
  title: "Notes",
  description: `Notes from ${person.fullName} on building, leading and the decisions behind the work.`,
  path: "/journal",
});

export default function JournalPage() {
  if (!flags.journal) notFound();
  const posts = [...enabledPosts].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  return (
    <>
      <PageHero
        label="DIRECTOR'S NOTES"
        title="Notes"
        lead={<p>Short essays on building, leading and the decisions behind the work. Written by me, in my own words.</p>}
      />
      <section aria-label="All notes" className="pb-20 md:pb-28">
        <Container>
          <PostRows posts={posts} detailed />
        </Container>
      </section>
      <ClosingScene />
    </>
  );
}
