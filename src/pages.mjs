import { BRAND, MAIL, cats, products, stores, looks, articles, story, wool, steps, repairs, archive } from './data.mjs';
import { photos } from './photos.mjs';
import FILES from './photo-files.json' with { type: 'json' };
import { garment } from './garments.mjs';

// ---------- small helpers ----------
export const rich = (s) => s.replace(/\*(.+?)\*([.,?!]?)/g, '<strong>$1$2</strong>').replace(/\^(.+?)\^([.,?!]?)/g, '<mark>$1$2</mark>');
const plain = (s) => s.replace(/[*^]/g, '');
const kr = (n) => n.toLocaleString('en-US').replace(',', ' ') + ' kr';
// a photo without an address: photos.js picks the size that fits the frame and loads it in order
const pic = (id, alt = photos[id].text, cls = '') => { const f = FILES[id]; return `<img${cls && ` class="${cls}"`} data-f="${f.f}" data-w="${f.w.join(' ')}" data-r="${f.r}" alt="${alt.replace(/"/g, '&quot;')}" width="${photos[id].w}" height="${photos[id].h}" decoding="async">`; };
const I = (id) => ({ id });
const prod = (id) => products.find((p) => p.id === id);
const photo = (n, reveal = 'hem', cls = '', open) => { const s = photos[n]; return `<figure class="ph ${cls}" data-rv="${reveal}"${open ? ' data-open' : ''} style="--r:${s.w}/${s.h};--c:${FILES[n].c}">${pic(n)}<i class="sheen"></i><i class="stitch"></i></figure>`; };
const roll = (t) => `<span class="roll"><span>${t}</span><span aria-hidden="true">${t}</span></span>`;
const btn = (t, href, cls = '') => `<a class="btn ${cls}" href="${href}">${roll(t)}</a>`;
const act = (t, attrs, cls = '') => `<button type="button" class="btn ${cls}" ${attrs}>${roll(t)}</button>`;
const link = (t, href, cls = '') => `<a class="lnk ${cls}" href="${href}">${roll(t)}</a>`;
const title = (t, tag = 'h2', cls = '') => `<${tag} class="t ${cls}" data-cloth>${rich(t)}</${tag}>`;
const p = (t, cls = '') => `<p class="${cls}" data-lines>${rich(t)}</p>`;
const marquee = (items, cls = '', speed = 1) => `<div class="mq ${cls}" data-mq="${speed}"><div class="mq-t">${items.map((x) => `<span class="mq-i">${x.id ? `<span class="pill">${pic(x.id, '')}</span>` : `<span class="mq-w">${x}</span>`}</span>`).join('')}</div></div>`;
const card = (x, i = 0) => `<a class="card" href="product-${x.id}.html" data-cat="${x.cat}" style="--i:${i}">${photo(x.img, ['pleat', 'hem', 'seam'][i % 3])}<span class="card-l"><b>${x.name}</b><span>${x.kind}</span><span class="pr">${kr(x.price)}</span></span></a>`;
const acc = (rows) => `<div class="acc">${rows.map(([t, d], i) => `<div class="acc-r${i ? '' : ' on'}"><button type="button" aria-expanded="${!i}"><span>${t}</span><i></i></button><div class="acc-b"><div><p>${rich(d)}</p></div></div></div>`).join('')}</div>`;

// ---------- shell ----------
const menu = [
  ['Shop', 'collection.html', cats.map((c) => [c.name, `collection.html?c=${c.id}`, products.filter((x) => x.cat === c.id).length])],
  ['Stores', 'stores.html', stores.map((s) => [s.name, `store-${s.id}.html`, s.since])],
  ['House', 'story.html', [['Our story', 'story.html', 1962], ['The workshop', 'workshop.html', steps.length], ['The wool', 'wool.html', wool.length], ['Free repairs', 'repairs.html', '0 kr'], ['The archive', 'archive.html', archive.length]]],
  ['Looks', 'looks.html'], ['Journal', 'journal.html'],
];
const header = `<header class="hd"><a class="logo" href="index.html" aria-label="${BRAND}, home">fålla</a><nav aria-label="Main">${menu.map(([t, h, sub]) => `<div class="nv${sub ? ' has' : ''}">${link(t, h)}${sub ? `<div class="dd"><div>${sub.map(([a, b, c]) => `<a href="${b}">${roll(a)}<small>${c}</small></a>`).join('')}</div></div>` : ''}</div>`).join('')}</nav><button type="button" class="lnk bag-b" data-bag>${roll('Bag')}<b data-count>0</b></button><button type="button" class="lnk mb" data-menu aria-expanded="false">${roll('Menu')}</button></header>
<div class="mm" inert>${menu.map(([t, h, sub]) => `<div><a class="mm-t" href="${h}">${t}</a>${sub ? `<p>${sub.map(([a, b]) => `<a href="${b}">${a}</a>`).join('')}</p>` : ''}</div>`).join('')}</div>`;

