import Image from "next/image";
import { person } from "@/content/person";
import { site } from "@/content/site";
import { initials } from "@/lib/format";
import { cn } from "@/lib/cn";

interface MonogramProps {
  className?: string;
}

/** The client's initials in the display serif inside a thin square frame, or the supplied logo. */
export function Monogram({ className }: MonogramProps) {
  if (site.logoSvg) {
    return (
      <Image
        src={site.logoSvg}
        alt=""
        width={40}
        height={40}
        unoptimized
        className={cn("size-9 object-contain lg:size-10", className)}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-9 place-items-center border border-current font-display text-[1.05rem] leading-none tracking-tight lg:size-10 lg:text-[1.2rem]",
        className,
      )}
    >
      {initials(person.firstName, person.lastName)}
    </span>
  );
}
