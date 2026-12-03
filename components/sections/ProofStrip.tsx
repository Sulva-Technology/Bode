import { proof } from "@/content/proof";
import { cn } from "@/lib/cn";
import { isPh } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Media } from "@/components/ui/Media";
import { Counter } from "@/components/motion/Counter";
import { Marquee } from "@/components/motion/Marquee";

/** SCENE 02 / Proof strip: large serif numerals with mono labels, then a slow marquee of logos. */
export function ProofStrip() {
  const { stats, logos } = proof;
  if (!stats.length && !logos.length) return null;
  return (
    <section aria-labelledby="proof-title" className="py-16 md:py-24">
      <Container>
        <Label as="h2" id="proof-title" className="mb-8 md:mb-12">
          SCENE 02 / The proof
        </Label>
        {stats.length ? (
          <dl className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                className={cn(
                  "flex min-w-0 flex-col-reverse justify-end gap-3 px-4 py-8 md:px-6 md:py-10 lg:py-12",
                  i % 2 === 1 && "border-l border-line",
                  i >= 2 && "border-t border-line lg:border-t-0",
                  i % 2 === 0 && "pl-0 md:pl-0",
                  i === 2 && "lg:border-l lg:pl-6",
                )}
              >
                <dt className="label-mono text-muted">{stat.label}</dt>
                <dd className={cn("font-display leading-none", isPh(stat.value) ? "text-h3" : "text-[clamp(2.75rem,6vw,5.5rem)]")}>
                  <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Container>
      {logos.length ? (
        <div className="mt-12 md:mt-16">
          <Marquee
            label="Clients, partners and media"
            duration={50}
            pauseOnHover
            itemClassName="px-6 md:px-10"
            items={logos.map((logo) => (
              <span key={logo.name} className="relative block h-10 w-32 opacity-70 grayscale md:h-12 md:w-40">
                <Media image={logo.image} fill fit="contain" sizes="10rem" />
              </span>
            ))}
          />
        </div>
      ) : null}
    </section>
  );
}