const knots = [['Shop everything', 'collection.html'], ['Find a store', 'stores.html'], ['Our story', 'story.html'], ['Free repairs', 'repairs.html'], ['The archive', 'archive.html'], ['Journal', 'journal.html']];
const footer = `<footer class="ft" data-theme="ink"><div class="ft-s">
<div class="ft-img">${pic('footer').replace('<img', '<img data-ripple')}</div>
<div class="ft-c"><p class="ft-say">Made to be <strong>mended</strong>,<br>so come back <mark>whenever it tears</mark>.</p>
<div class="ft-th"><svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 60C120 -10 200 180 330 150S520 20 640 110S820 280 1010 170" fill="none"/></svg>${knots.map(([t, h], i) => `<a class="kn k${i}" href="${h}"><i></i>${roll(t)}</a>`).join('')}</div>
<div class="ft-a"><p><strong>Write to us</strong><br><a href="mailto:${MAIL}">${roll(MAIL)}</a></p><p><strong>First shop</strong><br>Kvarngatan 4, Kvarnholm</p></div>
<div class="ft-w" data-cloth>fålla</div>
<div class="ft-b"><span>© 2026 Fålla. A fictional brand, invented for this site.</span><button type="button" class="lnk" data-credits>${roll('3D credits')}</button><button type="button" class="lnk" data-replay>${roll('Replay the intro')}</button><button type="button" class="lnk" data-top>${roll('Back to the top')}</button></div></div>
<div class="fl fl-a"><p><span>That is the hem.</span></p></div><div class="fl fl-b"><p><span>Keep pulling the <mark>thread</mark>.</span></p></div>
<div class="seam" aria-hidden="true">${'<i></i>'.repeat(34)}</div></div></footer>`;

const dialogs = `<dialog class="dg bag" aria-label="Bag"><button type="button" class="lnk x" data-x>${roll('Close')}</button><h2 class="t s">Your bag</h2><div data-items></div><p class="bag-n">Checkout is not open yet. <strong>Every shop is.</strong></p>${btn('Find a store', 'stores.html')}</dialog>
<dialog class="dg look" aria-label="In this look"><button type="button" class="lnk x" data-x>${roll('Close')}</button><div data-look></div></dialog>
<dialog class="dg cred" aria-label="3D credits"><button type="button" class="lnk x" data-x>${roll('Close')}</button><h2 class="t s">3D credits</h2><p>The three garments are based on models shared under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, relabelled, relit and optimised for this site.</p><p><strong>Holm:</strong> “Wool Coat” by <a href="https://sketchfab.com/3d-models/216b5f7332b5475099c930c29acf9f37" target="_blank" rel="noopener">3DECraft</a><br><strong>Rut:</strong> “Puffer Jacket” by <a href="https://sketchfab.com/3d-models/ca50a464389b4ea8aa4c748bd43ec480" target="_blank" rel="noopener">sivayuce</a><br><strong>Dis:</strong> “Beanie” by <a href="https://sketchfab.com/3d-models/ff6dc83c818c4e2aa722cb89e6ada577" target="_blank" rel="noopener">oluwaphemi</a></p></dialog>`;

const lookData = JSON.stringify(looks.map((l) => ({ ...l, text: rich(l.text), img: pic(l.img, `Look: ${l.name}`), w: l.w.map((id) => { const x = prod(id); return { id, name: x.name, kind: x.kind, price: kr(x.price), img: pic(x.img, '') }; }) }))).replace(/</g, '\\u003c');

