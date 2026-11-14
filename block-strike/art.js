// 美術：貼圖、合併幾何、角色、武器模型、場景裝飾。全部用程式產生，沒有外部素材。
import * as THREE from './vendor/three.module.min.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';

let seed = 20240;
const R = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
export const hash = (x, y) => { let h = Math.imul(x * 374761393 + y * 668265263, 1274126177); return ((h ^ (h >>> 13)) >>> 0) / 4294967296; };

// ───────── 貼圖 ─────────
function tex(size, draw, rep) {
  const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  if (rep) t.repeat.set(rep[0], rep[1]); return t;
}
const noise = (g, s, n, a, sz = 3) => { for (let i = 0; i < n; i++) { g.fillStyle = R() < .5 ? `rgba(0,0,0,${R(0, a)})` : `rgba(255,255,255,${R(0, a)})`; g.fillRect(R(0, s), R(0, s), R(1, sz), R(1, sz)); } };
const blotch = (g, s, n, rgb, a) => { for (let i = 0; i < n; i++) { const x = R(0, s), y = R(0, s), r = R(30, 130); const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${rgb},${R(a / 3, a)})`); gr.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); } };
const plasterTex = () => tex(1024, (g, s) => {
  g.fillStyle = '#fff'; g.fillRect(0, 0, s, s); noise(g, s, 26000, .06); blotch(g, s, 40, '90,60,30', .1);
  for (let p = 0; p < 5; p++) {
    const px = R(20, s - 150), py = R(40, s - 120), pw = R(60, 130), ph = R(36, 70);
    g.save(); g.beginPath(); g.ellipse(px + pw / 2, py + ph / 2, pw / 2, ph / 2, R(-.4, .4), 0, 7); g.clip();
    g.fillStyle = '#c4a17c'; g.fillRect(px, py, pw, ph);
    for (let y = py, r = 0; y < py + ph; y += 14, r++) for (let x = px - (r % 2) * 16; x < px + pw; x += 32) { g.fillStyle = `rgb(${R(150, 180) | 0},${R(110, 130) | 0},${R(85, 105) | 0})`; g.fillRect(x + 1, y + 1, 30, 12); }
    g.restore();
  }
  g.strokeStyle = 'rgba(60,40,20,.25)'; g.lineWidth = 1.3;
  for (let i = 0; i < 14; i++) { g.beginPath(); let x = R(0, s), y = R(0, s); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += R(-18, 18); y += R(8, 30); g.lineTo(x, y); } g.stroke(); }
});
const concreteTex = () => tex(1024, (g, s) => {
  g.fillStyle = '#fff'; g.fillRect(0, 0, s, s); noise(g, s, 30000, .07); blotch(g, s, 30, '40,45,50', .12);
  g.fillStyle = 'rgba(0,0,0,.22)'; for (let i = 0; i < 4; i++) { g.fillRect(0, i * 256, s, 4); g.fillRect(i * 256 + (i % 2) * 128, 0, 4, s); }
  g.fillStyle = 'rgba(0,0,0,.35)'; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) for (const [dx, dy] of [[26, 26], [230, 26], [26, 230], [230, 230]]) { g.beginPath(); g.arc(x * 256 + dx, y * 256 + dy, 5, 0, 7); g.fill(); }
  for (let i = 0; i < 12; i++) { const x = R(0, s), gr = g.createLinearGradient(0, 0, 0, R(200, 500)); gr.addColorStop(0, 'rgba(60,40,20,.2)'); gr.addColorStop(1, 'rgba(60,40,20,0)'); g.fillStyle = gr; g.fillRect(x, 0, R(6, 22), 500); }
});
const paveTex = () => tex(1024, (g, s) => {
  g.fillStyle = '#d9bf8a'; g.fillRect(0, 0, s, s); noise(g, s, 16000, .08, 4);
  for (let y = 0, r = 0; y < s; y += 128, r++) for (let x = -(r % 2) * 96; x < s; x += 192) {
    if (R() < .12) continue;
    const v = R(190, 222) | 0; g.fillStyle = `rgb(${v + 18},${v + 2},${v - 38})`;
    g.beginPath(); g.roundRect(x + 6, y + 6, 180, 116, 14); g.fill();
    g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(x + 14, y + 11, 164, 6);
  }
  noise(g, s, 9000, .05); blotch(g, s, 20, '120,90,50', .1);
});
const slabTex = () => tex(1024, (g, s) => {
  g.fillStyle = '#fff'; g.fillRect(0, 0, s, s); noise(g, s, 30000, .08, 4); blotch(g, s, 36, '30,30,30', .14);
  g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, 0, s, 5); g.fillRect(0, 0, 5, s); g.fillRect(0, s / 2, s, 4); g.fillRect(s / 2, 0, 4, s);
  g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 1.5; for (let i = 0; i < 8; i++) { g.beginPath(); let x = R(0, s), y = R(0, s); g.moveTo(x, y); for (let k = 0; k < 7; k++) { x += R(-30, 30); y += R(-30, 30); g.lineTo(x, y); } g.stroke(); }
});
const woodTex = (planks = 4) => tex(256, (g, s) => {
  g.fillStyle = '#c99657'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < planks; i++) { g.fillStyle = `rgba(80,45,10,${R(.02, .18)})`; g.fillRect(0, i * s / planks, s, s / planks); g.fillStyle = 'rgba(50,25,5,.55)'; g.fillRect(0, i * s / planks, s, 3); }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(70,40,10,${R(.03, .12)})`; g.fillRect(R(0, s), R(0, s), R(20, 80), 1.5); }
});
const crateTex = () => tex(256, (g, s) => {
  g.drawImage(woodTex(5).image, 0, 0);
  g.strokeStyle = '#7d5526'; g.lineWidth = 30; g.strokeRect(15, 15, s - 30, s - 30);
  g.lineWidth = 22; g.beginPath(); g.moveTo(22, 22); g.lineTo(s - 22, s - 22); g.stroke();
  g.fillStyle = '#4a3418'; for (const [x, y] of [[15, 15], [s - 15, 15], [15, s - 15], [s - 15, s - 15]]) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
});
const corrTex = () => tex(256, (g, s) => {
  g.fillStyle = '#fff'; g.fillRect(0, 0, s, s);
  for (let x = 0; x < s; x += 32) { const gr = g.createLinearGradient(x, 0, x + 32, 0); gr.addColorStop(0, 'rgba(0,0,0,.28)'); gr.addColorStop(.5, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.28)'); g.fillStyle = gr; g.fillRect(x, 0, 32, s); }
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, s, 8); g.fillRect(0, s - 8, s, 8); noise(g, s, 1500, .08); blotch(g, s, 5, '90,50,20', .25);
});
function faceTex(skin, masked) {
  return tex(128, (g, s) => {
    g.fillStyle = skin; g.fillRect(0, 0, s, s);
    g.fillStyle = '#fff'; g.beginPath(); g.roundRect(26, 46, 26, 22, 6); g.roundRect(76, 46, 26, 22, 6); g.fill();
    g.fillStyle = '#2a1c12'; g.beginPath(); g.roundRect(35, 50, 15, 18, 5); g.roundRect(79, 50, 15, 18, 5); g.fill();
    g.fillStyle = '#fff'; g.fillRect(39, 53, 4, 4); g.fillRect(83, 53, 4, 4);
    g.strokeStyle = '#3a2616'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(24, 40); g.lineTo(52, 36); g.moveTo(104, 40); g.lineTo(76, 36); g.stroke();
    if (!masked) { g.lineWidth = 5; g.beginPath(); g.moveTo(50, 98); g.quadraticCurveTo(64, 104, 78, 97); g.stroke(); }
  });
}
const SKINS = ['#f0c49a', '#d99a6c', '#b97a4e', '#8d5a34', '#f5d3b0'];
const faces = {};
const faceMat = (i, masked) => faces[i + '|' + masked] ||= new THREE.MeshStandardMaterial({ map: faceTex(SKINS[i], masked), roughness: .75 });

