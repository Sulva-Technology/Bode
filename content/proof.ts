import type { Proof } from "./types";

export const proof: Proof = {
  stats: [
    { value: "{{STAT_1_VALUE: a number}}", suffix: "+", label: "{{STAT_1_LABEL: e.g. Years building}}" },
    { value: "{{STAT_2_VALUE: a number}}", label: "{{STAT_2_LABEL}}" },
    { value: "{{STAT_3_VALUE: a number}}", suffix: "+", label: "{{STAT_3_LABEL}}" },
    { value: "{{STAT_4_VALUE: a number}}", label: "{{STAT_4_LABEL}}" },
  ],
  logos: [
    { name: "{{LOGO_1_NAME}}", image: { key: "logo01", alt: "{{LOGO_1_NAME}}" }, url: "{{LOGO_1_URL}}" },
    { name: "{{LOGO_2_NAME}}", image: { key: "logo02", alt: "{{LOGO_2_NAME}}" }, url: "{{LOGO_2_URL}}" },
    { name: "{{LOGO_3_NAME}}", image: { key: "logo03", alt: "{{LOGO_3_NAME}}" }, url: "{{LOGO_3_URL}}" },
    { name: "{{LOGO_4_NAME}}", image: { key: "logo04", alt: "{{LOGO_4_NAME}}" }, url: "{{LOGO_4_URL}}" },
    { name: "{{LOGO_5_NAME}}", image: { key: "logo05", alt: "{{LOGO_5_NAME}}" }, url: "{{LOGO_5_URL}}" },
    { name: "{{LOGO_6_NAME}}", image: { key: "logo06", alt: "{{LOGO_6_NAME}}" }, url: "{{LOGO_6_URL}}" },
  ],
  testimonials: [
    {
      id: "testimonial-1",
      name: "{{TESTIMONIAL_1_NAME}}",
      role: "{{TESTIMONIAL_1_ROLE}}",
      company: "{{TESTIMONIAL_1_COMPANY}}",
      quote: "{{TESTIMONIAL_1_QUOTE: 25 to 60 words, their exact words}}",
      avatar: { key: "testimonialAvatar01", alt: "{{TESTIMONIAL_1_NAME}}" },
      projectSlug: "project-one",
      permissionConfirmed: false,
    },
    {
      id: "testimonial-2",
      name: "{{TESTIMONIAL_2_NAME}}",
      role: "{{TESTIMONIAL_2_ROLE}}",
      company: "{{TESTIMONIAL_2_COMPANY}}",
      quote: "{{TESTIMONIAL_2_QUOTE: 25 to 60 words, their exact words}}",
      avatar: { key: "testimonialAvatar02", alt: "{{TESTIMONIAL_2_NAME}}" },
      projectSlug: "project-two",
      permissionConfirmed: false,
    },
    {
      id: "testimonial-3",
      name: "{{TESTIMONIAL_3_NAME}}",
      role: "{{TESTIMONIAL_3_ROLE}}",
      company: "{{TESTIMONIAL_3_COMPANY}}",
      quote: "{{TESTIMONIAL_3_QUOTE: 25 to 60 words, their exact words}}",
      avatar: { key: "testimonialAvatar03", alt: "{{TESTIMONIAL_3_NAME}}" },
      permissionConfirmed: false,
    },
  ],
  impactLead: "{{IMPACT_LEAD: 40 to 60 words, first person, how you lead and give back beyond the company}}",
  boardRoles: [
    { organisation: "{{BOARD_1_ORGANISATION}}", role: "{{BOARD_1_ROLE}}", years: "{{BOARD_1_YEARS: e.g. 2021 to present}}" },
    { organisation: "{{BOARD_2_ORGANISATION}}", role: "{{BOARD_2_ROLE}}", years: "{{BOARD_2_YEARS}}" },
    { organisation: "{{BOARD_3_ORGANISATION}}", role: "{{BOARD_3_ROLE}}", years: "{{BOARD_3_YEARS}}" },
  ],
  talks: [
    {
      event: "{{TALK_1_EVENT}}",
      title: "{{TALK_1_TITLE}}",
      date: "{{TALK_1_DATE: ISO date}}",
      city: "{{TALK_1_CITY}}",
      url: "{{TALK_1_URL}}",
      image: { key: "talk01", alt: "Olabode Olanusi speaking at {{TALK_1_EVENT}}" },
    },
    {
      event: "{{TALK_2_EVENT}}",
      title: "{{TALK_2_TITLE}}",
      date: "{{TALK_2_DATE: ISO date}}",
      city: "{{TALK_2_CITY}}",
      url: "{{TALK_2_URL}}",
      image: { key: "talk02", alt: "Olabode Olanusi speaking at {{TALK_2_EVENT}}" },
    },
    {
      event: "{{TALK_3_EVENT}}",
      title: "{{TALK_3_TITLE}}",
      date: "{{TALK_3_DATE: ISO date}}",
      city: "{{TALK_3_CITY}}",
      url: "{{TALK_3_URL}}",
    },
  ],
  awards: [{ name: "HMI/MMA Honor Scholarship", issuer: "Material Handling Education Foundation", year: 2016 }],
  community: [
    {
      initiative: "{{COMMUNITY_1_INITIATIVE}}",
      body: "{{COMMUNITY_1_BODY: one paragraph, 50 to 80 words, what it does and the numbers so far}}",
      image: { key: "community01", alt: "{{COMMUNITY_1_IMAGE_ALT}}" },
    },
    {
      initiative: "{{COMMUNITY_2_INITIATIVE}}",
      body: "{{COMMUNITY_2_BODY: one paragraph, 50 to 80 words, what it does and the numbers so far}}",
      image: { key: "community02", alt: "{{COMMUNITY_2_IMAGE_ALT}}" },
    },
  ],
};
