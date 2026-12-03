import { story } from "@/content/story";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/motion/Reveal";
import { RevealImage } from "@/components/motion/RevealImage";
import { RevealText } from "@/components/motion/RevealText";

export function AboutHero() {
  return (
    <section data-hero className="pb-20 pt-[calc(var(--header-h)+4rem)] md:pb-28 lg:pt-[calc(var(--header-h)+6rem)]">
      <Container className="grid-site gap-y-12">
        <div className="col-span-4 flex flex-col md:col-span-8 lg:col-span-6 lg:justify-end">
          <Label className="mb-8 md:mb-12">THE FEATURE / A STORY IN FOUR CHAPTERS</Label>
          <RevealText as="h1" trigger="intro" className="font-display text-display-l">
            {story.aboutHeadline}
          </RevealText>
          <Reveal delay={0.4} className="mt-10">
            <p className="measure text-lead text-muted">{story.aboutLead}</p>
          </Reveal>
        </div>
        <div className="col-span-4 md:col-span-6 md:col-start-3 lg:col-span-5 lg:col-start-8">
          <RevealImage trigger="intro" delay={0.2} className="aspect-[3/4] w-full">
            <Media image={story.aboutPortrait} fill priority sizes="(min-width: 1024px) 38vw, (min-width: 768px) 75vw, 100vw" />
          </RevealImage>
        </div>
      </Container>
    </section>
  );
}
