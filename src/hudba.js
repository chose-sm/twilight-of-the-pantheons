// created by Samuel 24.12.2026
// edited by Samuel 25.12.2026
// ===== Prehrávač hudby: zoznamy skladieb, slučky s dozvukom cez spoj, stíšenie a nábeh na hodinách zvuku, súboje s bohmi =====
import { HD } from './hudba_data.js'; import { MESTO } from './hudba_zoznam.js';
const VIT = 'k_vitaz', MAX = 150e6; // strop pamäte pre rozbalené nahrávky
const bytes = (s) => { if (Uint8Array.fromBase64) return Uint8Array.fromBase64(s).buffer; const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; };
const mix = (a) => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
// obálka hlasitosti: pamätá si vlastnú krivku, preto sa dá kedykoľvek zmeniť bez lupnutia (aj bez cancelAndHoldAtTime)
class Env {
  constructor(p, v, t) { p.value = v; p.setValueAtTime(v, t); this.p = p; this.s = [[t, v]]; }
  at(t) { const s = this.s; let i = s.length - 1; while (i > 0 && s[i][0] > t) i--; const a = s[i], b = s[i + 1]; return !b || t <= a[0] ? a[1] : a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); }
  go(v, t, d) { const a = this.at(t), p = this.p, n = d > .1 ? 10 : 2, s = this.s = this.s.filter(x => x[0] < t); p.cancelScheduledValues(t); for (let i = 0; i <= n; i++) { const x = i / n, q = [t + d * x, a + (v - a) * (.5 - .5 * Math.cos(Math.PI * x))]; p.linearRampToValueAtTime(q[1], q[0]); s.push(q); } }
}
export class Music {
  constructor(c, out, hit) { this.c = c; this.out = out; this.hit = hit || (() => {}); this.buf = {}; this.bad = {}; this.mem = {}; this.bag = {}; this.ids = []; this.old = []; this.cur = this.want = this.nx = this.key = null; this.znela = {}; this.lv = 0; this.hold = 0; this.mb = 0; }
  // ---- výber skladby ----
  ok(n) { return !!HD[n] && !this.bad[n]; }
  avail(l) { const r = l.filter(n => this.ok(n)); return r.length ? r : Object.keys(HD).filter(n => n.slice(0, 2) === (l[0] || '').slice(0, 2) && this.ok(n)).slice(0, 3); } // chýbajúce skladby preskočí
  get boss() { return !!this.key && this.key[0] === 'b'; } get held() { return this.c.currentTime < this.hold; }
  take(no = this.cur && this.cur.n) { const g = this.key[0] === 'l' ? 'l' : this.key; let q = (this.bag[g] || []).filter(n => n !== no && this.ids.includes(n)); if (!q.length) q = mix(this.ids.filter(n => n !== no)); const n = q.shift(); this.bag[g] = q; return n || null; }
  back() { if (this.nx && this.key && !this.boss) { const g = this.key[0] === 'l' ? 'l' : this.key; this.bag[g] = [this.nx, ...(this.bag[g] || [])]; } this.nx = null; }
  rot() { const r = this.ids.slice(0, -1); return r.length < 2 || this.ph >= this.n - 1 ? null : r[(r.indexOf(this.cur && this.cur.n) + 1) % r.length]; } // striedanie vnútri fázy, posledná skladba sa šetrí na koniec
  song(ph) { const a = this.ids, r = a.slice(0, -1); if (!r.length || ph >= this.n - 1) return a[a.length - 1]; const c = this.cur && this.cur.n; return r[ph] && r[ph] !== c ? r[ph] : r[(r.indexOf(c) + 1) % r.length]; }
  // miesto: key = l…, z…, b…; opakované volanie s rovnakým kľúčom nič nemení
  place(key, ids, o = {}) {
    this.ids = this.avail(ids); if (key === this.key) { if (this.boss && o.ph > this.ph) { this.ph = o.ph; this.phase(); } return; }
    const t = this.c.currentTime, pk = this.key, held = this.held, c = this.want ? this.want.n : this.cur && this.cur.n; this.leave(); this.key = key; this.want = null; this.sw = this.hold = 0; if (held) this.old.forEach(v => this.stop(v, t + .02, .6)); if (!this.ids.length) { if (this.cur) this.stop(this.cur, t + .03, 1.6); return; }
    const own = this.ids[0]; if (this.boss) { this.ph = o.ph || 0; this.n = o.n || 3; this.want = { n: this.song(this.ph), now: 1 }; return; }
    if (key[0] === 'z') this.zk = key; const lob = key[0] === 'l', g = lob ? 'l' : key; if (!this.bag[g]) this.bag[g] = mix(this.ids.slice(1)); if (lob && own !== c) this.bag.l = this.bag.l.filter(n => n !== own);
    let m = this.mem[key]; if (lob && pk && pk[0] === 'l' && c && (c === own || !MESTO.includes(c))) { m = { ...(this.mem[pk] || {}), n: c }; if (c !== own) this.bag.l.unshift(own); if (this.cur) return; } // medzi menu a mestom hrá ďalej tá istá
    if (!m || !this.ids.includes(m.n) || (lob && c !== m.n && !this.znela[own])) m = { n: own, pos: 0, lo: 0 }; else if (HD[m.n].L - m.pos < 20) m = { n: this.take(m.n) || m.n, pos: 0, lo: 0 };
    if (this.cur && this.cur.n === m.n) return; const b = HD[m.n].bar || 2, v = this.cur; if (v) this.stop(v, t + .03, 1.6);
    this.want = { n: m.n, pos: Math.floor((m.pos || 0) / b + .001) * b, lo: m.lo || 0, at: v ? t + 1.7 : 0, fi: v ? 2.4 : 3 };
  }
  leave() { // zapamätá si, kde skladba na tomto mieste skončila
    const v = this.cur, w = this.want; if (this.key && !this.boss && (v || w)) { let m = w && { n: w.n, pos: w.pos || 0, lo: w.lo || 0 }; if (!m) { const t = this.c.currentTime; let pos = t < v.a ? v.p0 : t - v.t0, lo = v.lo; if (pos < 0) { pos += HD[v.n].L; lo--; } m = { n: v.n, pos, lo }; } this.mem[this.key] = m; } this.back();
  }
  phase() { const n = this.song(this.ph), t = this.c.currentTime; if (this.cur && n === this.cur.n) { this.want = null; this.hit(this.bar(this.cur, t + .1)); return; } this.nx = null; this.want = { n, bar: this.want && this.want.now ? 0 : 1, now: this.want && this.want.now }; }
  bar(v, t) { const b = HD[v.n].bar || 2; return t < v.a ? t : v.t0 + Math.ceil((t - v.t0) / b - 1e-6) * b; }
  // ---- hlasy ----
  make(n, T, pos, fi) { const c = this.c, t = c.currentTime, x = c.createGain(), y = c.createGain(), B = this.buf[n], v = { n, B, x, a: T, p0: pos, lo: 0, src: [], g: new Env(x.gain, 0, t), g2: new Env(y.gain, this.lv, t) }; v.y = y; this.znela[n] = 1; x.connect(this.out); y.connect(x); this.src(v, T, pos); v.g.go(1, T, fi); return v; }
  src(v, T, pos) { for (const [b, d] of [[v.B.a, v.x], [v.B.b, v.y]]) if (b) { const q = this.c.createBufferSource(); q.buffer = b; q.connect(d); q.start(T, pos); q.onended = () => { q.disconnect(); v.src = v.src.filter(x => x !== q); }; v.src.push(q); } v.t0 = T - pos; v.end = v.t0 + HD[v.n].L; }
  stop(v, t, d) { if (this.cur === v) this.cur = null; if (!this.old.includes(v)) this.old.push(v); if (v.off && v.off <= t + d) return; v.off = t + d; v.g.go(0, t, d); v.src.forEach(q => q.stop(t + d + .05)); }
  start(n, T, pos, fi, lo = 0) { this.cur = this.make(n, T, pos, fi); this.cur.lo = lo; }
  launch(w) {
    const t = this.c.currentTime, v = this.cur; this.want = null;
    if (w.now) { for (const q of [v, ...this.old]) if (q) this.stop(q, t + .04, .35); this.start(w.n, t + .06, 0, .02); } // boh: skladba udrie hneď
    else if (w.bar) { const T = v ? this.bar(v, t + .4) : t + .1; for (const q of [v, ...this.old]) if (q) this.stop(q, T - .32, .36); this.start(w.n, T, 0, .1); this.hit(T); } // nová fáza: na najbližšej taktovej čiare
    else this.start(w.n, Math.max(t + .06, w.at || 0), w.pos || 0, w.fi || 3, w.lo);
  }
  layer(v, d = .5) { if (this.lv === v) return; this.lv = v; const t = this.c.currentTime + .01; for (const q of [this.cur, ...this.old]) if (q) q.g2.go(v, t, d); }
  sting() { const t = this.c.currentTime; if (!this.ok(VIT)) return; this.back(); if (this.cur) this.stop(this.cur, t + .02, .9); this.want = null; this.key = 'v'; this.sw = this.hold = t + 1.5; }
  off() { const t = this.c.currentTime; this.leave(); this.nx = this.want = this.key = null; this.sw = this.hold = 0; for (const v of [this.cur, ...this.old]) if (v) this.stop(v, t + .01, .06); }
  // ---- krok: volá sa asi desaťkrát za sekundu, všetko plánuje dopredu ----
  tick() {
    const t = this.c.currentTime, w = this.want; this.old = this.old.filter(v => { if (t < v.off + .1) return true; v.src.forEach(q => q.disconnect()); v.x.disconnect(); return false; });
    if (this.sw) { if (this.buf[VIT]) { const v = this.make(VIT, t + .03, 0, .01), L = HD[VIT].L; v.off = t + L + 3; this.old.push(v); this.hold = t + L - 2.2; this.sw = 0; } else if (t > this.sw) this.sw = 0; }
    if (w) { if (!this.ok(w.n)) { const n = !this.ids.length ? null : this.boss ? this.song(this.ph) : this.take(w.n); this.want = n && this.ok(n) ? { ...w, n, pos: 0, lo: 0 } : null; } else if (this.buf[w.n]) this.launch(w); }
    const v = this.cur; if (v && !this.want) {
      const B = this.boss, F = this.fight, L = HD[v.n].L, rem = v.end - t, lo = v.lo + 1, fo = B ? 1.6 : F ? 2.5 : 4; if (this.nx && !this.ok(this.nx)) this.nx = null; if (rem < 22 && !this.nx) this.nx = B ? this.rot() : this.take();
      if (rem < fo + 2.5 && rem > fo + .2 && this.nx && this.buf[this.nx] && (B || lo > 1 || (!F && L * lo >= 68))) { const E = v.end, n = this.nx; this.nx = null; this.stop(v, E - fo, fo); this.start(n, E + (B ? .1 : F ? .4 : .75), 0, B ? .4 : F ? 1.5 : 3); } // koniec skladby na konci slučky: stíšiť, nádych, nábeh ďalšej
      else if (rem < 3) { this.src(v, Math.max(v.end, t + .03), 0); v.lo++; }
    }
    this.store();
  }
  // ---- pamäť: drží len to, čo hrá alebo bude hneď treba, v poradí dôležitosti ----
  size(n) { const B = this.buf[n], z = (b) => b ? b.length * b.numberOfChannels * 4 : 0; return B ? z(B.a) + z(B.b) : (HD[n].L + 3) * this.c.sampleRate * 4 * (HD[n].b2 ? 3 : 2); }
  store() {
    const c = this.cur, m = this.mem[this.zk], l = [this.sw && VIT, this.want && this.want.n, c && c.n, this.nx]; if (this.boss) l.push(c && this.ph < this.n - 1 && this.song(this.ph + 1), VIT, m && m.n, this.ids[0]); else if (this.held) l.push(m && m.n); else if (c && this.key[0] === 'z') l.push(this.pre);
    let s = 0; const u = [...new Set(l)].filter(n => n && this.ok(n)); for (const n of new Set(this.old.map(v => v.n))) if (!u.includes(n)) s += this.size(n); const k = u.filter((n, i) => { const z = this.size(n); if ((i || this.old.length) && s + z > MAX) return false; s += z; return true; });
    for (const n in this.buf) if (!k.includes(n)) delete this.buf[n]; this.mb = s / 1e6; const n = !this.busy && k.find(x => !this.buf[x]); if (n) this.load(n);
  }
  async load(n) { // rozbaľuje po jednej; pokazenú nahrávku si označí a už ju neskúša
    this.busy = n; try { await new Promise(r => setTimeout(r, 0)); const a = await this.c.decodeAudioData(bytes(HD[n].b)); let b = null; if (HD[n].b2) try { b = await this.c.decodeAudioData(bytes(HD[n].b2)); } catch (e) { console.warn('hudba', n, 'bojová vrstva', e); } this.buf[n] = { a, b }; } catch (e) { console.warn('hudba', n, e); this.bad[n] = 1; } this.busy = null;
  }
}
