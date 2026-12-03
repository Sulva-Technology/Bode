import { OG_SIZE, renderPageOg } from "@/lib/og";

export const alt = "About";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderPageOg({ title: "About", label: "THE FEATURE / FOUR CHAPTERS" });
}