const three = (body) => (body.match(/data-stage="(\w+)"(?: data-model="(\w+)")?/) || []).slice(1);
// what the page needs first, asked for before any script has run
const LITE = `(matchMedia('(pointer:coarse)').matches||navigator.hardwareConcurrency<=4||/2g|3g/.test((navigator.connection||{}).effectiveType)||(navigator.connection||{}).saveData)`;
const SHOW = `(function(){var c=navigator.connection||{},s=c.saveData||/2g|3g/.test(c.effectiveType||'')||(c.downlink>0&&c.downlink<3);document.querySelectorAll('[data-open] img').forEach(function(i){var b=i.closest('.ph').getBoundingClientRect();if(b.top>innerHeight||!b.width)return;var n=Math.max(i.offsetWidth,i.offsetHeight*i.dataset.r)*Math.min(s?1:2,devicePixelRatio||1)*.9,w=i.dataset.w.split(' ').map(Number),k=w.find(function(x){return x>=n})||w[w.length-1];i.fetchPriority='high';i.dataset.on=k;i.src='images/'+i.dataset.f+'-'+k+'.webp'})})()`;
export function layout({ file, name, desc, body, theme = 'ink', cls = '' }, { chunks = [], packed, stamp = '', models = '' } = {}) {
  const [stage, model] = three(body), glb = stage && (model || 'coat');
  return `<!DOCTYPE html>
<html lang="en" data-theme="${theme}">
<head>
<meta charset="utf-8">
<title>${name}</title>
<meta name="claude:search" content="${desc}">
<meta name="description" content="${desc}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0a0a0a">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='5' fill='%230a0a0a'/%3E%3Cpath d='M5 21H27' stroke='%23e6df3a' stroke-width='3' stroke-dasharray='5 3.5'/%3E%3Cpath d='M5 12H27' stroke='%23f5f3ef' stroke-width='6'/%3E%3C/svg%3E">
<link rel="preload" href="fonts/zalando-sans-expanded.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/zalando-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="modulepreload" href="main.js?${stamp}">${stage ? chunks.map((c) => `<link rel="modulepreload" href="${c}">`).join('') : ''}
<link rel="stylesheet" href="site.css?${stamp}">
<script>window.__lite=${LITE};${glb && !packed ? `(function(){var l=document.createElement('link');l.rel='preload';l.as='fetch';l.crossOrigin='anonymous';l.href='models/${glb}'+(window.__lite?'-lite':'')+'.glb?${models}';document.head.append(l)})();` : ''}(function(d){d.classList.add('js');try{if(!sessionStorage.falla)d.classList.add('intro')}catch(e){}setTimeout(function(){if(!window.__falla){d.classList.remove('js','intro');document.querySelectorAll('img[data-f]').forEach(function(i){i.src='images/'+i.dataset.f+'-'+i.dataset.w.split(' ').pop()+'.webp'})}},6000)})(document.documentElement)</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<canvas class="bg" aria-hidden="true"></canvas><div class="weave" aria-hidden="true"></div>
${header}
<div id="view"><main id="main" class="${cls}" data-page="${file}">${body}</main></div>${/data-open/.test(body) ? `\n<script>${SHOW}</script>` : ''}
${footer}
<div class="wipe" aria-hidden="true"><div class="wp"><b></b></div><svg preserveAspectRatio="none" viewBox="0 0 100 2"><path d="M0 1H100"/></svg></div>
<div class="sb" aria-hidden="true"><i></i></div>
<div class="intr" aria-hidden="true"><div class="in-w"><span class="in-o">fålla</span><span class="in-f">fålla</span></div><i class="in-l"></i><b class="in-n">0</b><button type="button" class="lnk" data-skip>${roll('Skip')}</button></div>
${dialogs}
<script type="application/json" id="looks">${lookData}</script>
<script type="module" src="main.js?${stamp}"></script>
</body>
</html>`;
}

