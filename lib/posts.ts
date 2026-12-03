import type { Post } from "@/content/types";
import { readingTime } from "./format";

export function postText(post: Post): string[] {
  return post.blocks.flatMap((block) => {
    if (block.type === "list") return block.items;
    if (block.type === "image") return [];
    return [block.text];
  });
}

/** Minutes to read a post, from its body blocks. */
export function postReadingTime(post: Post): number {
  return readingTime([post.title, ...postText(post)]);
}
