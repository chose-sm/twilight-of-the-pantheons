// created by Samuel 26.12.2026
// edited by Samuel 27.12.2026
// ===== Mapy ostrova: malá v rohu, veľká cez TAB (posun, priblíženie) a tá istá v okne brány svetov =====
import { CELL } from './level.js'; import { Tr } from './jazyk.js'; import { clamp, hyp } from './util.js'; import { SIZE, kindOf } from './mapa.js'; import { Ostrov } from './mapa_ostrov.js';
import * as Ulohy from './ulohy.js';

const RT = Math.SQRT1_2;
export const regAt = (L, x, z) => { let i = L.i(x, z); if (i < 0) return 0; if (L.reg[i] !== 255) return L.reg[i]; for (let r = 1; r < 6; r++) for (const o of [r, -r, r * L.w, -r * L.w]) if (L.reg[i + o] != null && L.reg[i + o] !== 255) return L.reg[i + o]; return 0; };
export const regOpen = (g, z) => z === 0 || g.w.open && g.w.z === z || (g.hero.isl && g.hero.isl.open || []).includes(z) || g.hero.done.includes(z - 1) || g.hero.done.length >= 5;
// brány sveta na ostrove: ktoré sú objavené
export function gates(g) {
  const L = g.L, h = g.hero, out = [];
  for (const u of g.uses) if (u.kind === 'wp') { const z = u.reg ?? regAt(L, u.x, u.z); out.push({ u, z, x: u.x, z2: u.z, known: (h.wps[z] || []).includes(u.wp) }); }
  return out;
}
export const gateName = (L, q) => { const u = q.u, site = (L.sites || []).find(s => hyp(s.x - u.x, s.z2 - u.z) < (s.r || 20) + 6), reg = L.regs[q.z]; return site ? Tr(site.name) : u.label ? Tr(u.label) : reg ? Tr(reg.name) : Tr('Brána svetov'); };
// či je brána či hrádza ešte zatvorená
export function closed(g, p) { const b = g.L.blocks && g.L.blocks[p.id]; return b ? !!b.on : p.kind === 'greatgate' && !g.hero.done.includes(4); }

