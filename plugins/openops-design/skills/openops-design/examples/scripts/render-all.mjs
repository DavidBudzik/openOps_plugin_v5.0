// render-all.mjs — batch-render every HTML in ./slides/ to a 2× DPR PNG in ./renders/.
//
// Drop this file into the root of a deck working directory (alongside slides/ and
// assets/). Run from that directory:
//
//   PLAYWRIGHT_BROWSERS_PATH=/tmp/pw-browsers node render-all.mjs
//
// (The PLAYWRIGHT_BROWSERS_PATH override is only needed on machines where the
// default ~/.cache/ms-playwright path is full or unwritable — drop it on a clean
// machine.)
//
// Dependencies:
//   npm install playwright
//   PLAYWRIGHT_BROWSERS_PATH=/tmp/pw-browsers npx playwright install chromium-headless-shell

import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const __dirname = path.dirname(new URL(import.meta.url).pathname);
const SLIDES_DIR = path.join(__dirname, 'slides');
const OUT_DIR = path.join(__dirname, 'renders');

await fs.mkdir(OUT_DIR, { recursive: true });

const files = (await fs.readdir(SLIDES_DIR))
  .filter(f => f.endsWith('.html') && !f.endsWith('-chrome.html'))
  .sort();

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1920, height: 1080 },
  deviceScaleFactor: 2,
});

for (const file of files) {
  const inputUrl = 'file://' + path.join(SLIDES_DIR, file);
  const out = path.join(OUT_DIR, file.replace(/\.html$/, '.png'));
  const page = await context.newPage();
  await page.goto(inputUrl);
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(200);
  await page.screenshot({
    path: out,
    fullPage: false,
    omitBackground: false,
    clip: { x: 0, y: 0, width: 1920, height: 1080 },
  });
  await page.close();
  console.log(`✓ ${file} → ${path.basename(out)} (3840×2160 @ 2× DPR)`);
}

await browser.close();
