import type { Post } from "./types";

export const posts: Post[] = [
  {
    slug: "note-one",
    title: "{{POST_1_TITLE: max 10 words}}",
    excerpt: "{{POST_1_EXCERPT: 20 to 30 words}}",
    date: "{{POST_1_DATE: ISO date}}",
    cover: { key: "post1Cover", alt: "{{POST_1_COVER_ALT}}" },
    blocks: [
      { type: "p", text: "{{POST_1_P1: 60 to 90 words, open with a specific moment, first person}}" },
      { type: "p", text: "{{POST_1_P2: 60 to 90 words, the problem that moment revealed}}" },
      { type: "h2", text: "{{POST_1_H2_1: max 8 words}}" },
      { type: "p", text: "{{POST_1_P3: 60 to 90 words, what you tried first and why it failed}}" },
      { type: "quote", text: "{{POST_1_QUOTE: max 25 words, the line readers should remember}}", cite: "{{POST_1_QUOTE_CITE}}" },
      { type: "p", text: "{{POST_1_P4: 60 to 90 words, what worked and the evidence}}" },
      { type: "image", image: { key: "post1Image01", alt: "{{POST_1_IMAGE_ALT}}", caption: "{{POST_1_IMAGE_CAPTION}}" } },
      { type: "h2", text: "{{POST_1_H2_2: max 8 words}}" },
      {
        type: "list",
        items: [
          "{{POST_1_LIST_1: one lesson, one sentence}}",
          "{{POST_1_LIST_2: one lesson, one sentence}}",
          "{{POST_1_LIST_3: one lesson, one sentence}}",
        ],
      },
      { type: "p", text: "{{POST_1_P5: 40 to 70 words, close with what the reader can do next}}" },
    ],
  },
  {
    slug: "note-two",
    title: "{{POST_2_TITLE: max 10 words}}",
    excerpt: "{{POST_2_EXCERPT: 20 to 30 words}}",
    date: "{{POST_2_DATE: ISO date}}",
    cover: { key: "post2Cover", alt: "{{POST_2_COVER_ALT}}" },
    blocks: [
      { type: "p", text: "{{POST_2_P1: 60 to 90 words, a decision you made and the stakes}}" },
      { type: "h2", text: "{{POST_2_H2_1: max 8 words}}" },
      { type: "p", text: "{{POST_2_P2: 60 to 90 words, how you weighed it}}" },
      { type: "p", text: "{{POST_2_P3: 60 to 90 words, the people involved and what they taught you}}" },
      { type: "image", image: { key: "post2Image01", alt: "{{POST_2_IMAGE_ALT}}", caption: "{{POST_2_IMAGE_CAPTION}}" } },
      { type: "quote", text: "{{POST_2_QUOTE: max 25 words}}", cite: "{{POST_2_QUOTE_CITE}}" },
      { type: "h2", text: "{{POST_2_H2_2: max 8 words}}" },
      {
        type: "list",
        items: [
          "{{POST_2_LIST_1: one principle, one sentence}}",
          "{{POST_2_LIST_2: one principle, one sentence}}",
          "{{POST_2_LIST_3: one principle, one sentence}}",
          "{{POST_2_LIST_4: one principle, one sentence}}",
        ],
      },
      { type: "p", text: "{{POST_2_P4: 40 to 70 words, what changed because of it}}" },
    ],
  },
];
