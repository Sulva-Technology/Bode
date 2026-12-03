import type { Contact } from "./types";

export const contact: Contact = {
  emailPublic: "bode@elizbod.com",
  phoneDisplay: "+234 805 458 2781",
  whatsappIntl: "2348054582781",
  whatsappPrefill: "Hello Bode, I found you through your website and I'd like to talk about ",
  // No office: he consults virtually, so the office block shows "Consulting virtually".
  officeAddress: undefined,
  mapsUrl: undefined,
  officeHours: {
    mon: { open: "09:00", close: "18:00" },
    tue: { open: "09:00", close: "18:00" },
    wed: { open: "09:00", close: "18:00" },
    thu: { open: "09:00", close: "18:00" },
    fri: { open: "09:00", close: "18:00" },
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/olabodeolanusi",
    x: "https://x.com/olabode_olanusi",
  },
  enquiryTypes: [
    "Digital transformation",
    "Project and change management",
    "Operations and supply chain",
    "Speaking or media",
    "Something else",
  ],
  faqs: [
    {
      q: "Who do you work with?",
      a: "Government ministries and agencies, intergovernmental organisations, corporations and social enterprises. If you are responsible for a system that people depend on and it is not working as well as it should, we should talk.",
    },
    {
      q: "Do you work outside Nigeria?",
      a: "Yes. I have delivered work across Sub-Saharan Africa and in the United States, and most engagements combine remote work with time on site when the work needs it.",
    },
    {
      q: "What does a first conversation look like?",
      a: "A short call, usually thirty minutes, to understand the problem, the people involved and what success would look like. If I am not the right fit, I will tell you plainly and point you to someone who is.",
    },
    {
      q: "How do engagements usually run?",
      a: "Most start with a diagnostic that ends in a clear roadmap, then move into delivery with agreed milestones and measures. Some clients keep me on afterwards in an advisory role while their own teams run the system.",
    },
    {
      q: "Can I book you to speak or write?",
      a: "Yes. I speak on digital transformation, public sector reform and youth empowerment, and I write regularly for national newspapers. Choose \"Speaking or media\" in the form with the date, audience and format.",
    },
  ],
  contactHeadline: "Tell me what needs to work better.",
  contactLead:
    "Leaders in government, intergovernmental organisations and business get in touch when a system, programme or operation needs to deliver. Send a short note and I will reply personally with the next step.",
};
