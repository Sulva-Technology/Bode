import type { Project } from "@/content/types";
import { Label } from "@/components/ui/Label";
import { Media } from "@/components/ui/Media";
import { TransitionLink } from "@/components/layout/TransitionLink";

/** Full-width link to the next project; on desktop hover its cover reveals behind the title. */
export function NextProject({ project }: { project: Project }) {
  return (
    <section aria-label="Next project" className="border-t border-line">
      <TransitionLink
        href={`/work/${project.slug}`}
        data-cursor="View"
        className="group relative isolate block overflow-hidden py-24 md:py-32 lg:py-40"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 hidden transition-[clip-path] duration-700 ease-expo [clip-path:inset(100%_0%_0%_0%)] group-hover:[clip-path:inset(0%_0%_0%_0%)] lg:block"
        >
          <Media image={{ ...project.cover, alt: "", decorative: true }} fill sizes="100vw" />
          <span className="absolute inset-0 bg-scrim" />
        </span>
        <span className="container-site block transition-colors duration-500 lg:group-hover:text-on-image">
          <Label as="span" className="mb-6 block transition-colors lg:group-hover:text-on-image-muted">
            CUT TO / NEXT PROJECT
          </Label>
          <span className="flex items-end justify-between gap-6">
            <span className="block max-w-[16ch] font-display text-display-l">{project.title}</span>
            <span className="label-mono hidden shrink-0 pb-3 md:block">{project.category}</span>
          </span>
        </span>
      </TransitionLink>
    </section>
  );
}
