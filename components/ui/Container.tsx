import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ContainerProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** Max 1600px content width with the responsive side padding from the grid spec. */
export function Container({ as: Tag = "div", className, children }: ContainerProps) {
  return <Tag className={cn("container-site", className)}>{children}</Tag>;
}
