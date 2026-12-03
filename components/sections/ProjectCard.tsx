import type { Project } from "@/content/types";
import { Label } from "@/components/ui/Label";
import { Media } from "@/components/ui/Media";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TransitionLink } from "@/components/layout/TransitionLink";

/** Work grid card: 4:3 cover, title, category, location, year and status. */
export function ProjectCard({ project, headingLevel = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <TransitionLink href={`/work/${project.slug}`} data-cursor="View" className="group block">
      <span className="relative block aspect-[4/3] w-full overflow-hidden bg-bg-raised">
        <Media
          image={project.cover}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="transition-transform duration-700 ease-expo group-hover:scale-105"
        />
      </span>
      <span className="mt-5 flex items-start justify-between gap-4">
        <Heading className="font-display text-h3 transition-colors group-hover:text-accent">{project.title}</Heading>
        <span className="label-mono shrink-0 pt-2 text-muted">{String(project.year)}</span>
      </span>
      <span className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
        <Label as="span">{project.category}</Label>
        <span className="label-mono text-muted">{project.location}</span>
        <StatusBadge project={project} />
      </span>
    </TransitionLink>
  );
}
