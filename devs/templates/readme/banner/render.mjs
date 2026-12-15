// Gera os banners de README: node render.mjs [nome...]  →  out/<nome>.png (2560×640)
import { readFile, mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { chromium } from 'playwright-core';

const dir = path.dirname(new URL(import.meta.url).pathname);
const only = process.argv.slice(2);
const banners = JSON.parse(await readFile(path.join(dir, 'banners.json'), 'utf8'))
  .filter((b) => only.length === 0 || only.includes(b.out));

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const page = await browser.newPage({ viewport: { width: 1280, height: 320 }, deviceScaleFactor: 2 });
await mkdir(path.join(dir, 'out'), { recursive: true });
for (const b of banners) {
  await page.goto(pathToFileURL(path.join(dir, 'banner.html')).href);
  // a logo vai como data URL: imagem de file:// suja o canvas e o recorte falha
  const logo = `data:image/png;base64,${(await readFile(path.join(dir, b.logo))).toString('base64')}`;
  await page.evaluate((cfg) => window.render(cfg), { ...b, logo });
  await page.screenshot({ path: path.join(dir, 'out', `${b.out}.png`) });
  console.log(`out/${b.out}.png`);
}
await browser.close();
