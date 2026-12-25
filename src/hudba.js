// created by Samuel 24.12.2026
// ===== Prehrávač hudby: slučky s dozvukom cez spoj, dve vrstvy naraz (pokoj + boj, boss + posledná fáza) =====
import { HD } from './hudba_data.js';
const bytes = (s) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; };
const ACT = ['egypt', 'grecko', 'rim'];
export const songOf = (act, mode, last) => mode === 'menu' ? 'menu' : mode === 'boss' ? (last ? 'boss_final' : 'boss_' + ACT[act]) : ACT[act];
export class Music {
  constructor(c, out) { this.c = c; this.out = out; this.buf = {}; this.use = {}; this.cur = null; this.old = []; this.duck = 0; }
  load(n) { // rozbalí skladbu, v pamäti ostáva najviac päť nahrávok
    if (!HD[n]) return Promise.resolve(null); this.use[n] = ++Music.k; if (this.buf[n]) return this.buf[n]; const live = [this.cur, ...this.old].filter(Boolean).flatMap(s => [s.n, s.n + '_b']);
    const all = Object.keys(this.buf).sort((a, b) => this.use[a] - this.use[b]); while (all.length > 5) { const k = all.shift(); if (!live.includes(k)) delete this.buf[k]; }
    return this.buf[n] = new Promise(r => setTimeout(r, 0)).then(() => this.c.decodeAudioData(bytes(HD[n].b))).catch(e => { console.error('hudba', n, e); delete this.buf[n]; return null; });
  }
  pre(n) { this.load(n); this.load(n + '_b'); }
  async play(n, fade = 2) {
    if (this.want === n) return; this.want = n; const [a, b] = await Promise.all([this.load(n), this.load(n + '_b')]); if (this.want !== n || !a) { if (this.want === n) this.want = null; return; }
    const c = this.c, t = c.currentTime + .06; if (this.cur) { const o = this.cur; this.cur = null; o.g.gain.cancelScheduledValues(t); o.g.gain.setTargetAtTime(0, t, fade / 3); o.end = t + fade * 1.6; this.old.push(o); }
    const g = c.createGain(), g2 = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(1, t + (n.startsWith('boss') ? .05 : fade)); g2.gain.value = this.lv || 0; g.connect(this.out); g2.connect(g); this.cur = { n, a, b, g, g2, next: t, src: [] }; this.tick();
  }
  layer(v, s = .5) { if (this.lv === v) return; this.lv = v; if (this.cur) this.cur.g2.gain.setTargetAtTime(v, this.c.currentTime, s); }
  tick() { // slučky plánuje dopredu, dozvuk predošlej doznie pod novou
    const t = this.c.currentTime, s = this.cur; if (s && s.next < t + 4) { const at = Math.max(s.next, t + .03); for (const [b, d] of [[s.a, s.g], [s.b, s.g2]]) if (b) { const q = this.c.createBufferSource(); q.buffer = b; q.connect(d); q.start(at); q.onended = () => { q.disconnect(); s.src = s.src.filter(x => x !== q); }; s.src.push(q); } s.next = at + HD[s.n].L; }
    this.old = this.old.filter(o => { if (t < o.end) return true; o.src.forEach(q => { try { q.stop(); } catch (e) { /* už skončila */ } }); o.g.disconnect(); return false; });
  }
  async sting(n) { const b = await this.load(n); if (!b) return; const c = this.c, q = c.createBufferSource(), t = c.currentTime + .02; q.buffer = b; q.connect(this.out); q.start(t); this.hold = t + HD[n].L - 2.2; this.stop(.9); }
  stop(f = 1) { const o = this.cur; this.want = null; if (!o) return; this.cur = null; const t = this.c.currentTime; o.g.gain.cancelScheduledValues(t); o.g.gain.setTargetAtTime(0, t, f / 3); o.end = t + f * 2; this.old.push(o); }
  get held() { return this.c.currentTime < (this.hold || 0); }
}
Music.k = 0;
