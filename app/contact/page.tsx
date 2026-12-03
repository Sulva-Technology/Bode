import type { Metadata } from "next";
import { contact } from "@/content/contact";
import { person } from "@/content/person";
import { site } from "@/content/site";
import { externalHref, formatClock } from "@/lib/format";
import { dayName, WEEK_ORDER } from "@/lib/hours";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CopyButton } from "@/components/ui/CopyButton";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { LiveStatus } from "@/components/ui/LiveStatus";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: `Talk to ${person.fullName} on WhatsApp, by email or through the contact form.`,
  path: "/contact",
});

export default function ContactPage() {
  const maps = externalHref(contact.mapsUrl);
  const tel = contact.phoneDisplay.replace(/[^\d+]/g, "");
  return (
    <>
      <section data-hero aria-labelledby="contact-title" className="pb-20 pt-[calc(var(--header-h)+4rem)] md:pb-28 lg:pt-[calc(var(--header-h)+6rem)]">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Label className="mb-8 md:mb-12">THE CLOSING SCENE</Label>
            <RevealText as="h1" id="contact-title" trigger="intro" className="font-display text-display-l">
              {contact.contactHeadline}
            </RevealText>
            <Reveal delay={0.3}>
              <p className="measure mt-8 text-lead text-muted">{contact.contactLead}</p>
            </Reveal>

            <Reveal as="ol" mode="stagger" delay={0.4} className="mt-12 flex flex-col border-t border-line">
              <li className="border-b border-line py-8">
                <Label as="h2" className="mb-4">
                  01 / WhatsApp
                </Label>
                <Button href={whatsappUrl()} external icon="whatsapp" iconPosition="start" className="w-full md:w-auto">
                  Chat on WhatsApp
                </Button>
                <p className="label-mono mt-3 text-muted">{contact.phoneDisplay}</p>
              </li>
              <li className="border-b border-line py-6">
                <Label as="h2" className="mb-3">
                  02 / Email
                </Label>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${contact.emailPublic}`}
                    className="break-all font-display text-h3 underline decoration-line underline-offset-[0.2em] hover:decoration-accent"
                  >
                    {contact.emailPublic}
                  </a>
                  <CopyButton text={contact.emailPublic} label="Copy" what="email address" />
                </div>
              </li>
              <li className="border-b border-line py-6">
                <Label as="h2" className="mb-3">
                  03 / Phone
                </Label>
                <a href={`tel:${tel}`} className="inline-flex min-h-11 items-center gap-3 font-display text-h3 hover:text-accent">
                  <Icon name="phone" size={20} />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="border-b border-line py-6">
                <Label as="h2" className="mb-3">
                  04 / Office
                </Label>
                {contact.officeAddress ? (
                  <>
                    <address className="not-italic">{contact.officeAddress}</address>
                    {maps ? (
                      <a
                        href={maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex min-h-11 items-center gap-2 text-small font-medium underline decoration-line underline-offset-4 hover:decoration-accent"
                      >
                        <Icon name="pin" size={16} />
                        Open in Maps
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : null}
                  </>
                ) : (
                  <p className="inline-flex items-center gap-3 font-display text-h3">
                    <Icon name="pin" size={20} />
                    Consulting virtually
                  </p>
                )}
              </li>
              <li className="border-b border-line py-6">
                <Label as="h2" className="mb-3">
                  05 / Socials
                </Label>
                <SocialLinks withIcons />
              </li>
            </Reveal>

            <div className="mt-12">
              <Label as="h2" className="mb-4">
                Office hours
              </Label>
              <LiveStatus variant="status" className="mb-5 font-medium" />
              <table className="w-full text-small">
                <caption className="sr-only">
                  Office hours in {person.city} ({person.timezone})
                </caption>
                <tbody>
                  {WEEK_ORDER.map((day) => {
                    const slot = contact.officeHours[day];
                    return (
                      <tr key={day} className="border-b border-line">
                        <th scope="row" className="py-2 text-left font-normal">
                          {dayName(day)}
                        </th>
                        <td className="label-mono py-2 text-right text-muted">
                          {slot ? `${formatClock(slot.open)} to ${formatClock(slot.close)}` : "Closed"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <p className="mt-5 text-small text-muted">
                Times are Lagos time ({person.timezone}). I reply {site.responseTime}.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>

      {contact.faqs.length ? (
        <section aria-labelledby="faq-title" className="border-t border-line py-20 md:py-28">
          <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <Label className="mb-6">BEFORE YOU WRITE</Label>
              <h2 id="faq-title" className="font-display text-h2">
                Questions people ask
              </h2>
            </div>
            <Accordion items={contact.faqs} className="lg:col-span-7 lg:col-start-6" />
          </Container>
        </section>
      ) : null}
    </>
  );
}
