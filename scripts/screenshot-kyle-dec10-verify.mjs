#!/usr/bin/env node
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";

const OUT = process.env.OUT || "/opt/cursor/artifacts";
const base = process.env.BASE || "https://kylesmcauliffe.com";
const BLOG = process.env.BLOG || "show-your-process";

const viewports = [
  { w: 390, h: 844 },
  { w: 430, h: 932 },
  { w: 768, h: 1024 },
  { w: 1024, h: 768 },
  { w: 1280, h: 800 },
  { w: 1440, h: 900 },
];

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();

async function shot(page, name) {
  const out = join(OUT, name);
  await page.screenshot({ path: out, fullPage: false });
  console.log("saved", out);
}

async function prep(page, theme = "dark") {
  await page.evaluate((t) => {
    document.documentElement.dataset.theme = t;
  }, theme);
  await page.evaluate(() => document.fonts?.ready);
  await page.waitForTimeout(700);
}

const menuWidths = [390, 430, 1024, 1440];
for (const theme of ["light", "dark"]) {
  for (const w of menuWidths) {
    const h = w >= 1024 ? 900 : w === 430 ? 932 : 844;
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto(`${base}/`, { waitUntil: "networkidle", timeout: 120000 });
    await prep(page, theme);
    await page.getByLabel("Open section menu").click();
    await page.waitForTimeout(500);
    await shot(page, `dec10-menu-${w}-${theme}.png`);
    await page.close();
  }
}

for (const vp of viewports) {
  const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h } });

  await page.goto(`${base}/`, { waitUntil: "networkidle", timeout: 120000 });
  await prep(page);
  await shot(page, `dec10-home-${vp.w}.png`);

  await page.goto(`${base}/projects/rainfall-health`, { waitUntil: "networkidle", timeout: 120000 });
  await prep(page);
  await shot(page, `dec10-hub-rainfall-${vp.w}.png`);

  await page.goto(`${base}/blog/posts/${BLOG}`, { waitUntil: "networkidle", timeout: 120000 });
  await prep(page);
  await shot(page, `dec10-blog-${BLOG}-${vp.w}.png`);

  await page.close();
}

await browser.close();