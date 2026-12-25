// created by Samuel 24.12.2026
// ===== Vzhľad zón: druh krajiny, materiály, svetlo, voda, porast =====
// mode: beach = pobrežie s vodou, land = krajina s roklinami, cliff = útesy nad priepasťou
const D = { a: 'sand', b: 'gravel', p: 'slab', bAmt: 1, nat: 1, grass: 0, gc: 0x7f9a4a, small: { pebble: 1 }, big: {}, exp: 1, env: .42, sunDir: [.5, .66, -.6], haze: .5 };
const K = (o) => ({ ...D, ...o });
export const LOOKS = [
  K({ mode: 'beach', ta: 0xbb9d78, tb: 0x9c8464, tp: 0xb39c7a, tr: 0xb39a74, sky: [0x7fb0d8, 0xe6d8bc], sun: 0xffe2b4, si: 4.6, deep: 0x0e3f4a, shal: 0x4fa79a, fog: 0xb7c9c4, far: 130, grass: .22, gc: 0x8aa24e, small: { pebble: 1, shell: .5, star: .12 }, big: { rock: 1, palm: 1.1, bush: .8, reed: 1.6 } }),
  K({ mode: 'land', a: 'dirt', ta: 0xb79a74, tb: 0x9b8468, tp: 0xb09a7a, tr: 0xa07f5c, sky: [0x34507a, 0x9c7f78], sun: 0xc8d6ff, si: 3.1, fog: 0x4a5262, far: 105, env: .8, small: { pebble: 1.4, bone: .3 }, big: { rock: 2.4, bush: .2, deadtree: .3 } }),
  K({ mode: 'beach', a: 'slab', b: 'dirt', ta: 0xa88468, tb: 0x8a6450, tp: 0xb0907a, tr: 0x9a5a40, sky: [0x8a6a78, 0xe8a878], sun: 0xffc08a, si: 4.2, deep: 0x3a0708, shal: 0x93281c, fog: 0x8c5a4c, far: 105, small: { pebble: 1, bone: .4 }, big: { rock: 1.5, bush: .3, reed: .5 } }),
  K({ mode: 'land', ta: 0xc29d70, tb: 0xa6875e, tp: 0xb0966e, tr: 0xc29c66, sky: [0x7fb2e6, 0xf2dfb6], sun: 0xfff0cc, si: 4.6, fog: 0xe2cfa4, far: 150, small: { pebble: 1, bone: .15 }, big: { rock: 1.6, palm: .25, bush: .3 } }),
  K({ mode: 'land', ta: 0xa27a66, tb: 0x7c5a50, tp: 0x967868, tr: 0x7a5248, sky: [0x5a3a5c, 0xd47a60], sun: 0xffc0a0, si: 3.7, fog: 0x7a4448, far: 105, env: .8, small: { pebble: 1.3, bone: .7 }, big: { rock: 2.2, deadtree: .9, crystal: .3 } }),
  K({ mode: 'beach', ta: 0xc3b28e, tb: 0x90887a, tp: 0xa7a293, tr: 0x9a9282, sky: [0x7f9cb4, 0xc8d2d2], sun: 0xffeccc, si: 4.2, deep: 0x0a2c36, shal: 0x47817c, fog: 0x8ea3a8, far: 115, grass: .08, small: { pebble: 1.3, shell: 1, star: .5, mussel: 1.6 }, big: { rock: 2.6, wreck: 1, bush: .25 } }),
  K({ mode: 'land', a: 'dirt', b: 'grass', ta: 0x8c7a62, tb: 0x6e7460, tp: 0x7e7e78, tr: 0x7f7e76, sky: [0x3a4c74, 0x7c86a4], sun: 0xc4d0ff, si: 3.0, fog: 0x3e4a66, far: 85, env: .95, grass: 1, gc: 0x75865a, small: { pebble: .8, leaf: 1 }, big: { rock: 1.3, tree: 2.4, bush: 2.6, cart: 1 } }),
  K({ mode: 'land', a: 'dirt', b: 'grass', ta: 0xa08c70, tb: 0x87805e, tp: 0xa9a294, tr: 0xb5aa98, sky: [0x7aaee4, 0xe2e2d4], sun: 0xfff0d4, si: 5, fog: 0xc0ccd4, far: 150, grass: 1, gc: 0x98965a, small: { pebble: 1.2, leaf: .4 }, big: { rock: 1.8, olive: 1.2, cypress: .8, bush: 2.2, cart: 1 } }),
  K({ mode: 'beach', a: 'dirt', ta: 0x6e7876, tb: 0x59645f, tp: 0x74807c, tr: 0x5c6a68, sky: [0x183a38, 0x3c7464], sun: 0xa8f0d4, si: 2.7, deep: 0x02140f, shal: 0x1f6a50, fog: 0x1c3a36, far: 85, env: 1.2, small: { pebble: 1.2, bone: 1.2 }, big: { rock: 2.6, deadtree: 1, crystal: .3 } }),
  K({ mode: 'cliff', a: 'slab', b: 'gravel', ta: 0xa9abb0, tb: 0x959ca6, tp: 0xb4ae9f, tr: 0x9098a2, sky: [0x5a86cc, 0xdfe8f6], sun: 0xfff4e4, si: 4.6, fog: 0xa9bcd8, far: 130, small: { pebble: .8 }, big: { rock: 1.4, bush: .4 } }),
  K({ mode: 'cliff', a: 'dirt', b: 'gravel', ta: 0x82756e, tb: 0x5e5652, tp: 0x93867c, tr: 0x5c4e48, sky: [0x4a3230, 0xb8623c], sun: 0xffb890, si: 3.4, fog: 0x5a342a, far: 95, env: 1, small: { pebble: 1.6, bone: .5 }, big: { rock: 2.2, deadtree: .7 } }),
  K({ mode: 'beach', a: 'dirt', b: 'grass', ta: 0x847c68, tb: 0x67745c, tp: 0x868d8a, tr: 0x7c848a, sky: [0x2c4a7c, 0x84a0c8], sun: 0xcfdcff, si: 3.2, deep: 0x07182e, shal: 0x33627c, fog: 0x3a4f70, far: 95, env: 1, grass: 1, gc: 0x6c9468, small: { pebble: .8, leaf: .8 }, big: { rock: 1.3, cypress: 1.4, tree: 1.2, bush: 2.2, reed: 1, cart: 1 } }),
  K({ mode: 'cliff', a: 'slab', b: 'dirt', ta: 0xb0a6b0, tb: 0x7c7080, tp: 0xc4b8b8, tr: 0x74687c, sky: [0x382a60, 0x9a78b0], sun: 0xf0d8ff, si: 3.3, fog: 0x3a2c54, far: 100, env: 1.1, nat: 0, small: { pebble: 1 }, big: { rock: 1.1, bush: .5 } }),
  K({ mode: 'land', ta: 0xcfa87c, tb: 0xa98660, tp: 0xc2a582, tr: 0xa88462, sky: [0x7a96b8, 0xf0c89a], sun: 0xffd8a8, si: 4.7, fog: 0xc09a7c, far: 120, small: { pebble: 1, bone: .6 }, big: { rock: 1.2, cypress: .5, bush: .5 } }),
  K({ mode: 'cliff', a: 'slab', b: 'gravel', ta: 0x8a7e8c, tb: 0x5c5260, tp: 0xb49c74, tr: 0x54495c, sky: [0x281c3c, 0xa07848], sun: 0xffdca0, si: 3.3, fog: 0x2c2234, far: 105, env: 1.1, nat: 0, small: { pebble: 1.2 }, big: { rock: 1.2, crystal: .3 } }),
];
export const TOWNS = [
  K({ ...LOOKS[0], grass: .4, small: { pebble: .7, shell: .4 }, big: { rock: .9, palm: 1.8, bush: 1.2, reed: 1.6 } }),
  K({ ...LOOKS[7], big: { rock: 1.2, olive: 1.4, cypress: 1.2, bush: 2.2 } }),
  K({ ...LOOKS[11], sky: [0x7c9cc8, 0xf0c8a0], sun: 0xffd2a0, si: 4.4, fog: 0xb8a8a0, far: 130, deep: 0x0e3444, shal: 0x4b8a88, tb: 0x807c5c, gc: 0x90945c, env: .6 }),
];
export const lookOf = (L) => L.th.look || LOOKS[0];