// ───────── 合併幾何（一個 Builder 最後變成一個 mesh，一次繪製）─────────
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1), _c = new THREE.Color();
export class Builder {
  constructor() { this.pos = []; this.nor = []; this.col = []; this.base = new THREE.Matrix4(); }
  at(x, y, z, ry = 0) { this.base.makeRotationY(ry).setPosition(x, y, z); return this; }
  geo(g, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, order = 'XYZ') {
    const ng = g.index ? g.toNonIndexed() : g.clone();
    _m.compose(_v.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, order)), _s).premultiply(this.base);
    ng.applyMatrix4(_m);
    const p = ng.attributes.position.array, n = ng.attributes.normal.array; _c.set(color);
    for (let i = 0; i < p.length; i++) { this.pos.push(p[i]); this.nor.push(n[i]); }
    for (let i = 0; i < p.length / 3; i++) this.col.push(_c.r, _c.g, _c.b);
    ng.dispose(); if (g !== ng) g.dispose();
    return this;
  }
  box(w, h, d, color, x, y, z, rx, ry, rz) { return this.geo(new THREE.BoxGeometry(w, h, d), color, x, y, z, rx, ry, rz); }
  rbox(w, h, d, color, x, y, z, rx, ry, rz, r = .035) { return this.geo(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), color, x, y, z, rx, ry, rz); }
  cyl(r, len, color, x, y, z, axis = 'z', seg = 8, r2 = r) { return this.geo(new THREE.CylinderGeometry(r2, r, len, seg), color, x, y, z, axis === 'z' ? Math.PI / 2 : 0, 0, axis === 'x' ? Math.PI / 2 : 0); }
  mesh(mat, shadow = true) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = shadow; return m;
  }
}
const vcMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, metalness: .08 });
const decorMat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
const flashMat = new THREE.MeshBasicMaterial({ color: 0xffe066 });

