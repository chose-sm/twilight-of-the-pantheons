// created by Samuel 26.12.2026
// edited by Samuel 31.12.2026
// ===== Okno brány svetov: mapy troch ostrovov s klikateľnými bránami a kreslená mapa sveta =====
import { Tr, LANG } from './jazyk.js'; import { ZONES, ACTS } from './data.js'; import { CELL } from './level.js'; import { hyp } from './util.js';
import { gates, gateName, OstrovMapa } from './mapa_hlavna.js'; import { svetMapa, OSTROVY } from './mapa_kresba.js';

const el = (h) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstElementChild; };

// ---------- okno ----------
export class Okno {
  constructor(ui) { this.ui = ui; this.tab = null; this.act = 0; this.O = []; this.eg = []; this.cam = null; this.L = null; this.cv = null; }
  get g() { return this.ui.g; }
  // cestovať sa dá len pri bráne a mimo boja s bossom
  can() { const g = this.g; return !g.boss && (!!(g.safe && g.safe()) || g.uses.some(u => u.kind === 'wp' && hyp(u.x - g.p.x, u.z - g.p.z) < 6)); }
  go(f, act) { if (!this.can()) return; const A = this.ui.app, k = () => { this.g.ret = null; f(this.g); }; if (act === this.g.w.act) A.go(k); else A.svet(k); }
  unlocked(ai) { const g = this.g; return ai === 0 || g.unlocked(ai * 5) || g.hero.done.length >= 15; }
  // hra očami mapy inej krajiny: ostrov sa kreslí bez hrdinu a bez nepriateľov, tak, ako ho má objavený
  oci(a) { const g = this.g, e = g.ostrov(a); if (g.w === e) return g; let q = this.eg[a]; if (!q || q.w !== e || q.g0 !== g) q = this.eg[a] = Object.create(g, { g0: { value: g }, w: { value: e }, L: { value: e.L }, uses: { value: e.uses }, mobs: { value: [] }, allies: { value: [] } }); return q; }
  // tá istá krajina používa mapu, ktorú už má kreslenú minimapa; ostatné majú vlastnú
  mapa(a) { return this.g.w.act === a ? this.ui.mapa.ost : this.O[a] || (this.O[a] = new OstrovMapa(this.ui.mapa)); }
  // pri otvorení sa ukáže tá krajina, v ktorej hrdina práve je
  otvor() { this.tab = 'isle'; this.act = this.g.w.act; this.cam = null; }
  build(b) {
    const g = this.g; if (this.b !== b) this.b = b; b.innerHTML = ''; this.cv = null;
    if (!this.tab || g !== this.lg) { this.lg = g; this.O = []; this.eg = []; this.otvor(); }
    const head = el('<div class="sv-head"></div>'), tab = (id, label, on, f) => { const q = el(`<button class="${on ? 'on' : ''}" data-t="${id}">${label}</button>`); q.onclick = () => { f(); this.build(b); }; head.append(q); };
    for (const a of [0, 1, 2]) if (this.unlocked(a)) tab('a' + a, Tr(ACTS[a].name), this.tab === 'isle' && this.act === a, () => { this.tab = 'isle'; this.act = a; this.cam = null; });
    tab('world', Tr('Mapa sveta'), this.tab === 'world', () => { this.tab = 'world'; });
    if (!this.can()) head.append(el('<span class="mu">' + Tr('Cestovať sa dá len pri bráne. Portál do mesta otvoríš klávesom T.') + '</span>'));
    b.append(head);
    if (this.tab === 'isle') this.buildIsle(b); else this.buildWorld(b);
  }
  stage(b, cls) { const s = el(`<div class="sv-stage ${cls || ''}"><canvas></canvas></div>`); b.append(s); return s; }
  buildIsle(b) {
    const g = this.g, a = this.act, wrap = el('<div class="sv-isle"></div>'); b.append(wrap);
    // krajina, v ktorej hrdina od spustenia hry nebol, sa najprv postaví: okno sa zatiaľ stihne ukázať
    if (!g.zc[['e', 'i1', 'i2'][a]]) { this.stage(wrap).append(el(`<p class="sv-cak">${Tr('Rozvíjam mapu…')}</p>`)); setTimeout(() => { if (wrap.isConnected && this.g === g && this.tab === 'isle' && this.act === a) { g.ostrov(a); this.build(b); } }, 60); return; }
    const v = this.oci(a), side = el('<div class="sv-side"></div>');
    const city = el(`<button class="zn">🏛️ ${Tr(this.g.ostrov(a).L.sites.find(s => s.kind === 'city').name)}<small>${Tr('Mesto: obchod, kováč, truhlica')}</small></button>`); city.disabled = !this.can(); city.onclick = () => this.go(q => q.enterTown(a), a); side.append(city);
    const st = this.stage(wrap), cv = st.firstElementChild; this.cv = cv; this.L = v.L;
    const O = this.mapa(a); O.bind(cv, () => this.cam, (hit) => { if (!hit || !hit.q) return; O.sel = hit.q.u.id; if (this.can()) this.to(hit.q); else this.ui.msg(Tr('Cestovať sa dá len pri bráne'), '#ff9a6a'); });
    const list = gates(v).filter(q => q.known).sort((p, c) => p.z - c.z || p.u.wp - c.u.wp); let last = -1;
    for (const q of list) {
      if (q.z !== last) { last = q.z; side.append(el(`<h3>${Tr(ZONES[q.z].name)}</h3>`)); }
      const x = el(`<button class="wpb">${gateName(v.L, q)}${v === g && hyp(q.x - g.p.x, q.z2 - g.p.z) < 6 ? ' ●' : ''}</button>`); x.disabled = !this.can(); x.onclick = () => this.to(q); x.onfocus = x.onmouseenter = () => { O.sel = q.u.id; }; side.append(x);
    }
    side.append(el('<p class="mu">' + Tr('Klikni na bránu na mape. Koliesko približuje, ťahaním posúvaš.') + '</p>'));
    wrap.append(side);
  }
  to(q) { this.go(g => g.enterIsland({ x: q.x, z2: q.z2 + 2.5, z: q.z }), ZONES[q.z].act); }
  // obrázok z úlohy: hotový sa ukáže hneď, nový sa domaľuje po kúskoch a jemne sa objaví
  paint(cv, f) {
    const tik = () => {
      if (!cv.isConnected) return; const d = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return requestAnimationFrame(tik); this.vel = [W, H, d];
      const u = f(W, H, d); if (!u.step(10)) { cv.style.opacity = 0; return requestAnimationFrame(tik); }
      cv.width = u.W; cv.height = u.H; cv.getContext('2d').drawImage(u.c, 0, 0); if (cv.style.opacity) { cv.style.transition = 'opacity .2s'; cv.style.opacity = 1; }
    }; tik();
  }
  otvorene() { return [0, 1, 2].map(a => this.unlocked(a)); }
  // ostatné mapy sa pripravia dopredu: v okne mapy alebo v bezpečí mesta, po troške za snímku
  dopredu() {
    const g = this.g, okno = this.ui.open.has('map'); if (!g || g.boss || !okno && !(g.safe && g.safe())) return;
    if (!g.zc.e && !okno) return; // Egypt sa nestavia za chôdze
    for (const [a, k] of [[0, 'e'], [1, 'i1'], [2, 'i2']]) if (g.zc[k] && g.w.act !== a) { const O = this.mapa(a); if (!O.frame(this.oci(a)).ready) { O.ost.step(3); return; } }
    const okraj = innerWidth + 'x' + innerHeight + '|' + devicePixelRatio; if (this.okraj !== okraj) { this.okraj = okraj; this.vel = null; }
    if (!this.vel) { if (okno) { const c = document.querySelector('.sv-world canvas'); if (c) return; }
      const p = el('<div class="pn c" id="p-map" style="visibility:hidden;pointer-events:none"><h2>M</h2><div class="bd2"><div class="sv-head"><button>M</button></div><div class="sv-stage sv-world"><canvas></canvas></div></div></div>'); document.querySelector('#panels').append(p); const c = p.querySelector('canvas'); this.vel = [c.clientWidth, c.clientHeight, Math.min(2, devicePixelRatio || 1)]; p.remove(); if (!this.vel[0] || !this.vel[1]) { this.vel = null; return; } }
    const [W, H, d] = this.vel, op = this.otvorene(); svetMapa(W, H, d, op, g.zc.e && g.zc.e.L).step(okno ? 5 : 3);
  }
  buildWorld(b) {
    const g = this.g, st = this.stage(b, 'sv-world'), cv = st.firstElementChild, open = this.otvorene(), here = g.w.act;
    this.paint(cv, (W, H, d) => svetMapa(W, H, d, open, g.egypt().L));
    OSTROVY.forEach((s, i) => {
      const x = el(`<button class="sv-pin sv-isl${here === i ? ' tu' : ''}" style="left:${s.x * 100}%;top:${[93, 63, 65][i]}%"><b>${open[i] ? Tr(ACTS[i].name) : Tr('Neznáma krajina')}</b><small>${open[i] ? here === i ? Tr('Si tu') : Tr('Zobraziť ostrov') : Tr('Zahalený hmlou')}</small></button>`);
      x.disabled = !open[i]; x.onclick = () => { this.tab = 'isle'; this.act = i; this.cam = null; this.build(b); }; st.append(x);
    });
  }
  // živá mapa ostrova v okne
  frame(dpr) {
    this.dopredu(); const cv = this.cv; if (!cv || !cv.isConnected || !this.g) return; if (this.tab !== 'isle') return; const v = this.oci(this.act); if (v.L !== this.L) return; const d = Math.min(2, dpr), W = Math.round(cv.clientWidth * d), H = Math.round(cv.clientHeight * d); if (!W || !H) return; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; this.cam = null; }
    const O = this.mapa(this.act), x = cv.getContext('2d'); if (!O.frame(v).ready) { O.ost.step(10); x.fillStyle = '#1b4a63'; x.fillRect(0, 0, W, H); return; } if (!this.cam) this.cam = O.fit(W, H - 56 * d); O.draw(x, W, H, this.cam, d, { travel: this.can(), g: v === this.g ? null : v });
  }
}
