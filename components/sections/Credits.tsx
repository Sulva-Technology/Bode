import { person } from "@/content/person";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

export function creditRows(): { label: string; value: string }[] {
  return [
    { label: "Full name", value: person.fullName },
    { label: "Known as", value: person.knownAs },
    { label: "Title", value: person.title },
    { label: "Company", value: person.company.name },
    { label: "Based in", value: `${person.city}, ${person.country}` },
    ...person.credits,
  ];
}

/** Styled like film end credits: centred, label right-aligned in mono, value left-aligned in serif. */
export function Credits({ compact = false }: { compact?: boolean }) {
  const rows = creditRows();
  return (
    <section aria-labelledby="credits-title" className={cn("border-t border-line", compact ? "py-16" : "py-24 md:py-36")}>
      <div className="container-site">
        <Label as="h2" id="credits-title" className={cn("mb-12 text-center md:mb-16", compact && "text-left md:text-left")}>
          {compact ? "Quick facts" : "CREDITS"}
        </Label>
        <Reveal as="dl" mode="stagger" stagger={0.09} className={cn("mx-auto flex max-w-4xl flex-col", compact ? "gap-4" : "gap-6 md:gap-8")}>
          {rows.map((row) => (
            <div key={row.label} className="grid grid-cols-1 gap-1 text-center md:grid-cols-2 md:gap-8 md:text-left">
              <dt className="label-mono text-muted md:pt-[0.45em] md:text-right">{row.label}</dt>
              <dd className={cn("font-display", compact ? "text-h3" : "text-h3 md:text-[clamp(1.75rem,2.6vw,2.5rem)]")}>{row.value}</dd>
            </div>
          ))}
        </Reveal>
        {compact ? null : <p className="label-mono mt-16 text-center text-muted">FIN</p>}
      </div>
    </section>
  );
}
