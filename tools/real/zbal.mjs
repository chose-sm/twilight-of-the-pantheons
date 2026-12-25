// Zabalí prevedené modely (modely/real/*.bin + textúry) do src/real_data.js
import fs from 'fs'; const D = 'modely/real/', o = {}; let n = 0;
for (const f of fs.readdirSync(D).sort()) { const m = f.match(/^(\w+)\.(bin|c\.webp|n\.webp)$/); if (!m) continue; const b = fs.readFileSync(D + f); n += b.length; (o[m[1]] = o[m[1]] || {})[m[2][0]] = b.toString('base64'); }
fs.writeFileSync('src/real_data.js', '// Generované: node tools/real/zbal.mjs\nexport const RD = ' + JSON.stringify(o) + ';\n'); console.log(Object.keys(o).length + ' modelov, ' + (n / 1048576).toFixed(2) + ' MB');
