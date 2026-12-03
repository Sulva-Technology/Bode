import type { Vision } from "./types";

export const vision: Vision = {
  visionStatement:
    "A Nigeria whose institutions run on digital systems that serve every citizen, in every city and village.",
  missionStatement:
    "To help governments, development organisations and businesses design, deliver and sustain digital transformation that produces measurable results.",
  problemStatement:
    "Nigeria's digital economy is growing fast, but much of that growth stalls inside institutions: policies that never become working systems, infrastructure that skips rural communities, and teams without the skills to run what gets built. I work in that gap. I help public bodies, intergovernmental organisations and businesses turn digital ambition into measurable results, from strategy and roadmap through change management to delivery.",
  problemFigure: {
    value: "{{PROBLEM_FIGURE_VALUE}}",
    suffix: "",
    label: "{{PROBLEM_FIGURE_LABEL: what the number measures}}",
    source: "{{PROBLEM_FIGURE_SOURCE: where the number comes from}}",
  },
  commitments: [
    { title: "{{COMMITMENT_1_TITLE: max 4 words}}", body: "{{COMMITMENT_1_BODY: one sentence}}" },
    { title: "{{COMMITMENT_2_TITLE: max 4 words}}", body: "{{COMMITMENT_2_BODY: one sentence}}" },
    { title: "{{COMMITMENT_3_TITLE: max 4 words}}", body: "{{COMMITMENT_3_BODY: one sentence}}" },
  ],
  horizon: [
    { year: "{{HORIZON_1_YEAR}}", goal: "{{HORIZON_1_GOAL: one sentence}}" },
    { year: "{{HORIZON_2_YEAR}}", goal: "{{HORIZON_2_GOAL: one sentence}}" },
    { year: "{{HORIZON_3_YEAR}}", goal: "{{HORIZON_3_GOAL: one sentence}}" },
  ],
  audienceStatement: "{{AUDIENCE_STATEMENT: 25 to 40 words, who you build for}}",
  guidingQuote: {
    text: "{{GUIDING_QUOTE: scripture, a mentor or your own words}}",
    source: "{{GUIDING_QUOTE_SOURCE}}",
  },
  heroImage: { key: "visionHero", alt: "{{VISION_HERO_ALT: describe the wide photo behind the vision statement}}" },
};
