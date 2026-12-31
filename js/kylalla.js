// Kylällä: kyläläiset kävelevät raittia pitkin kokonaisina hahmoina. Sama hahmo juttelee, kun häntä napauttaa, ja jatkaa sitten matkaansa.
// Kello ratkaisee, kuka on liikkeellä: isäntä aikaisin, nuoriso illalla, yöllä vain harva
(function(g){
g.GAME.kelUI();const G=g.GAME,U=g.UI,M=g.MAP,D=g.DATA,SAT=g.SAT,L=g.LOCAL,S=()=>G.S,X=()=>G.S.x,R=Math.random,INK='#29333b';
const HEREILLA={isanta:[4,20],mummo:[5,20],nuori:[10,26],naapuri:[6,24],valtuutettu:[8,21],turisti:[8,22],myyja:[8,20],poliisi:[0,24],tonttu:[0,24]};
const hereilla=U.hereilla=(c,h=G.tunti())=>{const q=HEREILLA[c]||[6,23];return h>=q[0]&&h<q[1]||h+24<q[1]};
// ---------- kuka tulee vastaan ja millä asialla: sisältö valitaan jo kartalla, jotta naama ja puhe ovat samalta ihmiseltä ----------
const juttu=()=>{const s=X().ph.seen,A=SAT.meet,o=i=>A[i][1]<S().reg&&(A[i][1]<0||A[i][1]===S().cur);let c=A.map((m,i)=>i).filter(o),v=c.filter(i=>!s.includes(i));if(!v.length){for(const i of c){const k=s.indexOf(i);if(k>=0)s.splice(k,1)}v=c}const h=v.filter(i=>hereilla(A[i][0]));return G.pick(h.length?h:v)};
const kuka=c=>g.AVA.chars[c]?c:'naapuri';
U.kylalainen=k=>{
 if(k==='meet'){const t=G.quest(),su=t&&t.m==='suos'&&!G.questOk();if(su||R()<.42){const q=G.suosArvo();if(q){for(let i=0;i<8&&!hereilla(q.ch);i++)q.ch=G.pick(Object.keys(HEREILLA).slice(0,7));return['meet','Juttutuokio','waving-hand',1,q.ch,{q}]}}const i=juttu();return['meet','Juttutuokio','waving-hand',1,kuka(SAT.meet[i][0]),{i}]}
 if(k==='huhu'){const i=G.rumPick();return['huhu','Huhu','speech-balloon',1,kuka(L.rumor[i][0]),{i}]}
 if(k==='murre')return['murre','Murremummo','graduation-cap',1,'mummo'];
 if(k==='kauppa'&&G.kauTee){const o=G.kauTee();G.kauTuli();return['kauppa','Kauppias','money-bag',1,o.w,o]}
 return['poliisi','Poliisikeikka','police-car',1,'poliisi']};
// löydöt kellon mukaan: posti kulkee arkisin, ufo yöllä, hirvi hämärässä, muikku aamulla
const PAINO={ufo:h=>h>=21||h<5?4:.3,hirvi:h=>h>=4&&h<8||h>=17&&h<23?2:.8,posti:h=>{const w=G.vkp();return w&&w<6&&h>=8&&h<17?2.5:.15},muikku:h=>h>=4&&h<10?2.5:.8,koira:h=>h>=7&&h<22?1.2:.2,kahvi:h=>h>=5&&h<17?1.4:.7};
U.loytoNyt=()=>{const h=G.tunti(),W=D.pop.map(p=>p[3]*(PAINO[p[0]]?PAINO[p[0]](h):1));let s=W.reduce((a,b)=>a+b,0)*R();return D.pop[W.findIndex(w=>(s-=w)<=0)]||D.pop[0]};
// ---------- reitit: tienpätkät, jotka kulkevat rakennusten välistä ----------
const PL={},polut=r=>PL[r.id]||=(()=>{const o=[],V=[...r.biz.map(z=>[z.px,z.py]),[r.site.x,r.site.y]],ok=(x,y)=>x>70&&x<1130&&y>250&&y<1370&&V.every(q=>Math.hypot((q[0]-x)*.92,q[1]-y)>112);
 for(const p of g.ROADS[r.id].r){let a=[];const loppu=()=>{if(a.length>8)o.push(a);a=[]};for(let i=1;i<p.length;i++){const n=Math.max(1,Math.round(Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])/10));for(let k=0;k<n;k++){const x=p[i-1][0]+(p[i][0]-p[i-1][0])*k/n,y=p[i-1][1]+(p[i][1]-p[i-1][1])*k/n;ok(x,y)?a.push([x,y]):loppu()}}loppu()}return o})();
