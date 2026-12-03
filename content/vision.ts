import type { Vision } from "./types";

export const vision: Vision = {
  visionStatement:
    "A Nigeria whose institutions run on digital systems that serve every citizen, in every city and village.",
  missionStatement:
    "To help governments, development organisations and businesses design, deliver and sustain digital transformation that produces measurable results.",
  problemStatement:
    "Nigeria's digital economy is growing fast, but much of that growth stalls inside institutions: policies that never become working systems, infrastructure that skips rural communities, and teams without the skills to run what gets built. I work in that gap. I help public bodies, intergovernmental organisations and businesses turn digital ambition into measurable results, from strategy and roadmap through change management to delivery.",
  problemFigure: {
    value: 20,
    prefix: "About ",
    suffix: "%",
    label: "ICT's share of Nigeria's GDP in the second quarter of 2024",
    source: "Cited in my Peoples Gazette op-ed, May 2025",
  },
  commitments: [
    {
      title: "Results you can measure",
      body: "Every roadmap I deliver carries its own monitoring and evaluation, so progress is proven rather than assumed.",
    },
    {
      title: "Every community counts",
      body: "I design for the rural town as well as the city, because inclusion is the point of digital transformation.",
    },
    {
      title: "Skills that stay",
      body: "I build the capability of the teams who will run the system long after the engagement ends.",
    },
  ],
  horizon: [
    { year: "{{HORIZON_1_YEAR}}", goal: "{{HORIZON_1_GOAL: one sentence}}" },
    { year: "{{HORIZON_2_YEAR}}", goal: "{{HORIZON_2_GOAL: one sentence}}" },
    { year: "{{HORIZON_3_YEAR}}", goal: "{{HORIZON_3_GOAL: one sentence}}" },
  ],
  audienceStatement:
    "I build for public bodies, intergovernmental organisations and businesses that want digital ambition to become working systems, and for the citizens who depend on those systems every day.",
  guidingQuote: {
    text: "The time for Nigeria's leaders to undertake decisive action is now.",
    source: "Olabode Olanusi, Peoples Gazette, May 2025",
  },
  heroImage: { key: "visionHero", alt: "{{VISION_HERO_ALT: describe the wide photo behind the vision statement}}" },
};
