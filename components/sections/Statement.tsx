import { story } from "@/content/story";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ScrubStatement } from "@/components/motion/ScrubStatement";

/** SCENE 03 / The statement: words brighten as you scroll, with photos inside the sentence. */
export function Statement() {
  return (
    <Section id="statement" label="SCENE 03 / The statement" labelIsHeading rule>
      <ScrubStatement
        text={story.introStatement}
        images={story.statementImages}
        className="max-w-[22ch] text-h2 leading-[1.08] md:max-w-[24ch] lg:text-display-l lg:leading-[1]"
      />
      <div className="mt-12 md:mt-16">
        <Button href="/about" variant="text" icon="arrow-right">
          Read the full story
        </Button>
      </div>
    </Section>
  );
}
