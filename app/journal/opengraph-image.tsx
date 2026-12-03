import { OG_SIZE, renderPageOg } from "@/lib/og";

export const alt = "Notes";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderPageOg({ title: "Notes", label: "DIRECTOR'S NOTES" });
}
