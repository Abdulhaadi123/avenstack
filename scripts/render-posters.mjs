// Photographs the 3D device scene for public/devices-poster.webp: the picture every visitor sees first, and the only one on
// devices that do not get the live scene. Run it against a dev server (the lab page does not exist in production):
//
//   npm run dev                                  (in one terminal)
//   node scripts/render-posters.mjs http://localhost:3000 [time-in-seconds]
//
// It needs Playwright with a Chromium browser (not a dependency of the site): npm i -D playwright && npx playwright install chromium
import { createRequire } from "node:module";

// (require, so that a globally installed Playwright is found as well as a local one)
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const sharp = require("sharp");

const base = process.argv[2] ?? "http://localhost:3000";
const t = process.argv[3] ?? "1.6";
const W = 1400;
const H = 860;

const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1.5 });
page.on("pageerror", (e) => console.error("page error:", e.message));
await page.goto(`${base}/scene-lab?t=${t}`, { waitUntil: "networkidle" });
await page.waitForSelector(".scene.is-ready", { timeout: 90000 });
await page.waitForTimeout(1200); // the last screenshots finish loading and the final frame is drawn
const png = await page.locator(".scene").screenshot({ omitBackground: true });
const out = new URL("../public/devices-poster.webp", import.meta.url).pathname;
const info = await sharp(png).resize(1600).webp({ quality: 84, alphaQuality: 92, effort: 5 }).toFile(out);
console.log("devices-poster.webp", `${info.width}x${info.height}`, `${(info.size / 1024).toFixed(0)} KB`);
await browser.close();
