import type { Story } from "./types";

export const story: Story = {
  introStatement:
    "{{INTRO_STATEMENT_OPENING: about 15 words, first person, what you saw that others missed}} [img:1] {{INTRO_STATEMENT_MIDDLE: about 15 words, what you decided to build}} [img:2] {{INTRO_STATEMENT_CLOSE: about 15 words, who it is for today}} [img:3]",
  statementImages: [
    { key: "statementPill1", alt: "{{STATEMENT_PILL_1_ALT: what the first inline photo shows}}" },
    { key: "statementPill2", alt: "{{STATEMENT_PILL_2_ALT: what the second inline photo shows}}" },
    { key: "statementPill3", alt: "{{STATEMENT_PILL_3_ALT: what the third inline photo shows}}" },
  ],
  aboutHeadline: "{{ABOUT_HEADLINE: max 8 words}}",
  aboutLead: "{{ABOUT_LEAD: 40 to 60 words, first person, the story in one breath}}",
  aboutPortrait: {
    key: "aboutPortrait",
    alt: "Olabode Olanusi, Digital Transformation Strategist at SarDeep Consulting Limited",
  },
  chapters: [
    {
      numeral: "I",
      title: "{{CHAPTER_1_TITLE: max 5 words, the origin}}",
      body: [
        "{{CHAPTER_1_BODY_P1: 60 to 90 words, first person, where you grew up and the first thing you ever built or sold}}",
        "{{CHAPTER_1_BODY_P2: 60 to 90 words, the people and places that shaped how you work}}",
      ],
      image: { key: "chapter1", alt: "{{CHAPTER_1_IMAGE_ALT: describe the photo from the early years}}" },
    },
    {
      numeral: "II",
      title: "{{CHAPTER_2_TITLE: max 5 words, the turning point}}",
      body: [
        "{{CHAPTER_2_BODY_P1: 60 to 90 words, the moment the direction changed and what forced it}}",
        "{{CHAPTER_2_BODY_P2: 60 to 90 words, what you risked and what you learned}}",
      ],
      image: { key: "chapter2", alt: "{{CHAPTER_2_IMAGE_ALT: describe the photo from the turning point}}" },
    },
    {
      numeral: "III",
      title: "{{CHAPTER_3_TITLE: max 5 words, building the company}}",
      body: [
        "{{CHAPTER_3_BODY_P1: 60 to 90 words, how the company started and the first real customer}}",
        "{{CHAPTER_3_BODY_P2: 60 to 90 words, the hard years and the standard you refused to drop}}",
      ],
      image: { key: "chapter3", alt: "{{CHAPTER_3_IMAGE_ALT: describe the photo of the company being built}}" },
    },
    {
      numeral: "IV",
      title: "{{CHAPTER_4_TITLE: max 5 words, today}}",
      body: [
        "{{CHAPTER_4_BODY_P1: 60 to 90 words, where the work stands today with real numbers}}",
        "{{CHAPTER_4_BODY_P2: 60 to 90 words, what you are building next and why it matters}}",
      ],
      image: { key: "chapter4", alt: "{{CHAPTER_4_IMAGE_ALT: describe a recent photo at work}}" },
    },
  ],
  pullQuotes: [
    "{{PULL_QUOTE_1: max 20 words, in your own words}}",
    "{{PULL_QUOTE_2: max 20 words, in your own words}}",
  ],
  principles: [
    { title: "{{PRINCIPLE_1_TITLE: max 5 words}}", body: "{{PRINCIPLE_1_BODY: 1 to 2 sentences}}" },
    { title: "{{PRINCIPLE_2_TITLE: max 5 words}}", body: "{{PRINCIPLE_2_BODY: 1 to 2 sentences}}" },
    { title: "{{PRINCIPLE_3_TITLE: max 5 words}}", body: "{{PRINCIPLE_3_BODY: 1 to 2 sentences}}" },
    { title: "{{PRINCIPLE_4_TITLE: max 5 words}}", body: "{{PRINCIPLE_4_BODY: 1 to 2 sentences}}" },
  ],
  milestones: [
    {
      year: "{{MILESTONE_1_YEAR}}",
      title: "Studied psychology",
      line: "BSc Psychology, Obafemi Awolowo University",
      image: { key: "milestone01", alt: "Olabode Olanusi: Studied psychology" },
    },
    {
      year: "{{MILESTONE_2_YEAR}}",
      title: "Humanitarian operations",
      line: "Operations and monitoring and evaluation at the International Organization for Migration",
      image: { key: "milestone02", alt: "Olabode Olanusi: Humanitarian operations" },
    },
    {
      year: 2016,
      title: "Honor Scholarship",
      line: "HMI/MMA Honor Scholarship from the Material Handling Education Foundation, University of Arkansas",
      image: { key: "milestone03", alt: "Olabode Olanusi: Honor Scholarship" },
    },
    {
      year: "{{MILESTONE_4_YEAR}}",
      title: "Master's in Operations Management",
      line: "MS, University of Arkansas, graduating with a 3.80 GPA",
      image: { key: "milestone04", alt: "Olabode Olanusi: Master's in Operations Management" },
    },
    {
      year: "{{MILESTONE_5_YEAR}}",
      title: "COO, Elizbod Global Resources",
      line: "Led improvements in operations and service delivery",
      image: { key: "milestone05", alt: "Olabode Olanusi: COO, Elizbod Global Resources" },
    },
    {
      year: 2022,
      title: "PMI-ACP certified",
      line: "Became a PMI Agile Certified Practitioner",
      image: { key: "milestone06", alt: "Olabode Olanusi: PMI-ACP certified" },
    },
    {
      year: "{{MILESTONE_7_YEAR}}",
      title: "Master's in Digital Business",
      line: "Master of Management in Digital Business, Wits Business School",
      image: { key: "milestone07", alt: "Olabode Olanusi: Master's in Digital Business" },
    },
    {
      year: 2025,
      title: "National bylines",
      line: "Published on Nigeria's digital economy in Blueprint, BusinessDay and Peoples Gazette",
      image: { key: "milestone08", alt: "Olabode Olanusi: National bylines" },
    },
  ],
  hobbies: [
    { name: "{{HOBBY_1_NAME}}", line: "{{HOBBY_1_LINE: one line}}", image: { key: "hobby01", alt: "Bode {{HOBBY_1_IMAGE_ALT: doing the hobby}}" } },
    { name: "{{HOBBY_2_NAME}}", line: "{{HOBBY_2_LINE: one line}}", image: { key: "hobby02", alt: "Bode {{HOBBY_2_IMAGE_ALT: doing the hobby}}" } },
    { name: "{{HOBBY_3_NAME}}", line: "{{HOBBY_3_LINE: one line}}", image: { key: "hobby03", alt: "Bode {{HOBBY_3_IMAGE_ALT: doing the hobby}}" } },
  ],
  gallery: [
    { key: "candid01", alt: "{{CANDID_01_ALT}}", caption: "{{CANDID_01_CAPTION}}" },
    { key: "candid02", alt: "{{CANDID_02_ALT}}", caption: "{{CANDID_02_CAPTION}}" },
    { key: "candid03", alt: "{{CANDID_03_ALT}}", caption: "{{CANDID_03_CAPTION}}" },
    { key: "candid04", alt: "{{CANDID_04_ALT}}", caption: "{{CANDID_04_CAPTION}}" },
    { key: "candid05", alt: "{{CANDID_05_ALT}}", caption: "{{CANDID_05_CAPTION}}" },
    { key: "candid06", alt: "{{CANDID_06_ALT}}", caption: "{{CANDID_06_CAPTION}}" },
  ],
};
