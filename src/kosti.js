// created by Samuel 26.12.2026
// Kostlivec sa po tvrdom zásahu rozsype: kosti a lebky letia, odrazia sa a ostanú chvíľu ležať. Dve inštancované siete, bez alokácií za behu.
import * as T from 'three';
const N = 260, K = 40, LIFE = 3.2, m4 = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), p = new T.Vector3(), s = new T.Vector3(), c = new T.Color();

class Kopa {
  constructor(sc, geo, n, mat) { const o = this.o = new T.InstancedMesh(geo, mat, n); o.frustumCulled = false; o.castShadow = true; o.count = 0; o.matrixAutoUpdate = false; this.n = n; this.k = 0; this.D = new Float32Array(n * 14); o.setColorAt(0, c.set(0xffffff)); sc.add(o); o.updateMatrixWorld(true); }
  // x y z, vx vy vz, rx ry rz, wx wz, mierka, čas, zem
  add(x, y, z, vx, vy, vz, sc, gy, col) { const i = this.k; this.k = (i + 1) % this.n; this.o.count = Math.max(this.o.count, i + 1); this.D.set([x, y, z, vx, vy, vz, Math.random() * 6, Math.random() * 6, Math.random() * 6, (Math.random() - .5) * 18, (Math.random() - .5) * 18, sc, LIFE + Math.random() * .5, gy], i * 14); this.o.setColorAt(i, col); this.o.instanceColor.needsUpdate = true; }
  update(dt, L) {
    const D = this.D; let live = 0;
    for (let i = 0, a = 0; i < this.o.count; i++, a += 14) {
      if (D[a + 12] <= 0) continue; D[a + 12] -= dt; live++;
      if (dt > 0 && D[a + 12] > 0 && (D[a + 3] || D[a + 4] || D[a + 5])) {
        const nx = D[a] + D[a + 3] * dt, nz = D[a + 2] + D[a + 5] * dt, j = L.i(nx, nz), h = j >= 0 && L.flag[j] === 1 ? L.hAtI(j, nx, nz) : L._F ? L._F.h(nx, nz) : D[a + 13];
        if (h > D[a + 1] + .35 || (j >= 0 && L.flag[j] === 2)) { D[a + 3] *= -.3; D[a + 5] *= -.3; } else { D[a] = nx; D[a + 2] = nz; D[a + 13] = h; }
        D[a + 4] -= 18 * dt; D[a + 1] += D[a + 4] * dt; D[a + 6] += D[a + 9] * dt; D[a + 8] += D[a + 10] * dt;
        const g = D[a + 13] + .05 * D[a + 11];
        if (D[a + 1] <= g) { D[a + 1] = g; if (D[a + 4] < -2) { D[a + 4] *= -.35; D[a + 3] *= .6; D[a + 5] *= .6; D[a + 9] *= .5; D[a + 10] *= .5; } else { D[a + 3] = D[a + 4] = D[a + 5] = 0; D[a + 6] = 0; D[a + 8] = Math.PI / 2; } }
      }
      const t = D[a + 12], k = D[a + 11] * (t <= 0 ? 0 : Math.min(1, t * 2.5));
      this.o.setMatrixAt(i, m4.compose(p.set(D[a], D[a + 1], D[a + 2]), q.setFromEuler(e.set(D[a + 6], D[a + 7], D[a + 8])), s.setScalar(k)));
    }
    this.o.instanceMatrix.needsUpdate = true; if (!live) this.o.count = this.k = 0; this.o.visible = live > 0;
  }
}
export class Kosti {
  constructor(sc) {
    // kosť: tenký driek s hlavicami na oboch koncoch (rotačné teleso)
    const bone = new T.LatheGeometry([[0, -.19], [.045, -.175], [.05, -.145], [.022, -.11], [.018, 0], [.022, .11], [.05, .145], [.045, .175], [0, .19]].map(([x, y]) => new T.Vector2(x, y)), 7);
    const skull = new T.SphereGeometry(.13, 12, 9), P = skull.attributes.position; // lebka: zúžená čeľusť a jamky očí
    for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i); if (y < 0) { x *= 1 + y * 2.6; z = z * (1 + y * 1.4) + (z > 0 ? -y * .2 : 0); } const d = Math.min(Math.hypot(x - .046, y - .005), Math.hypot(x + .046, y - .005)); if (z > 0 && d < .045) z -= (.045 - d) * 1.4; P.setXYZ(i, x, y, z); } skull.computeVertexNormals();
    const mat = new T.MeshStandardMaterial({ roughness: .75, metalness: 0 });
    this.b = new Kopa(sc, bone, N, mat); this.s = new Kopa(sc, skull, K, mat); this.L = null;
  }
  // pod načítacou obrazovkou: preloží shadery, aby prvý rozpad nezasekol
  show() { for (const k of [this.b, this.s]) { k.o.visible = true; k.o.count = Math.max(1, k.o.count); } }
  rozsyp(m) {
    const D = m.dead3, sc = m.sc * 1.05, y = m.y + (m.ay || 0); c.set(m.d.model.skin).multiplyScalar(.85);
    for (let i = 0; i < 13; i++) { const h = (.25 + i / 13 * 1.2) * sc, k = .55 + Math.random() * .75; this.b.add(m.x + (Math.random() - .5) * .35 * sc, y + h, m.z + (Math.random() - .5) * .35 * sc, D.vx * k + (Math.random() - .5) * 3, D.vy * k * (.4 + h / sc * .5) + Math.random() * 2, D.vz * k + (Math.random() - .5) * 3, sc * (.75 + Math.random() * .5), m.y, c); }
    this.s.add(m.x, y + 1.6 * sc, m.z, D.vx * 1.15 + (Math.random() - .5) * 2, D.vy + 2 + Math.random() * 2, D.vz * 1.15 + (Math.random() - .5) * 2, sc, m.y, c);
  }
  update(dt, L) { if (L !== this.L) { this.L = L; this.b.o.count = this.s.o.count = this.b.k = this.s.k = 0; this.b.D.fill(0); this.s.D.fill(0); } this.b.update(dt, L); this.s.update(dt, L); }
}
