// Regenerates everything derived from config.js:
//   • title and link preview of index.html (the friends' page, Reception only)
//   • family/index.html (every ceremony)
//   • assets/calendar/<event>.ics (the "Apple / Outlook" calendar files)
// Run from anywhere:  node tools/build.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => {
  fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true });
  fs.writeFileSync(path.join(root, f), s);
  console.log("  wrote", f);
};

const { CONFIG } = vm.runInNewContext(`${read("config.js")}\n;({ CONFIG })`);
const site = CONFIG.siteUrl.replace(/\/?$/, "/");

/* ---------- 1. Title & link preview for each page ---------- */

const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const setMeta = (html, kind, name, value) =>
  html.replace(new RegExp(`(<meta ${kind}="${name}" content=")[^"]*(")`), `$1${attr(value)}$2`);

function withLink(html, link, url) {
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${attr(link.title)}</title>`);
  html = setMeta(html, "name", "description", link.description);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "property", "og:title", link.title);
  html = setMeta(html, "property", "og:description", link.description);
  html = setMeta(html, "property", "og:image", site + link.previewImage);
  html = setMeta(html, "property", "og:image:alt", link.title);
  return setMeta(html, "name", "theme-color", link.themeColor);
}

// index.html is the friends' page and the source for the family page.
const html = withLink(read("index.html"), CONFIG.links.friends, site);
write("index.html", html);

/* ---------- 2. Family page ---------- */

let family = html
  .replace('data-audience="friends"', 'data-audience="family" data-root="../"')
  // Relative file links move one folder up; in-page (#), absolute and data: links stay.
  .replace(/\b(href|src)="(?![a-z]+:|#|\/)([^"]+)"/g, '$1="../$2"');
family = withLink(family, CONFIG.links.family, `${site}family/`);
write("family/index.html", family);

/* ---------- 3. Calendar files ---------- */

const icsText = (s) => s.replace(/\\/g, "\\\\").replace(/[,;]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");
// Lines longer than 75 bytes are folded, as the iCalendar format requires.
function fold(line) {
  const out = [];
  let cur = "";
  for (const ch of line) {
    if (Buffer.byteLength(cur + ch) > (out.length ? 74 : 75)) { out.push(cur); cur = ""; }
    cur += ch;
  }
  out.push(cur);
  return out.join("\r\n ");
}
const utc = (date, time) => new Date(`${date}T${time}:00+05:30`).toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
const addHours = (time, h) => {
  const [hh, mm] = time.split(":").map(Number);
  return `${String(Math.min(hh + h, 23)).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
};
const nextDay = (date) => new Date(Date.parse(`${date}T00:00:00Z`) + 864e5).toISOString().slice(0, 10);
const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");

for (const ev of CONFIG.events) {
  const place = ev.place;
  const location = ev.to
    ? `From ${place.name}, ${place.address} to ${ev.to.name}, ${ev.to.address}`
    : `${place.name}, ${place.address}`;
  const when = ev.start
    ? [`DTSTART:${utc(ev.date, ev.start)}`, `DTEND:${utc(ev.date, ev.end || addHours(ev.start, 2))}`]
    : [`DTSTART;VALUE=DATE:${ev.date.replaceAll("-", "")}`, `DTEND;VALUE=DATE:${nextDay(ev.date).replaceAll("-", "")}`];
  const description = [ev.tagline, ev.start ? "" : ev.timeNote, ev.forFriends ? site : `${site}family/`].filter(Boolean).join("\n");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Rajat & Riya//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${ev.id}-${ev.date}@rajat-weds-riya`,
    `DTSTAMP:${stamp}`,
    ...when,
    `SUMMARY:${icsText(`${ev.name} · Rajat & Riya's Wedding`)}`,
    `LOCATION:${icsText(location)}`,
    `DESCRIPTION:${icsText(description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  write(`assets/calendar/${ev.id}.ics`, lines.map(fold).join("\r\n") + "\r\n");
}

if (site.includes("YOUR-GITHUB-USERNAME")) {
  console.log("\n  Note: SITE_URL in config.js still has the placeholder; set it before publishing.");
}
