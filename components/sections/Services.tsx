import type { Service } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/motion/Reveal";

/** What I do: hairline rows, title (with what it includes) on the left, one sentence on the right. No numbering. */
export function Services({ services }: { services: Service[] }) {
  if (!services.length) return null;
  return (
    <section aria-labelledby="services-title" className="border-t border-line py-20 md:py-28">
      <Container>
        <Label as="h2" id="services-title" className="mb-10 md:mb-14">
          What I do
        </Label>
        <Reveal as="ul" mode="stagger" className="border-t border-line">
          {services.map((service, i) => (
            <li key={i} className="grid-site gap-y-3 border-b border-line py-8 md:py-10">
              <div className="col-span-4 md:col-span-4 lg:col-span-5">
                <h3 className="font-display text-h3">{service.title}</h3>
                {service.items?.length ? (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.items.map((item) => (
                      <li key={item} className="label-mono rounded-pill border border-line px-3 py-1.5 text-muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <p className="col-span-4 text-muted md:col-span-4 lg:col-span-6 lg:col-start-7">{service.body}</p>
            </li>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
