// Kylän uusi alku ja remontit. Kylä voi aloittaa alusta: tasot ja kylän kassa nollautuvat, ja tulot kaksinkertaistuvat pysyvästi. Yhtä paikkaa ei voi kasvattaa heti valmiiksi rahalla, vaan remontti vie aikaa
(function(g){
const G=g.GAME,D=g.DATA,S=()=>G.S,C=()=>G.CR,now=()=>G.now(),EC=D.eco;
// ---------- kylän uusi alku ----------
G.tahti=r=>S().tah[r.i]||0;G.tahNeed=r=>r.cv*Math.pow(10,EC.ta[0]+EC.ta[1]*G.tahti(r));G.tahK=r=>{const v=S().runR[r.i];return v>1?Math.max(0,Math.min(1,Math.log10(v/r.c0)/Math.log10(G.tahNeed(r)/r.c0))):0};
G.tahOk=r=>r.i<S().reg&&S().runR[r.i]>=G.tahNeed(r);
G.tahPalkka=r=>{const t=G.tahti(r);return{m:8+2*Math.min(t,16),k:20+5*Math.min(t,16),ark:t%5===4?2:t%2?1:0}};
G.uusiAlku=r=>{if(!G.tahOk(r))return null;const s=S(),o=G.tahPalkka(r);s.tah[r.i]=G.tahti(r)+1;for(const z of r.biz){const b=s.biz[z.id];if(b)s.biz[z.id]={n:0,p:0,ml:b.ml||0,up:0};delete re()[z.id]}s.kas[r.i]=G.alkuP(r);s.runR[r.i]=0;s.best[r.i]=0;G.muikku(o.m);G.addKahvi(o.k,1);C().ark[o.ark]++;G.addXp(40);G.inc('uusialku');G.touch();G.emit('tahti',r,s.tah[r.i]);return o};
// ---------- remontti: paikka on kiinni remontin ajan, taso säilyy ja tuotto kasvaa pysyvästi puolella ----------
const re=()=>C().re||={};G.rem=z=>re()[z.id]||null;const AI=[2,4,8,15,25,40,60,90,120,150];
G.uAika=z=>(AI[Math.min(9,G.uN(z))]+(G.uN(z)>9?30*Math.min(3,G.uN(z)-9):0))*60*(C().ura>=6?.75:1);G.uHinta=z=>G.minsC(2+1.2*Math.min(10,G.uN(z)),z.r);G.uMax=()=>C().ura>=9?3:2;G.uTyot=()=>Object.keys(re()).length;
const ok0=G.uOk;G.uTaso=ok0;G.uOk=z=>ok0(z)&&!G.rem(z)&&G.uTyot()<G.uMax();
G.uudista=z=>{const b=S().biz[z.id];if(!G.uOk(z)||b.kii>0||!G.payR(z.r,G.uHinta(z)))return null;const t=G.uAika(z);re()[z.id]={s:now(),e:now()+t*1000};b.rem=1;b.kii=t;b.run=0;G.touch();G.emit('remAlku',z,t);return{t,n:G.uNimi(z),a:G.alaOf(z)}};
// valmis: palkinto tulee, kun ovet aukeavat
const valmis=z=>{const o=G.uPalkka(z),n=G.uNimi(z),a=G.alaOf(z),c=C(),b=S().biz[z.id];delete re()[z.id];if(b){b.rem=0;b.kii=0}c.u[z.id]=G.uN(z)+1;const r={n,k:G.addKahvi(o.k,1),m:G.muikku(o.m),l:G.leima(a,o.l),a,ark:o.ark};if(o.ark>=0)c.ark[o.ark]++;G.inc('uud');G.touch();G.emit('uud',z,r);return r};
G.remTick=()=>{const t=now();for(const id in re())if(re()[id].e<=t)valmis(D.bi[id])};
const t0=G.tick;let q=0;G.tick=dt=>{const r=t0(dt);if((q+=dt)>=1){q=0;G.remTick()}return r};const o0=G.offline;G.offline=()=>{const r=o0();G.remTick();return r};
const e0=G.elect;G.elect=()=>{const n=e0();if(n)C().re={};return n};
})(globalThis);
