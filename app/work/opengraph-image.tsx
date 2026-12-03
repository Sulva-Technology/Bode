import { OG_SIZE, renderPageOg } from "@/lib/og";

export const alt = "Work";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderPageOg({ title: "Work", label: "THE FOOTAGE" });
}
