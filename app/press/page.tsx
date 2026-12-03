import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { flags } from "@/content/flags";
import { media } from "@/content/media";
import { person } from "@/content/person";
import { press } from "@/content/press";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CopyButton } from "@/components/ui/CopyButton";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/motion/Reveal";
import { RevealImage } from "@/components/motion/RevealImage";
import { RevealText } from "@/components/motion/RevealText";
import { ClosingScene } from "@/components/layout/ClosingScene";
import { Credits } from "@/components/sections/Credits";
import { PageHero } from "@/components/sections/PageHero";
import { PressRows } from "@/components/sections/PressRows";

export const metadata: Metadata = pageMetadata({
  title: "Press & media",
  description: `Bios, headshots, quick facts and media contact for ${person.fullName}. Everything a journalist or event organiser needs, in one place.`,
  path: "/press",
});

function fileName(src: string): string {
  return src.split("/").pop() ?? "headshot";
}

export default function PressPage() {
  if (!flags.press) notFound();
  const bios = [
    { title: "Short bio", what: "short bio", text: person.bioShort },
    { title: "Long bio", what: "long bio", text: person.bioLong },
  ];
  return (
    <>
      <PageHero label="PRESS KIT" title="Press & media" lead={<p>Everything a journalist or event organiser needs, in one place.</p>} />

      {press.items.length ? (
        <section aria-labelledby="press-featured-title" className="border-t border-line py-20 md:py-28">
          <Container>
            <Label className="mb-6">COVERAGE</Label>
            <RevealText as="h2" id="press-featured-title" className="mb-12 font-display text-h2">
              Featured in
            </RevealText>
            <PressRows items={press.items} />
          </Container>
        </section>
      ) : null}

      <section aria-labelledby="bios-title" className="border-t border-line py-20 md:py-28">
        <Container>
          <Label className="mb-6">BIOGRAPHY</Label>
          <RevealText as="h2" id="bios-title" className="mb-12 font-display text-h2">
            Bios
          </RevealText>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
            {bios.map((bio, i) => (
              <Reveal key={bio.title} delay={i * 0.1} className={i === 0 ? "lg:col-span-5" : "lg:col-span-6 lg:col-start-7"}>
                <article className="flex h-full flex-col border-t border-line pt-6">
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <h3 className="label-mono">{bio.title}</h3>
                    <CopyButton text={bio.text} label="Copy bio" what={bio.what} />
                  </div>
                  <div className={i === 0 ? "font-display text-h3" : "measure flex flex-col gap-4 text-body text-muted"}>
                    {bio.text.split(/\n\n+/).map((paragraph, p) => (
                      <p key={p}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {press.headshots.length ? (
        <section aria-labelledby="headshots-title" className="border-t border-line py-20 md:py-28">
          <Container>
            <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <Label className="mb-6">STILLS</Label>
                <RevealText as="h2" id="headshots-title" className="font-display text-h2">
                  Headshots
                </RevealText>
              </div>
              <Button href={press.headshotsZip} download variant="secondary" icon="download">
                Download all
              </Button>
            </div>
            <ul className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
              {press.headshots.map((image, i) => {
                const src = media[image.key].src;
                return (
                  <li key={image.key}>
                    <RevealImage delay={i * 0.1} className="aspect-[4/5] w-full">
                      <Media image={image} fill sizes="(min-width: 768px) 30vw, 100vw" />
                    </RevealImage>
                    <a
                      href={src}
                      download={fileName(src)}
                      className="mt-4 inline-flex min-h-11 items-center gap-2 text-small font-medium underline decoration-line underline-offset-4 hover:decoration-accent"
                    >
                      <Icon name="download" size={16} />
                      Download
                      <span className="sr-only"> headshot {i + 1}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </Container>
        </section>
      ) : null}

      <Credits compact />

      <section aria-labelledby="media-contact-title" className="border-t border-line py-20 md:py-28">
        <Container className="grid-site gap-y-8">
          <div className="col-span-4 md:col-span-4 lg:col-span-6">
            <Label className="mb-6">MEDIA CONTACT</Label>
            <h2 id="media-contact-title" className="font-display text-h2">
              {person.mediaContact.name}
            </h2>
            <p className="mt-4 text-muted">For interviews, speaking requests and image permissions.</p>
          </div>
          <div className="col-span-4 flex flex-col gap-3 self-end md:col-span-4 md:flex-row lg:col-span-5 lg:col-start-8 lg:justify-end">
            <Button href={`mailto:${person.mediaContact.email}`} variant="primary" icon="mail" iconPosition="start">
              Email
            </Button>
            <Button
              href={whatsappUrl(`Hello, I'm a journalist and I'd like to talk to ${person.firstName} about `)}
              external
              variant="secondary"
              icon="whatsapp"
              iconPosition="start"
            >
              WhatsApp
            </Button>
          </div>
        </Container>
      </section>

      <ClosingScene />
    </>
  );
}
