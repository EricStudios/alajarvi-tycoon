// Sää: päivän sää vaihtuu kolmen tunnin välein vuodenajan mukaan, ja joskus tulee kova keli. Siitä varoitetaan ajoissa, ja pelaaja päättää, mitä tehdään.
// Hyvin hoidettu paikka kestää. Huonosti hoidettu voi hajota, ja pahimmillaan syttyä palamaan. Vahingot korjataan samalla tavalla kuin turva.js:ssä (b.kii)
(function(g){
const G=g.GAME,D=g.DATA,S=()=>G.S,X=()=>G.S.x,now=()=>G.now(),R=Math.random,pick=a=>a[R()*a.length|0],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
G.UN.saa=['Sää ja vartiointi','umbrella-with-rain-drops',8];
// ---------- päivän sää ----------
const has=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return((h^h>>>13)>>>0)/4294967296};
// [nimi, kuvake, sisäpaikat, ulkopaikat]
const SA=G.SAAT={pouta:['Poutaa','sun',0,.1],pilvi:['Pilvistä','cloud',0,0],sade:['Sadetta','cloud-with-rain',.1,-.05],lumi:['Lumisadetta','snowflake',.08,0],tuuli:['Tuulista','maple-leaf',.05,0],sumu:['Sumua','cloud',.03,0]};
const KA={t:['lumi','lumi','pilvi','pilvi','pouta','tuuli'],k:['pouta','pouta','pilvi','sade','tuuli','sumu'],s:['pouta','pouta','pouta','pilvi','sade','pouta'],h:['sade','sade','pilvi','tuuli','sumu','pouta']};
const ULKO={tila:1,matka:1,lava:1,kauppa:0,ruoka:0,paja:0,koulu:0,museo:0};
// Alajärven kylissä on sama sää, kauempana omansa
const VY=['','','','','/l','/k','/a','/s'],pvK=d=>d.getFullYear()+'/'+d.getMonth()+'/'+d.getDate();
G.saaOn=(t=now(),r=S().cur)=>{const d=new Date(t),L=KA[G.kausiOik()];return L[has(pvK(d)+'/'+(d.getHours()/3|0)+VY[r])*L.length|0]};
// pelin oman sään luvut: asteet, pilvet (%), tuuli (m/s) ja sade (mm tunnissa)
const KKA=[-7,-7,-3,3,9,14,16,14,9,4,-1,-5];
G.saaOma=(t=now(),r=S().cur)=>{const d=new Date(t),h=d.getHours(),l=(G.saaPohja||G.saaOn)(t,r),k=KKA[d.getMonth()],kv=e=>has('as'+pvK(e))*.7+has('as'+pvK(e)+VY[r]+'a')*.3,u=(h-12)/24,n=kv(d)*(1-Math.abs(u))+kv(new Date(t+Math.sign(u)*864e5))*Math.abs(u),q=has('tu'+pvK(d)+'/'+(h/3|0)+r),a=k+(n-.5)*(k<0?14:9)+Math.sin((h-9)/24*6.283)*(k<2?1.5:4.5)+(l==='pouta'?(k<0?-4:2):l==='sade'?-1:0)-(r===4?1:0)+(r===7?1:0)+(has('pa'+r)-.5);
 return{l,a:Math.round(l==='lumi'?Math.min(0,a):l==='sade'?Math.max(1,a):a),p:l==='pouta'?q*30|0:60+q*40|0,w:Math.round(l==='tuuli'?8+q*5:1+q*5),s:l==='sade'?+(.4+q*3).toFixed(1):l==='lumi'?+(.3+q*1.5).toFixed(1):0}};
G.saaNyt=(r=S().cur)=>{const c=X().saa&&X().saa.c;return c&&c.v&&(c.r===undefined||c.r===r)?({ukkonen:'sade',rae:'sade',vesi:'sade',lumi:'lumi',pakkanen:'pouta',helle:'pouta',myrsky:'tuuli'})[c.l]:G.saaOn(now(),r)};
G.saaX=z=>{if(!G.auki('saa'))return 1;const q=SA[G.saaNyt(z.r)];return 1+q[ULKO[G.alaOf(z)]?3:2]};
// ---------- kovat kelit: [nimi, kuvake, kaudet, varoitus ääneen, mitä käy, paljonko palovaaraa, jälki] ----------
const KE=G.KELIT={
ukkonen:['Ukkonen','high-voltage','s','Radio Alajärvi tässä, hei. Ukkonen lähestyy. Ottakaa pyykit sisään, ja koira myös.',.5,['Salama osui. Sulaketaulu sanoi poks.','Salama kiersi katon ja otti vain television.']],
rae:['Raekuuro','ice','s','Rakeita tulossa, ja ne ovat marjan kokoisia. Ison marjan. Peittäkää ikkunat.',.05,['Rakeet tulivat ikkunasta sisään.','Katossa on nyt monta pientä reikää.']],
helle:['Helle','sun-with-face','s','Hellettä luvassa. Jäätelö sulaa, ja niin sulaa sulakekin. Juokaa vettä.',.35,['Kylmäkone luovutti helteessä.','Sulake suli. Se nimi oli varoitus.']],
myrsky:['Myrsky','water-wave','tkh','Kova tuuli on tulossa. Sitokaa trampoliinit kiinni. Kiitos viime kerrasta.',.15,['Katosta lähti pala. Se on nyt naapurissa.','Puu nojaa ikkunaan ja katsoo sisään.']],
vesi:['Rankkasade','umbrella-with-rain-drops','kh','Vettä tulee kohta kunnolla. Katsokaa kellarit, ja etsikää se toinen saapas.',.05,['Kellarissa on uima-allas.','Katto vuotaa. Ämpärit loppuivat kesken.']],
lumi:['Lumimyrsky','snowman','t','Lumimyrsky on matkalla. Kolat esiin ja kynttilät valmiiksi, mutta varovasti.',.25,['Lumi painoi katon notkolle.','Ovea ei löydy. Se on tuolla kinoksen alla.']],
pakkanen:['Kova pakkanen','thermometer','t','Yöksi luvataan kovaa pakkasta. Vesiputket, olkaa vahvoja. Ja te muut, lämmittäkää järkevästi.',.35,['Putki jäätyi ja halkesi. Lattia on nyt luistinrata.','Lämmitys petti. Kahvi jäätyi kuppiin.']]};
// puhutut repliikit: radio ja talkooväki
const PU=G.SAAPU={ok:['Ohi meni. Kaikki katot ovat vielä paikallaan. Hyvää työtä, kylä.','Se oli siinä. Pelkkää melua tällä kertaa.'],ei:['Ohi meni, mutta jälkiä jäi. Vasarat esiin.','Keli rauhoittui. Nyt lasketaan, mitä puuttuu.'],palo:'Tulipalo! Ämpärit tänne, ja heti!',sam:'Sammui! Kukaan ei palanut, paitsi yksi makkara.',myo:'Palokunta sai sen sammumaan. Nokea on joka paikassa, mutta seinät jäi.'};
// ---------- kylän suojaus: katot ja ukkosenjohdattimet, lukot ja kamerat (varas.js käyttää samaa) ----------
// [nimi, kuvake, tasojen nimet, hyöty]
const SU=G.SUOJ={katto:['Katot ja johdattimet','houses',['Kattopellit kiinni','Ukkosenjohdattimet','Myrskyn kestävät katot'],'Kova keli ja tulipalo'],lukko:['Lukot','locked',['Kunnon munalukot','Turvalukot oviin','Kassakaapit'],'Varkaita tulee harvemmin'],kamera:['Valvontakamerat','camera',['Yksi kamera torilla','Kamera joka ovelle','Valvomo ja Sakari'],'Varas löytyy nopeammin']};
const SM=[45,180,600];const suo=G.suo=r=>{const s=X().suo||={};return s[r]||={katto:0,lukko:0,kamera:0}};
G.suoT=(r,k)=>suo(r)[k]||0;G.suoH=(r,k)=>{const l=G.suoT(r,k);return l>=3?0:G.minsC(SM[l],r)};
G.suoOsta=(r,k)=>{const h=G.suoH(r,k);if(!h||!G.payR(r,h))return 0;suo(r)[k]++;G.inc('suoja');G.addXp&&G.addXp(15+20*suo(r)[k]);G.touch();return h};
// kunto 0–1: remontit, katot ja huolto
G.kunto=z=>cl(.15+.14*Math.min(3,G.uN?G.uN(z):0)+.15*G.suoT(z.r,'katto')+(G.tuF&&G.auki('turva')?.18*G.tuF('huolto'):0),0,1);
G.kuntoN=z=>{const k=G.kunto(z);return k<.3?['Heikko','r']:k<.55?['Kohtalainen','y']:k<.8?['Hyvä','g']:['Vankka','g']};
// ---------- tila ja kulku ----------
const T=G.saa=()=>{const x=X(),t=x.saa||={t:0,c:null,n:0,hi:[]};if(!t.t)t.t=(240+R()*240);t.hi||=[];return t};
const omat=r=>D.reg[r].biz.filter(z=>S().biz[z.id]?.n&&!(S().biz[z.id].kii>0)),arpa=(L,w)=>{let s=0;for(const z of L)s+=w(z);s*=R();for(const z of L)if((s-=w(z))<=0)return z;return L[0]};
G.saaMah=()=>{const k=G.kausiOik();return Object.keys(KE).filter(l=>KE[l][2].includes(k))};
// uusi varoitus
G.saaAlku=l=>{const t=T(),r=S().cur;if(t.c||!omat(r).length)return null;const L=G.saaMah().filter(q=>q!==t.vii);l||=pick(L.length?L:G.saaMah());t.vii=l;t.c={l,r,v:0,s:0,t:0,i:0,os:[],ok:0};return t.c};
// heikoimmat paikat varoitukseen
G.saaHeikot=(r,n=3)=>omat(r).sort((a,b)=>G.kunto(a)-G.kunto(b)||(G.M().biz[b.id]||0)-(G.M().biz[a.id]||0)).slice(0,n);
// päätös: 0 riski, 1 talkoot (kahvia), 2 ammattilaiset (rahaa)
G.saaH=()=>G.minsC(5,T().c?T().c.r:S().cur);G.saaK=()=>6+2*S().reg;
G.saaPaata=s=>{const c=T().c;if(!c||c.v)return 0;if(s===2){if(!G.payR(c.r,G.saaH()))return 0}else if(s===1){if(S().kahvi<G.saaK())return 0;S().kahvi-=G.saaK()}c.s=s;c.v=1;c.t=0;G.inc('saaN');G.touch();return 1};
// yksi isku: osuuko, ja mitä tapahtuu. Suoja pienentää vaaraa, samoin paikan kunto
const SUK=[.62,.3,.12];G.saaRiski=(z,s)=>SUK[s]*(1.15-G.kunto(z));
G.saaIsku=()=>{const c=T().c;if(!c)return null;const L=omat(c.r).filter(z=>!c.os.includes(z.id));if(!L.length)return null;const z=arpa(L,z=>1.1-G.kunto(z)),k=KE[c.l];c.os.push(z.id);if(R()>G.saaRiski(z,c.s)){c.ok++;return{z,ok:1}}
 const ku=1.25-G.kunto(z);if(R()<k[4]){c.pa={z:z.id,hp:14,e:24};return{z,palo:1}}
 const b=S().biz[z.id],s=Math.round((240+R()*240)*ku);b.kii=s;G.inc('saaV');const q=X().sis&&X().sis.b[z.id],o=q?[0,1,2].filter(i=>G.sisKay(q.p[i])):[];const e=o.length&&R()<.3*ku?G.sisRiko(z,pick(o)):0;G.touch();return{z,s,t:pick(k[5]),e}};
// tulipalo: joka osuma vie liekkejä. Sammui ajoissa: lyhyt siivous ja palkkio. Myöhästyi: pitkä sulku ja yksi esine rikki
G.saaSammuta=()=>{const c=T().c,p=c&&c.pa;if(!p)return null;p.hp--;return p.hp};
G.paloLoppu=ok=>{const c=T().c,p=c&&c.pa;if(!p)return null;c.pa=null;const z=D.bi[p.z],b=S().biz[p.z],ku=1.25-G.kunto(z);b.kii=Math.round(ok?75:(780+R()*420)*ku);let e=0;if(!ok){const q=X().sis&&X().sis.b[z.id],o=q?[0,1,2].filter(i=>G.sisKay(q.p[i])):[];if(o.length)e=G.sisRiko(z,pick(o));G.inc('saaV')}else{G.inc('sammui');c.ok++}const r=ok?G.give({k:8+2*S().reg,x:0}):null;G.touch();return{z,s:b.kii,e,r}};
G.saaLoppu=()=>{const t=T(),c=t.c;if(!c)return null;t.c=null;t.n++;const hyv=c.ok===c.os.length,os=c.os.length-c.ok;t.t=2100+R()*2100;t.hi.unshift([c.l,now(),os]);if(t.hi.length>6)t.hi.length=6;const r=hyv&&c.s?{k:G.addKahvi(5+S().reg,1)}:{};G.addXp&&G.addXp(hyv?20:8);if(hyv)G.inc('saaOk');return{l:c.l,hyv,os,r,s:c.s}};
const v0=G.vtTmp;G.vtTmp=z=>(v0?v0(z):1)*G.saaX(z);
G.saaPuheet=()=>{const o=[];for(const l in KE)o.push(['ronja',KE[l][3]]);for(const t of[...PU.ok,...PU.ei])o.push(['ronja',t]);o.push(['reiska',PU.palo],['reiska',PU.sam],['poliisi',PU.myo]);return o};
})(globalThis);
