// created by Samuel 24.12.2026
// edited by Samuel 24.12.2026
import { build } from 'esbuild'; import fs from 'fs';
const r = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', write: false, target: 'es2020', charset: 'utf8' });
const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script'), css = fs.readFileSync('src/style.css', 'utf8');
const h = fs.readFileSync('index.src.html', 'utf8').replace('/*CSS*/', () => css).replace('/*JS*/', () => js); const out = process.argv[2] || 'index.html'; fs.writeFileSync(out, h); console.log(out, (h.length / 1024 | 0) + ' kB');
