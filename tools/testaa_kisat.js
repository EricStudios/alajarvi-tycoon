// Kylän ykköset: tarjouskisan tasapaino, kilpailut odottamalla ja pelaamalla, huijausyritykset ja talkookahvit. node tools/testaa_kisat.js
const p=__dirname+'/../js/';for(const f of['data','maamerkit','quiz','local','quiz2','society','engine','live','crew','kassat','paivat','tasot','rahat','porssi','turva','kausi','loyto','avaus','ilo','kello','kaupat','ykkonen'])require(p+f+'.js');
const G=GAME,D=DATA;let T=+new Date(2026,11,30,12),vika=0;G.setClock(()=>T);const v=(ok,n,x='')=>{if(!ok)vika++;console.log(ok?'ok  ':'VIKA',n,x)},y=x=>(x+1)%3;
const uusi=(r=1)=>{const S=G.load(null);S.reg=8;S.x.lv=12;S.quest=9;for(const z of D.biz){S.biz[z.id]={n:z.r===r?30:25,p:0,ml:1,up:1};S.bl[z.id]=300}S.cur=r;for(const q of D.reg)S.kas[q.i]=0;G.touch();G.M();G.yk();G.loCheck(1);S.last=T;return S};
// 1) tarjouskisa: kun vastustajan tapa on selvillä, voittaa. Arvaamalla voittaa noin puolet
const TAV={tietävä:(m,h)=>y({1:0,2:1,3:h?h[0]:0,4:h?y(h[1]):0,5:h?y(h[0]):0,6:m.ti[m.i].w,7:h?y(h[0]):m.ti[m.i].w}[m.r]),arvaus:()=>Math.random()*3|0};uusi();
for(let r=1;r<8;r++){const o={};for(const t in TAV){let w=0;for(let i=0;i<2500;i++){G.yk().w[r]=G.ykLaji(r,1)==='tarjous'?1:3;const m=G.ykTar(r);while(!m.lo)G.ykLyo(m,TAV[t](m,m.h.at(-1)));if(m.i>9)vika++;if(m.p[0]>m.p[1])w++}o[t]=w/25}v(o.tietävä>65&&o.arvaus>25&&o.arvaus<60,G.YKK[r].n,`tietävä ${o.tietävä.toFixed(0)} %, arvaus ${o.arvaus.toFixed(0)} %`)}
// 2) kilpailut: pelkkä odottaminen häviää, pelaaminen voittaa
const kisa=(r,k,f)=>{const S=uusi(r);for(let i=0;i<60;i++){T+=1e3;G.tick(1)}G.yk().w[r]=k;G.touch();S.kas[r]=G.mins(4,r);const c=G.ykAlku(r);if(!c)return null;let t=0;while(G.yk().c&&t<200){T+=250;t+=.25;G.tick(.25);if(f&&Math.abs(t%1.5)<.01)f(S,r,t)}return{v:G.ykW(r)>k,t,l:c.l}};
const osta=(S,r)=>{const L=D.reg[r].biz.filter(z=>G.bizOpen(z)),c=G.yk().c;if(c&&c.l==='loyto')return Math.random()<.2&&G.ykLaatikko();if(c&&c.l==='tulo'&&Math.random()<.07)G.ykPussi();const z=c&&c.l==='tasot'?L.sort((a,b)=>G.cost(a,1)-G.cost(b,1))[0]:L.sort((a,b)=>G.cost(a,1)/G.M().biz[a.id]-G.cost(b,1)/G.M().biz[b.id])[0];for(let i=0;i<4&&G.buy(z,1);i++);};
for(const r of[1,2,4,7])for(let k=0;k<5;k++){if(G.ykLaji(r,k)==='tarjous')continue;let a=0,b=0,l='',t=0;for(let i=0;i<12;i++){const q=kisa(r,k);if(!q){v(0,'kisa ei ala',r+'.'+k);break}a+=q.v;const w=kisa(r,k,osta);b+=w.v;t+=w.t;l=w.l}v(a<=2&&b>=7,`${D.reg[r].n} ${k+1}/5 ${l}`,`odottamalla ${a}/12, pelaamalla ${b}/12, kesto ${(t/12).toFixed(0)} s`)}
// 3) huijaukset
{const S=uusi();G.yk().w[1]=0;G.ykAlku(1);S.last=T;T+=3600e3;G.offline();v(!G.yk().c&&G.ykW(1)===0,'poissaolon tulot eivät voita kisaa')}
{const S=uusi();G.ykAlku(1);v(!G.ykAlku(1)&&!G.ykAlku(2)&&!G.ykTar(2),'vain yksi kisa kerrallaan');G.ykLopeta()}
{const S=uusi();for(const z of D.reg[1].biz){S.bl[z.id]=0;S.biz[z.id].n=0}v(G.ykTila(1)==='odota'&&!G.ykAlku(1),'kisa ei aukea ennen kylän tasoja')}
{const S=uusi();G.yk().w[1]=5;v(G.ykTila(1)==='ohi'&&!G.ykAlku(1)&&!G.ykTar(1),'viiden voiton jälkeen ei enempää');const a=G.M().inc0[1];G.yk().w[1]=0;G.touch();v(Math.abs(a/G.M().inc0[1]-1.5)<1e-6,'viisi voittoa nostaa kylän tuloja 50 %')}
{const S=uusi();let a=0;G.touch();G.M();for(let i=0;i<40;i++){const c=G.ykAlku(1);for(let j=0;j<9;j++){const k=S.kas[1];G.ykPussi();a+=(S.kas[1]-k)/c.m}G.ykLopeta()}v(a<1.01,'luovuttamalla ja uusimalla ei rikastu',a.toFixed(2)+' tavoitetta 40 yrityksellä')}
// 4) talkookahvit ja vanha tallennus
{const S=uusi();S.kahvi=1e3;S.pa={r:3,p:0,start:T,end:T+D.reg[3].ph[0][1]*6e4};let n=0;while(G.talkoot())n++;v(n===3&&Math.abs((S.pa.end-T)/6e4/D.reg[3].ph[0][1]-.7)<.01,'kolmet talkookahvit, hanke 30 % nopeammin',(1e3-S.kahvi)+' kahvia')}
{const S=uusi();S.pa={r:1,p:2,start:T-6e4,end:T+600*6e4};const q=G.load(JSON.parse(G.exp()));v(q.pa.end-q.pa.start<=D.reg[1].ph[2][1]*6e4+1,'vanha hanke lyhenee päivityksessä',Math.round((q.pa.end-T)/6e4)+' min')}
console.log(vika?'vikoja '+vika:'KAIKKI OK');process.exit(vika?1:0);
