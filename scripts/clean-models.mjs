// Cleans the downloaded garments and packs them for the web: full copies, and "-lite" ones for phones and slow links.
// node scripts/clean-models.mjs <folder with the original coat.glb, jacket.glb, beanie.glb>
// Shapes: spikes and ragged openings smoothed, seams closed, the jacket gets two matching sleeves.
// Pictures: the coat keeps only its colour, evened out and without the zip pull and labels. The weave is a small tile of its own (red and green = slope, blue = height).
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { meshopt, dequantize, prune } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'fs';
await MeshoptEncoder.ready; await MeshoptDecoder.ready; const from = process.argv[2], T = 2048;
const io = () => new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });

// ---- cloth tiles, 512 px, seamless
const S = 512, wrap = (i) => (i + S) % S; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function noise(cells) { const g = Float32Array.from({ length: cells * cells }, rnd), o = new Float32Array(S * S), f = (t) => t * t * (3 - 2 * t); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const u = x / S * cells, v = y / S * cells, a = u | 0, b = v | 0, s = f(u - a), t = f(v - b), G = (i, j) => g[(j % cells) * cells + i % cells]; o[y * S + x] = (G(a, b) * (1 - s) + G(a + 1, b) * s) * (1 - t) + (G(a, b + 1) * (1 - s) + G(a + 1, b + 1) * s) * t; } return o; }
async function tile(height, depth) {
  const o = Buffer.alloc(S * S * 3); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const h = (i, j) => height[wrap(j) * S + wrap(i)], dx = (h(x + 1, y) - h(x - 1, y)) * depth, dy = (h(x, y + 1) - h(x, y - 1)) * depth, l = Math.hypot(dx, dy, 1), k = (y * S + x) * 3; o[k] = 127.5 - dx / l * 127; o[k + 1] = 127.5 - dy / l * 127; o[k + 2] = Math.max(0, Math.min(1, height[y * S + x])) * 255; }
  return sharp(o, { raw: { width: S, height: S, channels: 3 } }).webp({ quality: 88, smartSubsample: true, effort: 6 }).toBuffer();
}
const make = (f) => { const h = new Float32Array(S * S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) h[y * S + x] = f(x, y, y * S + x); return h; }, TAU = Math.PI * 2;
const n16 = noise(16), n64 = noise(64), n170 = noise(170), n23 = noise(23);
const CLOTH = {
  coat: () => tile(make((x, y, i) => { const m = x % 128, z = m < 64 ? m : 128 - m, gap = Math.min(m % 64, 64 - (m % 64)), d = Math.sin(((z + y) / 16) * TAU + n64[i] * 1.6) * Math.min(1, gap / 4); return .5 + .2 * d + .42 * (n170[i] - .5) + .2 * (n64[i] - .5) + .1 * (n16[i] - .5); }), 2.4), // brushed herringbone
  jacket: () => tile(make((x, y, i) => { const a = Math.sin((x / 16) * TAU + n64[i] * 1.4), c = Math.sin((y / 16) * TAU + n64[i] * 1.4), over = ((x >> 4) + (y >> 4)) % 2 ? a : c; return .5 + .16 * over + .4 * (n170[i] - .5) + .3 * (n64[i] - .5) + .16 * (n23[i] - .5); }), 2.4), // plain woven tweed
  beanie: () => tile(make((x, y, i) => { const u = (x % 128) / 128, rib = Math.pow(Math.max(0, Math.sin(u * Math.PI)), .7), side = Math.abs(((u * 2) % 1) - .5) * 2, st = .5 + .5 * Math.cos((y / 32 + side * .55) * TAU); return .1 + .62 * rib + .2 * st * rib * (1 - .5 * side) + .1 * (n170[i] - .5) + .05 * (n64[i] - .5); }), 9), // 2x2 rib with knit stitches
};

