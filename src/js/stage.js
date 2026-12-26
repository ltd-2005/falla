// The three garments. One renderer, moved into whichever canvas slot is on screen, drawn only when something changes.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const SPEC = {
  coat: { h: 2.5, tint: '#8f9092', sheen: '#a8a7a3', sh: .5, rough: .95, bump: 1.4, ry: 0, y: 0 },
  jacket: { h: 2.35, sheen: '#ff9a80', sh: .45, rough: .88, ry: 0, y: 0 },
  beanie: { h: 1.65, sheen: '#ffffff', sh: .5, rough: 1, ry: 0, y: 0 },
};
let R, scene, cam, key, rim, env, low = false, lvl = 2, resize = null;
const cache = {}, nap = () => new Promise((r) => setTimeout(r, 0)), DPR = [.8, 1.25, 1.75], SHADOW = [512, 1024, 1536];
export function level(l) { if (low) return; lvl = l; key.shadow.mapSize.setScalar(SHADOW[l]); key.shadow.map?.dispose(); key.shadow.map = null; resize?.(true); }

function studio() {
  // softboxes for reflections and fill: one large warm key, a cool strip behind, a dim floor
  const s = new THREE.Scene(), box = (c, i, x, y, z, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.background = new THREE.Color('#1c1b1a');
  box('#fff1dc', 9, 4, 4, 5, 5, 4); box('#e6ebf2', 4.5, -5, 2, -3, 2, 6); box('#ffe9cf', 5, 5.5, 1, -3.5, 1.5, 6); box('#ffffff', 1.6, -5, 0, 4, 4, 5); box('#8a8378', 1, 0, -5, 0, 9, 9);
  const p = new THREE.PMREMGenerator(R), t = p.fromScene(s, .03).texture; p.dispose(); return t;
}
export function init(isLow, l) {
  low = isLow; lvl = low ? 0 : l; const c = document.createElement('canvas');
  R = new THREE.WebGLRenderer({ canvas: c, antialias: !low, alpha: true, powerPreference: 'high-performance' });
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.shadowMap.autoUpdate = false;
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(26, 1, .1, 40); cam.position.z = 7.4; env = scene.environment = studio(); scene.environmentIntensity = .8;
  key = new THREE.DirectionalLight('#ffe8c9', 3.4); key.position.set(2.5, 3.4, 4); key.castShadow = true; key.shadow.mapSize.setScalar(SHADOW[lvl]); Object.assign(key.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2, near: .5, far: 12 }); key.shadow.bias = -.0004; key.shadow.normalBias = .012; key.shadow.radius = 3; scene.add(key);
  rim = new THREE.DirectionalLight('#e4eaf2', 2.4); rim.position.set(-3.4, 2.2, -3.2); scene.add(rim); const r2 = new THREE.DirectionalLight('#ffdcb0', 2.4); r2.position.set(3.6, 1.4, -3); scene.add(r2);
  return R;
}
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
if (PACKED) loader.register((parser) => { parser.textureLoader = new THREE.TextureLoader(parser.options.manager); return { name: 'plain-textures' }; });
// the preview host does not serve .glb files, so there the same model comes packed as text
const fetchModel = async (name) => {
  if (!PACKED) { // a dropped download gets two more tries
    for (const pause of [1500, 4000, 0]) { try { const r = await fetch(`models/${name}${window.__lite ? '-lite' : ''}.glb`); if (r.ok) return await r.arrayBuffer(); } catch (e) { if (!pause) throw e; } if (pause) await new Promise((r) => setTimeout(r, pause)); }
    throw Error('model ' + name + ' is missing');
  }
  const t = await fetch(`models/${name}.json`); if (!t.ok) throw Error('model ' + name + ' is missing'); const s = atob((await t.json()).glb), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a.buffer;
};
export function load(name) {
  return cache[name] ||= fetchModel(name).then((b) => loader.parseAsync(b, '')).then((g) => {
    const S = SPEC[name], o = g.scene, b = new THREE.Box3().setFromObject(o), c = b.getCenter(new THREE.Vector3()), k = S.h / (b.max.y - b.min.y), in1 = new THREE.Group(), root = new THREE.Group();
    in1.add(o); in1.scale.setScalar(k); in1.position.copy(c).multiplyScalar(-k); root.add(in1);
    o.traverse((m) => { if (!m.isMesh) return; m.castShadow = m.receiveShadow = true; const a = m.material, n = new THREE.MeshPhysicalMaterial({ map: a.map, normalMap: a.normalMap, roughnessMap: name === 'coat' ? null : a.roughnessMap, color: new THREE.Color(S.tint || '#ffffff'), roughness: S.rough, metalness: 0, sheen: S.sh, sheenColor: new THREE.Color(S.sheen), sheenRoughness: .42, side: name === 'jacket' ? THREE.DoubleSide : a.side });
      if (n.normalMap && a.normalScale) n.normalScale.copy(a.normalScale); if (S.bump) { n.bumpMap = a.map; n.bumpScale = S.bump; } for (const t of [n.map, n.normalMap]) if (t) t.anisotropy = 8; m.material = n; });
    root.visible = false; scene.add(root); return { root, y: -9, ty: 0, ry: 0, spin: 0, z: 0 };
  });
}
export async function mount(slot, names, { still, onReady, lazy } = {}) {
  let W = 0, H = 0, dead = false, drag = null, dx = 0, vx = 0, dy = 0, dirty = 3, on = 0; const M = []; const p = { x: 0, y: 0, tx: 0, ty: 0 };
  Object.values(cache).forEach((q) => q.then((m) => (m.root.visible = false)));
  const cv = R.domElement; cv.className = slot.className; cv.setAttribute('aria-hidden', 'true'); slot.replaceWith(cv);
  const size = (force) => { const r = cv.parentElement?.getBoundingClientRect(); if (!r || !r.width) return; if (force !== true && r.width === W && r.height === H) return; W = r.width; H = r.height; const px = Math.min(devicePixelRatio || 1, DPR[lvl]); R.setPixelRatio(px); R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); dirty = 3; };
  const ro = new ResizeObserver(() => size()); ro.observe(cv.parentElement); size(); resize = size;
  const down = (e) => { drag = e.clientX; vx = 0; }, move = (e) => { if (drag === null) return; vx = (e.clientX - drag) * .008; dx += vx; drag = e.clientX; }, up = () => (drag = null);
  cv.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  const add = async (i) => { const m = await load(names[i]); if (dead) return;
    if (!m.warm) { const T = new Set(); m.root.traverse((o) => { if (o.isMesh) for (const k of ['map', 'normalMap', 'roughnessMap']) if (o.material[k]) T.add(o.material[k]); }); for (const t of T) { R.initTexture(t); await nap(); if (dead) return; } m.warm = true; } // one picture per task, so the page never freezes
    M[i] = m; M[i].y = i ? -5 : (still ? 0 : -3.2); M[i].spin = i ? 0 : (still ? 0 : -1.6); M[i].root.visible = true; await R.compileAsync(scene, cam); dirty = 3; };
  await add(0); on = 1; onReady?.();
  const rest = (async () => { if (lazy) await lazy; for (let i = 1; i < names.length && !dead; i++) await add(i); })(); rest.catch(() => {});
  const api = {
    idx: 0, x: 0, scale: 1, turn: 0, up: 0,
    pointer(x, y) { p.tx = x; p.ty = y; },
    frame(dt) {
      if (dead || !on || !W) return; const e = still ? 1 : 1 - Math.exp(-dt * 4.4), e2 = still ? 1 : 1 - Math.exp(-dt * 3.2); let mv = 0; const L = (a, b, k) => { const d = (b - a) * k; mv = Math.max(mv, Math.abs(d)); return a + d; };
      p.x = L(p.x, p.tx, e); p.y = L(p.y, p.ty, e); if (drag === null) { vx *= Math.exp(-dt * 3); dx += vx; mv = Math.max(mv, Math.abs(vx)); }
      dy = L(dy, api.turn, e); api._x = L(api._x ?? api.x, api.x, e2); api._s = L(api._s ?? api.scale, api.scale, e2); api._u = L(api._u ?? api.up, api.up, e2);
      const fit = Math.min(1, cam.aspect / .82);
      M.forEach((m, i) => { if (!m) return; const q = i - api.idx; m.ty = q === 0 ? 0 : q < 0 ? 4.4 : -4.4; m.y = L(m.y, m.ty, e2); m.spin = L(m.spin, q === 0 ? 0 : q < 0 ? 2.4 : -2.4, e2); m.root.visible = Math.abs(m.y) < 4.2;
        m.root.position.set(api._x, m.y + api._u, 0); m.root.rotation.set(p.y * .16, m.spin + dy + dx + p.x * .5, 0); m.root.scale.setScalar(api._s * fit); });
      key.position.set(2.2 + p.x * 3.6, 3.2 - p.y * 2.2, 4.2);
      if (mv > .00015) dirty = 2; if (dirty <= 0) return; dirty--; R.shadowMap.needsUpdate = true; R.render(scene, cam);
    },
    kill() { dead = true; if (resize === size) resize = null; ro.disconnect(); cv.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); M.forEach((m) => m && (m.root.visible = false)); },
    info: () => R.info.render,
  };
  return api;
}
