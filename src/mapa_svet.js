// created by Samuel 26.12.2026
// edited by Samuel 28.12.2026
// ===== Okno brány svetov: mapa ostrova s klikateľnými bránami a kreslená mapa troch ostrovov =====
import { Tr, LANG } from './jazyk.js'; import { ZONES, ACTS, BOSSES } from './data.js'; import { CELL } from './level.js'; import { hyp } from './util.js';
import { gates, gateName } from './mapa_hlavna.js'; import { svetMapa, ostrovMapa, OSTROVY } from './mapa_kresba.js';

const el = (h) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstElementChild; };
// miesta na mape Grécka a Ríma: mesto a päť oblastí
const PLACES = [null, [[.2, .28], [.32, .5], [.47, .2], [.5, .7], [.64, .46], [.74, .17]], [[.17, .55], [.24, .22], [.42, .2], [.42, .48], [.58, .5], [.72, .72]]];

// ---------- okno ----------
export class Okno {
  constructor(ui) { this.ui = ui; this.tab = null; this.act = -1; this.cam = null; this.L = null; this.cv = null; }
  get g() { return this.ui.g; }
  // cestovať sa dá len pri bráne a mimo boja s bossom
  can() { const g = this.g; return !g.boss && (g.w.town || !!(g.w.open && g.safe && g.safe()) || g.uses.some(u => u.kind === 'wp' && hyp(u.x - g.p.x, u.z - g.p.z) < 6)); }
  go(f) { if (!this.can()) return; this.ui.app.go(() => { this.g.ret = null; f(this.g); }); }
  unlocked(ai) { const g = this.g; return ai === 0 || g.unlocked(ai * 5) || g.hero.done.length >= 15; }
  // hra očami mapy Egypta: keď je hrdina v inom svete, ostrov sa kreslí bez neho a bez nepriateľov
  oci() { const g = this.g, e = g.egypt(); if (g.w === e) return g; if (!this.eg || this.eg.w !== e || this.eg0 !== g) { this.eg0 = g; this.eg = Object.create(g, { w: { value: e }, L: { value: e.L }, uses: { value: e.uses }, mobs: { value: [] }, allies: { value: [] } }); } return this.eg; }
  // pri otvorení sa ukáže tá krajina, v ktorej hrdina práve je
  otvor() { const w = this.g.w, a = w.open ? 0 : w.town ? w.act : ZONES[w.z].act; this.tab = a ? 'world' : 'isle'; this.act = a || -1; this.cam = null; }
  build(b) {
    const g = this.g; if (this.b !== b) this.b = b; b.innerHTML = ''; this.cv = null;
    if (!this.tab || g !== this.lg) { this.lg = g; this.otvor(); }
    const head = el('<div class="sv-head"></div>'), tab = (id, label, on, f) => { const q = el(`<button class="${on ? 'on' : ''}" data-t="${id}">${label}</button>`); q.onclick = () => { f(); this.build(b); }; head.append(q); };
    tab('isle', Tr(ACTS[0].name), this.tab === 'isle', () => { this.tab = 'isle'; });
    tab('world', Tr('Mapa sveta'), this.tab === 'world' && this.act < 0, () => { this.tab = 'world'; this.act = -1; });
    for (const a of [1, 2]) if (this.unlocked(a)) tab('a' + a, Tr(ACTS[a].name), this.tab === 'world' && this.act === a, () => { this.tab = 'world'; this.act = a; });
    if (!this.can()) head.append(el('<span class="mu">' + Tr('Cestovať sa dá len pri bráne. Portál do mesta otvoríš klávesom T.') + '</span>'));
    b.append(head);
    if (this.tab === 'isle') this.buildIsle(b); else this.buildWorld(b);
  }
  stage(b, cls) { const s = el(`<div class="sv-stage ${cls || ''}"><canvas></canvas></div>`); b.append(s); return s; }
  buildIsle(b) {
    const g = this.g, v = this.oci(), wrap = el('<div class="sv-isle"></div>'), side = el('<div class="sv-side"></div>'); b.append(wrap);
    const city = el(`<button class="zn">🏛️ ${Tr(ACTS[0].town)}<small>${Tr('Mesto: obchod, kováč, truhlica')}</small></button>`); city.disabled = !this.can(); city.onclick = () => this.go(q => q.enterIsland({ site: 'z0_city' })); side.append(city);
    const st = this.stage(wrap), cv = st.firstElementChild; this.cv = cv; this.L = v.L;
    const O = this.ui.mapa.ost; O.bind(cv, () => this.cam, (hit) => { if (!hit || !hit.q) return; O.sel = hit.q.u.id; if (this.can()) this.to(hit.q); else this.ui.msg(Tr('Cestovať sa dá len pri bráne'), '#ff9a6a'); });
    const list = gates(v).filter(q => q.known).sort((a, c) => a.z - c.z || a.u.wp - c.u.wp); let last = -1;
    for (const q of list) {
      if (q.z !== last) { last = q.z; side.append(el(`<h3>${Tr(v.L.regs[q.z].name)}</h3>`)); }
      const x = el(`<button class="wpb">${gateName(v.L, q)}${v === g && hyp(q.x - g.p.x, q.z2 - g.p.z) < 6 ? ' ●' : ''}</button>`); x.disabled = !this.can(); x.onclick = () => this.to(q); x.onfocus = x.onmouseenter = () => { O.sel = q.u.id; }; side.append(x);
    }
    side.append(el('<p class="mu">' + Tr('Klikni na bránu na mape. Koliesko približuje, ťahaním posúvaš.') + '</p>'));
    wrap.append(side);
  }
  to(q) { this.go(g => g.enterIsland({ x: q.x, z2: q.z2 + 2.5, z: q.z })); }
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
    if (!g.w.open && (g.w.town ? g.w.act : ZONES[g.w.z].act)) { const O = this.ui.mapa.ost; if (!g.zc.e) { if (!okno) return; } else if (!O.frame(this.oci()).ready) { O.ost.step(3); return; } }
    const okraj = innerWidth + 'x' + innerHeight + '|' + devicePixelRatio; if (this.okraj !== okraj) { this.okraj = okraj; this.vel = null; }
    if (!this.vel) { if (okno) { const c = document.querySelector('.sv-world canvas'); if (c) return; }
      const p = el('<div class="pn c" id="p-map" style="visibility:hidden;pointer-events:none"><h2>M</h2><div class="bd2"><div class="sv-head"><button>M</button></div><div class="sv-stage sv-world"><canvas></canvas></div></div></div>'); document.querySelector('#panels').append(p); const c = p.querySelector('canvas'); this.vel = [c.clientWidth, c.clientHeight, Math.min(2, devicePixelRatio || 1)]; p.remove(); if (!this.vel[0] || !this.vel[1]) { this.vel = null; return; } }
    const [W, H, d] = this.vel, op = this.otvorene(); if (!svetMapa(W, H, d, op, g.egypt().L).step(okno ? 5 : 3)) return; for (const a of [1, 2]) if (op[a] && !ostrovMapa(W, H, d, a, PLACES[a]).step(okno ? 5 : 3)) return;
  }
  buildWorld(b) {
    const g = this.g, h = g.hero, st = this.stage(b, 'sv-world'), cv = st.firstElementChild, open = this.otvorene(), here = g.w.town ? g.w.act : ZONES[g.w.z].act;
    if (this.act < 0) {
      this.paint(cv, (W, H, d) => svetMapa(W, H, d, open, g.egypt().L));
      OSTROVY.forEach((s, i) => {
        const x = el(`<button class="sv-pin sv-isl${here === i ? ' tu' : ''}" style="left:${s.x * 100}%;top:${[93, 63, 65][i]}%"><b>${open[i] ? Tr(ACTS[i].name) : Tr('Neznáma krajina')}</b><small>${open[i] ? here === i ? Tr('Si tu') : Tr('Zobraziť ostrov') : Tr('Zahalený hmlou')}</small></button>`);
        x.disabled = !open[i]; x.onclick = () => { if (i) { this.act = i; } else this.tab = 'isle'; this.build(b); }; st.append(x);
      });
      return;
    }
    const ai = this.act, A = ACTS[ai]; this.paint(cv, (W, H, d) => ostrovMapa(W, H, d, ai, PLACES[ai]));
    const pin = (i, inner, cls = '') => { const p = el(`<div class="sv-pin sv-place ${cls}" style="left:${PLACES[ai][i][0] * 100}%;top:${PLACES[ai][i][1] * 100}%">${inner}</div>`); st.append(p); return p; };
    const town = pin(0, ''), t = el(`<button class="zn">🏛️ ${Tr(A.town)}<small>${Tr('Mesto: obchod, kováč, truhlica')}</small></button>`); t.disabled = !this.can(); t.onclick = () => this.go(q => q.enterTown(ai)); town.append(t);
    for (let k = 0; k < 5; k++) {
      const z = ai * 5 + k, Z = ZONES[z], ok = g.unlocked(z), dn = h.done.includes(z), p = pin(k + 1, `<b>${dn ? '✔ ' : ''}${ok ? Tr(Z.name) : Tr('Neznáma krajina')}</b><small class="mu">${Tr('úr.')} ${g.zlvl(z)}${ok ? ' · ' + Tr(BOSSES[Z.boss].name) : ''}</small>`, ok ? '' : 'no');
      if (ok) { const r = el('<div class="row"></div>'), w = h.wps[z] || [0]; [Tr('Začiatok'), Tr('Stred'), Tr('Svätyňa')].forEach((n, i) => { const x = el(`<button class="wpb">${n}</button>`); x.disabled = !w.includes(i) || !this.can(); x.onclick = () => this.go(q => { if (q.hero.done.includes(z) && q.w.z !== z) delete q.zc[z]; q.enterZone(z, i); }); r.append(x); }); p.append(r); }
    }
  }
  // živá mapa ostrova v okne
  frame(dpr) {
    this.dopredu(); const cv = this.cv; if (!cv || !cv.isConnected || !this.g) return; const v = this.oci(); if (v.L !== this.L) return; const d = Math.min(2, dpr), W = Math.round(cv.clientWidth * d), H = Math.round(cv.clientHeight * d); if (!W || !H) return; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; this.cam = null; }
    const O = this.ui.mapa.ost, x = cv.getContext('2d'); if (!O.frame(v).ready) { O.ost.step(10); x.fillStyle = '#1b4a63'; x.fillRect(0, 0, W, H); return; } if (!this.cam) this.cam = O.fit(W, H - 56 * d); O.draw(x, W, H, this.cam, d, { travel: this.can(), g: v === this.g ? null : v });
  }
}
