#!/usr/bin/env node
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { webkit } from "playwright";

const OUT = process.env.OUT || "/opt/cursor/artifacts";
const base = process.env.BASE || "https://kylesmcauliffe.com";

const viewports = [
  { w: 390, h: 844 },
  { w: 430, h: 932 },
];

mkdirSync(OUT, { recursive: true });
const browser = await webkit.launch();

async function shot(page, name) {
  const out = join(OUT, name);
  await page.screenshot({ path: out, fullPage: false });
  console.log("saved", out);
}

async function shotLocator(locator, name) {
  const out = join(OUT, name);
  await locator.screenshot({ path: out });
  console.log("saved", out);
}

for (const vp of viewports) {
  const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h } });
  await page.goto(`${base}/`, { waitUntil: "networkidle", timeout: 120000 });
  await page.evaluate(() => {
    document.documentElement.dataset.theme = "dark";
  });
  await page.evaluate(() => document.fonts?.ready);
  await page.waitForTimeout(900);

  await shot(page, `home-${vp.w}-dark.png`);

  await page.getByLabel("Open section menu").click();
  await page.waitForTimeout(500);
  await shot(page, `home-${vp.w}-menu.png`);
  await page.getByLabel("Close").click();
  await page.waitForTimeout(300);

  for (const slug of ["cardinal", "pantheon", "rainfall-health", "artometrics"]) {
    const tile = page.locator(`.ksm-nfp-tile--${slug === "rainfall-health" ? "rainfall" : slug}`);
    await shotLocator(tile, `tile-${slug.replace("-health", "")}-${vp.w}.png`);
  }

  for (const hub of ["cardinal", "pantheon", "rainfall-health"]) {
    await page.goto(`${base}/projects/${hub}`, { waitUntil: "networkidle", timeout: 120000 });
    await page.evaluate(() => {
      document.documentElement.dataset.theme = "dark";
    });
    await page.waitForTimeout(600);
    await shot(page, `hub-${hub.replace("-health", "")}-${vp.w}.png`);
  }

  await page.close();
}

await browser.close();