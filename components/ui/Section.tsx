import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { Label } from "./Label";

interface SectionProps {
  id?: string;
  /** e.g. "SCENE 03 / The statement" */
  label?: string;
  /** Render the label as the section's h2 (for sections whose content has no heading of its own). */
  labelIsHeading?: boolean;
  labelledBy?: string;
  className?: string;
  containerClassName?: string;
  /** Draws a hairline rule above the section, like a printed programme. */
  rule?: boolean;
  /** Set to "light" when the section sits under a dark image and the header should turn light. */
  header?: "light" | "light-mobile";
  /** Skip the container (for full-bleed sections). */
  bleed?: boolean;
  children: ReactNode;
}

export function Section({
  id,
  label,
  labelIsHeading = false,
  labelledBy,
  className,
  containerClassName,
  rule = false,
  header,
  bleed = false,
  children,
}: SectionProps) {
  const inner = (
    <>
      {label ? (
        <Label
          as={labelIsHeading ? "h2" : "p"}
          id={labelIsHeading && id ? `${id}-label` : undefined}
          className="mb-10 md:mb-14"
        >
          {label}
        </Label>
      ) : null}
      {children}
    </>
  );
  return (
    <section
      id={id}
      aria-labelledby={labelledBy ?? (labelIsHeading && id ? `${id}-label` : undefined)}
      data-header={header}
      className={cn("relative py-20 md:py-28 lg:py-36", className)}
    >
      {bleed ? (
        inner
      ) : (
        <Container className={cn(rule && "border-t border-line pt-10 md:pt-14", containerClassName)}>{inner}</Container>
      )}
    </section>
  );
}
