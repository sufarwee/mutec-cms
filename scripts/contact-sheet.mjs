// สร้างภาพรวม (contact sheet) ของรูปในโฟลเดอร์ เพื่อดูทีละหลายรูป: bun scripts/contact-sheet.mjs <dir> <out.jpg> [cols]
import sharp from 'sharp';
import { readdirSync } from 'fs';
const [dir, out, cols = 6] = process.argv.slice(2);
const files = readdirSync(dir).filter(f => /\.(png|jpe?g|webp|gif)$/i.test(f)).sort();
const C = 260, H = 260 + 22;
const tiles = await Promise.all(files.map(async (f, i) => {
  const m = await sharp(`${dir}/${f}`).metadata();
  const img = await sharp(`${dir}/${f}`).resize(C, C - 4, { fit: 'contain', background: '#eee' }).png().toBuffer();
  const label = Buffer.from(`<svg width="${C}" height="22"><rect width="100%" height="100%" fill="#222"/><text x="4" y="15" font-size="13" fill="#fff" font-family="Menlo">${i} ${f.slice(0, 6)} ${m.width}x${m.height}</text></svg>`);
  return [{ input: img, left: (i % cols) * C, top: Math.floor(i / cols) * H }, { input: label, left: (i % cols) * C, top: Math.floor(i / cols) * H + C - 4 }];
}));
const rows = Math.ceil(files.length / cols);
await sharp({ create: { width: cols * C, height: rows * H, channels: 3, background: '#fff' } }).composite(tiles.flat()).jpeg({ quality: 70 }).toFile(out);
console.log(files.map((f, i) => `${i} ${f}`).join('\n'));
