import type { Hobby } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Media } from "@/components/ui/Media";
import { RevealImage } from "@/components/motion/RevealImage";
import { RevealText } from "@/components/motion/RevealText";

export function OffTheClock({ hobbies }: { hobbies: Hobby[] }) {
  if (!hobbies.length) return null;
  return (
    <section aria-labelledby="off-clock-title" className="border-t border-line py-20 md:py-28 lg:py-36">
      <Container>
        <Label className="mb-6">CUT TO</Label>
        <RevealText as="h2" id="off-clock-title" className="mb-12 font-display text-h2 md:mb-16">
          Off the clock
        </RevealText>
        <ul className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {hobbies.map((hobby, i) => (
            <li key={i}>
              <figure>
                <RevealImage delay={i * 0.1} className="aspect-square w-full">
                  <Media image={hobby.image} fill sizes="(min-width: 768px) 30vw, 100vw" />
                </RevealImage>
                <figcaption className="mt-5">
                  <span className="block font-display text-h3">{hobby.name}</span>
                  <span className="mt-2 block text-muted">{hobby.line}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
