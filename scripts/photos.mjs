// Photos. "npm run photos -- <folder> [--trim] [--mark]" imports new ones, "npm run photos" only refreshes the web copies.
// A file is matched by its name (5-the-old-sheepfold.jpg or the-old-sheepfold.png), or by its number alone (5.png).
import fs from 'fs';
import path from 'path';
import { createHash } from 'crypto';
import sharp from 'sharp';
import { photos } from '../src/photos.mjs';
const V = 4, WIDTHS = [240, 480, 960, 1440], OUT = 'public/images', STAMP = 'src/photo-files.json';
const list = Object.values(photos), args = process.argv.slice(2), from = args.find((a) => !a.startsWith('--')), only = process.argv[1]?.endsWith('photos.mjs');

// Takes out the star that Gemini lays over the lower right corner. It is white at about 30% strength, always in the same shape and place, so the real pixels can be worked out again.
async function unmark(im, f) {
  const { data, info } = await im.removeAlpha().raw().toBuffer({ resolveWithObject: true }), a = await sharp('scripts/gemini-mark.png').greyscale().raw().toBuffer(), N = 88, W = info.width, x0 = W - 120 - N / 2, y0 = info.height - 120 - N / 2, at = (x, y, c) => ((y0 + y) * W + x0 + x) * 3 + c; // the star's strength is stored times 2.5
  let step = 0, n = 0; for (let y = 1; y < N; y++) for (let x = 1; x < N; x++) { const i = y * N + x, d = a[i] - a[i - 1]; if (Math.abs(d) > 20) { step += Math.sign(d) * (data[at(x, y, 1)] - data[at(x - 1, y, 1)]) / (255 - Math.min(250, data[at(x, y, 1)])); n++; } }
  if (step / n < .02) { console.log(`${f}: no star found, corner left alone`); return sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } }); }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = a[y * N + x] / 255 * .4; if (k) for (let c = 0; c < 3; c++) { const i = at(x, y, c); data[i] = Math.max(0, Math.min(255, Math.round((data[i] - 255 * k) / (1 - k)))); } }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } });
}
async function bring() {
  const files = fs.readdirSync(from).filter((f) => /\.(jpe?g|png|webp|avif|tiff?)$/i.test(f)); let done = 0;
  for (const f of files) {
    const base = path.parse(f).name.toLowerCase(), slug = base.replace(/^\d+[-_ ]*/, ''), num = +base.match(/^\d+/)?.[0];
    const p = list.find((x) => x.slug === slug) || (slug === '' && list.find((x) => x.n === num)); if (!p) { console.log('no slot for', f); continue; }
    let im = sharp(path.join(from, f)).rotate().toColourspace('srgb'); if (args.includes('--trim')) im = sharp(await im.trim({ threshold: 12 }).toBuffer());
    if (args.includes('--mark')) im = (await unmark(im, f)).png();
    const buf = await im.toBuffer(), m = await sharp(buf).metadata(), r = p.w / p.h, w = Math.floor(Math.min(m.width, m.height * r)), W = Math.min(p.w, w); // cropped to the slot, never enlarged
    if (W < p.w * .7) console.log(`${f} is small: ${W} px wide, ${p.w} is ideal. It will look soft on large screens.`);
    await sharp(buf).resize(W, Math.round(W / r), { fit: 'cover' }).jpeg({ quality: 97, chromaSubsampling: '4:4:4' }).toFile(`photos/.new.jpg`); fs.renameSync('photos/.new.jpg', `photos/${p.file}.jpg`); done++;
  }
  console.log(done, 'photos imported');
}
// quality goes up until the copy is a close match of the original (structural similarity 0.97, never below quality 82)
function ssim(a, b, w, h) { let s = 0, n = 0; for (let y = 0; y + 8 <= h; y += 4) for (let x = 0; x + 8 <= w; x += 4) { let A = 0, B = 0, AA = 0, BB = 0, AB = 0; for (let j = 0; j < 8; j++) { let i = (y + j) * w + x; for (let k = 0; k < 8; k++, i++) { const p = a[i], q = b[i]; A += p; B += q; AA += p * p; BB += q * q; AB += p * q; } } A /= 64; B /= 64; const va = AA / 64 - A * A, vb = BB / 64 - B * B, c = AB / 64 - A * B; s += ((2 * A * B + 6.5) * (2 * c + 58.5)) / ((A * A + B * B + 6.5) * (va + vb + 58.5)); n++; } return s / n; }
// a tiny blurred copy that travels inside the page, for backgrounds that are meant to be soft
const soft = async (e, src) => ({ ...e, t: 'data:image/webp;base64,' + (await sharp(src).resize(40).blur(1.2).webp({ quality: 60 }).toBuffer()).toString('base64') });
async function encode(p, prev) {
  const file = `photos/${p.file}.jpg`, src = fs.readFileSync(file), hash = createHash('sha1').update(src).update(String(V)).digest('hex').slice(0, 8);
  if (prev?.hash === hash && prev.w.every((w) => fs.existsSync(`${OUT}/${prev.f}-${w}.webp`))) return prev.t ? prev : soft(prev, src);
  const m = await sharp(src).metadata(), ws = [...WIDTHS.filter((w) => w < m.width * .85), m.width], f = `${p.file}.${hash}`;
  for (const w of ws) {
    const ref = sharp(src).resize(w).removeAlpha(), raw = await ref.clone().greyscale().raw().toBuffer({ resolveWithObject: true }); let out;
    for (let q = 82; q <= 94; q += 4) { out = await ref.clone().webp({ quality: q, smartSubsample: true, effort: 5 }).toBuffer(); const g = await sharp(out).greyscale().raw().toBuffer(); if (ssim(raw.data, g, raw.info.width, raw.info.height) >= .97) break; }
    fs.writeFileSync(`${OUT}/${f}-${w}.webp`, out);
  }
  const { channels } = await sharp(src).resize(32).stats(), c = '#' + channels.slice(0, 3).map((x) => Math.round(x.mean).toString(16).padStart(2, '0')).join('');
  return soft({ f, hash, w: ws, r: +(m.width / m.height).toFixed(4), c }, src);
}
export async function refresh() {
  fs.mkdirSync(OUT, { recursive: true }); const old = fs.existsSync(STAMP) ? JSON.parse(fs.readFileSync(STAMP)) : {}, res = {}, q = [...list]; let fresh = 0;
  await Promise.all([1, 2, 3, 4].map(async () => { for (let p; (p = q.shift());) { res[p.id] = await encode(p, old[p.id]); if (res[p.id] !== old[p.id]) fresh++; } }));
  const keep = new Set(Object.values(res).flatMap((e) => e.w.map((w) => `${e.f}-${w}.webp`))); for (const f of fs.readdirSync(OUT)) if (!keep.has(f)) fs.rmSync(`${OUT}/${f}`);
  if (fresh || !fs.existsSync(STAMP)) fs.writeFileSync(STAMP, JSON.stringify(Object.fromEntries(list.map((p) => [p.id, res[p.id]])), null, 1));
  console.log(`${list.length} photos, ${fresh} encoded again`); return res;
}
if (only) { if (from) await bring(); await refresh(); }
