// created by Samuel 26.12.2026
// Fyzika zásahov: výbuch hádže nepriateľov od svojho stredu, mŕtve telá letia ďalej. Simulácia mení len polohu a uhly, kreslí ich render.js.
import { clamp, hyp, angDiff } from './util.js';
const lerpA = (a, b, t) => a + angDiff(a, b) * Math.min(1, t);

const G = 20, GET = .42, IMM = 1.2, HP = Math.PI / 2;
export const kostnaty = (s) => s.head === 'skull' || !!s.thin;
const hum = (m) => m.d.model.b === 'hum';
export const vaha = (m) => m.sc * m.sc * ((m.d.hp || 1) >= 2.6 ? 2.2 : 1) * (m.d.model.b === 'ghost' ? .7 : 1);

// posledný výbuch (udalosť 'nova' so stredom a polomerom): zásahy v tom istom kroku sa odrážajú od jeho stredu
export const vybuch = (g, d) => { const b = g.blz || (g.blz = {}); b.x = d.x; b.z = d.z; b.r = d.r; b.st = d.st; b.t = g.time; };
function zdroj(g, m, o, mult, crit) {
  const b = g.blz; if (b && b.t === g.time && hyp(m.x - b.x, m.z - b.z) <= b.r + m.r + .3) return { x: b.x, z: b.z, r: b.r + m.r, s: clamp(.55 + b.r / 8, .7, 1.25) };
  if (o.me && (o.knock >= 3 || mult >= 2 || (crit && mult >= 1.5))) return { x: g.p.x, z: g.p.z, r: 4.5, s: .65 };
  return null;
}
// uhol od stredu; priamo v strede letí od hrdinu
const von = (g, m, q) => { const dx = m.x - q.x, dz = m.z - q.z; return dx * dx + dz * dz > .04 ? Math.atan2(dx, dz) : Math.atan2(m.x - g.p.x || .01, m.z - g.p.z || .01); };
// sila 0..1.3 podľa vzdialenosti od stredu a podielu zobratého života
const sila = (m, q, d) => q.s * (1 - .55 * clamp(hyp(m.x - q.x, m.z - q.z) / q.r, 0, 1)) * clamp(.7 + d / m.mhp * 1.6, .7, 1.3);

// zásah živého (volá sa z hitMob po odrátaní života); cc = odolnosť elít
export function zasah(g, m, o, mult, d, crit, cc) {
  m.lc = crit; const q = m.boss || m.clone ? null : zdroj(g, m, o, mult, crit);
  if (q) { m.qt = g.time; m.qa = von(g, m, q); m.qs = sila(m, q, d); }
  if (m.boss || m.hp <= 0) return;
  // údery spojencov (každý má okolo cieľa 'nova') živých nehádžu, rozhádzali by si ciele z dosahu; mŕtvych áno
  // ani výbuchy striel a drobné výbuchy (polomer pod 3): inak by opakované útoky rozmetali húf, na ktorý mieria; mŕtvi letia vždy
  const svoj = !!o.minion || q && !o.me && (g.blz.st || g.blz.r < 3);
  if (!q || o.freeze || svoj) { if (o.knock && cc && m.sc < 1.6) { const a = q && !svoj ? m.qa : Math.atan2(m.x - g.p.x, m.z - g.p.z); m.kx = Math.sin(a) * o.knock * cc * 3; m.kz = Math.cos(a) * o.knock * cc * 3; } return; }
  if (!cc || m.air || m.st.frz > 0 || m.born > 0 || m.st.stun > 5 || (mult < .3 && d < m.mhp * .08)) return;
  const w = vaha(m), a = m.qa, el = m.el || m.named, D = hyp(q.x - g.p.x, q.z - g.p.z) < 2 ? .5 : 1; let P = m.qs * (el ? .6 : 1); // D: od úderu okolo hrdinu letia bližšie, aby ich nemusel naháňať
  // ťažkí sa len šmyknú; rovnako každý, kto práve vstal
  if (w >= 2 || g.time < (m.airNext || 0) || (el && w > 1.2)) { const v = (g.time < (m.airNext || 0) ? 2 : 4.5) * D * P / Math.max(1, w); m.kx = Math.sin(a) * v; m.kz = Math.cos(a) * v; return; }
  P /= Math.sqrt(Math.max(.5, w)); if (P < .42) { m.kx = Math.sin(a) * 6 * D * P; m.kz = Math.cos(a) * 6 * D * P; return; }
  const T = clamp(.24 + .34 * P, .34, .66), v = (1.6 + 3.8 * P) * D;
  m.air = { dmg: d, t: 0, T, H: clamp(1.7 * P * P + .35, .45, 2), vx: Math.sin(a) * v, vz: Math.cos(a) * v, end: HP + (P > .98 && !el && hum(m) ? Math.PI * 2 : 0), hit: 0, ph: 0, s: 0 };
  m.airNext = g.time + T + .2 + GET + IMM; m.kx = m.kz = 0; if (m.jump && m.jump.ar) { const i = g.areas.indexOf(m.jump.ar); if (i >= 0) g.areas.splice(i, 1); } /* zrazený skokan už nedopadne */ m.act = m.dash = m.jump = null; m.anim = { s: 'idle', t: 0, T: 1 };
}

