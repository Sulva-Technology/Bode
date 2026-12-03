import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { flags } from "@/content/flags";
import { person } from "@/content/person";
import { proof } from "@/content/proof";
import { pageMetadata } from "@/lib/seo";
import { externalHref, formatShortDate, hasPh } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Media } from "@/components/ui/Media";
import { CursorPreview } from "@/components/motion/CursorPreview";
import { Reveal } from "@/components/motion/Reveal";
import { RevealImage } from "@/components/motion/RevealImage";
import { RevealText } from "@/components/motion/RevealText";
import { ClosingScene } from "@/components/layout/ClosingScene";
import { Laurels } from "@/components/sections/Laurels";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = pageMetadata({
  title: "Leadership & impact",
  description: hasPh(proof.impactLead)
    ? `Leadership roles, speaking, recognition and community work from ${person.fullName}.`
    : proof.impactLead,
  path: "/impact",
});

export default function ImpactPage() {
  if (!flags.impact) notFound();
  const { boardRoles, talks, awards, community } = proof;
  return (
    <>
      <PageHero label="LAURELS" title="Leadership & impact" lead={<p>{proof.impactLead}</p>} />

      {boardRoles.length ? (
        <section aria-labelledby="roles-title" className="border-t border-line py-20 md:py-28">
          <Container>
            <Label className="mb-6">ROLES AND BOARDS</Label>
            <RevealText as="h2" id="roles-title" className="mb-12 font-display text-h2">
              Where I serve
            </RevealText>
            <Reveal>
              <table className="w-full table-fixed border-collapse text-left">
                <caption className="sr-only">Board seats and leadership roles</caption>
                <thead>
                  <tr className="border-b border-line">
                    <th scope="col" className="label-mono w-[45%] pb-4 font-medium text-muted">
                      Organisation
                    </th>
                    <th scope="col" className="label-mono w-[35%] pb-4 font-medium text-muted">
                      Role
                    </th>
                    <th scope="col" className="label-mono pb-4 text-right font-medium text-muted">
                      Years
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {boardRoles.map((role, i) => (
                    <tr key={i} className="border-b border-line align-top">
                      <th scope="row" className="py-6 pr-4 font-display text-h3 font-normal">
                        {role.organisation}
                      </th>
                      <td className="py-6 pr-4 pt-7">{role.role}</td>
                      <td className="label-mono py-6 pt-8 text-right text-muted">{role.years}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </Container>
        </section>
      ) : null}

      {talks.length ? (
        <section aria-labelledby="talks-title" className="border-t border-line py-20 md:py-28">
          <Container>
            <Label className="mb-6">ON STAGE</Label>
            <RevealText as="h2" id="talks-title" className="mb-12 font-display text-h2">
              Speaking
            </RevealText>
            <CursorPreview images={talks.map((talk) => talk.image)}>
              <ul className="border-t border-line">
                {talks.map((talk, i) => {
                  const href = externalHref(talk.url);
                  const body = (
                    <>
                      <span className="label-mono text-muted md:col-span-2">
                        <time dateTime={String(talk.date)}>{formatShortDate(String(talk.date))}</time>
                      </span>
                      <span className="label-mono md:col-span-3">{talk.event}</span>
                      <span className="font-display text-h3 transition-transform duration-500 ease-expo md:col-span-5 lg:group-hover:translate-x-4">
                        {talk.title}
                      </span>
                      <span className="label-mono flex items-center justify-between gap-3 text-muted md:col-span-2 md:justify-end">
                        {talk.city}
                        {href ? <Icon name="arrow-up-right" size={18} className="group-hover:text-accent" /> : null}
                      </span>
                    </>
                  );
                  const classes = "group grid grid-cols-1 gap-3 border-b border-line py-7 md:grid-cols-12 md:items-baseline md:gap-6";
                  return (
                    <li key={i} data-preview-index={i}>
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer" className={classes} data-cursor={talk.image ? "Play" : undefined}>
                          {body}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <div className={classes}>{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </CursorPreview>
          </Container>
        </section>
      ) : null}

      {awards.length ? (
        <section aria-labelledby="awards-title" className="border-t border-line py-20 md:py-28">
          <Container>
            <Label className="mb-6">THE LAURELS</Label>
            <RevealText as="h2" id="awards-title" className="mb-12 font-display text-h2 md:mb-16">
              Recognition
            </RevealText>
            <Laurels awards={awards} />
          </Container>
        </section>
      ) : null}

      {community.length ? (
        <section aria-labelledby="community-title" className="border-t border-line py-20 md:py-28 lg:py-36">
          <Container>
            <Label className="mb-6">BEYOND THE COMPANY</Label>
            <RevealText as="h2" id="community-title" className="mb-12 font-display text-h2 md:mb-20">
              Community
            </RevealText>
            <ul className="flex flex-col gap-20 md:gap-28">
              {community.map((item, i) => (
                <li key={i} className="grid-site items-center gap-y-8">
                  <div className={cn("col-span-4 md:col-span-4 lg:col-span-6", i % 2 === 1 && "md:order-last md:col-start-5 lg:col-start-7")}>
                    <RevealImage className="aspect-[3/2] w-full">
                      <Media image={item.image} fill sizes="(min-width: 768px) 50vw, 100vw" />
                    </RevealImage>
                  </div>
                  <Reveal className={cn("col-span-4 md:col-span-4 lg:col-span-5", i % 2 === 1 ? "lg:col-start-1" : "lg:col-start-8")}>
                    <h3 className="font-display text-h2">{item.initiative}</h3>
                    <p className="measure mt-6 text-muted">{item.body}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <ClosingScene />
    </>
  );
}
