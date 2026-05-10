// convert-to-pdf.mjs — convert a .pptx into a clean send-ready .pdf via LibreOffice.
//
// Usage: node convert-to-pdf.mjs <input.pptx> [<output-dir>]
//
// Writes <input>.pdf next to the source by default, or into <output-dir> if provided.
// Requires LibreOffice's `soffice` binary on PATH (most macOS installs ship it at
// /Applications/LibreOffice.app/Contents/MacOS/soffice — symlink it or override
// LIBREOFFICE_BIN env var).
//
// Why LibreOffice and not a Node-native PDF library: PowerPoint's .pptx format is
// big and quirky, and LibreOffice's Impress export gets text positioning, image
// compression, and embedded font handling right in a way that smaller libs don't.
// On a fresh sandbox this script is the single dependency you can lean on.

import { spawn } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';

const [, , input, outDir = path.dirname(input ?? '')] = process.argv;
if (!input) {
  console.error('Usage: node convert-to-pdf.mjs <input.pptx> [<output-dir>]');
  process.exit(1);
}
const inputAbs = path.resolve(input);
if (!existsSync(inputAbs)) { console.error(`Not found: ${inputAbs}`); process.exit(1); }
const outAbs = path.resolve(outDir);
await fs.mkdir(outAbs, { recursive: true });

const soffice = process.env.LIBREOFFICE_BIN ?? 'soffice';
const args = ['--headless', '--convert-to', 'pdf', '--outdir', outAbs, inputAbs];

await new Promise((resolve, reject) => {
  const child = spawn(soffice, args, { stdio: 'inherit' });
  child.on('exit', code => code === 0 ? resolve() : reject(new Error(`soffice exited ${code}`)));
  child.on('error', reject);
});

const outFile = path.join(outAbs, path.basename(inputAbs).replace(/\.pptx?$/i, '.pdf'));
const stat = await fs.stat(outFile);
console.log(`Wrote ${outFile} (${(stat.size / 1024) | 0} KB)`);
