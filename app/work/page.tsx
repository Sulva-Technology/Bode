import type { Metadata } from "next";
import { person } from "@/content/person";
import { projects, work } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { ClosingScene } from "@/components/layout/ClosingScene";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectBrowser } from "@/components/sections/ProjectBrowser";
import { Services } from "@/components/sections/Services";
import { Ventures } from "@/components/sections/Ventures";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description: `Ventures, services and selected projects from ${person.fullName}, ${person.title}.`,
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero label="THE FOOTAGE" title="Work" lead={<p>{work.intro}</p>} />
      <Ventures ventures={person.ventures} />
      <Services services={work.services} />
      <ProjectBrowser projects={projects} categories={work.categories} />
      <ClosingScene />
    </>
  );
}