// ───────── 武器模型（槍口朝 -Z）─────────
const METAL = 0x555b64, DARK = 0x33373d, WOOD = 0xb9763a, STEEL = 0x9aa0a8, GREEN = 0x4d6b4a, TAN = 0xb59a6a;
// 回傳 { tip: 槍口 z, grip: 右手 z, lh: 左手 z（null 表示單手） }
function weaponParts(b, k) {
  if (k === 'knife') { b.rbox(.012, .05, .22, 0xd8dde2, 0, .01, -.15, 0, 0, 0, .004); b.box(.05, .075, .016, DARK, 0, .005, -.03); b.rbox(.032, .042, .13, 0x3a2a1a, 0, 0, .045); return { tip: -.26, grip: .05, lh: null }; }
  if (k === 'grenade') { b.rbox(.075, .095, .075, GREEN, 0, 0, 0, 0, 0, 0, .03); b.box(.025, .03, .03, METAL, 0, .06, 0); b.box(.012, .07, .02, STEEL, .03, .03, 0); return { tip: 0, grip: 0, lh: null }; }
  if (k === 'pistol') {
    b.rbox(.036, .046, .2, METAL, 0, .03, -.06, 0, 0, 0, .01); b.rbox(.032, .03, .16, DARK, 0, -.005, -.04, 0, 0, 0, .008);
    b.rbox(.034, .115, .052, DARK, 0, -.07, .03, -.2, 0, 0, .012); b.box(.008, .02, .012, DARK, 0, .058, -.14);
    return { tip: -.17, grip: .03, lh: null };
  }
  if (k === 'magnum') {
    b.rbox(.034, .04, .26, STEEL, 0, .035, -.12, 0, 0, 0, .01); b.rbox(.026, .02, .22, STEEL, 0, .003, -.13, 0, 0, 0, .006);
    b.cyl(.034, .07, STEEL, 0, .025, .0, 'z', 10); b.rbox(.03, .05, .08, STEEL, 0, .02, .06, 0, 0, 0, .01);
    b.rbox(.036, .12, .055, WOOD, 0, -.065, .07, -.28, 0, 0, .015); b.box(.008, .022, .012, DARK, 0, .065, -.23);
    return { tip: -.26, grip: .06, lh: null };
  }
  const grip = (c = DARK) => b.rbox(.046, .13, .06, c, 0, -.1, .13, -.32, 0, 0, .015);
  if (k === 'shotgun') {
    b.rbox(.056, .085, .3, DARK, 0, 0, 0, 0, 0, 0, .015); b.cyl(.017, .52, METAL, 0, .02, -.4); b.cyl(.015, .44, DARK, 0, -.02, -.36);
    b.rbox(.064, .055, .19, WOOD, 0, -.02, -.34, 0, 0, 0, .02); b.rbox(.05, .1, .34, WOOD, 0, -.035, .33, -.1, 0, 0, .02); b.rbox(.054, .12, .03, DARK, 0, -.055, .5, 0, 0, 0, .008);
    grip(WOOD); return { tip: -.68, grip: .14, lh: -.34 };
  }
  if (k === 'smg') {
    b.rbox(.056, .1, .32, DARK, 0, 0, -.02, 0, 0, 0, .015); b.cyl(.02, .14, METAL, 0, .01, -.25); b.rbox(.036, .2, .05, METAL, 0, -.14, -.04, .05, 0, 0, .01);
    b.rbox(.032, .095, .038, DARK, 0, -.085, -.15, .1, 0, 0, .01); b.rbox(.02, .02, .26, METAL, 0, .02, .27); b.rbox(.03, .1, .022, DARK, 0, -.005, .4);
    b.box(.03, .02, .2, METAL, 0, .06, -.02); grip(); return { tip: -.33, grip: .14, lh: -.15 };
  }
  if (k === 'rifle') {
    b.rbox(.058, .1, .36, METAL, 0, 0, 0, 0, 0, 0, .015); b.rbox(.05, .03, .3, DARK, 0, .06, -.02, 0, 0, 0, .01);
    b.rbox(.064, .085, .3, WOOD, 0, -.005, -.33, 0, 0, 0, .02); b.rbox(.034, .034, .3, METAL, 0, .055, -.33, 0, 0, 0, .012);
    b.cyl(.013, .34, DARK, 0, .012, -.64); b.cyl(.02, .07, DARK, 0, .012, -.83, 'z', 10); b.box(.012, .07, .02, DARK, 0, .07, -.74); b.box(.04, .03, .05, DARK, 0, .085, .1);
    for (let i = 0; i < 4; i++) b.rbox(.04, .075, .07, DARK, 0, -.085 - i * .058, -.07 - i * i * .012, .12 + i * .13, 0, 0, .01);
    b.rbox(.052, .11, .34, WOOD, 0, -.035, .36, -.09, 0, 0, .02); b.rbox(.056, .13, .03, DARK, 0, -.05, .535, 0, 0, 0, .008);
    grip(WOOD); return { tip: -.87, grip: .14, lh: -.34 };
  }
  if (k === 'carbine') {
    b.rbox(.056, .1, .34, DARK, 0, 0, 0, 0, 0, 0, .015); b.rbox(.062, .075, .28, 0x41464d, 0, .005, -.31, 0, 0, 0, .018); b.box(.03, .018, .52, DARK, 0, .062, -.15);
    b.cyl(.012, .2, METAL, 0, .012, -.55); b.cyl(.018, .06, DARK, 0, .012, -.66, 'z', 10); b.rbox(.04, .2, .066, TAN, 0, -.14, -.05, .12, 0, 0, .012);
    b.rbox(.03, .03, .22, DARK, 0, .01, .27); b.rbox(.05, .1, .14, DARK, 0, -.02, .4, 0, 0, 0, .015); b.rbox(.036, .055, .09, DARK, 0, .1, 0, 0, 0, 0, .012);
    b.box(.02, .05, .012, DARK, 0, .09, -.42); grip(); return { tip: -.69, grip: .14, lh: -.32 };
  }
  if (k === 'sniper') {
    b.rbox(.06, .09, .5, GREEN, 0, 0, -.02, 0, 0, 0, .02); b.rbox(.056, .12, .34, GREEN, 0, -.03, .4, -.06, 0, 0, .025); b.rbox(.06, .13, .03, DARK, 0, -.04, .57);
    b.cyl(.014, .62, DARK, 0, .015, -.57); b.cyl(.022, .09, DARK, 0, .015, -.84, 'z', 10); b.cyl(.028, .3, DARK, 0, .1, -.02, 'z', 12); b.cyl(.036, .06, DARK, 0, .1, -.19, 'z', 12); b.cyl(.033, .05, DARK, 0, .1, .15, 'z', 12);
    b.box(.02, .05, .03, DARK, 0, .06, -.1); b.box(.02, .05, .03, DARK, 0, .06, .06); b.rbox(.04, .08, .07, DARK, 0, -.08, -.05); b.cyl(.008, .06, STEEL, .05, .02, .1, 'x');
    grip(GREEN); return { tip: -.89, grip: .14, lh: -.3 };
  }
  // lmg
  b.rbox(.07, .12, .42, DARK, 0, 0, 0, 0, 0, 0, .02); b.rbox(.1, .14, .13, GREEN, 0, -.125, -.05, 0, 0, 0, .02); b.cyl(.017, .46, METAL, 0, .01, -.44);
  b.rbox(.052, .052, .26, 0x41464d, 0, .01, -.34, 0, 0, 0, .015); b.cyl(.024, .06, DARK, 0, .01, -.68, 'z', 10); b.box(.02, .03, .17, DARK, 0, .09, -.05); b.box(.014, .05, .014, DARK, 0, .07, -.02);
  b.cyl(.008, .3, METAL, -.03, -.05, -.42); b.cyl(.008, .3, METAL, .03, -.05, -.42); b.rbox(.055, .11, .26, DARK, 0, -.01, .34, -.05, 0, 0, .02);
  grip(); return { tip: -.72, grip: .14, lh: -.3 };
}
export function weaponMesh(kind) { const b = new Builder(), info = weaponParts(b, kind); return { mesh: b.mesh(vcMat), ...info }; }

