import type { Metadata } from "next";
import { person } from "@/content/person";
import { story } from "@/content/story";
import { personJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { ClosingScene } from "@/components/layout/ClosingScene";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { AboutHero } from "@/components/sections/AboutHero";
import { Chapters } from "@/components/sections/Chapters";
import { Credits } from "@/components/sections/Credits";
import { Gallery } from "@/components/sections/Gallery";
import { Manifesto } from "@/components/sections/Manifesto";
import { OffTheClock } from "@/components/sections/OffTheClock";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: person.bioShort,
  path: "/about",
  type: "profile",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <ScrollProgress />
      <AboutHero />
      <Chapters chapters={story.chapters} pullQuotes={story.pullQuotes} />
      <Credits />
      <Manifesto principles={story.principles} />
      <OffTheClock hobbies={story.hobbies} />
      <Gallery images={story.gallery} title={`${person.firstName}, off camera`} />
      <ClosingScene />
    </>
  );
}
