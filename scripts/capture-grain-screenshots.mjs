/**
 * PR grain screenshots: 430 + 1440, motion on/off (WebKit for mobile).
 * Usage: node scripts/capture-grain-screenshots.mjs <baseUrl> [outDir]
 */
import { webkit, chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const baseUrl = process.argv[2];
const outDir = process.argv[3] ?? "/opt/cursor/artifacts/pr93-grain";

if (!baseUrl) {
  console.error("Usage: node scripts/capture-grain-screenshots.mjs <baseUrl> [outDir]");
  process.exit(1);
}

async function capture(browserType, viewport, reduced, outName) {
  const browser = await browserType.launch();
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: viewport.width <= 500 ? 3 : 1,
    colorScheme: "dark",
  });
  const page = await context.newPage();
  await page.emulateMedia({
    reducedMotion: reduced ? "reduce" : "no-preference",
  });
  await page.goto(`${baseUrl}/`, { waitUntil: "networkidle", timeout: 120_000 });
  await page.waitForSelector(".ksm-nfp-grain-accent canvas", { timeout: 45_000 });
  await page.waitForTimeout(reduced ? 400 : 1500);
  await mkdir(outDir, { recursive: true });
  const file = path.join(outDir, `${outName}.png`);
  await page.screenshot({ path: file, fullPage: false });
  await browser.close();
  console.log(file);
}

await capture(webkit, { width: 430, height: 932 }, false, "webkit-430-motion");
await capture(webkit, { width: 430, height: 932 }, true, "webkit-430-reduced-motion");
await capture(chromium, { width: 1440, height: 900 }, false, "chromium-1440-motion");
await capture(chromium, { width: 1440, height: 900 }, true, "chromium-1440-reduced-motion");