// 第一人稱：槍＋雙手
export function makeViewModel(kind, team) {
  const g = new THREE.Group(), w = weaponMesh(kind); w.mesh.receiveShadow = false; g.add(w.mesh);
  const b = new Builder(), sleeve = team === 'T' ? 0xc2502f : 0x3468ac, glove = 0x2a231c, dz = w.grip - .14, dy = kind === 'knife' || kind === 'grenade' ? .09 : w.lh === null ? .03 : 0;
  b.rbox(.075, .09, .09, glove, 0, -.1 + dy, .14 + dz, 0, 0, 0, .03); b.rbox(.09, .09, .5, sleeve, .1, -.22 + dy, .45 + dz, .38, -.32, 0, .04);
  if (w.lh !== null) { const lz = w.lh + .34; b.rbox(.09, .08, .12, glove, -.01, -.06, -.34 + lz, 0, 0, 0, .03); b.rbox(.09, .09, .6, sleeve, -.24, -.2, -.08 + lz, .3, .78, 0, .04); }
  const hands = b.mesh(vcMat, false); g.add(hands);
  const flash = new THREE.Mesh(new THREE.BoxGeometry(.11, .11, .11), flashMat); flash.position.set(0, .02, w.tip - .07); flash.visible = false; g.add(flash);
  const long = w.lh !== null;
  g.userData.rest = long ? [.2, -.2, -.66] : [.18, -.17, -.5];
  g.rotation.set(.03, .09, 0);
  return { group: g, flash };
}

