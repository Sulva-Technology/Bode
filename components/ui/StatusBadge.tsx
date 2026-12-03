import type { Project } from "@/content/types";
import { formatMonthYear, isPh, yearOf } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Tag } from "./Tag";

interface StatusBadgeProps {
  project: Pick<Project, "status" | "statusUpdated" | "year">;
  tone?: "default" | "on-image";
  className?: string;
}

export function statusText(project: StatusBadgeProps["project"]): string {
  if (project.status === "completed") {
    const year = isPh(project.year) ? yearOf(String(project.statusUpdated)) : String(project.year);
    return `Completed ${year}`;
  }
  if (project.status === "ongoing") return `Ongoing · updated ${formatMonthYear(String(project.statusUpdated))}`;
  return "Planned";
}

/** "Completed 2024", "Ongoing · updated Sep 2026" or "Planned". */
export function StatusBadge({ project, tone = "default", className }: StatusBadgeProps) {
  return (
    <Tag tone={tone} className={className}>
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-pill",
          project.status === "completed" && "bg-current opacity-60",
          project.status === "ongoing" && "bg-accent",
          project.status === "planned" && "border border-current",
          tone === "on-image" && project.status === "ongoing" && "bg-on-image",
        )}
      />
      {statusText(project)}
    </Tag>
  );
}
