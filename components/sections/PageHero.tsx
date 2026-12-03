import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";

interface PageHeroProps {
  label: string;
  title: string;
  lead?: ReactNode;
  /** Extra content under the lead (buttons, meta). */
  children?: ReactNode;
  className?: string;
}

/** Text-led page opener: mono label, display title revealed line by line, lead paragraph. */
export function PageHero({ label, title, lead, children, className }: PageHeroProps) {
  return (
    <section data-hero className={cn("pb-16 pt-[calc(var(--header-h)+4rem)] md:pb-24 lg:pt-[calc(var(--header-h)+7rem)]", className)}>
      <Container>
        <Label className="mb-8 md:mb-12">{label}</Label>
        <RevealText as="h1" trigger="intro" className="max-w-[18ch] font-display text-display-l">
          {title}
        </RevealText>
        {lead ? (
          <Reveal delay={0.3} className="mt-10 grid-site md:mt-14">
            <div className="col-span-4 text-lead text-muted md:col-span-6 md:col-start-3 lg:col-span-6 lg:col-start-7">{lead}</div>
          </Reveal>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
