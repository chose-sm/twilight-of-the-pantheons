// created by Samuel 24.12.2026
// edited by Samuel 27.12.2026
// ===== Prehrávanie zvukov (skladá ich zvuky.js) a výber hudby =====
import { VETY_SK, VETY_EN, VETY_DE, BEZ } from './hlasy_data.js'; import { Music } from './hudba.js'; import { SADY } from './hudba_zoznam.js'; import { steps, NAMES, VARIANTS } from './zvuky.js'; import { NAHR } from './nahravky_data.js'; import { OKNA } from './nahravky_okna_data.js';
// zvuky, ktoré existujú len ako nahrávka: názov -> počet obmien
const OV = {}; for (const k in OKNA) { const n = k.slice(0, -1); OV[n] = (OV[n] || 0) + 1; } const VAR = (n) => OV[n] || VARIANTS(n);
const MG = 1.28; // hlasitosť hudby pri posúvači na maxime
const SR = 32000; // vzorkovanie zvukov: nad 16 kHz v nich nič nie je, skladajú sa o tretinu rýchlejšie
// hlasitosť každého zvuku; ostatné: rozptyl výšky, o koľko a na ako dlho stíši hudbu, big = mimo kompresora (hlboké údery ostanú celé)
const LV = { hit: .9, swing: .22, cphys: .3, bow: .24, meteor: .5, cfire: .36, ccold: .36, clight: .34, cpois: .42, boom: .75, hurt: .5, death: .7, roll: .2, gold: .2, pick: .34, equip: .34, orb: .2, flask: .24, legend: .55, chest: .55, urn: .7, smith: .42, node: .25, err: .25, ui: .2, lvl: .42, portal: .55, boss: .66, roar: .48, bossdie: .8, charge: .7, seal1: 1.1, seal2: 1.4, seal3: 1.75, gate: 1, koleso: .6, voda: .7, pad: 1.05, kluc: .55, stlp: .75, zrkadlo: .42, luc: .6, ohen: .6, velkabrana: 1.05, kuzlo: .3, hviezdy: .3, zvitok: .55, dennik: .5, zbroj: .85, zbrojd: .42, zbran: .6, palica: .55, sperk: .42, mince: .62, peniaz: .42, klik: .2 };
const BIG = { boss: 1, bossdie: 1, death: 1, seal1: 1, seal2: 1, seal3: 1, gate: 1, pad: 1, velkabrana: 1 }, JIT = { hit: .09, swing: .1, cphys: .08, bow: .1, meteor: .05, cfire: .07, ccold: .07, clight: .08, cpois: .08, boom: .08, hurt: .07, roll: .08, gold: .06, pick: .05, equip: .04, urn: .08, roar: .08, ui: .03, stlp: .07, koleso: .04, zrkadlo: .04 };
const DUCK = { seal1: [3.2, .34], seal2: [3.9, .3], seal3: [2.6, .24], gate: [4.4, .24], velkabrana: [4.6, .24], pad: [1.6, .5], voda: [2.2, .6], charge: [2.2, .6], legend: [1.4, .66], lvl: [1.6, .66] }, GAP = { hit: .05, swing: .07, gold: .05, hurt: .12, bow: .05, meteor: .13, boom: .09, urn: .06, cfire: .08, ccold: .08, clight: .08, cpois: .08, cphys: .07, charge: .3, roar: .25, portal: .2, stlp: .12, koleso: .2 };
export class Audio {
  constructor() { this.vs = .6; this.vm = .45; this.last = {}; this.bufs = {}; this.jobs = {}; this.vi = {}; this.op = {}; this.nv = 0; this.act = this.z = 0; this.mode = 'menu'; }
  start() {
    if (this.c) { if (this.c.state !== 'running' && !document.hidden) this.c.resume().catch(() => {}); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; let c; try { c = new AC({ sampleRate: 48000 }); } catch (e) { c = new AC(); } this.c = c; const G = (v, to) => { const g = c.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
    // spoločný koniec: mäkký strop bez pumpovania (do 0,8 nemení nič) a brána pre skrytú kartu
    this.ga = G(1, c.destination); const ws = c.createWaveShaper(), cv = new Float32Array(4097); for (let i = 0; i < 4097; i++) { const x = (i / 2048 - 1) * 4, a = Math.abs(x); cv[i] = Math.sign(x) * (a < .8 ? a : .8 + .19 * Math.tanh((a - .8) / .19)); } ws.curve = cv; ws.connect(this.ga); const sum = G(.25, ws);
    const co = this.out = c.createDynamicsCompressor(); co.threshold.value = -12; co.knee.value = 10; co.ratio.value = 4; co.attack.value = .006; co.release.value = .2; co.connect(sum); this.sg = G(this.vs * .55, co); this.bg = G(this.vs * .55, sum); // zvuky; bg = veľké udalosti bez stláčania
    this.mg = G(this.vm * MG, sum); this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 2e4; this.lp.Q.value = .4; this.lp.connect(this.mg); this.pg = G(1, this.lp); this.dk = G(1, this.pg); const lim = c.createDynamicsCompressor(); lim.threshold.value = -9; lim.knee.value = 9; lim.ratio.value = 3; lim.attack.value = .008; lim.release.value = .3; lim.connect(this.dk); // hudba má vlastnú cestu, efekty ju nestláčajú
    const n = c.sampleRate * 2, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; this.nb = b;
    const ir = c.createBuffer(2, c.sampleRate * 2.6, c.sampleRate); for (let ch = 0; ch < 2; ch++) { const q = ir.getChannelData(ch); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 2.8); } this.rv = c.createConvolver(); this.rv.buffer = ir; this.rv.connect(G(.5, this.out)); this.ss = G(.22, this.rv); this.sg.connect(this.ss);
    this.bg.connect(G(.1, this.rv)); this.mu = new Music(c, lim, (t) => this.impact(t)); this.tm = setInterval(() => this.sched(), 90); this.warm(); this.nahravky(); document.addEventListener('visibilitychange', () => this.vis());
  }
  to(p, v, s = .03) { p.setTargetAtTime(v, this.c.currentTime, s); }
  vol() { if (!this.c) return; this.to(this.sg.gain, this.vs * .55); this.to(this.bg.gain, this.vs * .55); this.to(this.mg.gain, this.vm * MG); }
  vis() { const c = this.c; clearTimeout(this.ht); if (document.hidden) { this.to(this.ga.gain, 0, .08); this.ht = setTimeout(() => { if (document.hidden) c.suspend(); }, 450); } else { c.resume().catch(() => {}); this.to(this.ga.gain, 1, .2); } } // skrytá karta: stíšiť a uspať
  duck(d = 1.3, k = .66) { if (!this.c) return; const g = this.dk.gain, t = this.c.currentTime; if (t < (this.dkT || 0) && k > this.dkK) return; this.dkT = t + d; this.dkK = k; g.cancelScheduledValues(t); g.setTargetAtTime(k, t, .06); g.setTargetAtTime(1, t + d, .45); } // veľká udalosť: hudba tichšia (slabšie stíšenie neskráti silnejšie)
  tone(f, t, d, ty = 'sine', g = .3, f2, dst) { const c = this.c, o = c.createOscillator(), a = c.createGain(); o.type = ty; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + d); a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(g, t + .008); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a); a.connect(dst || this.sg); o.start(t); o.stop(t + d + .02); }
  noise(t, d, g, f, f2, q = 1, ty = 'bandpass', dst) { const c = this.c, s = c.createBufferSource(), a = c.createGain(), b = c.createBiquadFilter(); s.buffer = this.nb; b.type = ty; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + d); a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b); b.connect(a); a.connect(dst || this.sg); s.start(t, Math.random()); s.stop(t + d); }
  // jeden zvuk (názov + variant); ms = koľko času smie zabrať teraz, bez neho sa dopočíta celý
  buf(n, v, ms) {
    const k = n + v; if (this.bufs[k]) return this.bufs[k]; const it = (this.jobs[k] || (this.jobs[k] = steps(n, SR, v))), end = ms && performance.now() + ms; let r; do r = it.next(); while (!r.done && (!ms || performance.now() < end)); if (!r.done) return null;
    delete this.jobs[k]; const d = r.value, b = this.bufs[k] = this.c.createBuffer(2, d[0].length, SR); b.getChannelData(0).set(d[0]); b.getChannelData(1).set(d[1]); return b;
  }
  // nahrávky meteoritu nahradia skladanú verziu; kým sa rozbalia (alebo keby to nešlo), hrá skladaná
  nahravky() { const V = { ...NAHR, ...OKNA }; for (const n in V) { const s = atob(V[n]), u = new Uint8Array(s.length); for (let i = 0; i < u.length; i++) u[i] = s.charCodeAt(i); this.c.decodeAudioData(u.buffer).then(b => { this.bufs[n] = b; delete this.jobs[n]; }).catch(() => {}); } }
  // tichý šum padajúcej skaly, skončí presne pri dopade o T sekúnd
  let(T) { const b = this.bufs.let; if (!b || this.vs <= 0 || T < .4 || this.nv > 26) return; const c = this.c, t = c.currentTime; if (t - (this.lt || -9) < .5) return; this.lt = t; const s = c.createBufferSource(), a = c.createGain(), d = Math.min(b.duration, T); s.buffer = b; a.gain.value = .075; s.connect(a); a.connect(this.sg); this.nv++; s.onended = () => { this.nv--; a.disconnect(); }; s.start(t + T - d, b.duration - d); }
  warm() { const q = []; for (const n of [...NAMES].sort((a, b) => /^(seal|gate)/.test(b) - /^(seal|gate)/.test(a))) for (let v = 0; v < VARIANTS(n); v++) q.push([n, v]); const go = () => { if (!q.length) return; if (this.buf(q[0][0], q[0][1], 3)) q.shift(); this.wt = setTimeout(go, 16); }; this.wt = setTimeout(go, 300); } // po kúskoch na pozadí, nech nič nesekne
  sfx(n) {
    if (!this.c || this.vs <= 0 || !VAR(n)) return; if (n.startsWith('seal') && !this.bufs[n + 0]) { const alt = ['seal2', 'seal1', 'boom'].find(x => this.bufs[x + 0]) || 'boom'; this.duck(DUCK[n][0] / 2, DUCK[n][1]); n = alt; } // ešte nie je poskladaný: zaznie hotová kratšia náhrada, nič nečaká
    const c = this.c, t = c.currentTime; if (this.last[n] != null && t - this.last[n] < (GAP[n] || .04)) return; this.last[n] = t; if (this.nv > 26 && !BIG[n]) return;
    const N = VAR(n), v = this.vi[n] = ((this.vi[n] | 0) + 1 + (N > 2 && Math.random() < .5 ? 1 : 0)) % N; if (OV[n] && !this.bufs[n + v]) return; const s = c.createBufferSource(), a = c.createGain(), j = JIT[n] || 0; s.buffer = this.buf(n, v); s.playbackRate.value = 1 + (Math.random() - .5) * 2 * j; a.gain.value = LV[n]; if (n === 'bow' || n === 'meteor') { const q = this.op[n] || (this.op[n] = { t: -9, k: 1 }); q.k = t - q.t < .9 ? Math.max(.5, q.k * .86) : 1; q.t = t; a.gain.value *= q.k * (.85 + Math.random() * .3); } s.connect(a); a.connect(BIG[n] ? this.bg : this.sg); this.nv++; s.onended = () => { this.nv--; a.disconnect(); if (this.gs && this.gs.s === s) this.gs = null; }; s.start(t); if (n === 'gate') this.gs = { s, a };
    if (DUCK[n]) this.duck(DUCK[n][0], DUCK[n][1]);
  }
  gateOff() { const q = this.gs; if (!q) return; this.gs = null; this.to(q.a.gain, 0, .12); q.s.stop(this.c.currentTime + .7); } // odchod z oblasti: brána dohrá do ticha
  impact(t) { const o = this.lp; this.tone(88, t, 1.3, 'sine', .8, 30, o); this.tone(55, t, 1.1, 'sawtooth', .13, 36, o); this.noise(t, .9, .7, 420, 45, .7, 'lowpass', o); this.noise(t, 1.5, .13, 7000, 2200, .6, 'bandpass', o); } // úder pri zmene fázy
  // hudba: vyberie zoznam podľa miesta a diania (mode: menu, town, calm, fight, boss)
  sched() {
    const c = this.c, m = this.mu; if (this.gs) this.gs.s.playbackRate.value = this.stoj ? 0 : 1; if (!c || c.state !== 'running' || !m) return; const M = this.mode, boss = M === 'boss' && SADY.b[this.boss], F = M === 'fight', zone = M === 'calm' || F;
    if (this.vm <= 0) { if (!this.v0) this.v0 = c.currentTime; if (m.key && c.currentTime - this.v0 > 1.5) m.off(); if (!m.key) { m.tick(); return; } } else this.v0 = 0; // vypnutá hudba nič nerozbaľuje
    if (!this.pz !== !this.pz0) { this.pz0 = this.pz; this.to(this.lp.frequency, this.pz ? 750 : 2e4, .12); this.to(this.pg.gain, this.pz ? .55 : 1, .15); }
    m.fight = F; m.pre = this.nextB ? m.avail(SADY.b[this.nextB])[0] : null; if (!m.held || !zone) { if (boss) m.place('b' + this.boss, boss, { ph: this.ph, n: this.pn }); else if (zone || M === 'boss') m.place('z' + this.z, SADY.z[this.z] || SADY.z[0]); else if (M === 'town') m.place('l' + this.act, SADY.lobby[this.act]); else m.place('lm', SADY.menu); }
    m.layer(F || M === 'boss' ? 1 : 0, F ? .35 : 1.4); m.tick();
  }
  // hlas postavy: veta v jazyku hry, alebo (keď veta nahrávku nemá) krátky zvuk bez slov; naraz hovorí len jeden
  hlas(k, typ, lang) {
    const c = this.c, vh = this.vh == null ? .8 : this.vh; if (!c || vh <= 0 || c.state !== 'running') return 0; const V = { sk: VETY_SK, en: VETY_EN, de: VETY_DE }[lang] || VETY_EN; let id = lang + '.' + k, d = k && V[k]; if (!d) { const l = Object.keys(BEZ).filter(n => n.startsWith(typ + '_')); if (!l.length) return 0; this.bi = (this.bi | 0) + 1; id = l[this.bi % l.length]; d = BEZ[id]; }
    const H = this.hl || (this.hl = {}), n = this.hn = (this.hn | 0) + 1; this.ticho(); const hraj = (b) => { if (n !== this.hn || this.c.state !== 'running') return; const s = c.createBufferSource(), a = c.createGain(); s.buffer = b; a.gain.value = vh * .62; s.connect(a); a.connect(this.out); a.connect(this.ss); s.start(); this.hs = { s, a }; s.onended = () => { a.disconnect(); if (this.hs && this.hs.s === s) this.hs = null; }; this.duck(b.duration, .72); };
    if (H[id]) hraj(H[id]); else { const s = atob(d), u = new Uint8Array(s.length); for (let i = 0; i < u.length; i++) u[i] = s.charCodeAt(i); c.decodeAudioData(u.buffer).then(b => { H[id] = b; hraj(b); }).catch(() => {}); } return d === V[k] ? 1 : 2;
  }
  ticho() { const q = this.hs; if (!q) return; this.hs = null; this.to(q.a.gain, 0, .04); try { q.s.stop(this.c.currentTime + .25); } catch (e) { /* už dohral */ } }
  win() { if (this.mu && this.vm > 0) this.mu.sting(); }
}