M.polut=polut;
const nak=(x,y)=>M.nakyy(x,y);
M.kavely=p=>{const r=D.reg[M.reg];if(!r)return null;const c=[];for(const q of polut(r))for(let i=3;i<q.length-3;i+=3)if(nak(...q[i])&&M.evs.every(e=>Math.hypot(e.x-q[i][0],e.y-q[i][1])>120))c.push([q,i]);if(!c.length)return null;const[q,i]=G.pick(c);
 return{p,x:q[i][0],y:q[i][1],t:0,l:p[0]==='kauppa'?75:48,vx:0,w:{q,i,s:R()<.5?1:-1,o:1.5+R()*2,f:R()*6}}};
// ---------- piirto ----------
const VA={};g.AVA.tyhja.push(()=>{for(const k in VA)if(VA[k]){URL.revokeObjectURL(VA[k].src);delete VA[k]}});const kuva=(id,pose,prop)=>{const k=id+pose+(prop||'');if(VA[k]===undefined){VA[k]=null;const i=new Image();i.onload=()=>VA[k]=i;i.src=URL.createObjectURL(new Blob([g.AVA.full(id,pose,'',{prop:prop||null}).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="240" height="452" ')],{type:'image/svg+xml'}));const n=Object.keys(VA);if(n.length>24)for(const q of n.slice(0,6))if(VA[q]){URL.revokeObjectURL(VA[q].src);delete VA[q]}}return VA[k]};
const pai=[];M.lahtee=e=>{if(!e.w)return;pai.push({...e,t:0,l:7,p:[...e.p]});if(pai.length>3)pai.shift()};
const korkeus=M.hahmoK=()=>Math.max(70,Math.min(124,90*M.cam.s/M.refS()));
const liiku=(e,dt)=>{const w=e.w;if(e.seis)return 0;if(w.o>0){w.o-=dt;if(w.o<=0)w.k=4+R()*6;return 0}w.k=(w.k??5)-dt;if(w.k<=0&&!e.pois){w.o=2+R()*2.5;return 0}w.i+=w.s*dt*1.9;if(w.i>w.q.length-2){w.i=w.q.length-2;w.s=-1}else if(w.i<1){w.i=1;w.s=1}const a=w.i|0,b=Math.min(w.q.length-1,a+1),f=w.i-a;e.x=w.q[a][0]+(w.q[b][0]-w.q[a][0])*f;e.y=w.q[a][1]+(w.q[b][1]-w.q[a][1])*f;return 1};
const piirra=(e,E,men)=>{const{x,sx,sy,t,dt,ic,calm}=E,kul=liiku(e,dt),X=sx(e.x),Y=sy(e.y),h=korkeus(),k=Math.max(.02,Math.min(1,e.t*4)*Math.min(1,(e.l-e.t)*(men?.6:1.5)));if(X<-60||X>E.W+60||Y<-20||Y>E.H+140)return;
 const kp=e.p[0]==='kauppa',i=kuva(e.p[4],kul||men?'idle':'wave',kp?'briefcase':null);if(!i)return;const H=h*(men?1:.55+.45*k),W=H*120/226,s=kul&&!calm?Math.sin(t*9+e.w.f):0,hy=kul&&!calm?Math.abs(s)*3:0;
 x.save();if(men)x.globalAlpha=k;x.translate(X,Y+4-hy);x.rotate(s*.045);x.drawImage(i,-W/2,-H,W,H);x.restore();
 if(men)return;
 // kupla kertoo, mitä asiaa on
 const by=Y-H-19-(calm?0:Math.sin(t*2.4+e.w.f)*2),r=17*k;x.save();x.fillStyle=kp?'#f7bd16':'#fff';x.strokeStyle=INK;x.lineWidth=2.4;x.beginPath();x.arc(X,by,r,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(X-5*k,by+r-2.5);x.lineTo(X,by+r+7*k);x.lineTo(X+5*k,by+r-2.5);x.fill();x.beginPath();x.moveTo(X-5*k,by+r-.8);x.lineTo(X,by+r+7*k);x.lineTo(X+5*k,by+r-.8);x.stroke();const q=ic(e.p[2],64);if(q)x.drawImage(q,X-11*k,by-11*k,22*k,22*k);x.restore()};
const o0=M.over;M.over=E=>{for(let i=pai.length-1;i>=0;i--){const e=pai[i];e.pois=1;e.t+=E.dt;if(e.t>e.l)pai.splice(i,1);else piirra(e,E,1)}for(const e of M.evs.filter(e=>e.w).sort((a,b)=>a.y-b.y))piirra(e,E,0);return o0&&o0(E)};
const r0=M.region;M.region=(...a)=>{pai.length=0;return r0(...a)};
})(globalThis);
