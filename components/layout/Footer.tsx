import { contact } from "@/content/contact";
import { flags } from "@/content/flags";
import { person } from "@/content/person";
import { site } from "@/content/site";
import { enabledNav } from "@/lib/routes";
import { externalHref } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";
import { Label } from "@/components/ui/Label";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { BackToTop } from "./BackToTop";
import { CurrentYear } from "./CurrentYear";
import { FooterWordmark } from "./FooterWordmark";
import { TransitionLink } from "./TransitionLink";

const BUILD_YEAR = new Date().getFullYear();
const linkClasses = "inline-flex min-h-11 items-center hover:text-accent transition-colors";

export function Footer() {
  const agencyHref = externalHref(site.agencyCreditUrl);
  return (
    <footer className="relative border-t border-line pb-28 pt-16 lg:pt-24">
      <div className="container-site">
        <FooterWordmark first={person.firstName} last={person.lastName} />

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-t border-line pt-12 md:grid-cols-4 md:gap-x-8">
          <nav aria-label="Footer">
            <Label as="h2" className="mb-4">
              Pages
            </Label>
            <ul>
              {enabledNav.map((item) => (
                <li key={item.href}>
                  <TransitionLink href={item.href} className={linkClasses}>
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <Label as="h2" className="mb-4">
              Connect
            </Label>
            <SocialLinks className="flex-col gap-y-0" itemClassName={linkClasses} />
          </div>

          <div className="col-span-2 md:col-span-1">
            <Label as="h2" className="mb-4">
              Contact
            </Label>
            <ul className="text-small">
              <li>
                <a href={`mailto:${contact.emailPublic}`} className={`${linkClasses} break-all`}>
                  {contact.emailPublic}
                </a>
              </li>
              <li>
                <a href={`tel:${contact.phoneDisplay.replace(/[^\d+]/g, "")}`} className={linkClasses}>
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={linkClasses}>
                  WhatsApp
                </a>
              </li>
              <li>
                {contact.officeAddress ? (
                  <address className="mt-2 not-italic text-muted">{contact.officeAddress}</address>
                ) : (
                  <p className="mt-2 text-muted">Consulting virtually</p>
                )}
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <Label as="h2" className="mb-4">
              Sign-off
            </Label>
            <p className="font-display text-h3 italic">{site.signaturePhrase}</p>
          </div>
        </div>

        {person.ventures.length ? (
          <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-baseline md:gap-10">
            <Label as="h2">Ventures</Label>
            <ul className="flex flex-col gap-x-10 gap-y-1 md:flex-row md:flex-wrap">
              {person.ventures.map((venture) => {
                const href = externalHref(venture.url);
                const inner = (
                  <>
                    <span className="font-display text-h3">{venture.name}</span>
                    <span className="label-mono text-muted">{venture.role}</span>
                  </>
                );
                return (
                  <li key={venture.name}>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className={`${linkClasses} gap-2`}>
                        {inner}
                      </a>
                    ) : (
                      <span className="inline-flex min-h-11 items-center gap-2">{inner}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-small text-muted md:flex-row md:items-center md:justify-between md:gap-8">
          <p>
            © <CurrentYear buildYear={BUILD_YEAR} /> {person.fullName}
          </p>
          <div className="flex flex-wrap items-center gap-x-8">
            <TransitionLink href="/privacy" className={linkClasses}>
              Privacy
            </TransitionLink>
            <BackToTop className={`${linkClasses} gap-2`} />
            {flags.agencyCredit ? (
              agencyHref ? (
                <a href={agencyHref} target="_blank" rel="noopener noreferrer" className={linkClasses}>
                  Site by {site.agencyName}
                </a>
              ) : (
                <span className="inline-flex min-h-11 items-center">Site by {site.agencyName}</span>
              )
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