// ---------- home ----------
const feat = ['holm', 'rut', 'dis'].map(prod);
const home = () => `
<section class="stage" data-theme="ink" data-stage="home" aria-label="Featured garments"><div class="stage-s">
  <h1 class="hero-w" data-cloth data-hero>fålla</h1>
  ${feat.map((f, i) => `<div class="fn f${i}" aria-hidden="true">${f.name.toLowerCase()}</div>`).join('')}
  <canvas class="gl" aria-hidden="true"></canvas>
  <div class="hero-f"><p>Clothes from the cold side of Sweden, <strong>hemmed by hand</strong> and <mark>mended for free</mark>.</p><div class="row">${btn('Shop the winter', 'collection.html', 'hot')}${btn('Find a store', 'stores.html')}</div><p class="hero-r">Six shops.<br>One workshop.<br><strong>Two hundred and twelve sheep.</strong></p></div>
  ${feat.map((f, i) => `<article class="fi f${i}"><div class="fi-a"><h2>${f.kind}</h2><p>${rich(f.text)}</p></div><div class="fi-b"><p><strong>${f.cloth}</strong><br>${f.colour}</p><p class="big">${kr(f.price)}</p>${btn(`See the ${f.name}`, `product-${f.id}.html`, 'hot')}</div></article>`).join('')}
  <div class="fi-n" aria-hidden="true">${feat.map((f, i) => `<button type="button" tabindex="-1" data-go="${i}"><i></i></button>`).join('')}</div>
</div></section>

${marquee(['hemmed by hand', I('flock'), 'mended for free', I('rut'), 'worn in all weather', I('tove'), 'made in Kvarnholm', I('ebba')])}

<section class="stores" data-theme="ink" data-panels aria-label="Stores"><div class="stores-s">
  ${stores.slice(0, 3).map((s) => `<article class="pn"><button type="button" class="pn-h" aria-label="Open ${s.name}"></button>${pic(s.img)}<b class="pn-n">${s.n}</b><h2 class="pn-t">${s.name.toLowerCase()}</h2><div class="pn-c"><p>${rich(s.text)}</p>${btn('Visit the shop', `store-${s.id}.html`, 'hot')}</div><div class="pn-r">${s.rail.map((id, i) => card(prod(id), i)).join('')}</div></article>`).join('')}
</div></section>

<section class="sec rank" data-theme="ink" data-filter><div class="rank-l">${title('This week\'s top ten')}${p('Counted at the tills of all six shops, *every Sunday night*, by whoever loses at cards.')}<div class="fl-b2">${act('All of it', 'data-f="all" aria-pressed="true"', 'tab')}${cats.map((c) => act(c.name, `data-f="${c.id}" aria-pressed="false"`, 'tab')).join('')}</div>${link('See the whole collection', 'collection.html')}</div>
<div class="rank-g">${products.filter((x) => x.rank).map((x, i) => card(x, i).replace('</figure>', `</figure><b class="no">${x.rank}</b>`)).join('')}</div></section>

<section class="sec woolh" data-theme="paper"><div class="woolh-t">${title('Wool does ^most of the work^')}${p('It is warm when wet, quiet in the woods and *almost impossible to set on fire*. All we have to do is ^not ruin it^.')}</div>
<div class="xp" data-xp>${wool.map((w, i) => `<article class="xp-r${i ? '' : ' on'}"><button type="button" aria-expanded="${!i}"><b>${i + 1}</b><h3>${w.t}</h3><i></i></button><div class="xp-b"><div><p>${rich(w.d)}</p>${photo(w.img, 'none')}</div></div></article>`).join('')}</div>${btn('Follow the wool', 'wool.html')}</section>

<section class="sec arc-s" data-theme="ink" data-arc><div class="arc-h">${title('Seven ways to leave the house')}<div class="row">${act('Pause', 'data-pause aria-pressed="false"')}${link('All looks', 'looks.html')}</div></div>
<div class="arc" aria-label="Looks, drag to turn">${looks.map((l, i) => `<button type="button" class="arc-c" data-look="${i}" aria-label="${l.name}, see what is in this look">${photo(l.img, 'none')}<span>${l.name}</span></button>`).join('')}</div></section>

<section class="sec cat-s" data-theme="ink" aria-label="Categories"><div class="cats">${cats.map((c, i) => `<a class="ct" href="collection.html?c=${c.id}" data-rv="pleat" style="--i:${i}">${garment(c.g)}<span class="ct-c">${products.filter((x) => x.cat === c.id).length}</span><h3>${c.name}</h3><p>${c.line}</p></a>`).join('')}</div></section>

<section class="sec say" data-theme="red"><blockquote data-scrub>${rich('A hem is a promise. It says somebody ^thought about the edge^, folded it over twice, and *expected you to stay a while*.')}</blockquote><p class="by"><strong>Ingrid Lindhamn</strong>, founder, on a paper bag, 1962</p>${btn('Read our story', 'story.html')}</section>

${marquee(['free repairs', I('elbow'), 'since 1962', I('fold'), 'six shops', I('store-stormvik'), 'one very good dog', I('knapp')], 'out', -1)}

<section class="sec jr-s" data-theme="ink">${title('From the workshop floor')}<div class="jr">${articles.map((a) => `<a class="jr-r" href="article-${a.id}.html"><span class="jr-d">${a.date}</span><h3>${a.title}</h3><div class="jr-p"><div>${photo(a.img, 'none')}<p>${rich(a.lead)}</p></div></div></a>`).join('')}</div>${btn('Open the journal', 'journal.html')}</section>`;

