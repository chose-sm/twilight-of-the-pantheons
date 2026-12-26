// created by Samuel 26.12.2026
// ===== Látka: plášť ako mriežka hmotných bodov (Verlet) s väzbami, odporom vzduchu a kolíziami s telom; vlnenie rúcha =====
import * as T from 'three';
import { EFF } from './gx.js';
const G = 11, TH = .013; // tiaž (svet je o niečo väčší než skutočnosť) a hrúbka látky
const BX = .5, BY = .05, BC = .05, NX = 20, NY = 34; // mriežka chrbta tela: x od -BX, y od BY po BC
const M = new T.Matrix4(), B = new T.Matrix4(), N = new T.Matrix4(), V = new T.Vector3(), C = new T.Color();
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, sm = (t) => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
let tNow = -1, pocet = 0; // koľko cudzích plášťov sa v tejto snímke naozaj simuluje
// ---- tvar tela z hotového modelu (v priestore kosti trupu) ----
function teloZ(X, j, y0, ex) {
  const P = X.P, J = X.J, back = new Float32Array(NX * NY).fill(9);
  for (let i = 0; i < X.n; i++) { const b = J[i * 2], x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2]; if (!(b === 0 || (b === 6 || b === 7) && y > .7)) continue; const a = Math.round((x + BX) / BC), c = Math.round((y - BY) / BC); if (a < 0 || c < 0 || a >= NX || c >= NY) continue; if (z < back[c * NX + a]) back[c * NX + a] = z; }
  if (ex) { const q = ex.attributes.position.array; for (let i = 0; i < q.length; i += 3) { const a = Math.round((q[i] + BX) / BC), c = Math.round((q[i + 1] + y0 - BY) / BC); if (a >= 0 && c >= 0 && a < NX && c < NY && q[i + 2] < 0 && q[i + 2] < back[c * NX + a]) back[c * NX + a] = q[i + 2]; } } // šerpa a iné doplnky na chrbte
  const h = back.slice(); // diery v riedkej sieti vyplní susedstvo
  for (let c = 0; c < NY; c++) for (let a = 0; a < NX; a++) if (back[c * NX + a] > 8) { let s = 0, n = 0; for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = a + u, w = c + v; if (q >= 0 && w >= 0 && q < NX && w < NY && back[w * NX + q] < 8) s += back[w * NX + q], n++; } if (n > 1) h[c * NX + a] = s / n; }
  const v = h.slice(); // čo z chrbta vyčnieva (meče, tulec), rozšíri sa o políčko, aby to látka obišla
  for (let c = 1; c < NY - 1; c++) for (let a = 1; a < NX - 1; a++) { const k = c * NX + a; let m = v[k]; for (const d of [1, -1, NX, -NX, NX + 1, NX - 1, -NX + 1, -NX - 1]) if (v[k + d] < m && v[k + d] < (v[k] < 8 ? v[k] - .06 : -.2)) m = v[k + d]; h[k] = m; }
  // polomery končatín: väčšina vrcholov okolo osi
  const rad = (bone, ox, oz, ya, yb, lo, hi) => { const d = []; for (let i = 0; i < X.n; i++) if (J[i * 2] === bone) { const y = P[i * 3 + 1]; if (y > ya && y < yb) d.push(Math.hypot(P[i * 3] - ox, P[i * 3 + 2] - oz)); } d.sort((a, b) => a - b); return d.length > 8 ? clamp(d[d.length * .8 | 0], lo, hi) : lo; };
  const r = { thigh: rad(6, j.hiL[0], j.hiL[2], .5, .8, .09, .2), shin: rad(8, j.hiL[0], j.hiL[2], .12, .42, .07, .14), arm: rad(2, j.shL[0], j.shL[2], j.shL[1] - .3, j.shL[1] - .08, .055, .11) };
  // línia uchytenia: po vrchu ramien za krkom
  const zt = j.shL[2] - .05; let W = clamp(j.shL[0] + .08, .22, .29);
  const top = (x, s) => { let t = -9; for (let i = 0; i < X.n; i++) { const b = J[i * 2]; if (b === 1 || b > 3) continue; if (Math.abs(P[i * 3] * s - x) > .035 || Math.abs(P[i * 3 + 2] - zt) > .06) continue; const y = P[i * 3 + 1]; if (y > t && y < j.shL[1] + .22) t = y; } return t; };
  let ye = Math.max(top(W * .75, 1), top(W * .75, -1)); if (ye < j.shL[1]) ye = j.shL[1] + .04; while (W > .17 && Math.min(top(W, 1), top(W, -1)) < ye - .075) W -= .01; // uchytenie nesmie visieť vo vzduchu za ramenom úzkej postavy
  const yc = clamp(Math.max(top(0, 1), ye), ye, ye + .09);
  return { h, r, W, zt, top: (x) => top(Math.abs(x), x < 0 ? -1 : 1), ye: ye - y0, yc: yc - y0, y0, j };
}
// hĺbka chrbta v bode (x, y) priestoru trupu; 9 = tam nič nie je
function chrbat(t, x, y) {
  const a = (x + BX) / BC, c = (y + t.y0 - BY) / BC; if (a < 0 || c < 0 || a >= NX - 1 || c >= NY - 1) return 9; const i = a | 0, k = c | 0, u = a - i, v = c - k, h = t.h, q = k * NX + i; let s = 0, w = 0, d;
  d = h[q]; if (d < 8) { const m = (1 - u) * (1 - v); s += d * m; w += m; } d = h[q + 1]; if (d < 8) { const m = u * (1 - v); s += d * m; w += m; } d = h[q + NX]; if (d < 8) { const m = (1 - u) * v; s += d * m; w += m; } d = h[q + NX + 1]; if (d < 8) { const m = u * v; s += d * m; w += m; }
  return w > .2 ? s / w : 9;
}
// ---- plášť ----
export class Cape {
  constructor(rig, s, X, gc, mat) {
    const hero = !!s.cls, nu = this.nu = hero ? 15 : 10, nv = this.nv = hero ? 17 : 11, n = this.n = nu * nv; this.hero = hero; const R = rig.parts, y0 = R.body.position.y;
    const t = this.t = gc.lt || (gc.lt = teloZ(X, X.j, y0, gc.P && gc.P.exT));
    // strih: body uchytenia a dĺžky medzi susedmi (v jednotkách modelu)
    const L = t.ye + y0 - .2; const pin = this.pin = new Float32Array(nu * 3), dv = this.dv = new Float32Array(nv), du = this.du = new Float32Array(nv), ys = this.ys = new Float32Array(nv);
    for (let i = 0; i < nu; i++) { const u = i / (nu - 1) * 2 - 1, a = Math.abs(u), x = u * t.W; let y = t.yc + (t.ye - t.yc) * sm(a); const tp = t.top(x) - y0; if (tp > y - .07) y = Math.min(tp, t.yc + .03); pin[i * 3] = x; pin[i * 3 + 1] = y + .022 - .045 * (1 - a * a) - .02 * a * a * a; const zb = chrbat(t, x * .8, pin[i * 3 + 1] - .1); pin[i * 3 + 2] = Math.min(t.zt, zb < 8 ? zb + .035 : t.zt) - .016 * (1 - u * u) + a * a * .025 + a * a * a * a * .06 + .016 * Math.cos(i * Math.PI / 2) * (1 - a * a * a); }
    const lf = this.lf = new Float32Array(nu); for (let i = 0; i < nu; i++) lf[i] = 1 + .032 * Math.sin(i * 1.9 + .6) + .018 * Math.cos(i * 3.7); // nerovný lem
    for (let j = 0; j < nv; j++) { const q = j / (nv - 1); ys[j] = L * q; if (j) dv[j] = ys[j] - ys[j - 1]; du[j] = 2 * t.W * (1.1 + .26 * Math.min(1, j / 3) + .48 * q) / (nu - 1); }
    // väzby: ťahové, šmykové, ohybové
    const A = [], add = (a, b, d, k) => A.push(a, b, d, k);
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = j * nu + i; if (j && i < nu - 1) add(q, q + 1, du[j], .9); if (j < nv - 1) { add(q, q + nu, dv[j + 1] * lf[i], 1); const w = (du[j] + du[j + 1]) / 2, d = Math.hypot(w, dv[j + 1] * lf[i]); if (i < nu - 1) add(q, q + nu + 1, d, .28); if (i) add(q, q + nu - 1, d, .28); } if (j && i < nu - 2) add(q, q + 2, du[j] * 1.9, .22); if (j > 3 && i < nu - 4 && !(i & 1)) add(q, q + 4, du[j] * 3.4, .1); if (j < nv - 2) add(q, q + nu * 2, (dv[j + 1] + dv[j + 2]) * lf[i], .2); }
    this.C = new Float32Array(A); this.CI = new Int32Array(A.length / 4 * 2); for (let e = 0; e < A.length / 4; e++) { this.CI[e * 2] = A[e * 4] * 3; this.CI[e * 2 + 1] = A[e * 4 + 1] * 3; } this.p = new Float32Array(n * 3); this.q = new Float32Array(n * 3); this.nn = new Float32Array(n * 3); this.tp = new Float32Array(nu * 3); this.to = new Float32Array(nu * 3); this.cap = new Float32Array(7 * 7); this.first = true; this.hp = 1 / 70; this.an = new T.Vector3(); this.yaw = 0; this.S = 1; this.vx = this.vy = this.vz = 0;
    this.kosti = [[R.legR, R.shinR, 0, t.r.thigh], [R.legL, R.shinL, 0, t.r.thigh], [R.shinR, R.shinR, -.42, t.r.shin], [R.shinL, R.shinL, -.42, t.r.shin], [R.armR, R.foreR, 0, t.r.arm], [R.armL, R.foreL, 0, t.r.arm], [R.foreR, R.foreR, -.27, t.r.arm * .8]];
    this.stavba(rig, s, mat);
    this.rest = gc['lr' + nu] || (gc['lr' + nu] = this.usad(rig));
  }
  // vykresľovaná sieť: vonkajšia strana, podšívka, hrana (hrúbka), lem a dve spony
  stavba(rig, s, mat) {
    const { nu, nv } = this; const rows = []; for (let j = 0; j < nv - 1; j++) rows.push([j, 0, 0]); rows.push([nv - 2, .62, 0], [nv - 2, .62, 1], [nv - 2, 1, 1]); const nr = rows.length, nF = nu * nr;
    const edge = []; for (let r = 0; r < nr; r++) edge.push(r * nu); for (let i = 1; i < nu; i++) edge.push((nr - 1) * nu + i); for (let r = nr - 2; r >= 0; r--) edge.push(r * nu + nu - 1); for (let i = nu - 2; i > 0; i--) edge.push(i);
    const spona = new T.IcosahedronGeometry(1, 1), sp = spona.attributes.position, ns = sp.count, total = nF * 2 + edge.length * 2 + ns * 2;
    const P = new Float32Array(total * 3), Nn = new Float32Array(total * 3), Co = new Float32Array(total * 3), Gl = new Float32Array(total), Ml = new Float32Array(total), RP = new Float32Array(total * 3), RN = new Float32Array(total * 3), idx = [];
    const base = new T.Color(s.cape), lin = base.clone().multiplyScalar(.45), trim = new T.Color(s.cls ? s.metal || 0xd0a040 : s.metal || s.cape).multiplyScalar(.75), met = new T.Color(s.metal || 0xd0a040);
    const col = (k, c, ml) => { Co[k * 3] = c.r; Co[k * 3 + 1] = c.g; Co[k * 3 + 2] = c.b; Ml[k] = ml; };
    const rm = this.rm = new Int32Array(nF * 2), rt = this.rt = new Float32Array(nF);
    for (let r = 0; r < nr; r++) for (let i = 0; i < nu; i++) {
      const [j, f, tr] = rows[r], k = r * nu + i; rm[k * 2] = j * nu + i; rm[k * 2 + 1] = Math.min(nv - 1, j + 1) * nu + i; rt[k] = f;
      col(k, tr ? trim : C.copy(base).multiplyScalar(1 - .12 * (r / nr)), tr ? 2 : 3); col(nF + k, tr ? trim : lin, tr ? 2 : 3);
      const x = (i / (nu - 1) - .5) * this.du[j] * (nu - 1), y = -(this.ys[j] + (this.ys[Math.min(nv - 1, j + 1)] - this.ys[j]) * f); for (const [v, z] of [[k, -1], [nF + k, 1]]) { RP[v * 3] = x; RP[v * 3 + 1] = y; RP[v * 3 + 2] = z * .01; RN[v * 3 + 2] = z; }
      if (r < nr - 1 && i < nu - 1) { const a = k, b = k + 1, c = k + nu, d = c + 1; idx.push(a, b, c, b, d, c, nF + a, nF + c, nF + b, nF + b, nF + c, nF + d); }
    }
    this.edge = edge; const e0 = this.e0 = nF * 2, ne = edge.length;
    for (let e = 0; e < ne; e++) for (let h = 0; h < 2; h++) { const v = e0 + e * 2 + h, k = edge[e] + h * nF; col(v, C.copy(trim).multiplyScalar(.8), 3); RP.copyWithin(v * 3, k * 3, k * 3 + 3); RN[v * 3] = 1; }
    for (let e = 0; e < ne; e++) { const a = e0 + e * 2, b = e0 + (e + 1) % ne * 2; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    this.s0 = e0 + ne * 2; this.sp = new Float32Array(sp.array); this.ns = ns;
    for (let h = 0; h < 2; h++) for (let i = 0; i < ns; i++) { const v = this.s0 + h * ns + i; col(v, met, 2); RP[v * 3] = sp.getX(i) * .024; RP[v * 3 + 1] = sp.getY(i) * .024; RP[v * 3 + 2] = sp.getZ(i) * .016; RN[v * 3] = sp.getX(i); RN[v * 3 + 1] = sp.getY(i); RN[v * 3 + 2] = sp.getZ(i); }
    for (let h = 0; h < 2; h++) for (let i = 0; i < ns; i++) idx.push(this.s0 + h * ns + i);
    for (let i = 0; i < RP.length; i++) RP[i] *= 3.5; // jemnejšia väzba látky
    spona.dispose(); this.nF = nF; this.nr = nr;
    const g = this.geo = new T.BufferGeometry(), at = (name, a, k, dyn) => { const q = new T.BufferAttribute(a, k); if (dyn) q.setUsage(T.DynamicDrawUsage); g.setAttribute(name, q); return q; };
    this.aP = at('position', P, 3, 1); this.aN = at('normal', Nn, 3, 1); at('color', Co, 3); at('glow', Gl, 1); at('ml', Ml, 1); at('rp', RP, 3); at('rn', RN, 3); g.setIndex(idx); g.boundingSphere = new T.Sphere(new T.Vector3(0, rig.H * .55, 0), rig.H * .8 + 1.4);
    // ten istý materiál ako postava (zásah, rozpad, okrajové svetlo), len textúra drží na strihu, nie v priestore
    const cm = this.cm = new T.MeshStandardMaterial({ vertexColors: true, roughness: .8, metalness: 0 }); cm.shadowSide = T.BackSide; cm.userData = mat.userData;
    cm.onBeforeCompile = (sh, r) => { mat.onBeforeCompile(sh, r); sh.vertexShader = 'attribute vec3 rp,rn;\n' + sh.vertexShader.replace('vO=position; vON=normal;', 'vO=rp; vON=rn;').replace('defined(USE_SKINNING)&&defined(USE_SHADOWMAP)', 'defined(USE_SHADOWMAP)'); };
    cm.customProgramCacheKey = () => mat.customProgramCacheKey() + '_latka';
    const m = this.mesh = new T.Mesh(g, cm); m.castShadow = m.receiveShadow = true; m.name = 'plast'; m.onBeforeRender = () => this.sklo(); /* duch má priehľadný materiál už pred prvým prekladom */ rig.mesh.add(m); this.mat = mat;
    const free = rig.free; rig.free = () => { g.dispose(); cm.dispose(); if (free) free(); };
  }
  // ustálený tvar v pokoji (počíta sa raz pre model), v priestore trupu
  usad(rig) {
    const { nu, nv, p, q } = this; const o = rig.root, pos = o.position.clone(), rot = o.rotation.y; o.position.set(0, 0, 0); o.rotation.y = 0; this.matice(rig); const S = this.S;
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const u = i / (nu - 1) * 2 - 1, k = (j * nu + i) * 3; V.set(this.pin[i * 3] * (1 + .5 * j / (nv - 1)), this.pin[i * 3 + 1] - this.ys[j] * .98, this.pin[i * 3 + 2] - Math.min(.2, j * .05) - (j ? .045 * Math.cos(i * Math.PI / 2) : 0)).applyMatrix4(B); p[k] = q[k] = V.x; p[k + 1] = q[k + 1] = V.y; p[k + 2] = q[k + 2] = V.z; }
    this.pins(1); for (let i = 0; i < 150; i++) this.krok(1 / 70, 1, 0, 0);
    const out = new Float32Array(this.n * 3); N.copy(B).invert(); for (let k = 0; k < this.n; k++) { V.fromArray(p, k * 3).applyMatrix4(N); V.toArray(out, k * 3); }
    o.position.copy(pos); o.rotation.y = rot; return out;
  }
  matice(rig) {
    const o = rig.root; M.compose(o.position, o.quaternion, o.scale); const R = rig.parts; B.multiplyMatrices(M, R.body._m); const e = B.elements; this.S = Math.hypot(e[0], e[1], e[2]);
    for (let i = 0; i < this.kosti.length; i++) { const [a, b, y, r] = this.kosti[i], c = this.cap, k = i * 7; V.set(0, 0, 0).applyMatrix4(a._m).applyMatrix4(M); c[k] = V.x; c[k + 1] = V.y; c[k + 2] = V.z; V.set(0, y, 0).applyMatrix4(b._m).applyMatrix4(M); c[k + 3] = V.x - c[k]; c[k + 4] = V.y - c[k + 1]; c[k + 5] = V.z - c[k + 2]; c[k + 6] = r * this.S + .012; }
    this.zem = o.position.y + .035; const t = this.tp; for (let i = 0; i < this.nu; i++) { V.fromArray(this.pin, i * 3).applyMatrix4(B); V.toArray(t, i * 3); }
  }
  pins(f) { const { p, q, tp, to } = this; for (let i = 0; i < this.nu * 3; i++) { p[i] = q[i] = f >= 1 ? tp[i] : to[i] + (tp[i] - to[i]) * f; } }
  // jeden pevný krok: vietor a tiaž, väzby, telo, zem
  krok(h, f, t, wind) {
    const { p, q, nn, nu, nv, n, C: c, CI, S } = this; const P0 = nu * 3; const tr = h / this.hp; this.hp = h; const damp = Math.exp(-h * 1.6), wx = wind ? Math.sin(t * .7) * .5 + Math.sin(t * 2.3) * .22 : 0, wz = wind ? -.35 + Math.sin(t * 1.1) * .3 : 0, fl = .25 + Math.min(1.5, Math.hypot(this.vx, this.vz) * .5);
    for (let i = nu; i < n; i++) {
      const k = i * 3, x = p[k], y = p[k + 1], z = p[k + 2]; let vx = (x - q[k]) * tr * damp, vy = (y - q[k + 1]) * tr * damp, vz = (z - q[k + 2]) * tr * damp;
      // odpor vzduchu: hlavne kolmo na látku, preto sa vlní
      const gust = wind ? Math.sin(t * 8.3 + (i % nu) * .75 - (i / nu | 0) * .55) * fl : 0, rx = wx + gust * .7 - (vx / h + this.vx) * .72, ry = -(vy / h + this.vy) * .72, rz = wz + gust - (vz / h + this.vz) * .72, d = rx * nn[k] + ry * nn[k + 1] + rz * nn[k + 2], kn = Math.min(16, 1.3 + Math.abs(d) * .16) * d, h2 = h * h;
      let ax = nn[k] * kn + rx * .22, ay = nn[k + 1] * kn + ry * .22 - G, az = nn[k + 2] * kn + rz * .22; const a2 = ax * ax + ay * ay + az * az; if (a2 > 3600) { const s = 60 / Math.sqrt(a2); ax *= s; ay *= s; az *= s; }
      vx += ax * h2; vy += ay * h2; vz += az * h2; if (vy > 1.8 * h) vy = 1.8 * h; /* prudký predklon nesmie prehodiť plášť cez hlavu */ const v2 = vx * vx + vy * vy + vz * vz, mx = 14 * h; if (v2 > mx * mx) { const s = mx / Math.sqrt(v2); vx *= s; vy *= s; vz *= s; }
      q[k] = x; q[k + 1] = y; q[k + 2] = z; p[k] = x + vx; p[k + 1] = y + vy; p[k + 2] = z + vz;
    }
    this.pins(f); const soft = Math.min(1, h * 90);
    for (let it = 0; it < 3; it++) {
      for (let e = 0, m = 0; e < c.length; e += 4, m += 2) {
        const a = CI[m], b = CI[m + 1], dx = p[b] - p[a], dy = p[b + 1] - p[a + 1], dz = p[b + 2] - p[a + 2], d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6, r = c[e + 2] * S, k = c[e + 3]; let w = (d - r) / d * (k > .5 ? k : k * soft * (d < r ? 1 : .6)) * .5; const pa = a < P0, pb = b < P0;
        if (pa) { if (pb) continue; w *= 2; p[b] -= dx * w; p[b + 1] -= dy * w; p[b + 2] -= dz * w; } else if (pb) { w *= 2; p[a] += dx * w; p[a + 1] += dy * w; p[a + 2] += dz * w; } else { p[a] += dx * w; p[a + 1] += dy * w; p[a + 2] += dz * w; p[b] -= dx * w; p[b + 1] -= dy * w; p[b + 2] -= dz * w; }
      }
    }
    // látka sa nenatiahne: žiaden bod neodíde od uchytenia ďalej, než dovolí strih
    for (let k = nu * 3, a = 0; k < n * 3; k += 3, a += 3) { const m = this.dv[(k / 3 / nu) | 0] * this.lf[(k / 3) % nu] * S * 1.07, dx = p[k] - p[a], dy = p[k + 1] - p[a + 1], dz = p[k + 2] - p[a + 2], d2 = dx * dx + dy * dy + dz * dz; if (d2 > m * m) { const s = m / Math.sqrt(d2); p[k] = p[a] + dx * s; p[k + 1] = p[a + 1] + dy * s; p[k + 2] = p[a + 2] + dz * s; } } // zhora nadol po stĺpcoch
    for (let j = 1; j < nv; j++) { const mj = this.ys[j] * S * 1.04; for (let i = 0; i < nu; i++) { const m = mj * this.lf[i] + .02; const k = (j * nu + i) * 3, a = i * 3, dx = p[k] - p[a], dy = p[k + 1] - p[a + 1], dz = p[k + 2] - p[a + 2], d2 = dx * dx + dy * dy + dz * dz; if (d2 > m * m) { const s = m / Math.sqrt(d2); p[k] = p[a] + dx * s; p[k + 1] = p[a + 1] + dy * s; p[k + 2] = p[a + 2] + dz * s; } } }
    this.telo();
  }
  telo() {
    const { p, q, nu, n, cap, t, pin } = this; const e = B.elements, iS = 1 / (this.S * this.S), tx = e[12], ty = e[13], tz = e[14], zem = this.zem, nc = this.kosti.length;
    for (let i = nu; i < n; i++) {
      const k = i * 3; let x = p[k], y = p[k + 1], z = p[k + 2];
      // chrbát podľa skutočného tvaru modelu: látka ostáva za ním
      const dx = x - tx, dy = y - ty, dz = z - tz, lx = (e[0] * dx + e[1] * dy + e[2] * dz) * iS, ly = (e[4] * dx + e[5] * dy + e[6] * dz) * iS, lz = (e[8] * dx + e[9] * dy + e[10] * dz) * iS; const c = i % nu, top = pin[c * 3 + 1] - ly;
      if (top > 0 && lz > -.55) { const b = chrbat(t, lx, ly); if (b < 8) { const w = Math.min(1, top / .065), lim = pin[c * 3 + 2] + (b - .042 - pin[c * 3 + 2]) * w; if (lz > lim) { const d = lim - lz; x += e[8] * d; y += e[9] * d; z += e[10] * d; q[k] += (x - q[k]) * .25; q[k + 2] += (z - q[k + 2]) * .25; } } }
      for (let a = 0; a < nc; a++) { const o = a * 7, ax = x - cap[o], ay = y - cap[o + 1], az = z - cap[o + 2], bx = cap[o + 3], by = cap[o + 4], bz = cap[o + 5], r = cap[o + 6]; let s = (ax * bx + ay * by + az * bz) / (bx * bx + by * by + bz * bz || 1); s = s < 0 ? 0 : s > 1 ? 1 : s; const ux = ax - bx * s, uy = ay - by * s, uz = az - bz * s, d2 = ux * ux + uy * uy + uz * uz; if (d2 < r * r && d2 > 1e-8) { const w = r / Math.sqrt(d2) - 1; x += ux * w; y += uy * w; z += uz * w; } }
      if (y < zem) { y = zem; q[k] += (x - q[k]) * .5; q[k + 2] += (z - q[k + 2]) * .5; }
      p[k] = x; p[k + 1] = y; p[k + 2] = z;
    }
  }
  normaly() {
    const { p, nn, nu, nv } = this; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = (j * nu + (i ? i - 1 : 0)) * 3, b = (j * nu + (i < nu - 1 ? i + 1 : i)) * 3, c = ((j ? j - 1 : 0) * nu + i) * 3, d = ((j < nv - 1 ? j + 1 : j) * nu + i) * 3, ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[d] - p[c], vy = p[d + 1] - p[c + 1], vz = p[d + 2] - p[c + 2]; let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const l = 1 / (Math.hypot(x, y, z) || 1), k = (j * nu + i) * 3; nn[k] = x * l; nn[k + 1] = y * l; nn[k + 2] = z * l; }
  }
  sklo() { const c = this.cm, m = this.mat; if (c.transparent !== m.transparent || c.blending !== m.blending) { c.transparent = m.transparent; c.blending = m.blending; c.depthWrite = m.depthWrite; c.needsUpdate = true; } c.opacity = m.opacity; }
  // po každom postavení kostí; time = čas obrazu, dt = krok
  step(rig, A, time, dt, boss) {
    const m = this.mesh; m.visible = true; m.castShadow = rig.mesh.castShadow; 
    this.to.set(this.tp); this.matice(rig); const e = B.elements, o = rig.root, R = rig.parts, yaw = o.rotation.y + rig.inner.rotation.y + R.body.rotation.y, { p, q, n, an } = this;
    let sim = this.hero || !!boss; if (!sim) { if (time !== tNow) { tNow = time; pocet = 0; } sim = pocet++ < (EFF.soft ? 3 : 1); }
    const dx = e[12] - an.x, dy = e[13] - an.y, dz = e[14] - an.z; let dw = yaw - this.yaw; dw -= Math.round(dw / (Math.PI * 2)) * Math.PI * 2; an.set(e[12], e[13], e[14]); this.yaw = yaw;
    const skok = this.first || dx * dx + dy * dy + dz * dz > 2.2 * this.S * this.S;
    if (skok || !sim) { // nová zóna, teleport, dlhá prestávka alebo lacná náhrada: ustálený tvar prenesený s trupom
      const r = this.rest, w = sim ? 0 : Math.min(1, Math.abs(A.lz || 0) * .09) * (A.lz > 0 ? 1 : .25); for (let j = 0, k = 0; j < this.nv; j++) for (let i = 0; i < this.nu; i++, k += 3) { const v = j / (this.nv - 1), wav = sim ? 0 : Math.sin(time * (2.4 + w * 6) - v * 4 + i * .5) * v * (.02 + w * .08); V.set(r[k], r[k + 1] + w * v * v * .25, r[k + 2] - w * v * .45 + wav).applyMatrix4(B); p[k] = q[k] = V.x; p[k + 1] = q[k + 1] = Math.max(this.zem, V.y); p[k + 2] = q[k + 2] = V.z; }
      this.first = false; this.to.set(this.tp); this.vx = this.vy = this.vz = 0; if (sim) this.pins(1); this.normaly();
    } else if (dt > 0) {
      // časť pohybu postavy látka preberá priamo, zvyšok ju ťahá cez uchytenie (zotrvačnosť)
      const T_ = .5, K = Math.abs(dw) > .5 ? 1 : .72, a = dw * K, cs = Math.cos(a), sn = Math.sin(a), cx = an.x - dx, cz = an.z - dz, to = this.to;
      for (const arr of [p, q, to]) { const len = arr === to ? this.nu : n; for (let i = 0, k = 0; i < len; i++, k += 3) { const x = arr[k] - cx, z = arr[k + 2] - cz; arr[k] = cx + x * cs + z * sn + dx * T_; arr[k + 1] += dy * .8; arr[k + 2] = cz - x * sn + z * cs + dz * T_; } }
      const f = 1 - Math.exp(-dt * 10), lim = (v) => clamp(v, -9, 9); this.vx += (lim(dx * T_ / dt) - this.vx) * f; this.vy += (lim(dy * .3 / dt) - this.vy) * f; this.vz += (lim(dz * T_ / dt) - this.vz) * f;
      const d = Math.min(dt, .05), m_ = Math.max(1, Math.ceil(d * (EFF.soft ? 72 : 56) - .15)), h = d / m_; this.normaly(); for (let s = 1; s <= m_; s++) this.krok(h, s / m_, time - d + s * h, 1); this.normaly();
    } else { this.pins(1); this.normaly(); }
    this.zapis();
  }
  // body zo sveta do priestoru postavy a do vrcholov
  zapis() {
    const { p, nn, rm, rt, nF } = this, P = this.aP.array, Q = this.aN.array, o = M.elements; const s2 = o[0] * o[0] + o[1] * o[1] + o[2] * o[2], is = 1 / s2, il = 1 / Math.sqrt(s2), tx = o[12], ty = o[13], tz = o[14], th = TH * this.S * .5;
    for (let k = 0; k < nF; k++) {
      const a = rm[k * 2] * 3, b = rm[k * 2 + 1] * 3, f = rt[k], nx = nn[a] + (nn[b] - nn[a]) * f, ny = nn[a + 1] + (nn[b + 1] - nn[a + 1]) * f, nz = nn[a + 2] + (nn[b + 2] - nn[a + 2]) * f, x = p[a] + (p[b] - p[a]) * f - tx, y = p[a + 1] + (p[b + 1] - p[a + 1]) * f - ty, z = p[a + 2] + (p[b + 2] - p[a + 2]) * f - tz;
      const ux = (o[0] * nx + o[1] * ny + o[2] * nz) * il, uy = (o[4] * nx + o[5] * ny + o[6] * nz) * il, uz = (o[8] * nx + o[9] * ny + o[10] * nz) * il;
      for (let h = 0; h < 2; h++) { const v = (k + h * nF) * 3, sg = h ? -1 : 1, w = th * sg, X = x + nx * w, Y = y + ny * w, Z = z + nz * w; P[v] = (o[0] * X + o[1] * Y + o[2] * Z) * is; P[v + 1] = (o[4] * X + o[5] * Y + o[6] * Z) * is; P[v + 2] = (o[8] * X + o[9] * Y + o[10] * Z) * is; Q[v] = ux * sg; Q[v + 1] = uy * sg; Q[v + 2] = uz * sg; }
    }
    const { edge, e0 } = this; for (let e = 0; e < edge.length; e++) for (let h = 0; h < 2; h++) { const v = (e0 + e * 2 + h) * 3, k = (edge[e] + h * nF) * 3; P[v] = P[k]; P[v + 1] = P[k + 1]; P[v + 2] = P[k + 2]; Q[v] = Q[k]; Q[v + 1] = Q[k + 1]; Q[v + 2] = Q[k + 2]; }
    // spony na koncoch uchytenia, pevne na trupe
    N.copy(M).invert().multiply(B); const sp = this.sp, ns = this.ns, m = N.elements, iw = 1 / Math.hypot(m[0], m[1], m[2]); for (let h = 0; h < 2; h++) { const i = h ? this.nu - 1 : 0, cx = this.pin[i * 3] * .93, cy = this.pin[i * 3 + 1] - .03, cz = this.pin[i * 3 + 2] + .03; for (let a = 0; a < ns; a++) { const x = sp[a * 3], y = sp[a * 3 + 1], z = sp[a * 3 + 2], v = (this.s0 + h * ns + a) * 3; V.set(cx + x * .024, cy + y * .024, cz + z * .016).applyMatrix4(N); P[v] = V.x; P[v + 1] = V.y; P[v + 2] = V.z; Q[v] = (m[0] * x + m[4] * y + m[8] * z) * iw; Q[v + 1] = (m[1] * x + m[5] * y + m[9] * z) * iw; Q[v + 2] = (m[2] * x + m[6] * y + m[10] * z) * iw; } }
    this.aP.needsUpdate = this.aN.needsUpdate = true;
  }
}
// ---- rúcho na stiahnutom tele: spodok zaostáva za pohybom a vlní sa (posun v tieňovači, pred kosťami) ----
export function sway(rig, mat) {
  const u = { value: new T.Vector4() }; const f = mat.onBeforeCompile, k = mat.customProgramCacheKey;
  // sukne sú na stiahnutom tele priviazané k nohám: látka sa pozná podľa vzdialenosti od osi nohy, ruky sa vynechajú podľa kosti
  const R = rig.parts, ruky = { value: new T.Vector4(...[R.armL, R.armR, R.foreL, R.foreR].map(o => rig.bones.indexOf(o))) };
  mat.onBeforeCompile = (s, r) => { f.call(mat, s, r); s.uniforms.uSw = u; s.uniforms.uRuky = ruky; s.vertexShader = 'uniform vec4 uSw,uRuky;\n' + s.vertexShader.replace('#include <skinning_vertex>', `#ifdef USE_SKINNING\nif(ml>8.5&&position.y<.96&&position.y>.14&&all(greaterThan(abs(uRuky-vec4(skinIndex.x)),vec4(.5)))){float hw=clamp((.96-position.y)/.55,0.,1.)*smoothstep(.14,.34,position.y), d=length(vec2(abs(position.x)-.09,position.z)), wr=smoothstep(.1,.19,d), rr=max(length(position.xz),.05); transformed.xz+=wr*hw*(uSw.xy+position.xz/rr*sin(atan(position.x,position.z)*5.+position.y*7.-uSw.w)*uSw.z);}\n#endif\n#include <skinning_vertex>`); };
  mat.customProgramCacheKey = () => k.call(mat) + '_vl';
  rig.uSw = u; let x = 0, z = 0, vx = 0, vz = 0, ph = 0, a = 0;
  rig.sway = (A, dt) => {
    if (!(dt > 0)) return; const h = Math.min(dt, .033), v = A.v || 0, tx = clamp(-(A.lx || 0) * .024 + (A.av || 0) * .006, -.11, .11), tz = clamp(-(A.lz || 0) * .026, -.14, .1);
    vx += ((tx - x) * 70 - vx * 7) * h; x += vx * h; vz += ((tz - z) * 70 - vz * 7) * h; z += vz * h; a += (Math.min(1, v / 4) - a) * Math.min(1, dt * 4); ph += dt * (1.6 + a * 8); u.value.set(x, z, .006 + a * .024, ph);
  };
}