// jeden krok letu / šmyku / vstávania živého; true = ešte nemôže konať
export function krok(g, m, dt) {
  const A = m.air, L = g.L; A.t += dt; if (m.st.stun > 0) m.st.stun -= dt; const face = Math.atan2(-A.vx, -A.vz);
  if (A.ph < 2) {
    const v = hyp(A.vx, A.vz); if (A.ph === 0) m.rot = lerpA(m.rot, face, Math.min(1, dt * 18));
    if (v > .05) {
      const x = m.x, z = m.z, dx = A.vx * dt, dz = A.vz * dt; L.move(m, dx, dz, Math.min(.6, m.r));
      const got = ((m.x - x) * dx + (m.z - z) * dz) / (v * dt); // koľko z dráhy prešiel
      if (got < v * dt * .5) { if (v > 4 && !A.hit && !m.boss && !m.inv) { A.hit = 1; const d = Math.min(A.dmg * .1, m.mhp * .04); m.hp -= d; /* desatina zásahu, čo ho odhodil (nikdy nie viac ako 4 % života) */ m.flash = .12; m.thud = 1.2; g.ev('num', { x: m.x, z: m.z, y: m.y + 1.5 * m.sc, n: d, type: 'phys', small: 1 }); g.snd('hit'); if (m.hp <= 0) { m.air = null; m.qt = g.time; m.qa = face; m.qs = .3; g.kill(m); return true; } } A.vx *= -.2; A.vz *= -.2; }
    }
  }
  if (A.ph === 0) {
    const u = Math.min(1, A.t / A.T); m.ay = 4 * A.H * u * (1 - u); m.tilt = hum(m) ? A.end * u * u * (3 - 2 * u) : Math.sin(Math.PI * u) * .9; m.hf = Math.min(1, u * 5); m.hl = u * u;
    if (u >= 1) { A.ph = 1; A.t = 0; m.ay = 0; m.hf = 0; m.hl = 1; m.tilt = hum(m) ? HP : 0; m.thud = Math.max(m.thud || 0, 1); A.vx *= .55; A.vz *= .55; }
  } else if (A.ph === 1) {
    const k = Math.exp(-dt * 9); A.vx *= k; A.vz *= k; if (hum(m)) m.tilt = HP - svah(L, m);
    if (A.t > (hum(m) ? .22 : .08)) { A.ph = 2; A.t = 0; A.s = m.tilt; A.vx = A.vz = 0; L.snap(m); }
  } else {
    const u = Math.min(1, A.t / (hum(m) ? GET : .2)); m.tilt = A.s * (1 - u * u * (3 - 2 * u)); m.hl = 1 - Math.min(1, u * 1.6);
    if (u >= 1) { stoj(m); m.airNext = g.time + IMM; return false; }
  }
  return true;
}
export const stoj = (m) => { m.air = null; m.ay = m.tilt = m.hf = m.hl = 0; };
// sklon zeme pod ležiacim telom (hlava smeruje preč od výbuchu)
function svah(L, m) { const s = Math.sin(m.rot) * .7 * m.sc, c = Math.cos(m.rot) * .7 * m.sc; return clamp(Math.atan2(L.hAt(m.x - s, m.z - c, m.y) - L.hAt(m.x + s, m.z + c, m.y), 1.4 * m.sc), -.6, .6); }