// ───────── 角色 ─────────
export function makeSoldier(team) {
  const T = team === 'T', skinI = (Math.random() * SKINS.length) | 0, skin = SKINS[skinI];
  const C = T ? { shirt: 0xc2502f, pants: 0x7a6a50, vest: 0x54422f, gear: 0x30271f } : { shirt: 0x3468ac, pants: 0x2d3850, vest: 0x1f2c40, gear: 0x141a24 };
  const g = new THREE.Group(); g.rotation.order = 'YXZ';
  const part = (parent, x, y, z, build) => { const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.order = 'YXZ'; const b = new Builder(); build(b); p.add(b.mesh(vcMat)); parent.add(p); return p; };
  part(g, 0, 0, 0, b => {
    b.rbox(.6, .64, .33, C.shirt, 0, 1.27, 0, 0, 0, 0, .07); b.rbox(.62, .1, .35, C.gear, 0, .97, 0, 0, 0, 0, .03); b.rbox(.66, .46, .4, C.vest, 0, 1.32, 0, 0, 0, 0, .06);
    for (const x of [-.2, 0, .2]) { b.rbox(.15, .17, .09, C.gear, x, 1.17, .225, 0, 0, 0, .025); b.rbox(.15, .04, .1, C.vest, x, 1.25, .228, 0, 0, 0, .01); }
    b.rbox(.14, .1, .06, C.gear, -.17, 1.45, .215, 0, 0, 0, .02); b.rbox(.42, .44, .2, C.gear, 0, 1.32, -.28, 0, 0, 0, .06); b.rbox(.3, .16, .1, C.vest, 0, 1.22, -.4, 0, 0, 0, .03);
    b.rbox(.2, .12, .2, skin, 0, 1.6, 0, 0, 0, 0, .04);
  });
  const head = part(g, 0, 1.85, 0, b => {
    b.rbox(.43, .43, .42, skin, 0, 0, 0, 0, 0, 0, .1);
    if (T) { b.rbox(.455, .2, .445, 0xa8281c, 0, -.115, .005, 0, 0, 0, .08); b.rbox(.1, .22, .05, 0xa8281c, .13, -.2, -.24, 0, 0, .3, .02); b.rbox(.46, .17, .47, 0x4a4034, 0, .19, -.01, 0, 0, 0, .07); b.rbox(.4, .04, .2, 0x4a4034, 0, .12, .3, 0, 0, 0, .015); }
    else { b.rbox(.5, .27, .5, 0x25354d, 0, .15, -.01, 0, 0, 0, .11); b.rbox(.44, .05, .1, 0x25354d, 0, .05, .24, 0, 0, 0, .02); b.rbox(.4, .12, .07, 0x0b0d10, 0, .15, .255, 0, 0, 0, .03); b.rbox(.52, .05, .46, C.gear, 0, .15, 0, 0, 0, 0, .02);
      b.rbox(.06, .2, .1, C.gear, -.235, -.08, .02, 0, 0, 0, .02); b.rbox(.06, .2, .1, C.gear, .235, -.08, .02, 0, 0, 0, .02); }
  });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(.4, .4), faceMat(skinI, T)); face.position.z = .213; head.add(face);
  const leg = sx => {
    const hip = part(g, sx * .165, .94, 0, b => b.rbox(.3, .5, .31, C.pants, 0, -.24, 0, 0, 0, 0, .06));
    const knee = part(hip, 0, -.47, 0, b => { b.rbox(.28, .4, .29, C.pants, 0, -.2, 0, 0, 0, 0, .05); b.rbox(.3, .17, .1, C.gear, 0, 0, .135, 0, 0, 0, .03); b.rbox(.29, .18, .4, C.gear, 0, -.42, .055, 0, 0, 0, .05); b.rbox(.295, .05, .41, 0x0c0e12, 0, -.5, .055, 0, 0, 0, .02); });
    return [hip, knee];
  };
  const [hipL, kneeL] = leg(-1), [hipR, kneeR] = leg(1);
  const arm = (sx, sh, el) => {
    const s = part(g, sx * .39, 1.5, 0, b => { b.rbox(.21, .4, .23, C.shirt, 0, -.17, 0, 0, 0, 0, .06); b.rbox(.23, .1, .25, C.gear, 0, -.03, 0, 0, 0, 0, .03); }); s.rotation.set(...sh);
    const e = part(s, 0, -.35, 0, b => { b.rbox(.19, .32, .2, T ? skin : C.shirt, 0, -.15, 0, 0, 0, 0, .05); b.rbox(.17, .13, .18, C.gear, 0, -.35, 0, 0, 0, 0, .05); }); e.rotation.x = el;
  };
  arm(1, [-.6, -.1, 0], -1.05); arm(-1, [-1.15, .55, 0], -.35);
  const holder = new THREE.Group(); holder.position.set(.2, 1.36, .5); holder.rotation.y = Math.PI; holder.scale.setScalar(1.25); g.add(holder);
  const flash = new THREE.Mesh(new THREE.BoxGeometry(.16, .16, .16), flashMat); flash.visible = false; holder.add(flash);
  let gun = null;
  const setGun = kind => { if (gun) { holder.remove(gun); gun.geometry.dispose(); } const w = weaponMesh(kind); gun = w.mesh; holder.add(gun); flash.position.set(0, .02, w.tip - .08); };
  setGun('pistol');
  return { g, hipL, hipR, kneeL, kneeR, flash, setGun };
}

// ───────── 天空 ─────────
export function makeSky(theme) {
  const g = new THREE.Group(), geo = new THREE.SphereGeometry(380, 24, 16), p = geo.attributes.position, col = [];
  const top = new THREE.Color(theme.skyTop), mid = new THREE.Color(theme.sky), hor = new THREE.Color(theme.fog), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const f = Math.max(0, p.getY(i) / 380); if (f < .22) c.copy(hor).lerp(mid, f / .22); else c.copy(mid).lerp(top, Math.min(1, (f - .22) / .6)); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })));
  const cm = new THREE.MeshBasicMaterial({ color: theme.cloud ?? 0xffffff, fog: false });
  for (let k = 0; k < 9; k++) { const a = hash(k, 3) * Math.PI * 2, d = 230 + hash(k, 5) * 70, y = 60 + hash(k, 7) * 50, s = 10 + hash(k, 9) * 10;
    for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(s * (.5 + hash(k, i) * .5), 10, 8), cm); m.position.set(Math.cos(a) * d + (i - 2.5) * s * .8 * Math.sin(a), y + hash(i, k) * 4, Math.sin(a) * d - (i - 2.5) * s * .8 * Math.cos(a)); m.scale.y = .45; g.add(m); } }
  g.renderOrder = -1;
  return g;
}

