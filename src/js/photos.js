// Photos arrive before the scroll does: first what is on screen, then what is near, then the rest, nearest first.
const c = navigator.connection || {}, saver = !!c.saveData, slow = saver || /2g|3g/.test(c.effectiveType || '') || (c.downlink > 0 && c.downlink < 3);
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), jobs = new WeakMap(), box = (i) => i.closest('.ph,.pill') || i;
const at = (i) => box(i).getBoundingClientRect(), seen = (r) => r.width && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
// the smallest file that still covers the frame at up to 2x; the same rule runs inline in the page for the opening photo
const pick = (i, cap = 2) => { const W = i.dataset.w.split(' ').map(Number), f = i.offsetWidth ? i : box(i), need = Math.max(f.offsetWidth, f.offsetHeight * i.dataset.r) * Math.min(slow ? 1 : cap, devicePixelRatio || 1) * .9; return W.find((w) => w >= need) || W.at(-1); };
const url = (i, w) => `images/${i.dataset.f}-${w}.webp`;

export function load(i, high, cap) {
  const w = pick(i, cap), was = i._w || +i.dataset.on || 0; let job;
  if (was >= w && jobs.has(i)) { if (high) i.fetchPriority = 'high'; return jobs.get(i); }
  if (!was || was >= w) { const done = () => i.classList.add('got'); if (!was) { i.fetchPriority = high ? 'high' : 'low'; i.src = url(i, w); } job = i.decode().then(done, done); }
  else { const big = new Image(); big.src = url(i, w); job = big.decode().then(() => { i.src = big.src; i.classList.add('got'); }, () => i.classList.add('got')); } // sharper copy, swapped once it is decoded
  i._w = Math.max(w, was); jobs.set(i, job); return job;
}
let heavy = Promise.resolve(), now = null;
export const after = (p) => { heavy = Promise.race([p, wait(8000)]); };
export const add = (i) => now?.add(i); // photos made later, such as the copies in a marquee
export function prime(root) {
  now?.stop(); let live = true; const all = [...root.querySelectorAll('img[data-f]')], rs = all.map(at), on = all.filter((_, k) => seen(rs[k])), rest = all.filter((_, k) => !seen(rs[k]));
  const first = Promise.race([Promise.all(on.map((i) => load(i, true))), wait(2500)]), kids = new WeakMap();
  const near = new IntersectionObserver((l) => l.forEach((e) => { if (!e.isIntersecting) return; near.unobserve(e.target); const i = kids.get(e.target); if (seen(e.boundingClientRect)) load(i, true); else first.then(() => live && load(i)); }), { rootMargin: slow ? '200% 60%' : '400% 100%' });
  const watch = (i) => { kids.set(box(i), i); near.observe(box(i)); }; rest.forEach(watch);
  Promise.all([first, heavy]).then(() => { if (!live || saver) return; const mid = innerHeight / 2, q = rest.filter((i) => !i._w && box(i).getClientRects().length).map((i) => [i, Math.abs(at(i).top - mid)]).sort((a, b) => a[1] - b[1]).map((x) => x[0]);
    const next = () => { const i = live && q.shift(); if (i) (i._w ? next() : load(i).then(next)); }; for (let k = slow ? 1 : 4; k--;) next(); });
  return (now = { first, add: (i) => (i.src ? i.classList.add('got') : watch(i)), stop() { live = false; near.disconnect(); } });
}
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => document.querySelectorAll('img.got[data-f]').forEach((i) => box(i).getClientRects().length && load(i)), 400); });
