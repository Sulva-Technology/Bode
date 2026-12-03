import { projects } from "@/content/projects";
import { pad2 } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { Media } from "@/components/ui/Media";
import { Section } from "@/components/ui/Section";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { RevealImage } from "@/components/motion/RevealImage";
import { RevealText } from "@/components/motion/RevealText";
import { StackingCards } from "@/components/motion/StackingCards";
import { TransitionLink } from "@/components/layout/TransitionLink";

/** SCENE 04 / Selected work: the first three projects as sticky stacking cards on desktop. */
export function SelectedWork() {
  const featured = projects.slice(0, 3);
  if (!featured.length) return null;
  return (
    <Section label="SCENE 04 / The footage" labelledBy="selected-work-title" rule>
      <div className="mb-12 flex items-end justify-between gap-6 md:mb-16">
        <RevealText as="h2" id="selected-work-title" className="font-display text-display-l">
          Selected work
        </RevealText>
        <p className="label-mono pb-2 text-muted" aria-label={`${featured.length} projects`}>
          ({pad2(featured.length)})
        </p>
      </div>

      <StackingCards className="flex flex-col gap-10 lg:gap-[12vh]">
        {featured.map((project, i) => (
          <article
            key={project.slug}
            data-stack-card
            aria-labelledby={`work-${project.slug}`}
            className="relative lg:sticky lg:top-[12vh]"
            style={{ zIndex: i + 1 }}
          >
            <div data-stack-inner className="relative grid-site origin-top gap-y-6 border-t border-line bg-bg pt-6 lg:min-h-[76vh] lg:pt-8">
              <TransitionLink
                href={`/work/${project.slug}`}
                tabIndex={-1}
                aria-hidden="true"
                data-cursor="View"
                className="group col-span-4 block md:col-span-8 lg:col-span-7"
              >
                <RevealImage className="aspect-[16/10] w-full lg:aspect-auto lg:h-[68vh]">
                  <Media
                    image={project.cover}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="transition-transform duration-700 ease-expo group-hover:scale-[1.03]"
                  />
                </RevealImage>
              </TransitionLink>
              <div className="col-span-4 flex flex-col md:col-span-8 lg:col-span-5 lg:py-2">
                <Label className="mb-4">{project.category}</Label>
                <h3 id={`work-${project.slug}`} className="font-display text-h2">
                  {project.title}
                </h3>
                <p className="label-mono mt-5 text-muted">
                  {project.location} · {String(project.year)}
                </p>
                <StatusBadge project={project} className="mt-5 self-start" />
                <p className="measure mt-6 text-muted">{project.summary}</p>
                <div className="mt-8 lg:mt-auto lg:pt-8">
                  <Button
                    href={`/work/${project.slug}`}
                    variant="secondary"
                    icon="arrow-right"
                    cursor="View"
                    ariaLabel={`View project: ${project.title}`}
                  >
                    View project
                  </Button>
                </div>
              </div>
              <div data-stack-shade aria-hidden="true" className="pointer-events-none absolute inset-0 bg-fg opacity-0" />
            </div>
          </article>
        ))}
      </StackingCards>

      <div className="mt-16 flex justify-end md:mt-24">
        <Button href="/work" variant="text" icon="arrow-right">
          All work
        </Button>
      </div>
    </Section>
  );
}
