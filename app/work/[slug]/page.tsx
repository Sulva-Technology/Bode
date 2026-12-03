import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { proof } from "@/content/proof";
import { breadcrumbJsonLd, projectJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { externalHref, formatMonthYear, isPh } from "@/lib/format";
import { getProject } from "@/lib/routes";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { Label } from "@/components/ui/Label";
import { Media } from "@/components/ui/Media";
import { statusText } from "@/components/ui/StatusBadge";
import { Counter } from "@/components/motion/Counter";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { ClosingScene } from "@/components/layout/ClosingScene";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { NextProject } from "@/components/sections/NextProject";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { Testimonials } from "@/components/sections/Testimonials";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({ title: project.title, description: project.summary, path: `/work/${project.slug}` });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const testimonial = project.testimonialId ? proof.testimonials.find((t) => t.id === project.testimonialId) : undefined;
  const visit = externalHref(project.externalUrl);

  const meta: { label: string; value: ReactNode }[] = [
    { label: "Role", value: project.role },
    { label: "Location", value: project.location },
    { label: "Year", value: String(project.year) },
    {
      label: "Status",
      value: (
        <>
          {statusText(project)}
          {project.status !== "ongoing" ? (
            <span className="mt-1 block text-small text-muted">Updated {formatMonthYear(String(project.statusUpdated))}</span>
          ) : null}
        </>
      ),
    },
  ];
  if (project.externalUrl) {
    meta.push({
      label: "Visit",
      value: visit ? (
        <a
          href={visit}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 underline decoration-line underline-offset-4 hover:text-accent"
        >
          {new URL(visit).host}
          <Icon name="arrow-up-right" size={16} />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        project.externalUrl
      ),
    });
  }

  const blocks = [
    { label: "The challenge", text: project.challenge },
    { label: "The approach", text: project.approach },
    { label: "The outcome", text: project.outcome },
  ];

  return (
    <>
      <JsonLd
        data={[
          projectJsonLd(project),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: project.title, path: `/work/${project.slug}` },
          ]),
        ]}
      />
      <ScrollProgress />

      <section
        data-hero
        data-header="light"
        data-surface="image"
        aria-labelledby="project-title"
        className="relative isolate flex h-[70svh] min-h-[28rem] items-end overflow-hidden text-on-image lg:h-svh"
      >
        <Parallax amount={-8} className="absolute inset-0 -z-10">
          <div className="absolute inset-0">
            <Media image={project.cover} fill priority sizes="100vw" />
          </div>
        </Parallax>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-scrim via-scrim/40 to-scrim/30" />
        <Container className="pb-10 md:pb-16">
          <Label className="mb-6 text-on-image-muted">SCENE / {project.category}</Label>
          <RevealText as="h1" id="project-title" trigger="intro" className="max-w-[18ch] font-display text-display-l">
            {project.title}
          </RevealText>
        </Container>
      </section>

      <Container>
        <dl className="grid grid-cols-2 border-b border-line md:grid-cols-3 lg:grid-cols-5">
          {meta.map((item, i) => (
            <div
              key={item.label}
              className={cn(
                "min-w-0 border-line py-6 pr-4 md:py-8",
                i % 2 === 1 && "border-l pl-4 md:border-l-0 md:pl-0",
                "md:[&:not(:nth-child(3n+1))]:border-l md:[&:not(:nth-child(3n+1))]:pl-6",
                "lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:pl-6",
                i >= 2 && "border-t md:border-t-0",
                i >= 3 && "md:border-t lg:border-t-0",
              )}
            >
              <dt className="label-mono mb-3 text-muted">{item.label}</dt>
              <dd className="text-body">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <section aria-label="The story" className="py-20 md:py-28 lg:py-36">
        <Container>
          <Reveal className="grid-site">
            <p className="col-span-4 font-display text-h2 md:col-span-8 lg:col-span-9">{project.overview}</p>
          </Reveal>
          <div className="mt-16 flex flex-col md:mt-24">
            {blocks.map((block) => (
              <Reveal key={block.label} className="grid-site gap-y-4 border-t border-line py-10 md:py-14">
                <h2 className="label-mono col-span-4 pt-1 text-muted md:col-span-2 lg:col-span-3">{block.label}</h2>
                <p className="measure col-span-4 text-lead md:col-span-6 lg:col-span-7 lg:col-start-5">{block.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {project.stats.length ? (
        <section aria-label="In numbers" className="border-t border-line py-16 md:py-24">
          <Container>
            <Label className="mb-10">IN NUMBERS</Label>
            <dl className={cn("grid grid-cols-1 gap-y-10 md:gap-8", project.stats.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
              {project.stats.map((stat, i) => (
                <div key={i} className="flex flex-col-reverse gap-3 md:border-l md:border-line md:pl-6 md:first:border-l-0 md:first:pl-0">
                  <dt className="label-mono text-muted">{stat.label}</dt>
                  <dd className={cn("font-display leading-none", isPh(stat.value) ? "text-h3" : "text-display-l")}>
                    <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      ) : null}

      <ProjectGallery images={project.gallery} title={project.title} />

      {testimonial ? <Testimonials items={[testimonial]} label="IN THEIR WORDS" title="What the client said" /> : null}

      {next && next.slug !== project.slug ? <NextProject project={next} /> : null}
      <ClosingScene />
    </>
  );
}
