#!/usr/bin/env node
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";

const OUT = process.env.OUT || "/opt/cursor/artifacts";
const base = process.env.BASE || "https://kylesmcauliffe.com";

const widths = [390, 430, 1024, 1440];

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();

async function shot(page, name) {
  const out = join(OUT, name);
  await page.screenshot({ path: out, fullPage: false });
  console.log("saved", out);
}

for (const theme of ["dark"]) {
  for (const w of widths) {
    const h = w >= 1024 ? 900 : w === 430 ? 932 : 844;
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto(`${base}/`, { waitUntil: "networkidle", timeout: 120000 });
    await page.evaluate((t) => {
      document.documentElement.dataset.theme = t;
    }, theme);
    await page.evaluate(() => document.fonts?.ready);
    await page.waitForTimeout(800);
    await page.getByLabel("Open section menu").click();
    await page.waitForTimeout(500);
    await shot(page, `pass-menu-${w}-${theme}.png`);
    await page.getByLabel("Close").click();
    if (w >= 1024) {
      await page.waitForTimeout(300);
      await shot(page, `pass-home-${w}-${theme}.png`);
    }
    await page.close();
  }
}

await browser.close();