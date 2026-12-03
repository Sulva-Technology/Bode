import { projects } from "@/content/projects";
import { getProject } from "@/lib/routes";
import { OG_SIZE, renderCoverOg, renderPageOg } from "@/lib/og";

export const alt = "Project";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return renderPageOg({ title: "Work", label: "THE FOOTAGE" });
  return renderCoverOg({ title: project.title, label: `SCENE / ${project.category}`, image: project.cover });
}
