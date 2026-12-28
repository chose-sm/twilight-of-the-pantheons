// created by Samuel 24.12.2026
// edited by Samuel 27.12.2026
import { build } from 'esbuild'; import fs from 'fs';
const r = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', write: false, target: 'es2020', charset: 'utf8' });
let js = r.outputFiles[0].text; const css = fs.readFileSync('src/style.css', 'utf8');
// ---- veľké dáta (hudba, zvuky, modely, obrázky) idú mimo programu: úspornejší zápis (7 bitov na znak namiesto 6) a po častiach, nech vidno postup načítania ----
// znaky, ktoré v texte stránky nesmú byť, sa spoja s ďalšími 7 bitmi do jedného dvojbajtového znaku
const ZLE = [0, 10, 13, 34, 60, 92], IDX = new Map(ZLE.map((c, i) => [c, i]));
function zabal(b) { const o = []; let q = 0, n = 0, i = 0; const seven = () => { if (n < 7 && i < b.length) { q = q << 8 | b[i++]; n += 8; } if (n <= 0) return -1; let v; if (n >= 7) { n -= 7; v = q >> n & 127; q &= (1 << n) - 1; } else { v = q << 7 - n & 127; n = 0; } return v; }; for (let v; (v = seven()) >= 0;) { const k = IDX.get(v); if (k == null) o.push(v); else { const w = seven(); o.push(128 + k * 128 + (w < 0 ? 0 : w)); } } let s = ''; for (let j = 0; j < o.length; j += 8192) s += String.fromCharCode(...o.slice(j, j + 8192)); return s; }
const D = []; js = js.replace(/([{,])("[^"\\]{1,40}"|[\w$]{1,40}):"([A-Za-z0-9+/]{1500,}={0,2})"/g, (m, a, k, s) => { const b = Buffer.from(s, 'base64'); if (b.toString('base64') !== s) return m; D.push([b.length, zabal(b)]); return `${a}get ${k}(){return SUMDATA(${D.length - 1})}`; });
js = js.replace(/<\/script/g, '<\\/script'); const suma = D.reduce((a, d) => a + d[1].length, 0) || 1; let casti = '', c = [], n = 0, z = 0;
const von = () => { if (!c.length) return; casti += `<script>$Q.push(${c.map(d => `[${d[0]},"${d[1]}"]`).join(',')});$P(${(n / suma * 70).toFixed(1)})</script>\n`; c = []; z = 0; }; for (const d of D) { c.push(d); n += d[1].length; z += d[1].length; if (z > 9e5) von(); } von();
const h = fs.readFileSync('index.src.html', 'utf8').replace('/*CSS*/', () => css).replace('<!--DATA-->', () => casti).replace('/*JS*/', () => js); const out = process.argv[2] || 'index.html'; fs.writeFileSync(out, h); console.log(out, (Buffer.byteLength(h) / 1024 | 0) + ' kB,', D.length, 'častí dát');