// ---- shapes
function weld(prim) { const P = prim.getAttribute('POSITION'), n = P.getCount(), ids = new Int32Array(n), m = new Map(), v = []; const box = [P.getMin([]), P.getMax([])], q = 1e5 / Math.max(...box[1].map((x, i) => x - box[0][i])); for (let i = 0; i < n; i++) { const e = P.getElement(i, []), k = e.map((x) => Math.round(x * q)).join(); let j = m.get(k); if (j === undefined) { m.set(k, j = v.length); v.push(e); } ids[i] = j; } return { ids, v }; }
function smooth(prim, { rounds, edge = 0, spots = null, spotRounds = 0, slide = false }) {
  const { ids, v } = weld(prim), I = prim.getIndices().getArray(), E = new Map(), nb = v.map(() => new Set()), rim = v.map(() => new Set());
  for (let i = 0; i < I.length; i += 3) for (let j = 0; j < 3; j++) { const a = ids[I[i + j]], b = ids[I[i + (j + 1) % 3]]; if (a === b) continue; nb[a].add(b); nb[b].add(a); const k = a < b ? a + '_' + b : b + '_' + a; E.set(k, (E.get(k) || 0) + 1); }
  for (const [k, c] of E) if (c === 1) { const [a, b] = k.split('_').map(Number); rim[a].add(b); rim[b].add(a); }
  const N = nb.map((s) => [...s]), B = rim.map((s) => [...s]);
  const nrm = v.map(() => [0, 0, 0]); for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [0, 1, 2].map((j) => ids[I[i + j]]), p = v[a], q = v[b].map((x, k) => x - p[k]), r = v[c].map((x, k) => x - p[k]), f = [q[1] * r[2] - q[2] * r[1], q[2] * r[0] - q[0] * r[2], q[0] * r[1] - q[1] * r[0]]; for (const w of [a, b, c]) for (let k = 0; k < 3; k++) nrm[w][k] += f[k]; } for (const n of nrm) { const l = Math.hypot(...n) || 1; for (let k = 0; k < 3; k++) n[k] /= l; }
  // inside the cloth points move only in and out, so the weave is not dragged along
  const step = (k, pick) => { const o = v.map((p, i) => { const l = pick(i); if (!l || l.length < 2) return p; const c = [0, 0, 0]; for (const j of l) for (let a = 0; a < 3; a++) c[a] += v[j][a] / l.length; const d = p.map((x, a) => (c[a] - x) * k); if (!slide && !B[i].length) { const s = d[0] * nrm[i][0] + d[1] * nrm[i][1] + d[2] * nrm[i][2]; return p.map((x, a) => x + nrm[i][a] * s); } return p.map((x, a) => x + d[a]); }); for (let i = 0; i < v.length; i++) v[i] = o[i]; };
  for (let r = 0; r < edge; r++) { step(.5, (i) => (B[i].length ? B[i] : null)); step(-.51, (i) => (B[i].length ? B[i] : null)); } // openings, along their own rim
  for (let r = 0; r < rounds; r++) { const p = (i) => (!B[i].length ? N[i] : edge ? B[i] : null); step(.5, p); step(-.525, p); }
  if (spots) { const hit = v.map(() => false), U = prim.getAttribute('TEXCOORD_0'); ids.forEach((w, i) => { const t = U.getElement(i, []); if (spots.some(([x, y, r]) => Math.hypot(t[0] * T - x, t[1] * T - y) < r)) hit[w] = true; }); for (let r = 0; r < spotRounds; r++) step(.6, (i) => (hit[i] ? N[i] : null)); }
  const P = prim.getAttribute('POSITION'); ids.forEach((w, i) => P.setElement(i, v[w]));
}
function normals(prim, doc, rounds = 0) { // one shared normal per point, so no seam shows
  const { ids, v } = weld(prim), I = prim.getIndices().getArray(), n = v.map(() => [0, 0, 0]), nb = v.map(() => new Set());
  for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [0, 1, 2].map((j) => ids[I[i + j]]), p = v[a], q = v[b].map((x, k) => x - p[k]), r = v[c].map((x, k) => x - p[k]), f = [q[1] * r[2] - q[2] * r[1], q[2] * r[0] - q[0] * r[2], q[0] * r[1] - q[1] * r[0]]; for (const w of [a, b, c]) for (let k = 0; k < 3; k++) n[w][k] += f[k]; nb[a].add(b).add(c); nb[b].add(a).add(c); nb[c].add(a).add(b); }
  const unit = (x) => { const l = Math.hypot(...x) || 1; return x.map((y) => y / l); }; let u = n.map(unit); for (let r = 0; r < rounds; r++) u = u.map((x, i) => { const s = x.map((y) => y * 2); for (const j of nb[i]) for (let k = 0; k < 3; k++) s[k] += u[j][k] * .5; return unit(s); });
  const o = new Float32Array(ids.length * 3); ids.forEach((w, i) => o.set(u[w], i * 3)); prim.setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(o).setBuffer(doc.getRoot().listBuffers()[0]));
}

