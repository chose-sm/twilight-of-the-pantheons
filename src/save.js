// created by Samuel 24.12.2026
// edited by Samuel 26.12.2026
// ===== Ukladanie a načítanie hry =====
import { CLASSES, ACTS, ZONES, NODES, TITLE } from './data.js'; import { packSeen } from './sim.js'; import { Tr, LANG } from './jazyk.js';
const KS = 'sumrak4_ulozene', MAXS = 24, IC = { war: '⚔️', ran: '🏹', mag: '🔥', nec: '💀' };
const $ = (s, r = document) => r.querySelector(s), el = (h) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstElementChild; };
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pack = (a) => { let s = ''; for (let i = 0; i < a.length; i += 8) { let b = 0; for (let k = 0; k < 8; k++) if (a[i + k]) b |= 1 << k; s += String.fromCharCode(b); } return btoa(s); }, unpack = (s, a) => { const q = atob(s); if (q.length !== Math.ceil(a.length / 8)) return; for (let i = 0; i < a.length; i++) if (q.charCodeAt(i >> 3) >> (i & 7) & 1) a[i] = 1; };
export const when = (t) => new Date(t).toLocaleString({ en: 'en-GB', sk: 'sk-SK', de: 'de-DE' }[LANG], { day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
export const played = (h) => `${Math.floor(h.time / 3600)}\u00a0h\u00a0${Math.floor(h.time / 60) % 60}\u00a0min`;
export const ngTag = (h) => h.ng > 0 ? ` · NG+${h.ng | 0}` : '';
export const where = (h) => h.loc && h.loc.z != null && ZONES[h.loc.z] ? Tr(ZONES[h.loc.z].name) : Tr((ACTS[h.act] || ACTS[0]).town);

// kde hrdina práve je (v súboji s bohom sa ukladá posledná brána)
export function locOf(g) {
  const w = g.w, p = g.p, e = g.zc && g.zc.e, h = g.hero; if (e) { if (!h.isl) h.isl = {}; h.isl.seen = packSeen(e.L); }
  if (!w || w.town) return { town: w ? w.act : 0, ret: g.ret || null }; const o = w.open ? { z: w.z, isl: 1, wp: g.lastWp || 0, wz: g.lastReg == null ? w.z : g.lastReg, ...(g.ret && g.ret.isl ? { ret: g.ret } : {}) } : { z: w.z, wp: g.lastWp || 0, seen: pack(g.L.seen) }; if (g.boss || p.dead) return o;
  return Object.assign(o, { x: +p.x.toFixed(2), z2: +p.z.toFixed(2), hp: Math.round(p.hp), mp: Math.round(p.mp), fl: p.fl, fm: p.fm });
}
export function restore(g) {
  const h = g.hero, l = h.loc, back = l && l.isl && l.ret; if (!l || l.z == null || !ZONES[l.z]) { g.ret = l && l.ret && ZONES[l.ret.z] ? l.ret : null; g.enterTown(l && ACTS[l.town] ? l.town : h.act || 0); return; }
  if (l.z < 5) { // ostrov: stará hra z verzie 3.0 začne pri bráne svojho kraja
    const at = l.isl && l.x != null; g.enterIsland(at ? { x: l.x, z2: l.z2, z: l.z } : { z: l.isl && l.wz != null ? l.wz : l.z, wp: l.wp || 0 }); if (l.isl) { g.lastWp = l.wp || 0; g.lastReg = l.wz == null ? l.z : l.wz; }
    if (back && back.isl && ZONES[back.z] && back.z < 5 && Number.isFinite(back.x) && Number.isFinite(back.z2)) { g.ret = { isl: 1, z: back.z, x: back.x, z2: back.z2 }; g.homePortal(); }
    if (at) { g.p.hp = Math.max(1, Math.min(g.st.mhp, l.hp || 1)); g.p.mp = Math.min(g.st.mmp, l.mp || 0); g.p.fl = l.fl == null ? 3 : l.fl; g.p.fm = l.fm == null ? 3 : l.fm; for (let i = g.mobs.length - 1; i >= 0; i--) { const m = g.mobs[i]; if (!m.boss && !m.named && Math.hypot(m.x - g.p.x, m.z - g.p.z) < 13) g.mobs.splice(i, 1); } g.p.inv = 2; }
    return;
  }
  g.enterZone(l.z, l.wp || 0); if (l.seen) try { unpack(l.seen, g.L.seen); } catch (e) { /* poškodená mapa sa jednoducho objaví znova */ }
  if (l.x != null && g.L.flag[g.L.i(l.x, l.z2)]) { g.place(l.x, l.z2); g.p.hp = Math.max(1, Math.min(g.st.mhp, l.hp || 1)); g.p.mp = Math.min(g.st.mmp, l.mp || 0); g.p.fl = l.fl == null ? 3 : l.fl; g.p.fm = l.fm == null ? 3 : l.fm; const near = (m) => !m.boss && !m.named && Math.hypot(m.x - l.x, m.z - l.z2) < 13; for (let i = g.mobs.length - 1; i >= 0; i--) if (near(g.mobs[i])) g.mobs.splice(i, 1); g.p.inv = 2; }
}
export const Slots = {
  all() { try { const a = JSON.parse(localStorage.getItem(KS)); return Array.isArray(a) ? a : []; } catch (e) { return []; } },
  put(a) { try { localStorage.setItem(KS, JSON.stringify(a)); return true; } catch (e) { return false; } },
  add(s) { const a = this.all().filter(q => q.id !== s.id); if (a.length >= MAXS) return Tr('Máš už') + ' ' + MAXS + ' ' + Tr('uložených hier. Niektorú zmaž alebo prepíš.'); a.unshift(s); return this.put(a) ? '' : Tr('Prehliadač nemá miesto na uloženie. Zmaž staršiu hru alebo ju ulož do súboru.'); },
  del(id) { this.put(this.all().filter(q => q.id !== id)); },
};
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export function snapshot(app, name, id) {
  const g = app.g, loc = locOf(g), h = JSON.parse(JSON.stringify(g.hero)); h.loc = loc; let img = ''; try { const c = document.createElement('canvas'); c.width = 176; c.height = 99; app.view.cp.render(0); const s = app.view.r.domElement, k = Math.min(s.width / 16, s.height / 9), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(s, (s.width - k * 16) / 2, (s.height - k * 9) / 2, k * 16, k * 9, 0, 0, 176, 99); img = c.toDataURL('image/jpeg', .72); } catch (e) { /* bez náhľadu */ }
  return { id: id || newId(), n: name, t: Date.now(), img, h };
}
export function toFile(s) { const u = URL.createObjectURL(new Blob([JSON.stringify({ app: 'sumrak-panteonov-4', v: 4, ...s })], { type: 'application/json' })), a = document.createElement('a'); a.href = u; a.download = `Sumrak_${s.h.name}_uroven${s.h.lvl}.json`.replace(/[^\p{L}\p{N}_.-]/gu, '_'); a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); }
const plain = (o) => !!o && typeof o === 'object' && !Array.isArray(o), num = (v) => typeof v === 'number' && isFinite(v) && v >= 0, tri = (a) => Array.isArray(a) && a.length === 3 && a.every(num);
// polia pridané neskôr v starších súboroch chýbajú (doplní ich hra), no ak tam sú, musia sedieť
const int = (v, m = 1e9) => Number.isInteger(v) && v >= 0 && v <= m;
const extra = (h) => (h.wps == null || plain(h.wps) && Object.values(h.wps).every(v => Array.isArray(v) && v.length < 50 && v.every(i => int(i, 9)))) && (h.isl == null || plain(h.isl) && (h.isl.seen == null || typeof h.isl.seen === 'string' && h.isl.seen.length < 4000) && ['done', 'task'].every(k => h.isl[k] == null || plain(h.isl[k]))) && h.ranks.length === 7 && h.ranks.every(v => int(v, 30)) && h.nodes.every(k => int(k) && NODES[k] && NODES[k].t !== 4) && h.nodes.includes(0) && new Set(h.nodes).size === h.nodes.length && ['sp', 'pp'].every(k => h[k] == null || int(h[k])) && (h.tr == null || plain(h.tr) && Object.entries(h.tr).every(([k, t]) => /^[0-6]$/.test(k) && plain(t) && int(t.x || 0, 1) && tri(t.u) && tri(t.b) && tri(t.p) && t.u.every(v => int(v, 3)) && t.b.every(v => int(v, 1)) && t.p.every(v => int(v, 5)) && [t.f, t.e].every(v => Number.isInteger(v) && v >= -1 && v < 3))) && (h.inf == null || plain(h.inf) && Object.entries(h.inf).every(([k, v]) => NODES[k] && NODES[k].t === 4 && int(v, 25))) && ['ng', 'ngm', 'again', 'gold', 'ess'].every(k => h[k] == null || num(h[k])) && (h.act == null || int(h.act, 2)) && (h.q == null || plain(h.q) && plain(h.q.act) && Array.isArray(h.q.done) && h.q.done.every(v => typeof v === 'string') && typeof h.q.track === 'string' && int(h.q.ng, 9) && Object.values(h.q.act).every(a => plain(a) && int(a.step, 20) && (a.n == null || int(a.n)) && (a.tw == null || a.tw === 1) && (a.c == null || typeof a.c === 'string') && (a.got == null || Array.isArray(a.got) && a.got.every(v => int(v, 9)))));
export function fromText(t) {
  const o = JSON.parse(t, (k, v) => typeof v === 'string' && k !== 'img' ? v.replace(/[<>]/g, '') : v), h = o && o.h; if (!o || (o.app !== 'sumrak-panteonov-4' && o.app !== 'sumrak-panteonov') || !h || !CLASSES[h.cls] || !(h.lvl >= 1) || !['inv', 'stash', 'ranks', 'nodes', 'boons', 'done'].every(k => Array.isArray(h[k])) || !['eq', 'wps', 'seals', 'relics', 'seen'].every(k => h[k] && typeof h[k] === 'object') || !extra(h)) throw new Error('zlý súbor');
  return { id: newId(), n: String(o.n || h.name).slice(0, 40), t: +o.t || Date.now(), img: /^data:image\/jpeg;base64,[A-Za-z0-9+/=]*$/.test(o.img) ? o.img : '', h };
}
const row = (s, tag) => el(`<div class="svr"><div class="th" ${s.img ? `style="background-image:url(${s.img})"` : ''}>${s.img ? '' : IC[s.h.cls]}</div><div class="tx"><b>${esc(Tr(s.n))}</b>${tag ? `<i>${tag}</i>` : ''}<small>${esc(s.h.name)}, ${Tr(CLASSES[s.h.cls].name)}, ${Tr('úroveň')} ${s.h.lvl}${s.h.ng > 0 ? ` · <b class="ngt">NG+${s.h.ng | 0}</b>` : ''} · ${where(s.h)}</small><small>${s.t ? when(s.t) + ' · ' : ''}${Tr('odohrané')} ${played(s.h)} · ${Tr('bohovia')} ${s.h.done.length}/15</small></div><div class="bs"></div></div>`);
const btn = (t, f, o = {}) => { const b = el(`<button ${o.a ? `aria-label="${o.a}" title="${o.a}"` : ''}>${t}</button>`); let ar = 0; b.onclick = () => { if (!o.ask || ar) return f(); ar = 1; b.textContent = o.ask; b.classList.add('warn'); setTimeout(() => { ar = 0; b.textContent = t; b.classList.remove('warn'); }, 3000); }; return b; };

export function saveUI(ui, back) {
  const a = ui.app, g = a.g, h = g.hero; let note = ''; const draw = () => {
    const S = Slots.all(); ui.mod(`<h2>${Tr('Uložiť hru')}</h2>${g.boss ? '<p class="mu sm">' + Tr('Bojuješ s bohom. Po načítaní začneš pri poslednej bráne pred ním.') + '</p>' : ''}<div class="svn"><input type="text" id="svn" maxlength="40" aria-label="${Tr('Názov uloženej hry')}"></div><div class="svl"></div><p class="note" role="status">${esc(note)}</p>`, [[Tr('Späť'), back]], back); const inp = $('#svn'); inp.value = `${h.name}: ${Tr(g.w.name)}`;
    const go = (id, n) => { const e = Slots.add(snapshot(a, n || h.name, id)); a.save(); note = e || Tr('Hra je uložená.'); a.au.sfx(e ? 'err' : 'node'); draw(); }; const b = btn(Tr('Uložiť ako novú'), () => go(null, inp.value.trim())); $('.svn').append(b); inp.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') b.click(); if (e.key === 'Escape') back(); }; inp.focus(); inp.select();
    const L = $('.svl'); if (!S.length) L.innerHTML = '<p class="mu sm">' + Tr('Zatiaľ nemáš žiadnu uloženú hru.') + '</p>'; for (const s of S) { const r = row(s); $('.bs', r).append(btn(Tr('Prepísať'), () => go(s.id, s.n), { ask: Tr('Naozaj?') }), btn('🗑️', () => { Slots.del(s.id); note = Tr('Uložená hra je zmazaná.'); draw(); }, { ask: Tr('Zmazať?'), a: Tr('Zmazať') })); L.append(r); }
  }; draw();
}
export function loadUI(ui, back) {
  const a = ui.app, inG = !!a.g; let note = ''; const draw = () => {
    const S = Slots.all(), H = a.saves(); ui.mod(`<h2>${Tr('Načítať hru')}</h2>${inG ? '<p class="mu sm">' + Tr('Postup od posledného uloženia tejto postavy sa načítaním stratí.') + '</p>' : ''}<div class="svl"></div><p class="note" role="status">${esc(note)}</p>`, [[Tr('Načítať zo súboru'), () => { const f = document.createElement('input'); f.type = 'file'; f.accept = '.json,application/json'; f.onchange = async () => { try { const s = fromText(await f.files[0].text()); note = Slots.add(s) || Tr('Hra zo súboru je pridaná do zoznamu.'); } catch (e) { note = Tr('Tento súbor nie je uložená hra Súmraku Panteónov.'); } draw(); }; f.click(); }], [Tr('Späť'), back]], back);
    const L = $('.svl'); if (!S.length && !H.length) L.innerHTML = '<p class="mu sm">' + Tr('Zatiaľ nemáš žiadnu uloženú hru.') + '</p>';
    if (S.length) L.append(el('<h3>' + Tr('Uložené hry') + '</h3>')); for (const s of S) { const r = row(s); $('.bs', r).append(btn(Tr('Načítať'), () => a.loadSlot(s), inG ? { ask: Tr('Naozaj?') } : {}), btn('💾', () => toFile(s), { a: Tr('Uložiť do súboru') }), btn('🗑️', () => { Slots.del(s.id); note = Tr('Uložená hra je zmazaná.'); draw(); }, { ask: Tr('Zmazať?'), a: Tr('Zmazať') })); L.append(r); }
    if (H.length && !inG) { L.append(el('<h3>' + Tr('Automaticky uložené postavy') + '</h3>')); H.map((h, i) => [h, i]).sort((x, y) => (y[0].saved || 0) - (x[0].saved || 0)).forEach(([h, i]) => { const r = row({ n: h.name, h, t: h.saved }); $('.bs', r).append(btn(Tr('Načítať'), () => a.boot(() => a.play(h, i))), btn('🗑️', () => { a.del(i); note = Tr('Postava je zmazaná.'); draw(); }, { ask: Tr('Zmazať?'), a: Tr('Zmazať') })); L.append(r); }); }
  }; draw();
}
export function quickSave(ui) { const a = ui.app, g = a.g, h = g.hero; if (g.p.dead) return; const o = Slots.all().find(s => s.q && s.h.seed === h.seed && s.h.cls === h.cls), s = snapshot(a, 'Rýchle uloženie', o && o.id); s.q = 1; const e = Slots.add(s); a.save(); ui.msg(e || Tr('Hra je uložená'), e ? '#ff7a7a' : '#a8f0a0'); a.au.sfx(e ? 'err' : 'node'); }
void TITLE;
