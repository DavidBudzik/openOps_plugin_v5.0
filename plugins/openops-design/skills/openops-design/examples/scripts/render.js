// render.js — Playwright renderer for OpenOps collateral
// Usage: node render.js <input.html> <output.png> <width> <height>
// Example: node render.js ../collateral/linkedin-banner.html out.png 1584 396
//
// Dependencies: npm init -y && npm install playwright && npx playwright install chromium
// Node 18+ required. Run as ES module — add "type": "module" to package.json or save as .mjs
//
// Collateral: render at 2× DPR (deviceScaleFactor: 2) for retina output.
// Web UI:     drop deviceScaleFactor or set to 1 — it's the actual web.

import { chromium } from 'playwright';

const [, , inputHtml, outputPng, w, h] = process.argv;

if (!inputHtml || !outputPng || !w || !h) {
  console.error('Usage: node render.js <input.html> <output.png> <width> <height>');
  process.exit(1);
}

const width  = parseInt(w, 10);
const height = parseInt(h, 10);

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width, height },
  deviceScaleFactor: 2,
});
const page = await context.newPage();
await page.goto('file://' + new URL(inputHtml, import.meta.url).pathname);
await page.waitForLoadState('networkidle');
await page.screenshot({ path: outputPng, fullPage: false, omitBackground: false });
await browser.close();

console.log(`Wrote ${outputPng} at ${width * 2}×${height * 2} (2× DPR)`);
