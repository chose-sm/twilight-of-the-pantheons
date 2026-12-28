// created by Samuel 26.12.2026
// edited by Samuel 27.12.2026
// ===== Mapa: malá v rohu a veľká cez TAB =====
// Zem sa raz predkreslí do plátna (hladké obrysy miestností), hmla je mäkká maska 1 px na políčko; každú snímku sa len
// otočí a posunie hotový obraz a pridajú sa značky z predkreslených obrázkov, takže sa nič neprideľuje.
import { markOf } from './ulohy.js'; import { CELL } from './level.js'; import { ZONES, ACTS, BOSSES } from './data.js'; import { Tr, LANG } from './jazyk.js'; import { clamp, hyp } from './util.js';
import { Navigacia } from './navigacia.js'; import { OstrovMapa } from './mapa_hlavna.js'; import { Okno } from './mapa_svet.js';

const RT = Math.SQRT1_2, TAU = Math.PI * 2;
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const rgb = (n, k = 1, a = 1) => `rgba(${Math.min(255, (n >> 16 & 255) * k) | 0},${Math.min(255, (n >> 8 & 255) * k) | 0},${Math.min(255, (n & 255) * k) | 0},${a})`;
const mix = (a, b, t) => { let o = 0; for (let s = 16; s >= 0; s -= 8) o |= ((a >> s & 255) * (1 - t) + (b >> s & 255) * t) << s; return o; };