// ---------- the 12 inner pages ----------
const pages = [];
const add = (file, name, desc, body, o = {}) => pages.push({ file, name, desc, body, ...o });
add('index', 'Fålla, clothes from the cold side of Sweden', 'Fålla is a fictional Swedish clothing brand with six shops. Wool coats, knitwear and tailoring, hemmed by hand in Kvarnholm and mended for free.', home(), { cls: 'home' });

// 1 story: a pinned year that rolls while the text passes
add('story', 'Our story, Fålla', 'How a sheepfold with a sewing machine became six shops: the story of Fålla from 1962 to today.', `
<section class="top wide" data-theme="ink">${title('Started in a sheepfold, ^finished with a hem^', 'h1')}${p('In Swedish, *fålla* means two things: to hem, and a fold for sheep. ^We began in one with the other.^', 'lead')}</section>
<section class="full">${photo('fold', 'seam', 'par', 1)}</section>
<section class="sec years" data-theme="ink" data-years><div class="yr" aria-hidden="true">${story.map((s, i) => `<b class="${i ? '' : 'on'}">${s.y}</b>`).join('')}</div><div class="yt">${story.map((s) => `<article><h2><span class="only-m">${s.y}. </span>${s.t}</h2><p data-lines>${rich(s.d)}</p></article>`).join('')}</div></section>
${marquee(['two kronor a leg', I('a-hem'), 'nineteen sixty two', I('spools'), 'still counting', I('a-tags')])}
<section class="sec duo" data-theme="red">${photo('ingrid', 'pleat')}<div>${title('Ingrid never liked the word fashion')}${p('She said it sounded like *something that was about to leave*. She preferred ^clothes^. She kept one rule on the wall above her machine: *if you would not mend it, do not make it*.')}${btn('See the workshop', 'workshop.html')}</div>${photo('spools', 'hem', 'low')}</section>`);

// 2 workshop: six steps that widen as you pass over them
add('workshop', 'The workshop, Fålla', 'Inside the Fålla workshop in Kvarnholm: six steps, forty two hands and one very old knife.', `
<section class="top split" data-theme="ink">${title('Forty two hands, ^one long table^', 'h1')}${p('Everything we sell passes through *one room in Kvarnholm*. You can stand in the doorway and watch. ^Most people stay an hour.^', 'lead')}</section>
<section class="full">${photo('table', 'pleat', 'par', 1)}</section>
<section class="sec" data-theme="paper">${title('Six steps, none skipped')}<div class="steps" data-steps>${steps.map((s, i) => `<article class="st${i ? '' : ' on'}" tabindex="0"><b>${i + 1}</b><h3>${s.t}</h3><div><p>${rich(s.d)}</p><p class="big">${s.time}</p></div></article>`).join('')}</div></section>
<section class="sec duo rev" data-theme="ink">${photo('basting', 'hem')}<div>${title('White thread first')}${p('Basting is a rehearsal. *Long, loose stitches* hold the coat together while we look for mistakes, and ^they all come out again^ before you ever see it.')}${p('We keep the used thread. It fills *the cushions in all six shops*.')}</div>${photo('hem', 'seam', 'low')}</section>
${marquee(['draw', I('table'), 'cut', I('basting'), 'baste', I('loom'), 'sew', I('spools'), 'press', I('bench'), 'hem'], 'out')}`);

