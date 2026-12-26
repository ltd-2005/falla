import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import Lenis from 'lenis';
import { makeFabric, weave, THEMES } from './fabric.js';
import { load, prime, after, add as addPhoto } from './photos.js';
import { shape } from '../garments.mjs';

gsap.registerPlugin(SplitText, Flip); gsap.ticker.lagSmoothing(0);
const root = document.documentElement, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, phone = () => innerWidth <= 860, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const Q = new URLSearchParams(location.search), store = { get(k) { try { return sessionStorage[k]; } catch { return null; } }, set(k, v) { try { sessionStorage[k] = v; } catch {} } };
const OUT = 'cubic-bezier(.16,1,.3,1)', E = { out: 'expo.out', io: 'power4.inOut' };

// software-drawn or weak machines get a lighter version of the same scene
const low = Q.get('q') === 'low' || (Q.get('q') !== 'high' && (() => { try { const g = document.createElement('canvas').getContext('webgl'), x = g.getExtension('WEBGL_debug_renderer_info'), n = x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : ''; g.getExtension('WEBGL_lose_context')?.loseContext(); return /swiftshader|llvmpipe|software|basic render/i.test(n); } catch { return true; } })());
let mod = null, F = null; try { F = makeFabric({ low, still }); } catch (e) { console.warn(e); }
if (F) F.theme(root.dataset.theme, true); else { root.classList.add('nogl'); $('.bg').style.backgroundColor = THEMES[root.dataset.theme][0]; }
$('.weave').style.backgroundImage = `url(${weave()})`; $('.weave').style.backgroundSize = '96px';

// ---------- one clock ----------
const lenis = new Lenis({ lerp: still ? 1 : .095, smoothWheel: !still, autoRaf: false, anchors: false });
let frames = [], scrollers = [], cleanup = [], y = 0, lastY = -1, vel = 0, H = 1, dirty = true, stage3 = null, hov = null, tops = [], zones = [], tone = root.dataset.theme, flip = 0, slide = 0;
const P = { x: innerWidth / 2, y: innerHeight / 2, live: false };
const onFrame = (f) => (frames.push(f), f), onScroll = (el, f, size) => scrollers.push({ el, f, size, top: 0, b: { top: 0, bottom: 0, height: 0 } }), bin = (f) => cleanup.push(f);
const listen = (t, e, f, o) => { t.addEventListener(e, f, o); bin(() => t.removeEventListener(e, f, o)); };
const hd = $('.hd'), sb = $('.sb'), th = $('.sb i');
addEventListener('pointermove', (e) => { P.x = e.clientX; P.y = e.clientY; P.live = e.pointerType !== 'touch'; if (F) { F.m.x = P.x / innerWidth; F.m.y = P.y / innerHeight; F.m.px = P.live ? P.x : -9999; F.m.py = P.y; } }, { passive: true });
document.addEventListener('pointerleave', () => { if (F) F.m.px = -9999; });
// positions are measured when the page changes size, never while it scrolls
const place = (s) => { const r = s.el.getBoundingClientRect(); s.top = r.top + window.scrollY; s.b.height = r.height; s.size?.(); };
const measure = () => { scrollers.forEach(place); zones = $$('[data-theme]', document.body).map((el) => { const r = el.getBoundingClientRect(), top = r.top + window.scrollY; return { el, top, end: top + r.height, solid: el.matches('.stores,.sh,.ft') }; });
  H = Math.max(1, root.scrollHeight - innerHeight); const h = Math.max(46, innerHeight * innerHeight / root.scrollHeight); th.style.height = h + 'px'; th._r = innerHeight - h - 4; dirty = true; };