// ───────── 場景 ─────────
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
let leafGeo = null;
function leaf() {
  if (leafGeo) return leafGeo;
  const L = 3.1, geo = new THREE.PlaneGeometry(.95, L, 2, 8), p = geo.attributes.position;
  for (let k = 0; k < p.count; k++) { const yy = p.getY(k) + L / 2, f = yy / L; p.setZ(k, -f * f * L * .55 - Math.abs(p.getX(k)) * .5); p.setX(k, p.getX(k) * (1 - f * .85) * (f < .08 ? .5 : 1)); p.setY(k, yy); }
  geo.computeVertexNormals(); return (leafGeo = geo.toNonIndexed());
}
export function buildWorld(def, h, CELL) {
  seed = 20240;
  const { W, H, theme } = def, town = theme.style !== 'depot', group = new THREE.Group();
  const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? null : def.grid[y][x]);
  const hAt = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? 99 : h[y * W + x]);
  const ctr = c => (c + .5) * CELL;

  const fT = town ? paveTex() : slabTex(); fT.repeat.set(W * CELL / 5, H * CELL / 5);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(W * CELL, H * CELL), new THREE.MeshLambertMaterial({ map: fT, color: theme.ground }));
  ground.rotation.x = -Math.PI / 2; ground.position.set(W * CELL / 2, 0, H * CELL / 2); ground.receiveShadow = true; group.add(ground);

  // 牆面：只產生露出來的面，UV 用世界座標，貼圖才不會每格重複
  const acc = () => ({ pos: [], nor: [], uv: [], col: [] });
  const A = { wall: acc(), crate: acc(), cont: acc() }, col = new THREE.Color();
  const quad = (a, pts, n, uvs, c) => { for (const i of [0, 1, 2, 0, 2, 3]) { a.pos.push(...pts[i]); a.nor.push(...n); a.uv.push(...uvs[i]); a.col.push(c.r, c.g, c.b); } };
  // 貨櫃依連通區塊上色
  const comp = new Int32Array(W * H).fill(-1);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === 'C' && comp[y * W + x] < 0) {
    const id = y * W + x, st = [[x, y]]; comp[id] = id;
    while (st.length) { const [cx, cy] = st.pop(); for (const [dx, dy] of DIRS) { const nx = cx + dx, ny = cy + dy; if (at(nx, ny) === 'C' && comp[ny * W + nx] < 0) { comp[ny * W + nx] = id; st.push([nx, ny]); } } }
  }
  const wallCol = (x, y) => theme.walls[(hash(x >> 2, y >> 2) * theme.walls.length) | 0];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const ch = def.grid[y][x]; if (ch === '.') continue;
    const hh = h[y * W + x], isWall = ch === '#' || ch === '=', isCont = ch === 'C' && !town;
    const a = isWall ? A.wall : isCont ? A.cont : A.crate;
    if (isWall) col.set(ch === '=' ? theme.low : wallCol(x, y)).multiplyScalar(1 - hash(x, y) * .05);
    else if (isCont) col.set(theme.containers[comp[y * W + x] % theme.containers.length]);
    else col.set(ch === 'C' ? 0xffffff : 0xe9d9c0);
    const x0 = x * CELL, x1 = x0 + CELL, z0 = y * CELL, z1 = z0 + CELL, S = isWall ? 6 : CELL;
    const tc = col.clone().multiplyScalar(isWall ? .78 : .9);
    quad(a, [[x0, hh, z0], [x0, hh, z1], [x1, hh, z1], [x1, hh, z0]], [0, 1, 0], isWall ? [[x0 / S, z0 / S], [x0 / S, z1 / S], [x1 / S, z1 / S], [x1 / S, z0 / S]] : [[0, 0], [0, 1], [1, 1], [1, 0]], tc);
    for (const [dx, dy] of DIRS) {
      const nh = hAt(x + dx, y + dy); if (nh >= hh) continue;
      const px = dx > 0 ? x1 : x0, pz = dy > 0 ? z1 : z0;
      const side = (ya, yb, c) => {
        const P = dx ? [[px, ya, z0], [px, ya, z1], [px, yb, z1], [px, yb, z0]] : [[x0, ya, pz], [x1, ya, pz], [x1, yb, pz], [x0, yb, pz]];
        const u0 = (dx ? z0 : x0) / S, u1 = (dx ? z1 : x1) / S;
        const uv = isWall || isCont ? [[u0, ya / S], [u1, ya / S], [u1, yb / S], [u0, yb / S]] : [[0, 0], [1, 0], [1, 1], [0, 1]];
        quad(a, P, [dx, 0, dy], uv, c);
      };
      if (ch === '#' && nh < .7) { side(nh, .7, col.clone().multiplyScalar(.72)); side(.7, hh, col); } else side(nh, hh, col);
    }
  }
  const mk = (a, map) => {
    if (!a.pos.length) return;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(a.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(a.nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(a.uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(a.col, 3));
    const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map, vertexColors: true, side: THREE.DoubleSide })); m.castShadow = m.receiveShadow = true; group.add(m);
  };
  mk(A.wall, town ? plasterTex() : concreteTex()); mk(A.crate, crateTex()); mk(A.cont, corrTex());

  // 裝飾：全部合併成一個 mesh
  const b = new Builder(), FR = 0xf3ead6, roofed = new Set(def.roof.map(([x, y]) => x + ',' + y));
  for (const [x, y] of def.roof) b.at(ctr(x), 0, ctr(y)).box(CELL, .4, CELL, theme.walls[1], 0, 4.2, 0);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (def.grid[y][x] !== '#') continue;
    const hh = h[y * W + x]; let interior = true;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (at(x + dx, y + dy) !== '#') interior = false;
    if (interior && town) {
      const r = hash(x * 3 + 1, y * 5 + 2);
      if (r < .045) {  // 棕櫚樹從屋頂後方探出來
        b.at(ctr(x), hh - .4, ctr(y), r * 100); let px = 0, py = 0; const lean = (hash(x, y) - .5) * .5, n = 8, sh = 4.6 / n;
        for (let i = 0; i < n; i++) { const rr = .26 - i * .014; b.cyl(rr, sh * 1.06, i % 2 ? 0x8a6a45 : 0x7a5c3a, px, py + sh / 2, 0, 'y', 8, rr * .88); px += Math.sin(lean * i * .12) * sh; py += sh; }
        for (let i = 0; i < 11; i++) b.geo(leaf().clone(), i % 2 ? 0x4f9a3d : 0x3c7f33, px, py - .1, 0, -(.75 + hash(i, x) * .5), i / 11 * Math.PI * 2 + hash(i, y) * .4, 0, 'YXZ');
      } else if (r < .06) {  // 圓頂塔
        b.at(ctr(x), hh, ctr(y)); b.box(2.7, 3.6, 2.7, wallCol(x, y), 0, 1.8, 0); b.box(2.95, .22, 2.95, FR, 0, 3.5, 0);
        b.geo(new THREE.SphereGeometry(1.45, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), theme.shutters[0], 0, 3.6, 0); b.cyl(.05, 1, 0xd9a13f, 0, 5.4, 0, 'y');
        b.box(.7, 1.2, .1, 0x1d2026, 0, 2, 1.36); b.box(.7, 1.2, .1, 0x1d2026, 1.36, 2, 0, 0, Math.PI / 2, 0);
      }
      continue;
    }
    for (const [dx, dy] of DIRS) {
      const nx = x + dx, ny = y + dy, nc = at(nx, ny); if (nc === null || nc === '#') continue;
      b.at(ctr(x) + dx * CELL / 2, 0, ctr(y) + dy * CELL / 2, Math.atan2(dx, dy));
      const r = hash(x * 7 + dx * 3 + 11, y * 13 + dy * 5 + 17), open = nc === '.' && !roofed.has(nx + ',' + ny);
      if (town) {
        b.box(CELL + .02, .26, .3, FR, 0, hh - .45, .1);
        if (!open) continue;
        const sh = theme.shutters[(hash(x >> 2, y >> 2) * 7 | 0) % theme.shutters.length];
        if (r < .24) {
          const w = 1.1, wh = 1.5, wy = 3.5;
          b.box(w, wh, .1, 0x1d2026, 0, wy, .03); b.box(w + .24, .14, .16, FR, 0, wy + wh / 2 + .07, .08); b.box(w + .34, .12, .26, FR, 0, wy - wh / 2 - .06, .12);
          b.box(.12, wh, .14, FR, -w / 2 - .06, wy, .07); b.box(.12, wh, .14, FR, w / 2 + .06, wy, .07); b.box(.05, wh, .05, FR, 0, wy, .09); b.box(w, .05, .05, FR, 0, wy + .1, .09);
          b.box(w / 2, wh, .06, sh, -w * .75 - .1, wy, .12, 0, .25, 0); b.box(w / 2, wh, .06, sh, w * .75 + .1, wy, .12, 0, -.35, 0);
        } else if (r < .31) {
          const dc = r < .275 ? 0x8a5a2b : sh;
          b.box(1.4, 2.3, .1, dc, 0, 1.15, .04); b.geo(new THREE.CylinderGeometry(.7, .7, .1, 12, 1, false, 0, Math.PI), dc, 0, 2.3, .04, Math.PI / 2, 0, Math.PI / 2);
          b.geo(new THREE.TorusGeometry(.8, .09, 5, 12, Math.PI), FR, 0, 2.3, .08); b.box(.18, 2.3, .2, FR, -.79, 1.15, .08); b.box(.18, 2.3, .2, FR, .79, 1.15, .08);
          for (const yy of [.5, 1.2, 1.9]) b.box(1.4, .06, .03, 0x30261a, 0, yy, .1);
        } else if (r < .38) {
          const c1 = theme.awnings[(r * 1000 | 0) % theme.awnings.length];
          for (let i = 0; i < 7; i++) { const c = i % 2 ? 0xf6ecd6 : c1; b.box(.33, .05, 1.7, c, (i - 3) * .33, 2.78, .82, .38, 0, 0); b.box(.33, .26, .04, c, (i - 3) * .33, 2.36, 1.62); }
        } else if (r < .47 && hh > 5.5) for (const bx of [-.8, 0, .8]) b.cyl(.07, .8, 0x6b4423, bx, hh - 1.15, .3);
      } else {
        b.box(CELL + .02, .3, .22, 0x4a5258, 0, hh - .15, .08);
        if (!open) continue;
        if (r < .3) for (let i = 0; i < 5; i++) b.box(.5, .28, .04, i % 2 ? 0x22252a : 0xf0b429, (i - 2) * .5, .55, .03);
        else if (r < .5) { b.box(1.9, 1.1, .08, 0x9fc3d6, 0, 4.2, .02); for (const xx of [-.96, -.32, .32, .96]) b.box(.07, 1.2, .12, 0x4a5258, xx, 4.2, .05); b.box(2, .08, .14, 0x4a5258, 0, 4.78, .05); b.box(2, .08, .16, 0x4a5258, 0, 3.62, .06); }
        else if (r < .68) { b.cyl(.09, CELL, r < .59 ? 0xb5482e : 0x3f6f8f, 0, 3.1, .15, 'x'); b.box(.06, .3, .2, 0x4a5258, 0, 3.1, .1); }
        else if (r < .78) { b.box(.5, .12, .34, 0x2a2f35, 0, 4.9, .2); b.box(.38, .06, .24, 0xfff3c0, 0, 4.82, .2); b.box(.08, .08, .2, 0x2a2f35, 0, 4.95, .05); }
      }
    }
  }
  // 橫跨街道的彩旗
  if (town) {
    const tri = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.17, 0, 0), new THREE.Vector3(.17, 0, 0), new THREE.Vector3(0, -.38, 0)]); tri.computeVertexNormals();
    const cols = [0xe2552f, 0xffc93c, 0x2f8f86, 0xf3ead6, 0x2f7be0];
    const span = (ax, ay, bx, by) => {
      const n = Math.round(Math.hypot(bx - ax, by - ay) / .45); b.at(0, 0, 0);
      for (let i = 0; i <= n; i++) {
        const f = i / n, px = ax + (bx - ax) * f, pz = ay + (by - ay) * f, py = 5 - Math.sin(f * Math.PI) * .6;
        if (i && i < n) b.geo(tri.clone(), cols[i % 5], px, py, pz, 0, (ax === bx ? Math.PI / 2 : 0) + (hash(i, n) - .5) * .5, 0);
        if (i < n) { const f2 = (i + 1) / n, qy = 5 - Math.sin(f2 * Math.PI) * .6; b.box(ax === bx ? .02 : .47, .02, ax === bx ? .47 : .02, 0x3a2a1a, px + (bx - ax) / n / 2, (py + qy) / 2, pz + (by - ay) / n / 2); }
      }
    };
    for (let y = 2; y < H - 2; y += 3) for (let x = 1; x < W; x++) {
      if (at(x - 1, y) !== '#' || at(x, y) === '#') continue;
      let e = x; while (e < W && at(e, y) !== '#' && !roofed.has(e + ',' + y)) e++;
      if (at(e, y) === '#' && e - x >= 3 && e - x <= 6 && hAt(x - 1, y) > 5.2 && hAt(e, y) > 5.2 && hash(x, y) < .55) span(x * CELL, ctr(y), e * CELL, ctr(y));
    }
    for (let x = 2; x < W - 2; x += 3) for (let y = 1; y < H; y++) {
      if (at(x, y - 1) !== '#' || at(x, y) === '#') continue;
      let e = y; while (e < H && at(x, e) !== '#' && !roofed.has(x + ',' + e)) e++;
      if (at(x, e) === '#' && e - y >= 3 && e - y <= 6 && hAt(x, y - 1) > 5.2 && hAt(x, e) > 5.2 && hash(x, y) < .55) span(ctr(x), y * CELL, ctr(x), e * CELL);
    }
  }
  group.add(b.mesh(decorMat));

  // 包點標記
  for (const k of ['A', 'B']) {
    const s = def.sites[k], xs = s.cells.map(c => c[0]), ys = s.cells.map(c => c[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs) + 1, y0 = Math.min(...ys), y1 = Math.max(...ys) + 1;
    const t = tex(512, (g, sz) => {
      g.strokeStyle = 'rgba(190,40,30,.85)'; g.lineWidth = 22; g.setLineDash([60, 26]); g.beginPath(); g.arc(sz / 2, sz / 2, sz / 2 - 24, 0, 7); g.stroke();
      g.fillStyle = 'rgba(190,40,30,.85)'; g.font = 'bold 300px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(k, sz / 2, sz / 2 + 18);
    });
    const p = new THREE.Mesh(new THREE.PlaneGeometry((x1 - x0) * CELL, (y1 - y0) * CELL), new THREE.MeshLambertMaterial({ map: t, transparent: true, depthWrite: false }));
    p.rotation.x = -Math.PI / 2; p.position.set((x0 + x1) / 2 * CELL, .03, (y0 + y1) / 2 * CELL); p.receiveShadow = true; group.add(p);
  }
  return group;
}
