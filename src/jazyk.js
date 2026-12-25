// created by Samuel 24.12.2026
// edited by Samuel 24.12.2026
// ===== Jazyky. Slovenský text je zároveň kľúč, preklady sú v slova.js =====
import { SLOVA } from './slova.js';
export const LANGS = [['en', 'English'], ['sk', 'Slovenčina'], ['de', 'Deutsch']];
export let LANG = 'en';
export const setLang = (l) => { LANG = LANGS.some(q => q[0] === l) ? l : 'en'; return LANG; };
export const MISS = new Set();
// desatinná čiarka mimo angličtiny
export const dec = (v) => LANG === 'en' ? String(v) : String(v).replace('.', ',');
// Tr('Vlna {0}/3', 2) alebo Tr(['Vlna {0}/3', 2]); hodnoty, ktoré sú text, sa tiež preložia
export function Tr(s, ...a) {
  if (Array.isArray(s)) return Tr(...s); if (typeof s === 'number') return dec(s); if (typeof s !== 'string') return s;
  let r = s; if (LANG !== 'sk') { const q = SLOVA[s]; if (q) r = q[LANG === 'en' ? 0 : 1]; else MISS.add(s); }
  return a.length ? r.replace(/\{(\d)\}/g, (_, i) => Tr(a[i])) : r;
}
export const quo = (s) => LANG === 'en' ? `“${s}”` : `„${s}“`;
export const PC = () => LANG === 'en' ? '%' : ' %';
