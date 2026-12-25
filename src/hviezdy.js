// created by Samuel 24.12.2026
// edited by Samuel 24.12.2026
// ===== Vonkajšie súhvezdia (pre Nové hry+) =====
// každé rameno: uzlík za kľúčovou hviezdou, tri vetvy (hviezda, hviezda, žiarivá, hviezda), vrchol s vlastným účinkom a za ním večná hviezda
// h = uzlík, v = vetvy [ľavá, stredná, pravá], m = vrchol, inf = večná hviezda, b = most k ďalšiemu ramenu, L/P = tvar ľavej a pravej vetvy [vzdialenosť, odklon]
const V = [
  { h: { dmg: 10 }, v: [[{ phys: 14 }, { ls: 1 }, ['Zuby draka', { phys: 36, ls: 1.5 }], { phys: 14 }], [{ dmg: 10 }, { as: 5 }, ['Kopija Achilla', { dmg: 27, crit: 5 }], { dmg: 11 }], [{ bossd: 12 }, { dmg: 10 }, ['Synovia vlčice', { bossd: 28, as: 7 }], { bossd: 12 }]],
    m: ['Pád Tróje', { dmg: 60, bossd: 30, crit: 6, dr: -8 }, { on: 'crit', ch: .16, do: 'rift', type: 'fire', mult: 1.9, e: 'zem puká do šiestich strán', n: 6, icd: 1.6 }], inf: { dmg: 2 }, b: ['Hlad Sachmet', { dmg: 14, hpp: 8 }], L: [[472, -58], [540, -112], [612, -172], [706, -104]], P: [[468, 62], [534, 118], [616, 176], [712, 100]] },
  { h: { hpp: 8 }, v: [[{ minion: 18 }, { hpp: 7 }, ['Sprievod Anubisa', { minion: 55, hpp: 6 }], { minion: 18 }], [{ hpp: 8 }, { res: 6 }, ['Stĺp večnosti', { hpp: 20, dr: 3 }], { hpp: 8 }], [{ flask: 18 }, { hpp: 7 }, ['Slzy Esety', { flask: 40, hpp: 12 }], { ls: 1 }]],
    m: ['Kráľ Duatu', { hpp: 38, minion: 45, ls: 2, as: -6 }, { on: 'kill', ch: .14, do: 'legion', type: 'phys', mult: 1.4, e: 'povolanie prízračnej légie', n: 4, dur: 16, icd: 9 }], inf: { hpp: 2 }, b: ['Štít bohyne Neity', { hpp: 8, armp: 18 }], L: [[462, -82], [540, -146], [636, -150], [718, -82]], P: [[466, 80], [546, 142], [640, 154], [722, 84]] },
  { h: { armp: 15 }, v: [[{ thorns: 22 }, { armp: 16 }, ['Pohľad Gorgony', { thorns: 60, armp: 20 }], { thorns: 22 }], [{ dr: 3 }, { armp: 16 }, ['Múry Tróje', { armp: 38, dr: 5 }], { dr: 3 }], [{ res: 8 }, { cdr: 4 }, ['Sova z Akropoly', { res: 18, cdr: 9 }], { res: 8 }]],
    m: ['Hnev Pallas', { dr: 18, armp: 60, res: 15, ms: -5 }, { on: 'hurt', ch: .3, do: 'stomp', type: 'phys', mult: 2.4, e: 'obrovské dupnutie a tlaková vlna', r: 8, icd: 1.6 }], inf: { armp: 3 }, b: ['Perzeov let', { dr: 3, ms: 5 }], L: [[452, -92], [536, -158], [642, -160], [732, -92]], P: [[456, 90], [530, 162], [636, 164], [728, 94]] },
  { h: { as: 6 }, v: [[{ evade: 4 }, { ms: 4 }, ['Vietor Zefyros', { ms: 11, evade: 7 }], { evade: 4 }], [{ as: 6 }, { cdr: 4 }, ['Hermova palica', { as: 18, cdr: 6 }], { as: 6 }], [{ rollcd: 20 }, { as: 6 }, ['Zlodej Apolónovho stáda', { rollcd: 35, as: 10 }], { ms: 4 }]],
    m: ['Krok mimo čas', { as: 30, ms: 14, evade: 6, hpp: -10 }, { on: 'roll', ch: 1, do: 'time', type: 'light', mult: 1.2, e: 'zastavenie času a polovičné prebíjanie', icd: 11 }], inf: { as: 1 }, b: ['Tretí Hermes', { as: 7, cdr: 5 }], L: [[482, -64], [524, -128], [578, -190], [682, -128]], P: [[478, 66], [520, 132], [574, 194], [686, 122]] },
  { h: { aoe: 8 }, v: [[{ fire: 14 }, { cold: 14 }, ['Smaragdová doska', { fire: 25, cold: 25, light: 25, pois: 25 }], { light: 14 }], [{ mpp: 15 }, { cdr: 4 }, ['Oko mesiaca', { cdr: 14, mpp: 25 }], { cdr: 4 }], [{ pois: 14 }, { aoe: 8 }, ['Slová stvorenia', { aoe: 24, cdr: 4 }], { aoe: 8 }]],
    m: ['Štyridsaťdva kníh', { fire: 45, cold: 45, light: 45, pois: 45, aoe: 20, hpp: -8 }, { on: 'hit', ch: .1, do: 'lwave', type: 'light', mult: 1.5, e: 'vlna bleskov', r: 10, icd: 1.6 }], inf: { fire: 2, cold: 2, light: 2, pois: 2 }, b: ['Hádanka sfingy', { aoe: 10, crit: 4 }], L: [[458, -88], [540, -118], [622, -178], [720, -114]], P: [[462, 86], [544, 120], [618, 182], [716, 118]] },
  { h: { crit: 4 }, v: [[{ mf: 18 }, { gf: 30 }, ['Roh hojnosti', { mf: 50, gf: 75 }], { mf: 18 }], [{ critd: 20 }, { crit: 4 }, ['Nite Moír', { crit: 9, critd: 35 }], { crit: 4 }], [{ critd: 22 }, { crit: 4 }, ['Palamédove kocky', { critd: 60 }], { critd: 22 }]],
    m: ['Hra bohov', { critd: 110, crit: 9, mf: 40, as: -8 }, { on: 'hit', ch: .1, do: 'any', type: 'fire', mult: 1.8, e: 'náhodná katastrofa', icd: 1.8 }], inf: { critd: 4 }, b: ['Prekročený Rubikon', { critd: 25, dmg: 14 }], L: [[456, -76], [530, -148], [630, -168], [722, -104]], P: [[454, 78], [534, 150], [628, 170], [724, 102]] },
];
const S = [[484, -4], [556, 10], [630, -4], [712, 6]]; // stredná vetva
export function outer(NODES, ARMS, add, link) {
  const l2 = [], r2 = []; ARMS.forEach((A, i) => {
    const Q = V[i], an = i / 6 * Math.PI * 2 - Math.PI / 2, N = (r, o, nm, bag, t) => add(Math.cos(an) * r - Math.sin(an) * o, Math.sin(an) * r + Math.cos(an) * o, nm, bag, t, A.c);
    const hub = N(408, 0, A.n, Q.h, 1), ends = []; link(1 + 9 * i + 7, hub);
    Q.v.forEach((B, k) => { let p = hub; const T = [Q.L, S, Q.P][k]; B.forEach((q, j) => { const no = Array.isArray(q), id = N(...T[j], no ? q[0] : A.n, no ? q[1] : q, no ? 2 : 1); link(p, id); p = id; if (j === 1 && k !== 1) (k ? r2 : l2)[i] = id; }); ends.push(p); });
    const m = N(812, 0, Q.m[0], Q.m[1], 3); NODES[m].proc = Q.m[2]; ends.forEach(e => link(e, m)); link(m, N(912, 0, 'Večná hviezda', Q.inf, 4));
  });
  ARMS.forEach((A, i) => { const an = (i + .5) / 6 * Math.PI * 2 - Math.PI / 2, b = add(Math.cos(an) * 590, Math.sin(an) * 590, ...V[i].b, 2, A.c); NODES[b].c2 = ARMS[(i + 1) % 6].c; link(r2[i], b); link(b, l2[(i + 1) % 6]); });
}
