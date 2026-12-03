import { OG_SIZE, renderPageOg } from "@/lib/og";

export const alt = "Leadership & impact";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderPageOg({ title: "Leadership & impact", label: "LAURELS" });
}
