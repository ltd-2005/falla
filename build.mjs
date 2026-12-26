// Builds the whole site into dist/: node build.mjs
import fs from 'fs';
import * as esbuild from 'esbuild';
import { refresh } from './scripts/photos.mjs';
await refresh(); // web copies of the photos, only what changed
const { default: pages, layout } = await import('./src/pages.mjs');
const PACK = process.argv.includes('--preview'), D = PACK ? 'preview' : 'dist'; // --preview packs the 3D models as text, for hosts that refuse .glb files
fs.rmSync(D, { recursive: true, force: true });
fs.mkdirSync(D, { recursive: true });
for (const f of ['models', 'images']) fs.cpSync(`public/${f}`, `${D}/${f}`, { recursive: true });
if (!PACK) fs.copyFileSync('public/sw.js', `${D}/sw.js`);
if (PACK) for (const f of fs.readdirSync(`${D}/models`)) { fs.writeFileSync(`${D}/models/${f.replace('.glb', '.json')}`, JSON.stringify({ glb: fs.readFileSync(`${D}/models/${f}`).toString('base64') })); fs.rmSync(`${D}/models/${f}`); }
fs.mkdirSync(`${D}/fonts`, { recursive: true });
for (const f of ['zalando-sans', 'zalando-sans-expanded']) fs.copyFileSync(`node_modules/@fontsource-variable/${f}/files/${f}-latin-wght-normal.woff2`, `${D}/fonts/${f}.woff2`);
await esbuild.build({ entryPoints: { main: 'src/js/main.js' }, bundle: true, splitting: true, format: 'esm', minify: true, target: 'es2022', define: { PACKED: String(PACK) }, outdir: D, chunkNames: '[name]-[hash]' });
const chunks = fs.readdirSync(D).filter((f) => /^(stage|chunk)-.*\.js$/.test(f));
for (const p of pages) fs.writeFileSync(`${D}/${p.file}.html`, layout(p, { chunks, packed: PACK }));
await esbuild.build({ entryPoints: { site: 'src/site.css' }, bundle: true, minify: true, external: ['fonts/*'], outdir: D, target: ['chrome115', 'safari16.4', 'firefox128'] });
console.log(pages.length, 'pages built');