// ---- jacket: drop the odd left sleeve, reshape the right one, mirror it
function sleeves(doc) {
  const prims = doc.getRoot().listNodes().filter((n) => /Object_(9|10)$/.test(n.getMesh()?.getName() || '')).map((n) => n.getMesh().listPrimitives()[0]), pos = [], uv = [], idx = [], arm = [], C = 3.9; // x is across the body here
  for (const p of prims) { const P = p.getAttribute('POSITION'), U = p.getAttribute('TEXCOORD_0'), I = p.getIndices().getArray(), n = P.getCount(), u = [...Array(n).keys()], f = (x) => { while (u[x] !== x) x = u[x] = u[u[x]]; return x; };
    for (let i = 0; i < I.length; i += 3) { u[f(I[i])] = f(I[i + 1]); u[f(I[i + 1])] = f(I[i + 2]); }
    const G = {}; for (let i = 0; i < n; i++) { const g = (G[f(i)] ??= { n: 0, a: 1e9, b: -1e9, top: -1e9, low: 1e9 }), e = P.getElement(i, []); g.n++; g.a = Math.min(g.a, e[0]); g.b = Math.max(g.b, e[0]); }
    const map = new Int32Array(n).fill(-1); for (let i = 0; i < n; i++) { const g = G[f(i)]; if (g.n < 200 || g.b < -13) continue; map[i] = pos.length; pos.push(P.getElement(i, [])); uv.push(U.getElement(i, [])); arm.push(g.a > 20 ? (g.n === 3270 || g.n === 5551 || g.n === 784 || g.n === 359 ? 2 : 1) : 0); }
    for (let i = 0; i < I.length; i += 3) if (map[I[i]] >= 0) idx.push(map[I[i]], map[I[i + 1]], map[I[i + 2]]); }
  const H = 1, D = 2, sg = 1; // height is y
  const h = (p) => p[H] * sg, bins = {}; pos.forEach((p, i) => { if (arm[i] !== 2) return; const b = (bins[Math.round(h(p) / 4)] ??= [0, 0, 0]); b[0] += p[0]; b[1] += p[D]; b[2]++; });
  const ax = (y) => { const k = y / 4, a = Math.floor(k), g = (j) => { const b = bins[j] || bins[j + 1] || bins[j - 1]; return b ? [b[0] / b[2], b[1] / b[2]] : null; }, p = g(a), q = g(a + 1) || p; return p && q ? p.map((x, i) => x + (q[i] - x) * (k - a)) : null; };
  pos.forEach((p, i) => { if (!arm[i]) return; const y = h(p); if (arm[i] === 2) { const c = ax(y), t = Math.max(0, Math.min(1, (104 - y) / 14)), w = 1 + .2 * t; if (c) { p[0] = c[0] + (p[0] - c[0]) * w; p[D] = c[1] + (p[D] - c[1]) * w; } } // the forearm is fuller
    const top = 141, k = y < top ? .86 : 1, y2 = top - (top - y) * k; p[0] -= Math.max(0, top - y) * .13; p[H] = y2 * sg; }); // and the sleeve shorter, a little closer to the body
  const m = new Int32Array(pos.length).fill(-1), n0 = pos.length; for (let i = 0; i < n0; i++) if (arm[i]) { m[i] = pos.length; pos.push(pos[i].map((x, k) => (k ? x : 2 * C - x))); uv.push(uv[i]); }
  for (let i = 0, l = idx.length; i < l; i += 3) if (m[idx[i]] >= 0) idx.push(m[idx[i]], m[idx[i + 2]], m[idx[i + 1]]);
  const buf = doc.getRoot().listBuffers()[0], [a, b] = prims; a.setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(new Float32Array(pos.flat())).setBuffer(buf)).setAttribute('TEXCOORD_0', doc.createAccessor().setType('VEC2').setArray(new Float32Array(uv.flat())).setBuffer(buf)).setIndices(doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(idx)).setBuffer(buf)); a.setAttribute('NORMAL', null);
  doc.getRoot().listNodes().find((n) => /Object_10$/.test(n.getMesh()?.getName() || '')).dispose();
}

