import type { Person } from "./types";

export const person: Person = {
  fullName: "Olabode Olanusi",
  firstName: "Olabode",
  lastName: "Olanusi",
  knownAs: "Bode",
  title: "Digital Transformation Strategist",
  company: {
    name: "SarDeep Consulting Limited",
    url: "{{COMPANY_URL}}",
    oneLiner: "{{COMPANY_ONE_LINER: max 15 words, what the company does}}",
  },
  industry: "Professional services, digital transformation and operations consulting",
  city: "{{CITY}}",
  country: "Nigeria",
  timezone: "Africa/Lagos",
  roles: ["Strategist", "Consultant", "Writer", "Operations Leader"],
  positioningLine: "I help institutions turn digital ambition into systems that work.",
  credits: [
    {
      label: "Background",
      value:
        "MM Digital Business, Wits Business School; MS Operations Management, University of Arkansas; BSc Psychology, Obafemi Awolowo University",
    },
    {
      label: "Expertise",
      value: "Digital transformation, change management, operations management, project management, research",
    },
    { label: "Certifications", value: "PMI Agile Certified Practitioner (PMI-ACP)" },
    { label: "Off the clock", value: "{{CREDIT_OFF_THE_CLOCK}}" },
    { label: "Fuelled by", value: "{{CREDIT_FUELLED_BY}}" },
  ],
  bioShort:
    "Olabode Olanusi is a digital transformation strategist with experience across the private, public and intergovernmental sectors. Through SarDeep Consulting Limited, he advises organisations on digital transformation, change and operations. He holds master's degrees from Wits Business School and the University of Arkansas, and writes on Nigeria's digital economy.",
  bioLong: [
    "Olabode Olanusi is a digital transformation strategist with experience across the private, public and intergovernmental sectors. He helps organisations turn digital ambition into working systems, pairing strategy with the operational discipline needed to deliver it.",
    "He began his career in the humanitarian sector at the International Organization for Migration, working in operations and in monitoring and evaluation. He went on to serve as Chief Operating Officer of Elizbod Global Resources Limited, leading improvements in operations and service delivery, and later advised on digital transformation as a consultant with Pillarworld Securitas. Today he leads SarDeep Consulting Limited, which advises clients on digital transformation, project and change management, and operations and supply chain.",
    "Olanusi holds a Master of Management in Digital Business from Wits Business School, a Master of Science in Operations Management from the University of Arkansas and a BSc in Psychology from Obafemi Awolowo University. He is a PMI Agile Certified Practitioner, and his writing on Nigeria's digital economy has appeared in BusinessDay, Blueprint and Peoples Gazette.",
  ].join("\n\n"),
  mediaContact: { name: "{{MEDIA_CONTACT_NAME}}", email: "{{MEDIA_CONTACT_EMAIL}}" },
  portrait: { key: "heroPortrait", alt: "Portrait of Olabode Olanusi" },
  ventures: [
    {
      name: "SarDeep Consulting Limited",
      url: "{{VENTURE_1_URL}}",
      role: "{{VENTURE_1_ROLE}}",
      oneLiner: "{{VENTURE_1_ONE_LINER: max 15 words}}",
    },
    {
      name: "Elizbod Global Resources Limited",
      url: "https://elizbod.com",
      role: "Chief Operating Officer",
      oneLiner: "Integrated infrastructure, sustainability and global trade company based in Abuja.",
    },
  ],
};
