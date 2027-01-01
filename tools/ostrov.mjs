// created by Samuel 26.12.2026
// Kontrola ostrova pre veľa semienok a obrázok mapy zhora. node tools/ostrov.mjs [počet semienok] [priečinok na obrázky] [koľko obrázkov]   (KRAJ=1 Grécko, KRAJ=2 Rím)
import { build } from 'esbuild'; import { pathToFileURL } from 'url'; import fs from 'fs'; import os from 'os'; import path from 'path'; import zlib from 'zlib';
const f = path.join(os.tmpdir(), 'os_' + process.pid + '.mjs'); await build({ stdin: { contents: "export * from './src/ostrov.js'; export { CELL } from './src/level.js';", resolveDir: process.cwd() }, bundle: true, format: 'esm', outfile: f, logLevel: 'error' }); const { genIsland, CELL } = await import(pathToFileURL(f)); fs.unlinkSync(f);
const N = +(process.argv[2] || 30), OUT = process.argv[3], PICS = +(process.argv[4] || 2), ACT = +(process.env.KRAJ || 0), B = ACT * 5;
let bad = 0; const fail = (s, t) => { bad++; console.log('CHYBA semienko', s, t); };
// bunky, kam sa dá dôjsť z mesta po stredoch políčok (s výškami)
function flood(L, from) { const seen = new Uint8Array(L.w * L.h), q = [L.i(from.x, from.z)]; seen[q[0]] = 1; for (let a = 0; a < q.length; a++) { const c = q[a]; for (const o of [1, -1, L.w, -L.w]) { const n = c + o; if (!seen[n] && L.link(c, n)) { seen[n] = 1; q.push(n); } } } return seen; }
const near = (L, seen, q) => { const k = L.i(q.x, q.z2); for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (seen[k + j * L.w + i]) return true; return false; };
function png(file, W, H, rgb) { const raw = Buffer.alloc((W * 3 + 1) * H); for (let y = 0; y < H; y++) rgb.copy(raw, y * (W * 3 + 1) + 1, y * W * 3, (y + 1) * W * 3); const crc = (b) => { let c = ~0; for (const v of b) { c ^= v; for (let k = 0; k < 8; k++) c = c >>> 1 ^ (0xedb88320 & -(c & 1)); } return (~c) >>> 0; }; const ch = (t, d) => { const l = Buffer.alloc(4), x = Buffer.alloc(4), b = Buffer.concat([Buffer.from(t), d]); l.writeUInt32BE(d.length); x.writeUInt32BE(crc(b)); return Buffer.concat([l, b, x]); }; const h = Buffer.alloc(13); h.writeUInt32BE(W, 0); h.writeUInt32BE(H, 4); h[8] = 8; h[9] = 2; fs.writeFileSync(file, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), ch('IHDR', h), ch('IDAT', zlib.deflateSync(raw)), ch('IEND', Buffer.alloc(0))])); }
const COL = [[28, 70, 110], [214, 188, 130], [122, 150, 78], [172, 142, 108], [60, 130, 170], [112, 90, 72], [232, 214, 164], [190, 176, 150], [150, 100, 60], [130, 180, 180], [196, 140, 90], [90, 74, 66]];
const DOT = { wp: [0, 220, 255], wheel: [255, 0, 200], tomb: [255, 0, 200], pillar: [255, 0, 200], mirror: [255, 0, 200], fire: [255, 0, 200], stele: [255, 160, 230], regiongate: [255, 0, 0], bossgate: [255, 80, 0], greatgate: [255, 255, 255], camp: [110, 0, 0], named: [255, 40, 40], relic: [0, 255, 200], gold: [255, 220, 0], cursed: [120, 0, 180], shrine: [255, 255, 160], chest: [120, 70, 0], questspot: [40, 220, 40] };
function picture(L, file) {
  const S = 3, W = L.w * S, H = L.h * S, img = Buffer.alloc(W * H * 3);
  const px = (x, y, c) => { if (x >= 0 && y >= 0 && x < W && y < H) { const o = (y * W + x) * 3; img[o] = c[0]; img[o + 1] = c[1]; img[o + 2] = c[2]; } };
  for (let j = 0; j < L.h; j++) for (let i = 0; i < L.w; i++) {
    const k = j * L.w + i; let c = COL[L.ter[k]]; const sh = L.ter[k] ? Math.max(.6, Math.min(1.4, 1 + (L.ht[k] - (L.ht[k - L.w - 1] ?? L.ht[k])) * .14)) : 1; c = c.map(v => Math.min(255, v * sh * (1 + L.ht[k] * .008)));
    if (L.flag[k] === 2 && (L.ter[k] === 1 || L.ter[k] === 2 || L.ter[k] === 3)) c = [66, 100, 48];
    for (let a = 0; a < S; a++) for (let b = 0; b < S; b++) px(i * S + a, j * S + b, c);
  }
  for (const s of L.sites) { const cx = s.x / CELL * S, cy = s.z2 / CELL * S, r = s.r / CELL * S; for (let a = 0; a < 600; a++) px(cx + Math.cos(a / 95) * r | 0, cy + Math.sin(a / 95) * r | 0, [255, 255, 255]); }
  for (const q of L.poi) { const x = q.x / CELL * S | 0, y = q.z2 / CELL * S | 0, r = q.kind === 'chest' || q.kind === 'camp' || q.kind === 'questspot' ? 3 : 5; for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) px(x + a, y + b, Math.max(Math.abs(a), Math.abs(b)) === r ? [0, 0, 0] : DOT[q.kind] || [255, 0, 200]); }
  png(file, W, H, img);
}
const times = [], slow = [], tries = {};
for (let n = 1; n <= N; n++) {
  // druhá polovica sú semená tak, ako ich tvorí hra: h.seed % 100000 + ng * 7
  const seed = n <= 30 || n % 2 ? n * 101 : (Math.imul(n, 2654435761) >>> 0) % 100000000 % 100000 + (n / 2 % 6) * 7; let L; const t = performance.now(); try { L = genIsland(seed, ACT); } catch (e) { fail(seed, e.message); continue; } const ms = performance.now() - t; times.push(ms); slow.push([ms | 0, seed, (L.seed - seed) / 7907]); tries[(L.seed - seed) / 7907] = (tries[(L.seed - seed) / 7907] || 0) + 1;
  const ids = new Set(L.poi.map(q => q.id)); if (ids.size !== L.poi.length) fail(seed, 'dvojité id');
  const count = (z, k) => L.poi.filter(q => q.z === z && q.kind === k).length;
  for (let z = B; z < B + 5; z++) for (const [k, a, b] of [['wp', 3, 3], ['relic', 1, 1], ['gold', 1, 1], ['cursed', 1, 1], ['shrine', 1, 1], ['chest', 6, 10], ['questspot', 4, 4], ['named', 3, 3], ['bossgate', 1, 1], ['camp', 12, 30]]) { const c = count(z, k); if (c < a || c > b) fail(seed, `kraj ${z}: ${k} ${c}`); }
  for (const q of L.poi) { if (L.reg[L.i(q.x, q.z2)] !== q.z && q.kind !== 'regiongate' && q.kind !== 'bossgate') fail(seed, q.id + ' mimo kraja ' + L.reg[L.i(q.x, q.z2)]); if (!['regiongate', 'bossgate', 'greatgate'].includes(q.kind) && L.flag[L.i(q.x, q.z2)] !== 1) fail(seed, q.id + ' na prekážke'); }
  const P = L.poi.filter(q => !['camp', 'regiongate', 'bossgate'].includes(q.kind)); for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) if (Math.hypot(P[i].x - P[j].x, P[i].z2 - P[j].z2) < 4) fail(seed, 'prekryv ' + P[i].id + ' ' + P[j].id);
  // po poradí: brány zavreté, otvára sa kraj za krajom
  for (const id in L.blocks) L.cellBlock(id, true);
  for (let z = B; z < B + 5; z++) {
    let seen = flood(L, L.regs[0].start); const mine = (q) => q.z === z && !['regiongate', 'bossgate', 'camp'].includes(q.kind);
    const inside = L.regs[z - B].boss;
    for (const q of L.poi) if (mine(q) && !near(L, seen, q)) fail(seed, 'nedosiahnuteľné so zavretou bránou chrámu: ' + q.id);
    for (const s of L.sites) if (s.z === z && !near(L, seen, s)) fail(seed, 'osada ' + s.id);
    if (seen[L.i(inside.x, inside.z)]) fail(seed, 'aréna ' + z + ' prístupná pred úlohou');
    for (let q = z + 1; q < B + 5; q++) if (seen[L.i(L.regs[q - B].start.x, L.regs[q - B].start.z)]) fail(seed, `kraj ${q} prístupný z ${z} pred bohom`);
    L.cellBlock('z' + z + '_bossgate', false); seen = flood(L, L.regs[0].start); if (!seen[L.i(inside.x, inside.z)]) fail(seed, 'aréna ' + z + ' neprístupná po úlohe');
    if (z < B + 4) L.cellBlock('z' + z + '_regiongate', false);
  }
  const seen = flood(L, L.regs[0].start); let walk = 0, lost = 0; for (let k = 0; k < L.flag.length; k++) if (L.flag[k] === 1) { walk++; if (!seen[k]) lost++; } if (lost > walk * .002) fail(seed, 'odrezané políčka ' + lost);
  if (OUT && n <= PICS) { picture(L, path.join(OUT, `ostrov${ACT}_${seed}.png`)); }
  if (n <= 3) console.log('semienko', seed, 'čas', ms | 0, 'ms, pokus', (L.seed - seed) / 7907, 'schodné', walk, 'poi', L.poi.length, 'prekážky-rastliny', L.props.length, 'cesty', L.roads.length, 'odrezané', lost);
}
console.log('najpomalšie [ms, semienko, opakovanie]', JSON.stringify(slow.sort((a, b) => b[0] - a[0]).slice(0, 6)), 'opakovania', JSON.stringify(tries));
times.sort((a, b) => a - b); console.log(`semienok ${N}, chýb ${bad}, čas medián ${times[times.length >> 1] | 0} ms, najhorší ${times[times.length - 1] | 0} ms`); process.exit(bad ? 1 : 0);
