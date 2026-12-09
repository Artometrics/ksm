#!/usr/bin/env node
/**
 * Playwright screenshots for the NYT-style front page and featured post.
 * Usage: node scripts/screenshot-front-page.mjs [baseUrl]
 * Default baseUrl: http://127.0.0.1:4173 (serve dist/ first)
 */
import { mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "artifacts", "screenshots");
const base = process.argv[2] ?? "http://127.0.0.1:4173";

const shots = [
  { path: "/", name: "home-390", width: 390, height: 844 },
  { path: "/", name: "home-1440", width: 1440, height: 900 },
];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
for (const shot of shots) {
  const page = await browser.newPage({
    viewport: { width: shot.width, height: shot.height },
  });
  const url = `${base}${shot.path}`;
  await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
  await page.evaluate(() => document.fonts?.ready);
  await page.waitForTimeout(500);
  await page.screenshot({
    path: join(OUT, `${shot.name}.png`),
    fullPage: true,
  });
  await page.close();
  console.log("saved", join(OUT, `${shot.name}.png`));
}

const footerPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
await footerPage.goto(`${base}/`, { waitUntil: "networkidle", timeout: 60_000 });
await footerPage.evaluate(() => document.fonts?.ready);
await footerPage.waitForSelector(".ksm-nfp-foot", { timeout: 15_000 });
await footerPage.locator(".ksm-nfp-foot").scrollIntoViewIfNeeded();
await footerPage.waitForTimeout(400);
await footerPage.screenshot({
  path: join(OUT, "home-footer-390.png"),
  fullPage: false,
});
await footerPage.close();
console.log("saved", join(OUT, "home-footer-390.png"));

await browser.close();