import { OG_SIZE, renderPageOg } from "@/lib/og";

export const alt = "Privacy policy";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderPageOg({ title: "Privacy policy", label: "THE SMALL PRINT" });
}