new ResizeObserver(measure).observe(document.body);
let rs; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { measure(); F?.size(); }, 160); });
// a new colour fades in on the cloth; the page's own colours flip once, halfway through
function setTone(n, quick) { if (n === tone && !quick) return; tone = n; F ? F.theme(n, quick) : ($('.bg').style.backgroundColor = THEMES[n][0]); clearTimeout(flip); if (quick || still) root.dataset.theme = n; else flip = setTimeout(() => (root.dataset.theme = n), 260); }
function theme() { const mid = y + innerHeight * .5; let t = null, solid = false; for (const z of zones) { if (z.top <= mid && z.end > mid) t = z.el.dataset.theme; if (z.solid && z.top <= y && z.end >= y + innerHeight) solid = true; } F?.cover(solid && !(ftOpen && y >= ftOpen)); if (t) setTone(t); }
let ftOpen = 0;
// the page steps down one level of detail when frames stay slow, never up again by itself
let lvl = low ? 0 : Math.min(+(store.get('lvl') ?? 2), window.__lite ? 1 : 2), ema = 16, rest = 240;
const setLevel = (l) => { lvl = l; store.set('lvl', l); F?.level(l); mod?.level(l); };
if (F && lvl < 2) F.level(lvl);
gsap.ticker.add((time, d) => {
  lenis.raf(time * 1000); const dt = Math.min(.05, d / 1000); y = lenis.isScrolling === 'smooth' ? lenis.animatedScroll : window.scrollY; vel += ((y - Math.max(0, lastY)) - vel) * .2;
  F?.read(); if (hov) { const b = hov.el.getBoundingClientRect(), s = hov.el.style; s.setProperty('--x', (hov.x - b.left).toFixed(0) + 'px'); s.setProperty('--y', (hov.y - b.top).toFixed(0) + 'px'); hov = null; }
  if (y !== lastY || dirty) {
    const down = y > lastY; if (Math.abs(y - lastY) > 2 || y < 80) { hd.classList.toggle('up', down && y > 300 && !root.classList.contains('menu')); hd.classList.toggle('solid', y > 80); }
    theme(); for (const s of scrollers) { s.b.top = s.top - y; s.b.bottom = s.b.top + s.b.height; s.f(s.b); } const at = Math.round((2 + clamp(y / H) * (th._r || 0)) * 10) / 10; if (at !== slide) th.style.transform = `translateY(${slide = at}px)`; lastY = y; dirty = false;
  }
  for (const f of frames) f(dt, time); F?.frame(time);
  if (!low && lvl && !document.hidden) { ema += (Math.min(d, 200) - ema) * .03; if (rest > 0) rest--; else if (ema > 40) { setLevel(lvl - 1); rest = 240; ema = 16; } }
}, false, true);
// scrollbar: always there, draggable, on every page
sb.addEventListener('pointerdown', (e) => { e.preventDefault(); sb.setPointerCapture(e.pointerId); sb.classList.add('drag'); const r = th.getBoundingClientRect(), g = e.clientY >= r.top && e.clientY <= r.bottom ? e.clientY - r.top : r.height / 2;
  const go = (v) => lenis.scrollTo(clamp((v.clientY - g - 2) / th._r) * H, { immediate: v.type !== 'pointerdown' || g !== r.height / 2, force: true }); go(e); const up = () => { sb.classList.remove('drag'); sb.removeEventListener('pointermove', go); }; sb.addEventListener('pointermove', go); sb.addEventListener('pointerup', up, { once: true }); sb.addEventListener('pointercancel', up, { once: true }); });

