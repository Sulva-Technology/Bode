import { enabledPosts, getPost } from "@/lib/routes";
import { OG_SIZE, renderCoverOg, renderPageOg } from "@/lib/og";

export const alt = "Note";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return enabledPosts.map((post) => ({ slug: post.slug }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return renderPageOg({ title: "Notes", label: "DIRECTOR'S NOTES" });
  return renderCoverOg({ title: post.title, label: "DIRECTOR'S NOTES", image: post.cover });
}
