/**
 * Pre-launch gate. Prints a report and exits with code 1 if the site is not ready
 * to go live. Not part of `build`, so preview deploys work with placeholders.
 *
 * Usage: npm run launch-check
 */
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { dirname, extname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// Content files are TypeScript, loaded with Node's built-in type stripping. Silence its notices.
process.removeAllListeners("warning");

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const load = (file) => import(pathToFileURL(join(root, file)).href);

const { media } = await load("content/media.ts");
const { site } = await load("content/site.ts");
const { person } = await load("content/person.ts");
const { story } = await load("content/story.ts");
const { vision } = await load("content/vision.ts");
const { projects, work } = await load("content/projects.ts");
const { proof } = await load("content/proof.ts");
const { press } = await load("content/press.ts");
const { posts } = await load("content/journal.ts");
const { contact } = await load("content/contact.ts");
const { legal } = await load("content/legal.ts");
const { navItems } = await load("content/nav.ts");

const PLACEHOLDER = /\{\{[A-Z][A-Z0-9_]*(?::[^{}]*)?\}\}/g;
const results = [];
const check = (name, failures, { warning = false } = {}) => results.push({ name, failures, warning });

/* ---- env: process.env plus .env files, like Next.js loads them ---- */
async function loadEnv() {
  const env = {};
  for (const file of [".env", ".env.production", ".env.local", ".env.production.local"]) {
    const path = join(root, file);
    if (!existsSync(path)) continue;
    for (const line of (await readFile(path, "utf8")).split(/\r?\n/)) {
      const match = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
      if (!match) continue;
      env[match[1]] = match[2].replace(/\s+#.*$/, "").replace(/^["']|["']$/g, "");
    }
  }
  return { ...env, ...process.env };
}
const env = await loadEnv();

/* ---- 1. Placeholders left in source ---- */
async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else if ([".ts", ".tsx", ".css", ".mjs", ".js"].includes(extname(entry.name))) out.push(path);
  }
  return out;
}
{
  const failures = [];
  let total = 0;
  for (const dir of ["content", "app", "components"]) {
    for (const file of await walk(join(root, dir))) {
      const matches = (await readFile(file, "utf8")).match(PLACEHOLDER) ?? [];
      if (matches.length) {
        total += matches.length;
        failures.push(`${relative(root, file)}: ${matches.length} placeholder(s), e.g. ${matches[0].slice(0, 60)}`);
      }
    }
  }
  if (total) failures.unshift(`${total} placeholder(s) remain. Fill them in using PLACEHOLDERS.md.`);
  check("No {{PLACEHOLDERS}} left in /content, /app or /components", failures);
}

/* ---- 2. Media still pointing at /placeholders/ ---- */
{
  const failures = Object.entries(media)
    .filter(([, asset]) => asset.src.startsWith("/placeholders/"))
    .map(([key]) => `media.${key} still points to /placeholders/`);
  const zipPath = join(root, "public", press.headshotsZip);
  if (!existsSync(zipPath)) failures.push(`${press.headshotsZip} is missing`);
  else if ((await readFile(zipPath)).includes("PLACEHOLDER.txt")) failures.push(`${press.headshotsZip} is still the placeholder archive`);
  if (failures.length > 1) failures.unshift(`${failures.length} image(s) need real photos (see the shot list in PLACEHOLDERS.md).`);
  check("Every image is a real photo", failures);
}

/* ---- 3. Email on the client's own domain ---- */
{
  const free = ["gmail.com", "yahoo.com", "yahoo.co.uk", "hotmail.com", "outlook.com", "icloud.com"];
  const email = contact.emailPublic.toLowerCase();
  const failures = [];
  if (free.some((domain) => email.endsWith(`@${domain}`))) {
    failures.push("Use an address on the client's own domain. Free webmail undermines credibility.");
  } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    failures.push(`EMAIL_PUBLIC is not a valid email address yet ("${contact.emailPublic}").`);
  }
  check("Public email is on the client's own domain", failures);
}

/* ---- 4. Ongoing projects updated within 12 months ---- */
{
  const failures = [];
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - 12);
  for (const project of projects.filter((p) => p.status === "ongoing")) {
    const date = new Date(String(project.statusUpdated));
    if (Number.isNaN(date.getTime()) || date < cutoff) {
      failures.push(
        `${project.slug}: statusUpdated is "${project.statusUpdated}". Stale status reads as a stalled project. Update it or mark it completed.`,
      );
    }
  }
  check("Ongoing projects have a status update from the last 12 months", failures);
}

/* ---- 5. Testimonials ---- */
{
  const failures = [];
  if (proof.testimonials.length < 2) failures.push(`Only ${proof.testimonials.length} testimonial(s); at least 2 are needed.`);
  for (const t of proof.testimonials.filter((t) => !t.permissionConfirmed)) {
    failures.push(`${t.id}: permissionConfirmed is false. Get written permission before publishing.`);
  }
  check("At least 2 testimonials, all with written permission", failures);
}

