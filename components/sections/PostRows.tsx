import type { Post } from "@/content/types";
import { formatShortDate } from "@/lib/format";
import { postReadingTime } from "@/lib/posts";
import { Icon } from "@/components/ui/Icon";
import { CursorPreview } from "@/components/motion/CursorPreview";
import { TransitionLink } from "@/components/layout/TransitionLink";

interface PostRowsProps {
  posts: Post[];
  /** Larger rows with excerpts, for the journal index. */
  detailed?: boolean;
}

/** Journal posts as large rows: date, title, reading time (and excerpt on the index). */
export function PostRows({ posts, detailed = false }: PostRowsProps) {
  return (
    <CursorPreview images={posts.map((post) => post.cover)}>
      <ul className="border-t border-line">
        {posts.map((post, i) => (
          <li key={post.slug} data-preview-index={i}>
            <TransitionLink
              href={`/journal/${post.slug}`}
              data-cursor="Read"
              className="group grid grid-cols-1 gap-3 border-b border-line py-8 md:grid-cols-12 md:items-baseline md:gap-6 md:py-10"
            >
              <span className="label-mono text-muted md:col-span-2">
                <time dateTime={String(post.date)}>{formatShortDate(String(post.date))}</time>
              </span>
              <span className="md:col-span-8">
                <span className="block font-display text-h3 transition-transform duration-500 ease-expo lg:group-hover:translate-x-4">
                  {post.title}
                </span>
                {detailed ? <span className="measure mt-3 block text-muted">{post.excerpt}</span> : null}
              </span>
              <span className="label-mono flex items-center gap-3 text-muted md:col-span-2 md:justify-end">
                {postReadingTime(post)} min read
                <Icon name="arrow-right" size={16} className="transition-colors group-hover:text-accent" />
              </span>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </CursorPreview>
  );
}
