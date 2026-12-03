import type { Metadata } from "next";
import { vision } from "@/content/vision";
import { pageMetadata } from "@/lib/seo";
import { hasPh, isPh } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Media } from "@/components/ui/Media";
import { Counter } from "@/components/motion/Counter";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { ClosingScene } from "@/components/layout/ClosingScene";
import { Horizon } from "@/components/sections/Horizon";

export const metadata: Metadata = pageMetadata({
  title: "Vision",
  description: hasPh(vision.missionStatement) ? vision.visionStatement : vision.missionStatement,
  path: "/vision",
});

export default function VisionPage() {
  const { problemFigure, guidingQuote } = vision;
  return (
    <>
      <section
        data-hero
        data-header="light"
        data-surface="image"
        aria-labelledby="vision-title"
        className="relative isolate flex min-h-svh items-end overflow-hidden text-on-image"
      >
        <Parallax amount={-8} className="absolute inset-0 -z-10">
          <div className="absolute inset-0">
            <Media image={vision.heroImage} fill priority sizes="100vw" />
          </div>
        </Parallax>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-scrim via-scrim/60 to-scrim/30" />
        <Container className="pb-16 pt-[calc(var(--header-h)+4rem)] md:pb-24">
          <Label className="mb-8 text-on-image-muted">DIRECTOR&apos;S STATEMENT</Label>
          <RevealText as="h1" id="vision-title" trigger="intro" className="max-w-[20ch] font-display text-display-l">
            {vision.visionStatement}
          </RevealText>
        </Container>
      </section>

      <section aria-labelledby="mission-title" className="py-20 md:py-28 lg:py-36">
        <Container className="grid-site gap-y-6">
          <Label as="h2" id="mission-title" className="col-span-4 md:col-span-2 lg:col-span-3">
            The mission
          </Label>
          <Reveal className="col-span-4 md:col-span-6 lg:col-span-8 lg:col-start-5">
            <p className="font-display text-h2">{vision.missionStatement}</p>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="problem-title" className="border-t border-line py-20 md:py-28 lg:py-36">
        <Container className="grid-site gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <Label className="mb-6">THE PROBLEM</Label>
            <RevealText as="h2" id="problem-title" className="mb-8 font-display text-h2">
              Why this work matters
            </RevealText>
            <Reveal>
              <p className="measure text-body text-muted">{vision.problemStatement}</p>
            </Reveal>
          </div>
          {problemFigure ? (
            <Reveal className="col-span-4 self-end border-t border-line pt-8 md:col-span-6 lg:col-span-4 lg:col-start-9">
              <p className={cn("font-display leading-none", isPh(problemFigure.value) ? "text-h3" : "text-display-l")}>
                <Counter value={problemFigure.value} prefix={problemFigure.prefix} suffix={problemFigure.suffix} />
              </p>
              <p className="mt-4 text-body">{problemFigure.label}</p>
              <p className="label-mono mt-4 text-muted">Source: {problemFigure.source}</p>
            </Reveal>
          ) : null}
        </Container>
      </section>

      {vision.commitments.length ? (
        <section aria-labelledby="commitments-title" className="border-t border-line py-20 md:py-28">
          <Container>
            <Label className="mb-6">MY COMMITMENTS</Label>
            <h2 id="commitments-title" className="mb-12 font-display text-h2 md:mb-16">
              What I promise
            </h2>
            <Reveal as="ul" mode="stagger" stagger={0.12} className="grid grid-cols-1 border-y border-line md:grid-cols-3">
              {vision.commitments.map((commitment, i) => (
                <li
                  key={i}
                  className={cn(
                    "flex flex-col justify-between gap-12 py-10 md:min-h-[26rem] md:px-8 md:py-12",
                    i > 0 && "border-t border-line md:border-l md:border-t-0",
                    i === 0 && "md:pl-0",
                  )}
                >
                  <h3 className="font-display text-h3">{commitment.title}</h3>
                  <p className="text-muted">{commitment.body}</p>
                </li>
              ))}
            </Reveal>
          </Container>
        </section>
      ) : null}

      <Horizon goals={vision.horizon} />

      <section aria-labelledby="audience-title" className="border-t border-line py-20 md:py-28 lg:py-36">
        <Container>
          <Label as="h2" id="audience-title" className="mb-10">
            WHO I BUILD FOR
          </Label>
          <Reveal>
            <p className="max-w-[28ch] font-display text-h2 lg:text-[clamp(2.5rem,5vw,4.75rem)] lg:leading-[1]">
              {vision.audienceStatement}
            </p>
          </Reveal>
        </Container>
      </section>

      {guidingQuote && guidingQuote.text ? (
        <section aria-label="Guiding words" className="border-t border-line py-24 md:py-36">
          <Container>
            <figure className="mx-auto max-w-5xl text-center">
              <RevealText as="blockquote" className="font-display text-display-l italic">
                “{guidingQuote.text}”
              </RevealText>
              <figcaption className="label-mono mt-10 text-muted">{guidingQuote.source}</figcaption>
            </figure>
          </Container>
        </section>
      ) : null}

      <ClosingScene />
    </>
  );
}
