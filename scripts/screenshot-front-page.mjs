#!/usr/bin/env node
/**
 * Playwright screenshots for the weekly newspaper front page.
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
  { path: "/", name: "home-390-light", width: 390, height: 844, theme: "light" },
  { path: "/", name: "home-390-dark", width: 390, height: 844, theme: "dark" },
  { path: "/", name: "home-1440-light", width: 1440, height: 900, theme: "light" },
  { path: "/", name: "home-1440-dark", width: 1440, height: 900, theme: "dark" },
];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
for (const shot of shots) {
  const page = await browser.newPage({
    viewport: { width: shot.width, height: shot.height },
  });
  const url = `${base}${shot.path}`;
  await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
  await page.evaluate((theme) => {
    localStorage.setItem("ksm-theme", theme);
    document.documentElement.dataset.theme = theme;
  }, shot.theme);
  await page.reload({ waitUntil: "networkidle", timeout: 60_000 });
  await page.evaluate(() => document.fonts?.ready);
  await page.waitForTimeout(600);
  await page.screenshot({
    path: join(OUT, `${shot.name}.png`),
    fullPage: true,
  });
  await page.close();
  console.log("saved", join(OUT, `${shot.name}.png`));
}

await browser.close();