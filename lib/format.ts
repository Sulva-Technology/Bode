import type { Ph } from "@/content/types";

const PH_PATTERN = /^\{\{[^{}]+\}\}$/;

/** True when the whole value is a single placeholder such as "{{CITY}}". */
export function isPh(value: unknown): value is Ph {
  return typeof value === "string" && PH_PATTERN.test(value.trim());
}

/** True when the value still contains a placeholder anywhere inside it. */
export function hasPh(value: unknown): boolean {
  return typeof value === "string" && value.includes("{{");
}

/** An external URL that is safe to link to, or undefined while it is missing or a placeholder. */
export function externalHref(url: string | undefined): string | undefined {
  if (!url || hasPh(url)) return undefined;
  return /^(https?:|mailto:|tel:)/.test(url) ? url : undefined;
}

export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function parseIso(value: string): Date | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!match) return undefined;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return Number.isNaN(date.getTime()) ? undefined : date;
}

/** "2026-09-01" -> "1 September 2026". Placeholders pass through unchanged. */
export function formatDate(value: string): string {
  const date = parseIso(value);
  if (!date) return value;
  return `${date.getUTCDate()} ${MONTHS_LONG[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

/** "2026-09-01" -> "Sep 2026". */
export function formatMonthYear(value: string): string {
  const date = parseIso(value);
  if (!date) return value;
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

/** "2026-09-01" -> "01.09.26", used in mono date columns. */
export function formatShortDate(value: string): string {
  const date = parseIso(value);
  if (!date) return value;
  return `${pad2(date.getUTCDate())}.${pad2(date.getUTCMonth() + 1)}.${String(date.getUTCFullYear()).slice(2)}`;
}

/** ISO date for machines, or undefined while the value is a placeholder. */
export function isoDate(value: string): string | undefined {
  const date = parseIso(value);
  return date ? date.toISOString().slice(0, 10) : undefined;
}

export function yearOf(value: string): string {
  const date = parseIso(value);
  return date ? String(date.getUTCFullYear()) : value;
}

/** Minutes to read, at 220 words a minute, never less than one. */
export function readingTime(texts: string[]): number {
  const words = texts.join(" ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Initials for the monogram. Placeholder names fall back to "F" and "L". */
export function initials(firstName: string, lastName: string): string {
  const first = isPh(firstName) ? "F" : firstName.trim().charAt(0);
  const last = isPh(lastName) ? "L" : lastName.trim().charAt(0);
  return `${first}${last}`.toUpperCase();
}

/** "09:00" -> "9am", "13:30" -> "1:30pm". */
export function formatClock(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m ? `${hour}:${pad2(m)}${suffix}` : `${hour}${suffix}`;
}