// 3 wool: light page with a cloth picker by temperature
add('wool', 'The wool, Fålla', 'Where Fålla wool comes from, how it is washed and woven, and a small tool that picks the right layers for the temperature outside.', `
<section class="top" data-theme="paper">${title('Sheep have been ^testing this^ for ten thousand years', 'h1')}</section>
<section class="tri" data-theme="paper">${photo('flock', 'hem', '', 1)}${photo('river', 'pleat', '', 1)}${photo('loom', 'seam', '', 1)}</section>
<section class="sec wl" data-theme="paper">${wool.map((w) => `<article><h2>${w.t}</h2><p data-lines>${rich(w.d)}</p></article>`).join('')}</section>
<section class="sec temp" data-theme="ink" data-temp>${title('How cold is it where you are?')}<div class="temp-v"><output>-5°</output><div class="temp-g">${['tee', 'shirt', 'knit', 'overshirt', 'coat', 'puffer', 'scarf', 'beanie'].map((g) => garment(g, `tg-${g}`)).join('')}</div></div><input type="range" min="-30" max="20" value="-5" aria-label="Temperature in degrees Celsius"><p class="temp-t" aria-live="polite"></p></section>
${marquee(['warm when wet', I('flock'), 'quiet in the woods', I('river'), 'soft water', I('loom'), 'slow looms', I('tove')], '', -1)}`, { theme: 'paper' });

// 4 collection
add('collection', 'The collection, Fålla', 'All thirteen Fålla garments: outerwear, knitwear, tailoring and accessories.', `
<section class="top" data-theme="ink">${title('Thirteen things, ^all of them useful^', 'h1')}</section>
<section class="col" data-theme="ink" data-filter><div class="fl-b2 bar">${act('Everything', 'data-f="all" aria-pressed="true"', 'tab')}${cats.map((c) => act(c.name, `data-f="${c.id}" aria-pressed="false"`, 'tab')).join('')}</div><div class="grid">${products.map(card).join('')}</div></section>
${marquee(['room for a base layer', I('sund'), 'pockets for mittens', I('kaj'), 'no dye at all', I('dis')])}`);

// 5 product
products.forEach((x) => { const three = ['holm', 'rut', 'dis'].includes(x.id); const rel = products.filter((y) => y.cat === x.cat && y.id !== x.id).concat(products.filter((y) => y.cat !== x.cat)).slice(0, 4);
  add(`product-${x.id}`, `${x.name}, ${x.kind.toLowerCase()}, Fålla`, `${x.name}: ${plain(x.text)} ${x.cloth}, ${kr(x.price)}.`, `
<section class="pd" data-theme="ink"><div class="pd-v">${three ? `<div class="viewer" data-stage="one" data-model="${{ holm: 'coat', rut: 'jacket', dis: 'beanie' }[x.id]}"><canvas class="gl" aria-hidden="true"></canvas><p>Drag to turn it around</p></div>` : photo(x.img, 'pleat', '', 1)}</div>
<div class="pd-i">${title(x.name, 'h1')}<p class="pd-k">${x.kind} in ${x.colour.toLowerCase()}<b>${kr(x.price)}</b></p>${p(x.text, 'lead')}<div class="sizes" role="group" aria-label="Size">${(x.cat === 'accessories' ? ['One size'] : ['XS', 'S', 'M', 'L', 'XL']).map((s, i, a) => act(s, `data-size aria-pressed="${i === (a.length > 1 ? 2 : 0)}"`, 'tab')).join('')}</div>${act('Add to bag', `data-add='${JSON.stringify({ id: x.id, name: x.name, kind: x.kind, price: x.price, img: `images/${FILES[x.img].f}-240.webp` })}'`, 'hot big-b')}
${acc([['The cloth', `${x.cloth}. *Air it before you wash it*, and wash it far less than you think.`], ['The hem', 'Folded twice and sewn by one person. ^Mended free, for as long as you own it.^'], ['Where to try it', `On the rail today in *${stores.filter((s) => s.rail.includes(x.id)).map((s) => s.name).join(', ') || 'Kvarnholm and Ljungsala'}*. Any other shop can have it in two days.`]])}</div></section>
${three ? `<section class="sec duo pdp" data-theme="ink">${photo(x.img, 'seam')}<div>${title('Look closer')}${p('The model above is *life size on most laptops*. The real one is heavier, warmer and ^smells faintly of the workshop^.')}</div></section>` : ''}
<section class="sec" data-theme="paper">${title('Goes with')}<div class="grid">${rel.map(card).join('')}</div></section>`, { cls: 'p-product' }); });

