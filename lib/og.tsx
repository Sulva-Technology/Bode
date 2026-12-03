import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { ImageResponse } from "next/og";
import { media } from "@/content/media";
import { person } from "@/content/person";
import { site } from "@/content/site";
import type { ImageRef } from "@/content/types";
import { initials } from "./format";
import { OG_SCRIM, ON_IMAGE, ON_IMAGE_MUTED, PRESET_COLORS } from "./theme";

export const OG_SIZE = { width: 1200, height: 630 };

type FontStyle = "normal" | "italic";

/** Fetches a subset of a Google font (TTF) for the given text. Null if offline. */
async function googleFont(family: string, text: string, weight = 400, style: FontStyle = "normal") {
  const axis = style === "italic" ? `ital,wght@1,${weight}` : `wght@${weight}`;
  const url = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:${axis}&text=${encodeURIComponent(text)}`;
  try {
    const css = await (await fetch(url)).text();
    const src = /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/.exec(css)?.[1];
    if (!src) return null;
    const response = await fetch(src);
    return response.ok ? await response.arrayBuffer() : null;
  } catch {
    return null;
  }
}

async function fonts(text: string) {
  const [serif, serifItalic, mono] = await Promise.all([
    googleFont("Instrument Serif", text),
    googleFont("Instrument Serif", text, 400, "italic"),
    googleFont("Geist Mono", text.toUpperCase(), 500),
  ]);
  const list: { name: string; data: ArrayBuffer; style: FontStyle; weight: 400 | 500 }[] = [];
  if (serif) list.push({ name: "Serif", data: serif, style: "normal", weight: 400 });
  if (serifItalic) list.push({ name: "Serif", data: serifItalic, style: "italic", weight: 400 });
  if (mono) list.push({ name: "Mono", data: mono, style: "normal", weight: 500 });
  return list;
}

const MIME: Record<string, string> = {
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

/** Reads a media image from /public as a data URI for the OG renderer. */
async function imageData(image: ImageRef): Promise<string | null> {
  const src = media[image.key].src;
  try {
    const buffer = await readFile(join(process.cwd(), "public", src));
    return `data:${MIME[extname(src).toLowerCase()] ?? "image/jpeg"};base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

const colors = () => {
  const preset = PRESET_COLORS[site.themePreset];
  return { ...preset, accent: site.brandAccent ?? preset.accent };
};

function Frame({ children, background }: { children: React.ReactNode; background: string }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background }}>{children}</div>
  );
}

function MonoLabel({ children, color }: { children: string; color: string }) {
  return (
    <div style={{ display: "flex", fontFamily: "Mono", fontSize: 20, letterSpacing: 2.4, textTransform: "uppercase", color }}>
      {children}
    </div>
  );
}

/** Home: the portrait, the name and the OG tagline in the active theme. */
export async function renderHomeOg() {
  const c = colors();
  const portrait = await imageData(person.portrait);
  const text = `${person.fullName}${site.ogTagline}NOW SHOWING${person.title}${person.company.name}`;
  return new ImageResponse(
    (
      <Frame background={c.bg}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, width: 720 }}>
          <MonoLabel color={c.muted}>NOW SHOWING</MonoLabel>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "Serif", fontSize: 92, lineHeight: 0.95, color: c.fg }}>{person.fullName}</div>
            <div style={{ fontFamily: "Serif", fontStyle: "italic", fontSize: 40, lineHeight: 1.15, marginTop: 28, color: c.accent }}>
              {site.ogTagline}
            </div>
          </div>
          <MonoLabel color={c.muted}>{`${person.title} / ${person.company.name}`}</MonoLabel>
        </div>
        {portrait ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={portrait} alt="" width={480} height={630} style={{ position: "absolute", right: 0, top: 0, objectFit: "cover" }} />
        ) : null}
      </Frame>
    ),
    { ...OG_SIZE, fonts: await fonts(text) },
  );
}

/** Projects and posts: the cover image under a scrim with the title. */
export async function renderCoverOg({ title, label, image }: { title: string; label: string; image: ImageRef }) {
  const c = colors();
  const cover = await imageData(image);
  const text = `${title}${label}${person.fullName}`;
  return new ImageResponse(
    (
      <Frame background={c.fg}>
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, objectFit: "cover" }} />
        ) : null}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: 64,
            background: OG_SCRIM,
          }}
        >
          <MonoLabel color={ON_IMAGE_MUTED}>{label}</MonoLabel>
          <div style={{ fontFamily: "Serif", fontSize: 84, lineHeight: 0.98, color: ON_IMAGE, marginTop: 20, maxWidth: 1000 }}>
            {title}
          </div>
          <div style={{ display: "flex", marginTop: 28 }}>
            <MonoLabel color={ON_IMAGE_MUTED}>{person.fullName}</MonoLabel>
          </div>
        </div>
      </Frame>
    ),
    { ...OG_SIZE, fonts: await fonts(text) },
  );
}

/** Every other page: the page title on the theme background with the monogram. */
export async function renderPageOg({ title, label }: { title: string; label: string }) {
  const c = colors();
  const mark = initials(person.firstName, person.lastName);
  const text = `${title}${label}${person.fullName}${mark}`;
  return new ImageResponse(
    (
      <Frame background={c.bg}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, width: "100%" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <MonoLabel color={c.muted}>{label}</MonoLabel>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 72,
                height: 72,
                border: `2px solid ${c.fg}`,
                fontFamily: "Serif",
                fontSize: 34,
                color: c.fg,
              }}
            >
              {mark}
            </div>
          </div>
          <div style={{ fontFamily: "Serif", fontSize: 120, lineHeight: 0.92, color: c.fg, maxWidth: 1000 }}>{title}</div>
          <div style={{ display: "flex", borderTop: `1px solid ${c.muted}`, paddingTop: 20 }}>
            <MonoLabel color={c.muted}>{person.fullName}</MonoLabel>
          </div>
        </div>
      </Frame>
    ),
    { ...OG_SIZE, fonts: await fonts(text) },
  );
}

/** The monogram for favicons and the Apple touch icon. */
export async function renderMonogramIcon(size: number) {
  const c = colors();
  const mark = initials(person.firstName, person.lastName);
  const inset = Math.round(size * 0.1);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: c.fg }}>
        <div
          style={{
            position: "absolute",
            top: inset,
            left: inset,
            right: inset,
            bottom: inset,
            border: `${Math.max(1, Math.round(size / 40))}px solid ${c.bg}`,
          }}
        />
        <div style={{ fontFamily: "Serif", fontSize: Math.round(size * 0.46), lineHeight: 1, color: c.bg, marginTop: size * 0.04 }}>
          {mark}
        </div>
      </div>
    ),
    { width: size, height: size, fonts: await fonts(mark) },
  );
}
