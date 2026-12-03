import type { Contact, Weekday } from "@/content/types";
import { formatClock } from "./format";

const WEEKDAYS: Weekday[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const DAY_NAMES: Record<Weekday, string> = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
};

export const WEEK_ORDER: Weekday[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

export function dayName(day: Weekday): string {
  return DAY_NAMES[day];
}

export interface ZonedNow {
  day: Weekday;
  minutes: number;
  time: string;
}

/** The current weekday and minute of the day in an IANA timezone. */
export function zonedNow(date: Date, timeZone: string): ZonedNow {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = get("weekday").toLowerCase().slice(0, 3) as Weekday;
  const hour = Number(get("hour"));
  const minute = Number(get("minute"));
  return { day, minutes: hour * 60 + minute, time: `${get("hour")}:${get("minute")}` };
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export interface OfficeStatus {
  isOpen: boolean;
  /** "Open now" or "Closed. Opens Monday at 9am" */
  label: string;
  /** Short form for tight spaces: "Open now" or "Closed" */
  short: string;
}

export function officeStatus(hours: Contact["officeHours"], now: ZonedNow): OfficeStatus {
  const today = hours[now.day];
  if (today && now.minutes >= toMinutes(today.open) && now.minutes < toMinutes(today.close)) {
    return { isOpen: true, label: "Open now", short: "Open now" };
  }
  const startIndex = WEEKDAYS.indexOf(now.day);
  for (let offset = 0; offset < 8; offset += 1) {
    const day = WEEKDAYS[(startIndex + offset) % 7];
    const slot = hours[day];
    if (!slot) continue;
    if (offset === 0 && now.minutes >= toMinutes(slot.open)) continue;
    const when = offset === 0 ? "today" : offset === 1 ? "tomorrow" : DAY_NAMES[day];
    return { isOpen: false, label: `Closed. Opens ${when} at ${formatClock(slot.open)}`, short: "Closed" };
  }
  return { isOpen: false, label: "Closed", short: "Closed" };
}