/* ---- 6. Environment variables ---- */
{
  const required = ["NEXT_PUBLIC_SITE_URL", "RESEND_API_KEY", "CONTACT_TO_EMAIL", "CONTACT_FROM_EMAIL"];
  const failures = required
    .filter((key) => !env[key] || env[key].includes("{{"))
    .map((key) => `${key} is not set (add it in Vercel and .env.local; see .env.example).`);
  check("Required environment variables are set", failures);
}

/* ---- 7. Alt text on every ImageRef ---- */
{
  const failures = [];
  const walkRefs = (value, path) => {
    if (Array.isArray(value)) return value.forEach((v, i) => walkRefs(v, `${path}[${i}]`));
    if (!value || typeof value !== "object") return;
    if (typeof value.key === "string" && value.key in media && "alt" in value) {
      if (value.decorative) {
        if (value.alt !== "") failures.push(`${path}: decorative images must have alt "".`);
      } else if (!String(value.alt).trim()) {
        failures.push(`${path} (${value.key}): missing alt text.`);
      }
      return;
    }
    for (const [k, v] of Object.entries(value)) walkRefs(v, path ? `${path}.${k}` : k);
  };
  walkRefs({ person, story, vision, projects, work, proof, press, posts, contact, navItems, legal, site }, "");
  check("Every image has alt text (or is marked decorative)", failures);
}

/* ---- 8. Canonical host matches NEXT_PUBLIC_SITE_URL ---- */
{
  const failures = [];
  let host = "";
  try {
    host = new URL(env.NEXT_PUBLIC_SITE_URL ?? "").host;
  } catch {
    host = "";
  }
  if (!host) failures.push("NEXT_PUBLIC_SITE_URL is missing or invalid, so the canonical host cannot be compared.");
  else if (host !== site.canonicalHost) {
    failures.push(`site.canonicalHost is "${site.canonicalHost}" but NEXT_PUBLIC_SITE_URL points to "${host}".`);
  }
  check("site.canonicalHost matches NEXT_PUBLIC_SITE_URL", failures);
}

/* ---- 9. Logo supplied but monogram still in use (warning) ---- */
{
  const failures = [];
  const supplied = ["brand/logo.svg", "logo.svg", "images/logo.svg"].find((f) => existsSync(join(root, "public", f)));
  if (supplied && !site.logoSvg) {
    failures.push(`A logo exists at public/${supplied} but site.logoSvg is not set, so the generated monogram is still in use.`);
  }
  if (site.logoSvg && !existsSync(join(root, "public", site.logoSvg))) {
    failures.push(`site.logoSvg points to ${site.logoSvg}, which does not exist in /public.`);
  }
  check("Supplied logo is in use", failures, { warning: true });
}

/* ---- 10. Client content sheet: nothing awaiting confirmation ---- */
{
  const failures = [];
  const sheet = join(root, "CLIENT_CONTENT.md");
  if (existsSync(sheet)) {
    const lines = (await readFile(sheet, "utf8")).split(/\r?\n/);
    lines.forEach((line, i) => {
      if (line.includes("[confirm]") && !/^\s*\d+\.\s/.test(line) && !line.includes("marker")) {
        failures.push(`CLIENT_CONTENT.md line ${i + 1}: ${line.replace(/\s+/g, " ").trim().slice(0, 90)}`);
      }
    });
    if (failures.length) failures.unshift(`${failures.length} answer(s) still marked [confirm]. Read each to the client, then delete the marker.`);
  }
  check("Every pre-filled answer is confirmed by the client", failures);
}

/* ---- 11. Regulated service wording ---- */
{
  const failures = [];
  const items = work.services.flatMap((service) => service.items ?? []);
  if (items.some((item) => item.includes("INVESTMENT_ADVISORY_LABEL"))) {
    failures.push("Confirm regulatory registration before publishing investment advisory.");
  }
  check("Regulated services are confirmed", failures);
}

/* ---- Report ---- */
const bar = "-".repeat(72);
console.log(`\nLaunch check: ${person.fullName}\n${bar}`);
let failed = 0;
let warned = 0;
for (const { name, failures, warning } of results) {
  if (!failures.length) {
    console.log(`PASS  ${name}`);
    continue;
  }
  if (warning) warned += 1;
  else failed += 1;
  console.log(`${warning ? "WARN" : "FAIL"}  ${name}`);
  const shown = failures.slice(0, 12);
  for (const line of shown) console.log(`      - ${line}`);
  if (failures.length > shown.length) console.log(`      - ...and ${failures.length - shown.length} more`);
}
console.log(bar);
console.log(`${results.length - failed - warned} passed, ${failed} failed, ${warned} warning(s).`);
if (failed) {
  console.log("Not ready to launch. Fix every FAIL above, then run `npm run launch-check` again.\n");
  process.exit(1);
}
console.log("Ready to launch.\n");
