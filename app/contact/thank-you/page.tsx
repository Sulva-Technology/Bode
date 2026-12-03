import type { Metadata } from "next";
import { person } from "@/content/person";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { TransitionLink } from "@/components/layout/TransitionLink";

export const metadata: Metadata = pageMetadata({
  title: "Message received",
  description: `Thank you for getting in touch with ${person.fullName}.`,
  path: "/contact/thank-you",
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <section data-hero aria-labelledby="thanks-title" className="flex min-h-svh items-center pb-20 pt-[calc(var(--header-h)+4rem)]">
      <Container>
        <Label className="mb-8 md:mb-12">THAT&apos;S A WRAP</Label>
        <RevealText as="h1" id="thanks-title" trigger="intro" className="font-display text-display-xl italic">
          Message received.
        </RevealText>
        <Reveal delay={0.3}>
          <p className="mt-10 max-w-[40ch] text-lead text-muted">
            {person.firstName} usually replies {site.responseTime}.
          </p>
          <div className="mt-10 flex flex-col gap-3 md:flex-row">
            <Button href={whatsappUrl()} external icon="whatsapp" iconPosition="start">
              Continue on WhatsApp
            </Button>
            <Button href="/" variant="secondary" icon="arrow-left" iconPosition="start">
              Back to home
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.5} className="mt-20 border-t border-line pt-8">
          <Label as="h2" className="mb-4">
            While you wait
          </Label>
          <ul className="flex flex-col gap-2 md:flex-row md:gap-10">
            <li>
              <TransitionLink href="/about" className="inline-flex min-h-11 items-center font-display text-h3 hover:text-accent">
                Read the story
              </TransitionLink>
            </li>
            <li>
              <TransitionLink href="/work" className="inline-flex min-h-11 items-center font-display text-h3 hover:text-accent">
                See the work
              </TransitionLink>
            </li>
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