// ---------- shared pieces ----------
function reveals(r) {
  // a photo opens when its own frame comes in. An observer can't tell: it sees the closed, clipped frame and fires late or never
  let shut = $$('[data-rv]', r).map((el) => ({ el, top: 0, h: 0 })); onScroll(r, () => { const edge = y + innerHeight * .9; shut = shut.filter((o) => { if (!o.h || o.top > edge) return true; o.el.classList.add('in'); return false; }); }, () => shut.forEach((o) => { const q = o.el.getBoundingClientRect(); o.top = q.top + window.scrollY; o.h = q.height; }));
  const lo = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; lo.unobserve(e.target); const el = e.target; el.classList.add('ready'); if (still) return;
    const s = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'ln' }); s.masks.forEach((m) => { m.style.padding = '.16em .12em'; m.style.margin = '-.16em -.12em'; });
    gsap.from(s.lines, { yPercent: 125, duration: 1.15, ease: E.out, stagger: .075, onComplete: () => s.revert() }); }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-lines]', r).forEach((el) => lo.observe(el)); bin(() => lo.disconnect());
  if (F) $$('[data-cloth]', r).forEach((el) => { if (el.hasAttribute('data-hero')) return; F.add(el); });
  $$('.par', r).forEach((el) => onScroll(el, (b) => { if (b.bottom > -50 && b.top < innerHeight + 50) $('img', el).style.translate = `0 ${(clamp((innerHeight - b.top) / (innerHeight + b.height)) * -13.7).toFixed(2)}%`; }));
  listen(r, 'pointermove', (e) => { const h = e.target.closest('a,button,.ph'); const ph = h && (h.matches('.ph') ? h : $('.ph', h)); if (ph) hov = { el: ph, x: e.clientX, y: e.clientY }; }, { passive: true });
  // quotes come up line by line, every colour in the line at once
  $$('[data-scrub]', r).forEach((el) => { if (still) return; const mk = () => { const s = SplitText.create(el, { type: 'lines' }); return s.lines; }; let L = mk(); const was = []; onScroll(el, (b) => { for (let i = 0; i < L.length; i++) { const v = (.12 + .88 * clamp((innerHeight * .86 - b.top) / (b.height * .9 + innerHeight * .12) * (L.length + 1) - i)).toFixed(3); if (v !== was[i]) L[i].style.opacity = was[i] = v; } }); });
  $$('.acc,[data-xp]', r).forEach((a) => a.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const row = b.parentElement, was = row.classList.contains('on'); [...a.children].forEach((x) => { x.classList.remove('on'); $('button', x).setAttribute('aria-expanded', 'false'); }); if (!was) { row.classList.add('on'); b.setAttribute('aria-expanded', 'true'); } }));
  $$('.jr', r).forEach((j) => { const rows = [...j.children], set = (x) => rows.forEach((o) => o.classList.toggle('on', o === x)); set(rows[0]); rows.forEach((x) => { x.addEventListener('pointerenter', () => set(x)); x.addEventListener('focus', () => set(x)); }); });
}
// marquee: hover makes a word heavier and moves both sides away by the same amount
function marquees(r) {
  $$('[data-mq]', r).forEach((m) => {
    const t = $('.mq-t', m), base = [...t.children], dir = +m.dataset.mq; let W = 0, x = 0, on = false, slow = 1, items = [];
    const build = () => { [...t.children].slice(base.length).forEach((n) => n.remove()); base.forEach((n) => { n.style.width = ''; n.style.transform = ''; }); W = 0; const ws = base.map((n) => n.getBoundingClientRect().width), g = parseFloat(getComputedStyle(base[0]).marginRight); W = ws.reduce((a, b) => a + b + g, 0); if (!W) return; const n = Math.ceil(innerWidth / W) + 1;
      for (let k = 0; k < n; k++) base.forEach((b) => { const c = b.cloneNode(true); c.setAttribute('aria-hidden', 'true'); t.append(c); const im = $('img', c); if (im) addPhoto(im); });
      items = [...t.children].map((el, i) => { el.style.width = ws[i % base.length] + 'px'; const w = $('.mq-w', el); let d = 14; if (w) { w.style.fontWeight = 850; d = w.getBoundingClientRect().width - ws[i % base.length] + 14; w.style.fontWeight = ''; } return { el, w, d, v: 0, to: 0, s: 0, p: 0 }; }); };
    build(); document.fonts.ready.then(build); let rt; listen(window, 'resize', () => { clearTimeout(rt); rt = setTimeout(build, 200); });
    const io = new IntersectionObserver(([e]) => (on = e.isIntersecting)); io.observe(m); bin(() => io.disconnect());
    const hot = (i) => items.forEach((o, k) => { o.to = k === i ? 1 : 0; o.el.classList.toggle('hot', k === i); });
    t.addEventListener('pointerover', (e) => { if (e.pointerType === 'touch') return; const el = e.target.closest('.mq-i'); hot(items.findIndex((o) => o.el === el)); m._h = true; }); m.addEventListener('pointerleave', () => { hot(-1); m._h = false; });
    let busy = false; onFrame((dt) => { if (!on || !W) return; const k = 1 - Math.exp(-dt * 9); slow += ((m._h ? 0 : 1) - slow) * (1 - Math.exp(-dt * 5)); if (!still) x -= dir * dt * 74 * slow + clamp(vel, -60, 60) * .22 * dir * slow; x = ((x % W) - W) % W; t.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      if (!busy && !m._h) return; let push = 0, left = 0; busy = false; for (const o of items) { if (Math.abs(o.to - o.v) > .002) { o.v += (o.to - o.v) * k; busy = true; } else o.v = o.to; if (o.w && o.v !== o.p) o.w.style.fontVariationSettings = `"wght" ${Math.round(500 + 350 * (o.p = o.v))}`; push += o.v * o.d; }
      for (const o of items) { const D = o.v * o.d, s = left + D / 2 - push / 2; left += D; if (Math.abs(s - o.s) > .05 || (s === 0 && o.s)) { o.s = s; o.el.style.transform = s ? `translateX(${s.toFixed(2)}px)` : ''; } } });
  });
}
function filters(r, param) {
  $$('[data-filter]', r).forEach((s) => { const cards = $$('.card', s), tabs = $$('[data-f]', s); const go = (f, quick) => { tabs.forEach((t) => t.setAttribute('aria-pressed', t.dataset.f === f)); const st = !quick && !still && Flip.getState(cards); cards.forEach((c) => (c.style.display = f === 'all' || c.dataset.cat === f ? '' : 'none')); $$('[data-rv]', s).forEach((e) => e.classList.add('in'));
      if (st) Flip.from(st, { duration: .95, ease: E.io, stagger: .02, absolute: true, onEnter: (e) => gsap.fromTo(e, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: .9, delay: .25, ease: E.out, stagger: .04, clearProps: 'clipPath' }), onLeave: (e) => gsap.to(e, { opacity: 0, duration: .3 }), onComplete: () => { gsap.set(cards, { clearProps: 'opacity,transform' }); measure(); } }); };
    tabs.forEach((t) => t.addEventListener('click', () => go(t.dataset.f))); if (param && tabs.some((t) => t.dataset.f === param)) go(param, true); });
}
// three full-height shops: equal first, then one opens at a time and its clothes fly in
function panels(r) {
  $$('[data-panels]', r).forEach((s) => { const pn = $$('.pn', s), N = pn.length, cs = pn.map((e) => $$('.card', e)); let key = ''; onScroll(s, (b) => { const p = clamp(-b.top / (b.height - innerHeight)) * (N + .34) - .34, i = p < 0 ? -1 : Math.min(N - 1, Math.floor(p)), q = p - i, n = i < 0 ? 0 : q > .46 ? 3 : q > .31 ? 2 : q > .16 ? 1 : 0; if (key === (key = i + ':' + n)) return; s.classList.toggle('act', i >= 0);
      pn.forEach((e, k) => { e.classList.toggle('on', k === i); cs[k].forEach((c, j) => { const go = k === i && j < n; c.classList.toggle('go', go); if (go) $('.ph', c).classList.add('in'); }); }); });
    pn.forEach((e, k) => $('.pn-h', e).addEventListener('click', () => { const top = s.getBoundingClientRect().top + window.scrollY; lenis.scrollTo(top + (s.offsetHeight - innerHeight) * (k + .34 + .72) / (N + .34), { duration: 1.6 }); })); });
}
function arcs(r) {
  $$('[data-arc]', r).forEach((s) => { const a = $('.arc', s), c = $$('.arc-c', a), N = c.length, btn = $('[data-pause]', s); let pos = 0, v = 0, on = false, paused = still, drag = null, moved = 0, ent = still ? 1 : 0, w = 0, key = ''; const dims = c.map((e) => { const d = document.createElement('i'); d.className = 'dim'; $('.ph', e).append(d); return d; }), ro = new ResizeObserver(() => (w = c[0].offsetWidth)); ro.observe(c[0]); bin(() => ro.disconnect()); const lab = (t) => $$('.roll span', btn).forEach((x) => (x.textContent = t)); if (paused) lab('Play');
    const io = new IntersectionObserver(([e]) => (on = e.isIntersecting), { threshold: .12 }); io.observe(a); bin(() => io.disconnect()); btn.addEventListener('click', () => { paused = !paused; lab(paused ? 'Play' : 'Pause'); btn.setAttribute('aria-pressed', paused); });
    listen(a, 'pointerdown', (e) => { drag = e.clientX; moved = 0; }); listen(window, 'pointermove', (e) => { if (drag === null) return; const d = e.clientX - drag; drag = e.clientX; moved += Math.abs(d); v = -d / 260; pos += v; }); listen(window, 'pointerup', () => (drag = null)); listen(window, 'pointercancel', () => (drag = null)); a.addEventListener('click', (e) => { if (moved > 8) { e.stopPropagation(); e.preventDefault(); } }, true);
    let hov = false; a.addEventListener('pointerenter', () => (hov = true)); a.addEventListener('pointerleave', () => (hov = false)); c.forEach((e, i) => e.addEventListener('focus', () => { if (e.matches(':focus-visible')) { paused = true; pos = i; } }));
    onFrame((dt) => { if (!on) return; ent += (1 - ent) * (1 - Math.exp(-dt * 2.2)); if (drag === null) { v *= Math.exp(-dt * 3.4); pos += v; if (!paused && !hov) pos += dt * .22; } const R = w * 2.5, step = phone() ? 26 : 25, tl = P.live ? (P.x / innerWidth - .5) * 5 : 0, now = `${pos.toFixed(4)}|${ent.toFixed(4)}|${tl.toFixed(2)}|${w}`; if (now === key) return; key = now;
      c.forEach((e, i) => { let d = ((i - pos) % N + N) % N; if (d > N / 2) d -= N; const ang = d * step * ent, rd = ang * Math.PI / 180; e.style.transform = `translate3d(${(Math.sin(rd) * R).toFixed(2)}px,0,${((Math.cos(rd) - 1) * R * .85).toFixed(2)}px) rotateY(${(-ang * .82 + tl).toFixed(2)}deg)`; e.style.zIndex = 20 - Math.round(Math.abs(d) * 4); e.style.opacity = clamp(3.4 - Math.abs(d)); dims[i].style.opacity = clamp((Math.abs(d) - .6) * .24, 0, .5).toFixed(3); e.style.pointerEvents = Math.abs(d) > 3 ? 'none' : ''; }); }); });
}
function extras(r) {
  $$('[data-years]', r).forEach((s) => { const b = $$('.yr b', s), a = $$('.yt article', s); let T = [], was = -1; onScroll(s, () => { let i = 0; T.forEach((x, k) => { if (x - y < innerHeight * .5) i = k; }); if (i === was) return; was = i; b.forEach((x, k) => { x.classList.toggle('on', k === i); x.classList.toggle('past', k < i); }); }, () => (T = a.map((x) => x.getBoundingClientRect().top + window.scrollY))); });
  $$('[data-steps]', r).forEach((s) => { const c = [...s.children], set = (x) => c.forEach((o) => o.classList.toggle('on', o === x)); c.forEach((x) => { ['pointerenter', 'focus', 'click'].forEach((e) => x.addEventListener(e, () => set(x))); }); });
  $$('[data-temp]', r).forEach((s) => { const i = $('input', s), o = $('output', s), t = $('.temp-t', s), W = [[-31, ['knit', 'puffer', 'scarf', 'beanie'], 'Everything. *Jumper, down jacket, scarf, beanie.* ^Then a sauna.^'], [-18, ['knit', 'coat', 'scarf', 'beanie'], 'The full Isdal: *a rib jumper under the wool coat*, with ^a scarf you can be found by^.'], [-8, ['shirt', 'knit', 'coat'], 'A shirt, a jumper and the Holm coat. *This is what we call pleasant.*'], [5, ['shirt', 'overshirt'], 'An oxford shirt under a boiled wool overshirt. ^Bicycle weather.^'], [12, ['shirt'], 'Just a shirt. *People here will be swimming.*'], [17, ['tee'], 'A heavy tee. ^The shops may close early.^']]; const go = () => { const v = +i.value, w = W.findLast((x) => v >= x[0]); o.textContent = (v > 0 ? '+' : '') + v + '°'; t.innerHTML = w[2].replace(/\*(.+?)\*/g, '<strong>$1</strong>').replace(/\^(.+?)\^/g, '<mark>$1</mark>'); $$('.temp-g .g', s).forEach((g) => g.classList.toggle('on', w[1].some((k) => g.classList.contains('tg-' + k)))); }; i.addEventListener('input', go); go(); });
  $$('[data-mend]', r).forEach((s) => { const v = $('svg', s), tear = $('.tear', s), g = $('.sts', s), n = 30, open = Array(n).fill(1), cur = Array(n).fill(1), say = $('.mend-d', s); const mid = (i) => 150 + Math.sin(i * .33) * 34 + Math.sin(i * .9) * 9; const st = open.map((_, i) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'), x = (i + .5) * 1200 / n; p.setAttribute('d', `M${x - 9} ${mid(i) - 26}L${x + 9} ${mid(i) + 26}`); p.setAttribute('pathLength', 1); g.append(p); return p; }); let timer, idle = true;
    const hit = (e) => { const b = v.getBoundingClientRect(), k = Math.floor((e.clientX - b.left) / b.width * n); for (let j = k - 1; j <= k + 1; j++) if (open[j]) { open[j] = 0; idle = false; st[j]?.classList.add('on'); } const left = open.filter(Boolean).length; say.innerHTML = left ? (left < n ? `${n - left} stitches in. <strong>Keep going.</strong>` : '') : '<strong>Good as new.</strong> <mark>That will be nothing.</mark>'; if (!left) { clearTimeout(timer); timer = setTimeout(() => { open.fill(1); idle = false; st.forEach((x) => x.classList.remove('on')); say.textContent = 'It tore again. It always does.'; }, 5200); } }; listen(v, 'pointermove', hit); bin(() => clearTimeout(timer));
    let first = true; onFrame((dt) => { if (idle && !first) return; let mv = 0; const k = 1 - Math.exp(-dt * 6); cur.forEach((c, i) => { const d = (open[i] - c) * k; mv = Math.max(mv, Math.abs(d)); cur[i] += d; }); first = false; if (mv < .0005) idle = true; const top = [], bot = []; cur.forEach((c, i) => { const x = (i + .5) * 1200 / n, w = (Math.sin((i + .5) / n * Math.PI) * 60 + Math.sin(i * 2.3) * 8) * c; top.push(`${x} ${mid(i) - w}`); bot.unshift(`${x} ${mid(i) + w * .8}`); }); tear.setAttribute('d', `M0 ${mid(-.5)}L${top.join('L')}L1200 ${mid(n - .5)}L${bot.join('L')}Z`); }); });
  $$('[data-size]', r).forEach((b) => b.addEventListener('click', () => $$('[data-size]', b.parentElement).forEach((x) => x.setAttribute('aria-pressed', x === b))));
}

// ---------- the 3D stage ----------
let heroReady = () => {}; const hero = new Promise((r) => (heroReady = r));
async function stage(r) {
  const el = $('[data-stage]', r); if (!el) { stage3 = null; return heroReady(); }
  const home = el.dataset.stage === 'home', word = $('[data-hero]', el), hf = $('.hero-f', el), fi = $$('.fi', el), fn = $$('.fn', el), dots = $$('.fi-n button', el); let s = 0, idx = -2, api = null, vis = true, wo = null, dead = false;
  if (word && F) wo = F.add(word, { auto: false }), el._word = wo;
  const pose = () => { if (!api) return; const ph = phone(); if (!home) { api.scale = ph ? .84 : 1.02; return; } api.idx = clamp(idx, 0, 2); api.scale = idx < 0 ? (ph ? 1 : 1.13) : ph ? .8 : 1; api.up = idx < 0 ? (ph ? .28 : -.02) : ph ? .5 : .02; api.x = 0; api.turn = idx < 0 ? -.42 + s * 1.2 : -.32 + (s - .55 - idx) * .8; };
  if (home) { let was = -1; onScroll(el, (b) => { s = clamp(-b.top / (b.height - innerHeight)) * 3.6; vis = b.bottom > 0; F?.drama(b.bottom > innerHeight * .6 ? (s < .55 ? 1 : .55) : .12); if (s === was) return; was = s; const i = s < .55 ? -1 : Math.min(2, Math.floor(s - .55)); const k = clamp(s / .55); word.style.transform = `translateY(${-k * k * 105}vh)`; hf.style.opacity = 1 - clamp(k * 2.2); hf.style.visibility = k > .46 ? 'hidden' : '';
      if (i !== idx) { idx = i; el.dataset.theme = ['ink', 'paper', 'red'][Math.max(0, i)]; fi.forEach((x, k) => x.classList.toggle('on', k === i)); fn.forEach((x, k) => { x.classList.toggle('on', k === i); x.classList.toggle('past', k < i); }); dots.forEach((x, k) => x.classList.toggle('on', k === i)); $('.fi-n', el).classList.toggle('on', i >= 0); theme(); } pose(); });
    dots.forEach((b, i) => b.addEventListener('click', () => lenis.scrollTo(el.offsetTop + (el.offsetHeight - innerHeight) * (i + 1.02) / 3.6, { duration: 1.4 }))); }
  else { F?.drama(.5); onScroll(el, (b) => (vis = b.bottom > 0)); }
  bin(() => { dead = true; api?.kill(); stage3 = null; });
  try { if (!mod) { const m = await import('./stage.js'); m.init(low, lvl); mod = m; } if (dead) return; api = await mod.mount($('.gl', el), home ? ['coat', 'jacket', 'beanie'] : [el.dataset.model], { still, onReady: heroReady, lazy: home ? hero.then(() => new Promise((r) => setTimeout(r, 900))) : null }); if (dead) return api.kill(); stage3 = api; window.__stage = api; pose();
    onFrame((dt) => { if (!vis) return; api.pointer(P.x / innerWidth * 2 - 1, P.y / innerHeight * 2 - 1); api.frame(dt); }); }
  catch (e) { console.warn('3D is off:', e.message); el.classList.add('no3d'); heroReady(); }
}

// ---------- footer: stitches pop, the seam opens ----------
function footer() {
  const f = $('.ft'), st = $$('.seam i', f), soft = $$('.ft-say,.ft-a,.kn', f), path = $('.ft-th path', f), seam = $('.seam', f); let pw = -1, nearW = null; const a = $('.fl-a', f), b = $('.fl-b', f), img = $('[data-ripple]', f), N = st.length; let ph = null;
  const rnd = st.map((_, i) => [Math.sin(i * 91.7) * 60, 200 + Math.abs(Math.sin(i * 37.1)) * 420, Math.sin(i * 13.3) * 540]);
  // the footer picture is fetched when the page is quiet or the footer comes near
  let asked = false; const ask = () => { if (asked) return; asked = true; io.disconnect(); load(img, false, phone() ? 1.5 : 1).then(() => { if (F && img.naturalWidth) { ph = F.photo(img); pw = -1; dirty = true; } }); }, io = new IntersectionObserver((l) => l[0].isIntersecting && ask(), { rootMargin: '300% 0px' }); io.observe(f); hero.then(() => setTimeout(ask, 6000)); if (F) F.add($('.ft-w', f), { fixed: [.96, .953, .937] });
  const curve = (g, top) => { const n = 24, pts = []; for (let i = 0; i <= n; i++) { const u = i / n, m = Math.sin(u * Math.PI), y = 50 + (top ? -1 : 1) * g * (16 + 46 * Math.pow(m, .8)) ; pts.push(`${(u * 100).toFixed(1)}% ${y.toFixed(2)}%`); } return top ? `polygon(0% 0%,${pts.join(',')},100% 0%)` : `polygon(0% 100%,${pts.join(',')},100% 100%)`; };
  scrollersKeep.push({ el: f, top: 0, b: { top: 0, bottom: 0, height: 0 }, size() { ftOpen = this.top + (this.b.height - innerHeight) * .2; }, f: (r) => { const p = still ? 1 : clamp(-r.top / (r.height - innerHeight)), near = r.top < innerHeight; if (ph) ph.on = near && p > .15; if (near !== nearW) { nearW = near; f.classList.toggle('near', near); } if (!near || p === pw) return; pw = p;
    const pop = clamp(p / .46), g = clamp((p - .2) / .62), eg = g * g * (3 - 2 * g) * 1.75; st.forEach((e, i) => { const d = Math.abs(i / (N - 1) - .5) * 2, v = clamp((pop - d * .62) / .38), q = rnd[i]; if (e._v === v) return; e._v = v; e.style.transform = v ? `translate(${(q[0] * v).toFixed(1)}px,${(-40 * Math.sin(v * 2.2) + q[1] * v * v).toFixed(1)}px) rotate(${(q[2] * v).toFixed(1)}deg)` : ''; e.style.opacity = v > .85 ? (1 - v) / .15 : 1; });
    a.style.clipPath = curve(eg, true); b.style.clipPath = curve(eg, false); a.style.visibility = b.style.visibility = g >= 1 ? 'hidden' : ''; a.firstChild.style.opacity = b.firstChild.style.opacity = 1 - clamp(g * 3); const k = clamp((p - .45) / .4); seam.style.visibility = pop >= 1 ? 'hidden' : ''; soft.forEach((e, i) => { const v = clamp(k * 1.7 - i * .08); if (e._v === v) return; e._v = v; e.style.opacity = v; e.style.visibility = v ? '' : 'hidden'; }); path.style.clipPath = `inset(-50% ${100 - k * 100}% -50% 0)`; F?.drama(.12); } });
  $('[data-replay]').addEventListener('click', () => { store.set('falla', ''); go('index.html', { intro: true }); }); $('[data-top]').addEventListener('click', () => lenis.scrollTo(0, { duration: 1.8 }));
}
const scrollersKeep = []; let firstPhotos = null;

// ---------- bag, looks, menus ----------
const bag = JSON.parse(store.get('bag') || '[]'), esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`), kr = (n) => n.toLocaleString('en-US').replace(',', ' ') + ' kr';
function drawBag() { $('[data-count]').textContent = bag.length; store.set('bag', JSON.stringify(bag)); $('[data-items]').innerHTML = bag.length ? bag.map((b, i) => `<div class="bi"><img src="${esc(b.img)}" alt=""><p><b>${esc(b.name)}</b><br>${esc(b.kind)}, ${esc(b.size)}<br>${kr(+b.price)}</p><button type="button" class="lnk" data-rm="${i}">Remove</button></div>`).join('') : '<p>Empty, for now.</p>'; }
const open = (d) => { d.showModal(); lenis.stop(); d.scrollTop = 0; };
$$('.dg').forEach((d) => { d.addEventListener('close', () => lenis.start()); d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-x]') || e.target.closest('a[href$=".html"]')) d.close(); }); });
const fill = () => $$('.look img[data-f]').forEach((i) => load(i, true)), plain = (i) => { const c = i.cloneNode(); c.className = ''; c.removeAttribute('style'); c.removeAttribute('src'); delete c.dataset.on; return c.outerHTML; };
const looks = JSON.parse($('#looks').textContent);
document.addEventListener('click', (e) => {
  const t = (s) => e.target.closest(s); let b;
  if (t('[data-bag]')) { drawBag(); open($('.bag')); } else if ((b = t('[data-rm]'))) { bag.splice(+b.dataset.rm, 1); drawBag(); }
  else if ((b = t('[data-add]'))) { bag.push({ ...JSON.parse(b.dataset.add), size: $('[data-size][aria-pressed=true]')?.textContent.slice(0, $('[data-size][aria-pressed=true]').textContent.length / 2) || '' }); drawBag(); $('.bag-b').classList.add('pop'); setTimeout(() => $('.bag-b').classList.remove('pop'), 700); open($('.bag')); }
  else if (t('[data-credits]')) open($('.cred')); else if (t('[data-menu]')) menu(!root.classList.contains('menu'));
  else if ((b = t('[data-look]')) && b.tagName === 'BUTTON') { const l = looks[+b.dataset.look]; $('[data-look]', $('.look')).innerHTML = `<div class="lm">${l.img}<div><h2 class="t">${l.name}</h2><p class="lead">${l.text}</p><div class="lm-w">${l.w.map((w) => `<a href="product-${w.id}.html">${w.img}<b>${w.name}</b>${w.kind}<br>${w.price}</a>`).join('')}</div></div></div>`; open($('.look')); fill(); }
  else if ((b = t('[data-zoom]'))) { $('[data-look]', $('.look')).innerHTML = `<div class="lm">${plain($('img', b))}<div><h2 class="t">${b.dataset.t}</h2><p class="lead">${b.dataset.d}.</p></div></div>`; open($('.look')); fill(); }
  else if ((b = t('a[href]')) && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) { const h = b.getAttribute('href'); if (/^[\w-]+\.html(\?.*)?$/.test(h)) { e.preventDefault(); if (h === here) lenis.scrollTo(0, { duration: 1.2 }); else go(h); } }
});
function menu(on) { root.classList.toggle('menu', on); $('.mm').classList.toggle('on', on); $('.mm').inert = !on; const b = $('[data-menu]'); b.setAttribute('aria-expanded', on); $$('.roll span', b).forEach((s) => (s.textContent = on ? 'Close' : 'Menu')); on ? lenis.stop() : lenis.start(); hd.classList.remove('up'); }
addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('menu')) menu(false); });

// ---------- pages change without a reload, so header, scrollbar and cloth never blink ----------
const framed = (() => { try { return window.top !== window; } catch { return true; } })(), file = () => location.pathname.split('/').pop() || 'index.html';
let here = (/\.html$/.test(file()) ? file() : 'index.html') + location.search, busy = false; const cache = new Map();
const get = (h) => { const k = h.split('?')[0]; if (!cache.has(k)) cache.set(k, fetch(k).then((r) => { if (!r.ok) throw Error(r.status); return r.text(); }).catch((e) => { cache.delete(k); throw e; })); return cache.get(k); };
document.addEventListener('pointerover', (e) => { const a = e.target.closest?.('a[href$=".html"]'); if (a && /^[\w-]+\.html$/.test(a.getAttribute('href'))) get(a.getAttribute('href')).catch(() => {}); }, { passive: true });
async function go(h, { push = true, intro = false } = {}) {
  if (busy) return; busy = true; menu(false); lenis.stop(); const w = $('.wipe'), wp = $('.wp'), th = $('b', wp), ln = $('.wipe svg'); let html;
  try { html = await get(h); } catch { location.href = h; return; }
  const doc = new DOMParser().parseFromString(html, 'text/html'), name = doc.title.split(',')[0]; th.textContent = name === 'Fålla' ? 'fålla' : name; th.style.fontSize = ''; w.style.visibility = 'visible'; const fw = th.getBoundingClientRect().width; if (fw > innerWidth * .86) th.style.fontSize = parseFloat(getComputedStyle(th).fontSize) * innerWidth * .86 / fw + 'px';
  const D = still ? .01 : .78, hgt = innerHeight; const wave = (v, k) => { const n = 18, pts = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push(`${(u * 100).toFixed(1)}% ${(v + Math.sin(u * Math.PI) * k).toFixed(2)}%`); } return pts; }; const o = { v: 100 };
  const cover = () => { wp.style.clipPath = `polygon(${wave(o.v, -Math.sin(o.v / 100 * Math.PI) * 11).join(',')},100% 100%,0% 100%)`; ln.style.transform = `translateY(${o.v / 100 * hgt + 26}px)`; };
  cover(); gsap.fromTo(th, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: D, ease: E.out, delay: D * .45 }); await gsap.to(o, { v: 0, duration: D, ease: E.io, onUpdate: cover }); ln.style.transform = 'translateY(26px)';
  if (push) framed ? history.pushState({ h }, '', '#' + h.replace('.html', '').replace('?c=', '~')) : history.pushState({ h }, '', h);
  leave(); here = h; document.title = doc.title; $('#view').replaceChildren(document.adoptNode($('main', doc))); setTone(doc.documentElement.dataset.theme, true); lenis.start(); lenis.scrollTo(0, { immediate: true, force: true }); window.scrollTo(0, 0); lastY = -1; hd.classList.remove('up', 'solid'); 
  if (intro) root.classList.add('intro'); const ready = enter(intro); measure(); await Promise.race([Promise.all([firstPhotos, ready]), new Promise((r) => setTimeout(r, 900))]); $('main').tabIndex = -1; $('main').focus({ preventScroll: true });
  if (intro) { w.style.visibility = 'hidden'; busy = false; return; }
  const q = { v: 100 }; const lift = () => { wp.style.clipPath = `polygon(0% 0%,100% 0%,${wave(q.v, Math.sin(q.v / 100 * Math.PI) * 11).reverse().join(',')})`; ln.style.transform = `translateY(${q.v / 100 * hgt - 34}px)`; }; gsap.to(th, { yPercent: -60, opacity: 0, duration: D * .5, ease: 'power3.in' }); await gsap.to(q, { v: 0, duration: D, ease: E.io, onUpdate: lift, onStart: lift }); w.style.visibility = 'hidden'; busy = false;
}
const fromHash = () => { const h = decodeURIComponent(location.hash.slice(1)); return /^[\w-]+(~\w+)?$/.test(h) && h !== 'main' ? h.replace(/~(\w+)$/, '.html?c=$1').replace(/^([\w-]+)$/, '$1.html') : null; };
addEventListener('popstate', () => { const h = framed ? fromHash() || 'index.html' : file() + location.search; if (h !== here) go(h, { push: false }); });

function leave() { cleanup.forEach((f) => f()); cleanup = []; frames = []; scrollers = [...scrollersKeep]; F?.drop($('#view')); F?.drama(.12); }
function enter(first) {
  const m = $('main'); scrollers = [...scrollersKeep]; firstPhotos = prime(m).first; reveals(m); marquees(m); filters(m, here.split('?c=')[1]); panels(m); arcs(m); extras(m); const s = stage(m); if (first !== undefined) after(m.querySelector('[data-stage]') ? s : Promise.resolve()); if (m.dataset.page !== 'index' && !$('[data-stage]', m)) F?.drama(.3);
  const w = $('[data-hero]', m)?._cl; if (w) first ? intro(w) : (w.go = 1); dirty = true; return s;
}
// ---------- the intro: a counter sews the name, then the lights come up ----------
async function intro(w) {
  const box = $('.intr'), n = $('.in-n'), f = $('.in-f'), l = $('.in-l'), hf = $('.hero-f'); root.classList.remove('introd'); box.style.opacity = ''; box.style.visibility = ''; lenis.stop(); const o = { v: 0 }; let done = false, fin = false;
  const paint = () => { n.textContent = Math.round(o.v); f.style.clipPath = `inset(-20% ${100 - o.v}% -20% 0)`; l.style.clipPath = `inset(-4px ${100 - o.v}% -4px 0)`; }; paint(); gsap.set(hf.children, { opacity: 0, y: 40 });
  const end = () => { if (done) return; done = true; tl.kill(); o.v = 100; paint(); store.set('falla', '1'); w.rv = .55; w.go = 1; root.classList.add('introd'); gsap.to(f, { opacity: 0, duration: .5, delay: .25 }); gsap.to($('.in-o'), { opacity: 0, duration: .3 }); gsap.to(hf.children, { opacity: 1, y: 0, duration: 1.3, ease: E.out, stagger: .1, delay: .35 }); setTimeout(() => { root.classList.remove('intro', 'introd'); f.style.opacity = ''; $('.in-o').style.opacity = ''; lenis.start(); }, 950); };
  $('[data-skip]').onclick = end; const tl = gsap.to(o, { v: 86, duration: still ? .01 : 1.7, ease: 'power2.inOut', onUpdate: paint }); await Promise.race([Promise.all([hero, tl]), new Promise((r) => setTimeout(r, 4500))]); if (done) return; fin = true; void fin; gsap.to(o, { v: 100, duration: still ? .01 : .5, ease: 'power2.out', onUpdate: paint, onComplete: end });
}

// ---------- go ----------
(async () => {
  window.__falla = true; history.scrollRestoration = 'manual'; drawBag(); await Promise.race([Promise.all([document.fonts.load('800 80px ZX'), document.fonts.load('500 40px ZX'), document.fonts.load('400 16px Z')]), new Promise((r) => setTimeout(r, 2500))]);
  footer(); const h = framed && fromHash(); const isHome = $('main').dataset.page === 'index'; if (h && h !== here) { root.classList.remove('intro'); enter(false); return go(h, { push: false }); }
  if (!isHome) { root.classList.remove('intro'); store.set('falla', '1'); } enter(isHome && root.classList.contains('intro')); measure();
  if ('serviceWorker' in navigator && !framed && !PACKED && !Q.has('nosw') && /^https:|^http:\/\/localhost/.test(location.href)) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
