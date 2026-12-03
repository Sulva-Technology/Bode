/**
 * Checks every internal link and #anchor in the built site.
 * Reads the prerendered HTML in .next/server/app, so run `npm run build` first.
 *
 * Usage: npm run links
 */
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const appDir = join(root, ".next", "server", "app");
const publicDir = join(root, "public");

if (!existsSync(appDir)) {
  console.error("No build output found in .next/server/app. Run `npm run build` first.");
  process.exit(1);
}

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else out.push(path);
  }
  return out;
}

const SPECIAL = new Set(["/_not-found", "/_global-error"]);
const builtFiles = await walk(appDir);

/** route -> { html, ids } */
const pages = new Map();
/** Non-HTML outputs such as /sitemap.xml, /robots.txt, /icon */
const otherRoutes = new Set();

for (const file of builtFiles) {
  const rel = `/${relative(appDir, file).split(sep).join("/")}`;
  if (rel.endsWith(".html")) {
    let route = rel.slice(0, -".html".length);
    if (route === "/index") route = "/";
    const html = await readFile(file, "utf8");
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    pages.set(route, { html, ids });
  } else if (rel.endsWith(".body")) {
    otherRoutes.add(rel.slice(0, -".body".length));
  }
}

const publicFiles = new Set((await walk(publicDir)).map((f) => `/${relative(publicDir, f).split(sep).join("/")}`));

function decode(value) {
  return value.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
}

const broken = [];
let checked = 0;

for (const [route, { html }] of pages) {
  for (const match of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
    const href = decode(match[1]);
    if (/^(https?:|mailto:|tel:|sms:|\/\/)/i.test(href)) continue;
    checked += 1;
    if (href === "" || href.includes("{{")) {
      broken.push(`${route}: empty or placeholder href "${href}"`);
      continue;
    }
    const url = new URL(href, `http://site${route === "/" ? "/" : `${route}/`}`);
    const resolved = href.startsWith("#") ? route : url.pathname.replace(/\/$/, "") || "/";
    const hash = decodeURIComponent(url.hash.slice(1));

    const target = pages.get(resolved);
    if (href.startsWith("#")) {
      if (hash && hash !== "top" && !pages.get(route).ids.has(hash)) broken.push(`${route}: missing anchor #${hash}`);
      continue;
    }
    const exists = (target && !SPECIAL.has(resolved)) || publicFiles.has(resolved) || otherRoutes.has(resolved);
    if (!exists) {
      broken.push(`${route}: broken link to ${resolved}`);
      continue;
    }
    if (hash && hash !== "top" && target && !target.ids.has(hash)) {
      broken.push(`${route}: missing anchor #${hash} on ${resolved}`);
    }
  }
}

const routeList = [...pages.keys()].filter((r) => !SPECIAL.has(r)).sort();
console.log(`Checked ${checked} internal link(s) across ${routeList.length} page(s):`);
console.log(routeList.map((r) => `  ${r}`).join("\n"));
if (broken.length) {
  console.error(`\n${broken.length} broken link(s):`);
  for (const line of broken) console.error(`  - ${line}`);
  process.exit(1);
}
console.log("\nNo broken links.");
