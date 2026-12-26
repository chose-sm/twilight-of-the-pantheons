// created by Samuel 24.12.2026
// edited by Samuel 25.12.2026
// ===== Unikátne útoky bohov. Každý boh má vlastné štyri (Saturn päť) a od druhej fázy ožíva aj jeho aréna. =====
import { R, TAU, hyp, angTo, d2, clamp } from './util.js';
const S = Math.sin, C = Math.cos;
export function help(g, b, km = 1) {
  const c = g.L.boss, ty = b.d.type, add = (o, d, m) => g.addArea({ delay: d, dmg: b.dmg * m * km, type: ty, team: 1, src: b, ...o });
  const h = {
    c, D: c.hw * 2, an: (s, T = 1, at) => { b.anim = { s, t: 0, T, at: at || (s === 'slam' ? .76 : s === 'cast' ? .6 : 0) }; b.rot = angTo(b, g.p); }, boom: (a = .5) => { g.snd('boom'); g.ev('shake', { a }); },
    circ: (x, z, r, d, m = 1, o = {}) => add({ shape: 'circle', x, z, r, boom: 1, ...o }, d, m), pool: (x, z, r, d, dur, m = .4) => add({ shape: 'circle', x, z, r, dur, tick: .5, slow: 1, fx: ty === 'pois' ? 'poison' : 'burn' }, d, m),
    line: (x, z, ang, len, w, d, m = 1, o = {}) => add({ shape: 'line', x, z, ang, len, w, y: g.L.hAt(c.x, c.z), ...o }, d, m), cone: (x, z, ang, arc, r, d, m = 1, o = {}) => add({ shape: 'cone', x, z, ang, arc, r, ...o }, d, m),
    donut: (x, z, r2, r, d, m = 1, o = {}) => add({ shape: 'donut', x, z, r2, r, ...o }, d, m), wave: (x, z, m = 1, grow = 11, dur = 2.1) => { add({ shape: 'ring', x, z, r: 1.5, w: 1.1, grow, dur }, 0, m); g.ev('shake', { a: .3 }); },
    shot: (x, z, a, sp, m = .7, o = {}) => g.addProj({ x, z, a, sp, r: .5, life: 4, dmg: b.dmg * m * km, type: ty, team: 1, src: b, model: 'bolt', ...o }),
    fan: (x, z, a, n, sep, sp, m, o) => { for (let k = 0; k < n; k++) h.shot(x, z, a + (k - (n - 1) / 2) * sep, sp, m, o); g.snd('c' + ty); },
    ring: (x, z, n, sp, m, o) => h.fan(x, z, R() * TAU, n, TAU / n, sp, m, o),
    pt: (l, a) => ({ x: c.x + S(a) * l, z: c.z + C(a) * l }), rnd: (pad = 4) => h.pt(Math.sqrt(R()) * (h.D - pad), R() * TAU),
    keep: (x, z, pad = 4) => { const l = hyp(x - c.x, z - c.z), m = h.D - pad; return l > m ? { x: c.x + (x - c.x) / l * m, z: c.z + (z - c.z) / l * m } : { x, z }; },
    // pás naprieč celou arénou, posunutý o „o“ od stredu
    band: (a, o, w, d, m, e) => h.line(c.x + C(a) * o - S(a) * (h.D + 2), c.z - S(a) * o - C(a) * (h.D + 2), a, h.D * 2 + 4, w, d, m, e), half: (a, sd, d, m) => h.band(a, sd * (h.D + 2) / 2, h.D + 2, d, m),
    go: (x, z) => { const q = h.keep(x, z); g.ev('blink', { x: b.x, z: b.z, x2: q.x, z2: q.z, big: 1 }); b.x = q.x; b.z = q.z; b.y = g.L.hAt(q.x, q.z); b.rot = angTo(b, g.p); g.snd('portal'); },
    *dash(a, len, w = .6) { b.rot = a; h.an('roar', w); b.rot = a; g.addArea({ shape: 'line', x: b.x, z: b.z, ang: a, len, w: b.r * 2 + 2.2, delay: w, tele: 1, dmg: 0, type: ty, team: 1 }); yield w; b.anim = { s: 'run', t: 0, T: 1 }; b.dash = { a, sp: 32, t: len / 32 }; g.snd('roll'); yield len / 32 + .12; },
    // stena striel s medzerou
    wall: (a, sp, gap, n = 15, m = .7) => { const w = h.D * 2 / n, i0 = Math.floor(R() * (n - gap)); for (let k = 0; k < n; k++) if (k < i0 || k >= i0 + gap) { const o = (k - (n - 1) / 2) * w; h.shot(c.x + C(a) * o - S(a) * h.D * .95, c.z - S(a) * o - C(a) * h.D * .95, a, sp, m, { life: h.D * 2 / sp, ghost: 1 }); } g.snd('c' + ty); },
  }; return h;
}
export const SIGN = {
  sobek: ['Krokodílie čeľuste', 'Slzy Nílu', 'Vír hlbín', 'Smrtiaci valec'], anubis: ['Váženie srdca', 'Prepadnuté hroby', 'Obväzy múmie', 'Pohrebný sprievod'], sekhmet: ['Krvavé pazúry', 'Rev púšte', 'Krvavý hod', 'Sedem šípov Sachmet'], ra: ['Slnečné hodiny', 'Slnečná erupcia', 'Zatmenie', 'Slnečná bárka'],
  set: ['Rozštiepená obloha', 'Piesočný hrob', 'Osirisova rakva', 'Čistý chaos'], poseidon: ['Úder trojzubca', 'Morské zemetrasenie', 'Chápadlá Krakena', 'Potopa'], hecate: ['Tri cesty', 'Fázy mesiaca', 'Čarodejný kotol', 'Križovatka duší'], athena: ['Falanga', 'Pohľad Medúzy', 'Šachovnica vojny', 'Kruh kopijí'],
  hades: ['Ruky zo Styxu', 'Tri hlavy Kerbera', 'Prilba neviditeľnosti', 'Rieka duší'], zeus: ['Blesková klietka', 'Reťazový hrom', 'Orlí úder', 'Hnev Olympu'], vulcan: ['Lávové rieky', 'Rytmus nákovy', 'Erupcia Vezuvu', 'Rozžeravené reťaze'], diana: ['Mesačný lov', 'Strieborný lejak', 'Svorka z tieňov', 'Polmesiac'],
  janus: ['Dve tváre', 'Štyri brány', 'Včera a zajtra', 'Zrkadlový krok'], mars: ['Korytnačka', 'Salva kopijí', 'Gladiátorská jama', 'Triumfálny pochod'], saturn: ['Presýpacie hodiny', 'Zastavený čas', 'Hostina Saturna', 'Kosa vekov', 'Saturnove prstence'],
};
// čo boh povie pri prechode do ďalšej fázy
export const TAUNT = {
  sobek: ['Rieka stúpa!', 'Celý Níl ťa pohltí!'], anubis: ['Tvoje srdce je ťažké.', 'Otvorte hroby. Všetky.'], sekhmet: ['Cítim krv. Je tvoja?', 'Žiadne pivo ma už nezastaví!'], ra: ['Poludnie prichádza.', 'Zhor so mnou!'], set: ['Konečne sa začínam baviť.', 'Rozbijem aj oblohu!'],
  poseidon: ['Počuješ ten hukot?', 'More si berie späť, čo mu patrí!'], hecate: ['Vybral si si zlú cestu.', 'Všetky tri ma vedú k tebe.'], athena: ['Predvídateľné. Mením plán.', 'Tento ťah som ešte nikdy nepotrebovala.'], hades: ['Mŕtvi vstávajú na môj rozkaz.', 'Odtiaľto sa dvakrát neodchádza.'], zeus: ['Dosť bolo hier!', 'Uvidíš, prečo sa ma báli Titani!'],
  vulcan: ['Oheň je len vlažný. Prikladám.', 'Roztavím aj samotnú zem!'], diana: ['Teraz lovím naozaj.', 'Mesiac je v splne.'], janus: ['Druhá tvár sa prebúdza.', 'Všetky brány naraz!'], mars: ['Dobre! Ešte!', 'Légie, ku mne!'], saturn: ['Zjedol som tvoje včera.', 'Zjem tvoje dnes.', 'Zajtra už nebude!'],
};
export const SIGF = {
  sobek: [
    function* (g, b, h) { const p = g.p, a = angTo(b, p), n = 3 + (b.ph > 1); h.an('cast', 1.2); const x = p.x, z = p.z; for (let k = n; k > 0; k--) for (const sd of [-1, 1]) h.line(x + C(a) * k * 2.7 * sd - S(a) * 10, z - S(a) * k * 2.7 * sd - C(a) * 10, a, 20, 2.5, .75 + (n - k) * .32); h.line(x - S(a) * 10, z - C(a) * 10, a, 20, 2.8, .75 + n * .32, 1.5); yield 1; h.an('slam', .9); yield n * .32 + .3; h.boom(); },
    function* (g, b, h) { b.anim = { s: 'channel', t: 0, T: 4 }; for (let k = 0; k < 8 + b.ph * 2; k++) { h.circ(g.p.x, g.p.z, 1.9 + k * .16, .95, .9); if (k % 3 === 2) { const q = h.rnd(); h.circ(q.x, q.z, 3, 1.1, .9); } yield .3; } yield .8; },
    function* (g, b, h) { b.anim = { s: 'channel', t: 0, T: 6 }; g.addArea({ shape: 'circle', x: b.x, z: b.z, r: 26, delay: .3, dur: 4.4, tick: 9, dmg: 0, pull: 3.6, type: b.d.type, team: 1, src: b, soft: 1 }); const a = angTo(b, g.p) + .9; for (let k = 0; k < 3; k++) h.line(b.x, b.z, a + k * TAU / 3, 24, 1.7, 1, .65, { dur: 3.6, tick: .3, rotV: .6, beam: 1 }); g.snd('charge'); yield 4.8; },
    function* (g, b, h) { for (let k = 0; k < 4; k++) { h.pool(b.x, b.z, 2.6, .5, 5); yield* h.dash(angTo(b, g.p) + (k % 2 ? .35 : -.35) * (k < 3), clamp(d2(b, g.p) + 5, 8, 18), .5); } h.wave(b.x, b.z); yield .5; },
  ],
  anubis: [
    function* (g, b, h) { let a = R() * TAU; for (let k = 0; k < 2 + b.ph; k++) { h.an('cast', 1.3); const sd = R.chance(.5) ? 1 : -1; h.half(a, sd, 1.35, 1.2); yield 1.35; h.boom(.3); h.half(a, -sd, 1, 1.2); yield 1; h.boom(.3); a += Math.PI / 2; } yield .3; },
    function* (g, b, h) { for (let v = 0; v < 2 + (b.ph > 1); v++) { h.an('cast', .9); const x = g.p.x, z = g.p.z, o = R() * TAU, n = 7; for (let k = 0; k < n; k++) { const q = h.keep(x + S(o + k / n * TAU) * 5, z + C(o + k / n * TAU) * 5, 2); h.pool(q.x, q.z, 2.1, .8, 3.5); } h.circ(x, z, 3, 1.5, 1.4); yield 1.9; } },
    function* (g, b, h) { h.an('cast', 1); for (let k = 0; k < 6 + b.ph * 2; k++) { const a = R() * TAU, x = g.p.x + S(a) * 17, z = g.p.z + C(a) * 17; h.line(x, z, a + Math.PI, 26, 1.8, .9, 1); if (k % 3 === 0) g.snd('cpois'); yield .26; } yield .8; },
    function* (g, b, h) { b.anim = { s: 'channel', t: 0, T: 6 }; const a = R() * TAU; for (let k = 0; k < 3 + b.ph; k++) { h.wall(a + (k % 2) * Math.PI / 2, 8, 4); yield 1.15; } yield 1; },
  ],
  sekhmet: [
    function* (g, b, h) { for (let v = 0; v < 2; v++) { const p = g.p, a = angTo(b, p) + (v ? -.7 : .7); h.an(v ? 'atk2' : 'atk', .9, .8); for (let k = -1; k <= 1; k++) h.line(p.x + C(a) * k * 3 - S(a) * 9, p.z - S(a) * k * 3 - C(a) * 9, a, 18, 1.5, .8, 1.1); yield .75; g.snd('swing'); } yield .5; },
    function* (g, b, h) { h.an('roar', 2.6); g.snd('roar'); h.circ(b.x, b.z, 5, .85, 1.3); h.donut(b.x, b.z, 5, 10, 1.45, 1.2); h.donut(b.x, b.z, 10, 15.5, 2.05, 1.1); if (b.ph > 1) h.circ(b.x, b.z, 7, 2.75, 1.2); yield 2.4; h.boom(); yield .5; },
    function* (g, b, h) { h.an('cast', .9); const Q = []; for (let k = 0; k < 4 + b.ph; k++) { const q = k ? h.rnd() : { x: g.p.x, z: g.p.z }; Q.push(q); h.pool(q.x, q.z, 2.6, .9, 3.2); } yield 2; for (const q of Q) { h.ring(q.x, q.z, 7, 8, .6); yield .22; } b.hp = Math.min(b.mhp * (1 - b.ph / b.B.ph.length), b.hp + b.mhp * .008); g.ev('spawn', { x: b.x, z: b.z, type: 'fire' }); yield .6; },
    function* (g, b, h) { h.an('roar', 1); yield .5; for (let k = 0; k < 7; k++) { const a = angTo(b, g.p) + (k - 3) * .5; h.shot(b.x, b.z, a, 10, .7, { home: 1.1, life: 3.2, r: .55 }); g.snd('cfire'); yield .24; } b.chase = true; yield 1; b.chase = false; },
  ],
  ra: [
    function* (g, b, h) { b.anim = { s: 'channel', t: 0, T: 6 }; let a = angTo(b, g.p) + .4; const st = R.chance(.5) ? .39 : -.39; for (let k = 0; k < 7 + b.ph; k++) { for (let i = 0; i < 2 + (b.ph > 0); i++) h.line(b.x, b.z, a + i * TAU / (2 + (b.ph > 0)), 25, 2.8, .85, 1); a += st; yield .45; if (k % 2) g.snd('cfire'); } yield .7; },
    function* (g, b, h) { h.an('slam', 1.1); for (let i = 1; i <= 4; i++) { const n = 3 + i * 2, o = R() * TAU; for (let k = 0; k < n; k++) { const q = h.keep(b.x + S(o + k / n * TAU) * i * 3.6, b.z + C(o + k / n * TAU) * i * 3.6, 1); h.circ(q.x, q.z, 2.1, .8 + i * .3, 1); } } yield 2.5; h.boom(); },
    function* (g, b, h) { h.go(h.c.x, h.c.z); g.ev('msg', { txt: 'Zatmenie! Drž sa pri bohu, potom uteč!', col: '#ffd27a' }); b.anim = { s: 'channel', t: 0, T: 4 }; h.donut(b.x, b.z, 5.5, h.D + 3, 2.4, 1.9, { big: 1 }); yield 2.4; h.boom(.8); h.circ(b.x, b.z, 6.5, 1, 1.8); yield 1.2; },
    function* (g, b, h) { const a = R() * TAU, n = 9, w = h.D * 2 / n, sk = 1 + Math.floor(R() * 3); h.an('cast', 1.2); for (let k = 0; k < n; k++) { h.band(a, (k - (n - 1) / 2) * w, w * .95, 1.1, 1.1); if (k % 3 === sk % 3) h.circ(g.p.x, g.p.z, 2.4, 1, .9); yield .4; if (k % 2) g.snd('boom'); } yield .8; },
  ],
  set: [
    function* (g, b, h) { h.an('cast', 1.1); for (let i = 0; i < 3 + b.ph; i++) { let x = b.x, z = b.z, a = angTo(b, g.p) + (i - 1 - b.ph / 2) * .55; for (let k = 0; k < 4; k++) { const t = a + (k % 2 ? .6 : -.6) * (i % 2 ? 1 : -1); h.line(x, z, t, 6.5, 1.9, .85 + k * .16, 1); x += S(t) * 6.2; z += C(t) * 6.2; } } yield 1.5; h.boom(); yield .3; },
    function* (g, b, h) { h.an('cast', 1); const x = g.p.x, z = g.p.z, n = 11, gap = Math.floor(R() * n); for (let k = 0; k < n; k++) if (k !== gap && k !== (gap + 1) % n) { const q = { x: x + S(k / n * TAU) * 6, z: z + C(k / n * TAU) * 6 }; h.pool(q.x, q.z, 1.9, .7, 3.4, .55); } h.circ(x, z, 4.8, 2.1, 1.7); yield 2.1; h.boom(); h.fan(b.x, b.z, angTo(b, g.p), 5, .2, 13); yield .6; },
    function* (g, b, h) { for (let v = 0; v < 2; v++) { h.an('slam', 1.3); const a = R() * TAU, x = g.p.x, z = g.p.z; h.line(x - S(a) * 4.5, z - C(a) * 4.5, a, 9, 9, 1.15, 1.5); for (const sd of [-1, 1]) { h.line(x + C(a) * sd * 7 - S(a) * 10, z - S(a) * sd * 7 - C(a) * 10, a, 20, 3.4, 2, 1); h.line(x + S(a) * sd * 7 - C(a) * 10, z + C(a) * sd * 7 + S(a) * 10, a + Math.PI / 2, 20, 3.4, 2, 1); } yield 1.2; h.boom(); yield 1.2; } },
    function* (g, b, h) { b.anim = { s: 'channel', t: 0, T: 5 }; g.snd('roar'); for (let k = 0; k < 13 + b.ph * 2; k++) { const q = k % 3 ? h.rnd() : g.p, u = Math.floor(R() * 4), a = R() * TAU; if (u === 0) h.circ(q.x, q.z, 3.2, 1, 1); else if (u === 1) h.line(q.x - S(a) * 10, q.z - C(a) * 10, a, 20, 2, 1, 1); else if (u === 2) h.donut(q.x, q.z, 2.6, 5.4, 1.1, 1); else h.ring(b.x, b.z, 7, 9, .6); yield .3; } yield .9; },
  ],
  poseidon: [
    function* (g, b, h) { for (let v = 0; v < 2 + (b.ph > 1); v++) { h.an('atk', .95, .9); const a = angTo(b, g.p); for (const k of [-1, 0, 1]) h.line(b.x + C(a) * k * 1.4, b.z - S(a) * k * 1.4, a + k * .3, 25, 2.3, .9, 1.1); yield .9; g.snd('boom'); for (const k of [-.5, .5]) h.shot(b.x, b.z, a + k * .3, 12, .7); yield .2; } yield .3; },
    function* (g, b, h) { h.an('slam', 1.1); const Q = [0, 1, 2].map(k => h.pt(h.D * .55, R() * .6 + k * TAU / 3)); for (const q of Q) h.circ(q.x, q.z, 3, 1, 1.1); yield 1; for (const q of Q) { h.wave(q.x, q.z, 1, 9.5, 1.9); g.snd('boom'); yield .75; } yield .8; },
    function* (g, b, h) { b.anim = { s: 'channel', t: 0, T: 6 }; g.snd('roar'); for (let k = 0; k < 7 + b.ph * 2; k++) { const e = h.pt(h.D, R() * TAU), a = Math.atan2(g.p.x - e.x, g.p.z - e.z); h.circ(e.x, e.z, 2.2, .8, .6); h.line(e.x, e.z, a, clamp(d2(e, g.p) + 4, 10, 26), 2.8, .95, 1.1); yield .42; if (k % 2) g.snd('boom'); } yield .9; },
    function* (g, b, h) { h.go(h.c.x, h.c.z); b.anim = { s: 'channel', t: 0, T: 7 }; g.ev('msg', { txt: 'Potopa! Do stredu!', col: '#8fd0ff' }); h.donut(h.c.x, h.c.z, 8, h.D + 4, 1.6, .45, { dur: 5, tick: .5 }); yield 1.7; for (let k = 0; k < 6; k++) { h.ring(b.x, b.z, 9 + b.ph, 6.5, .65, { life: 1.6 }); if (k % 2) h.circ(g.p.x, g.p.z, 2.2, .8, .9); yield .8; } },
  ],
  hecate: [
    function* (g, b, h) { let a = R() * TAU; for (let v = 0; v < 3 + b.ph; v++) { h.an('cast', 1.1); const s = Math.floor(R() * 3); for (let k = 0; k < 3; k++) if (k !== s) h.cone(b.x, b.z, a + k * TAU / 3, TAU / 3, 24, 1.15, 1.15); yield 1.15; g.snd('boom'); a += .5; } yield .3; },
    function* (g, b, h) { h.an('cast', 1.2); h.circ(b.x, b.z, 8, 1.1, 1.3); yield 1.15; h.donut(b.x, b.z, 7, 22, 1.1, 1.2); yield 1.15; h.half(angTo(b, g.p) + Math.PI / 2, 1, 1.1, 1.2); yield 1.15; h.half(angTo(b, g.p) + Math.PI / 2, 1, 1, 1.2); yield 1.1; h.boom(); },
    function* (g, b, h) { h.an('cast', 1); const Q = []; for (let k = 0; k < 3 + (b.ph > 1); k++) { const q = h.rnd(5); Q.push(q); h.pool(q.x, q.z, 2.5, .9, 5); } yield 1; for (let v = 0; v < 4; v++) { for (const q of Q) h.fan(q.x, q.z, angTo(q, g.p), 3, .3, 9, .6); yield .95; } },
    function* (g, b, h) { for (let v = 0; v < 2 + (b.ph > 1); v++) { const x = g.p.x, z = g.p.z, o = R() * TAU; for (let k = 0; k < 4; k++) h.line(x - S(o + k * Math.PI / 4) * 15, z - C(o + k * Math.PI / 4) * 15, o + k * Math.PI / 4, 30, 1.7, 1, 1); h.go(x + S(o + .4) * 11, z + C(o + .4) * 11); yield 1; h.boom(.3); h.fan(b.x, b.z, angTo(b, g.p), 5, .22, 12); yield .45; } },
  ],
  athena: [
    function* (g, b, h) { const a = R() * TAU, n = 9, w = h.D * 2 / n; for (let v = 0; v < 3 + (b.ph > 1); v++) { h.an('shoot', .95, .85); for (let k = 0; k < n; k++) if ((k + v) % 2) h.band(a, (k - (n - 1) / 2) * w, w * .92, .95, 1.1); yield .95; g.snd('bow'); } yield .4; },
    function* (g, b, h) { h.an('roar', 1.5); g.ev('msg', { txt: 'Nepozeraj na štít! Za jej chrbát!', col: '#fff0b0' }); const a = angTo(b, g.p); b.rot = a; h.cone(b.x, b.z, a, 4, 24, 1.5, 1.5, { stun: 1.1 }); yield 1.55; h.boom(); h.circ(b.x, b.z, 4.5, .8, 1.2); yield .9; },
    function* (g, b, h) { const q = 4.6, n = Math.ceil(h.D / q); for (let v = 0; v < 2 + b.ph; v++) { h.an('cast', 1.1); for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) if (((i + j + v) & 1) === 0 && hyp(i * q, j * q) < h.D) h.circ(h.c.x + i * q, h.c.z + j * q, 2.5, 1.1, 1.05, { boom: 0 }); yield 1.1; g.snd('boom'); g.ev('shake', { a: .35 }); } yield .3; },
    function* (g, b, h) { h.an('cast', 1); const x = g.p.x, z = g.p.z, o = R() * TAU, n = 8 + b.ph * 2; for (let k = 0; k < n; k++) { const a = o + k / n * TAU, q = { x: x + S(a) * 9, z: z + C(a) * 9 }; h.line(q.x, q.z, a + Math.PI, 18, 1.2, .9 + (k % 2) * .6, 1.1); } yield 1.6; g.snd('bow'); yield* h.dash(angTo(b, g.p), clamp(d2(b, g.p) + 5, 8, 20), .5); },
  ],
  hades: [
    function* (g, b, h) { h.an('slam', 1); const a = angTo(b, g.p); for (let k = 1; k <= 6; k++) for (const o of b.ph > 1 ? [-.55, 0, .55] : [-.35, .35]) { const q = h.keep(b.x + S(a + o) * k * 3.4, b.z + C(a + o) * k * 3.4, 1); h.pool(q.x, q.z, 1.9, .6 + k * .14, 3, .5); } yield 1.7; h.circ(g.p.x, g.p.z, 3.2, .8, 1.3); yield 1; },
    function* (g, b, h) { for (const o of b.ph ? [-.85, .85, 0, -.45, .45] : [-.7, .7, 0]) { const a = angTo(b, g.p) + o; h.an('atk', .9, .9); b.rot = a; h.cone(b.x, b.z, a, 1.05, 18, .85, 1.2, { type: 'fire' }); yield .5; g.snd('cfire'); } yield .7; h.fan(b.x, b.z, angTo(b, g.p), 3, .5, 9, .7, { home: 1, type: 'fire', life: 3 }); yield .4; },
    function* (g, b, h) { for (let v = 0; v < 2 + (b.ph > 1); v++) { g.ev('blink', { x: b.x, z: b.z, x2: b.x, z2: b.z, big: 1 }); b.hide = true; h.circ(g.p.x, g.p.z, 2.6, 1, .8); yield 1; const p = g.p, a = p.rot + Math.PI; h.go(p.x + S(a) * 3.8, p.z + C(a) * 3.8); b.hide = false; h.an('atk', .8, .85); h.cone(b.x, b.z, angTo(b, p), 2.2, 9, .7, 1.5); yield 1; } b.hide = false; },
    function* (g, b, h) { b.anim = { s: 'channel', t: 0, T: 6 }; const a = R() * TAU; for (let k = 0; k < 9 + b.ph * 3; k++) { const o = R.range(-.95, .95) * h.D * .9; h.shot(h.c.x + C(a) * o - S(a) * h.D * .9, h.c.z - S(a) * o - C(a) * h.D * .9, a, 7.5, .7, { model: 'skull', home: .45, life: 5, ghost: 1 }); if (k % 3 === 0) { g.snd('cpois'); h.circ(g.p.x, g.p.z, 2.3, 1, .9); } yield .32; } yield 1.2; },
  ],
  zeus: [
    function* (g, b, h) { const a = R() * TAU; for (let v = 0; v < 2 + (b.ph > 1); v++) { h.an('cast', 1.1); for (let k = -3; k <= 3; k++) h.band(a + v * Math.PI / 2, k * 5.4 + (v ? 1.2 : 0), 2.1, 1.05, 1.05); yield 1.05; h.boom(.4); } yield .3; },
    function* (g, b, h) { h.an('cast', 1); for (let i = 0; i < 3 + b.ph; i++) { let x = g.p.x, z = g.p.z, a = R() * TAU; for (let k = 0; k < 5; k++) { const q = h.keep(x, z, 1); h.circ(q.x, q.z, 2.3, .85 + k * .17, 1, { sky: 1 }); a += R.range(-.9, .9); x += S(a) * 4; z += C(a) * 4; } yield .55; } yield 1.2; },
    function* (g, b, h) { for (let v = 0; v < 2 + (b.ph > 1); v++) { const q = h.keep(g.p.x, g.p.z, 3); b.rot = angTo(b, q); b.anim = { s: 'leap', t: 0, T: .95 }; b.jump = { t: 0, T: .9, x: b.x, z: b.z, tx: q.x, tz: q.z }; h.circ(q.x, q.z, 4, .9, 1.3, { sky: 1 }); const o = R() * TAU; for (let k = 0; k < 4; k++) h.line(q.x, q.z, o + k * TAU / 4, 16, 2, 1.35, 1); yield 1.35; h.boom(); yield .3; } },
    function* (g, b, h) { h.go(h.c.x, h.c.z); b.anim = { s: 'channel', t: 0, T: 7 }; let a = R() * TAU; const st = R.chance(.5) ? .3 : -.3; for (let k = 0; k < 7 + b.ph; k++) { for (let i = 0; i < 5; i++) h.line(b.x, b.z, a + i * TAU / 5, 25, 2.1, .85, 1); a += st; if (k % 3 === 2) h.ring(b.x, b.z, 12, 8, .6); yield .62; g.snd('clight'); } yield .6; },
  ],
  vulcan: [
    function* (g, b, h) { for (let k = 0; k < 3 + b.ph; k++) { h.an('slam', .8); const a = angTo(b, g.p) + (k ? R.range(-.35, .35) : 0); h.line(b.x, b.z, a, 24, 2.6, .8, .5, { dur: 3.6, tick: .45 }); yield .75; h.boom(.3); } yield .6; },
    function* (g, b, h) { for (const [t, k] of [[.95, 0], [.6, 1], [.6, 0], [.9, 2]].slice(0, b.ph ? 4 : 3)) { h.an('slam', t + .2); if (k === 1) h.donut(b.x, b.z, 5.5, 12, t, 1.2); else h.circ(b.x, b.z, k ? 11 : 5.5, t, 1.35); yield t; h.boom(.5); } if (b.ph) h.wave(b.x, b.z); yield .6; },
    function* (g, b, h) { b.anim = { s: 'channel', t: 0, T: 5 }; g.snd('roar'); const o = R() * TAU, n = 18 + b.ph * 4; for (let k = 0; k < n; k++) { const q = h.keep(h.c.x + S(o + k * .75) * (2 + k * .85), h.c.z + C(o + k * .75) * (2 + k * .85), 1), P = k % 4 === 3 ? g.p : q; g.ev('meteor', { x: P.x, z: P.z, r: 2.6, T: 1.05, type: 'fire' }); h.circ(P.x, P.z, 2.6, 1.05, 1); yield .15; } yield 1.1; },
    function* (g, b, h) { b.anim = { s: 'channel', t: 0, T: 6 }; const a = angTo(b, g.p); h.line(b.x, b.z, a + 1.5, 24, 1.8, 1, .65, { dur: 4, tick: .3, rotV: -.42, beam: 1 }); h.line(b.x, b.z, a - 1.5, 24, 1.8, 1, .65, { dur: 4, tick: .3, rotV: .42 * .6, beam: 1 }); for (let k = 0; k < 5; k++) { yield .95; if (k) h.circ(g.p.x, g.p.z, 2.2, .85, .9); } },
  ],
  diana: [
    function* (g, b, h) { h.go(g.p.x + S(g.p.rot) * 12, g.p.z + C(g.p.rot) * 12); for (let k = 0; k < 4 + b.ph; k++) { h.an('shoot', .7, .85); const a = angTo(b, g.p); h.line(b.x, b.z, a, 30, 1.3, .55, 1.2); yield .55; g.snd('bow'); } yield .4; },
    function* (g, b, h) { h.an('cast', 1); const a = R() * TAU, n = 6; for (let k = 0; k < n; k++) { const l = (k - (n - 1) / 2) * h.D * 2 / n; for (let i = -3; i <= 3; i++) { const o = i * h.D * .29 + (k % 2) * 2.4, x = h.c.x + S(a) * l + C(a) * o, z = h.c.z + C(a) * l - S(a) * o; if (hyp(x - h.c.x, z - h.c.z) < h.D) h.circ(x, z, 2.3, .95, 1, { sky: 1 }); } yield .45; } yield .8; },
    function* (g, b, h) { h.an('roar', 1); g.snd('roar'); for (let k = 0; k < 5 + b.ph * 2; k++) { const e = h.pt(h.D * .95, R() * TAU), a = Math.atan2(g.p.x - e.x, g.p.z - e.z); h.line(e.x, e.z, a, 30, 1.8, .85, .2, { tele: 1 }); g.later.push({ t: .85, f: () => h.shot(e.x, e.z, a, 24, 1, { r: .9, life: 1.5, ghost: 1, model: 'tornado' }) }); yield .4; } yield 1; },
    function* (g, b, h) { for (let v = 0; v < 2 + (b.ph > 1); v++) { h.an('shoot', 1, .8); const a = angTo(b, g.p), q = R.range(-.5, .5); yield .5; for (let k = 0; k < 26; k++) { const o = (k / 25 - .5) * 3.6; if (Math.abs(o - q) > .24) h.shot(b.x, b.z, a + o, 10, .7); } g.snd('bow'); h.donut(b.x, b.z, 0, 3.5, .8, 1); yield .75; } yield .4; },
  ],
  janus: [
    function* (g, b, h) { let a = angTo(b, g.p); for (let v = 0; v < 3 + b.ph; v++) { h.an('cast', 1); b.rot = a; for (const k of [0, Math.PI]) h.cone(b.x, b.z, a + k, 1.75, 22, 1, 1.15); yield 1; g.snd('boom'); a += Math.PI / 2; } yield .3; },
    function* (g, b, h) { h.an('cast', 1.1); const o = R() * TAU, n = 4 + (b.ph > 1 ? 2 : 0), Q = []; for (let k = 0; k < n; k++) { const q = h.pt(h.D * .8, o + k / n * TAU); Q.push(q); g.ev('blink', { x: q.x, z: q.z, x2: q.x, z2: q.z, big: 1 }); h.pool(q.x, q.z, 1.7, .5, 5); } yield .8; for (let v = 0; v < 3; v++) for (const q of Q) { h.fan(q.x, q.z, angTo(q, g.p), 3, .25, 11, .65); yield .28; } yield .5; },
    function* (g, b, h) { b.anim = { s: 'channel', t: 0, T: 6 }; g.ev('msg', { txt: 'Čas sa vráti po tvojich stopách!', col: '#d8b0ff' }); const Q = []; for (let k = 0; k < 9; k++) { Q.push({ x: g.p.x, z: g.p.z }); h.circ(g.p.x, g.p.z, 2.3, .9, .9); yield .32; } yield .4; for (const q of Q.reverse()) { h.circ(q.x, q.z, 3, .7, 1); yield .12; } yield .9; },
    function* (g, b, h) { for (let v = 0; v < 3 + (b.ph > 1); v++) { const p = g.p, x = b.x, z = b.z; h.go(2 * h.c.x - p.x + .01, 2 * h.c.z - p.z); const a = Math.atan2(b.x - x, b.z - z); h.line(x, z, a, Math.max(4, hyp(b.x - x, b.z - z)), 2.4, .8, 1.1); h.line(b.x, b.z, angTo(b, p), 28, 2.4, 1.05, 1.2); h.an('cast', 1); yield 1.1; h.boom(.3); } yield .3; },
  ],
  mars: [
    function* (g, b, h) { h.an('roar', 1); g.ev('msg', { txt: 'Korytnačka! Hľadaj medzeru!', col: '#ffb0a0' }); const a = Math.round(R() * 4) * Math.PI / 2 + Math.PI / 4; yield .5; for (let v = 0; v < 3 + b.ph; v++) { h.wall(a + (v % 2) * Math.PI, 9, 3, 17); yield 1.05; } yield 1; },
    function* (g, b, h) { for (let v = 0; v < 3 + (b.ph > 1); v++) { h.an('shoot', .9, .8); const a = angTo(b, g.p); for (let k = 0; k < 6; k++) { const q = h.keep(g.p.x + C(a) * (k - 2.5) * 3.2 + S(a) * R.range(-2, 2), g.p.z - S(a) * (k - 2.5) * 3.2 + C(a) * R.range(-2, 2), 1); h.circ(q.x, q.z, 1.9, .85, 1.1, { sky: 1 }); } h.line(b.x, b.z, a, 26, 1.5, .85, 1.1); yield .8; g.snd('bow'); } yield .4; },
    function* (g, b, h) { const x = h.c.x, z = h.c.z; h.an('roar', 1.2); h.donut(x, z, h.D * .72, h.D + 4, 1, .4, { dur: 7, tick: .5 }); yield 1; h.donut(x, z, h.D * .5, h.D * .72, 1.2, .4, { dur: 4.6, tick: .5 }); for (let k = 0; k < 4; k++) { yield* h.dash(angTo(b, g.p), clamp(d2(b, g.p) + 2, 4, 11), .5); h.cone(b.x, b.z, angTo(b, g.p), 2, 5.5, .45, 1.1); h.an('atk', .6, .75); yield .6; } },
    function* (g, b, h) { h.go(h.c.x, h.c.z - h.D * .75); const Q = [0, 2, 4, 1, 3, 0].map(k => h.pt(h.D * .72, Math.PI + k * TAU / 5)); for (let k = 1; k < 6; k++) { const a = angTo(b, Q[k]), l = Math.max(3, d2(b, Q[k])); h.line(b.x, b.z, a, l, 2.6, .5, .45, { dur: 3, tick: .5, type: 'fire' }); yield* h.dash(a, l, .42); } h.wave(b.x, b.z, 1.1); yield .6; },
  ],
  saturn: [
    function* (g, b, h) { h.go(h.c.x, h.c.z); let a = angTo(b, g.p) + .7; b.anim = { s: 'channel', t: 0, T: 6 }; for (let v = 0; v < 4 + b.ph; v++) { for (const k of [0, Math.PI]) h.cone(b.x, b.z, a + k, 1.45, 24, .9, 1.15); a += .78; yield .75; g.snd('boom'); } yield .5; },
    function* (g, b, h) { b.anim = { s: 'channel', t: 0, T: 4 }; for (let v = 0; v < 1 + b.ph; v++) { g.ev('msg', { txt: 'Čas sa zastavil…', col: '#ffe08a' }); g.snd('charge'); const x = g.p.x, z = g.p.z, n = 22, gap = Math.floor(R() * n), L = []; for (let k = 0; k < n; k++) if ((k - gap + n) % n > 3) { const a = k / n * TAU, q = h.shot(x + S(a) * 9.5, z + C(a) * 9.5, a + Math.PI, .01, .85, { life: 4.2, ghost: 1 }); q._a = a + Math.PI; L.push(q); } yield 1.4; for (const q of L) { q.vx = S(q._a) * 13; q.vz = C(q._a) * 13; } g.snd('clight'); yield .8; } yield .6; },
    function* (g, b, h) { h.an('roar', 1.6); g.addArea({ shape: 'circle', x: b.x, z: b.z, r: 28, delay: .3, dur: 2.6, tick: 9, dmg: 0, pull: 5.4, type: b.d.type, team: 1, src: b, soft: 1 }); g.snd('roar'); h.circ(b.x, b.z, 7.5, 2.9, 1.9); for (let k = 0; k < 4; k++) { yield .7; h.ring(b.x, b.z, 9, 6.5, .6); } h.donut(b.x, b.z, 7.5, 15, .9, 1.2); yield 1.2; h.boom(); },
    function* (g, b, h) { let s = R.chance(.5) ? 1 : -1; for (let v = 0; v < 4 + (b.ph > 1); v++) { const a = angTo(b, g.p); h.an(s > 0 ? 'atk' : 'atk2', .95, .9); h.cone(b.x, b.z, a + s * 1.15, 2.7, 23, .92, 1.25); s = -s; yield .92; g.snd('swing'); b.chase = true; yield .25; b.chase = false; } yield .3; },
    function* (g, b, h) { h.go(h.c.x, h.c.z); b.anim = { s: 'channel', t: 0, T: 6 }; for (let v = 0; v < 5 + b.ph; v++) { const n = 20, o = R() * TAU, q = Math.floor(R() * n); for (let k = 0; k < n; k++) if ((k - q + n) % n > 2) h.shot(b.x, b.z, o + k / n * TAU, v % 2 ? 6 : 9, .7, { life: 5 }); g.snd('clight'); if (v % 2) h.donut(b.x, b.z, 6 + v, 9 + v, 1, 1); yield .75; } yield .8; },
  ],
};
// [odstup v sekundách, čo sa deje v aréne]
export const ENVF = {
  sobek: [7, function* (g, b, h) { const a = R() * TAU, q = (g.p.x - h.c.x) * C(a) - (g.p.z - h.c.z) * S(a); h.band(a, q, 3.2, 1.5, .9); yield .1; }],
  anubis: [7.5, function* (g, b, h) { for (let k = 0; k < 3; k++) { const q = h.pt(h.D * .85, R() * TAU); g.ev('spawn', { x: q.x, z: q.z, type: 'pois' }); h.shot(q.x, q.z, angTo(q, g.p), 5.5, .8, { model: 'skull', home: .8, life: 5, ghost: 1 }); yield .4; } }],
  sekhmet: [7, function* (g, b, h) { h.pool(g.p.x, g.p.z, 2.4, 1.2, 5); yield .5; const q = h.rnd(); h.pool(q.x, q.z, 2.8, 1.2, 5); }],
  ra: [7, function* (g, b, h) { for (let k = 0; k < 3; k++) { h.circ(g.p.x, g.p.z, 2.1, 1.2, 1, { sky: 1 }); yield .55; } }],
  set: [6.5, function* (g, b, h) { for (let k = 0; k < 4; k++) { const q = k ? h.keep(g.p.x + R.range(-6, 6), g.p.z + R.range(-6, 6), 1) : g.p; h.circ(q.x, q.z, 2.2, 1.1, 1, { sky: 1 }); yield .15; } }],
  poseidon: [7.5, function* (g, b, h) { const q = h.rnd(6); h.circ(q.x, q.z, 2.4, 1.2, .9); yield 1.2; h.wave(q.x, q.z, 1, 8, 1.7); }],
  hecate: [7, function* (g, b, h) { const o = R() * TAU; for (let k = 0; k < 3; k++) { const q = h.keep(g.p.x + S(o + k * TAU / 3) * 8, g.p.z + C(o + k * TAU / 3) * 8); g.ev('spawn', { x: q.x, z: q.z, type: 'pois' }); h.shot(q.x, q.z, angTo(q, g.p), 7, .8, { model: 'skull', life: 3, ghost: 1 }); } yield .1; }],
  athena: [6.5, function* (g, b, h) { for (let k = 0; k < 2; k++) { const a = R() * TAU; h.line(g.p.x - S(a) * 12, g.p.z - C(a) * 12, a, 24, 1.6, 1.15, 1); yield .5; } }],
  hades: [6.5, function* (g, b, h) { for (let k = 0; k < 3; k++) { h.pool(g.p.x, g.p.z, 1.8, 1, 3.5); yield .45; } }],
  zeus: [7, function* (g, b, h) { let a = R() * TAU, x = g.p.x, z = g.p.z; for (let k = 0; k < 4; k++) { h.circ(x, z, 2, 1.15, 1, { sky: 1 }); a += R.range(-1, 1); x += S(a) * 3.6; z += C(a) * 3.6; yield .16; } }],
  vulcan: [6.5, function* (g, b, h) { for (let k = 0; k < 3; k++) { const q = k ? h.rnd() : { x: g.p.x, z: g.p.z }; g.ev('meteor', { x: q.x, z: q.z, r: 2.4, T: 1.2, type: 'fire' }); h.circ(q.x, q.z, 2.4, 1.2, 1); yield .25; } }],
  diana: [6.5, function* (g, b, h) { const e = h.pt(h.D * .95, R() * TAU); h.line(e.x, e.z, angTo(e, g.p), 32, 1.5, 1.15, 1); yield .1; }],
  janus: [7, function* (g, b, h) { for (const q of [h.rnd(3), h.rnd(3)]) { g.ev('blink', { x: q.x, z: q.z, x2: q.x, z2: q.z, big: 1 }); yield .5; h.fan(q.x, q.z, angTo(q, g.p), 3, .3, 9, .8); } }],
  mars: [6.5, function* (g, b, h) { const a = R() * TAU; for (let k = -1; k <= 1; k++) h.circ(g.p.x + S(a) * k * 4, g.p.z + C(a) * k * 4, 1.9, 1.15, 1, { sky: 1 }); yield .1; }],
  saturn: [8, function* (g, b, h) { const a = R() * TAU; h.line(h.c.x, h.c.z, a, h.D, 1.6, 1.3, .7, { dur: 3.2, tick: .35, rotV: R.chance(.5) ? .5 : -.5, beam: 1 }); yield .1; }],
};
// poskladá fázy: unikátne útoky na striedačku so spoločnými, posledný unikátny príde až v poslednej fáze
export function mixPh(id, ph) {
  const N = SIGF[id].length, n = ph.length;
  return ph.map((l, k) => { const u = k === n - 1 ? [N - 1, 2, 0, 1] : [[0, 1], [2, 0, 1], [3, 1, 2]][k].filter(i => i < N), o = []; for (let i = 0; i < Math.max(u.length, l.length); i++) { if (u[i] != null) o.push([id + u[i], {}]); if (l[i]) o.push(l[i]); } return o; });
}
