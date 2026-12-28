// created by Samuel 25.12.2026
// edited by Samuel 26.12.2026
// ===== Zrkadlo pre vodu a leštenú dlažbu: jeden odraz za snímku v polovičnom rozlíšení =====
import * as T from 'three';
import { GX, TEX0 } from './gx.js';
// kamera sa preklopí pod rovinu ako skutočná (bez obrátenia trojuholníkov), obraz je preto zľava doprava otočený: materiál číta bod (1 - x, y)
const GW = 20, GH = 12, NOR = new T.Vector3(0, 1, 0), v1 = new T.Vector3(), v2 = new T.Vector3(), n3 = new T.Matrix3();
export class Mirror {
  constructor(view) {
    this.v = view; this.on = false; this.calls = 0; this.H = -999; this.K = 0; this.t = 0; this.pol = 0; this.F = null; this.st = []; this.own = new WeakMap(); this.ls = []; this.li = [];
    this.rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType }); this.cam = new T.PerspectiveCamera(); this.cam.matrixAutoUpdate = false; this.pl = new T.Plane(); this.cp = new T.Vector4(); this.q = new T.Vector4(); this.pm = new T.Matrix4(); this.cc = new T.Color(); this.g = new Uint8Array(GW * GH);
  }
  get tex() { return this.on ? this.rt.texture : TEX0; }
  setSize(w, h) { this.rt.setSize(Math.max(1, w >> 1), Math.max(1, h >> 1)); }
  // pevné telesá krajiny majú polohu gule spočítanú vopred
  setWorld(L, lk) { const F = this.F = L._F; this.water = F.wl > -900; this.pol = this.water ? 1 : lk.refl || 0; this.H = this.water ? F.wl + .02 : -999; this.K = 0; this.on = false; this.collect(); }
  // zoznam pevných telies (na ostrove sa mení so sektormi)
  collect() { this.st.length = 0; this.v.lv.traverse(o => { if (o.isMesh && o.castShadow && !(o.material.userData && o.material.userData.U)) { let b = o.boundingSphere; if (!o.isInstancedMesh) { if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); b = o.geometry.boundingSphere; } if (!b) return; v1.copy(b.center).applyMatrix4(o.matrixWorld); this.st.push({ o, x: v1.x, y: v1.y, z: v1.z, r: b.radius * o.matrixWorld.getMaxScaleOnAxis() }); } }); }
  // kde v zábere naozaj leží voda alebo dlažba: hrubá mriežka lúčov z kamery na zrkadliacu rovinu
  look() {
    const C = this.v.cam, F = this.F, g = this.g, W = F.hw, D = F.hh, H = this.H, e = C.matrixWorld.elements, ky = Math.tan(C.fov * Math.PI / 360), kx = ky * C.aspect; let n = 0;
    for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
      const a = ((i + .5) / GW * 2 - 1) * kx, b = ((j + .5) / GH * 2 - 1) * ky, dx = e[0] * a + e[4] * b - e[8], dy = e[1] * a + e[5] * b - e[9], dz = e[2] * a + e[6] * b - e[10]; let r = 0;
      if (dy < -.01) { const t = (H - e[13]) / dy, x = e[12] + dx * t, z = e[14] + dz * t, X = x | 0, Z = z | 0; if (x < 0 || z < 0 || X >= W || Z >= D) r = this.water ? 1 : 0; else { const y = F.hf[Z * W + X]; r = this.water ? y < H ? 1 : 0 : Math.abs(y - H) < .2 ? 1 : 0; } }
      g[j * GW + i] = r; n += r;
    } return n;
  }
  // dotkne sa odraz telesa miesta, kde ho vidno?
  hits(c, r) {
    v2.set(c.x, 2 * this.H - c.y, c.z).applyMatrix4(this.v.cam.matrixWorldInverse); const d = -v2.z; if (d < 1) return true; const P = this.v.cam.projectionMatrix.elements, x = P[0] * v2.x / d, y = P[5] * v2.y / d, a = P[0] * r / d, b = P[5] * r / d;
    const i0 = Math.max(0, Math.floor((x - a + 1) / 2 * GW - .5)), i1 = Math.min(GW - 1, Math.floor((x + a + 1) / 2 * GW + .5)), j0 = Math.max(0, Math.floor((y - b + 1) / 2 * GH - .5)), j1 = Math.min(GH - 1, Math.floor((y + b + 1) / 2 * GH + .5)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) if (this.g[j * GW + i]) return true; return false;
  }
  add(o) { const s = o.geometry.boundingSphere; if (s) { v1.copy(s.center).applyMatrix4(o.matrixWorld); const r = s.radius * o.matrixWorld.getMaxScaleOnAxis(); if (v1.y + r < this.H || !this.hits(v1, r)) return; } this.ls.push(o); }
  // postavy, truhlice, sochy: siete predmetu sa hľadajú len raz
  root(o) { if (!o.visible) return; let l = this.own.get(o); if (!l) { l = []; o.traverse(q => { if (q.isMesh && q.material && !q.material.isShaderMaterial && !(q.material.blending === T.AdditiveBlending)) l.push(q); }); this.own.set(o, l); } for (const m of l) if (m.visible && m.castShadow) this.add(m); }
  render(r) {
    const v = this.v, g = v.g, C = v.cam, F = this.F, dt = Math.min(.1, Math.max(0, v.time - this.t)); this.t = v.time; this.on = false; this.calls = 0; if (!F || !this.pol || !g) return;
    let want = this.pol; if (!this.water) { const p = g.p, i = g.L.i(p.x, p.z), y = g.L.hAt(p.x, p.z, p.y), flat = i >= 0 && Math.abs(g.L.gx[i]) + Math.abs(g.L.gz[i]) < .01; if (flat && Math.abs(y - this.H) > .02) { want = 0; if (this.K < .02) { this.H = y; want = this.pol; } } else if (!flat) want = 0; }
    this.K += (want - this.K) * Math.min(1, dt * 9); if (v.warming) { this.K = this.pol; if (this.H < -900) this.H = g.p.y; } if (this.K < .02 && !v.warming) return; if (!this.look() && !v.warming) return; if (v.warming) this.g.fill(1);
    this.ls.length = 0; for (const q of this.st) if (q.y + q.r > this.H && this.hits(q, q.r)) this.ls.push(q.o); if (v.hv) this.root(v.hv.rig.root); for (const q of v.views.values()) if (q.vis !== false) this.root(q.rig.root); for (const o of v.uv.values()) if (o.isObject3D) this.root(o); if (!this.ls.length) return;
    // odrazená kamera a šikmá orezová rovina: do obrazu sa dostane len to, čo je nad hladinou
    const c = this.cam, H = this.H, e0 = C.matrixWorld.elements, m = c.matrixWorld.elements; m[0] = -e0[0]; m[1] = e0[1]; m[2] = -e0[2]; m[4] = e0[4]; m[5] = -e0[5]; m[6] = e0[6]; m[8] = e0[8]; m[9] = -e0[9]; m[10] = e0[10]; m[12] = e0[12]; m[13] = 2 * H - e0[13]; m[14] = e0[14]; m[3] = m[7] = m[11] = 0; m[15] = 1;
    c.matrixWorldAutoUpdate = false; c.matrixWorldInverse.copy(c.matrixWorld).invert(); c.near = C.near; c.far = C.far; c.projectionMatrix.copy(C.projectionMatrix); const pl = this.pl.setFromNormalAndCoplanarPoint(NOR, v1.set(0, H + .004, 0)).applyMatrix4(c.matrixWorldInverse, n3.getNormalMatrix(c.matrixWorldInverse)), k = this.cp.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), E = c.projectionMatrix.elements, q = this.q;
    q.x = (Math.sign(k.x) + E[8]) / E[0]; q.y = (Math.sign(k.y) + E[9]) / E[5]; q.z = -1; q.w = (1 + E[10]) / E[14]; k.multiplyScalar(2 / k.dot(q)); E[2] = k.x; E[6] = k.y; E[10] = k.z + 1; E[14] = k.w; c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    // tá istá scéna (rovnaké svetlá a shadery), len s vybranými telesami
    const S = v.sc, ch = S.children, bg = S.background, au = S.matrixWorldAutoUpdate, ac = r.autoClear, ca = r.getClearAlpha(), ot = r.getRenderTarget(); r.getClearColor(this.cc); this.li.length = 0; for (const o of ch) if (o.isLight) this.li.push(o); for (const o of this.li) this.ls.push(o);
    S.children = this.ls; S.background = null; S.matrixWorldAutoUpdate = false; r.setClearColor(0, 0); r.autoClear = true; r.setRenderTarget(this.rt); try { r.render(S, c); } finally { S.children = ch; S.background = bg; S.matrixWorldAutoUpdate = au; r.setClearColor(this.cc, ca); r.autoClear = ac; r.setRenderTarget(ot); }
    this.calls = r.info.render.calls; this.tris = r.info.render.triangles; this.on = true; GX.rf.value = this.rt.texture; GX.rH.value = H; GX.rK.value = this.K;
  }
  dispose() { this.rt.dispose(); this.st.length = this.ls.length = 0; }
}
