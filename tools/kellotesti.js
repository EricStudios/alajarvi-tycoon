// Kellon ja kauppojen säännöt: rajat, ikkunat, erääntyminen, kellon siirto ja porsaanreiät. node tools/kellotesti.js
const p=__dirname+'/../js/';for(const f of['data','maamerkit','quiz','local','quiz2','society','satire','engine','live','crew','kassat','paivat','tasot','rahat','porssi','turva','kausi','loyto','avaus','ilo','kohtaa','liput','kello','kaupat'])require(p+f+'.js');
const G=GAME,D=DATA;let T=+new Date(2027,2,10,7,30),v=0;G.setClock(()=>T);const ok=(n,c,x='')=>{if(!c)v++;console.log(c?'ok  ':'VIKA',n,x)},uusi=()=>{const S=G.load(null);S.x.lv=12;S.reg=2;for(let i=0;i<2;i++){S.kas[i]=1e9;S.best[i]=2e4}G.touch();return S};
let S=uusi();
// osta parhaat
for(let i=0;i<10;i++)G.smOta();ok('parhaat: 10 käytetty',G.smN()===0);T-=864e5*3;ok('parhaat: kello taakse ei tuo lisää',G.smN()===0);T+=864e5*3;T+=864e5;ok('parhaat: huomenna taas 10',G.smN()===10);G.smOta();ok('parhaat: 9 jäljellä',G.smN()===9);S.x.lv=9;ok('parhaat: tasolla 9 kiinni',!G.auki('smart'));S.x.lv=10;ok('parhaat: tasolla 10 auki',G.auki('smart'));
// kellotehtävät
S=uusi();T=+new Date(2027,2,11,4,59);G.kelCheck();ok('yöllä ei tehtävää',!G.kelNyt());const k=G.kel();T+=2*6e4;const q=G.KEL[k.t[0].i];S.c[q[2]]=100;G.kelCheck();ok('aamulla tehtävä alkaa',!!G.kelNyt()&&G.kelP(0)===0,q[1]);S.c[q[2]]+=q[3];G.kelCheck();ok('aamu tehty, leima tuli',k.t[0].ok&&k.le===1);G.kelCheck();ok('ei toista palkkiota',k.le===1);
T=+new Date(2027,2,11,11);const q1=G.KEL[k.t[1].i];S.c[q1[2]]=(S.c[q1[2]]||0)+50;G.kelCheck();ok('ennen ikkunaa tehty ei laske',G.kelP(1)===0&&!k.t[1].ok);T=+new Date(2027,2,11,17);S.c[q1[2]]+=99;G.kelCheck();ok('myöhässä tehty ei laske',!k.t[1].ok);
const t0=JSON.stringify(k.t);T-=864e5*2;G.kelCheck();ok('kello taakse: samat tehtävät',JSON.stringify(k.t)===t0&&!G.kelNyt());T=+new Date(2027,2,12,6);G.kelCheck();ok('uusi päivä, uudet tehtävät',k.t.every(t=>!t.ok));
// ruuhkat: jokaisella paikalla on joskus ruuhka ja kerroin osuu
{const n={};for(let h=0;h<168;h++){T=+new Date(2027,2,8,h,30);for(const z of D.biz){const r=G.ruuhka(z.id);if(r){n[z.id]=(n[z.id]||0)+1;if(r.x!==1.25&&r.x!==1.5)v++}}}const L=D.biz.map(z=>n[z.id]||0);ok('ruuhkaa viikossa joka paikassa',Math.min(...L)>=8&&Math.max(...L)<=70,Math.min(...L)+'–'+Math.max(...L)+' h/vk')}
{T=+new Date(2027,2,11,12);ok('torstaina hernekeitto',G.viNyt()?.[0]==='Hernekeittotorstai'&&G.ruuhka('grilli').x===1.5);T=+new Date(2027,2,13,20);ok('lauantaina tanssit',G.ruuhka('lava').x===1.5);T=+new Date(2027,4,1,11);ok('vappuna eletään sunnuntaita',G.viNyt()?.[0]==='Kirkkokahvit')}
// aurinko: vertailu tunnettuihin aikoihin (Alajärvi 63.0 N 23.8 E)
{const a=G.aurinko(+new Date(2027,5,21,12)),b=G.aurinko(+new Date(2027,11,21,12)),h=x=>(x.l-x.a)/36e5;ok('juhannuksena yli 20 h valoa',h(a)>20&&h(a)<20.7,h(a).toFixed(1));ok('jouluna alle 5 h valoa',h(b)>4.4&&h(b)<5,h(b).toFixed(1))}
// kaupat: määräaika, kylä, raha
S=uusi();T=+new Date(2027,2,10,12);S.cur=1;G.kau();let o;do o=G.kauTee('laina',true);while(o.k!=='laina');const kas=S.kas[1],a=o.h*o.u;const r=G.kauPaata(o,true);ok('laina lähtee kassasta',Math.abs(S.kas[1]-(kas-a))<1&&r.ok&&G.kau().au.length===1);S.cur=0;const k0=S.kas[0];G.kauTick();ok('ei makseta ennen aikaa',G.kau().au.length===1);G.kau().au[0].tu=1;const rr=S.runR[1];T=o.e+1;G.kauTick();ok('maksu tulee siihen kylään, josta laina lähti',Math.abs(S.kas[1]-(kas+o.b*o.u-a))<1&&S.kas[0]===k0);ok('vain voitto lasketaan ansioksi',Math.abs(S.runR[1]-rr-(o.b*o.u-a))<1);
{let ok1=1,ok2=1;for(let i=0;i<600;i++){T=+new Date(2027,2,10,0,i*7);const o=G.kauTee(i%2?'laina':'osuus');if(o.e){const h=new Date(o.e).getHours();if(h<7||h>=22&&new Date(o.e).getMinutes()>0||h>22)ok1=0;if(o.e<=T)ok2=0}}ok('kukaan ei maksa yöllä',ok1);ok('eräpäivä on aina edessä',ok2)}
S=uusi();T=+new Date(2027,2,10,12);S.kas[0]=5;ok('raha ei riitä: ei kauppaa',G.kauPaata({...G.kauTee('era'),h:1e6,u:10},true)===null);
// jokaisen lajin hyvä kannattaa ja huono ei, keskimäärin
for(const kind of['era','laina','osuus','aito','kausi']){const s={1:[0,0],0:[0,0]};for(let i=0;i<4000;i++){T=+new Date(2027,i%12,1+i%28,6+i%16);const o=G.kauTee(kind);if(o.k!==kind)continue;G.kau().all=i%30;const g=o.e?(o.tu?o.b:o.c||0)-o.h:o.v-o.h,q=s[+o.hy];q[0]+=g/o.h;q[1]++}const A=s[1][0]/s[1][1],B=s[0][0]/s[0][1];ok(kind+': hyvä +, huono −',A>.08&&B<-.08,`${(A*100).toFixed(0)} % / ${(B*100).toFixed(0)} %, määrät ${s[1][1]}/${s[0][1]}`)}
// aina kyllä ja aina ei eivät ole hyviä tapoja; osaava voittaa
const peli=f=>{const S=uusi();let e=0,h=0,n=0;for(let d=0;d<60;d++)for(let i=0;i<12;i++){T=+new Date(2027,0,10+d,7+i,5);G.kauTick();S.kas[0]=1e9;const o=G.kauTee();const y=f(o),k0=G.kau().ok;if(y)e+=((o.e?(o.tu?o.b:o.c||0):o.v)-o.h)/o.h;G.kauPaata(o,y);h+=G.kau().ok-k0;n++}return[(e/60).toFixed(2),(h/n*100).toFixed(0)]};
const kyl=peli(()=>true),ei=peli(()=>false),osa=peli(o=>o.hy),arv=peli(()=>Math.random()<.5);console.log('panosta päivässä / oikein %: aina kyllä',kyl,'aina ei',ei,'arvaus',arv,'osaava',osa);ok('osaaminen kannattaa selvästi',+osa[0]>2*Math.max(.01,+kyl[0])&&+osa[1]===100&&+kyl[1]<62&&+ei[1]<62);
// uusi alku ja vaalit nollaavat auki olevat lainat
S=uusi();T=+new Date(2027,2,10,12);G.kau().au=[{r:0,a:1e9,b:2e9,c:0,tu:1,e:T+1e6,w:'kRane',k:'laina'},{r:1,a:1,b:2,c:0,tu:1,e:T+1e6,w:'kLeo',k:'laina'}];S.runR[0]=1e30;const z=G.uusiAlku(D.reg[0]);ok('uusi alku nollaa kylän lainat',!!z&&G.kau().au.length===1&&G.kau().au[0].r===1);
// päiväraja
S=uusi();T=+new Date(2027,2,10,8);let n=0;for(let i=0;i<800;i++){T+=6e4;if(G.kauAika()){n++;G.kauTuli();G.kauPaata(G.kauTee(),false)}}ok('enintään 12 kauppiasta päivässä',n>0&&n<=12,n);T=+new Date(2027,2,11,3);ok('yöllä ei kauppiaita',!G.kauAika());
console.log(v?v+' VIKAA':'KAIKKI OK');process.exit(v?1:0);
