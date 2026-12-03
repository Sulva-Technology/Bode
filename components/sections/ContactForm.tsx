"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { contact } from "@/content/contact";
import { person } from "@/content/person";
import { site } from "@/content/site";
import { CONTACT_METHODS, contactSchema, fieldErrors, MESSAGE_MIN, type ContactField } from "@/lib/contact-schema";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Field, TextAreaField } from "@/components/ui/Field";
import { RadioGroup } from "@/components/ui/Radio";
import { Select } from "@/components/ui/Select";
import { useTransitionApi } from "@/components/layout/PageTransition";
import { TransitionLink } from "@/components/layout/TransitionLink";

type Status = "idle" | "sending" | "fallback" | "rate-limited";

interface Values {
  name: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
  preferredContact: string;
  consent: boolean;
  website: string;
}

const LABELS: Record<ContactField, string> = {
  name: "Full name",
  email: "Email",
  phone: "Phone / WhatsApp",
  enquiryType: "Enquiry type",
  message: "Message",
  preferredContact: "Preferred contact method",
  consent: "Privacy consent",
};

const FIELD_IDS: Record<ContactField, string> = {
  name: "contact-name",
  email: "contact-email",
  phone: "contact-phone",
  enquiryType: "contact-type",
  message: "contact-message",
  preferredContact: "contact-preferred-whatsapp",
  consent: "contact-consent",
};

/**
 * The contact form: visible labels, inline errors linked by aria-describedby, an
 * error summary that takes focus on a failed submit, and a WhatsApp fallback that
 * keeps the visitor's text if email cannot be sent. Never loses a lead silently.
 */
