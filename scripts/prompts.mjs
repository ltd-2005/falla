// Writes PHOTOS.md: node scripts/prompts.mjs <base-url>. It opens every page, measures every frame a photo is shown in, and puts the real crops in the prompts.
import { chromium } from 'playwright-core';
import fs from 'fs';
import { BATCHES, photos } from '../src/photos.mjs';
const B = process.argv[2] || 'http://localhost:8123', list = Object.values(photos), use = Object.fromEntries(list.map((p) => [p.slug, {}])), near = {};
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] }), jobs = fs.readdirSync('dist').filter((f) => f.endsWith('.html')).flatMap((f) => [[f, 1440, 900], [f, 390, 844]]);
await Promise.all([1, 2, 3, 4].map(async () => { for (let j; (j = jobs.shift());) {
  const [f, width, height] = j, c = await b.newContext({ viewport: { width, height }, reducedMotion: 'reduce' }), p = await c.newPage();
  await p.addInitScript(() => { try { sessionStorage.falla = '1'; } catch {} const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; });
  await p.goto(`${B}/${f}`, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1200);
  for (const x of await p.evaluate(() => [...document.querySelectorAll('img[data-f]')].map((i) => { const q = i.parentElement, pill = i.closest('.pill'), full = q.offsetWidth > innerWidth * .9 && q.offsetHeight > innerHeight * .9; return { s: i.dataset.f.replace(/^\d+-|\.\w+$/g, ''), w: Math.min(i.offsetWidth, q.offsetWidth), h: Math.min(i.offsetHeight, q.offsetHeight), k: pill ? 'pill' : full ? (innerWidth < 700 ? 'full screen on a phone' : 'full screen') : '', t: pill ? i.closest('.mq-i').previousElementSibling?.textContent || '' : '' }; }))) { if (!x.w || !x.h) continue; const r = x.w / x.h; use[x.s][x.k || r.toFixed(1)] = r; if (x.t) (near[x.s] ||= new Set()).add(x.t); }
  await c.close(); } }));
await b.close();
const shape = (r) => (r > 2.2 ? 'very wide strip' : r > 1.7 ? 'wide strip' : r > 1.2 ? 'landscape' : r > .9 ? 'square' : r > .65 ? 'portrait' : 'tall sliver'), pc = (v) => Math.round(v * 100);
const RATIO = { 1.6: '16:10', 1.33: '4:3', 1.5: '3:2', .8: '4:5', .75: '3:4' };
const AVOID = 'mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture';
function crops(p) {
  const a = p.w / p.h, u = Object.entries(use[p.slug]), names = [...new Set(u.map(([k, r]) => (k === 'pill' ? 'small headline pill' : /full/.test(k) ? k : shape(r))))], W = Math.min(1, ...u.map(([, r]) => r / a)), Hh = Math.min(1, ...u.filter(([k]) => k !== 'pill').map(([, r]) => a / r)), pill = use[p.slug].pill;
  let s = `Shown as: ${names.join(', ')}.`; if (W < .97) s += ` The tightest crop keeps only the middle ${pc(W)}% of the width.`; if (Hh < .97) s += ` The widest crop keeps the middle ${pc(Hh)}% of the height.`;
  if (pill) s += ` It also sits in a tiny pill beside the moving words "${[...near[p.slug] || []].filter(Boolean).join('" and "')}", where only the middle ${pc(a / pill)}% of the height is left, so the middle band needs one bold, simple shape and no people.`;
  return s + ' Keep everything that matters inside the middle half of the frame, slightly off centre.';
}
const people = list.filter((p) => p.p), pills = list.filter((p) => use[p.slug].pill), bad = people.filter((p) => use[p.slug].pill); if (bad.length) throw Error('people in a pill: ' + bad.map((p) => p.n));
const one = photos['store-isdal'], md = [`# The 50 photos: prompts and rules

All 50 photos were generated from these prompts with Gemini and are on the site. Keep the file for replacements: \`npm run photos -- <folder> --mark\` imports new ones and takes the Gemini star out of the corner. This file is written by \`scripts/prompts.mjs\` from the photo list in \`src/photos.mjs\` and from the frames measured on the built site.

## How to use it

1. Generate one batch in one sitting, with the same tool and the same settings, so its pictures belong together.
2. Copy the whole grey box. Every prompt is complete on its own.
3. Save each picture under the name above its prompt, for example \`${one.file}.jpg\`. The number is the prompt number. JPG, PNG and WebP all work, and the number can be left out.
4. Put them in a folder and run \`npm run photos -- <folder>\`. It crops each picture to its slot, makes the web sizes and never enlarges anything. Add \`--trim\` if a tool left a plain border.

## Batches

| Batch | Photos | What must match |
|---|---|---|
${BATCHES.map((x) => `| ${x.n}. ${x.name} | ${x.from} to ${x.to} | ${x.match} |`).join('\n')}

## How the pictures are cropped

The same picture is reused in several frames: a card, a full-screen header, a square on phones, a wide strip in a list. Each prompt says how much its tightest crop keeps. Keep the subject in the middle half, slightly off centre, and let the outer parts be plain surroundings.

- Photo ${photos.footer.n} fills the whole screen behind the footer. White text sits in its upper left and along the bottom.
- The six shop pictures (${photos['store-kvarnholm'].n} to ${one.n}) are full-screen headers. A phone shows only a tall slice from the middle.
- ${pills.length} pictures also appear in small pills in the moving text bands: ${pills.map((p) => p.n).join(', ')}. None of them has people in it.

## People

${people.length} of ${list.length} pictures have a person: ${people.map((p) => p.n).join(', ')}. Always from behind, at a distance, or cropped at the shoulders. No faces, no blurred faces, nobody looking at the camera.

## Rules for the edges

- The picture fills the canvas to all four edges. No border, frame, rounded corners or bars.
- A prompt cannot remove the corner mark that some tools add. If one shows up, generate again or change tool, and don't save that file.
- Look at all four corners before you save.
`];
for (const x of BATCHES) { md.push(`# Batch ${x.n}: ${x.name} (photos ${x.from} to ${x.to})\n\n${x.match}\n`);
  for (const p of x.photos) { const r = p.w / p.h; md.push(`## ${p.n}. ${p.text.replace(/^Look "(.+?)":.*/, 'Look: $1')}\n\n\`${p.file}.jpg\`, ${RATIO[+r.toFixed(2)]}, ideally ${p.w} x ${p.h} or larger${p.p ? ', with a person' : ''}\n\n\`\`\`text\nPhotograph, aspect ratio ${RATIO[+r.toFixed(2)]}, highest resolution available, ideally ${p.w} x ${p.h} pixels.\nSUBJECT: ${p.s}\nCOMPOSITION: ${p.c} Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.\n${p.p ? `PEOPLE: ${p.p}` : 'PEOPLE: none.'}\nLIGHT AND LOOK: ${x.look}\nCROPS: ${crops(p)}\nEDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.\nAVOID: ${AVOID}.\n\`\`\`\n`); } }
fs.writeFileSync('PHOTOS.md', md.join('\n')); console.log(list.length, 'prompts,', people.length, 'with people,', pills.length, 'in pills');
