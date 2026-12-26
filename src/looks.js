// created by Samuel 24.12.2026
// edited by Samuel 25.12.2026
// ===== Vzhľad zón: druh krajiny, materiály, svetlo, voda, porast =====
// mode: beach = pobrežie s vodou, land = krajina s roklinami, cliff = útesy nad priepasťou
// fogV hustota nízkej hmly (0 = bez), fogC jej farba, refl sila odrazu podlahy, expo násobok expozície, lift zdvih tieňov (0 až .1)
// sky[0] farbí tiene (obloha nad hlavou), sun osvetlené plochy: majú byť protikladné, teplé proti studenému
// det kôpky drobností na prázdnej zemi: rubble kamienky, dry suchá tráva a vetvičky, flora kvety, shards črepy; [množstvo, farba]
const D = { fogV: 0, fogC: 0xb8c4cc, refl: 0, expo: 1, lift: .02, a: 'sand', b: 'gravel', p: 'slab', bAmt: 1, nat: 1, grass: 0, gc: 0x7f9a4a, small: { pebble: 1 }, big: {}, det: {}, exp: 1, env: .42, sunDir: [.5, .66, -.6], haze: .5 };
const K = (o) => ({ ...D, ...o });
export const LOOKS = [
  // 0 Brehy Nílu: neskoré ráno, tyrkysová voda, zelené trsy
  K({ mode: 'beach', ta: 0xb89a74, tb: 0x94805f, tp: 0xb09c80, tr: 0xb39a74, sky: [0x6aa6e0, 0xe2dcc6], sun: 0xffe0ae, si: 4.5, env: .5, deep: 0x0b4250, shal: 0x4fb0a0, fog: 0xb7c9c4, far: 130, fogC: 0xe8dcc0, sunDir: [.52, .68, -.52], grass: .3, gc: 0x86a24a, small: { pebble: 1, shell: .5, star: .12 }, big: { rock: 1, palm: 1.1, bush: .9, reed: 1.8 }, det: { dry: [.8, 0x9aa05a], rubble: .4, shards: .2, flora: [.25, 0xe8f0f8] } }),
  // 1 Anubis: mesačná noc nad pohrebiskom, studený kameň, zelené pochodne
  K({ mode: 'land', a: 'dirt', b: 'clay', ta: 0xa2937e, tb: 0x8a8078, tp: 0x928e8a, tr: 0x8c8078, sky: [0x3e62a8, 0x94829a], sun: 0xd2deff, si: 3.1, fog: 0x4a5670, far: 105, env: .9, expo: .98, lift: .025, fogV: .22, fogC: 0x7c94c8, sunDir: [.1, .72, -.7], small: { pebble: 1.4, bone: .3 }, big: { rock: 2.4, bush: .2, deadtree: .3 }, det: { rubble: .7, dry: [.6, 0x8c8a70], shards: .3 } }),
  // 2 Sekhmet: krvavý podvečer, nízke horúce slnko, červené tiene
  K({ mode: 'beach', a: 'slab', b: 'clay', ta: 0xaa8a74, tb: 0x8c5e4c, tp: 0xb4947c, tr: 0xa05e46, sky: [0x7c6a90, 0xe8a07c], sun: 0xffb478, si: 4.4, env: .62, deep: 0x3a0708, shal: 0x93281c, fog: 0x8c5044, far: 105, expo: 1, lift: .03, fogV: .1, fogC: 0xd8784c, sunDir: [.7, .5, -.51], small: { pebble: 1, bone: .4 }, big: { rock: 1.5, bush: .3, reed: .5 }, det: { rubble: .8, dry: [.6, 0xa08850], shards: .5 } }),
  // 3 Ra: poludnie, zlatý leštený kameň, hlboké modré nebo
  K({ mode: 'land', p: 'marble', b: 'clay', ta: 0xb39266, tb: 0x9c7f5a, tp: 0xa08a68, tr: 0xb89464, sky: [0x5c9cec, 0xf2dfb6], sun: 0xfff0cc, si: 4.5, env: .5, fog: 0xe2cfa4, far: 150, refl: .4, fogC: 0xf0dcb0, sunDir: [.42, .78, -.46], small: { pebble: 1, bone: .15 }, big: { rock: 1.6, palm: .25, bush: .3 }, det: { dry: [.7, 0xb09a58], rubble: .5, shards: .3 } }),
  // 4 Set: púštna búrka, červená popraskaná zem a fialové tiene
  K({ mode: 'land', a: 'clay', b: 'sand', ta: 0x9c7663, tb: 0x9c7460, tp: 0x94807c, tr: 0x82594c, sky: [0x6a5aa8, 0xd08468], sun: 0xffc8a0, si: 3.8, fog: 0x7c5058, far: 105, env: .9, expo: 1.06, lift: .035, fogV: .16, fogC: 0xb07880, sunDir: [.66, .56, -.5], small: { pebble: 1.3, bone: .7 }, big: { rock: 2.2, deadtree: .9, crystal: .3 }, det: { rubble: .9, dry: [.7, 0x9c7a58] } }),
  // 5 Poseidon: jasný veterný deň, mokrý sivý kameň, svieža tyrkysová
  K({ mode: 'beach', ta: 0xb8aa8c, tb: 0x87867e, tp: 0x9ea5a0, tr: 0x8e908a, sky: [0x5a9cd0, 0xcfe0e4], sun: 0xfff0d4, si: 4.2, env: .55, deep: 0x06303f, shal: 0x3f9490, fog: 0x8eabb4, far: 115, fogC: 0xc8d8dc, sunDir: [.5, .7, -.5], grass: .1, gc: 0x8a9c60, small: { pebble: 1.3, shell: 1, star: .6, mussel: 1.6 }, big: { rock: 2.6, wreck: 1, bush: .25 }, det: { rubble: .8, dry: [.6, 0x7c8c62] } }),
  // 6 Hekaté: čarovný nočný les, mesiac spoza stromov, fialové kvety
  K({ mode: 'land', a: 'dirt', b: 'grass', ta: 0x8a7a66, tb: 0x6e7a5e, tp: 0x74767e, tr: 0x7c7c80, sky: [0x4a58a0, 0x8a88b0], sun: 0xd0dcff, si: 3.2, fog: 0x3e4a6a, far: 85, env: 1.05, expo: 1, lift: .03, fogV: .18, fogC: 0x7c8cc8, sunDir: [-.05, .74, -.67], grass: 1, gc: 0x7a9458, small: { pebble: .8, leaf: 1 }, big: { rock: 1.3, tree: 2.4, bush: 2.6, cart: 1 }, det: { flora: [1.1, 0xa87ce8], dry: [.3, 0x7c8258], rubble: .3 } }),
  // 7 Aténa: slnečný olivový háj, biely mramor, modré tiene
  K({ mode: 'land', a: 'dirt', b: 'grass', p: 'marble', ta: 0xa08a6c, tb: 0x84825a, tp: 0x989389, tr: 0xb2a99a, sky: [0x5ca0ec, 0xe2e6dc], sun: 0xfff0d4, si: 4.8, env: .5, fog: 0xc0ccd4, far: 150, refl: .4, fogC: 0xe0e4e4, sunDir: [.46, .74, -.5], grass: 1, gc: 0x90a050, small: { pebble: 1.2, leaf: .4 }, big: { rock: 1.8, olive: 1.2, cypress: .8, bush: 2.2, cart: 1 }, det: { flora: [1, 0xf4ead0], dry: [.4, 0xa8a060], rubble: .4 } }),
  // 8 Hádes: zelené podsvetie, svetlo duší na sivom kameni a bledých kostiach
  K({ mode: 'beach', a: 'dirt', b: 'clay', ta: 0x7c7a74, tb: 0x685e5a, tp: 0x908e8c, tr: 0x646664, sky: [0x1c5a50, 0x4c9474], sun: 0xbef0d4, si: 2.6, deep: 0x02140f, shal: 0x1f6a50, fog: 0x173a32, far: 85, env: 1.1, expo: .98, lift: .03, fogV: .26, fogC: 0x3a9a78, sunDir: [-.08, .72, -.69], small: { pebble: 1.2, bone: 1.2 }, big: { rock: 2.6, deadtree: 1, crystal: .3 }, det: { rubble: .9, dry: [.5, 0x74706a] } }),
  // 9 Zeus: nad oblakmi, žiarivý leštený mramor a azúr
  K({ mode: 'cliff', a: 'slab', b: 'gravel', p: 'marble', ta: 0x9a9ea8, tb: 0x8c939e, tp: 0x9ea0a2, tr: 0x9098a2, sky: [0x4c84dc, 0xdfe8f6], sun: 0xfff0d6, si: 4.5, env: .5, fog: 0xa9bcd8, far: 130, refl: .75, fogC: 0xd0dcf0, sunDir: [.44, .76, -.48], small: { pebble: .8 }, big: { rock: 1.4, bush: .4 }, det: { rubble: .4, flora: [.6, 0xb8d0ff] } }),
  // 10 Vulkán: čierny popraskaný čadič, žeravé škáry, studená obloha proti ohňu
  K({ mode: 'cliff', a: 'clay', b: 'gravel', ta: 0x6c6666, tb: 0x565254, tp: 0x8c827c, tr: 0x5a504e, sky: [0x4c6484, 0xb87a5c], sun: 0xffc8a0, si: 3.6, fog: 0x4e3a38, far: 95, env: 1, expo: 1.1, lift: .04, fogV: .16, fogC: 0xb0705a, sunDir: [.6, .6, -.53], small: { pebble: 1.6, bone: .5 }, big: { rock: 2.2, deadtree: .7 }, det: { rubble: 1.2, dry: [.25, 0x6a5c50] } }),
  // 11 Diana: strieborná mesačná noc v háji, biele kvety
  K({ mode: 'beach', a: 'dirt', b: 'grass', ta: 0x867a68, tb: 0x647a62, tp: 0x7a828a, tr: 0x7c848a, sky: [0x4870ae, 0x9cb0cc], sun: 0xe0e8ff, si: 3.3, deep: 0x07182e, shal: 0x33627c, fog: 0x3f5678, far: 95, env: 1.05, expo: 1, lift: .025, fogV: .2, fogC: 0x94b0dc, sunDir: [.06, .74, -.67], grass: 1, gc: 0x72a070, small: { pebble: .8, leaf: .8 }, big: { rock: 1.3, cypress: 1.4, tree: 1.2, bush: 2.2, reed: 1, cart: 1 }, det: { flora: [1.1, 0xe4ecff], dry: [.3, 0x849870], rubble: .3 } }),
  // 12 Janus: súmrak dvoch svetov, teplé zlaté svetlo proti fialovej priepasti
  K({ mode: 'cliff', a: 'slab', b: 'dirt', p: 'marble', ta: 0xa8a0aa, tb: 0x7c7280, tp: 0xaca2a0, tr: 0x786e80, sky: [0x5450a8, 0xb08cb0], sun: 0xffe0b8, si: 3.5, fog: 0x3e3060, far: 100, env: 1.05, expo: 1.04, lift: .03, fogV: .16, fogC: 0x9080c8, refl: .8, sunDir: [.68, .56, -.46], nat: 0, small: { pebble: 1 }, big: { rock: 1.1, bush: .5 }, det: { rubble: .7 } }),
  // 13 Mars: prašné cvičisko v podvečernom slnku, chladné tiene
  K({ mode: 'land', b: 'clay', ta: 0xc09c74, tb: 0xa07e5e, tp: 0xb8a28a, tr: 0xa68464, sky: [0x5c88c4, 0xf0c89a], sun: 0xffd6a4, si: 4.5, env: .5, fog: 0xc09a7c, far: 120, fogV: .08, fogC: 0xe0b890, sunDir: [.7, .54, -.46], small: { pebble: 1, bone: .6 }, big: { rock: 1.2, cypress: .5, bush: .5 }, det: { dry: [.9, 0xb0985c], rubble: .6, shards: .3 } }),
  // 14 Saturn: temná hala času nad hviezdami, úzke zlaté svetlo a hlboké fialové tiene
  K({ mode: 'cliff', a: 'slab', b: 'gravel', p: 'marble', ta: 0x7c7488, tb: 0x605868, tp: 0xa88c60, tr: 0x5c5468, sky: [0x32286c, 0x8c6844], sun: 0xffd48c, si: 3.1, fog: 0x241c34, far: 105, env: .85, expo: .96, lift: .025, fogV: .14, fogC: 0x7a62a8, refl: .8, sunDir: [.4, .58, -.71], nat: 0, small: { pebble: 1.2 }, big: { rock: 1.2, crystal: .3 }, det: { rubble: .8 } }),
];
export const TOWNS = [
  K({ ...LOOKS[0], grass: .4, small: { pebble: .7, shell: .4 }, big: { rock: .9, palm: 1.8, bush: 1.2, reed: 1.6 }, det: { dry: [.8, 0x9aa05a], shards: .4, flora: [.6, 0xf0b0b8] } }),
  K({ ...LOOKS[7], refl: .3, big: { rock: 1.2, olive: 1.4, cypress: 1.2, bush: 2.2 } }),
  K({ ...LOOKS[11], tp: 0x8c8c88, sky: [0x6498dc, 0xf0c8a0], sun: 0xffd2a0, si: 4.3, fog: 0xb8a8a0, far: 130, deep: 0x0e3444, shal: 0x4b8a88, tb: 0x807c5c, gc: 0x90945c, env: .6, expo: 1, lift: .02, fogV: .06, fogC: 0xe0c0a0, sunDir: [.68, .56, -.47], det: { flora: [.8, 0xe88a6a], dry: [.6, 0xa89a60], rubble: .3 } }),
];
export const lookOf = (L) => L.th.look || LOOKS[0];
