import { person } from "@/content/person";
import { OG_SIZE, renderHomeOg } from "@/lib/og";

export const alt = `${person.fullName}, ${person.title} of ${person.company.name}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderHomeOg();
}
