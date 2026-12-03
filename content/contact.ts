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
    mon: { open: "09:00", close: "17:00" },
    tue: { open: "09:00", close: "17:00" },
    wed: { open: "09:00", close: "17:00" },
    thu: { open: "09:00", close: "17:00" },
    fri: { open: "09:00", close: "16:00" },
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/olabodeolanusi",
  },
  enquiryTypes: [
    "Digital transformation",
    "Project and change management",
    "Operations and supply chain",
    "Speaking or media",
    "Something else",
  ],
  faqs: [
    { q: "{{FAQ_1_QUESTION}}", a: "{{FAQ_1_ANSWER: 30 to 70 words}}" },
    { q: "{{FAQ_2_QUESTION}}", a: "{{FAQ_2_ANSWER: 30 to 70 words}}" },
    { q: "{{FAQ_3_QUESTION}}", a: "{{FAQ_3_ANSWER: 30 to 70 words}}" },
    { q: "{{FAQ_4_QUESTION}}", a: "{{FAQ_4_ANSWER: 30 to 70 words}}" },
    { q: "{{FAQ_5_QUESTION}}", a: "{{FAQ_5_ANSWER: 30 to 70 words}}" },
  ],
  contactHeadline: "{{CONTACT_HEADLINE: max 8 words}}",
  contactLead: "{{CONTACT_LEAD: 25 to 40 words, who should get in touch and what happens next}}",
};
