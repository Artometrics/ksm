/**
 * Glass-folder menu screenshots (projects overlay open).
 * Usage: node scripts/capture-glass-menu-screenshots.mjs <baseUrl> [outDir]
 */
import { webkit, chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const baseUrl = process.argv[2];
const outDir = process.argv[3] ?? "/opt/cursor/artifacts/glass-menu";

if (!baseUrl) {
  console.error("Usage: node scripts/capture-glass-menu-screenshots.mjs <baseUrl> [outDir]");
  process.exit(1);
}

async function capture(browserType, viewport, name) {
  const browser = await browserType.launch();
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: viewport.width <= 500 ? 3 : 1,
    colorScheme: "dark",
  });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/`, { waitUntil: "networkidle", timeout: 120_000 });
  const menuBtn = page.locator('button[aria-controls="ksm-nfp-menu-overlay"]');
  await menuBtn.click();
  await page.waitForSelector("#ksm-nfp-menu-overlay .ksm-nfp-menu-card--project", {
    timeout: 30_000,
  });
  await page.waitForTimeout(800);
  await mkdir(outDir, { recursive: true });
  const file = path.join(outDir, `${name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  await browser.close();
  console.log(file);
}

await capture(webkit, { width: 430, height: 932 }, "webkit-430-glass-menu");
await capture(chromium, { width: 1440, height: 900 }, "chromium-1440-glass-menu");