// created by Samuel 26.12.2026
// edited by Samuel 27.12.2026
// ===== Vedľajšie úlohy: rozhovory, odmeny, denník, sledovanie cieľa, značky nad hlavami a predmety v 3D =====
import * as T from 'three';
import { View } from './render.js'; import { PB, box, cyl, cone, ball, oct, tor, entMat, makeRig, animate } from './models.js'; import { portraitArt } from './hudart.js';
import { Tr, quo, PC } from './jazyk.js'; import { RAR, ZONES, TALK } from './data.js'; import { hyp } from './util.js';
import { PEOPLE, QUESTS, QMAP, MAIN } from './ulohy_data.js';
import { prehovor, zahovor } from './reci.js'; import { state, talkTo, markOf, objective, mainGoal } from './ulohy.js';

const el = (h) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstElementChild; };
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CSS = `#modal.hov{background:none;place-items:end center;padding-bottom:128px;pointer-events:auto}#modal.hov .md{width:min(620px,94vw);padding:14px 18px 12px;box-shadow:0 10px 44px #000c}#modal.hov .uqd{width:auto;gap:14px}#modal.hov .pt{width:82px;height:82px}#modal.hov .uqd>div:last-child{flex:1;min-width:0}#modal.hov h2{font-size:20px;padding:0 34px 0 0}#modal.hov .mb{overflow:visible}#modal.hov .md>.row{margin-top:8px;padding-top:9px}#modal.hov .uqr{margin-top:7px;padding:6px 11px;font-size:14px}#modal.hov .uqc{padding:6px 11px}#modal.hov .mx{width:32px;height:32px;top:6px;right:6px;font-size:15px}
.uqt{height:76px;overflow:hidden;margin:6px 0 2px;cursor:pointer;-webkit-mask-image:linear-gradient(#0000,#000 9px,#000 62px,#0000);mask-image:linear-gradient(#0000,#000 9px,#000 62px,#0000)}.uqt.cele{overflow-y:auto;-webkit-mask-image:none;mask-image:none}.uqt p{margin:0!important;padding:7px 0 9px;font:18px/1.42 var(--serif)!important}.uqt span{opacity:.12;transition:opacity .22s}.uqt span.on,.uqt.cele span{opacity:1}
.uqd{display:flex;gap:18px;align-items:flex-start;text-align:left;width:min(640px,80vw)}.uqd .pt{flex:none;width:104px;height:104px;border-radius:50%;border:3px solid var(--g2);background:radial-gradient(circle,#4a3a28,#120d09) center/cover}
.uqd h2{margin:0 0 4px;padding:0;font-size:23px;text-align:left}.uqd .qn{color:var(--g);font:600 15px var(--serif)}.uqd p{font:19px/1.45 var(--serif);margin:8px 0}
.uqr{margin-top:10px;padding:9px 13px;border:1px solid #57421f;background:#0f0c0a;font-size:15px}.uqr b.t{display:block;color:var(--g);font:600 15px var(--serif);margin-bottom:3px}
.uqc{display:block;width:100%;text-align:left}.uqc small{display:block;font:13px var(--sans);color:#d8c6a0}
.uqi{max-width:340px;margin:10px auto 0;text-align:left;border:1px solid #57421f;background:#0d0a08;padding:12px 15px;font-size:14px}.uqi h4{font:600 18px/1.2 var(--serif)}
#quest.uq{width:250px;padding:6px 10px 8px;pointer-events:auto;text-align:right;font-size:14px;line-height:1.3;max-height:calc(100vh - 340px);overflow:hidden}#quest.uq b{display:block;margin-top:3px}#quest.uq b.s{color:#a8f0a0}#quest.uq small{color:var(--mu)}
#quest.uq button{font-size:12px;padding:1px 8px;margin-bottom:2px}#quest.uq button.nv{padding:0 6px;opacity:.55}#quest.uq button.nv.on{opacity:1;color:#ffd45a;border-color:#ffd45a}
#labels div.qm{font:800 24px/1 var(--serif);padding:2px 9px 4px;border-radius:50%;pointer-events:none;background:#0b0908d9;text-shadow:0 0 8px currentColor}
.uql{text-align:left}.uql h3{margin:14px 0 4px}.uql .e{border:1px solid #57421f;background:#0f0c0a;padding:9px 12px;margin-bottom:7px}.uql .e.on{border-color:#ffd98a}.uql .e b{font:600 17px var(--serif)}.uql .e i{float:right;color:var(--mu);font-size:13px}.uql .e p{margin:4px 0}.uql .e button{font-size:13px;padding:3px 12px}`;
// čo hovorí kňažka v meste o ceste, ktorá je práve pred tebou
const PRIEST = [
  'Iskra v tebe horí, vidím ju. Sobek zaplavil cestu k svojmu chrámu. Tri stavidlové kolesá ju vrátia zo dna rieky.',
  'Hrobka Anubisa je zamknutá. Kľúč má strážca hrobiek a ten sa ukryl v jednej z nich. Počúvaj, čo hovoria stopy.',
  'Bránu k Sachmet nezlomíš rukami. Dva veľké piliere nesú preklad nad ňou. Zhoď ich.',
  'Pečať na pyramíde spáli len slnko. Natoč bronzové zrkadlá, aby si ho odovzdávali.',
  'V Duate horia tri duševné ohne, ale len v správnom poradí. Pozorne čítaj, než zapáliš prvý. Za nimi čaká Sutech.',
  'Egypt je voľný. Na pobreží Červenej púšte sa prebudila Veľká brána. Grécko ťa čaká.',
];
// Pýthia a Sibyla: príbeh podľa počtu porazených bohov hovorí TALK, toto je rada k prekážke kraja
const RADY = { 5: 'Zapáľ tri majáky a prístav ťa pustí k Poseidónovi.', 6: 'Hekatin kotol chce tri nočné byliny. Nes ich po jednej, duchovia idú po ich vôni.', 7: 'Zlatá sova ukáže poradie sošiek. Pozeraj sa pozorne a zopakuj ho.', 8: 'Charón vezme len oboly, ktoré nesú traja velitelia mŕtvych.', 9: 'Postav sa k bleskozvodu, počkaj na blesk a uskoč. Hrom ti otvorí bránu.', 10: 'Tri ventily držia paru vyhne. Zatvor ich rýchlo za sebou.', 11: 'Dianina laň pozná cestu do hája. Chráň ju pred lovcami.', 12: 'Janusove sochy majú dve tváre. Otoč ich všetky k zajtrajšku.', 13: 'Baranidlo rozbije bránu Kolosea, ak sa pri ňom udržíš.', 14: 'Trojo presýpacích hodín ťa bude skúšať. Buď rýchlejší než piesok.' };

