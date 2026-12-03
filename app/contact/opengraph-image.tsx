import { OG_SIZE, renderPageOg } from "@/lib/og";

export const alt = "Contact";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderPageOg({ title: "Let's talk", label: "THE CLOSING SCENE" });
}