// 6 stores: hung on a thread by latitude
const byLat = [...stores].sort((a, b) => b.lat - a.lat);
add('stores', 'Stores, Fålla', 'The six Fålla shops from Isdal in the north to Stormvik in the south, with addresses and opening hours.', `
<section class="top split" data-theme="ink">${title('Six doors, ^north to south^', 'h1')}${p('Every shop has a mending bench, a kettle and *somebody who can hem*. The further north you go, ^the stronger the coffee^.', 'lead')}</section>
<section class="lat" data-theme="ink" data-lat><svg viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M20 0C40 120 0 240 20 360S40 600 20 740S4 900 20 1000"/></svg>${byLat.map((s, i) => `<a class="lt" href="store-${s.id}.html"><i></i><span class="lt-d">${s.lat.toFixed(1)}° N</span><h2>${s.name.toLowerCase()}</h2><p>${s.mood}<br><strong>${s.addr}</strong></p>${photo(s.img, 'none')}</a>`).join('')}</section>
${marquee(['open today', I('store-kvarnholm'), 'kettle on', I('store-salto'), 'come in from the wind', I('store-stormvik'), 'mind the step', I('store-tallnas')], 'out')}`);

// 7 store
stores.forEach((s, i) => { const nx = stores[(i + 1) % 6];
  add(`store-${s.id}`, `${s.name}, Fålla stores`, `Fålla in ${s.name}: ${s.addr}. ${plain(s.text)}`, `
<section class="sh" data-theme="ink">${photo(s.img, 'seam', 'sh-p', 1)}${title(s.name, 'h1', 'sh-t')}</section>
<section class="sec sh-i" data-theme="ink">${p(s.text, 'lead')}<div class="sh-h"><h2>${s.addr}</h2><dl><div><dt>Monday to Friday</dt><dd>${s.hours[0]}</dd></div><div><dt>Saturday</dt><dd>${s.hours[1]}</dd></div><div><dt>Sunday</dt><dd>${s.hours[2]}</dd></div></dl></div><ul>${s.services.map((x) => `<li>${x}</li>`).join('')}</ul></section>
<section class="sec" data-theme="paper">${title(`On the rail in ${s.name}`)}<div class="grid three">${s.rail.map((id, k) => card(prod(id), k)).join('')}</div></section>
<a class="nx" href="store-${nx.id}.html" data-theme="ink"><span>Next door, more or less</span><b>${nx.name.toLowerCase()}</b><img class="soft" src="${FILES[nx.img].t}" alt="">${pic(nx.img, '', 'sharp')}</a>`); });

// 8 looks
add('looks', 'Looks, Fålla', 'Seven Fålla looks with everything that is in them.', `
<section class="top" data-theme="ink">${title('Seven ways to ^leave the house^', 'h1')}</section>
<section class="lk" data-theme="ink">${looks.map((l, i) => `<button type="button" class="lk-c" data-look="${i}">${photo(l.img, ['hem', 'pleat', 'seam'][i % 3], '', i < 2)}<span><b>${l.name}</b><span>${rich(l.text)}</span></span></button>`).join('')}<div class="lk-e">${title('The eighth is yours')}${p('Send us a picture. *The best one gets a free hem*, which everyone gets anyway.')}${btn('Start with a coat', 'product-holm.html', 'hot')}</div></section>
${marquee(['first ferry', I('holm'), 'barn red', I('rut'), 'net loft', I('kaj'), 'far shore', I('ebba')])}`);