// ---- coat: colour only
const SPOTS = [[1068, 1562, 60], [47, 1127, 40]]; // zip pull, metal label
const BUTTONS = [[1422, 1069, .0165], [424, 1483, .0165], [493, 1667, .0165], [1912, 1225, .0135], [688, 1484, .0135]]; // smoothed away and modelled again
const ALL = [...SPOTS, ...BUTTONS.map(([x, y]) => [x, y, 30])];
async function coatColour(prim) {
  const src = await sharp(prim.getMaterial().getBaseColorTexture().getImage()).removeAlpha().raw().toBuffer(), U = prim.getAttribute('TEXCOORD_0'), I = prim.getIndices().getArray(), on = new Float32Array(T * T);
  for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [0, 1, 2].map((j) => U.getElement(I[i + j], []).map((x) => x * T)), d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (!d) continue; const lo = (k) => Math.max(0, Math.floor(Math.min(a[k], b[k], c[k]))), hi = (k) => Math.min(T - 1, Math.ceil(Math.max(a[k], b[k], c[k])));
    for (let y = lo(1); y <= hi(1); y++) for (let x = lo(0); x <= hi(0); x++) { const s = ((x - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (y - a[1])) / d, t = ((b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1])) / d; if (s >= 0 && t >= 0 && s + t <= 1) on[y * T + x] = 1; } }
  const lum = new Float32Array(T * T), red = new Float32Array(T * T); for (let i = 0; i < T * T; i++) { const [r, g, b] = [src[i * 3], src[i * 3 + 1], src[i * 3 + 2]]; lum[i] = .3 * r + .59 * g + .11 * b; if (r > 1.45 * g && r > 1.35 * b && r > 60) red[i] = 1; }
  const blur = (s, r) => { let a = s; for (let n = 0; n < 3; n++) for (const [d, e] of [[1, T], [T, 1]]) { const o = new Float32Array(T * T); for (let l = 0; l < T; l++) { let q = 0; for (let k = -r; k <= r; k++) q += a[l * e + Math.max(0, Math.min(T - 1, k)) * d]; for (let k = 0; k < T; k++) { o[l * e + k * d] = q / (2 * r + 1); q += a[l * e + Math.min(T - 1, k + r + 1) * d] - a[l * e + Math.max(0, k - r) * d]; } } a = o; } return a; };
  const near = (w, r) => { const a = blur(lum.map((x, i) => x * w[i]), r), b = blur(w, r); return a.map((x, i) => (b[i] > 1e-3 ? x / b[i] : 0)); }, R = blur(red, 5);
  const ok = on.slice(); for (const [x, y, r] of ALL) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j < r * r && y + j >= 0 && x + i >= 0) ok[(y + j) * T + x + i] = 0;
  const fine = near(ok, 2), mid = near(ok, 14), wide = near(ok, 46), far = near(ok, 160); let mean = 0, n = 0; for (let i = 0; i < T * T; i++) if (on[i]) { mean += lum[i]; n++; } mean /= n;
  const L = new Float32Array(T * T);
  for (let i = 0; i < T * T; i++) { const w = wide[i] || far[i] || mean, b = (ok[i] && fine[i]) || mid[i] || w; let l = mean * Math.pow(w / mean, .5) * Math.pow(b / w, .65); if (R[i] > .04) l += (26 - l) * Math.min(1, R[i] * 8); L[i] = Math.max(14, Math.min(190, l)); }
  const each = (x, y, r, f) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d <= r && y + j >= 0 && y + j < T && x + i >= 0 && x + i < T) f((y + j) * T + x + i, d, i, j); } };
  for (const [x, y, r] of ALL) { let s = 0, c = 0; each(x, y, r + 50, (i, d) => { if (ok[i] && L[i] > mean * .8) { s += L[i]; c++; } }); const v = c ? s / c : mean; each(x, y, r, (i, d) => { const k = Math.min(1, (r - d) / 16); L[i] += (v - L[i]) * k; }); }
  const o = Buffer.alloc(T * T * 3); for (let i = 0; i < T * T; i++) { o[i * 3] = Math.min(255, L[i] * 1.06); o[i * 3 + 1] = L[i]; o[i * 3 + 2] = L[i] * .93; }
  return sharp(o, { raw: { width: T, height: T, channels: 3 } });
}

