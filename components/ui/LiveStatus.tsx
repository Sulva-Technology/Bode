"use client";

import { contact } from "@/content/contact";
import { person } from "@/content/person";
import { useMinute } from "@/lib/clock";
import { officeStatus, zonedNow } from "@/lib/hours";
import { cn } from "@/lib/cn";

interface LiveStatusProps {
  /** "clock": "14:05 in City · Open now". "status": "Open now" / "Closed. Opens Monday at 9am". */
  variant?: "clock" | "status";
  className?: string;
}

/** Live local time and open/closed status in the person's timezone, updated every minute. */
export function LiveStatus({ variant = "clock", className }: LiveStatusProps) {
  const now = useMinute();
  const zoned = now ? zonedNow(now, person.timezone) : null;
  const status = zoned ? officeStatus(contact.officeHours, zoned) : null;

  const dot = (
    <span
      aria-hidden="true"
      className={cn("inline-block size-2 rounded-pill", status?.isOpen ? "bg-current" : "border border-current")}
    />
  );

  if (variant === "status") {
    return (
      <p className={cn("flex items-center gap-2", className)}>
        {dot}
        <span>{status ? status.label : "Checking office hours"}</span>
      </p>
    );
  }

  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1", className)}>
      <span>
        <time suppressHydrationWarning>{zoned ? zoned.time : "--:--"}</time> in {person.city}
      </span>
      <span aria-hidden="true">·</span>
      <span className="flex items-center gap-2">
        {dot}
        {status ? status.short : "Office hours"}
      </span>
    </p>
  );
}
