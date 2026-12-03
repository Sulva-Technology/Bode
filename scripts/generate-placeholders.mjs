/**
 * Writes clearly-labelled placeholder SVGs to /public/placeholders for every media
 * key that still points there, plus a placeholder /public/press/headshots.zip.
 * Colours follow the active theme preset in content/site.ts.
 *
 * Usage: npm run placeholders
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// Content files are TypeScript, loaded with Node's built-in type stripping. Silence its notices.
process.removeAllListeners("warning");

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const load = (file) => import(pathToFileURL(join(root, file)).href);

const PRESETS = {
  "ink-bone": { raised: "#E6E0D3", muted: "#66615A" },
  "midnight-brass": { raised: "#15181D", muted: "#8C8A85" },
  "forest-linen": { raised: "#EAE5DA", muted: "#56635B" },
};

const { media } = await load("content/media.ts");
const { site } = await load("content/site.ts");
const colors = PRESETS[site.themePreset] ?? PRESETS["forest-linen"];

/** heroPortrait -> HERO PORTRAIT, project1Gallery01 -> PROJECT 1 GALLERY 01 */
function humanise(key) {
  return key
    .replace(/([a-z])([A-Z0-9])/g, "$1 $2")
    .replace(/([0-9])([A-Za-z])/g, "$1 $2")
    .toUpperCase();
}

function escapeXml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function svgFor(key, asset) {
  const { width: w, height: h } = asset;
  const short = Math.min(w, h);
  const isLogo = key.startsWith("logo");
  const fontSize = Math.max(10, Math.round(short * (isLogo ? 0.12 : 0.034)));
  const gap = Math.round(fontSize * 1.6);
  const hatch = Math.max(12, Math.round(short / 28));
  const inset = Math.max(4, Math.round(short * 0.02));
  const title = humanise(key);
  const detail = isLogo ? "SVG LOGO" : `${asset.ratio} / MIN ${asset.minSize}`;
  const lines = isLogo ? [title, detail] : [title, detail, "PLACEHOLDER"];
  const startY = h / 2 - ((lines.length - 1) * gap) / 2;
  const text = lines
    .map(
      (line, i) =>
        `<text x="${w / 2}" y="${Math.round(startY + i * gap)}" text-anchor="middle" dominant-baseline="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="${i === 0 ? fontSize : Math.round(fontSize * 0.78)}" letter-spacing="${(fontSize * 0.12).toFixed(1)}" fill="${colors.muted}">${escapeXml(line)}</text>`,
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${escapeXml(`Placeholder: ${title}, ${detail}`)}">
<defs><pattern id="hatch" width="${hatch}" height="${hatch}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${hatch}" stroke="${colors.muted}" stroke-opacity="0.16" stroke-width="1" vector-effect="non-scaling-stroke"/></pattern></defs>
<rect width="${w}" height="${h}" fill="${colors.raised}"/>
<rect width="${w}" height="${h}" fill="url(#hatch)"/>
<rect x="${inset}" y="${inset}" width="${w - inset * 2}" height="${h - inset * 2}" fill="none" stroke="${colors.muted}" stroke-opacity="0.7" stroke-width="1" vector-effect="non-scaling-stroke"/>
${isLogo ? "" : `<rect x="${w / 2 - fontSize * 11}" y="${startY - gap}" width="${fontSize * 22}" height="${gap * (lines.length + 1)}" fill="${colors.raised}" fill-opacity="0.92"/>`}
${text}
</svg>
`;
}

/* ---- Minimal ZIP writer (stored, no compression) ---- */
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function zip(files) {
  const locals = [];
  const centrals = [];
  let offset = 0;
  for (const { name, data } of files) {
    const nameBuf = Buffer.from(name, "utf8");
    const crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0, 6);
    local.writeUInt16LE(0, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0x21, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    locals.push(local, nameBuf, data);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0, 8);
    central.writeUInt16LE(0, 10);
    central.writeUInt16LE(0, 12);
    central.writeUInt16LE(0x21, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(data.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    centrals.push(central, nameBuf);
    offset += local.length + nameBuf.length + data.length;
  }
  const centralSize = centrals.reduce((sum, b) => sum + b.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, ...centrals, end]);
}

/* ---- Run ---- */
const outDir = join(root, "public", "placeholders");
await mkdir(outDir, { recursive: true });

let written = 0;
for (const [key, asset] of Object.entries(media)) {
  if (!asset.src.startsWith("/placeholders/")) continue;
  await writeFile(join(root, "public", asset.src), svgFor(key, asset));
  written += 1;
}

const pressDir = join(root, "public", "press");
await mkdir(pressDir, { recursive: true });
const zipPath = join(pressDir, "headshots.zip");
const headshotKeys = Object.keys(media).filter((key) => key.startsWith("pressHeadshot"));
const pendingHeadshots = headshotKeys.filter((key) => media[key].src.startsWith("/placeholders/"));
// Rebuild the archive from whatever headshots exist; a PLACEHOLDER note marks it unfinished
// (launch-check fails while it is there). Once every headshot is real, supply the final zip.
const files = [];
if (pendingHeadshots.length) {
  files.push({
    name: "PLACEHOLDER.txt",
    data: Buffer.from(
      `Unfinished archive: ${pendingHeadshots.join(", ")} still use placeholders. Replace public/press/headshots.zip with the final high-resolution headshots (min 2000x2500).\n`,
    ),
  });
}
for (const key of headshotKeys) {
  const src = media[key].src;
  files.push({ name: `${key}${src.slice(src.lastIndexOf("."))}`, data: await readFile(join(root, "public", src)) });
}
const rebuildZip = pendingHeadshots.length > 0 || !existsSync(zipPath);
if (rebuildZip) await writeFile(zipPath, zip(files));

console.log(`Placeholders: wrote ${written} SVGs to public/placeholders (preset: ${site.themePreset}).`);
if (rebuildZip) console.log(`Placeholders: wrote public/press/headshots.zip (${headshotKeys.length - pendingHeadshots.length} of ${headshotKeys.length} headshots real).`);