// obrysy poľa (pochodujúce štvorce nad stredmi políčok) a ich vyhladenie
export function contour(L, is, smooth) {
  const w = L.w, h = L.h, W = w + 2, adj = new Map(), pt = new Map();
  const at = (i, j) => i >= 0 && j >= 0 && i < w && j < h && is(j * w + i) ? 1 : 0;
  const edge = (i, j, v) => { const id = ((j + 1) * W + i + 1) * 2 + v; if (!pt.has(id)) pt.set(id, v ? [i + .5, j + 1] : [i + 1, j + .5]); return id; };
  const link = (a, b) => { (adj.get(a) || adj.set(a, []).get(a)).push(b); (adj.get(b) || adj.set(b, []).get(b)).push(a); };
  const SEG = [0, 'LT', 'TR', 'LR', 'RB', 'LTRB', 'TB', 'LB', 'BL', 'TB', 'TRBL', 'RB', 'LR', 'TR', 'LT', 0];
  for (let j = -1; j < h; j++) for (let i = -1; i < w; i++) {
    const s = SEG[at(i, j) | at(i + 1, j) << 1 | at(i + 1, j + 1) << 2 | at(i, j + 1) << 3]; if (!s) continue;
    const E = (c) => c === 'T' ? edge(i, j, 0) : c === 'B' ? edge(i, j + 1, 0) : c === 'L' ? edge(i, j, 1) : edge(i + 1, j, 1);
    for (let k = 0; k < s.length; k += 2) link(E(s[k]), E(s[k + 1]));
  }
  const path = new Path2D(), done = new Set();
  for (const first of adj.keys()) {
    if (done.has(first)) continue; let q = [], c = first, prev = -1;
    while (c !== undefined && !done.has(c)) { done.add(c); q.push(pt.get(c)); const n = adj.get(c), nx = n[0] !== prev && !done.has(n[0]) ? n[0] : n[1]; prev = c; c = nx; }
    const m = q.length; if (m < 3) continue;
    for (let p = 0; p < smooth; p++) q = q.map((v, i) => { const a = q[(i + m - 1) % m], b = q[(i + 1) % m]; return [(a[0] + 2 * v[0] + b[0]) / 4, (a[1] + 2 * v[1] + b[1]) / 4]; });
    path.moveTo((q[0][0] + q[m - 1][0]) / 2, (q[0][1] + q[m - 1][1]) / 2);
    for (let i = 0; i < m; i++) { const a = q[i], b = q[(i + 1) % m]; path.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
    path.closePath();
  }
  return path;
}

// značky stromov, stĺpov a ostatných prekážok
const PROP = [[/palm|tree|olive|cypress|reed|coral|mushroom/, 'tree'], [/torch|brazier/, 'fire'], [/col|pillar|obelisk|st(\.|$)|banner|anchor|hourglass|gate/, 'post'], [/crystal|rock|skull|drums|rubble/, 'rock'], [/well|jars|urn|amphora|ashman/, 'round']];
export function props(x, L, lw, floor) {
  x.lineWidth = lw;
  for (const p of L.props) {
    if (p.type.startsWith('vn.none')) continue; const t = (PROP.find(q => q[0].test(p.type.replace(/^vn\./, ''))) || [0, 'box'])[1], a = p.x / CELL, b = p.z / CELL;
    x.beginPath(); x.strokeStyle = 'rgba(20,12,6,.75)';
    if (t === 'tree') { x.fillStyle = 'rgba(96,128,64,.9)'; for (let k = 0; k < 5; k++) { const q = k / 5 * TAU + p.x; x.moveTo(a + Math.cos(q) * .2 + .24, b + Math.sin(q) * .2); x.arc(a + Math.cos(q) * .2, b + Math.sin(q) * .2, .24, 0, TAU); } x.fill(); continue; }
    if (t === 'fire') { x.fillStyle = '#ffa640'; x.arc(a, b, .2, 0, TAU); }
    else if (t === 'post') { x.fillStyle = rgb(floor, 1.55); x.arc(a, b, .34, 0, TAU); x.moveTo(a + .12, b); x.arc(a, b, .12, 0, TAU); }
    else if (t === 'rock') { x.fillStyle = rgb(floor, .6); x.moveTo(a - .4, b + .1); x.lineTo(a - .05, b - .38); x.lineTo(a + .4, b - .05); x.lineTo(a + .15, b + .34); x.closePath(); }
    else if (t === 'round') { x.fillStyle = rgb(floor, .66); x.arc(a, b, .3, 0, TAU); }
    else { x.fillStyle = rgb(floor, .66); x.rect(a - .34, b - .34, .68, .68); }
    x.fill(); x.stroke();
  }
}

// ---------- značky (jednotky −1..1) ----------
const P = (x, pts) => { x.beginPath(); for (let i = 0; i < pts.length; i += 2) x[i ? 'lineTo' : 'moveTo'](pts[i], pts[i + 1]); x.closePath(); };
const FS = (x, c) => { x.fillStyle = c; x.stroke(); x.fill(); };
const gate = (c, c2) => (x) => { x.beginPath(); x.moveTo(-.68, .72); x.lineTo(-.68, -.12); x.arc(0, -.12, .68, Math.PI, 0); x.lineTo(.68, .72); x.lineTo(.34, .72); x.lineTo(.34, -.1); x.arc(0, -.1, .34, 0, Math.PI, true); x.lineTo(-.34, .72); x.closePath(); FS(x, c); x.beginPath(); x.ellipse(0, .2, .2, .42, 0, 0, TAU); x.fillStyle = c2; x.fill(); };
const chest = (c, band) => (x) => { x.beginPath(); x.moveTo(-.74, .62); x.lineTo(-.74, -.2); x.quadraticCurveTo(-.7, -.66, 0, -.66); x.quadraticCurveTo(.7, -.66, .74, -.2); x.lineTo(.74, .62); x.closePath(); FS(x, c); x.fillStyle = '#3a2408'; x.fillRect(-.74, -.14, 1.48, .14); x.fillStyle = band; x.fillRect(-.15, -.2, .3, .36); };
const dot = (c, r) => (x) => { x.beginPath(); x.arc(0, 0, r, 0, TAU); FS(x, c); x.beginPath(); x.arc(-r * .25, -r * .3, r * .3, 0, TAU); x.fillStyle = '#ffffff66'; x.fill(); };
// bodka s tenkým tmavým lemom, aby sa v húfe nezliali
const pip = (c) => (x) => { x.beginPath(); x.arc(0, 0, 1, 0, TAU); x.fillStyle = 'rgba(8,4,2,.92)'; x.fill(); x.beginPath(); x.arc(0, 0, .64, 0, TAU); x.fillStyle = c; x.fill(); };
const ICO = {
  wp: gate('#6ad0ff', '#d8f4ff'), portal: (x) => { x.beginPath(); x.ellipse(0, 0, .6, .8, 0, 0, TAU); FS(x, '#3a8ae0'); x.beginPath(); x.ellipse(0, 0, .34, .5, 0, 0, TAU); x.fillStyle = '#c8ecff'; x.fill(); },
  exit: (x) => { gate('#ffd060', '#fff4c0')(x); P(x, [0, -1, .14, -.72, .42, -.66, .14, -.56, 0, -.3, -.14, -.56, -.42, -.66, -.14, -.72]); FS(x, '#fff6d8'); },
  seal: (x) => { P(x, [-.62, -.82, .62, -.82, .16, 0, .62, .82, -.62, .82, -.16, 0]); FS(x, '#ffb030'); x.fillStyle = '#5a2c00'; P(x, [-.3, -.6, .3, -.6, 0, -.1]); x.fill(); P(x, [0, .2, .3, .64, -.3, .64]); x.fill(); },
  chest: chest('#e8c060', '#fff0b0'), gold: chest('#ffd23a', '#fff8d0'), cursed: chest('#b070e0', '#f0d8ff'),
  stash: (x) => { chest('#c8a070', '#ffe6b0')(x); x.fillStyle = '#3a2408'; x.fillRect(-.52, -.62, .14, 1.24); x.fillRect(.38, -.62, .14, 1.24); },
  shrine: (x) => { P(x, [-.7, .8, .7, .8, .5, .5, .26, .5, .26, .16, .56, .04, -.56, .04, -.26, .16, -.26, .5, -.5, .5]); FS(x, '#e8d0b0'); x.beginPath(); x.moveTo(0, -.92); x.quadraticCurveTo(.56, -.3, .24, -.08); x.quadraticCurveTo(0, .06, -.24, -.08); x.quadraticCurveTo(-.56, -.3, 0, -.92); FS(x, '#ff7040'); },
  relic: (x) => { P(x, [0, -.86, .72, -.2, 0, .86, -.72, -.2]); FS(x, '#50ffd0'); x.fillStyle = '#d8fff4'; P(x, [0, -.86, .28, -.2, 0, .86, -.28, -.2]); x.fill(); },
  shop: (x) => { x.beginPath(); x.moveTo(-.24, -.4); x.bezierCurveTo(-1.1, .2, -.9, .84, 0, .84); x.bezierCurveTo(.9, .84, 1.1, .2, .24, -.4); x.closePath(); FS(x, '#90ff90'); P(x, [-.24, -.42, -.46, -.82, 0, -.68, .46, -.82, .24, -.42]); FS(x, '#90ff90'); x.beginPath(); x.arc(0, .26, .24, 0, TAU); x.fillStyle = '#1c5a20'; x.fill(); },
  smith: (x) => { P(x, [-.92, -.34, -.42, -.46, .8, -.46, .8, -.16, .32, -.02, .22, .34, .58, .48, .58, .76, -.46, .76, -.46, .48, -.12, .34, -.22, -.02, -.6, -.06]); FS(x, '#90ff90'); },
  knaz: (x) => { x.beginPath(); x.ellipse(0, -.42, .34, .46, 0, 0, TAU); x.moveTo(-.12, 0); x.rect(-.62, -.02, 1.24, .3); x.rect(-.15, 0, .3, .94); x.lineWidth = .46; x.strokeStyle = 'rgba(8,4,2,.92)'; x.stroke(); x.beginPath(); x.ellipse(0, -.42, .34, .46, 0, 0, TAU); x.lineWidth = .24; x.strokeStyle = '#ffe07a'; x.stroke(); x.fillStyle = '#ffe07a'; x.fillRect(-.62, -.02, 1.24, .3); x.fillRect(-.15, -.02, .3, .96); },
  uloha: (x) => { x.beginPath(); x.arc(0, 0, .82, 0, TAU); FS(x, '#90ff90'); x.fillStyle = '#10400f'; x.fillRect(-.13, -.54, .26, .68); x.fillRect(-.13, .28, .26, .26); },
  hotova: (x) => { x.beginPath(); x.arc(0, 0, .82, 0, TAU); FS(x, '#90ff90'); x.beginPath(); x.arc(0, -.2, .26, Math.PI, Math.PI * .5 + TAU); x.lineTo(0, .2); x.lineWidth = .24; x.strokeStyle = '#10400f'; x.stroke(); x.fillStyle = '#10400f'; x.fillRect(-.13, .34, .26, .24); },
  boss: (x) => { x.beginPath(); x.arc(0, -.14, .72, Math.PI * .8, Math.PI * .2); x.lineTo(.4, .44); x.lineTo(.4, .8); x.lineTo(-.4, .8); x.lineTo(-.4, .44); x.closePath(); FS(x, '#ff6090'); x.fillStyle = '#2a0410'; for (const s of [-1, 1]) { x.beginPath(); x.arc(s * .3, -.08, .2, 0, TAU); x.fill(); } P(x, [0, .12, .12, .34, -.12, .34]); x.fill(); x.fillRect(-.14, .52, .07, .28); x.fillRect(.07, .52, .07, .28); },
  mob: pip('#ff4a3a'), elite: (x) => { P(x, [0, -.86, .86, 0, 0, .86, -.86, 0]); FS(x, '#ffd040'); }, bmob: dot('#ff40a0', .9),  ally: pip('#4cf0a0'),
  // hrot kvapky mieri hore = smer pohľadu
  cil: (x) => { x.shadowColor = '#ffd060'; x.shadowBlur = x.canvas.width * .2; P(x, [0, -.98, .27, -.27, .98, 0, .27, .27, 0, .98, -.27, .27, -.98, 0, -.27, -.27]); FS(x, '#ffd45a'); x.shadowBlur = 0; x.beginPath(); x.arc(0, 0, .2, 0, TAU); x.fillStyle = '#fff6d0'; x.fill(); },
  quest: (x) => { x.beginPath(); x.arc(0, 0, .82, 0, TAU); FS(x, '#f0b030'); x.fillStyle = '#3a2000'; x.fillRect(-.14, -.56, .28, .68); x.fillRect(-.14, .28, .28, .28); },
  side: (x) => { x.beginPath(); x.arc(0, 0, .72, 0, TAU); FS(x, '#cfd8e4'); x.fillStyle = '#202c3c'; x.fillRect(-.13, -.48, .26, .58); x.fillRect(-.13, .24, .26, .25); },
  lock: (x) => { x.beginPath(); x.arc(0, -.24, .42, Math.PI, 0); x.lineTo(.42, .1); x.lineTo(.2, .1); x.lineTo(.2, -.24); x.arc(0, -.24, .2, 0, Math.PI, true); x.lineTo(-.2, .1); x.lineTo(-.42, .1); x.closePath(); FS(x, '#c8b080'); P(x, [-.68, 0, .68, 0, .68, .82, -.68, .82]); FS(x, '#e0563a'); x.fillStyle = '#2a0c04'; x.fillRect(-.1, .22, .2, .34); },
  open: gate('#8fe08a', '#eaffdc'),
  me: (x) => { x.beginPath(); x.moveTo(0, -.95); x.bezierCurveTo(.16, -.55, .56, -.18, .56, .22); x.arc(0, .22, .56, 0, Math.PI); x.bezierCurveTo(-.56, -.18, -.16, -.55, 0, -.95); x.closePath(); x.shadowColor = '#7fd8ff'; x.shadowBlur = x.canvas.width * .22; x.fillStyle = '#fff'; x.fill(); x.shadowBlur = 0; x.stroke(); const g = x.createLinearGradient(0, -.9, 0, .8); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#9fd8f0'); x.fillStyle = g; x.fill(); },
};
// veľkosť značky v CSS px na malej mape
const SIZE = { wp: 17, portal: 17, exit: 19, seal: 15, chest: 13, gold: 14, cursed: 14, stash: 14, shrine: 15, relic: 14, shop: 15, smith: 16, knaz: 18, uloha: 15, hotova: 15, cil: 19, quest: 15, side: 13, lock: 16, open: 16, boss: 18, mob: 8, elite: 12, bmob: 14, ally: 8, me: 27 };
const LEGEND = [['me', 'Hrdina'], ['wp', 'Brána svetov'], ['exit', 'Portál ďalej'], ['seal', 'Pečať času'], ['boss', 'Boss'], ['chest', 'Truhlica'], ['cursed', 'Prekliata truhlica'], ['shrine', 'Oltár'], ['relic', 'Relikvia zabudnutých'], ['shop', 'Obchod'], ['smith', 'Kováčska dielňa'], ['knaz', 'Kňažka'], ['uloha', 'Človek s úlohou'], ['hotova', 'Čaká na teba'], ['stash', 'Truhlica na predmety'], ['elite', 'Elitný nepriateľ'], ['mob', 'Nepriateľ'], ['ally', 'Spojenec'], ['cil', 'Cieľ cesty'], ['quest', 'Úloha'], ['lock', 'Zatvorená brána']];
const LI = Object.fromEntries(LEGEND.map((q, i) => [q[0], i]));
// človek bez úlohy na mape značku nemá
const clovek = (u, g) => { const t = g.time; if (u._mk === undefined || Math.abs(t - u._mt) > .4) { const m = markOf(g, u.q); u._mt = t; u._mk = m === '!' ? 'uloha' : m === '?' ? 'hotova' : null; } return u._mk; };
const kindOf = (u, g) => u.kind === 'npc' ? u.role === 'smith' ? 'smith' : u.role === 'shop' ? 'shop' : u.role === 'ulohy' ? clovek(u, g) : 'knaz' : u.kind === 'chest' ? u.gold ? 'gold' : u.cursed ? 'cursed' : 'chest' : u.kind;
const NAMED = { wp: 1, portal: 1, exit: 1, seal: 1, relic: 1, shrine: 1, shop: 1, smith: 1, knaz: 1, stash: 1, gold: 1, cursed: 1 };

export class Mapa {
  constructor(ui) {
    this.nav = new Navigacia(); this.tl = 0; this.ost = new OstrovMapa(this); this.okno = new Okno(ui);
    this.ui = ui; this.L = null; this.zoom = 1; this.layer = [null, null]; this.sp = {}; this.names = new Map(); this.rect = new Float32Array(160); this.nr = 0;
    addEventListener('wheel', (e) => { if (ui.big && ui.app.g && e.target && e.target.id === 'gl') { e.stopImmediatePropagation(); if (ui.app.g.w.open) return this.ost.wheel(e); this.zoom = clamp(this.zoom - Math.sign(e.deltaY) * .12, .6, 2); } }, { capture: true, passive: true });
  }
  // ---------- predkreslenie ----------
  level(L) {
    this.L = L; this.layer[0] = this.layer[1] = null; this.names.clear();
    this.seen = new Uint8Array(L.w * L.h); this.mask = canvas(L.w, L.h); this.mx = this.mask.getContext('2d'); this.mi = this.mx.createImageData(L.w, L.h);
    for (let i = 3; i < this.mi.data.length; i += 4) this.mi.data[i - 1] = this.mi.data[i - 2] = this.mi.data[i - 3] = 0;
    this.walk = null; this.fog();
  }
  // nové preskúmané políčka: prepočíta masku a prekreslí len zmenený výrez
  fog() {
    const L = this.L, g = this.ui.g, w = L.w, h = L.h, town = g.w.town, S = this.seen; let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let k = 0; k < S.length; k++) { const v = town ? 1 : L.seen[k]; if (v !== S[k]) { S[k] = v; const i = k % w, j = (k - i) / w; if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; } }
    if (x1 < 0) return; x0 = Math.max(0, x0 - 2); y0 = Math.max(0, y0 - 2); x1 = Math.min(w - 1, x1 + 2); y1 = Math.min(h - 1, y1 + 2);
    const D = this.mi.data;
    for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) {
      let s = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const p = i + a, q = j + b; if (p >= 0 && q >= 0 && p < w && q < h) s += S[q * w + p] * (a ? 1 : 2) * (b ? 1 : 2); }
      D[(j * w + i) * 4 + 3] = town ? 255 : Math.min(255, s * 22);
    }
    this.mx.putImageData(this.mi, 0, 0, x0, y0, x1 - x0 + 1, y1 - y0 + 1);
    for (const l of this.layer) if (l) this.reveal(l, x0 - 1, y0 - 1, x1 - x0 + 3, y1 - y0 + 3);
  }
  reveal(l, x0, y0, w, h) {
    const x = l.x, L = this.L; x.save(); x.setTransform(l.R, 0, 0, l.R, 0, 0); x.beginPath(); x.rect(x0, y0, w, h); x.clip(); x.clearRect(x0, y0, w, h); x.drawImage(l.full, 0, 0, L.w, L.h); x.globalCompositeOperation = 'destination-in'; x.imageSmoothingQuality = 'high'; x.drawImage(this.mask, 0, 0, L.w, L.h); x.restore();
  }
  // vrstva: S = CSS px na políčko, na ktoré sa ladia hrúbky čiar; R = pixely plátna na políčko
  build(big, S, dpr) {
    const L = this.L, g = this.ui.g, q = this.ui.app.opt.q, w = g.w, th = L.th || (w.town ? ACTS[w.act].th : ZONES[w.z].th), look = th.look || {};
    const R = clamp(Math.round(S * dpr * (q ? 1.5 : 1.1)), 4, Math.floor((q > 1 ? 2800 : q ? 2200 : 1700) / Math.max(L.w, L.h))), px = 1 / S;
    const full = canvas(L.w * R, L.h * R), shown = canvas(L.w * R, L.h * R), x = full.getContext('2d'); x.setTransform(R, 0, 0, R, 0, 0); x.lineJoin = x.lineCap = 'round';
    const walk = this.walk || (this.walk = contour(L, (k) => L.flag[k] > 0, 6)), floor = big ? mix(mix(th.fc || 0xa8967a, 0x4a3a2c, .62), 0x2c3a52, .22) : mix(th.fc || 0xa8967a, 0x6a5438, .52), al = big ? .44 : .93;
    const under = th.under === 'water' ? mix(th.uc[0], th.uc[1], .6) : th.under === 'lava' ? 0xd85a10 : look.mode === 'beach' ? 0x2a7a8a : 0;
    if (under) { for (let i = 4; i; i--) { x.lineWidth = i * 1.5; x.strokeStyle = rgb(under, 1, big ? .09 : .13); x.stroke(walk); } }
    x.lineWidth = Math.max(9 * px, 1.1); x.strokeStyle = 'rgba(0,0,0,.45)'; x.stroke(walk); if (big) for (let i = 3; i; i--) { x.lineWidth = 1.1 + i * .7; x.strokeStyle = 'rgba(6,3,1,.2)'; x.stroke(walk); }
    if (big) { x.globalCompositeOperation = 'destination-out'; x.fill(walk, 'evenodd'); x.globalCompositeOperation = 'source-over'; } // tieň okolo múrov nesmie stmaviť vnútro
    x.fillStyle = rgb(floor, 1, al); x.fill(walk, 'evenodd');
    x.save(); x.clip(walk, 'evenodd');
    // pergamen: svetlé a tmavé fľaky
    let sd = (L.seed >>> 0) % 2147483646 + 1; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    for (let k = 0; k < L.w * L.h / 9; k++) { const a = rnd() * L.w, b = rnd() * L.h, r = .3 + rnd() * rnd() * 2.2; x.fillStyle = rnd() < .5 ? 'rgba(255,232,180,.05)' : 'rgba(40,22,6,.075)'; x.beginPath(); x.ellipse(a, b, r, r * (.5 + rnd() * .5), rnd() * 3, 0, TAU); x.fill(); }
    // mosty (chodby) tmavšie, pódiá svetlejšie
    for (let k = 0; k < L.flag.length; k++) if (L.flag[k] && L.kind[k] === 2) { x.fillStyle = 'rgba(30,18,8,.14)'; x.fillRect(k % L.w, (k / L.w) | 0, 1.02, 1.02); }
    const dais = contour(L, (k) => L.flag[k] > 0 && L.kind[k] === 3, 1); x.fillStyle = 'rgba(255,230,176,.17)'; x.fill(dais, 'evenodd');
    x.strokeStyle = 'rgba(0,0,0,.14)'; x.lineWidth = 2.6; x.stroke(walk); x.lineWidth = 1.4; x.stroke(walk);
    // výškové hrany: tmavá čiara a svetlý okraj na vyššej strane
    const low = new Path2D(), high = new Path2D(), o = Math.max(1.6 * px, .17);
    for (let k = 0; k < L.flag.length; k++) {
      if (!L.flag[k]) continue; const i = k % L.w, j = (k - i) / L.w;
      for (let v = 0; v < 2; v++) {
        const n = k + (v ? L.w : 1); if (!L.flag[n]) continue; const mx2 = (L.cx(k) + L.cx(n)) / 2, mz = (L.cz(k) + L.cz(n)) / 2, d = L.hAtI(n, mx2, mz) - L.hAtI(k, mx2, mz); if (Math.abs(d) < .6) continue;
        const s = d > 0 ? o : -o; if (v) { low.moveTo(i, j + 1); low.lineTo(i + 1, j + 1); high.moveTo(i, j + 1 + s); high.lineTo(i + 1, j + 1 + s); } else { low.moveTo(i + 1, j); low.lineTo(i + 1, j + 1); high.moveTo(i + 1 + s, j); high.lineTo(i + 1 + s, j + 1); }
      }
    }
    x.lineWidth = Math.max(2.2 * px, .24); x.strokeStyle = 'rgba(28,16,6,.85)'; x.stroke(low); x.lineWidth = Math.max(1.1 * px, .12); x.strokeStyle = 'rgba(255,236,190,.6)'; x.stroke(high);
    // schody: stupne naprieč smeru stúpania
    const st = new Path2D();
    for (let k = 0; k < L.flag.length; k++) { if (!L.flag[k] || L.kind[k] !== 1) continue; const i = k % L.w, j = (k - i) / L.w, alongX = Math.abs(L.gx[k]) >= Math.abs(L.gz[k]); for (const t of [.2, .53, .86]) { if (alongX) { st.moveTo(i + t, j); st.lineTo(i + t, j + 1); } else { st.moveTo(i, j + t); st.lineTo(i + 1, j + t); } } }
    x.lineCap = 'butt'; x.lineWidth = Math.max(1.1 * px, .12); x.strokeStyle = 'rgba(30,18,6,.7)'; x.stroke(st); x.lineCap = 'round';
    x.restore();
    props(x, L, Math.max(1 * px, .08), floor);
    // dvojitá stena: tmavý podklad, svetlá čiara, tmavá medzera, tenká svetlá čiara zvnútra
    const W = Math.max((big ? 6.2 : 4.6) * px, big ? .66 : .9);
    x.lineWidth = W * 1.45; x.strokeStyle = 'rgba(14,8,3,.92)'; x.stroke(walk);
    x.lineWidth = W; x.strokeStyle = big ? '#fbe6b0' : '#d9bd84'; x.stroke(walk);
    x.lineWidth = W * .46; x.strokeStyle = '#2a1c0e'; x.stroke(walk);
    const l = { full, shown, x: shown.getContext('2d'), R, S, dpr, q, rooms: new Map() }; this.reveal(l, 0, 0, L.w, L.h); return l;
  }
  sprite(name, px) {
    const k = name + px; let c = this.sp[k]; if (c) return c;
    c = this.sp[k] = canvas(px, px); const x = c.getContext('2d'); x.setTransform(px * .4, 0, 0, px * .4, px / 2, px / 2); x.lineJoin = 'round'; x.lineWidth = .3; x.strokeStyle = 'rgba(8,4,2,.92)'; ICO[name](x); return c;
  }
  text(str, size, color) {
    const k = str + size + color; let c = this.names.get(k); if (c) return c;
    const f = `600 ${size}px ${getComputedStyle(document.documentElement).getPropertyValue('--serif') || 'serif'}`, m = canvas(1, 1).getContext('2d'); m.font = f;
    c = canvas(Math.ceil(m.measureText(str).width + size), Math.ceil(size * 1.6)); const x = c.getContext('2d'); x.font = f; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = size * .28; x.strokeStyle = 'rgba(6,3,1,.9)'; x.strokeText(str, c.width / 2, c.height / 2); x.fillStyle = color; x.fillText(str, c.width / 2, c.height / 2); this.names.set(k, c); return c;
  }
  // len to, čo v tejto zóne alebo meste naozaj je (bitová maska nad LEGEND)
  present() {
    const g = this.ui.g, U = g.uses, M = g.mobs; let m = 1 | (g.allies.length ? 1 << LI.ally : 0);
    for (let i = 0; i < U.length; i++) { const u = U[i]; if (!u.used || u.kind === 'wp') { const q = LI[kindOf(u, g)]; if (q != null) m |= 1 << q; } }
    if (!g.w.town) { if (g.L.boss && !g.hero.done.includes(g.w.z)) m |= 1 << LI.boss; for (let i = 0; i < M.length; i++) if (M[i].hp > 0 && !M[i].boss && M[i].def !== 'urn') m |= 1 << (M[i].el ? LI.elite : LI.mob); }
    if (this.nav.goal && !g.w.town) m |= 1 << LI.cil; return m;
  }
  legend(dpr, fs) {
    const has = this.present(); if (this.lgM === has && this.lgF === fs && this.lgL === LANG) return this.lg; this.lgM = has; this.lgF = fs; this.lgL = LANG;
    const list = LEGEND.filter((q, i) => has & 1 << i), n = list.length, row = Math.round(fs * 1.55), ic = Math.round(fs * 1.35), rows = list.map(([i, s]) => [this.sprite(i, i === 'mob' || i === 'ally' ? Math.round(fs * .75) : ic), this.text(Tr(s), fs, '#f4e2b4')]);
    const c = this.lg = canvas(Math.ceil(Math.max(...rows.map(r => r[1].width)) + ic + 14 * dpr), Math.ceil(n * row + 12 * dpr)), x = c.getContext('2d'); x.fillStyle = 'rgba(12,9,6,.72)'; x.fillRect(0, 0, c.width, c.height); x.strokeStyle = 'rgba(168,124,68,.8)'; x.lineWidth = dpr; x.strokeRect(dpr / 2, dpr / 2, c.width - dpr, c.height - dpr);
    rows.forEach(([sp, t], i) => { const y = 6 * dpr + i * row + row / 2; x.drawImage(sp, 6 * dpr + (ic - sp.width) / 2, y - sp.height / 2); x.drawImage(t, ic + 8 * dpr, y - t.height / 2); }); return c;
  }
  // ---------- snímka ----------
  draw() {
    const g = this.ui.g, L = g.L; if (L !== this.L) this.level(L);
    // cesta k cieľu (každú snímku, hľadanie má svoj strop); keď je vypnutá, nič sa nehľadá ani nekreslí
    const t = performance.now(), dt = this.tl ? Math.min(.1, (t - this.tl) / 1000) : .016; this.tl = t; this.now = t / 1000; if (this.ui.app.opt.hint !== 0) this.nav.update(g, dt); else if (this.nav.L) this.nav.reset(null);
    this.why(g, t);
    const mini = this.mm || (this.mm = document.getElementById('mini')), big = this.bm || (this.bm = document.getElementById('bigmap')), box = this.box || (this.box = document.getElementById('mapbox'));
    const on = !!this.ui.big; if (this.on !== on) { this.on = on; big.style.display = on ? 'block' : 'none'; box.style.visibility = on ? 'hidden' : ''; }
    const dpr = Math.min(3, window.devicePixelRatio || 1); this.okno.frame(dpr); const isle = !!g.w.open; this.ost.tab(on && isle, big);
    if (isle) { if (on) this.ost.big(big, dpr); else this.ost.mini(mini, dpr); }
    else if (on) this.render(big, 1, clamp(innerHeight / 120, 5, 10), innerWidth, innerHeight, dpr); else this.render(mini, 0, 3.7, mini.clientWidth || 228, mini.clientHeight || 228, dpr);
  }
  render(cv, n, S, cw, ch, dpr) {
    const g = this.ui.g, L = this.L, W = Math.round(cw * dpr), H = Math.round(ch * dpr); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    let l = this.layer[n]; if (!l || l.dpr !== dpr || l.q !== this.ui.app.opt.q || Math.abs(l.S - S) > .5) l = this.layer[n] = this.build(n, S, dpr);
    const x = this.cx = cv.getContext('2d'), s = S * (n ? this.zoom : 1) * dpr, c = s * RT, px = g.p.x / CELL, pz = g.p.z / CELL;
    this.s = s; this.ox = W / 2; this.oy = H / 2; this.px = px; this.pz = pz; this.W = W; this.H = H;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H); x.setTransform(c, c, -c, c, W / 2 - c * (px - pz), H / 2 - c * (px + pz)); x.drawImage(l.shown, 0, 0, L.w, L.h); x.setTransform(1, 0, 0, 1, 0, 0);
    const k = dpr * (n ? clamp(ch / 1080 * 1.45, 1.1, 2) : 1), dk = n ? dpr * clamp(ch / 1080 * 1.3, 1, 1.8) : dpr, town = g.w.town, U = g.uses; this.nr = 0; this.fs = Math.round(clamp(ch / 1080 * 15, 12.5, 22) * dpr);
    // veľká mapa: zvýraznená miestnosť s hrdinom (len už odkrytá časť) a tmavý závoj pod mapou
    if (n) { const i = L.i(g.p.x, g.p.z), id = i < 0 ? -1 : L.room[i]; if (id >= 0) { let p = l.rooms.get(id); if (!p) l.rooms.set(id, p = contour(L, (q) => L.flag[q] > 0 && L.room[q] === id, 6)); x.globalCompositeOperation = 'source-atop'; x.setTransform(c, c, -c, c, W / 2 - c * (px - pz), H / 2 - c * (px + pz)); x.fillStyle = 'rgba(255,226,150,.17)'; x.fill(p, 'evenodd'); x.setTransform(1, 0, 0, 1, 0, 0); } x.globalCompositeOperation = 'destination-over'; x.fillStyle = 'rgba(8,5,3,.36)'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'destination-out'; const r = H * .24, h = x.createRadialGradient(W / 2, H / 2, r * .25, W / 2, H / 2, r); h.addColorStop(0, 'rgba(0,0,0,.6)'); h.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = h; x.fillRect(W / 2 - r, H / 2 - r, r * 2, r * 2); x.globalCompositeOperation = 'source-over'; } // okolo hrdinu je mapa priehľadnejšia, nech vidno boj
    for (let i = 0; i < U.length; i++) { const u = U[i]; if (u.used && u.kind !== 'wp' || !town && !L.seen[L.i(u.x, u.z)]) continue; { const q = kindOf(u, g); if (q) this.mark(q, u.x, u.z, k); } }
    let boss = null; const M = g.mobs; for (let i = 0; i < M.length; i++) { const m = M[i]; if (m.hp <= 0 || m.def === 'urn' || (m.D || 99) >= 26 || !town && !L.seen[L.i(m.x, m.z)]) continue; if (m.boss) boss = m; else if (!m.el) this.mark('mob', m.x, m.z, dk); }
    const A = g.allies; for (let i = 0; i < A.length; i++) this.mark('ally', A[i].x, A[i].z, dk);
    for (let i = 0; i < M.length; i++) { const m = M[i]; if (m.el && !m.boss && m.hp > 0 && (m.D || 99) < 26 && (town || L.seen[L.i(m.x, m.z)])) this.mark('elite', m.x, m.z, k); }
    if (L.boss && L.seen[L.i(L.boss.x, L.boss.z)] && !g.hero.done.includes(g.w.z)) { const at = boss || L.boss; if (boss) this.mark('bmob', at.x, at.z, k * 1.5); this.mark('boss', at.x, at.z, k); }
    if (n) { const r = 16 * k, R = this.rect; R[0] = W / 2 - r; R[1] = H / 2 - r; R[2] = R[3] = r * 2; this.nr = 4; this.labels(k, dpr, boss || L.boss); } // mená sa vyhnú kvapke
    this.route((wx, wz) => { const a = wx / CELL - px, b = wz / CELL - pz; return [W / 2 + (a - b) * c, H / 2 + (a + b) * c]; }, x, dpr * (n ? 1.35 : 1));
    this.goal((wx, wz) => { const a = wx / CELL - px, b = wz / CELL - pz; return [W / 2 + (a - b) * c, H / 2 + (a + b) * c]; }, x, k, dpr, n ? null : Math.min(W, H) / 2 - 13 * dpr, W, H);
    // kvapka: špic ukazuje, kam je hrdina otočený (rot = atan2(dx, dz), mapa je otočená o 45°)
    const me = this.sprite('me', Math.round(SIZE.me * (n ? dpr * clamp(ch / 1080 * 1.35, 1.1, 1.9) : k))), t = 5 * Math.PI / 4 - g.p.rot, cs = Math.cos(t), sn = Math.sin(t); x.setTransform(cs, sn, -sn, cs, W / 2, H / 2); x.drawImage(me, -me.width / 2, -me.height / 2); x.setTransform(1, 0, 0, 1, 0, 0);
    if (n && cw >= 900 && ch >= 560) { const lg = this.legend(dpr, this.fs); x.drawImage(lg, 14 * dpr, Math.round((H - lg.height) / 2)); }
  }
  // zatvorená cesta: pod sledovanou úlohou povie, čo treba urobiť najprv
  why(g, t) {
    if (t - (this.wt || 0) < 250) return; this.wt = t; const n = this.nav, txt = g.w.open && !g.boss && n.has && n.blocked && n.why ? Tr('Cesta je zatvorená. Najprv: {0}', n.why) : '';
    let d = this.wd; if (!d || !d.isConnected) { if (!txt) return; d = this.wd = document.createElement('div'); d.id = 'navwhy'; document.getElementById('hud').append(d); }
    d.hidden = !txt; if (!txt) return; if (d.textContent !== txt) d.textContent = txt; const q = document.getElementById('quest'); d.style.top = (q.offsetTop + q.offsetHeight + 6) + 'px';
  }
  // čiara k cieľu: tmavý lem, zlatá niť a po nej pomaly tečúce iskry smerom k cieľu
  route(P, x, k) {
    const nv = this.nav; if (!nv.has || this.ui.g.boss) return; const q = nv.pts; let [ax, ay] = P(nv.x, nv.z);
    const path = new Path2D(); path.moveTo(ax, ay);
    for (let i = nv.from(); i < nv.n; i++) { const [X, Y] = P(q[i * 2], q[i * 2 + 1]); if (Math.abs(X - ax) + Math.abs(Y - ay) < 3 * k && i < nv.n - 1) continue; path.lineTo(X, Y); ax = X; ay = Y; }
    x.save(); x.lineJoin = x.lineCap = 'round';
    x.strokeStyle = 'rgba(38,20,2,.62)'; x.lineWidth = 5 * k; x.stroke(path);
    x.strokeStyle = 'rgba(238,188,74,.94)'; x.lineWidth = 2.6 * k; x.stroke(path);
    x.setLineDash([1.5 * k, 11 * k]); x.lineDashOffset = -(this.now * 14 * k % (12.5 * k)); x.strokeStyle = '#fff5cc'; x.lineWidth = 2.6 * k; x.stroke(path);
    x.restore();
  }
  // cieľ: hviezdička na mieste, mimo malej mapy na okraji so vzdialenosťou
  goal(P, x, k, dpr, rim, W, H) {
    const G = this.nav.goal; if (!G || this.ui.g.boss) return; let [X, Y] = P(G.x, G.z); const dx = X - W / 2, dy = Y - H / 2, d = hyp(dx, dy), out = rim && d > rim;
    if (out) { X = W / 2 + dx / d * rim; Y = H / 2 + dy / d * rim; }
    const sp = this.sprite('cil', Math.round(SIZE.cil * k * (out ? .85 : 1 + Math.sin(this.now * 3.2) * .09)));
    if (out) { const a = Math.atan2(dy, dx), r = 11 * dpr; x.save(); x.translate(X, Y); x.rotate(a); x.beginPath(); x.moveTo(r + 3 * dpr, 0); x.lineTo(r - 4 * dpr, -5 * dpr); x.lineTo(r - 4 * dpr, 5 * dpr); x.closePath(); x.fillStyle = '#ffd45a'; x.strokeStyle = 'rgba(8,4,2,.92)'; x.lineWidth = 1.6 * dpr; x.stroke(); x.fill(); x.restore(); }
    x.drawImage(sp, X - sp.width / 2, Y - sp.height / 2);
    if (out) { const t = this.text(Tr('{0} m', Math.round(this.dist() / 5) * 5), Math.round(11.5 * dpr), '#ffe6b0'); x.drawImage(t, Math.round(X - dx / d * 24 * dpr - t.width / 2), Math.round(Y - dy / d * 22 * dpr - t.height / 2)); }
  }
  dist() { const n = this.nav, g = this.ui.g; return n.has && !n.blocked ? n.left() : hyp(n.goal.x - g.p.x, n.goal.z - g.p.z); }
  mark(name, wx, wz, k) {
    const a = wx / CELL - this.px, b = wz / CELL - this.pz, c = this.s * RT, X = this.ox + (a - b) * c, Y = this.oy + (a + b) * c, sp = this.sprite(name, Math.round(SIZE[name] * k));
    if (X > -sp.width && Y > -sp.height && X < this.W + sp.width && Y < this.H + sp.height) this.cx.drawImage(sp, Math.round(X - sp.width / 2), Math.round(Y - sp.height / 2));
  }
  // mená dôležitých miest na veľkej mape; prekrývajúce sa vynechá
  labels(k, dpr, at) {
    const g = this.ui.g, L = this.L, U = g.uses, c = this.s * RT, R = this.rect, fs = this.fs;
    const put = (t, wx, wz, off) => {
      const a = wx / CELL - this.px, b = wz / CELL - this.pz, X = this.ox + (a - b) * c - t.width / 2; let Y = this.oy + (a + b) * c + off;
      for (let j = 0, moved = 0; j < this.nr; j += 4) if (X < R[j] + R[j + 2] && X + t.width > R[j] && Y < R[j + 1] + R[j + 3] && Y + t.height * .8 > R[j + 1]) { if (moved++ > 2) return; Y = R[j + 1] + R[j + 3]; j = -4; }
      if (this.nr < R.length) { R[this.nr++] = X; R[this.nr++] = Y; R[this.nr++] = t.width; R[this.nr++] = t.height * .8; } this.cx.drawImage(t, Math.round(X), Math.round(Y));
    };
    for (let i = 0; i < U.length; i++) { const u = U[i], kind = kindOf(u, g); if (!NAMED[kind] || u.used && u.kind !== 'wp' || !g.w.town && !L.seen[L.i(u.x, u.z)]) continue; let e = u._mn; if (!e || e.l !== LANG || e.d !== fs) e = u._mn = { l: LANG, d: fs, t: this.text(Tr(u.label), fs, u.kind === 'npc' ? '#c0f8b8' : '#ffe6b0') }; put(e.t, u.x, u.z, SIZE[kind] * k * .4); }
    if (L.boss && L.seen[L.i(L.boss.x, L.boss.z)] && !g.hero.done.includes(g.w.z)) { if (!this.bt || this.bt.l !== LANG || this.bt.L !== L || this.bt.d !== fs) this.bt = { l: LANG, L, d: fs, t: this.text(Tr(BOSSES[ZONES[g.w.z].boss].name), fs, '#ffb0c8') }; put(this.bt.t, at.x, at.z, SIZE.boss * k * .4); }
  }
}
export { SIZE, LEGEND, LI, kindOf };
