// created by Samuel 28.12.2026
// Brány a portály sú pevné, dá sa k nim dôjsť a portál po návrate zmizne. node tools/brany.mjs [prvé semienko]
import {Game,newHero} from '../src/sim.js';
let bad=0;const F=(...a)=>{bad++;if(bad<25)console.log('CHYBA',...a)};let n=0,walks=0;
const chk=(g,lab)=>{const L=g.L;g.bariery();const bx=L.box,start=[g.p.x,g.p.z];
 const A=new Int16Array(L.flag.length);L.setBoxes([]);L.flood(start[0],start[1],9999,A);L.setBoxes(bx);const B=new Int16Array(L.flag.length);L.flood(start[0],start[1],9999,B);let cut=0;for(let k=0;k<A.length;k++)if(A[k]>=0&&B[k]<0&&L.bc[k]!==2)cut++;if(cut)F(lab,'odrezane policka',cut);
 for(const u of g.uses){n++;if(!['wp','portal','exit','npc','stash'].includes(u.kind))continue;const k=L.i(u.x,u.z);
  if(['wp','portal','exit'].includes(u.kind)){ // z ôsmich strán dôjsť na dosah a cez bránu neprejsť
   for(let a=0;a<8;a++){const x=u.x+Math.sin(a*.785)*6,z=u.z+Math.cos(a*.785)*6,i=L.i(x,z);if(i<0||B[i]<0||!L.free(x,z,.45,L.hAt(x,z)))continue;const e={x,z,y:L.hAt(x,z)};let ok=false;walks++;let P=L.path(x,z,u.x,u.z);if(!P){F(lab,u.kind,'bez cesty',a);continue}
    for(let t=0;t<400&&!ok;t++){if(Math.hypot(e.x-u.x,e.z-u.z)<u.r){ok=true;break}const q=P[0];if(!q)break;const d=Math.hypot(q.x-e.x,q.z-e.z);if(d<.25){P.shift();continue}L.move(e,(q.x-e.x)/d*.2,(q.z-e.z)/d*.2);if(L.inBox(e.x,e.z))F(lab,'vnutri brany')}
    if(!ok)F(lab,u.kind,'nedosiahol',a,Math.hypot(e.x-u.x,e.z-u.z).toFixed(2))}
   for(const b of bx){for(let o=-b.hw+.3;o<b.hw;o+=.7){const e={x:b.x+b.s*3+b.c*o,z:b.z+b.c*3-b.s*o};e.y=L.hAt(e.x,e.z);if(!L.free(e.x,e.z,.45,e.y))continue;for(let t=0;t<30;t++)L.move(e,-b.s*.2,-b.c*.2);const v=(e.x-b.x)*b.s+(e.z-b.z)*b.c,u2=Math.abs((e.x-b.x)*b.c-(e.z-b.z)*b.s);if(v<b.hd&&u2<b.hw)F(lab,'presiel cez branu',v.toFixed(2))}}
  }}
 if(!L.free(g.p.x,g.p.z,.45,L.hAt(g.p.x,g.p.z)))F(lab,'hrdina stoji v stavbe')};
const from=+process.argv[2]||0;for(let s=from;s<from+3;s++){const h=newHero('T','war');h.seed=1000+s*7919;const g=new Game(h);g.enterTown(0);chk(g,'egypt'+s);
 for(const S of g.L.sites){g.enterIsland({site:S.id});chk(g,S.id+s)} for(let z=0;z<5;z++)for(const w of [0,1,2]){h.wps[z]=[0,1,2];g.enterIsland({z,wp:w})}chk(g,'wp'+s);
 for(const S of g.L.sites){g.enterIsland({site:S.id});g.update(.03);const b=g.uses.filter(u=>u.kind==='portal').length;g.toTown();g.update(.03);if(!g.inSite||g.inSite.kind!=='city')F('T nevedie do mesta',S.id);if(S.kind==='city'){if(g.uses.filter(u=>u.kind==='portal').length!==b)F('portal v meste');continue}chk(g,'T_'+S.kind+s);g.use(g.uses.find(u=>u.kind==='portal'));g.update(.03);if(g.uses.some(u=>u.kind==='portal'))F('portal ostal');if(!g.inSite||g.inSite.id!==S.id)F('navrat inam',S.id)}g.enterIsland({z:1,wp:1});g.inSite=null;const q=g.L.regs[3].start;g.place(q.x,q.z);g.inSite=null;g.islandHome();g.update(.03);if(!g.uses.some(u=>u.kind==='portal'))F('T portal nie je');chk(g,'T'+s);const pu=g.uses.find(u=>u.kind==='portal');g.use(pu);g.update(.03);if(g.uses.some(u=>u.kind==='portal'))F('portal nezmizol');if(Math.hypot(g.p.x-q.x,g.p.z-q.z)>3)F('navrat inde');
 h.done=[0,1,2,3,4,5,6,7,8,9,10,11,12,13];for(const a of [1,2]){g.enterTown(a);chk(g,'mesto'+a+s)}
 for(let z=5;z<15;z++){h.wps[z]=[0,1,2];for(const w of [0,1,2]){g.enterZone(z,w);if(w===1)chk(g,'z'+z+s);else if(!g.L.free(g.p.x,g.p.z,.45,g.L.hAt(g.p.x,g.p.z)))F('z'+z,'start v stavbe')}g.toTown();g.update(.03);chk(g,'zT'+z);const pp=g.uses.find(u=>u.kind==='portal');if(!pp)F('T zona',z);else{g.use(pp);g.update(.03);if(g.uses.some(u=>u.kind==='portal'))F('zona portal ostal')}}
}
console.log('pouziti',n,'chodz',walks,'chyb',bad);process.exit(bad ? 1 : 0);
