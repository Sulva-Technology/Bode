import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface LabelProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
}

/** Small mono uppercase label, like a film slate. */
export function Label({ as: Tag = "p", className, children, id }: LabelProps) {
  return (
    <Tag id={id} className={cn("label-mono text-muted", className)}>
      {children}
    </Tag>
  );
}
