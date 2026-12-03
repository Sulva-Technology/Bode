import type { Metadata } from "next";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";

export const metadata: Metadata = {
  title: "Scene not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section data-hero aria-labelledby="not-found-title" className="relative isolate flex min-h-svh items-center overflow-hidden pb-16 pt-[calc(var(--header-h)+3rem)]">
      <p
        aria-hidden="true"
        className="text-outline pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 select-none text-center font-display text-[42vw] leading-none"
      >
        404
      </p>
      <Container>
        <Label className="mb-8">SCENE NOT FOUND</Label>
        <h1 id="not-found-title" className="max-w-[12ch] font-display text-display-xl italic">
          This scene was cut.
        </h1>
        <p className="mt-8 max-w-[40ch] text-lead text-muted">The page you&apos;re looking for didn&apos;t make the final edit.</p>
        <div className="mt-10 flex flex-col gap-3 md:flex-row">
          <Button href="/" icon="arrow-left" iconPosition="start">
            Back to the start
          </Button>
          <Button href="/work" variant="secondary" icon="arrow-right">
            See the work
          </Button>
        </div>
        <p className="label-mono mt-16 text-muted">{site.signaturePhrase}</p>
      </Container>
    </section>
  );
}
