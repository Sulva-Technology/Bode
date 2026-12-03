import { Resend } from "resend";
import { CONTACT_METHODS, contactSchema, fieldErrors, type ContactInput } from "@/lib/contact-schema";

/**
 * Basic in-memory rate limit: 5 submissions per IP per 10 minutes. Serverless
 * memory is per instance, so this is a speed bump, not a guarantee (see HANDOFF.md).
 */
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (times.every((time) => now - time >= WINDOW_MS)) hits.delete(key);
  }
  return recent.length > LIMIT;
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function rows(data: ContactInput): [string, string][] {
  const method = CONTACT_METHODS.find((m) => m.value === data.preferredContact)?.label ?? data.preferredContact;
  return [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone / WhatsApp", data.phone || "Not given"],
    ["Enquiry type", data.enquiryType],
    ["Preferred contact", method],
    ["Consent to privacy policy", "Yes"],
    ["Message", data.message],
  ];
}

const json = (body: unknown, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "invalid_json" }, 400);
  }

  if (body && typeof body === "object" && "website" in body && String((body as { website?: unknown }).website ?? "").trim()) {
    return json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return json({ error: "rate_limited", fallback: "whatsapp" }, 429);
  }

  const result = contactSchema.safeParse(body);
  if (!result.success) {
    return json({ error: "validation", fields: fieldErrors(result) }, 422);
  }
  const data = result.data;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return json({ error: "unavailable", fallback: "whatsapp" }, 503);
  }

  const list = rows(data);
  const subject = `New ${data.enquiryType} enquiry from ${data.name}`;
  const text = list.map(([label, value]) => `${label}:\n${value}`).join("\n\n");
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#141312">
<h1 style="font-size:20px;font-weight:600">${escapeHtml(subject)}</h1>
<table cellpadding="8" style="border-collapse:collapse">${list
    .map(
      ([label, value]) =>
        `<tr><th align="left" valign="top" style="border-bottom:1px solid #ddd;white-space:nowrap">${escapeHtml(label)}</th><td style="border-bottom:1px solid #ddd;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join("")}</table>
<p style="color:#666;font-size:13px">Sent from the contact form on the website. Reply to this email to answer ${escapeHtml(data.name)} directly.</p>
</div>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({ from, to, replyTo: data.email, subject, text, html });
    if (error) {
      console.error("Contact form: Resend rejected the email", error.name);
      return json({ error: "send_failed", fallback: "whatsapp" }, 503);
    }
  } catch (error) {
    console.error("Contact form: sending failed", error instanceof Error ? error.name : "unknown");
    return json({ error: "send_failed", fallback: "whatsapp" }, 503);
  }

  return json({ ok: true });
}
