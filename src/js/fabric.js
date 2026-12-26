// The cloth: a full-screen lit fabric behind everything, plus titles and the footer photo printed on it.
const VS = '#version 300 es\nin vec2 a;out vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
// whole-number hash: the usual fract() tricks leave straight seams on some graphics cards
const NOISE = `#version 300 es
precision highp float;precision highp int;precision highp sampler2D;in vec2 u;out vec4 O;
float h1(vec2 p){uvec2 v=uvec2(ivec2(floor(p)))*1664525u+1013904223u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=v>>16u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=v>>16u;return float((v.x^v.y)>>8u)*(1./16777216.);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}`;
const BG = NOISE + `uniform vec2 r,m;uniform float t,d;uniform vec3 c,k;uniform float press;
float H(vec2 p){vec2 q=p+vec2(ns(p*.8+t*.05),ns(p*.8+7.-t*.04))*1.5;float a=ns(q*vec2(.7,1.5)+t*.03);a+=.5*ns(q*vec2(1.5,2.9)-t*.04);a+=.2*ns(q*4.6);a+=.07*ns(q*10.);vec2 e=p-m;a-=press*exp(-dot(e,e)*2.6);return a;}
void main(){vec2 p=(u-.5)*vec2(r.x/r.y,1.)*2.4;float e=.012,h=H(p);vec3 n=normalize(vec3(h-H(p+vec2(e,0.)),h-H(p+vec2(0.,e)),e*1.7));
vec3 L=normalize(vec3(m-p,1.15));float f=max(dot(n,L),0.);vec3 V=normalize(L+vec3(0,0,1));float s=pow(max(dot(n,V),0.),22.);
float fall=1./(1.+dot(p-m,p-m)*.55);vec3 o=c+k*((f-.62)*(.35+fall)+s*.4*fall)*d;
o+=(h1(gl_FragCoord.xy+mod(floor(t*30.),997.)*vec2(13.,7.))-.5)*.022;O=vec4(o,1.);}`;
const TX = NOISE + `uniform sampler2D x;uniform vec2 r,m;uniform float t,rv,em,am,pr;uniform vec3 fg,ac;
void main(){vec2 q=vec2(u.x,1.-u.y)*r;float md=length((q-m)/em);float near=(1.-smoothstep(.25,1.5,md))*pr;
vec2 g=q/em;float n=ns(g*vec2(1.1,2.3)+vec2(t*.22,-t*.12));float n2=ns(g*vec2(3.2,1.4)-t*.18);
float w=sin((g.x*2.2+g.y*3.6+n*3.4)-t*1.1);float A=am*(1.-near)+(1.-rv)*.22;
vec2 ds=vec2(w*.55+(n2-.5)*1.3,(n-.5)*1.7)*A;vec2 a=vec2(0.);
for(int i=0;i<5;i++){float k=1.+(float(i)-2.)*.13;a+=texture(x,(q+ds*k*em)/r).rg;}a/=5.;
float sh=.88+.17*w*(1.-near)*(1.-n*.4)+.12*near;
vec2 th=gl_FragCoord.xy;float wv=(mod(floor(th.x/1.5)+floor(th.y/1.5),2.)-.5)*.13+(h1(th)-.5)*.2;sh+=wv*(1.-near*.8);
float cut=smoothstep(0.,.35,rv*1.5-n*.75-u.x*.4);
vec3 c=mix(fg,ac,clamp(a.g/max(a.r,.001),0.,1.))*clamp(sh,.0,1.08);float al=a.r*cut;O=vec4(c*al,al);}`;
const IM = NOISE + `uniform sampler2D x;uniform vec2 r,m,z;uniform float t,pr;
void main(){vec2 q=vec2(u.x,1.-u.y);vec2 v=(q-.5)*min(vec2(1.),vec2(r.x/r.y/z.x,z.x/(r.x/r.y)))*.94+.5;float as=r.x/r.y;vec2 g=q*vec2(as,1.);
float d=length(g-m*vec2(as,1.));float rp=sin(d*26.-t*4.)*exp(-d*3.6)*pr;float a=sin(g.x*3.+g.y*5.+ns(g*2.+t*.2)*4.-t*.9);
v+=vec2(a*.006+rp*.009,cos(g.y*4.+t*.7+a)*.007+rp*.012);vec3 c=texture(x,v).rgb;c*=1.+a*.07+rp*.25;c+=(h1(gl_FragCoord.xy)-.5)*.05;O=vec4(c,1.);}`;

