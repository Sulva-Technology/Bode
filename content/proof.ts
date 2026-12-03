import type { Proof } from "./types";

export const proof: Proof = {
  stats: [
    { value: 10, suffix: "+", label: "Years of international experience" },
    { value: 2, label: "Continents worked across: Africa and North America" },
    { value: 3, label: "National newspapers carrying my bylines" },
    { value: 2, label: "Professional fellowships: APM and IMC" },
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
  impactLead:
    "The work I am proudest of is not billed. I serve on the board of the Drug Free Project, taking prevention into schools and communities, and I write in national newspapers so that the case for better public systems is argued in the open, where citizens can hold it to account.",
  boardRoles: [
    { organisation: "Drug Free Project", role: "Member, Board of Trustees", years: "2025 to present" },
    {
      organisation: "Drug Free Project",
      role: "Deputy Chief Impact Officer and Head of Digital Transformation",
      years: "2025 to present",
    },
  ],
  talks: [
    {
      event: "Drug Free Project school outreach, Kabusa Community Secondary School",
      title: "Choosing a Drug-Free Future",
      date: "2026-05-07",
      city: "Abuja",
      url: "https://www.flashinfong.com/drug-free-project-leads-major-abuja-school-outreach-urges-youth-to-reject-substance-abuse/",
    },
  ],
  awards: [
    { name: "HMI/MMA Honor Scholarship", issuer: "Material Handling Education Foundation", year: 2016 },
    { name: "Fellowship", issuer: "Association for Project Management (APM)" },
    { name: "Fellowship", issuer: "Institute of Management Consultants (IMC)" },
  ],
  community: [
    {
      initiative: "Drug Free Project",
      body: "The Drug Free Project works to prevent drug and substance abuse among young Nigerians through school outreach, community sensitisation and advocacy. As a trustee and its head of digital transformation, I help it reach more students, measure what changes and carry one message into every classroom: you do not need drugs to belong.",
      image: { key: "community01", alt: "{{COMMUNITY_1_IMAGE_ALT: describe the outreach photo}}" },
    },
  ],
};
