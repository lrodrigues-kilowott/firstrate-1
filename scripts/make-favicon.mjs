// Builds the favicon set from the "f" of the logo mark (the full wordmark is unreadable at 16-32 px)
import sharp from 'sharp';
import fs from 'node:fs';
const BG = { r: 0, g: 51, b: 40, alpha: 1 };
const src = 'public/assets/img/logo-white.webp'; // 1000x275 white wordmark on transparent; the first glyph (the "fi" ligature) is columns 29-158
const cut = await sharp(src).extract({ left: 29, top: 0, width: 130, height: 275 }).toBuffer();
const f = await sharp(cut).trim().toBuffer();
const square = async (size) => {
  const h = Math.round(size * 0.66);
  const glyph = await sharp(f).resize({ height: h }).toBuffer();
  const m = await sharp(glyph).metadata();
  return sharp({ create: { width: size, height: size, channels: 4, background: BG } })
    .composite([{ input: glyph, left: Math.round((size - m.width) / 2), top: Math.round((size - h) / 2) }]).png().toBuffer();
};
fs.mkdirSync('public/assets/icons', { recursive: true });
fs.writeFileSync('public/assets/icons/apple-touch-icon.png', await square(180));
fs.writeFileSync('public/assets/icons/icon-192.png', await square(192));
fs.writeFileSync('public/assets/icons/icon-512.png', await square(512));
const p32 = await square(32), p48 = await square(48);
fs.writeFileSync('public/assets/icons/favicon-32.png', p32);
// ICO container holding two PNG images (16 and 32 px sizes are covered by 32/48)
const imgs = [p32, p48]; const sizes = [32, 48];
const head = Buffer.alloc(6); head.writeUInt16LE(1, 2); head.writeUInt16LE(imgs.length, 4);
let off = 6 + 16 * imgs.length; const dir = [];
imgs.forEach((b, i) => { const e = Buffer.alloc(16); e[0] = sizes[i]; e[1] = sizes[i]; e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(b.length, 8); e.writeUInt32LE(off, 12); off += b.length; dir.push(e); });
fs.writeFileSync('public/favicon.ico', Buffer.concat([head, ...dir, ...imgs]));
console.log('favicons written');
