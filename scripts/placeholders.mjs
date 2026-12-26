// Draws the 50 placeholder photos into photos/: node scripts/placeholders.mjs (it overwrites what is there)
import { chromium } from 'playwright-core';
import fs from 'fs';
import { photos } from '../src/photos.mjs';
import { shape, detail } from '../src/garments.mjs';
const font = (f) => fs.readFileSync(`node_modules/@fontsource-variable/${f}/files/${f}-latin-wght-normal.woff2`).toString('base64');
const tones = { ink: ['#1b1a19', '#EFECE4', '#000000'], paper: ['#d3cec3', '#191817', '#ffffff'], wool: ['#8f887b', '#151413', '#cfc8ba'], red: ['#7d2218', '#F5E9DD', '#b8452f'], lichen: ['#cfc83a', '#171610', '#f2ee9a'] };
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] });
fs.rmSync('photos', { recursive: true, force: true }); fs.mkdirSync('photos', { recursive: true });
function art(s, W, H, c, fg) {
  const st = `stroke="${fg}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  const g = (k, x, y, sc, fill = fg, line = c) => `<g transform="translate(${x} ${y}) scale(${sc})"><path d="${shape(k)}" fill="${fill}"/><path d="${detail(k)}" stroke="${line}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/><path d="${shape(k)}" stroke="${line}" stroke-width="1.2" stroke-dasharray="4 3" fill="none" opacity=".5" transform="translate(4 4.8) scale(.96)"/></g>`;
  const cx = W / 2;
  if (s.kind === 'store') { const x = W * .16, y = H * .2, w = W * .68, h = H * .62; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fg}" opacity=".13"/><rect x="${x + w * .06}" y="${y + h * .26}" width="${w * .52}" height="${h * .6}" fill="${fg}" opacity=".88"/><rect x="${x + w * .68}" y="${y + h * .26}" width="${w * .22}" height="${h * .74}" fill="${fg}" opacity=".3"/>${g(['coat', 'puffer', 'knit', 'blazer'][s.n % 4], x + w * .1, y + h * .34, h * .5 / 240, c, fg)}${g(['trousers', 'scarf', 'shirt', 'work'][s.n % 4], x + w * .34, y + h * .34, h * .5 / 240, c, fg)}<text x="${x + w * .06}" y="${y + h * .17}" font-family="E" font-weight="700" font-size="${h * .12}" fill="${fg}">fålla</text><path d="M0 ${y + h}H${W}" ${st}/>`; }
  if (s.kind === 'look') { const sc = H * .42 / 240; const tops = ['coat', 'puffer', 'blazer', 'overshirt', 'cardigan', 'coat', 'puffer'], bot = ['trousers', 'work', 'trousers', 'work', 'trousers', 'work', 'trousers']; const i = s.id.slice(5) - 1; return g(bot[i], cx - 100 * sc, H * .46, sc, fg, c).replace('<g ', '<g opacity=".62" ') + g(tops[i], cx - 100 * sc * 1.1, H * .1, sc * 1.1, fg, c); }
  if (s.kind === 'hills' || s.kind === 'fold') { let o = `<circle cx="${W * .7}" cy="${H * .3}" r="${H * .09}" fill="${fg}" opacity=".85"/>`; for (let i = 0; i < 5; i++) { const y = H * (.44 + i * .1); o += `<path d="M0 ${y}C${W * .2} ${y - H * (.12 - i * .02)} ${W * (.35 + i * .06)} ${y + H * .08} ${W * .6} ${y - H * .03}S${W * .9} ${y - H * .08} ${W} ${y}V${H}H0Z" fill="${i % 2 ? c : fg}" opacity="${.12 + i * .1}"/>`; } if (s.kind === 'fold') for (let i = 0; i < 9; i++) o += `<g transform="translate(${W * (.14 + ((i * 37) % 71) / 100)} ${H * (.62 + ((i * 29) % 25) / 100)}) scale(${H / 900})"><path d="M-34 0q-8-26 14-28q8-12 24-6q22-6 28 12q10 14-4 24z" fill="${fg}"/><path d="M34-18l18 4l-2 12l-14 2zM-20 0v16M18 0v16" stroke="${fg}" stroke-width="5" fill="${fg}"/></g>`; else o += `<path d="M0 ${H * .82}C${W * .3} ${H * .76} ${W * .6} ${H * .9} ${W} ${H * .8}" ${st} stroke-dasharray="26 16" stroke-width="8"/>`; return o; }
  if (s.kind === 'loom') { let o = ''; for (let i = 0; i < 60; i++) o += `<path d="M${W * i / 59} 0L${W * (.2 + .6 * i / 59)} ${H}" ${st} opacity="${.3 + (i % 3) * .25}"/>`; return o + `<rect y="${H * .46}" width="${W}" height="${H * .09}" fill="${fg}"/>`; }
  if (s.kind === 'spool') { let o = ''; for (let i = 0; i < 3; i++) { const w = W * .2, x = W * (.13 + i * .27), y = H * (.36 - (i % 2) * .08), h = H * .36; o += `<rect x="${x}" y="${y}" width="${w}" height="${h * .1}" fill="${fg}"/><rect x="${x}" y="${y + h * .9}" width="${w}" height="${h * .1}" fill="${fg}"/><rect x="${x + w * .1}" y="${y + h * .1}" width="${w * .8}" height="${h * .8}" fill="${fg}" opacity=".55"/>`; for (let k = 0; k < 12; k++) o += `<path d="M${x + w * .1} ${y + h * (.15 + k * .06)}l${w * .8} ${h * .03}" stroke="${c}" stroke-width="3"/>`; o += `<path d="M${x + w * .9} ${y + h * .8}q${W * .1} ${H * .2} ${-W * .05} ${H * .26}" ${st}/>`; } return o; }
  if (s.kind === 'needle') { let o = `<path d="M${W * .16} ${H * .8}L${W * .8} ${H * .16}" stroke="${fg}" stroke-width="${W * .014}" stroke-linecap="round"/><path d="M${W * .74} ${H * .22}l${W * .035} ${-H * .035}" stroke="${c}" stroke-width="${W * .006}"/>`; return o + `<path d="M${W * .77} ${H * .19}C${W * 1.05} ${H * .4} ${W * .7} ${H * .62} ${W * .5} ${H * .55}S${W * .3} ${H * .3} ${W * .05} ${H * .42}" ${st} stroke-width="5"/><path d="M0 ${H * .66}H${W}M0 ${H * .72}H${W}" ${st} stroke-dasharray="34 20" stroke-width="6" opacity=".7"/>`; }
  if (s.kind === 'cut') return `<g transform="translate(${cx} ${H * .46}) scale(${H / 700}) rotate(-24)"><path d="M-240 -8L60 -26L60 -8ZM-240 12L60 26L60 8Z" fill="${fg}"/><circle cx="120" cy="-52" r="44" ${st} stroke-width="16"/><circle cx="120" cy="52" r="44" ${st} stroke-width="16"/><path d="M60 -16L90 26M60 16L90 -26" ${st} stroke-width="16"/></g><path d="M0 ${H * .84}H${W}" ${st} stroke-dasharray="30 18" stroke-width="6"/><path d="M${W * .06} 0V${H}" ${st} opacity=".4"/>`;
  const sc = H * .76 / 240; return g(s.kind, cx - 100 * sc, H * .1, sc);
}
const list = Object.values(photos).map((p) => ({ id: p.id, n: p.n, file: p.file, kind: p.kind, tone: p.tone, text: p.text, W: p.w, H: p.h, w: p.w * .75, h: p.h * .75 }));
await Promise.all([0, 1, 2, 3].map(async (w) => {
  const p = await b.newPage();
  await p.setContent(`<style>@font-face{font-family:E;src:url(data:font/woff2;base64,${font('zalando-sans-expanded')});font-weight:200 900}@font-face{font-family:S;src:url(data:font/woff2;base64,${font('zalando-sans')});font-weight:200 900}*{margin:0}body{position:relative;overflow:hidden}canvas,svg{position:absolute;inset:0;width:100%;height:100%}#l{position:absolute;left:4.5%;right:4.5%;bottom:4%;display:flex;justify-content:space-between;align-items:end;gap:30px;font-family:S;font-weight:500}#l b{font:700 1.7em E}</style><canvas></canvas><svg></svg><div id=l></div>`);
  for (let i = w; i < list.length; i += 4) {
    const s = list[i], [c, fg, hi] = tones[s.tone];
    await p.setViewportSize({ width: s.w, height: s.h });
    await p.evaluate(({ s, c, fg, hi, svg }) => {
      const cv = document.querySelector('canvas'), W = cv.width = s.w, H = cv.height = s.h, x = cv.getContext('2d');
      const w = W >> 3, h = H >> 3, t = new OffscreenCanvas(w, h), tx = t.getContext('2d'), id = tx.createImageData(w, h);
      const hex = (v) => [1, 3, 5].map((k) => parseInt(v.slice(k, k + 2), 16)), C = hex(c), I = hex(hi), dark = C[0] < 60;
      for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const u = k / h, v = j / h, q = s.n * 1.7;
        const a = Math.sin(u * 5 + Math.sin(v * 3 + q) * 1.6 + q) + .6 * Math.sin(u * 11 - v * 4 + Math.sin(u * 4 + q) * 2) + .35 * Math.sin((u + v) * 19 + q * 3);
        const m = Math.max(0, Math.min(1, .5 + a * .22)), o = (j * w + k) * 4; for (let z = 0; z < 3; z++) id.data[o + z] = C[z] * (.72 + m * .4) + I[z] * (dark ? 0 : m * .1) + (dark ? m * 16 : 0); id.data[o + 3] = 255; }
      tx.putImageData(id, 0, 0); x.imageSmoothingQuality = 'high'; x.drawImage(t, 0, 0, W, H);
      const wv = new OffscreenCanvas(6, 6), wx = wv.getContext('2d'); wx.fillStyle = 'rgba(0,0,0,.10)'; wx.fillRect(0, 0, 3, 3); wx.fillRect(3, 3, 3, 3); wx.fillStyle = 'rgba(255,255,255,.05)'; wx.fillRect(3, 0, 3, 3); wx.fillRect(0, 3, 3, 3);
      x.fillStyle = x.createPattern(wv, 'repeat'); x.fillRect(0, 0, W, H);
      const e = document.querySelector('svg'); e.setAttribute('viewBox', `0 0 ${W} ${H}`); e.innerHTML = svg;
      const l = document.querySelector('#l'); l.style.cssText = `${s.n === 1 ? 'bottom:auto;top:47%;left:5.2%;right:80%;flex-direction:column;align-items:flex-start;gap:4px;opacity:.55;' : ''}font-size:${Math.max(20, W / (s.n === 1 ? 90 : 48))}px;color:${fg}`; l.innerHTML = `<b>${s.n}</b><span></span><span style="white-space:nowrap">${s.W}×${s.H}</span>`; l.children[1].textContent = s.text;
      return document.fonts.ready.then(() => 1);
    }, { s, c, fg, hi, svg: art(s, s.w, s.h, c, fg) });
    await p.screenshot({ path: `photos/${s.file}.jpg`, type: 'jpeg', quality: 74 });
  }
}));
await b.close();
console.log(fs.readdirSync('photos').length, 'images');