// 9 journal
add('journal', 'Journal, Fålla', 'Notes from the Fålla workshop: cold rooms, lichen, repair cards and a dog called Knapp.', `
<section class="top" data-theme="ink">${title('Notes from ^people who sew^', 'h1')}</section>
<section class="jn" data-theme="ink">${articles.map((a, i) => `<a class="jn-c" href="article-${a.id}.html">${photo(a.img, ['seam', 'hem', 'pleat', 'hem'][i], '', i < 1)}<div><p>${a.date}</p><h2>${a.title}</h2><p>${rich(a.lead)}</p></div></a>`).join('')}</section>
${marquee(['four minutes', I('cold-door'), 'eleven attempts', I('lichen'), 'nine thousand cards', I('cards'), 'one dog', I('knapp')], 'out', -1)}`);

// 10 article
articles.forEach((a, i) => { const nx = articles[(i + 1) % 4];
  add(`article-${a.id}`, `${a.title}, Fålla`, plain(a.lead), `
<article class="ar" data-theme="paper"><header class="top">${title(a.title, 'h1')}<p class="ar-d">${a.date}</p></header>${photo(a.img, 'pleat', 'par full', 1)}<div class="ar-b">${p(a.lead, 'lead')}${a.body.slice(0, 2).map((x) => p(x)).join('')}</div></article>
<section class="sec say sm" data-theme="red"><blockquote data-scrub>${rich(a.pull)}</blockquote></section>
<section class="ar-b" data-theme="paper">${a.body.slice(2).map((x) => p(x)).join('')}${btn('Back to the journal', 'journal.html')}</section>
<a class="nx" href="article-${nx.id}.html" data-theme="ink"><span>Read next</span><b class="sm">${nx.title}</b><img class="soft" src="${FILES[nx.img].t}" alt="">${pic(nx.img, '', 'sharp')}</a>`, { theme: 'paper' }); });

// 11 repairs
add('repairs', 'Free repairs, Fålla', 'Fålla mends anything with its hem for free, for life. Prices, waiting times and how to hand something in.', `
<section class="top split" data-theme="ink">${title('Tear it. ^We insist.^', 'h1')}${p('If it has our hem, *we mend it free, for life*. Yours, your sister\'s, or the one you found in a barn.', 'lead')}</section>
<section class="mend" data-theme="ink" data-mend><p>Run your pointer along the tear</p><svg viewBox="0 0 1200 300" aria-label="A tear in the cloth that closes as you stitch it"><path class="tear"/><g class="sts"></g></svg><p class="mend-d" aria-live="polite"></p></section>
<section class="sec" data-theme="paper">${title('What it costs')}<div class="tb">${repairs.map((r) => `<div><h3>${r[0]}</h3><b>${r[1]}</b><span>${r[2]}</span></div>`).join('')}</div></section>
<section class="sec duo two" data-theme="ink">${photo('bench', 'hem')}<div>${title('Three ways to hand it in')}${acc([['Walk in', 'Any shop, any day. *Bring the thing and the story.* We write both on the card.'], ['Post it', 'Ask for a repair bag and it arrives in two days. ^Postage is on us, both ways.^'], ['Take the ferry', 'Leave it with the crew at Saltö. *They have done this before.*']])}${btn('Find a mending bench', 'stores.html', 'hot')}</div>${photo('elbow', 'pleat')}</section>
${marquee(['elbows', I('elbow'), 'pockets', I('algot'), 'zips', I('rut'), 'buttons', I('maj'), 'never the hem'])}`);

// 12 archive
add('archive', 'The archive, Fålla', 'A gallery of eight objects from sixty years of Fålla, from the first trouser hem to a single mitten.', `
<section class="top" data-theme="ink">${title('Things we ^could not throw away^', 'h1')}</section>
<section class="av" data-theme="ink">${archive.map((a, i) => `<button type="button" class="av-c a${i}" data-zoom data-t="${a.t}, ${a.y}" data-d="${a.d}">${photo(a.img, ['hem', 'pleat', 'seam'][i % 3], '', i < 2)}<span><b>${a.y}</b>${a.t}</span></button>`).join('')}</section>
${marquee(['please do touch', I('a-tags'), 'box fourteen', I('a-card'), 'the right mitten', I('a-mitten'), 'forty made', I('a-coat')], 'out')}`);
export default pages;
