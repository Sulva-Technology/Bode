import * as z from "zod/mini";
import { contact } from "@/content/contact";

export const CONTACT_METHODS = [
  { value: "whatsapp", label: "WhatsApp" },
  { value: "email", label: "Email" },
  { value: "call", label: "Call" },
] as const;

export const MESSAGE_MIN = 20;

/** Mirrors the contact form. Used by the form for inline errors and by /api/contact. */
export const contactSchema = z.object({
  name: z
    .string("Enter your full name.")
    .check(z.trim(), z.minLength(2, "Enter your full name."), z.maxLength(120, "Keep your name under 120 characters.")),
  email: z
    .string("Enter an email address like name@company.com.")
    .check(z.trim(), z.email("Enter an email address like name@company.com."), z.maxLength(200)),
  phone: z.optional(
    z.string().check(
      z.trim(),
      z.maxLength(40, "Keep the number under 40 characters."),
      z.refine((v) => v === "" || /^[+\d][\d\s()-]{6,}$/.test(v), "Enter a phone number with digits only, e.g. +234 800 000 0000."),
    ),
  ),
  enquiryType: z
    .string("Choose what your enquiry is about.")
    .check(z.refine((v) => contact.enquiryTypes.includes(v), "Choose what your enquiry is about.")),
  message: z
    .string(`Tell me a little more: at least ${MESSAGE_MIN} characters.`)
    .check(
      z.trim(),
      z.minLength(MESSAGE_MIN, `Tell me a little more: at least ${MESSAGE_MIN} characters.`),
      z.maxLength(5000, "Keep your message under 5,000 characters."),
    ),
  preferredContact: z.enum(["whatsapp", "email", "call"], "Choose how you'd like me to reply."),
  consent: z.literal(true, "Please agree to the privacy policy so I can reply."),
  /** Honeypot: real visitors never see or fill this. */
  website: z.optional(z.string()),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = Exclude<keyof ContactInput, "website">;

type ParseResult = ReturnType<typeof contactSchema.safeParse>;

export function fieldErrors(result: ParseResult): Partial<Record<ContactField, string>> {
  if (result.success) return {};
  const errors: Partial<Record<ContactField, string>> = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as ContactField | undefined;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return errors;
}