function ctx(cv, o) {
  const g = cv.getContext('webgl2', o); if (!g) return null;
  const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  const mk = (fs) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, fs]]) { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); g.attachShader(p, h); } g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw Error('shader ' + g.getProgramInfoLog(p));
    const U = {}; for (let i = 0; i < g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i++) { const n = g.getActiveUniform(p, i).name; U[n] = g.getUniformLocation(p, n); } return { p, U }; };
  return { g, mk };
}
// the page's colours, the same as in site.css. They are blended here, so the page itself is restyled only once per change.
const rgb = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16) / 255);
export const THEMES = { ink: ['#0a0a0a', '#f5f3ef', '#e6df3a'], paper: ['#e9e5dc', '#12110f', '#8e2417'], red: ['#6d1a12', '#f8efe6', '#e6df3a'] };
const COL = Object.fromEntries(Object.entries(THEMES).map(([k, v]) => [k, v.flatMap(rgb)]));

export function makeFabric({ low, still }) {
  const bgc = document.querySelector('canvas.bg'), A = ctx(bgc, { alpha: false, antialias: false }), off = document.createElement('canvas'), B = ctx(off, { premultipliedAlpha: true, antialias: false });
  if (!A || !B) return null;
  const bg = A.mk(BG), tx = B.mk(TX), im = B.mk(IM);
  const m = { x: .3, y: .7, px: -9999, py: -9999 }, s = { x: .3, y: .7, press: 0 };
  let W, H, drama = 1, dramaT = 1, items = new Set(), photo = null, last = 0, fade = 1, covered = false, res = low ? 0 : 2; const RES = [420, 640, 860], cur = Float32Array.from(COL.ink), src = Float32Array.from(COL.ink); let dst = COL.ink; const col = { c: cur.subarray(0, 3), f: cur.subarray(3, 6), a: cur.subarray(6, 9) }, GOLD = [.902, .875, .227];
  const size = () => { W = innerWidth; H = innerHeight; const k = Math.min(1, RES[res] / W); bgc.width = W * k; bgc.height = H * k; A.g.viewport(0, 0, bgc.width, bgc.height); last = 0; };
  size();
  const tex = (g, src) => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src); for (const [k, v] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, k, v); return t; };
  const io = new IntersectionObserver((es) => es.forEach((e) => { const o = e.target._cl; if (!o) return; o.vis = e.isIntersecting; if (e.isIntersecting && o.auto) o.go = 1; }), { rootMargin: '0px 0px -6% 0px' });

  // draws a heading into a mask: red = letters, green = letters in the accent colour
  function print(o) {
    const el = o.el, st = getComputedStyle(el), fs = parseFloat(st.fontSize), b = el.getBoundingClientRect(), pd = fs * .34, D = Math.min(devicePixelRatio || 1, low ? 1 : fs > 200 ? 1.25 : 1.75);
    const w = b.width + pd * 2, h = b.height + pd * 2, c = o.c, k = Math.min(D, 3000 / w), msk = document.createElement('canvas'); msk.width = Math.round(w * k); msk.height = Math.round(h * k);
    const x = msk.getContext('2d'); x.scale(k, k); x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.textBaseline = 'alphabetic';
    const wk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; const R = document.createRange();
    while ((n = wk.nextNode())) { if (n.parentElement.closest('canvas')) continue; const ps = getComputedStyle(n.parentElement); x.font = `${ps.fontWeight} ${ps.fontSize} ZX`; x.letterSpacing = st.letterSpacing; x.fillStyle = n.parentElement.closest('mark') ? '#ff0' : '#f00'; const mm = x.measureText('x');
      for (const q of n.data.matchAll(/\S+/g)) { R.setStart(n, q.index); R.setEnd(n, q.index + q[0].length); const rr = R.getClientRects()[0]; if (!rr) continue; x.fillText(st.textTransform === 'lowercase' ? q[0].toLowerCase() : q[0], rr.left - b.left + pd, rr.top - b.top + pd + (rr.height - mm.fontBoundingBoxAscent - mm.fontBoundingBoxDescent) / 2 + mm.fontBoundingBoxAscent); } }
    if (o.t) B.g.deleteTexture(o.t); o.t = tex(B.g, msk); c.width = msk.width; c.height = msk.height; Object.assign(o, { w, h, k, fs, pd, dirty: 1 });
    c.style.cssText = `left:${-pd}px;top:${-pd}px;width:${w}px;height:${h}px`;
  }
  function drawTitle(o, t) {
    const g = B.g, r = o.r; if (off.width < o.c.width) off.width = o.c.width; if (off.height < o.c.height) off.height = o.c.height;
    g.viewport(0, off.height - o.c.height, o.c.width, o.c.height); g.scissor(0, off.height - o.c.height, o.c.width, o.c.height); g.enable(g.SCISSOR_TEST); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
    g.useProgram(tx.p); const U = tx.U; g.bindTexture(g.TEXTURE_2D, o.t); g.uniform2f(U.r, o.w, o.h); g.uniform2f(U.m, m.px - r.left + o.pd, m.py - r.top + o.pd); g.uniform1f(U.t, still ? 1 : t + o.seed); g.uniform1f(U.rv, o.rv); g.uniform1f(U.em, Math.max(o.fs, 60)); g.uniform1f(U.am, still ? 0 : .021); g.uniform1f(U.pr, o.near); 
    const F = o.fixed || col.f, C = o.fixed ? GOLD : col.a; g.uniform3fv(U.fg, F); g.uniform3fv(U.ac, C); g.drawArrays(g.TRIANGLES, 0, 3);
    const x = o.x; x.clearRect(0, 0, o.c.width, o.c.height); x.drawImage(off, 0, 0, o.c.width, o.c.height, 0, 0, o.c.width, o.c.height);
  }
  let raf = 0;
  return {
    m, size() { size(); items.forEach(print); },
    level(l) { if (low) return; res = l; size(); },
    drama(v) { dramaT = v; },
    cover(v) { covered = v; }, // something solid fills the screen, so the cloth behind it can rest
    theme(name, quick) { dst = COL[name] || COL.ink; src.set(cur); fade = quick || still ? 1 : 0; if (fade) cur.set(dst); last = 0; },
    // all layout reads happen here, before anything on the page is written
    read() { items.forEach((o) => { if (o.vis || o.dirty) o.r = o.el.getBoundingClientRect(); }); },
    add(el, { auto = true, fixed } = {}) {
      const c = document.createElement('canvas'); c.className = 'cl'; c.setAttribute('aria-hidden', 'true'); const o = { el, c, x: c.getContext('2d'), auto, rv: still ? 1 : 0, go: 0, near: 0, seed: Math.random() * 20, vis: false, fixed };
      print(o); el.appendChild(c); el.classList.add('cl-on'); el._cl = o; items.add(o); io.observe(el); return o;
    },
    drop(root) { items.forEach((o) => { if (root.contains(o.el)) { io.unobserve(o.el); B.g.deleteTexture(o.t); items.delete(o); } }); },
    photo(img) { const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); img.after(c); photo = { img, c, x: c.getContext('2d'), z: img.naturalWidth / img.naturalHeight, t: tex(B.g, img), on: false, pr: 0 }; return photo; },
    frame(now) {
      const dt = Math.min(.05, now - raf || .016); raf = now; if (still && last) { if (now - last < .2) return; }
      const e = 1 - Math.exp(-dt * 4.2); s.x += (m.x - s.x) * e; s.y += (m.y - s.y) * e; drama += (dramaT - drama) * (1 - Math.exp(-dt * 3));
      const fading = fade < 1; if (fading) { fade = Math.min(1, fade + dt / .62); const k = fade * fade * (3 - 2 * fade); for (let i = 0; i < 9; i++) cur[i] = src[i] + (dst[i] - src[i]) * k; }
      if (!covered && (now - last > (low ? .09 : .03) || (fading && !low))) {
        last = now; const g = A.g, U = bg.U, lum = col.c[0] + col.c[1] + col.c[2], dark = lum < .4; g.useProgram(bg.p); g.uniform2f(U.r, W, H); g.uniform2f(U.m, (s.x - .5) * W / H * 2.4, (.5 - s.y) * 2.4); g.uniform1f(U.t, still ? 4 : now); g.uniform3fv(U.c, col.c);
        g.uniform3fv(U.k, dark ? [1, .97, .92] : lum > 2 ? [.75, .73, .7] : [1, .42, .34]); g.uniform1f(U.d, dark ? .09 + .24 * drama : lum > 2 ? .2 : .3); g.uniform1f(U.press, .22); g.drawArrays(g.TRIANGLES, 0, 3);
      }
      items.forEach((o) => { if (!o.vis && !o.dirty) return; if (o.go && o.rv < 1) o.rv = Math.min(1, o.rv + dt / 1.5); 
        const r = o.r ||= o.el.getBoundingClientRect(), nr = m.px > r.left - o.fs * .5 && m.px < r.right + o.fs * .5 && m.py > r.top - o.fs * .4 && m.py < r.bottom + o.fs * .4 ? 1 : 0; o.near += (nr - o.near) * (1 - Math.exp(-dt * 5));
        if (still && !o.dirty && !fading && !o.again) return; o.again = fading; const calm = o.rv >= 1 && o.near < .01 && !fading; if (!o.dirty && now - (o.l || 0) < (low ? .12 : calm ? .03 : 0)) return; o.l = now; o.dirty = 0; drawTitle(o, now); });
      if (photo?.on) { const p = photo, g = B.g, k = low ? .4 : Math.min(1, [900, 1200, 1500][res] / W), w = Math.round(p.c.clientWidth * k), h = Math.round(p.c.clientHeight * k); if (p.c.width !== w || p.c.height !== h) { p.c.width = w; p.c.height = h; } if (off.width < w) off.width = w; if (off.height < h) off.height = h;
        p.pr += ((m.px > 0 ? 1 : 0) - p.pr) * e; g.disable(g.SCISSOR_TEST); g.viewport(0, off.height - h, w, h); g.useProgram(im.p); g.bindTexture(g.TEXTURE_2D, p.t); const U = im.U; g.uniform2f(U.r, w, h); g.uniform2f(U.z, p.z, 1); g.uniform2f(U.m, s.x, s.y); g.uniform1f(U.t, still ? 1 : now); g.uniform1f(U.pr, p.pr); g.drawArrays(g.TRIANGLES, 0, 3); p.x.drawImage(off, 0, 0, w, h, 0, 0, w, h); }
    },
  };
}
// a small woven tile, drawn once, laid over the cloth
export function weave() {
  const c = document.createElement('canvas'); c.width = c.height = 192; const x = c.getContext('2d'), d = x.createImageData(192, 192);
  for (let y = 0; y < 192; y++) for (let i = 0; i < 192; i++) { const o = (y * 192 + i) * 4, a = ((i >> 1) + (y >> 1)) % 4 < 2, v = a ? 255 : 0; d.data[o] = d.data[o + 1] = d.data[o + 2] = v; d.data[o + 3] = (a ? 5 : 13) + Math.random() * 15; }
  x.putImageData(d, 0, 0); return c.toDataURL();
}
