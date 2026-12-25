import fs from 'fs'; const D={},d=new URL('./von/',import.meta.url); let t=0;
for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.mp3')).sort()){const b=fs.readFileSync(new URL(f,d)),n=f.slice(0,-4);t+=b.length;D[n]={L:+fs.readFileSync(new URL(n.replace(/_b$/,'')+'.txt',d),'utf8'),b:b.toString('base64')}}
fs.writeFileSync(new URL('../../src/hudba_data.js',import.meta.url),'export const HD='+JSON.stringify(D)+';\n');console.log(Object.keys(D).length,'skladieb',(t/1e6).toFixed(1)+' MB');