// smrť: od výbuchu alebo ťažkej rany letí telo voľne, inak sa len zošuchne
export function hod(g, m) {
  if (m.boss) return; const q = g.time - (m.qt ?? -9) < .05, w = vaha(m), a = q ? m.qa : Math.atan2(m.x - g.p.x, m.z - g.p.z), k = kostnaty(m.d.model);
  const rag = q && w < 2.5, P = rag ? clamp(m.qs, .35, 1.3) / Math.sqrt(Math.max(.6, w)) : 0, v = rag ? 3.5 + 7.5 * P : m.sc > 1.7 ? 0 : (m.lc ? 6 : 3.4) / Math.max(1, m.sc);
  const up = m.ay || 0; // zabitý vo vzduchu padá ďalej z výšky
  m.air = null; m.dead3 = { vx: Math.sin(a) * v, vz: Math.cos(a) * v, vy: rag ? 3 + 5.5 * P : up > 0 ? 1 : 0, rag, bones: rag && k, t: 0, spin: rag && P > .95 ? 1 : 0, rest: 0 };
  m.ay = up; if (rag) m.rot = a + Math.PI; else m.tilt = m.hf = m.hl = 0;
}
// je za hranou (do 4 m) zráz alebo voda a cestou nič vyššie?
function zraz(F, x, z, dx, dz, y) { for (let s = 0; s <= 4; s++) { const h = F.h(x + dx * s, z + dz * s); if (h > y + .35) return false; if (h < y - .9) return true; } return false; }
// mŕtve telo: smie spadnúť z hrany a do vody, nie cez steny a dekorácie
export function padaj(g, m, dt) {
  const D = m.dead3, L = g.L, F = L._F; if (D.rest) return; D.t += dt;
  const ax = m.x + D.vx * dt, az = m.z + D.vz * dt, v = hyp(D.vx, D.vz), px = m.x + (v ? D.vx / v * .3 : 0) + D.vx * dt, pz = m.z + (v ? D.vz / v * .3 : 0) + D.vz * dt;
  if (v > .05) {
    const i = L.i(px, pz), y = m.y + m.ay; let ok = false;
    if (i >= 0 && L.flag[i] === 1) ok = L.hAtI(i, px, pz) < y + .45;
    else if (F && (i < 0 || !L.flag[i])) ok = m.out ? F.h(px, pz) < y + .2 : zraz(F, px, pz, D.vx / v, D.vz / v, m.y); // zráz alebo voda
    if (ok) { m.x = ax; m.z = az; const j = L.i(ax, az); const w = j >= 0 && L.flag[j] === 1; m.out = !w && !!F; const fy = w ? L.hAtI(j, ax, az) : F ? F.h(ax, az) : m.y; m.ay += m.y - fy; m.y = fy; if (w && m.cp) { m.cp.x = m.x; m.cp.z = m.z; } }
    else { if (v > 4) m.thud = 1; D.vx *= -.2; D.vz *= -.2; }
  }
  D.vy -= G * dt; m.ay += D.vy * dt;
  const water = F && F.wl > -900 && m.y < F.wl - .1;
  if (water && m.y + m.ay < F.wl) { if (!D.wet) { D.wet = 1; m.splash = F.wl; } const k = Math.exp(-dt * 6); D.vx *= k; D.vz *= k; D.vy = Math.max(D.vy, -.7); }
  let ground = false;
  if (m.ay <= 0) { m.ay = 0; ground = true; if (D.vy < -5) { D.vy *= -.22; m.thud = 1; D.vx *= .6; D.vz *= .6; } else { if (D.vy < -2) m.thud = Math.max(m.thud || 0, .6); D.vy = 0; } const k = Math.exp(-dt * 7); D.vx *= k; D.vz *= k; }
  if (D.rag && hum(m)) {
    if (!ground) { m.tilt = (m.tilt || 0) + Math.max(0, HP + D.spin * Math.PI * 2 - (m.tilt || 0)) * Math.min(1, dt * 5); m.hf = Math.min(1, D.t * 9); m.hl = clamp(D.t * 2 - .2, 0, 1); }
    else { if (m.tilt > 4) m.tilt -= Math.PI * 2; m.tilt = lerpA(m.tilt || 0, HP - svah(L, m), Math.min(1, dt * 16)); m.hf = Math.max(0, m.hf - dt * 6); m.hl = Math.min(1, m.hl + dt * 7); }
  } else if (D.rag && m.d.model.b !== 'ghost') m.tilt = ground ? (m.tilt || 0) * Math.exp(-dt * 10) : Math.min(.9, (m.tilt || 0) + dt * 4);
  else m.tilt = 0;
  if (ground && D.t > 1 && hyp(D.vx, D.vz) < .2 && !D.vy) D.rest = 1;
}
