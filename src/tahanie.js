// created by Samuel 27.12.2026
// ===== Prenášanie predmetov myšou: inventár, výstroj, truhlica, obchod a dielňa =====
import { Tr } from './jazyk.js'; import { pimg } from './predmety.js'; import { hyp } from './util.js';
const MAXI = 48, MAXT = 64;
export const sedi = (it, slot) => (it.slot === 'ring' ? slot === 'ring1' || slot === 'ring2' : it.slot === slot);
// kde predmet práve je; keď medzitým zmizol, prenášanie sa zruší
function miesto(h, it) { const i = h.inv.indexOf(it); if (i >= 0) return { od: 'inv', i }; for (const s in h.eq) if (h.eq[s] === it) return { od: 'eq', s }; const t = h.stash.indexOf(it); if (t >= 0) return { od: 'stash', i: t }; const o = (h.shop || []).indexOf(it); return o >= 0 ? { od: 'shop', i: o } : null; }
const vymen = (l, a, b) => { if (b >= l.length) l.push(...l.splice(a, 1)); else [l[a], l[b]] = [l[b], l[a]]; };
// čo by sa stalo po pustení: null = nedá sa. c = { typ: 'eq' | 'inv' | 'stash' | 'shop' | 'smith', s, i }
export function mozno(h, it, c) {
  const m = miesto(h, it); if (!m || !c) return false; const t = c.typ;
  if (t === 'eq') return sedi(it, c.s) && h.eq[c.s] !== it; if (t === 'inv') return m.od !== 'inv' || m.i !== c.i; if (t === 'stash') return m.od !== 'shop' && (m.od !== 'stash' || m.i !== c.i);
  return t === 'shop' ? m.od === 'inv' : t === 'smith' ? m.od === 'inv' || m.od === 'eq' : false;
}
// vráti text chyby alebo ''
export function pusti(g, it, c, ui) {
  const h = g.hero; if (!mozno(h, it, c)) return ''; const m = miesto(h, it), plny = 'Inventár je plný';
  if (m.od === 'shop') { if (!g.buy(it)) return 'Nemáš dosť zlata alebo miesta'; if (c.typ === 'eq') g.equip(it, c.s); else if (c.i < h.inv.length - 1) vymen(h.inv, h.inv.length - 1, c.i); return ''; }
  if (c.typ === 'smith') { ui.smi = it; return ''; }
  if (c.typ === 'shop') { g.sell(it); return ''; }
  if (c.typ === 'eq') {
    if (m.od === 'eq') { g.presun(m.s, c.s); return ''; } // prsteň z jednej ruky na druhú
    if (m.od === 'stash') { const stary = h.eq[c.s]; h.stash.splice(m.i, 1); h.inv.push(it); g.equip(it, c.s); if (stary) { h.inv.splice(h.inv.indexOf(stary), 1); h.stash.splice(m.i, 0, stary); } return ''; }
    g.equip(it, c.s); return '';
  }
  if (c.typ === 'inv') {
    if (m.od === 'inv') { vymen(h.inv, m.i, c.i); return ''; }
    const na = h.inv[c.i]; if (m.od === 'eq') { if (na && sedi(na, m.s)) { g.equip(na, m.s); return ''; } if (h.inv.length >= MAXI) return plny; g.unequip(m.s); if (na) vymen(h.inv, h.inv.length - 1, c.i); return ''; }
    if (na) { h.inv[c.i] = it; h.stash[m.i] = na; return ''; } if (h.inv.length >= MAXI) return plny; h.stash.splice(m.i, 1); h.inv.push(it); return '';
  }
  if (m.od === 'stash') { vymen(h.stash, m.i, c.i); return ''; }
  const na = h.stash[c.i]; if (m.od === 'inv') { if (na) { h.stash[c.i] = it; h.inv[m.i] = na; return ''; } if (h.stash.length >= MAXT) return 'Truhlica je plná'; h.inv.splice(m.i, 1); h.stash.push(it); return ''; }
  if (h.stash.length >= MAXT) return 'Truhlica je plná'; if (h.inv.length >= MAXI) return plny; g.unequip(m.s); h.inv.splice(h.inv.indexOf(it), 1); h.stash.push(it); return '';
}
// d = políčko, it = predmet v ňom (alebo nič), c = čím je políčko ako cieľ
export function policko(ui, d, it, c) {
  if (c) d._ciel = c; if (!it) return; d._it = it;
  d.addEventListener('pointerdown', (e) => { if (e.button || e.pointerType === 'touch' || ui.tah) return; chyt(ui, it, e); });
}
function chyt(ui, it, e0) {
  const T = ui.tah = { it, x: e0.clientX, y: e0.clientY, duch: null, na: null }, pid = e0.pointerId, W = document.documentElement;
  const pod = (e) => { const el = document.elementFromPoint(e.clientX, e.clientY); let n = el; while (n && !n._ciel) n = n.parentElement; return n; };
  const zvyrazni = () => { for (const q of document.querySelectorAll('.pasuje')) q.classList.remove('pasuje'); if (T.duch) for (const q of document.querySelectorAll('.eq .it')) if (q._ciel && mozno(ui.g.hero, it, q._ciel)) q.classList.add('pasuje'); };
  const koniec = () => { removeEventListener('pointermove', pohyb, true); removeEventListener('pointerup', hore, true); removeEventListener('pointercancel', zrus, true); removeEventListener('blur', zrus); removeEventListener('pointerdown', ine, true); removeEventListener('keydown', esc, true); if (T.duch) T.duch.remove(); if (T.na) T.na.classList.remove('sem', 'nie'); for (const q of document.querySelectorAll('.pasuje')) q.classList.remove('pasuje'); W.classList.remove('taha'); ui.tah = null; };
  const zrus = () => { const bol = T.duch; koniec(); if (bol) potlac(); }, ine = () => zrus(), esc = (e) => { if (e.code === 'Escape' && T.duch) { e.stopImmediatePropagation(); e.preventDefault(); zrus(); } };
  const pohyb = (e) => {
    if (e.pointerId !== pid) return; if (!(e.buttons & 1) || !ui.g || !miesto(ui.g.hero, it)) return zrus();
    if (!T.duch) { if (hyp(e.clientX - T.x, e.clientY - T.y) < 6) return; T.duch = document.createElement('div'); T.duch.className = 'duch r' + it.rar; T.duch.innerHTML = pimg(it); document.body.append(T.duch); W.classList.add('taha'); ui.tipEl.hidden = true; }
    T.duch.style.transform = `translate(${e.clientX - 27}px,${e.clientY - 27}px)`; const n = pod(e); if (n !== T.na) { if (T.na) T.na.classList.remove('sem', 'nie'); T.na = n; } if (n) { const ok = mozno(ui.g.hero, it, n._ciel); n.classList.toggle('sem', ok); n.classList.toggle('nie', !ok && n._it !== it); } zvyrazni();
  };
  const hore = (e) => { if (e.pointerId !== pid || e.button) return; if (!T.duch) return koniec(); const n = pod(e), g = ui.g; koniec(); potlac(); if (!n || !g) return; const m = pusti(g, it, n._ciel, ui); if (m) ui.msg(Tr(m), '#ff9a6a'); ui.render(); };
  addEventListener('pointermove', pohyb, true); addEventListener('pointerup', hore, true); addEventListener('pointercancel', zrus, true); addEventListener('blur', zrus); setTimeout(() => { if (ui.tah === T) addEventListener('pointerdown', ine, true); }); addEventListener('keydown', esc, true);
}
// klik, ktorý prehliadač pošle po pustení, sa zahodí, aby sa predmet nepoužil dvakrát
function potlac() { const f = (e) => { e.stopPropagation(); e.preventDefault(); }; addEventListener('click', f, true); setTimeout(() => removeEventListener('click', f, true), 0); }
