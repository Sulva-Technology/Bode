import type { Principle } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";

/** WHAT I STAND ON: one principle per full-width row, very large type, no numbering. */
export function Manifesto({ principles }: { principles: Principle[] }) {
  if (!principles.length) return null;
  return (
    <section aria-labelledby="manifesto-title" className="border-t border-line py-20 md:py-28 lg:py-36">
      <Container>
        <Label as="h2" id="manifesto-title" className="mb-12 md:mb-16">
          WHAT I STAND ON
        </Label>
        <ul className="border-t border-line">
          {principles.map((principle, i) => (
            <li key={i} className="group grid-site gap-y-6 border-b border-line py-10 md:py-14">
              <div className="col-span-4 md:col-span-8 lg:col-span-7">
                <RevealText
                  as="h3"
                  className="font-display text-display-l transition-[transform,color] duration-500 ease-expo lg:group-hover:translate-x-4 lg:group-hover:text-accent"
                >
                  {principle.title}
                </RevealText>
              </div>
              <Reveal className="col-span-4 md:col-span-6 lg:col-span-4 lg:col-start-9 lg:self-end">
                <p className="text-lead text-muted">{principle.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
