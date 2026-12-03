import type { PostBlock } from "@/content/types";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/motion/Reveal";

/** Renders a post's structured blocks at a readable measure (max 68ch). */
export function PostBody({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div className="mx-auto flex max-w-[68ch] flex-col gap-7 text-body">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p":
            return (
              <p key={i} className={i === 0 ? "text-lead" : undefined}>
                {block.text}
              </p>
            );
          case "h2":
            return (
              <h2 key={i} className="mt-8 font-display text-h3">
                {block.text}
              </h2>
            );
          case "quote":
            return (
              <Reveal key={i} as="figure" className="my-8 border-l border-accent pl-6 md:pl-10 xl:-mx-12">
                <blockquote className="font-display text-h2 italic">“{block.text}”</blockquote>
                {block.cite ? <figcaption className="label-mono mt-5 text-muted">{block.cite}</figcaption> : null}
              </Reveal>
            );
          case "image":
            return (
              <figure key={i} className="my-6 xl:-mx-40">
                <Media image={block.image} sizes="(min-width: 1024px) 60vw, 100vw" />
                {block.image.caption ? <figcaption className="label-mono mt-3 text-muted">{block.image.caption}</figcaption> : null}
              </figure>
            );
          case "list":
            return (
              <ul key={i} className="flex flex-col gap-3 border-y border-line py-6">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-4">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
        }
      })}
    </div>
  );
}