// ---------- predmety úloh ----------
const GEO = {}; let MAT = null; const mat = () => MAT || (MAT = entMat(0xffffff, .2));
const STONE = 0xc8ab78, DARK = 0x6a5238, GOLD = 0xe0b040, BONE = 0xe8dcc0, WOOD = 0x6a4426;
const SHAPE = {
  stele(b) { b.add(box(), DARK, [0, .12, 0], [1.3, .24, .7]); b.add(box(), STONE, [0, .95, 0], [.95, 1.45, .28]); b.add(cyl(1, 14), STONE, [0, 1.67, 0], [.475, .28, .475], [Math.PI / 2, 0, 0]); for (let i = 0; i < 4; i++) b.add(box(), 0x40e0d0, [(i % 2 ? .08 : -.08), 1.45 - i * .26, .15], [.55 - (i % 3) * .1, .06, .03], [0, 0, 0], 1.6); },
  jar(b) { b.add(ball(1), 0xa04a28, [0, .48, 0], [.42, .5, .42]); b.add(cyl(.8, 10), 0xa04a28, [0, .98, 0], [.17, .26, .17]); b.add(tor(.14), GOLD, [0, 1.12, 0], [.2, .2, .2], [Math.PI / 2, 0, 0]); b.add(tor(.06), GOLD, [0, .55, 0], [.43, .43, .43], [Math.PI / 2, 0, 0]); b.add(ball(1), 0xd060ff, [0, 1.17, 0], .1, [0, 0, 0], 2.4); },
  bones(b) { b.add(ball(1), BONE, [-.3, .2, .1], [.2, .19, .22]); for (let i = 0; i < 5; i++) b.add(cyl(1, 5), BONE, [.1 + (i % 3) * .18, .07, -.3 + i * .14], [.04, .7, .04], [0, i * 1.3, Math.PI / 2]); b.add(cyl(1, 16), 0x8a6a40, [.35, .2, .35], [.42, .07, .42], [.5, 0, .25]); b.add(ball(1), 0x3a6ad0, [.35, .26, .36], [.2, .05, .09], [.5, 0, .25], .5); },
  cache(b) { b.add(box(), WOOD, [0, .3, 0], [1, .55, .65]); b.add(cyl(1, 12), WOOD, [0, .57, 0], [.32, 1, .32], [0, 0, Math.PI / 2]); for (const x of [-.34, .34]) b.add(box(), GOLD, [x, .42, 0], [.09, .8, .68]); b.add(box(), GOLD, [0, .55, .34], [.18, .2, .05], [0, 0, 0], 1); },
  altar(b) { b.add(box(), DARK, [0, .15, 0], [1.9, .3, 1.3]); b.add(box(), STONE, [0, .6, 0], [1.4, .65, .85]); b.add(box(), 0xa02018, [0, .95, 0], [1.6, .12, 1]); b.add(cyl(1.5, 12), GOLD, [0, 1.13, 0], [.2, .24, .2]); b.add(ball(1), 0xff3020, [0, 1.23, 0], [.26, .05, .26], [0, 0, 0], 1.4); },
  well(b) { for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; b.add(box(), i % 2 ? STONE : DARK, [Math.sin(a) * .95, .42, Math.cos(a) * .95], [.52, .84, .3], [0, a, 0]); } b.add(cyl(1, 16), 0x2a90a0, [0, .5, 0], [.85, .06, .85], [0, 0, 0], .9); for (const x of [-1.05, 1.05]) b.add(cyl(1, 6), WOOD, [x, 1.3, 0], [.09, 2.6, .09]); b.add(box(), WOOD, [0, 2.6, 0], [2.4, .12, .16]); b.add(box(), GOLD, [0, 2.3, 0], [.26, .34, .26]); b.add(ball(1), 0xffb040, [0, 2.3, 0], .19, [0, 0, 0], 3); },
  campfire(b) { for (let i = 0; i < 5; i++) b.add(cyl(1, 6), WOOD, [Math.sin(i * 1.26) * .25, .2, Math.cos(i * 1.26) * .25], [.09, .9, .09], [Math.cos(i * 1.26) * 1.1, 0, -Math.sin(i * 1.26) * 1.1]); b.add(cone(8), 0xff7a20, [0, .6, 0], [.34, .85, .34], [0, 0, 0], 3); b.add(cone(8), 0xffd050, [.08, .5, .05], [.2, .55, .2], [0, 0, 0], 3); for (let i = 0; i < 9; i++) b.add(ball(0), DARK, [Math.sin(i * .7) * .65, .08, Math.cos(i * .7) * .65], .14); },
};
const GLINT = { stele: 0x60ffe0, jar: 0xd070ff, bones: 0x80b0ff, cache: 0xffd060, altar: 0xff5030, well: 0xffb040, campfire: 0xff8030, man: 0x60d0ff };
const MAN = { b: 'hum', head: 'turban', skin: 0x8a5a38, cloth: 0xb0a080, metal: 0x8a6a4a, robe: 1 };
View.poi3d.qobj = {
  make(v, u) {
    if (u.obj === 'man') { const r = makeRig(MAN, entMat(0xffffff, .2)), g = new T.Group(); r.root.rotation.x = -1.42; r.root.position.set(0, .25, .8); g.add(r.root); g.userData.rig = r; return g; }
    const g = GEO[u.obj] || (GEO[u.obj] = (() => { const b = new PB(); (SHAPE[u.obj] || SHAPE.cache)(b); return b.geo(); })()), m = new T.Mesh(g, mat()); m.castShadow = m.receiveShadow = true; return m;
  },
  tick(v, u, o, t) {
    const d = o && o.userData; if (d && d.rig) animate(d.rig, { s: 'idle', t, T: 1 }, t, .016, {});
    if (!u.used && Math.random() < (u.obj === 'campfire' ? .5 : .16)) v.part(u.x + (Math.random() - .5), o.parent.position.y + .7 + Math.random() * .6, u.z + (Math.random() - .5), { c: d.c || (d.c = new T.Color(GLINT[u.obj] || 0xffe0a0)), vy: 1.3, l: 1, s: .22 });
  },
};
// kráčajúci človek
View.poi3d.qwalk = {
  make(v, u) { const r = makeRig(u.model, entMat(0xffffff, .2)); r.root.scale.setScalar(1.08); r.root.userData.r = r; return r.root; },
  tick(v, u, o, t) { const p = o.parent.position; o.position.set(u.x - p.x, v.g.L.hAt(u.x, u.z, p.y) - p.y, u.z - p.z); o.rotation.y = u.rot; animate(o.userData.r, { s: 'run', t, T: 1 }, t, .016, {}); },
};