export class OstrovMapa {
  constructor(mapa) { this.M = mapa; this.ost = null; this.L = null; this.cam = null; this.sel = null; this.hits = []; this.on = false; this.drag = null; this.mx = -1; this.my = -1; }
  ensure(L) {
    if (this.L === L) return this.ost; if (this.ost) this.ost.drop(); this.L = L; this.cam = null; this.sel = null; this.box = null; return this.ost = new Ostrov(L);
  }
  frame(g) { const o = this.ensure(g.L), t = performance.now(); if (t - (this.ft || 0) > 140) { this.ft = t; o.fog(g.L.seen); } return o; }
  // ---------- malá ----------
  mini(cv, dpr) {
    const g = this.M.ui.g, o = this.frame(g), cw = cv.clientWidth || 228, ch = cv.clientHeight || 228, W = Math.round(cw * dpr), H = Math.round(ch * dpr); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const x = cv.getContext('2d'), cam = { px: g.p.x / CELL, pz: g.p.z / CELL, s: 3.7 * dpr, cx: W / 2, cy: H / 2 };
    if (!o.draw(x, cam, W, H, true, 3)) return;
    this.marks(x, cam, W, H, dpr, { mini: true, k: dpr });
  }
  // ---------- pohľad na celý ostrov ----------
  bounds() {
    if (this.box) return this.box; const L = this.L; let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
    for (let j = 0; j < L.h; j += 3) for (let i = 0; i < L.w; i += 3) if (L.reg[j * L.w + i] !== 255) { const u = (i - j) * RT, v = (i + j) * RT; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    if (u1 < u0) { u0 = -L.h * RT; u1 = L.w * RT; v0 = 0; v1 = (L.w + L.h) * RT; }
    return this.box = { u: (u0 + u1) / 2, v: (v0 + v1) / 2, w: u1 - u0 + 14, h: v1 - v0 + 14 };
  }
  // cam.s = bodov plátna na políčko, stred plátna ukazuje políčko (px, pz)
  fit(W, H) { const b = this.bounds(), s = Math.min(W / b.w, H / b.h); return { px: (b.u + b.v) / (2 * RT), pz: (b.v - b.u) / (2 * RT), s, min: s * .85, max: Math.max(14, s * 8) }; }
  cell(cam, W, H, sx, sy) { const c = cam.s * RT, u = (sx - W / 2) / c, v = (sy - H / 2) / c; return [cam.px + (u + v) / 2, cam.pz + (v - u) / 2]; }
  zoom(cam, W, H, f, sx = W / 2, sy = H / 2) {
    const a = this.cell(cam, W, H, sx, sy); cam.s = clamp(cam.s * f, cam.min, cam.max); const b = this.cell(cam, W, H, sx, sy); cam.px += a[0] - b[0]; cam.pz += a[1] - b[1]; this.limit(cam);
  }
  pan(cam, dx, dy) { const c = cam.s * RT, u = dx / c, v = dy / c; cam.px -= (u + v) / 2; cam.pz -= (v - u) / 2; this.limit(cam); }
  limit(cam) { cam.px = clamp(cam.px, 0, this.L.w); cam.pz = clamp(cam.pz, 0, this.L.h); }
  // myš a koliesko nad plátnom; click(hit) dostane bránu pod kurzorom (alebo null)
  bind(cv, get, click) {
    const pos = (e) => { const r = cv.getBoundingClientRect(), k = cv.width / (r.width || 1); return [(e.clientX - r.left) * k, (e.clientY - r.top) * k, k]; };
    cv.addEventListener('mousedown', (e) => { if (e.button !== 0) return; e.stopPropagation(); e.preventDefault(); const [x, y] = pos(e); this.drag = { x, y, moved: 0 }; });
    cv.addEventListener('mousemove', (e) => { const [x, y] = pos(e); this.mx = x; this.my = y; const d = this.drag, c = get(); if (d && c) { if (!(e.buttons & 1)) { this.drag = null; return; } d.moved += Math.abs(x - d.x) + Math.abs(y - d.y); this.pan(c, x - d.x, y - d.y); d.x = x; d.y = y; } cv.style.cursor = d && d.moved > 6 ? 'grabbing' : this.pick(x, y) ? 'pointer' : 'grab'; });
    cv.addEventListener('mouseup', (e) => { const d = this.drag; this.drag = null; if (d && d.moved < 7) { const [x, y] = pos(e); click(this.pick(x, y)); } });
    cv.addEventListener('mouseleave', () => { this.drag = null; this.mx = -1; });
    cv.addEventListener('wheel', (e) => { const c = get(); if (!c) return; e.preventDefault(); e.stopPropagation(); const [x, y] = pos(e); this.zoom(c, cv.width, cv.height, Math.exp(-Math.sign(e.deltaY) * .22), x, y); }, { passive: false });
  }
  pick(x, y) { let best = null, bd = 1e9; for (const h of this.hits) { const d = hyp(h.sx - x, h.sy - y); if (d < h.r && d < bd) { bd = d; best = h; } } return best; }
  // veľká mapa (TAB) je priehľadná a myš prepúšťa do hry ako v starých zónach; mape patrí len klik na bránu,
  // koliesko a ťahanie stredným tlačidlom (alebo Ctrl + ľavým), takže chôdza, útok aj pravé tlačidlo fungujú ďalej
  tab(on, cv) {
    if (on === this.on) return; this.on = on; this.cv = cv; cv.style.opacity = on ? .84 : ''; this.drag = null; if (!on) { this.cam = null; this.sel = null; this.mx = -1; return; }
    if (this.bound) return; this.bound = true;
    const live = (e) => this.on && this.cam && this.M.ui.g && !this.M.ui.modal && e.target && e.target.id === 'gl';
    const pos = (e) => { const r = this.cv.getBoundingClientRect(), k = this.cv.width / (r.width || 1); return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; };
    addEventListener('mousedown', (e) => {
      if (!live(e)) return; const [x, y] = pos(e), hit = e.button === 0 && !e.ctrlKey ? this.pick(x, y) : null;
      if (e.button === 1 || e.button === 0 && e.ctrlKey) this.drag = { x, y, b: e.button === 1 ? 4 : 1 }; else if (hit) this.sel = hit.q.u.id; else { if (e.button === 0) this.sel = null; return; }
      e.preventDefault(); e.stopImmediatePropagation();
    }, { capture: true });
    addEventListener('mousemove', (e) => {
      if (!this.on || !this.cam) return; const [x, y] = pos(e), d = this.drag; this.mx = x; this.my = y; if (!d) return;
      if (!(e.buttons & d.b)) { this.drag = null; return; } this.pan(this.cam, x - d.x, y - d.y); d.x = x; d.y = y;
    });
    addEventListener('mouseup', () => { this.drag = null; });
    addEventListener('keydown', (e) => {
      const g = this.M.ui.g, c = this.cam; if (!this.on || !c || !g || this.M.ui.modal) return; const k = e.code, step = 60 * (cv.width / (cv.clientWidth || 1));
      if (k === 'Equal' || k === 'NumpadAdd') this.zoom(c, cv.width, cv.height, 1.3); else if (k === 'Minus' || k === 'NumpadSubtract') this.zoom(c, cv.width, cv.height, 1 / 1.3); else if (k === 'Home') { c.px = g.p.x / CELL; c.pz = g.p.z / CELL; c.s = Math.max(c.s, c.min * 3); }
      else if (!this.M.ui.app.opt.wasd && /^Arrow/.test(k)) this.pan(c, k === 'ArrowLeft' ? step : k === 'ArrowRight' ? -step : 0, k === 'ArrowUp' ? step : k === 'ArrowDown' ? -step : 0); else return; e.preventDefault();
    });
  }
  // koliesko nad veľkou mapou (volá ho Mapa, ktorá ho odoberie hre)
  wheel(e) { const c = this.cam, cv = this.cv; if (!this.on || !c) return; const r = cv.getBoundingClientRect(), k = cv.width / (r.width || 1); this.zoom(c, cv.width, cv.height, Math.exp(-Math.sign(e.deltaY) * .22), (e.clientX - r.left) * k, (e.clientY - r.top) * k); }
  big(cv, dpr) {
    const g = this.M.ui.g, o = this.frame(g), cw = innerWidth, ch = innerHeight, W = Math.round(cw * dpr), H = Math.round(ch * dpr); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; this.cam = null; }
    const x = cv.getContext('2d'); if (!this.cam) { if (!o.ready) { o.step(6); x.fillStyle = '#1b4a63'; x.fillRect(0, 0, W, H); return; } this.cam = this.fit(W, H - 210 * dpr); this.pan(this.cam, 0, -55 * dpr); }
    this.draw(x, W, H, this.cam, dpr, { legend: true, help: Tr('Klik: chôdza a útok, na bránu: jej meno · Koliesko: priblíženie · Stredné tlačidlo alebo Ctrl + ťahanie: posun · Home: na hrdinu · Tab: zavrieť') });
  }
  // mapa s menami pre veľké zobrazenie (TAB aj brána)
  draw(x, W, H, cam, dpr, opt) {
    const o = this.ost, view = { px: cam.px, pz: cam.pz, s: cam.s, cx: W / 2, cy: H / 2 }; if (!o.draw(x, view, W, H, true, 5)) return;
    const k = dpr * clamp(H / dpr / 900, .9, 1.35); this.marks(x, view, W, H, dpr, { k, ...opt });
  }
  marks(x, cam, W, H, dpr, opt) {
    const M = this.M, g = opt.g || M.ui.g, away = !!opt.g, L = g.L, h = g.hero, c = cam.s * RT, k = opt.k, mini = opt.mini;
    const P = (wx, wz) => { const a = wx / CELL - cam.px, b = wz / CELL - cam.pz; return [cam.cx + (a - b) * c, cam.cy + (a + b) * c]; };
    const seen = (wx, wz) => { const i = L.i(wx, wz); return i >= 0 && !!L.seen[i]; };
    const mark = (name, wx, wz, q = 1) => { const [X, Y] = P(wx, wz), sp = M.sprite(name, Math.round(SIZE[name] * k * q)); if (X > -sp.width && Y > -sp.height && X < W + sp.width && Y < H + sp.height) { x.drawImage(sp, Math.round(X - sp.width / 2), Math.round(Y - sp.height / 2)); if (!mini && SIZE[name] >= 16) icons.push([X - sp.width * .3, Y - sp.height * .3, sp.width * .6, sp.height * .6]); } return [X, Y]; };
    const hits = mini ? null : (this.hits.length = 0, this.hits), icons = [], names = [], far = !mini && cam.s < 3.4 * dpr;
    if (!away) M.route(P, x, dpr * (mini ? 1 : 1.15));
    // osady
    for (const s of L.sites || []) { const known = seen(s.x, s.z2) || regOpen(g, s.z) && s.z === 0; if (!mini && (known || regOpen(g, s.z))) names.push([known ? Tr(s.name) : '?', s.x, s.z2, s.kind === 'city' ? 17 : s.kind === 'town' ? 15 : 13, '#fff0c8', -14]); }
    // brány medzi oblasťami, brána k bossovi a veľká brána
    for (const p of L.poi || []) {
      if (p.kind !== 'regiongate' && p.kind !== 'bossgate' && p.kind !== 'greatgate') continue; const sh = !away && closed(g, p);
      if (mini ? !seen(p.x, p.z2) : !seen(p.x, p.z2) && !regOpen(g, p.z)) continue;
      mark(sh ? 'lock' : 'open', p.x, p.z2, p.kind === 'greatgate' ? 1.45 : 1.05);
      if (!mini && p.kind === 'greatgate') names.push([Tr('Veľká brána'), p.x, p.z2, 14, '#c8ecff', 12]);
    }
    // veci, ktoré hráč už videl
    const U = g.uses; for (let i = 0; i < U.length; i++) {
      const u = U[i]; if (u.kind === 'wp' || u.used) continue; const kind = kindOf(u, g); if (SIZE[kind] == null || !seen(u.x, u.z)) continue; if (far && (kind === 'chest' || kind === 'npc')) continue; mark(kind, u.x, u.z, far ? .85 : 1);
    }
    // brány svetov
    for (const q of gates(g)) {
      if (!q.known && !seen(q.x, q.z2)) continue; x.globalAlpha = q.known ? 1 : .5; const [X, Y] = mark('wp', q.x, q.z2, opt.travel && q.known ? 1.35 : 1); x.globalAlpha = 1;
      if (!hits || !q.known) continue; const sel = this.sel === q.u.id, r = 15 * k; hits.push({ sx: X, sy: Y, r, q });
      const hov = hyp(this.mx - X, this.my - Y) < r;
      if (opt.travel || sel || hov) { x.beginPath(); x.arc(X, Y, r * (sel || hov ? 1.15 : .95), 0, 7); x.strokeStyle = sel ? '#fff6d0' : hov ? '#bfeaff' : 'rgba(150,220,255,.75)'; x.lineWidth = (sel || hov ? 2.4 : 1.3) * dpr; x.stroke(); }
      if (sel || hov) names.unshift([gateName(L, q), q.x, q.z2, 15, '#bfeaff', -30]);
    }
    // bossovia oblastí
    for (const r of L.regs) { if (!r.boss || h.done.includes(r.z)) continue; const bx = (r.boss.cx + .5) * CELL, bz = (r.boss.cz + .5) * CELL; if (!regOpen(g, r.z) || mini && !seen(bx, bz)) continue; mark('boss', bx, bz); }
    // úlohy
    if (!away) for (const q of Ulohy.questTargets?.(g) || []) { const G = M.nav.goal; if (G && hyp(q.x - G.x, q.z - G.z) < 3) continue; if (mini && hyp(q.x - g.p.x, q.z - g.p.z) > 45) continue; mark(q.main ? 'quest' : 'side', q.x, q.z); if (!mini && !q.main && q.label && !far && !names.some(n => n[0] === q.label)) names.push([q.label, q.x, q.z, 12, '#e4ecf6', 11]); }
    // nepriatelia a spojenci nablízku
    if (mini || !far) { const list = g.mobs; for (let i = 0; i < list.length; i++) { const m = list[i]; if (m.hp <= 0 || m.def === 'urn' || (m.D || 99) >= 26 || !seen(m.x, m.z)) continue; mark(m.boss ? 'bmob' : m.el ? 'elite' : 'mob', m.x, m.z); } for (const a of g.allies) mark('ally', a.x, a.z); }
    if (!away) M.goal(P, x, k, dpr, mini ? Math.min(W, H) / 2 - 13 * dpr : null, W, H);
    const G = away ? null : M.nav.goal; if (!mini && G) { const why = M.nav.has && M.nav.blocked && M.nav.why; names.unshift([why ? Tr('Cesta je zatvorená. Najprv: {0}', why) : G.label || Tr('Cieľ cesty'), G.x, G.z, 14, why ? '#ffb48a' : '#ffd86a', 13]); }
    // mená oblastí
    if (!mini) for (const r of L.regs) { const at = this.ost.region(r.z); if (at) names.push([regOpen(g, r.z) ? Tr(r.name) : Tr('Neznáma krajina'), at.x, at.z, far ? 19 : 22, regOpen(g, r.z) ? '#ffe2a0' : '#cdbb94', 0]); }
    // hrdina
    const me = M.sprite('me', Math.round(SIZE.me * (mini ? k : k * 1.15))), t = 5 * Math.PI / 4 - g.p.rot, cs = Math.cos(t), sn = Math.sin(t), [mx, my] = P(g.p.x, g.p.z);
    if (!away) { x.setTransform(cs, sn, -sn, cs, mx, my); x.drawImage(me, -me.width / 2, -me.height / 2); x.setTransform(1, 0, 0, 1, 0, 0); }
    if (mini) return;
    // mená: bez prekrývania, najdôležitejšie prvé
    const taken = away ? [...icons] : [[mx - 14 * k, my - 14 * k, 28 * k, 28 * k], ...icons];
    for (const [txt, wx, wz, size, col, off] of names) {
      const [X, Y] = P(wx, wz); if (X < -100 || X > W + 100 || Y < -40 || Y > H + 40) continue; const img = M.text(txt, Math.round(size * k), col), bw = img.width, bh = img.height * .75; let bx = X - bw / 2, by = clamp(Y - bh / 2 + off * k, 3, H - bh - 5), n = 0, hit;
      bx = clamp(bx, 3, W - bw - 3);
      while ((hit = taken.find(r => bx < r[0] + r[2] && bx + bw > r[0] && by < r[1] + r[3] && by + bh > r[1])) && n++ < 4) by = hit[1] + hit[3] + 1; if (hit || by > H - bh - 3) continue; taken.push([bx, by, bw, bh]); x.drawImage(img, Math.round(bx), Math.round(by - img.height * .12));
    }
    if (opt.legend && H / dpr >= 560 && W / dpr >= 900) { const lg = this.legend(dpr); x.drawImage(lg, 14 * dpr, Math.round(H - lg.height - 150 * dpr)); }
    // pomoc je hore v strede: dole ju zakrýva lišta schopností
    if (opt.help) { const t = M.text(opt.help, Math.round(13 * dpr), '#f0e2b8'), q = Math.min(1, (W - 20 * dpr) / t.width), tw = t.width * q, th = t.height * q; x.fillStyle = 'rgba(12,9,6,.72)'; x.fillRect((W - tw) / 2 - 6 * dpr, 6 * dpr, tw + 12 * dpr, th + 4 * dpr); x.drawImage(t, (W - tw) / 2, 8 * dpr, tw, th); }
  }
  legend(dpr) {
    const M = this.M, items = [['me', 'Hrdina'], ['cil', 'Cieľ cesty'], ['quest', 'Úloha'], ['wp', 'Brána svetov'], ['lock', 'Zatvorená brána'], ['open', 'Otvorená brána'], ['side', 'Vedľajšia úloha'], ['uloha', 'Človek s úlohou'], ['hotova', 'Čaká na teba'], ['knaz', 'Kňažka'], ['boss', 'Boss'], ['shrine', 'Oltár'], ['relic', 'Relikvia zabudnutých'], ['gold', 'Zlatá truhlica'], ['cursed', 'Prekliata truhlica']], fs = Math.round(13.5 * dpr), key = fs + Tr('Hrdina'); if (this.lgK === key) return this.lg;
    const rows = items.map(([i, s]) => [M.sprite(i, Math.round(19 * dpr)), M.text(Tr(s), fs, '#f4e2b4')]), row = Math.round(21 * dpr), c = document.createElement('canvas'); c.width = Math.ceil(Math.max(...rows.map(r => r[1].width)) + 34 * dpr); c.height = Math.ceil(rows.length * row + 12 * dpr);
    const x = c.getContext('2d'); x.fillStyle = 'rgba(12,9,6,.8)'; x.fillRect(0, 0, c.width, c.height); x.strokeStyle = 'rgba(168,124,68,.8)'; x.lineWidth = dpr; x.strokeRect(dpr / 2, dpr / 2, c.width - dpr, c.height - dpr);
    rows.forEach(([sp, t], i) => { const y = 6 * dpr + i * row + row / 2; x.drawImage(sp, 6 * dpr, y - sp.height / 2); x.drawImage(t, 27 * dpr, y - t.height / 2); });
    this.lgK = key; return this.lg = c;
  }
}
