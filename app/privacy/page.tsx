import type { Metadata } from "next";
import type { ReactNode } from "react";
import { legal } from "@/content/legal";
import { person } from "@/content/person";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { RevealText } from "@/components/motion/RevealText";
import { ClosingScene } from "@/components/layout/ClosingScene";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description: `How the personal data you share through ${person.fullName}'s website is collected, used and protected.`,
  path: "/privacy",
});

const sections: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        This website belongs to {person.fullName}. The data controller responsible for your personal data is {legal.legalName}. In
        this policy, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean {legal.legalName}.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>When you send a message through the contact form, we collect:</p>
        <ul>
          <li>your full name and email address;</li>
          <li>your phone or WhatsApp number, if you choose to give it;</li>
          <li>the type of enquiry, your message and how you would like us to reply;</li>
          <li>your agreement to this policy, and the time you sent the message.</li>
        </ul>
        <p>
          We also use Vercel Web Analytics to count visits. It is cookieless: it does not set cookies, does not follow you across
          other websites and does not identify you personally. It records pages viewed, the referring site, your browser, device type
          and approximate country.
        </p>
        <p>If you message us on WhatsApp or by email, we receive what you send through those services.</p>
      </>
    ),
  },
  {
    id: "why",
    title: "Why we use it",
    body: (
      <ul>
        <li>to read and reply to your enquiry by the method you chose;</li>
        <li>to keep a record of our conversation so we can follow up properly;</li>
        <li>to understand which pages are useful, in aggregate, so we can improve the site;</li>
        <li>to protect the site from spam and abuse.</li>
      </ul>
    ),
  },
  {
    id: "legal-basis",
    title: "Our legal basis",
    body: (
      <p>
        Under the {legal.dataProtectionLaw}, we process contact form data on the basis of your consent, which you give by ticking the
        consent box, and our legitimate interest in replying to people who contact us. We process anonymous analytics on the basis of
        our legitimate interest in running a useful, secure website. You can withdraw your consent at any time by writing to us.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        We keep enquiries for up to {legal.retentionPeriod} after our last exchange, unless we start working together, in which case
        we keep what our contract and the law require. Aggregate analytics are kept by Vercel under its own retention policy and cannot
        be linked back to you.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>We do not sell your data. We share it only with the services that make this website work:</p>
        <ul>
          <li>
            <strong>Resend</strong>, which delivers contact form messages to our inbox by email;
          </li>
          <li>
            <strong>Vercel</strong>, which hosts the website and provides the cookieless analytics.
          </li>
        </ul>
        <p>
          These providers may process data outside Nigeria. Where they do, we rely on their contractual safeguards for international
          transfers. We may also disclose data where the law requires it.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the {legal.dataProtectionLaw} you have the right to:</p>
        <ul>
          <li>be told how your data is used, and get a copy of it;</li>
          <li>have inaccurate data corrected;</li>
          <li>have your data deleted, or its use restricted;</li>
          <li>object to processing, and withdraw consent at any time;</li>
          <li>receive your data in a portable format;</li>
          <li>complain to the Nigeria Data Protection Commission.</li>
        </ul>
        <p>We will answer any request within 30 days.</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        For anything about your data, write to{" "}
        <a href={`mailto:${legal.privacyContactEmail}`} className="underline underline-offset-4 hover:text-accent">
          {legal.privacyContactEmail}
        </a>
        .
      </p>
    ),
  },
  {
    id: "effective-date",
    title: "Effective date",
    body: (
      <p>
        This policy is effective from {legal.effectiveDate}. If we change it, we will update this page and the date above.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section data-hero className="pb-12 pt-[calc(var(--header-h)+4rem)] md:pb-16 lg:pt-[calc(var(--header-h)+6rem)]">
        <Container>
          <Label className="mb-8">THE SMALL PRINT</Label>
          <RevealText as="h1" trigger="intro" className="font-display text-display-l">
            Privacy policy
          </RevealText>
          <p className="label-mono mt-8 text-muted">Effective {legal.effectiveDate}</p>
        </Container>
      </section>
      <Container className="grid grid-cols-1 gap-12 border-t border-line pb-24 pt-12 lg:grid-cols-12 lg:gap-8 lg:pt-16">
        <nav aria-label="On this page" className="lg:col-span-3">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <Label as="h2" className="mb-4">
              On this page
            </Label>
            <ol className="flex flex-col text-small">
              {sections.map((section, i) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="flex min-h-10 items-center gap-3 hover:text-accent">
                    <span className="label-mono text-muted">{String(i + 1).padStart(2, "0")}</span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
        <div className="max-w-[72ch] lg:col-span-8 lg:col-start-5">
          {sections.map((section, i) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
              className="scroll-mt-[calc(var(--header-h)+1.5rem)] border-b border-line py-10 first:pt-0"
            >
              <h2 id={`${section.id}-title`} className="mb-5 font-display text-h3">
                <span className="label-mono mr-4 align-middle text-muted">{String(i + 1).padStart(2, "0")}</span>
                {section.title}
              </h2>
              <div className="flex flex-col gap-4 text-body [&_li]:flex [&_li]:gap-3 [&_li]:before:mt-[0.8em] [&_li]:before:h-px [&_li]:before:w-3 [&_li]:before:shrink-0 [&_li]:before:bg-accent [&_li]:before:content-[''] [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
                {section.body}
              </div>
            </section>
          ))}
        </div>
      </Container>
      <ClosingScene />
    </>
  );
}
