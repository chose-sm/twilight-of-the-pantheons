// created by Samuel 31.12.2026
// ===== Tri ostrovy: čím sa líšia pri stavaní (kraje sú tu očíslované 0–4, v hre má Grécko 5–9 a Rím 10–14) =====
import { TVAR, inPoly, segD } from './tvary.js';

// L.ter: čo políčko je (kreslenie, mapa)
export const TER = { sea: 0, sand: 1, green: 2, stone: 3, river: 4, rock: 5, road: 6, paving: 7, bridge: 8, ford: 9, dune: 10, wall: 11 };
const { sand: SA, green: GR, stone: ST, rock: RO } = TER;

// úloha kraja: druh, počet miest, rozmiestnenie (siet = ďaleko od seba, rad = reťaz od brány von, stred = jedno miesto pred bránou), rozostup, polomer čistiny
const U = (kind, n, ako = 'siet', krok = 48, cl = 4, o = {}) => ({ kind, n, ako, krok, cl, ...o });

// tvar pevniny podľa mapy sveta; hrub rozšíri úzke miesta, nech sa tam zmestí kraj
const zem = (act, hrub, posun = [0, 0]) => {
  const P = TVAR[act].land;
  return (i, j, fbm) => {
    const x = (i - posun[0]) / 2 + (fbm(i / 20 + act * 31, j / 20, 3) - .5) * 13, y = (j - posun[1]) / 2 + (fbm(i / 20, j / 20 + act * 47, 3) - .5) * 13;
    if (P.some(p => inPoly(p, x, y))) return true; const p = P[0], r = hrub * (.7 + fbm(i / 15 + 5, j / 15, 2) * .6);
    for (let q = 0, w = p.length - 2; q < p.length; w = q, q += 2) if (segD(x, y, p[w], p[w + 1], p[q], p[q + 1]) < r) return true; return false;
  };
};

