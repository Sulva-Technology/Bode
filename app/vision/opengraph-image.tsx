import { OG_SIZE, renderPageOg } from "@/lib/og";

export const alt = "Vision";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderPageOg({ title: "Vision", label: "DIRECTOR'S STATEMENT" });
}
