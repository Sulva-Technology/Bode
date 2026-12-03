import type { Metadata } from "next";
import { person } from "@/content/person";
import { proof } from "@/content/proof";
import { site } from "@/content/site";
import { organizationJsonLd, personJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { ClosingScene } from "@/components/layout/ClosingScene";
import { FeaturedIn } from "@/components/sections/FeaturedIn";
import { HomeHero } from "@/components/sections/HomeHero";
import { JournalTeaser } from "@/components/sections/JournalTeaser";
import { Journey } from "@/components/sections/Journey";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Statement } from "@/components/sections/Statement";
import { Testimonials } from "@/components/sections/Testimonials";

export const metadata: Metadata = pageMetadata({
  title: `${person.fullName} | ${person.title}, ${person.company.name}`,
  absoluteTitle: true,
  description: site.metaDescription,
  path: "/",
  type: "profile",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={[personJsonLd(), organizationJsonLd()]} />
      <HomeHero />
      <ProofStrip />
      <Statement />
      <SelectedWork />
      <Journey />
      <Testimonials items={proof.testimonials} />
      <FeaturedIn />
      <JournalTeaser />
      <ClosingScene />
    </>
  );
}