function buttons(doc, prim) {
  const P = prim.getAttribute('POSITION'), U = prim.getAttribute('TEXCOORD_0'), I = prim.getIndices().getArray(), pos = [], nor = [], idx = [], hp = [], hn = [], hi = [], N = 28;
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], sub = (a, b) => a.map((x, k) => x - b[k]), len = (a) => Math.hypot(...a), unit = (a) => a.map((x) => x / (len(a) || 1));
  for (const [bx, by, R] of BUTTONS) {
    let at = null; const near = [0, 0, 0];
    for (let i = 0; i < I.length; i += 3) { const id = [I[i], I[i + 1], I[i + 2]], [a, b, c] = id.map((j) => U.getElement(j, []).map((x) => x * T)), d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (!d) continue; const [p, q, r] = id.map((j) => P.getElement(j, [])), f = cross(sub(q, p), sub(r, p)); if (Math.hypot((a[0] + b[0] + c[0]) / 3 - bx, (a[1] + b[1] + c[1]) / 3 - by) < 34) for (let k = 0; k < 3; k++) near[k] += f[k];
      const s = ((bx - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (by - a[1])) / d, t = ((b[0] - a[0]) * (by - a[1]) - (bx - a[0]) * (b[1] - a[1])) / d; if (s >= 0 && t >= 0 && s + t <= 1) { at = p.map((x, k) => x + (q[k] - x) * s + (r[k] - x) * t); } }
    const n = unit(near), x = unit(cross(Math.abs(n[1]) > .9 ? [1, 0, 0] : [0, 1, 0], n)), y = cross(n, x), put = (u, v, w) => at.map((c, k) => c + (x[k] * u + y[k] * v + n[k] * w) * R), dir = (u, v, w) => unit([0, 1, 2].map((k) => x[k] * u + y[k] * v + n[k] * w));
    const ring = [[1, -.25, 1, 0], [1, .2, .9, .45], [.93, .27, 0, 1], [.8, .27, -.35, .9], [.68, .18, -.5, .85], [.6, .16, 0, 1], [0, .16, 0, 1]], base = pos.length / 3; // radius, height, lean out, lean up
    for (const [r, h, o, u] of ring) for (let i = 0; i < N; i++) { const a = i / N * TAU, c = Math.cos(a), s = Math.sin(a); pos.push(...put(c * r, s * r, h)); nor.push(...dir(c * o, s * o, u)); }
    for (let k = 0; k < ring.length - 1; k++) for (let i = 0; i < N; i++) { const a = base + k * N + i, b = base + k * N + (i + 1) % N; idx.push(a, b, a + N, b, b + N, a + N); }
    for (const [u, v] of [[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]]) { const o = hp.length / 3; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; hp.push(...put(u + Math.cos(a) * .085, v + Math.sin(a) * .085, .175)); hn.push(...n); } for (let i = 1; i < 9; i++) hi.push(o, o + i, o + i + 1); }
  }
  const buf = doc.getRoot().listBuffers()[0], acc = (type, a) => doc.createAccessor().setType(type).setArray(a).setBuffer(buf), scene = doc.getRoot().listScenes()[0];
  for (const [name, p, n, i] of [['button', pos, nor, idx], ['holes', hp, hn, hi]]) scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(doc.createPrimitive().setAttribute('POSITION', acc('VEC3', new Float32Array(p))).setAttribute('NORMAL', acc('VEC3', new Float32Array(n))).setIndices(acc('SCALAR', new Uint16Array(i))).setMaterial(doc.createMaterial(name)))));
}