// ---------- rozhranie ----------
export class UQ {
  constructor(ui) {
    this.ui = ui; this.pics = {}; const s = document.createElement('style'); s.textContent = CSS; document.head.append(s);
    addEventListener('keydown', (e) => { const n = /^(Digit|Numpad)([1-9])$/.exec(e.code); if (!n || !ui.modal) return; const b = document.querySelectorAll('#modal .uqd ~ .uqc, #modal .md > .row button'); const box = document.querySelector('#modal .uqd'); if (box && b[+n[2] - 1]) b[+n[2] - 1].click(); });
  }
  get g() { return this.ui.g; }
  portrait(pid) { if (!(pid in this.pics)) { try { this.pics[pid] = portraitArt(this.ui.app.view.r, PEOPLE[pid].model, 104); } catch (e) { console.error(e); this.pics[pid] = ''; } } return this.pics[pid]; }
  talk(pid, u) { const s = talkTo(this.g, pid); if (s && s.len) { if (u) prehovor(u); return; } if (s) zahovor(pid); this.show(s); }
  // malé okienko rozhovoru: slová sa rozsvecujú tempom reči a dlhý text sa sám posúva ako titulky; klik ukáže všetko
  okno(o, btns, X = () => this.ui.shut()) {
    const ui = this.ui, T = [].concat(o.text), slova = quo(T.join(' ')).split(' ').map(w => `<span>${esc(w)}</span>`).join(' '); let pic = o.pic; if (pic == null) { if (!(o.kluc in this.pics)) { try { this.pics[o.kluc] = portraitArt(ui.app.view.r, o.model, 104); } catch (e) { console.error(e); this.pics[o.kluc] = ''; } } pic = this.pics[o.kluc]; }
    ui.mod(`<div class="uqd"><div class="pt" style="background-image:url(${pic})"></div><div><h2>${esc(o.meno)}</h2>${o.titul ? `<div class="qn">${Tr(o.titul)}</div>` : ''}<div class="uqt" title="${Tr('Klik: ukázať celý text')}"><p>${slova}</p></div>${o.dalej || ''}</div></div>`, btns, X);
    ui.hovor = true; const m = document.getElementById('modal'); m.className = 'hov'; const box = m.querySelector('.uqt'), S = [...box.querySelectorAll('span')], cele = () => { box.classList.add('cele'); clearInterval(this.tm); }; box.onclick = cele; if (box.firstElementChild.offsetHeight <= 78) box.style.height = Math.max(40, box.firstElementChild.offsetHeight) + 'px';
    clearInterval(this.tm); let t = 0, i = 0, y = 0, last = performance.now(); this.tm = setInterval(() => { if (!box.isConnected) return clearInterval(this.tm); const n = performance.now(), dt = Math.min(.1, (n - last) / 1000); last = n; t -= dt; while (t <= 0 && i < S.length) { const w = S[i++]; w.classList.add('on'); t += .07 + w.textContent.length * .042 + (/[.!?…]/.test(w.textContent.slice(-2)) ? .34 : /,$/.test(w.textContent) ? .14 : 0); } const c = S[Math.max(0, i - 1)], ciel = Math.max(0, c.offsetTop - box.offsetTop - 27); y += (ciel - y) * Math.min(1, dt * 1.9); box.scrollTop = y; if (i >= S.length && Math.abs(ciel - y) < .6) clearInterval(this.tm); }, 33);
  }
  rewardBox(rw, title = 'Odmena') { return `<div class="uqr"><b class="t">${Tr(title)}</b>${Tr('Skúsenosti: {0}', rw.xp)} · <span class="gold">${rw.gold} ${Tr('zl.')}</span><br>${Tr('Predmet pre tvoju triedu (úroveň {0}), aspoň vzácny.', rw.lvl)}<br>${Tr('Šanca na legendárny predmet: {0}', Math.round(rw.special * 100) + PC())}</div>`; }
  show(s) {
    const ui = this.ui; if (!s) return ui.shut(); if (s.reward) return this.reward(s.reward);
    const P = PEOPLE[s.who], pic = this.portrait(s.who), choice = s.buttons.filter(b => b.sub), rest = s.buttons.filter(b => !b.sub);
    const go = (b) => () => { const n = b.go(); if (n) this.show(n); else { ui.shut(); ui._q = null; } };
    this.okno({ meno: Tr(P.name), pic, titul: s.title, text: [].concat(s.text).map(t => Tr(t)), dalej: s.rw ? this.rewardBox(s.rw) : '' }, rest.map(b => [Tr(b.label), go(b)]));
    const mb = document.querySelector('#modal .mb'); for (const c of choice) { const b = document.createElement('button'); b.className = 'uqc'; b.innerHTML = `${Tr(c.label)}<small>${Tr('Skúsenosti: {0}', c.sub.xp)} · ${c.sub.gold} ${Tr('zl.')} · ${Tr('predmet')}</small>`; b.style.marginTop = '8px'; b.onclick = () => { go(c)(); }; mb.append(b); }
    if (choice.length) mb.querySelector('.uqc').focus();
  }
  reward(r) {
    const ui = this.ui, g = this.g, it = r.item, btns = [];
    if (!r.stash) btns.push([Tr('Nasadiť'), () => { if (g.hero.inv.includes(it)) g.equip(it); ui.shut(); }]);
    btns.push([Tr(r.stash ? 'Zavrieť' : 'Nechať v inventári'), () => ui.shut()]);
    ui.mod(`<h2>${Tr('Úloha dokončená: {0}', r.q.name)}</h2><p><b>${Tr('Skúsenosti: {0}', r.rw.xp)}</b> · <span class="gold">${r.rw.gold} ${Tr('zl.')}</span></p><div class="uqi" style="border-color:${RAR[it.rar][1]}">${ui.itBody(it)}</div>${r.stash ? `<p class="mu">${Tr('Inventár je plný, predmet čaká v truhlici.')}</p>` : ''}`, btns, () => ui.shut());
    ui._q = null;
  }
  // nápis zo stély
  win(e) { this.ui.mod(`<h2>${Tr(e.title)}</h2><p>${Tr(e.text)}</p>`, [[Tr('Rozumiem'), () => this.ui.shut()]], () => this.ui.shut()); }
  // kňažka v meste: hlavný príbeh
  story(u) { const ui = this.ui, g = this.g, act = g.w.act, d = g.hero.done, z = ZONES.findIndex((_, z) => !d.includes(z)), m = mainGoal(g), rec = act === 0 ? Tr(PRIEST[z < 0 || z > 4 ? 5 : z]) : z >= 0 && z < act * 5 ? Tr('Tvoja cesta sem ešte len povedie.') : z < 0 ? Tr(TALK[15]) : z > act * 5 + 4 ? Tr('Tu si už všetko dokončil. Ďalšie dejstvo ťa čaká za Veľkou bránou.') : [Tr(TALK[z]), Tr(RADY[z])]; zahovor('story'); this.okno({ meno: Tr(u.label), model: u.model, kluc: 'n' + u.label, text: rec, dalej: `<p class="mu" style="font-size:15px;margin:4px 0"><b>${Tr(m.title)}.</b> ${esc(m.text)}</p>` }, [[Tr('Rozumiem'), () => ui.shut()]]); }
  zoneGoal() { return mainGoal(this.g).text; }
  // čiara na mapke: klik na úlohu ju k nej povedie, klik na vedenú ju vypne; id = null len prepne
  ciara(id) {
    const a = this.ui.app, s = state(this.g.hero), on = a.opt.hint !== 0; if (id == null) a.opt.hint = on ? 0 : 1; else if (on && (s.track === id || id === 'main' && !s.act[s.track])) a.opt.hint = 0; else { s.track = id; a.opt.hint = 1; }
    a.applyOpt(); this.ui._q = null; this.ui.msg(Tr(a.opt.hint ? 'Čiara k cieľu na mapke: zapnutá' : 'Čiara k cieľu na mapke: vypnutá')); this.tracker();
  }
  // cieľ na okraji obrazovky
  tracker() {
    const g = this.g, h = g.hero, s = state(h), box = document.getElementById('quest'), m = mainGoal(g), on = this.ui.app.opt.hint !== 0, tr = s.track !== 'main' && s.act[s.track] ? s.track : 'main', A = QUESTS.filter(q => s.act[q.id]).sort((a, b) => (b.id === tr) - (a.id === tr)).slice(0, 3); box.classList.add('uq');
    const nav = (id) => `<button class="nv${on && tr === id ? ' on' : ''}" data-a="nav" data-id="${id}" aria-pressed="${on && tr === id}" title="${Tr(on && tr === id ? 'Vypnúť čiaru k cieľu (N)' : 'Viesť ma sem čiarou na mapke')}">➤</button>`;
    const html = h.q.hid ? `<button data-a="hid" title="${Tr('Ukázať úlohy')}">📜 ${Tr('Úlohy')} ▸</button>` : `<button data-a="hid" title="${Tr('Skryť úlohy')}">▾</button> <button data-a="log">${Tr('Denník')} (J)</button><b>${nav('main')} ${Tr('Hlavná úloha')}: ${Tr(m.title)}</b><div>${esc(m.text)}</div>${A.map(q => `<b class="s">${nav(q.id)} ${esc(Tr(q.name))}</b><div>${esc(objective(g, q))}</div>`).join('')}`;
    if (this.ui._q === html) return; box.innerHTML = this.ui._q = html;
    for (const b of box.querySelectorAll('button')) b.onmousedown = (e) => { e.stopPropagation(); e.preventDefault(); if (b.dataset.a === 'log') this.ui.toggle('log'); else if (b.dataset.a === 'nav') this.ciara(b.dataset.id); else { h.q.hid = !h.q.hid; this.ui._q = null; this.tracker(); } };
  }
  off() { const box = document.getElementById('quest'); if (box.classList.contains('uq')) { box.classList.remove('uq'); this.ui._q = null; } }
  journal(b) {
    const g = this.g, h = g.hero, s = state(h), m = mainGoal(g), root = el('<div class="uql"></div>');
    const zap = this.ui.app.opt.hint !== 0, ved = s.track !== 'main' && s.act[s.track] ? s.track : 'main', track = (id, d) => { const on = zap && ved === id; if (on) { d.classList.add('on'); d.append(el(`<small class="gold" style="margin-right:12px">★ ${Tr('Sleduje sa')}</small>`)); } const x = el(`<button aria-pressed="${on}">${Tr(on ? 'Vypnúť sledovanie' : 'Sledovať')}</button>`); x.onclick = () => { this.ciara(id); this.ui.render(); }; d.append(x); };
    const entry = (name, z, body) => el(`<div class="e"><i>${Tr(ZONES[z].name)}</i><b>${esc(name)}</b><p>${body}</p></div>`);
    root.append(el(`<h3 style="margin-top:0">${Tr('Hlavná úloha')}</h3>`)); { const d = entry(Tr(m.title), m.z, `${esc(m.text)}<br><span class="mu">${[0, 1, 2, 3, 4].map(q => m.z - m.z % 5 + q).map(z => (h.done.includes(z) ? '✔ ' : '○ ') + Tr(MAIN[z])).join(' · ')}</span>`); track('main', d); root.append(d); }
    const A = QUESTS.filter(q => s.act[q.id]), D = QUESTS.filter(q => s.done.includes(q.id));
    root.append(el(`<h3>${Tr('Aktívne úlohy')} (${A.length})</h3>`)); if (!A.length) root.append(el(`<p class="mu">${Tr('Ľudia so značkou ! majú pre teba prácu.')}</p>`));
    for (const q of A) { const d = entry(Tr(q.name), q.z, `${esc(objective(g, q))}<br><span class="mu">${Tr('Zadáva: {0}', PEOPLE[q.giver].name)}</span>`); track(q.id, d); root.append(d); }
    root.append(el(`<h3>${Tr('Dokončené úlohy')} (${D.length}/${QUESTS.length})</h3>`)); for (const q of D) root.append(el(`<div class="e"><i>${Tr(ZONES[q.z].name)}</i>✔ ${esc(Tr(q.name))}</div>`));
    b.append(root);
  }
  // značky nad hlavami (cez menovky HUD)
  marks(put) {
    const g = this.g; if (!g.w.open) return;
    for (const u of g.uses) { if (u.role !== 'ulohy' || hyp(u.x - g.p.x, u.z - g.p.z) > 45) continue; const m = markOf(g, u.q); if (!m) continue; const id = 'qm' + u.id; put(id, u.x, g.L.hAt(u.x, u.z, g.p.y) + 3.5, u.z, '', '#fff', null, 0, null, 0); const d = this.ui.lab.get(id), sym = m === '!' ? '!' : '?', col = m === '…' ? '#a8a8a8' : '#ffd23a'; if (d.className !== 'qm') { d.className = 'qm'; d._w = 30; } if (d.textContent !== sym) d.textContent = sym; if (d._c !== col) d.style.color = d._c = col; }
  }
}
