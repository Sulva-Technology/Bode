import { OG_SIZE, renderPageOg } from "@/lib/og";

export const alt = "Press & media";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderPageOg({ title: "Press & media", label: "PRESS KIT" });
}