for (const n of ['coat', 'jacket', 'beanie']) {
  const doc = await io().read(`${from}/${n}.glb`), root = doc.getRoot(); await doc.transform(dequantize()); doc.createExtension(EXTTextureWebP).setRequired(true);
  for (const node of root.listNodes()) { const m = node.getMesh(); if (!m) continue; const M = node.getWorldMatrix(), P = m.listPrimitives()[0].getAttribute('POSITION').clone(), o = new Float32Array(P.getCount() * 3); for (let i = 0; i < P.getCount(); i++) { const e = P.getElement(i, []); for (let k = 0; k < 3; k++) o[i * 3 + k] = M[k] * e[0] + M[4 + k] * e[1] + M[8 + k] * e[2] + M[12 + k]; } node.userSet = o; } // every part in one space, y up
  for (const node of root.listNodes()) { if (!node.getMesh()) continue; node.getMesh().listPrimitives()[0].setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(node.userSet).setBuffer(root.listBuffers()[0])); } for (const node of root.listNodes()) node.setTranslation([0, 0, 0]).setRotation([0, 0, 0, 1]).setScale([1, 1, 1]);
  let colour = null; if (n === 'jacket') sleeves(doc);
  for (const node of [...root.listNodes()]) { const m = node.getMesh(); if (!m) continue; const p = m.listPrimitives()[0], big = /Object_9$/.test(m.getName());
    if (n === 'coat') { colour = await coatColour(p); smooth(p, { rounds: 14, spots: ALL, spotRounds: 40, slide: true }); normals(p, doc, 5); buttons(doc, p); }
    else if (n === 'beanie') { smooth(p, { rounds: 40 }); normals(p, doc, 2); }
    else if (big || /Object_[678]$/.test(m.getName())) { smooth(p, { rounds: big ? 4 : 2, edge: big ? 140 : 40 }); normals(p, doc, big ? 2 : 1); } }
  const cloth = doc.createTexture('cloth').setMimeType('image/webp').setImage(await CLOTH[n]());
  for (const m of root.listMaterials()) { m.setNormalTexture(null).setMetallicRoughnessTexture(null).setOcclusionTexture(null).setBaseColorTexture(null); if (/^(button|holes)$/.test(m.getName())) continue; if (n === 'coat') m.setBaseColorTexture(doc.createTexture('colour').setMimeType('image/webp').setImage(await colour.clone().webp({ quality: 86, smartSubsample: true, effort: 6 }).toBuffer())); if (n !== 'jacket' || /FRONT/.test(m.getName())) m.setNormalTexture(cloth); }
  await doc.transform(prune()); await doc.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
  for (const lite of [false, true]) { if (lite) for (const t of root.listTextures()) if (t.getName() === 'colour') t.setImage(await sharp(t.getImage()).resize(1024).webp({ quality: 82, smartSubsample: true, effort: 6 }).toBuffer()); const f = `public/models/${n}${lite ? '-lite' : ''}.glb`; await io().write(f, doc); console.log(f, Math.round(fs.statSync(f).size / 1024), 'KB'); }
}
