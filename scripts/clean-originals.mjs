// หลัง build: ลบไฟล์รูปต้นฉบับ (png/jpg) ที่ Astro คัดลอกมาแต่ไม่มีหน้าไหนใช้ -> เว็บจริงมีแต่ WebP
import { readdirSync, readFileSync, unlinkSync, statSync } from 'fs';
import { join } from 'path';
const dist = 'dist';
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const all = walk(dist);
const text = all.filter((f) => /\.(html|xml|txt|css|js|json)$/.test(f)).map((f) => readFileSync(f, 'utf8')).join('\n');
let removed = 0;
for (const f of all) {
  if (!/\/_astro\/.+\.(png|jpe?g|gif)$/i.test(f)) continue;
  if (text.includes(f.slice(dist.length))) continue;
  unlinkSync(f); removed++;
}
console.log(`clean-originals: ลบไฟล์ต้นฉบับที่ไม่ได้ใช้ ${removed} ไฟล์`);
