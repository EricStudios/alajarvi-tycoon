// Porsaanreikien testi: yrittää huijata kylien kassoja ja kertoo, montako minuuttia tuloja kikalla saa. Ajo: node porsaat.js <tallennus.json>
const p=__dirname+'/../js/';for(const f of['data','maamerkit','quiz','local','quiz2','society','engine','live','crew','kassat','paivat','tasot','rahat','porssi','turva','kausi','loyto','avaus','ilo','kello','kaupat','sisa','saa','varas','ykkonen'])require(p+f+'.js');const G=GAME,D=DATA;let T=1.8e12;G.setClock(()=>T);const fs=require('fs');let bad=0;
const uusi=()=>{const s=G.load(JSON.parse(fs.readFileSync(process.argv[2],'utf8')));T=s.last+1e3;G.touch();G.M();return s};const min=(r,v)=>v/G.mins(1,r),ok=(n,v,raja)=>{const o=v<=raja;if(!o)bad++;console.log(o?'ok  ':'VIKA',n,v.toFixed(2),'min (raja '+raja+')')};
let S=uusi();const r1=S.reg-2;
// 1) säästö pienessä kylässä, nosto isossa
S.cur=0;S.kas[0]=G.mins(200,0);G.M();G.dep(1);const s0=min(0,S.bank.sav);S.cur=r1;G.M();const k0=S.kas[r1];G.wd();ok('säästö kylästä toiseen',min(r1,S.kas[r1]-k0)-s0,.05);
// 2) osakkeet
S=uusi();S.cur=0;S.kas[0]=G.mins(200,0);G.M();const a=D.stock[0].id;S.stock[a].q=0;S.stock[a].avg=0;G.buyStock(a,S.cash);S.cur=r1;G.M();const k1=S.kas[r1];G.sell(a,1);ok('osake kylästä toiseen',min(r1,S.kas[r1]-k1),18*G.M().stock+.1);
// 3) uusi alku säästöt pankissa: paljonko rahaa heti uuden alun jälkeen suhteessa huipun tuloihin
S=uusi();S.cur=r1;const hu=G.mins(1,r1);S.kas[r1]=G.mins(400,r1);G.M();G.dep(1);G.termDep(0,1);G.termDep(1,1);G.termDep(2,1);G.buyStock(a,S.cash);S.runR[r1]=G.tahNeed(D.reg[r1]);const u=G.uusiAlku(D.reg[r1]);G.touch();G.M();const alku=S.kas[r1];G.wd();G.sell(a,1);for(let i=0;i<3;i++)G.termTake(0);ok('sijoitukset yli uuden alun (huipun minuutteina)',(S.kas[r1]-alku)/hu,.5);
// 4) yhden paikan nosto heti huippuun uuden alun jälkeen
const n0=G.smart(1,r1,500);ok('tasoja heti uuden alun jälkeen',G.regLv(D.reg[r1]),140);
// 5) lainakikka: laina ennen uutta alkua
S=uusi();S.cur=r1;G.M();G.loan(1);const l0=min(r1,S.bank.loan);S.runR[r1]=G.tahNeed(D.reg[r1]);G.uusiAlku(D.reg[r1]);G.touch();G.M();ok('laina säilyy minuutteina',Math.abs(min(r1,S.bank.loan)-l0),.1);
// 6) vetäjän osto halvalla ja myynti kalliilla
S=uusi();S.cur=0;S.kas[0]=G.mins(500,0);G.M();const z=D.bi.munkki;const c0=S.kas[0];const v=G.palkkaa(z);const mak=min(0,c0-S.kas[0]);S.cur=r1;G.M();const k2=S.kas[r1],pp=G.CR.b.find(p=>p===v)||v;if(G.CR.b.includes(pp))G.myy(pp);ok('vetäjä: osto '+mak.toFixed(1)+' min, myynti toisessa kylässä',min(r1,S.kas[r1]-k2)-mak,0);
// 7) halvat ostokset juuri avatussa kylässä: hinnat eivät saa olla ilmaisia
S=uusi();const rn=D.reg[r1];S.biz=Object.fromEntries(Object.entries(S.biz).filter(([k])=>D.bi[k].r!==r1));S.best[r1]=0;S.bestE[r1]=0;S.kas[r1]=G.alkuP(rn);S.cur=r1;G.touch();G.M();let ost=0;for(const q of D.pizzeria)while(G.invPiz(q)&&ost<99)ost++;for(const q of D.club)while(G.sponsor(q)&&ost<99)ost++;ok('yhteisiä ostoksia uuden kylän alkurahalla (kpl)',ost,1);
// 8) aikahyppy ei siirrä rahaa kylästä toiseen
S=uusi();S.cur=0;G.M();const kk=S.kas.slice();G.CR.w[0]=1;G.warp(0);ok('aikahyppy antaa joka kylälle oman tulonsa',Math.max(...D.reg.slice(0,S.reg).map((r,i)=>min(i,S.kas[i]-kk[i]))),30*2.5);
// 9) remontti ei nollaa eikä anna tasoja, ja työmaita on rajallisesti
S=uusi();S.kas=S.kas.map((v,i)=>G.mins(1e5,i));let re=0;for(const z of D.biz)if(G.uudista(z))re++;ok('remontteja yhtä aikaa',re,3);
// 10) edestakainen matka ei muuta säästöjä
S=uusi();S.cur=0;S.kas[0]=G.mins(200,0);G.M();G.dep(1);const b0=min(0,S.bank.sav);for(let i=0;i<40;i++){S.cur=i%2?0:r1;G.touch();G.M()}S.cur=0;G.touch();G.M();ok('40 matkaa edestakaisin',Math.abs(min(0,S.bank.sav)-b0),.001);
// 11) napautusten hakkaaminen: käsin käynnistetty kierros kestää saman ajan ja maksaa saman verran, painoi kuinka monta kertaa tahansa
const kasin=(hakkaa,zid,kier)=>{const S=uusi(),z=D.bi[zid],b=S.biz[zid]={n:Math.max(1,S.biz[zid]?.n||1),p:0,ml:0,up:0};if(G.CR)delete G.CR.v[zid];S.buff=[];S.kas[z.r]=0;G.touch();G.M();for(const k in S.biz)if(k!==zid)S.biz[k].kii=1e9;const R0=Math.random;Math.random=()=>.5;let t=0,n=0,sum=0;const T1=G.T(z),dt=T1/50;const L=[];G.on('cycle',(q,v)=>{if(q.id===zid){n++;sum+=v}});G.on('putki',(q,v)=>L.push([n,v]));while(n<kier){for(let i=0;i<hakkaa;i++)G.tapBiz(z);if(!hakkaa)G.tapBiz(z);const f=G.M().biz[z.id];const p0=b.p;b.a=b.a||0;/* vain tämän paikan osa ajasta */T+=dt*1e3;G.tick(dt);t+=dt;if(t>T1*kier*3)break}Math.random=R0;return{t,n,sum,L,T:T1}};
{kasin(1,'munkki',20);const a=kasin(1,'munkki',20),b2=kasin(500,'munkki',20);ok('hakkaaminen nopeuttaa kierroksia (%)',Math.abs(b2.t/a.t-1)*100,.5);ok('hakkaaminen lisää palkkiota (%)',Math.abs(b2.sum/a.sum-1)*100,.5);const c=kasin(1,'munkki',100);ok('100 kierroksen bonus (% palkkioista)',Math.abs(c.L[0][1]/c.sum*100-5),.01);ok('bonuksia sadassa kierroksessa (kpl)',c.L.length,1)}
{const S=uusi(),z=D.biz.find(z=>S.biz[z.id]?.ml);const k=S.kas[z.r];for(let i=0;i<5000;i++)G.tapBiz(z);ok('vetäjän paikan hakkaaminen (€)',S.kas[z.r]-k,0)}
// 12) sisätilat: osta ja myy ei tuota, eikä halpaa hintaa saa uudella alulla
{const S=uusi();S.x.lv=40;S.cur=r1;const z=D.reg[r1].biz.find(z=>S.biz[z.id]?.n>=10);S.kas[r1]=G.mins(5e3,r1);G.touch();G.M();for(let s=0;s<3;s++){const k=S.kas[r1],h=G.sisHinta(z,s);G.sisOsta(z,s,G.sisOik(z,s));T+=3e6;G.sisMyy(z,s);ok('osta ja myy, paikka '+s+' (€ voittoa / hinta)',(S.kas[r1]-k)/h,-.6)}
 const h0=G.sisHinta(z,2)/G.mins(1,r1),hu=G.mins(1,r1);S.runR[r1]=G.tahNeed(D.reg[r1]);G.uusiAlku(D.reg[r1]);G.touch();G.M();ok('ison esineen hinta uuden alun jälkeen on yhä tuntuva (osuus vanhasta, käänteisluku)',h0*hu/G.sisHinta(z,2),3);
 ok('suojaus ei ole ilmainen uuden alun jälkeen (käänteisluku)',45*hu/G.suoH(r1,'katto'),3)}
// 13) varas: kiinniotto ei tuota rahaa tyhjästä
{const S=uusi();S.x.lv=40;S.cur=r1;G.touch();G.M();const k=S.kas[r1];let n=0;for(let i=0;i<300;i++){const c=G.varAlku();if(c&&!c.lukko){G.varKiinni();n++}}ok('300 kiinniottoa, kassa kasvoi (%)',(S.kas[r1]/k-1)*100,.001)}
console.log(bad?bad+' VIKAA':'KAIKKI OK');