export function ContactForm() {
  const router = useRouter();
  const transition = useTransitionApi();
  const summaryRef = useRef<HTMLDivElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [showSummary, setShowSummary] = useState(false);
  const [values, setValues] = useState<Values>({
    name: "",
    email: "",
    phone: "",
    enquiryType: "",
    message: "",
    preferredContact: "whatsapp",
    consent: false,
    website: "",
  });

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    if (key in errors) {
      setErrors((current) => {
        const next = { ...current };
        delete next[key as ContactField];
        return next;
      });
    }
  }

  function validateField(key: ContactField) {
    const result = contactSchema.safeParse(values);
    const message = fieldErrors(result)[key];
    setErrors((current) => {
      const next = { ...current };
      if (message) next[key] = message;
      else delete next[key];
      return next;
    });
  }

  const whatsappFallback = whatsappUrl(
    `${contact.whatsappPrefill}${values.enquiryType ? `${values.enquiryType}. ` : ""}${values.message}`.trim(),
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = contactSchema.safeParse(values);
    if (!result.success) {
      setErrors(fieldErrors(result));
      setShowSummary(true);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setErrors({});
    setShowSummary(false);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (response.ok) {
        if (transition) transition.navigate("/contact/thank-you");
        else router.push("/contact/thank-you");
        return;
      }
      if (response.status === 422) {
        const data = (await response.json()) as { fields?: Partial<Record<ContactField, string>> };
        setErrors(data.fields ?? {});
        setShowSummary(true);
        setStatus("idle");
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }
      setStatus(response.status === 429 ? "rate-limited" : "fallback");
    } catch {
      setStatus("fallback");
    }
    requestAnimationFrame(() => fallbackRef.current?.focus());
  }

  const errorList = (Object.keys(errors) as ContactField[]).filter((key) => errors[key]);
  const length = values.message.trim().length;

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="form-title" className="flex flex-col gap-8">
      <h2 id="form-title" className="font-display text-h3">
        Send a message
      </h2>

      {showSummary && errorList.length ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby="error-summary-title"
          className="border border-accent p-5 outline-none focus-visible:outline-2"
        >
          <p id="error-summary-title" className="font-medium text-accent">
            {errorList.length === 1 ? "There is 1 problem with your message" : `There are ${errorList.length} problems with your message`}
          </p>
          <ul className="mt-3 flex flex-col gap-1 text-small">
            {errorList.map((key) => (
              <li key={key}>
                <a href={`#${FIELD_IDS[key]}`} className="underline underline-offset-4 hover:text-accent">
                  {LABELS[key]}: {errors[key]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {status === "fallback" || status === "rate-limited" ? (
        <div ref={fallbackRef} tabIndex={-1} role="alert" className="flex flex-col gap-4 bg-fg p-6 text-bg outline-none" data-surface="inverted">
          <p className="font-display text-h3">
            {status === "rate-limited"
              ? `That's a lot of messages in a short time. Reach ${person.firstName} instantly on WhatsApp instead.`
              : `Messages can't be sent right now. Reach ${person.firstName} instantly on WhatsApp.`}
          </p>
          <p className="text-small text-bg/75">Your message is still in the form below, and the WhatsApp chat opens with it filled in.</p>
          <div>
            <Button href={whatsappFallback} external variant="on-image-solid" icon="whatsapp" iconPosition="start">
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Field
          id={FIELD_IDS.name}
          name="name"
          label={LABELS.name}
          required
          autoComplete="name"
          value={values.name}
          error={errors.name}
          onChange={(e) => update("name", e.target.value)}
          onBlur={() => values.name && validateField("name")}
        />
        <Field
          id={FIELD_IDS.email}
          name="email"
          type="email"
          label={LABELS.email}
          required
          autoComplete="email"
          inputMode="email"
          value={values.email}
          error={errors.email}
          onChange={(e) => update("email", e.target.value)}
          onBlur={() => values.email && validateField("email")}
        />
        <Field
          id={FIELD_IDS.phone}
          name="phone"
          type="tel"
          label={LABELS.phone}
          autoComplete="tel"
          inputMode="tel"
          value={values.phone}
          error={errors.phone}
          onChange={(e) => update("phone", e.target.value)}
          onBlur={() => values.phone && validateField("phone")}
        />
        <Select
          id={FIELD_IDS.enquiryType}
          name="enquiryType"
          label={LABELS.enquiryType}
          required
          options={contact.enquiryTypes}
          placeholder="Choose one"
          value={values.enquiryType}
          error={errors.enquiryType}
          onChange={(e) => update("enquiryType", e.target.value)}
        />
      </div>

      <TextAreaField
        id={FIELD_IDS.message}
        name="message"
        label={LABELS.message}
        required
        rows={6}
        value={values.message}
        error={errors.message}
        hint={
          <span aria-live="polite">
            {length} character{length === 1 ? "" : "s"}
            {length < MESSAGE_MIN ? ` (minimum ${MESSAGE_MIN})` : ""}
          </span>
        }
        onChange={(e) => update("message", e.target.value)}
        onBlur={() => values.message && validateField("message")}
      />

      <RadioGroup
        name="contact-preferred"
        legend="How should I reply?"
        options={CONTACT_METHODS.map((m) => ({ value: m.value, label: m.label }))}
        value={values.preferredContact}
        onChange={(value) => update("preferredContact", value)}
      />

      <Checkbox
        id={FIELD_IDS.consent}
        name="consent"
        required
        checked={values.consent}
        error={errors.consent}
        onChange={(e) => update("consent", e.target.checked)}
      >
        I agree to my details being used to reply to this enquiry, as set out in the{" "}
        <TransitionLink href="/privacy" className="underline underline-offset-4 hover:text-accent">
          privacy policy
        </TransitionLink>
        .
      </Checkbox>

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-4 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
        <p className="text-small text-muted">I read every message myself and reply {site.responseTime}.</p>
        <Button type="submit" disabled={status === "sending"} icon={status === "sending" ? undefined : "arrow-right"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>
      </div>
      <p className="sr-only" aria-live="polite">
        {status === "sending" ? "Sending your message" : ""}
      </p>
    </form>
  );
}
