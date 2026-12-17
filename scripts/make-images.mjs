// Builds responsive WebP variants (public/assets/img/r/) and src/data/image-meta.json (intrinsic size + variants).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
const dir = 'public/assets/img', out = path.join(dir, 'r');
fs.mkdirSync(out, { recursive: true });
const WIDTHS = [480, 800, 1200, 1600];
const meta = {};
for (const f of fs.readdirSync(dir)) {
  const p = path.join(dir, f);
  if (!fs.statSync(p).isFile() || !/\.(webp|jpe?g|png)$/i.test(f)) continue;
  const m = await sharp(p).metadata();
  const base = f.replace(/\.[^.]+$/, '');
  const variants = [];
  if (!/^logo|logo|Moreld|Sekal|miles_|SiraKvina/i.test(f) && m.width > 520) {
    for (const w of WIDTHS.filter(w => w < m.width)) {
      const name = `${base}-${w}.webp`;
      await sharp(p).resize({ width: w }).webp({ quality: 74 }).toFile(path.join(out, name));
      variants.push({ w, file: `r/${name}` });
    }
  }
  variants.push({ w: m.width, file: f });
  meta[f] = { width: m.width, height: m.height, variants };
}
fs.writeFileSync('src/data/image-meta.json', JSON.stringify(meta, null, 1));
console.log(Object.keys(meta).length, 'images processed');
