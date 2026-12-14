/**
 * Verify Truchet grain canvas on WebKit (mobile Safari proxy).
 * Usage: node scripts/verify-grain-webkit.mjs [baseUrl]
 */
import { webkit } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const baseUrl = process.argv[2] ?? "http://127.0.0.1:4173";
const outDir = "/opt/cursor/artifacts/grain-webkit-verify";

async function shot(page, name) {
  await mkdir(outDir, { recursive: true });
  const file = path.join(outDir, `${name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  return file;
}

async function assertCanvas(page) {
  const info = await page.evaluate(() => {
    try {
      const wrap = document.querySelector(".ksm-nfp-grain-accent");
      const canvas = wrap?.querySelector("canvas");
      if (!wrap || !canvas) {
        return { ok: false, reason: "missing wrap or canvas" };
      }
      const style = getComputedStyle(wrap);
      if (style.display === "none" || style.visibility === "hidden") {
        return { ok: false, reason: `wrap hidden display=${style.display}` };
      }
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) {
        return { ok: false, reason: `canvas size ${rect.width}x${rect.height}` };
      }
      const gl =
        canvas.getContext("webgl") ||
        canvas.getContext("webgl2") ||
        canvas.getContext("experimental-webgl");
      if (!gl) {
        return { ok: false, reason: "no webgl context" };
      }
      return {
        ok: true,
        opacity: style.opacity,
        w: rect.width,
        h: rect.height,
        static: wrap.classList.contains("ksm-nfp-grain-accent--static"),
      };
    } catch (e) {
      return { ok: false, reason: String(e) };
    }
  });
  if (!info?.ok) {
    throw new Error(`Canvas check failed: ${info?.reason ?? "no result"}`);
  }
  return info;
}

const browser = await webkit.launch();
const context = await browser.newContext({
  viewport: { width: 430, height: 932 },
  deviceScaleFactor: 3,
  colorScheme: "dark",
});
const page = await context.newPage();

try {
  for (const reduced of [false, true]) {
    await page.emulateMedia({
      reducedMotion: reduced ? "reduce" : "no-preference",
    });
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle", timeout: 120_000 });
    await page.waitForSelector(".ksm-nfp-grain-accent canvas", { timeout: 30_000 });
    await page.waitForTimeout(1200);
    await assertCanvas(page);
    const tag = reduced ? "430-reduced-motion" : "430-motion";
    const file = await shot(page, tag);
    console.log(`OK ${tag} -> ${file}`);
  }
} finally {
  await browser.close();
}