export const KRAJE = [
  { act: 0, zb: 0,
    ground: [GR, ST, ST, SA, SA], seeds: [[100, 232], [86, 104], [192, 76], [224, 218], [306, 128]], hb: [1.6, 4.4, 4.8, 3.2, 3.6], ha: [1.2, 3.4, 3.0, 2.0, 3.0], min: 14000, minc: 8500, hrd: 14, oazy: [2, 3, 4], jaz: [6, 0, 5, 4, 2],
    sites: [
      [['z0_city', 'city', 'Oáza Heliopolis', 48], ['z0_village', 'village', 'Rybárska osada', 18]],
      [['z1_town', 'town', 'Set-Maat', 28]], [['z2_village', 'village', 'Karavána pri skale', 18]],
      [['z3_town', 'town', 'Men-Nefer', 28]], [['z4_village', 'village', 'Posledný oheň', 18]],
    ],
    tasks: [U('wheel', 3), U('tomb', 4, 'siet', 60, 6), U('pillar', 2), U('mirror', 4), U('fire', 3)],
    // rastliny a ruiny v ceste: [bežné, pri ruinách]; sam = ako husto stoja osamelé kusy
    pr: [[['palm', 'palm', 'reed', 'figa'], ['column', 'urnbig', 'palm']], [['brokencol', 'sarcoph'], ['column', 'jackalst', 'urnbig']], [['brazierbig', 'brokencol', 'kaktus', 'kaktus'], ['column', 'lionst', 'banner']], [['palm', 'obelisksm', 'palm', 'figa'], ['column', 'pharst', 'urnbig']], [['deadtree', 'crystal', 'kaktus'], ['brokencol', 'setst', 'deadtree']]],
    sam: [.012, .007, .013, .011, .012], spare: [17, 48288, 96559, 44830, 93101, 41372],
  },
  // Grécko: polostrov na juhu (prístav), lesy, Atény, kraj mŕtvych a Olymp na severe
  { act: 1, zb: 5, zem: zem(1, 5, [0, 4]),
    ground: [GR, GR, GR, ST, ST], seeds: [[238, 250], [138, 214], [214, 146], [92, 92], [262, 60]], hb: [1.8, 3.4, 4.4, 2.6, 7.2], ha: [1.4, 3, 3.6, 2.4, 4.6], min: 11500, minc: 7000, hrd: 9, oazy: [1, 2], jaz: [3, 5, 4, 1, 3],
    sites: [
      [['z0_city', 'city', 'Delfy', 48, 'delfy'], ['z0_village', 'village', 'Zátoka sietí', 18, 'zatoka']],
      [['z1_village', 'village', 'Osada uhliarov', 18, 'uhliari']], [['z2_town', 'town', 'Dolné Atény', 28, 'ateny']],
      [['z3_village', 'village', 'Posledný prievozník', 18, 'prievoz']], [['z4_town', 'town', 'Dion pod Olympom', 28, 'dion']],
    ],
    tasks: [U('majak', 3, 'siet', 48, 5, { breh: 1 }), U('bylina', 3, 'okolo', 34, 4), U('sova', 1, 'stred', 20, 9), U('kapitan', 3, 'siet', 48, 6), U('hrom', 3, 'okolo', 34, 6)],
    skaly: (r, i, j, fbm) => {
      if (r === 0) return [fbm(i / 13 + 7, j / 13, 3) > .75, fbm(i / 28, j / 28 + 3, 3) < .43 ? SA : GR];
      if (r === 1) return [fbm(i / 12 + 3, j / 12 + 9, 3) > .74, fbm(i / 24 + 5, j / 24, 3) > .62 ? ST : GR];
      if (r === 2) return [fbm(i / 15 + 21, j / 15, 3) > .73, fbm(i / 22, j / 22 + 8, 3) > .6 ? ST : GR];
      if (r === 3) return [Math.abs(fbm(i / 25 + 3, j / 25 + 11, 3) - .5) < .02 && fbm(i / 16 + 9, j / 16, 2) > .42 || fbm(i / 9, j / 9 + 5, 2) > .8, fbm(i / 20 + 40, j / 20, 3) > .58 ? GR : ST];
      return [fbm(i / 14, j / 14 + 31, 3) > .7, fbm(i / 24 + 5, j / 24, 3) < .46 ? GR : ST];
    },
    pr: [[['olive', 'cypress', 'olive', 'reed'], ['greekcol', 'amphora', 'brokencol', 'anchor']], [['tree', 'tree', 'tree', 'mushroom'], ['brokencol', 'hecatest', 'greekcol']], [['olive', 'olive', 'cypress'], ['greekcol', 'brokencol', 'athenast', 'amphora']], [['deadtree', 'deadtree', 'crystal'], ['brokencol', 'skullpile', 'greekcol']], [['cypress', 'cypress', 'olive', 'crystal'], ['greekcol', 'zeusst', 'brokencol', 'brazierbig']]],
    sam: [.013, .022, .015, .012, .012], spare: [17, 7924, 15831],
  },
  // Rím: čižma od Vezuvu na juhovýchode po Saturnovu horu na severe
  { act: 2, zb: 10, zem: zem(2, 11, [0, 4]),
    ground: [ST, GR, GR, SA, ST], seeds: [[304, 236], [228, 164], [160, 104], [78, 82], [166, 36]], hb: [2.0, 3.6, 3.4, 4.2, 6.4], ha: [2.2, 3, 2, 2.4, 4.4], min: 10500, minc: 6400, hrd: 9, oazy: [1, 2], jaz: [1, 6, 4, 2, 0],
    sites: [
      [['z0_city', 'city', 'Ostrov na Tibere', 48, 'rim'], ['z0_village', 'village', 'Tábor utečencov', 18, 'utecenci']],
      [['z1_village', 'village', 'Osada Nemi', 18, 'nemi']], [['z2_town', 'town', 'Subura', 28, 'subura']],
      [['z3_town', 'town', 'Gladiátorské mesto', 28, 'ludus']], [['z4_village', 'village', 'Posledná hodina', 18, 'hodina']],
    ],
    tasks: [U('ventil', 3, 'rad', 17, 4), U('lan', 4, 'rad', 24, 4), U('janus', 1, 'stred', 20, 9), U('baran', 1, 'cesta', 44, 5), U('hodiny', 3, 'siet', 48, 6)],
    skaly: (r, i, j, fbm) => {
      if (r === 0) { const v = fbm(i / 24 + 3, j / 24 + 11, 3); return [Math.abs(v - .5) < .017 && fbm(i / 14 + 9, j / 14, 2) > .42 || fbm(i / 11, j / 11 + 5, 3) > .77, v < .4 ? GR : ST]; }
      if (r === 1) return [fbm(i / 13 + 3, j / 13 + 9, 3) > .75, fbm(i / 24 + 5, j / 24, 3) > .66 ? ST : GR];
      if (r === 2) return [fbm(i / 14 + 21, j / 14, 3) > .75, fbm(i / 22, j / 22 + 8, 3) > .56 ? ST : GR];
      if (r === 3) return [fbm(i / 13, j / 13 + 31, 3) > .75, fbm(i / 24 + 5, j / 24, 3) < .44 ? GR : SA];
      return [fbm(i / 12, j / 12 + 61, 3) > .71, ST];
    },
    pr: [[['deadtree', 'lavarock', 'olive', 'cypress'], ['romancol', 'brokencol', 'ashman', 'amphora']], [['cypress', 'tree', 'tree', 'cypress'], ['romancol', 'stagst', 'brokencol']], [['cypress', 'olive', 'cypress'], ['romancol', 'augst', 'brokencol', 'banner']], [['cypress', 'olive', 'olive'], ['romancol', 'banner', 'weaponrack', 'marsst']], [['crystal', 'deadtree', 'cypress'], ['romancol', 'hourglass', 'gearst', 'brokencol']]],
    sam: [.012, .018, .014, .011, .01], spare: [17, 7924, 15831],
  },
];
