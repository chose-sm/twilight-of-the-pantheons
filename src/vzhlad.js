// created by Samuel 24.12.2026
// edited by Samuel 27.12.2026
// ===== Ktoré realistické telo patrí ktorej postave =====
import { MOBS, BOSSES, ACTS } from './data.js';
// n = telo, b = iný druh kostry, tc = farba látok, tm = celkový nádych, br = jas, s = veľkosť, w = šírka, ex = doplnky, sk = farba hadieho chvosta, ek = žiara sýtych miest textúry (runy, žeravé pukliny, oči), mt = matnosť (1 = drsný kameň bez kovu)
export const IM = {
  // Egypt
  skel: { n: 'kost' }, skelb: { n: 'kost', tm: 0xd8e0e8 }, mummy: { n: 'mumia' }, jackal: { n: 'sakal', tc: 0x2f7a6a }, priest: { n: 'farao' }, ushabti: { n: 'usebti' }, scorp: { n: 'skorpion', s: 1.05 }, cobra: { n: 'hadi', ek: 1.8, br: 2.2, sk: 0x443826 }, hyena: { n: 'hyena', s: 1.05 },
  scarab: { n: 'skarab', s: 1.05 }, croc: { n: 'kroko', s: .32, br: 1.35 },
  // Grécko
  satyr: { n: 'satyr', tc: 0x7a5230 }, satyrb: { n: 'satyr', tc: 0x4a6a3a, tm: 0xd8d8c8 }, harpy: { n: 'harpya' }, cyclops: { n: 'kyklop', tm: 0xe8c8a8, br: 1.6, mt: .7 }, mino: { n: 'mino', w: 1.12, tc: 0x8a2a1a }, gorgon: { n: 'gorgona', ex: ['hady'], tc: 0x8a7a50, sk: 0x4a6a34 }, hoplite: { n: 'spart', tc: 0x4a6a9a, tm: 0xd0d4d8 }, shade: { n: 'prizrak', tm: 0xb0f0d8, br: 7 }, hound: { n: 'pes', s: 1.1, br: 2.6 }, lampad: { n: 'bohyna', tc: 0x6a4a9a }, triton: { n: 'triton', tc: 0x3a6a7a, sk: 0x2f6a6a },
  crab: { n: 'krab', s: .98, br: .8 },
  // Rím
  ember: { n: 'uhlik', b: 'hum', s: .8, sw: 1, br: 1.15, ek: 2.4 },
  legion: { n: 'roman' }, pilum: { n: 'roman', tc: 0x5a6a9a }, gladi: { n: 'gladi' }, wolf: { n: 'vlk', s: 1.08 }, lemur: { n: 'prizrak', tm: 0xb8b8ff, br: 9 }, golem: { n: 'golem', b: 'quad', s: 1.75, br: 1.8, ek: 1.5, mt: 1 }, augur: { n: 'plaga' }, vestal: { n: 'bohyna', tc: 0xf0e4d0 }, strix: { n: 'orol', tm: 0x8a6a78, s: 1.05 }, centur: { n: 'roman', w: 1.08, tm: 0xfff0d0 }, golden: { n: 'spart', tc: 0xc08a30, tm: 0xffd070, br: 1.25 }, chrono: { n: 'prizrak', tm: 0xffc870, br: 8 },
  // privolaní spojenci
  a_legion: { n: 'roman', tm: 0xffd8a0, br: 1.4 }, a_wolf: { n: 'vlkm', s: .92 }, a_skel: { n: 'kost', tm: 0xb0f0d0 }, a_guard: { n: 'anubis', tm: 0x90e0c0, w: 1.1 },
  // bohovia
  sobek: { n: 'sobek', w: 1.1 }, anubis: { n: 'anubis', w: 1.05 }, sekhmet: { n: 'sekhmet', tc: 0xb03028, ex: ['kotuc'], ky: .3, kz: -.16 }, ra: { n: 'ra', tc: 0xf4ead0, ex: ['kotuc'], ky: .42 }, set: { n: 'set', tc: 0x5a2a4a },
  poseidon: { n: 'poseidon', tc: 0x2a6a90, ex: ['sarpa'], xc: 0x2a7090, w: 1.06 }, hecate: { n: 'hecate', tc: 0x5a3a8a }, athena: { n: 'rytierka', tm: 0xffe8b8 }, hades: { n: 'lich', br: 1.7 }, zeus: { n: 'zeus', tc: 0xf0ece0, ex: ['sarpa'], xc: 0xe8e4d8, w: 1.08 },
  vulcan: { n: 'kovac' }, diana: { n: 'nyra' }, janus: { n: 'janus', tc: 0x7a4a9a }, mars: { n: 'mars', w: 1.08 }, saturn: { n: 'saturn', ex: ['koruna'], kx: .035, ky: .21 },
};
export const HERO = { war: { n: 'spart' }, ran: { n: 'elf' }, mag: { n: 'bohyna' }, nec: { n: 'druid' } };
for (const k in IM) { const m = MOBS[k] || BOSSES[k]; if (m) m.model.im = IM[k]; }
// obyvatelia miest: ženy, obchodníci, kováči
const NPC = [[{ n: 'bohyna', tc: 0xf0ece0 }, { n: 'farao' }, { n: 'kovac' }], [{ n: 'bohyna', tc: 0xd8d0f0 }, { n: 'muz', tc: 0x7a4a2a, ex: ['sarpa'], xc: 0x8a5a34 }, { n: 'kovac', tm: 0xe8e0d8 }], [{ n: 'bohyna', tc: 0x8a2a4a }, { n: 'roman', tc: 0x6a3a7a }, { n: 'kovac', tm: 0xf0d8c8 }]];
ACTS.forEach((a, i) => (a.npcs || []).forEach(([, role, model]) => { const k = ['story', 'shop', 'smith'].indexOf(role); if (k >= 0) model.im = NPC[i % 3][k]; }));
