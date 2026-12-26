// created by Samuel 25.12.2026
// ===== Zoznamy skladieb: ktorá hudba kde hrá (prvá v zozname je vždy tá najpríznačnejšia) =====
const L = ['l_menu', 'l_oaza', 'l_agora', 'l_tiber', 'l_kovac', 'l_hviezdy'], od = (n) => [n, ...L.filter(x => x !== n)];
export const MESTO = ['l_oaza', 'l_agora', 'l_tiber'];
export const SADY = {
  menu: od('l_menu'), lobby: MESTO.map(od), // menu a mestá majú spoločnú zásobu, líšia sa len úvodnou skladbou
  z: [
    ['z_egypt', 'z_chram', 'z_hrobka'], ['z_hrobka', 'z_pust', 'z_egypt'], ['z_chram', 'z_hrobka', 'z_pust'], ['z_chram', 'z_egypt', 'z_pust'], ['z_pust', 'z_hrobka', 'z_chram'], // Níl, Údolie kráľov, chrám levice, pyramída, Duat
    ['z_more', 'z_grecko', 'z_les'], ['z_les', 'z_hades', 'z_more'], ['z_grecko', 'z_more', 'z_les'], ['z_hades', 'z_les', 'z_more'], ['z_grecko', 'z_hades', 'z_more'], // prístav, les, Akropola, Hádes, Olymp
    ['z_popol', 'z_arena', 'z_rim'], ['z_haj', 'z_popol', 'z_rim'], ['z_rim', 'z_haj', 'z_arena'], ['z_arena', 'z_rim', 'z_popol'], ['z_arena', 'z_popol', 'z_haj'], // Pompeje, háj, fórum, Koloseum, Trón času
  ],
  b: { // prvá je vlastná skladba boha, posledná je boj o život v poslednej fáze
    sobek: ['b_sobek', 'b_zivot_egypt'], anubis: ['b_anubis', 'b_zivot_egypt'], sekhmet: ['b_sekhmet', 'b_sobek', 'b_zivot_egypt'], ra: ['b_ra', 'b_anubis', 'b_zivot_egypt'], set: ['b_set', 'b_sekhmet', 'b_zivot_egypt'],
    poseidon: ['b_poseidon', 'b_zivot_grecko'], hecate: ['b_hecate', 'b_zivot_grecko'], athena: ['b_athena', 'b_poseidon', 'b_zivot_grecko'], hades: ['b_hades', 'b_hecate', 'b_zivot_grecko'], zeus: ['b_zeus', 'b_athena', 'b_zivot_grecko'],
    vulcan: ['b_vulcan', 'b_zivot_rim'], diana: ['b_diana', 'b_zivot_rim'], janus: ['b_janus', 'b_diana', 'b_zivot_rim'], mars: ['b_mars', 'b_vulcan', 'b_zivot_rim'], saturn: ['b_saturn', 'b_janus', 'b_mars', 'b_zivot_rim'],
  },
};
