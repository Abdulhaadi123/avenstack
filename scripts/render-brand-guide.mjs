// Builds public/brand/avenstack-brand-guidelines.pdf: a two-page brand sheet (logo, clear space, minimum size, colour,
// type, misuse). It reads the SVGs from public/brand, so run scripts/build-brand.py first.
//
//   python3 scripts/build-brand.py && node scripts/render-brand-guide.mjs
//
// It needs Playwright with a Chromium browser (not a dependency of the site).
import { mkdtemp, readFile, writeFile, rm } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const root = new URL("..", import.meta.url).pathname;
const read = (f) => readFile(path.join(root, "public/brand", f), "utf8");
// strip the fixed pixel size so CSS controls it
const inline = (svg, cls = "") => svg.replace(/ width="\d+" height="\d+"/, "").replace("<svg ", `<svg class="${cls}" `);

const [logo, logoRev, stacked, mark, avatar] = await Promise.all(
  [
    "avenstack-logo.svg",
    "avenstack-logo-reversed.svg",
    "avenstack-logo-stacked.svg",
    "avenstack-mark.svg",
    "avenstack-avatar.svg",
  ].map(read),
);
const font = path.join(root, "app/fonts/Geist-Variable.woff2");

const swatches = [
  ["Navy", "#10294d", "The A of the logo, and buttons"],
  ["Steel", "#5f87bd", "The S of the logo, on light backgrounds"],
  ["Ink", "#0b1f3d", "Dark surfaces, the footer and the closing call to action"],
  ["Sky", "#9db8de", "The S on dark backgrounds, and the accent on dark bands"],
  ["Slate", "#5a6882", "Secondary text and the “Tech” half of the wordmark"],
  ["Paper", "#f3f6fa", "Alternate section background"],
];
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(", ");

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Geist;src:url("file://${font}") format("woff2");font-weight:100 900}
@page{size:297mm 210mm;margin:0}
*{box-sizing:border-box;margin:0}
body{font-family:Geist,sans-serif;color:#0d1a33;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:297mm;height:210mm;padding:14mm 16mm;position:relative;overflow:hidden;page-break-after:always;display:flex;flex-direction:column}
.page:last-child{page-break-after:auto}
.top{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid #dbe3ee;padding-bottom:4mm;margin-bottom:7mm}
.top b{font-size:11pt;font-weight:600;letter-spacing:-.01em}.top span{font:500 7.5pt/1 ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;color:#5a6882}
h2{font-size:15pt;font-weight:600;letter-spacing:-.02em;margin-bottom:2.5mm}
p,li{font-size:8.6pt;line-height:1.5;color:#3f4e69}
.label{font:500 7pt/1 ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;color:#5a6882;margin-bottom:2.5mm}
.grid{display:grid;gap:6mm;flex:1;min-height:0}
.tile{border:1px solid #dbe3ee;border-radius:2.4mm;display:grid;place-items:center;position:relative;padding:6mm}
.tile.dark{background:#0b1f3d;border-color:#0b1f3d}.tile.steel{background:#5f87bd;border-color:#5f87bd}.tile.paper{background:#f3f6fa}
.tile .cap{position:absolute;left:4mm;bottom:3mm;font:500 6.5pt/1 ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;color:#5a6882}
.tile.dark .cap{color:#8c94a6}.tile.steel .cap{color:#0b1f3d}
svg.l{height:17mm;width:auto}svg.s{width:74%;height:auto}svg.m{height:26mm;width:auto}
.clear{position:relative;padding:8.5mm;outline:1px dashed #5f87bd;outline-offset:0}
.clear:before{content:"";position:absolute;inset:0;border:1px dashed #5f87bd;opacity:.0}
.clearwrap{position:relative;display:inline-block}
.clearwrap .x{position:absolute;font:600 6.5pt ui-monospace,monospace;color:#264f87}
.sw{display:grid;grid-template-columns:14mm 1fr;gap:3mm;align-items:center;padding:2mm 0;border-bottom:1px solid #dbe3ee}
.sw i{display:block;height:11mm;border-radius:1.6mm;border:1px solid rgba(15,22,35,.12)}
.sw b{font-size:8.6pt;font-weight:600}.sw code{font:7pt ui-monospace,monospace;color:#5a6882;display:block;margin:.6mm 0}
.dont .tile{padding:4mm;height:36mm}.dont svg{width:76%;height:auto}
.x-badge{position:absolute;top:3mm;right:3.5mm;font:700 9pt/1 Geist;color:#b42318}
ul.files{columns:2;column-gap:8mm;padding-left:4mm}ul.files li{font-size:7.6pt;line-height:1.55;break-inside:avoid}
.type big{display:block;font-size:30pt;letter-spacing:-.03em;line-height:1}.type big b{font-weight:600}.type big span{font-weight:400;color:#5a6882}
</style></head><body>

<section class="page">
  <div class="top"><b>AvenstackTech &mdash; Brand guidelines</b><span>1 / 2 &middot; Logo</span></div>
  <div class="grid" style="grid-template-columns:1.25fr 1fr;grid-template-rows:1fr 1fr">
    <div class="tile" style="grid-row:1/3"><div class="clearwrap"><div class="clear">${inline(logo, "l")}</div></div><span class="cap">Primary logo. Dashed line: minimum clear space, half the height of the mark</span></div>
    <div class="tile dark">${inline(logoRev, "l")}<span class="cap">Reversed, on ink</span></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6mm">
      <div class="tile paper">${inline(stacked, "s")}<span class="cap">Stacked</span></div>
      <div class="tile"><div style="display:flex;gap:6mm;align-items:center">${inline(mark, "m")}${inline(avatar, "m")}</div><span class="cap">The mark, and the avatar</span></div>
    </div>
  </div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8mm;margin-top:7mm">
    <div><h2>The idea</h2><p>The company&rsquo;s initials, one letter holding the other: a navy &ldquo;A&rdquo; with a steel-blue &ldquo;S&rdquo; across it and a thin clear gap where they cross. No background, no effects: simple enough to work in one colour, from a browser tab to a sign.</p></div>
    <div><h2>Clear space and size</h2><p>Keep clear space on every side of at least half the height of the mark. Use the full logo no smaller than 24&nbsp;px high on screen (about 137&nbsp;px wide) or 8&nbsp;mm in print; the mark alone no smaller than 16&nbsp;px.</p></div>
    <div><h2>Which version</h2><p>Full colour on white or light grey; the reversed logo (white A, sky S) on navy or ink. One-colour black or white for print, stamps and embossing. Use the stacked version where the space is tall or square, and the avatar (a navy square) for social profiles.</p></div>
  </div>
</section>

<section class="page">
  <div class="top"><b>AvenstackTech &mdash; Brand guidelines</b><span>2 / 2 &middot; Colour, type and misuse</span></div>
  <div style="display:grid;grid-template-columns:1fr 1fr 1.2fr;gap:9mm;flex:1;min-height:0">
    <div><p class="label">Colour</p>
      ${swatches.map(([n, h, u]) => `<div class="sw"><i style="background:${h}"></i><div><b>${n}</b><code>${h} &middot; RGB ${rgb(h)}</code><p style="font-size:7.4pt;line-height:1.35">${u}</p></div></div>`).join("")}
      <p style="margin-top:3mm;font-size:7.4pt">Keep the palette calm: navy and steel on light backgrounds, white and sky on dark ones. On the website, small accent text on a light background uses the darker #264f87 so it stays readable.</p>
    </div>
    <div class="type"><p class="label">Typeface</p>
      <big><b>Avenstack</b><span>Tech</span></big>
      <p style="margin:3mm 0 5mm">The wordmark is set in Geist: SemiBold for &ldquo;Avenstack&rdquo;, Regular for &ldquo;Tech&rdquo;, with slightly tightened spacing. It is provided as outlines, so never retype it.</p>
      <p class="label">Website type</p>
      <p><b style="color:#0d1a33">Geist</b> for headings and body text, and <b style="color:#0d1a33">Geist Mono</b> for small labels. Both are open source (SIL Open Font License) and bundled with the website.</p>
      <p class="label" style="margin-top:5mm">Files</p>
      <ul class="files"><li>avenstack-logo (.svg .png)</li><li>avenstack-logo-reversed</li><li>avenstack-logo-black / -white</li><li>avenstack-logo-stacked (+ reversed)</li><li>avenstack-mark, avenstack-mark-reversed (.svg, 1024 px .png)</li><li>avenstack-avatar (navy square for social profiles)</li><li>icon.svg (favicon), apple-icon.png</li></ul>
    </div>
    <div class="dont"><p class="label">Please don&rsquo;t</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">
        <div class="tile">${inline(logo, "").replace("<svg ", '<svg style="transform:scaleX(1.28)" ')}<span class="x-badge">&times;</span><span class="cap">Stretch or squash</span></div>
        <div class="tile">${inline(logo, "").replace("<svg ", '<svg style="transform:rotate(-9deg)" ')}<span class="x-badge">&times;</span><span class="cap">Rotate</span></div>
        <div class="tile">${inline(logo, "").replace("<svg ", '<svg style="filter:hue-rotate(150deg) saturate(3)" ')}<span class="x-badge">&times;</span><span class="cap">Recolour</span></div>
        <div class="tile steel">${inline(logo, "")}<span class="x-badge" style="color:#0b1f3d">&times;</span><span class="cap">Low contrast: use white</span></div>
        <div class="tile paper" style="background:repeating-linear-gradient(45deg,#dbe3ee 0 3mm,#f3f6fa 3mm 6mm)">${inline(logo, "")}<span class="x-badge">&times;</span><span class="cap">Busy backgrounds</span></div>
        <div class="tile">${inline(logo, "").replace("<svg ", '<svg style="filter:drop-shadow(1.2mm 1.2mm 0.6mm rgba(0,0,0,.5))" ')}<span class="x-badge">&times;</span><span class="cap">Effects and shadows</span></div>
      </div>
      <p style="margin-top:4mm;font-size:7.4pt">Do not add outlines, gradients or effects, move the two letters apart, or set the wordmark in another typeface.</p>
    </div>
  </div>
</section>
</body></html>`;

const dir = await mkdtemp(path.join(tmpdir(), "brand-guide-"));
const file = path.join(dir, "guide.html");
await writeFile(file, html);
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("file://" + file, { waitUntil: "networkidle" });
const out = path.join(root, "public/brand/avenstack-brand-guidelines.pdf");
await page.pdf({ path: out, width: "297mm", height: "210mm", printBackground: true, preferCSSPageSize: true });
await browser.close();
await rm(dir, { recursive: true, force: true });
console.log("public/brand/avenstack-brand-guidelines.pdf");
