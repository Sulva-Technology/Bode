import type { Venture } from "@/content/types";
import { externalHref } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";

/** The businesses connected through the person: one hairline row per venture. */
export function Ventures({ ventures }: { ventures: Venture[] }) {
  if (!ventures.length) return null;
  return (
    <section aria-labelledby="ventures-title" className="border-t border-line py-20 md:py-28">
      <Container>
        <Label className="mb-6">THE COMPANIES</Label>
        <RevealText as="h2" id="ventures-title" className="mb-12 font-display text-h2 md:mb-16">
          Ventures
        </RevealText>
        <Reveal as="ul" mode="stagger" className="border-t border-line">
          {ventures.map((venture) => {
            const href = externalHref(venture.url);
            return (
              <li key={venture.name} className="grid-site items-baseline gap-y-3 border-b border-line py-8 md:py-10">
                <div className="col-span-4 flex items-center gap-4 md:col-span-8 lg:col-span-5">
                  {venture.logo ? (
                    <span className="relative block h-10 w-24 shrink-0">
                      <Media image={venture.logo} fill fit="contain" sizes="6rem" />
                    </span>
                  ) : null}
                  <h3 className="font-display text-h3">{venture.name}</h3>
                </div>
                <p className="label-mono col-span-4 text-muted md:col-span-3 lg:col-span-2">{venture.role}</p>
                <p className="col-span-4 text-muted md:col-span-3 lg:col-span-4">{venture.oneLiner}</p>
                <div className="col-span-4 md:col-span-2 md:justify-self-end lg:col-span-1">
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label-mono inline-flex min-h-11 items-center gap-2 hover:text-accent"
                    >
                      Visit
                      <Icon name="arrow-up-right" size={16} />
                      <span className="sr-only"> {venture.name} (opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>
              </li>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
