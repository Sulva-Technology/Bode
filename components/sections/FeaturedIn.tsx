import { press } from "@/content/press";
import { flags } from "@/content/flags";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { RevealText } from "@/components/motion/RevealText";
import { PressRows } from "./PressRows";

/** SCENE 07 / Featured in. Only rendered when there are press items. */
export function FeaturedIn() {
  if (!press.items.length) return null;
  return (
    <Section label="SCENE 07 / Featured in" labelledBy="featured-title" rule>
      <RevealText as="h2" id="featured-title" className="mb-12 font-display text-h2 md:mb-16">
        Featured in
      </RevealText>
      <PressRows items={press.items} />
      {flags.press ? (
        <div className="mt-12 flex justify-end">
          <Button href="/press" variant="text" icon="arrow-right">
            Press kit
          </Button>
        </div>
      ) : null}
    </Section>
  );
}
