// Reduz os PNGs de out/ para paleta (gradiente com dither), sem mudar o tamanho em pixels.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
const dir = path.join(path.dirname(new URL(import.meta.url).pathname), 'out');
for (const f of (await readdir(dir)).filter((f) => f.endsWith('.png'))) {
  const src = await readFile(path.join(dir, f));
  const out = await sharp(src).png({ palette: true, quality: 95, effort: 10, dither: 1 }).toBuffer();
  await writeFile(path.join(dir, f), out);
  console.log(f, Math.round(src.length / 1024), '→', Math.round(out.length / 1024), 'KB');
}
