import { contact } from "@/content/contact";

/** wa.me link with the default (or a custom) pre-filled message. */
export function whatsappUrl(message: string = contact.whatsappPrefill): string {
  const digits = contact.whatsappIntl.replace(/\D/g, "");
  const number = digits.length > 0 ? digits : contact.whatsappIntl;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Share link that lets anyone send a message (no recipient), e.g. to share a post. */
export function whatsappShareUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
