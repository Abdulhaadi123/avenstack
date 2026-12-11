// Smoke test for a running site (npm run build && npm run start, then: npm run smoke -- http://localhost:3000).
// Crawls every URL in /sitemap.xml and checks: status 200, one <h1>, <title>, meta description, canonical, Open Graph and Twitter
// tags, JSON-LD that parses, that every same-site link and image resolves, and that no reference-site branding remains.
// It also checks robots.txt, the 404 page and that the development-only scene lab does not exist in production.
// Exits non-zero on any failure. Needs Node 18+ (fetch) and nothing else.
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const banned = /literary\s*work|worx|balosys/i;
let failures = 0;
const fail = (where, msg) => {
  failures++;
  console.log(`  FAIL ${where}: ${msg}`);
};
const get = (path, init) => fetch(new URL(path, base), { redirect: "manual", ...init });

const meta = (html, attr, key) => {
  const re = new RegExp(`<meta[^>]+${attr}=["']${key}["'][^>]*>`, "i");
  const m = html.match(re);
  return m ? (m[0].match(/content=["']([^"']*)["']/i) ?? [])[1] : undefined;
};

const sitemap = await (await get("/sitemap.xml")).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
console.log(`sitemap: ${urls.length} URLs\n`);

const seenLinks = new Map();
const seenImages = new Set();
for (const path of urls) {
  const res = await get(path);
  const html = await res.text();
  const out = [];
  if (res.status !== 200) fail(path, `status ${res.status}`);
  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1];
  if (!title) fail(path, "no <title>");
  else if (title.length > 75) out.push(`title is ${title.length} chars`);
  const desc = meta(html, "name", "description");
  if (!desc) fail(path, "no meta description");
  else if (desc.length > 170) out.push(`description is ${desc.length} chars`);
  if (!/<link[^>]+rel=["']canonical["']/i.test(html)) fail(path, "no canonical link");
  for (const k of ["og:title", "og:description", "og:image", "og:url"]) if (!meta(html, "property", k)) fail(path, `no ${k}`);
  if (!meta(html, "name", "twitter:card")) fail(path, "no twitter:card");
  const h1 = (html.match(/<h1[\s>]/gi) ?? []).length;
  if (h1 !== 1) fail(path, `${h1} <h1> elements`);
  if (!/<html[^>]+lang=/i.test(html)) fail(path, "no lang on <html>");
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      fail(path, "JSON-LD does not parse");
    }
  }
  if (banned.test(html)) fail(path, "contains reference-site branding");
  for (const m of html.matchAll(/<a[^>]+href=["']([^"'#][^"']*)["']/gi)) {
    const href = m[1].replace(/&amp;/g, "&");
    if (/^(https?:|mailto:|tel:)/i.test(href)) {
      if (/^https?:/i.test(href) && new URL(href).origin === base) seenLinks.set(new URL(href).pathname + new URL(href).search, path);
    } else if (href.startsWith("/")) seenLinks.set(href, path);
  }
  for (const m of html.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)) seenImages.add(m[1].replace(/&amp;/g, "&"));
  console.log(`${res.status} ${path}${out.length ? `  (note: ${out.join("; ")})` : ""}`);
}

console.log(`\nchecking ${seenLinks.size} internal links`);
for (const [href, from] of seenLinks) {
  const r = await get(href.split("#")[0]);
  if (r.status >= 400) fail(href, `status ${r.status} (linked from ${from})`);
}
console.log(`checking ${seenImages.size} images`);
for (const src of seenImages) {
  if (src.startsWith("data:")) continue;
  const r = await get(src);
  if (r.status !== 200) fail(src, `image status ${r.status}`);
}

console.log("\nother checks");
const robots = await (await get("/robots.txt")).text();
if (!/sitemap:/i.test(robots)) fail("/robots.txt", "does not list the sitemap");
const nf = await get("/this-page-does-not-exist");
if (nf.status !== 404) fail("404 page", `status ${nf.status}`);
const lab = await get("/scene-lab");
if (lab.status !== 404) fail("/scene-lab", `development-only page returned ${lab.status} in production`);
const api = await get("/api/inquiry");
if (api.status < 400) fail("/api/inquiry", `GET returned ${api.status}`);

console.log(failures ? `\n${failures} failure(s)` : "\nall checks passed");
process.exit(failures ? 1 : 0);
