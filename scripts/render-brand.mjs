// Rasterises the logo SVGs that scripts/build-brand.py writes: transparent PNGs of the logo and the mark, the 512 px
// square used in structured data (public/brand/avenstack-mark.png) and the iOS home-screen icon (app/apple-icon.png).
//
//   python3 scripts/build-brand.py
//   node scripts/render-brand.mjs
//
// It needs Playwright with a Chromium browser (not a dependency of the site): npm i -D playwright && npx playwright install chromium
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const sharp = require("sharp");

const brand = (f) => new URL(`../public/brand/${f}`, import.meta.url).pathname;

const browser = await chromium.launch();

/** Renders SVG markup at a pixel size, on a transparent (or given) background. */
async function render(svg, width, height, background = "transparent") {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent(
    `<html><body style="margin:0;background:${background};width:${width}px;height:${height}px;display:grid;place-items:center">${svg}</body></html>`,
  );
  const png = await page.screenshot({ omitBackground: background === "transparent" });
  await page.close();
  return png;
}

const sized = (svg, w, h) => svg.replace(/ width="\d+" height="\d+"/, ` width="${w}" height="${h}"`);

// the logos, transparent: horizontal ones 1600 px wide, stacked ones 1000 px wide, marks 1024 px square
const jobs = [
  ["avenstack-logo.svg", "avenstack-logo.png", 1600],
  ["avenstack-logo-reversed.svg", "avenstack-logo-reversed.png", 1600],
  ["avenstack-logo-black.svg", "avenstack-logo-black.png", 1600],
  ["avenstack-logo-white.svg", "avenstack-logo-white.png", 1600],
  ["avenstack-logo-stacked.svg", "avenstack-logo-stacked.png", 1000],
  ["avenstack-logo-stacked-reversed.svg", "avenstack-logo-stacked-reversed.png", 1000],
  ["avenstack-mark.svg", "avenstack-mark-1024.png", 1024],
  ["avenstack-mark-reversed.svg", "avenstack-mark-reversed-1024.png", 1024],
  ["avenstack-avatar.svg", "avenstack-avatar-1024.png", 1024],
];
for (const [svgName, pngName, w] of jobs) {
  const svg = await readFile(brand(svgName), "utf8");
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const h = Math.round((w * parseFloat(vb[2])) / parseFloat(vb[1]));
  const png = await render(sized(svg, w, h), w, h);
  await sharp(png).png({ compressionLevel: 9 }).toFile(brand(pngName));
  console.log("public/brand/" + pngName, `${w}x${h}`);
}

// the full-bleed navy square: 512 px for structured data, 180 px for iOS (which rounds the corners itself)
const avatar = await readFile(brand("avenstack-avatar.svg"), "utf8");
for (const [file, size] of [
  [brand("avenstack-mark.png"), 512],
  [new URL("../app/apple-icon.png", import.meta.url).pathname, 180],
]) {
  const png = await render(sized(avatar, size, size), size, size);
  await sharp(png).flatten({ background: "#10294d" }).png({ compressionLevel: 9 }).toFile(file);
  console.log(file.replace(new URL("..", import.meta.url).pathname, ""), `${size}x${size}`);
}

await browser.close();
