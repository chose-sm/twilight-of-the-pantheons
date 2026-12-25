// created by Samuel 24.12.2026
// ===== Zlúčenie častí postavy do jednej siete s kosťami (2 vykreslenia namiesto ~26) =====
import * as T from 'three';
// vlastné, lacnejšie ohýbanie: najviac dve kosti na vrchol, matice sú už v priestore postavy
T.ShaderChunk.skinbase_vertex = '#ifdef USE_SKINNING\n mat4 boneMatX=getBoneMatrix(skinIndex.x); if(skinWeight.x<.995){mat4 boneMatY=getBoneMatrix(skinIndex.y); boneMatX=boneMatX*skinWeight.x+boneMatY*(1.-skinWeight.x);}\n#endif';
T.ShaderChunk.skinnormal_vertex = '#ifdef USE_SKINNING\n objectNormal=mat3(boneMatX)*objectNormal;\n#endif';
T.ShaderChunk.skinning_vertex = '#ifdef USE_SKINNING\n transformed=(boneMatX*vec4(transformed,1.)).xyz;\n#endif';
const AT = [['position', 3], ['normal', 3], ['color', 3], ['glow', 1], ['ml', 1]], fb = new Float32Array(1), ib = new Int32Array(fb.buffer);
function build(list, X, xb) { // X = hotové telo (real.js), xb = kosti preň
  let n = X ? X.n : 0, ni = X ? X.I.length : 0; for (const q of list) { n += q.g.attributes.position.count; ni += q.g.attributes.position.count; } const O = {}; for (const [k, s] of AT) O[k] = new Float32Array(n * s); const SI = new Uint8Array(n * 4), SW = new Uint8Array(n * 4), I = new Uint32Array(ni), UV = X ? new Float32Array(n * 2) : null; let vn = 0, inn = 0; let hs = 1; while (hs < n * 2) hs *= 2; const H = new Int32Array(hs);
  for (const q of list) {
    const g = q.g.attributes, c = g.position.count, P = g.position.array, Nn = g.normal.array, Cc = g.color.array, G = g.glow.array, M = g.ml.array, [bx, by, bz] = q.bind, mx = q.mir ? -1 : 1; H.fill(0); const st = inn;
    for (let i = 0; i < c; i++) {
      const j = i * 3; let h = 0; for (let k = 0; k < 3; k++) { fb[0] = Math.round(P[j + k] * 8192); h = Math.imul(h ^ ib[0], 0x9e3779b1); h ^= h >>> 15; fb[0] = Math.round(Nn[j + k] * 64); h = Math.imul(h ^ ib[0], 0x85ebca6b); h ^= h >>> 13; } fb[0] = Cc[j]; h = Math.imul(h ^ ib[0] ^ (M[i] * 7919), 0xc2b2ae35); h ^= h >>> 16; let s = h & (hs - 1), f = -1;
      while (H[s]) { const v = H[s] - 1, w = v * 3; if (Math.abs(O.position[w] - (P[j] * mx + bx)) < 1.5e-4 && Math.abs(O.position[w + 1] - (P[j + 1] + by)) < 1.5e-4 && Math.abs(O.position[w + 2] - (P[j + 2] + bz)) < 1.5e-4 && Math.abs(O.normal[w] - Nn[j] * mx) < .03 && Math.abs(O.normal[w + 1] - Nn[j + 1]) < .03 && Math.abs(O.normal[w + 2] - Nn[j + 2]) < .03 && Math.abs(O.color[w] - Cc[j]) < .004 && O.ml[v] === M[i]) { f = v; break; } s = (s + 1) & (hs - 1); }
      if (f < 0) { f = vn++; H[s] = f + 1; const w = f * 3; O.position[w] = P[j] * mx + bx; O.position[w + 1] = P[j + 1] + by; O.position[w + 2] = P[j + 2] + bz; O.normal[w] = Nn[j] * mx; O.normal[w + 1] = Nn[j + 1]; O.normal[w + 2] = Nn[j + 2]; O.color[w] = Cc[j]; O.color[w + 1] = Cc[j + 1]; O.color[w + 2] = Cc[j + 2]; O.glow[f] = G[i]; O.ml[f] = M[i]; let a = q.b[0], b = a, k = 1; if (q.sk) { const r = q.sk(P[j], P[j + 1], P[j + 2]); a = q.b[r[0]]; b = q.b[r[1]]; k = r[2]; } SI[f * 4] = a; SI[f * 4 + 1] = b; SW[f * 4] = Math.round(k * 255); SW[f * 4 + 1] = 255 - SW[f * 4]; }
      I[inn++] = f;
    }
    if (q.mir) for (let i = st; i < inn; i += 3) { const x = I[i]; I[i] = I[i + 1]; I[i + 1] = x; }
  }
  if (X) { O.position.set(X.P, vn * 3); O.normal.set(X.N, vn * 3); O.color.set(X.C, vn * 3); O.glow.set(X.G, vn); O.ml.set(X.L, vn); UV.set(X.U, vn * 2); for (let i = 0; i < X.n; i++) { const v = (vn + i) * 4; SI[v] = xb[X.J[i * 2]]; SI[v + 1] = xb[X.J[i * 2 + 1]]; SW[v] = X.W[i]; SW[v + 1] = 255 - X.W[i]; } for (let i = 0; i < X.I.length; i++) I[inn++] = X.I[i] + vn; vn += X.n; }
  const g = new T.BufferGeometry(); if (X) g.setAttribute('uv', new T.BufferAttribute(UV.slice(0, vn * 2), 2)); for (const [k, s] of AT) g.setAttribute(k, new T.BufferAttribute(O[k].slice(0, vn * s), s)); g.setAttribute('skinIndex', new T.BufferAttribute(SI.slice(0, vn * 4), 4)); g.setAttribute('skinWeight', new T.BufferAttribute(SW.slice(0, vn * 4), 4, true)); g.setIndex(new T.BufferAttribute(vn < 65536 ? new Uint16Array(I.subarray(0, inn)) : I.slice(0, inn), 1)); return g;
}
const sph = (H) => new T.Sphere(new T.Vector3(0, H * .55, 0), H * .8 + 1.1);
export function fuse(rig, gc, mat, X, xb) {
  const inner = rig.inner, outer = rig.root, nodes = [], bones = [], list = []; outer.remove(inner); inner.parent = outer;
  inner.traverse(o => { nodes.push(o); o._m = new T.Matrix4(); o._b = o.parent && o.parent._b ? [o.parent._b[0] + o.position.x, o.parent._b[1] + o.position.y, o.parent._b[2] + o.position.z] : [0, 0, 0]; if (o.isMesh || o.userData.bone) { o._i = bones.length; bones.push(o); } });
  for (const o of nodes) if (o.isMesh) { const m = o.scale.x < 0; if (m) o.scale.x = 1; if (!gc.fused) list.push({ g: o.geometry, bind: o._b, b: (o.userData.vb || [o]).map(q => q._i), sk: o.userData.sk, mir: m }); }
  const geo = gc.fused || (gc.fused = build(list, X, X && xb.map(o => o ? o._i : 0))), id = new T.Matrix4(), sk = new T.Skeleton(bones.map(() => new T.Object3D()), bones.map(() => id)); sk.computeBoneTexture(); sk.update = () => {}; const S = new T.SkinnedMesh(geo, mat); S.castShadow = true; S.bindMode = 'detached'; S.bind(sk, id); S.boundingSphere = sph(rig.H); outer.add(S); rig.mesh = S; rig.bones = bones;
  rig.flush = () => {
    const B = sk.boneMatrices; for (let i = 0; i < nodes.length; i++) { const o = nodes[i]; o.matrix.compose(o.position, o.quaternion, o.scale); if (i) o._m.multiplyMatrices(o.parent._m, o.matrix); else o._m.copy(o.matrix); if (o._i == null) continue; const e = o._m.elements, b = o._b, k = o._i * 16; for (let j = 0; j < 12; j++) B[k + j] = e[j]; B[k + 12] = e[12] - e[0] * b[0] - e[4] * b[1] - e[8] * b[2]; B[k + 13] = e[13] - e[1] * b[0] - e[5] * b[1] - e[9] * b[2]; B[k + 14] = e[14] - e[2] * b[0] - e[6] * b[1] - e[10] * b[2]; B[k + 15] = 1; } sk.boneTexture.needsUpdate = true;
  };
  rig.free = () => { sk.dispose(); mat.dispose(); }; rig.flush(); return rig;
}
