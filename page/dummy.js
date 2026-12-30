// The Dummy: a jointed crash-test character. 1.8 m tall, stands on y=0, faces +z. Every pose is plain numbers so poses can be blended.
import * as T3 from 'three'; import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export const mix = (a, b, k) => a + (b - a) * k, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const ORANGE = 0xff7a1f, DARK = 0x23242b;
export function marker(size = 256, extra) { const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'), r = size / 2; x.fillStyle = '#15161b'; x.beginPath(); x.arc(r, r, r, 0, 7); x.fill(); for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#15161b' : '#ffd21f'; x.beginPath(); x.moveTo(r, r); x.arc(r, r, r * .88, i * Math.PI / 2, (i + 1) * Math.PI / 2); x.fill(); } extra?.(x, size); const t = new T3.CanvasTexture(c); t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 8; return t; }
export function makeDummy() {
  const P = (c, r = .38, cc = .5) => new T3.MeshPhysicalMaterial({ color: c, roughness: r, clearcoat: cc, clearcoatRoughness: .3 });
  const body = P(ORANGE), dark = P(DARK, .55, .2), white = P(0xffffff, .2, 1), black = P(0x08080a, .15, 1), red = P(0xc62a2a, .5, .3), mk = new T3.MeshStandardMaterial({ map: marker(), roughness: .5, transparent: true, alphaTest: .4, polygonOffset: true, polygonOffsetFactor: -2 });
  const mesh = (g, m, p, x = 0, y = 0, z = 0) => { const o = new T3.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; }, grp = (p, x = 0, y = 0, z = 0) => { const g = new T3.Group(); g.position.set(x, y, z); p.add(g); return g; };
  const root = new T3.Group(), hips = grp(root, 0, .74, 0), chest = grp(hips, 0, .1, 0), J = { root, hips, chest };
  mesh(new T3.SphereGeometry(.2, 32, 24), dark, hips).scale.set(1.05, .75, .85);
  const pts = [[0, 0], [.13, .01], [.2, .07], [.235, .18], [.25, .3], [.235, .4], [.17, .48], [.08, .515], [0, .52]].map(p => new T3.Vector2(...p)); const torso = mesh(new T3.LatheGeometry(new T3.SplineCurve(pts).getPoints(40), 48), body, chest); torso.scale.z = .82;
  const cm = mesh(new T3.SphereGeometry(.262, 40, 30, Math.PI / 2 - .42, .84, Math.PI / 2 - .42, .84), new T3.MeshStandardMaterial({ map: marker(), roughness: .5, transparent: true, alphaTest: .4 }), chest, 0, .29, 0); cm.scale.set(1, 1, .83);
  mesh(new T3.CylinderGeometry(.065, .075, .14, 24), dark, chest, 0, .55, 0);
  const head = J.head = grp(chest, 0, .58, 0), hb = mesh(new T3.SphereGeometry(.31, 48, 36), body, head, 0, .27, 0); hb.scale.set(1, .97, .95);
  { const b = mesh(new T3.TorusGeometry(.306, .012, 12, 64, Math.PI), dark, head, 0, .27, 0); b.rotation.set(0, Math.PI / 2, 0); b.rotation.order = 'YXZ'; b.rotation.z = Math.PI * .22; b.visible = false; }
  for (const s of [-1, 1]) { const d = mesh(new T3.CylinderGeometry(.115, .125, .05, 40), dark, head, s * .3, .27, 0); d.rotation.z = Math.PI / 2; const q = mesh(new T3.CircleGeometry(.1, 40), mk, head, s * .328, .27, 0); q.rotation.y = s * Math.PI / 2; }
  const face = J.face = grp(head, 0, .27, 0); J.eyes = []; for (const s of [-1, 1]) {
    const e = grp(face, s * .112, .055, .232); const w = mesh(new T3.SphereGeometry(.105, 32, 24), white, e); w.scale.set(1, 1.14, .62); const p = grp(e, 0, 0, .05); const pu = mesh(new T3.SphereGeometry(.048, 24, 18), black, p); pu.scale.set(1, 1.15, .5); mesh(new T3.SphereGeometry(.014, 12, 10), white, p, -.015, .02, .022).castShadow = false;
    const mkLid = up => { const l = grp(e); const m = mesh(new T3.SphereGeometry(.113, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), body, l); m.scale.set(1, 1.14, .68); if (!up) m.rotation.z = Math.PI; return l; }; const up = mkLid(true), lo = mkLid(false);
    const br = mesh(new T3.CapsuleGeometry(.018, .11, 6, 12), dark, face, s * .115, .21, .25); br.rotation.z = Math.PI / 2; J.eyes.push({ e, p, up, lo, br, s }); }
  const mouth = J.mouth = grp(face, 0, -.115, .262); const lip = mesh(new T3.SphereGeometry(.112, 40, 24), dark, mouth); lip.scale.z = .3; const mo = mesh(new T3.SphereGeometry(.1, 40, 24), P(0x5a0f14, .7, 0), mouth, 0, 0, .012); mo.scale.z = .32; const tg = mesh(new T3.SphereGeometry(.062, 24, 16), P(0xff5a5f, .5, .3), mouth, 0, -.05, .022); tg.scale.set(1.05, .62, .4); const te = mesh(new RoundedBoxGeometry(.115, .032, .03, 4, .012), white, mouth, 0, .062, .024); J.tongue = tg; J.teeth = te; mouth.rotation.x = .28;
  const limb = (parent, x, y, z, s, a) => { const j0 = grp(parent, x, y, z); mesh(new T3.SphereGeometry(a ? .078 : .095, 24, 18), dark, j0); const l1 = a ? .24 : .27, r1 = a ? .058 : .078; mesh(new T3.CapsuleGeometry(r1, l1 - .1, 8, 24), body, j0, 0, -l1 / 2 - .02, 0); const j1 = grp(j0, 0, -l1 - .03, 0); mesh(new T3.SphereGeometry(a ? .062 : .08, 24, 18), dark, j1); const l2 = a ? .22 : .25; mesh(new T3.CapsuleGeometry(r1 * .95, l2 - .1, 8, 24), body, j1, 0, -l2 / 2 - .02, 0); const j2 = grp(j1, 0, -l2 - .04, 0);
    if (a) { mesh(new T3.SphereGeometry(.082, 24, 18), dark, j2, 0, -.045, 0).scale.set(.75, 1, 1); const th = mesh(new T3.CapsuleGeometry(.026, .05, 6, 12), dark, j2, 0, -.05, .085); th.rotation.x = 1.2; } else mesh(new RoundedBoxGeometry(.17, .11, .3, 5, .05), dark, j2, 0, -.02, .055); return [j0, j1, j2]; };
  J.arm = [-1, 1].map(s => limb(chest, s * .27, .42, 0, s, true)); J.leg = [-1, 1].map(s => limb(hips, s * .115, -.06, 0, s, false)); J.mats = { body, dark };
  return J;
}
// pose = { hx, hz (chest bend), nx, ny, nz (head), al/ar:[fwd, out, elbow], ll/lr:[fwd, out, knee], lid (0 open..1 shut), low, wide, px, py, mw, mh, brow, browY }
export const POSE = {
  idle: { hx: 0, hz: 0, nx: 0, ny: 0, nz: 0, al: [0, .15, .15], ar: [0, .15, .15], ll: [0, .05, 0], lr: [0, .05, 0], lid: .15, low: 0, wide: 1, px: 0, py: 0, mw: .5, mh: .12, brow: 0, browY: 0 },
  scream: { hx: .15, nx: .1, al: [1.9, .75, .35], ar: [1.7, .85, .3], ll: [1.0, .35, .7], lr: [.8, .4, .9], lid: 0, wide: 1.22, mw: 1.25, mh: 1.2, brow: .45, browY: .05 },
  watch: { hx: .1, nx: .35, ny: .45, al: [.25, .5, .5], ar: [1.35, -.75, 1.75], ll: [.5, .15, .5], lr: [.25, .15, .9], lid: .42, wide: 1, px: .55, py: -.5, mw: .42, mh: .1, brow: -.12, browY: -.01 },
  yawn: { hx: -.1, nx: -.25, al: [.4, .9, .6], ar: [2.0, -.55, 2.0], ll: [.3, .2, .4], lr: [.5, .2, .5], lid: .93, wide: 1, mw: .8, mh: 1.25, brow: .3, browY: .05 },
  splat: { hx: 0, nx: 0, nz: .25, al: [-.1, 1.75, .3], ar: [.1, 1.45, .5], ll: [0, .55, .2], lr: [0, .35, .35], lid: .3, wide: 1, px: .2, py: .1, mw: .7, mh: .3, brow: .35, browY: 0 },
  chill: { hx: -.1, nx: .15, al: [2.9, .75, 2.15], ar: [2.9, .75, 2.15], ll: [.25, .1, .25], lr: [.75, -.2, 1.15], lid: .5, wide: 1, mw: .75, mh: .22, brow: -.05, browY: .02 },
  tada: { hx: -.15, nx: -.12, al: [.3, 2.35, .25], ar: [.3, 2.35, .25], ll: [0, .22, 0], lr: [0, .22, 0], lid: 0, wide: 1.1, mw: 1.35, mh: .95, brow: .1, browY: .05 },
  hot: { hx: .1, nx: -.05, al: [.7, .5, 1.6], ar: [.7, .5, 1.6], ll: [.1, .15, .2], lr: [.1, .15, .2], lid: .0, wide: 1.15, px: 0, py: -.6, mw: .8, mh: .45, brow: .5, browY: .04 } };
for (const k in POSE) POSE[k] = { ...POSE.idle, ...POSE[k] };
export const blend = (a, b, k) => { const o = {}; for (const i in a) o[i] = Array.isArray(a[i]) ? a[i].map((v, n) => mix(v, b[i][n], k)) : mix(a[i], b[i], k); return o; };
export function applyPose(J, p, flail = 0, t = 0) {
  const n = (s, f) => flail * (Math.sin(t * f + s * 2.1) * .6 + Math.sin(t * f * 1.7 + s * 5.3) * .4);
  J.chest.rotation.set(p.hx + n(9, 9) * .15, n(8, 7) * .2, p.hz); J.head.rotation.set(p.nx + n(1, 11) * .18, p.ny + n(2, 9) * .25, p.nz + n(3, 8) * .15);
  [p.al, p.ar].forEach((a, i) => { const s = i ? 1 : -1, [j, k] = J.arm[i]; j.rotation.set(-a[0] + n(4 + i, 13) * .75, 0, s * (a[1] + n(6 + i, 11) * .4)); k.rotation.set(-a[2] + n(12 + i, 15) * .5, 0, 0); });
  [p.ll, p.lr].forEach((a, i) => { const s = i ? 1 : -1, [j, k] = J.leg[i]; j.rotation.set(-a[0] + n(14 + i, 12) * .6, 0, s * a[1]); k.rotation.set(a[2] + n(16 + i, 14) * .4, 0, 0); });
  for (const { e, p: pu, up, lo, br, s } of J.eyes) { e.scale.setScalar(p.wide); pu.position.set(p.px * .045 + n(20, 30) * .004, p.py * .05, .05); const a = mix(-1.45, .12, cl(p.lid)); up.rotation.x = a; lo.rotation.x = mix(1.45, -.05, cl(p.low)); br.position.y = .21 + p.browY + (p.wide - 1) * .1; br.rotation.z = Math.PI / 2 + s * -p.brow; }
  J.mouth.scale.set(p.mw, p.mh, 1); J.tongue.visible = J.teeth.visible = p.mh > .4;
}
