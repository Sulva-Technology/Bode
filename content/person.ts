import type { Person } from "./types";

export const person: Person = {
  fullName: "Olabode Olanusi",
  firstName: "Olabode",
  lastName: "Olanusi",
  knownAs: "Bode",
  title: "Digital Transformation Strategist",
  company: {
    name: "Sardeep Consulting Limited",
    url: "https://sardeep.com",
    oneLiner: "Multidisciplinary consulting for governments, corporations and social enterprises, from strategy to delivery.",
  },
  industry: "Professional services, digital transformation and operations consulting",
  city: "Abuja",
  country: "Nigeria",
  timezone: "Africa/Lagos",
  roles: ["Founder", "Strategist", "Consultant", "Writer", "Operations Leader"],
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
    {
      label: "Certifications",
      value: "Project Management Professional (PMP); PMI Agile Certified Practitioner (PMI-ACP)",
    },
    {
      label: "Fellowships",
      value: "Association for Project Management (APM); Institute of Management Consultants (IMC)",
    },
    { label: "Off the clock", value: "{{CREDIT_OFF_THE_CLOCK}}" },
    { label: "Fuelled by", value: "Social change: substance abuse prevention and youth empowerment" },
  ],
  bioShort:
    "Olabode Olanusi is the founder and chief executive of Sardeep Consulting Limited and a digital transformation strategist. With over a decade of experience across Sub-Saharan Africa and the United States, he helps governments, corporations and social enterprises turn digital ambition into working systems.",
  bioLong: [
    "Olabode Olanusi is the founder and chief executive of Sardeep Consulting Limited, a multidisciplinary consulting firm working with governments, corporations and social enterprises. A digital transformation strategist, he brings over a decade of international experience across Sub-Saharan Africa and the United States, and experience across the private, public and intergovernmental sectors.",
    "He began his career with the International Organization for Migration, working in operations and in monitoring and evaluation on multimillion-dollar projects. In the United States he worked to improve operational efficiency at Walmart Inc. He went on to serve as Chief Operating Officer of Elizbod Global Resources Limited and to advise on digital transformation as a consultant with Pillarworld Securitas.",
    "Olanusi holds a Master of Management in Digital Business from Wits Business School, a Master of Science in Operations Management from the University of Arkansas and a BSc in Psychology from Obafemi Awolowo University. He is a Project Management Professional, a PMI Agile Certified Practitioner, and a Fellow of the Association for Project Management and of the Institute of Management Consultants. His writing on Nigeria's digital economy has appeared in BusinessDay, Blueprint and Peoples Gazette, and he serves on the board of trustees of the Drug Free Project.",
  ].join("\n\n"),
  mediaContact: { name: "Olabode Olanusi", email: "bode@elizbod.com" },
  portrait: { key: "heroPortrait", alt: "Olabode Olanusi smiling, in a dark suit and white shirt" },
  ventures: [
    {
      name: "Sardeep Consulting Limited",
      url: "https://sardeep.com",
      role: "Founder & Chief Executive Officer",
      oneLiner: "Strategy, digital, governance, talent, ESG and research consulting. Trust fuels transformation.",
    },
    {
      name: "Elizbod Global Resources Limited",
      url: "https://elizbod.com",
      role: "Chief Operating Officer",
      oneLiner: "Integrated infrastructure, sustainability and global trade company based in Abuja.",
    },
  ],
};
