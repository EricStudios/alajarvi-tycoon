// Sisätilat: jokaisessa paikassa on kolme tyhjää kohtaa, joihin voi sijoittaa esineen. Asiakkailla on omat toiveensa, ja ne kuulee vain vihjeistä.
// Oikea esine tuo rahat takaisin moninkertaisina, väärä ei tuo mitään tai karkottaa väkeä. Toiveet arvotaan paikan nimestä, joten ne eivät vaihdu kesken
(function(g){
const G=g.GAME,D=g.DATA,S=()=>G.S,X=()=>G.S.x,now=()=>G.now(),R=Math.random;
G.UN.sisa=['Sisätilat','couch-and-lamp',7];
// ---------- esineet: [nimi, koko, myyntipuhe, toive, inho] ----------
const IT=G.SIT={
kahvi:['Kahviautomaatti',0,'Kuppi kuumaa kaikille, myös niille, jotka eivät osta mitään.','Kunpa siellä saisi kupin kuumaa. Jäisin pidemmäksi aikaa.','Siellä kaikki tärisevät jo valmiiksi. Ei enää yhtään kahvia.'],
kirjat:['Kirjahylly',0,'Luettavaa sadepäiväksi. Kestää kaksi kirjaa enemmän kuin luvataan.','Odotellessa ei ole mitään luettavaa. Luin kuitin kolme kertaa.','Jos sinne tuodaan kirjoja, luulen tulleeni väärään paikkaan.'],
kukat:['Viherkasvit',0,'Kolme kasvia, joista yksi on vielä elossa.','Siellä on niin harmaata. Edes jotain vihreää, kiitos.','Minä aivastan kaikista kasveista. Ihan kaikista.'],
kello:['Iso seinäkello',0,'Näyttää oikeaa aikaa vähintään kahdesti päivässä.','En ikinä tiedä siellä, paljonko aika on. Myöhästyin taas.','Se tikitys siitä vielä puuttuisi. En kestä tikitystä.'],
taulu:['Hirvitaulu',0,'Öljyväriä ja aitoa katsetta. Silmät seuraavat.','Seinä on aivan tyhjä. Siihen sopisi jokin hieno maisema.','Ei mitään tauluja. Ne katsovat takaisin.'],
valot:['Valonauha',0,'Kolmekymmentä lamppua ja yksi, joka vilkkuu omiaan.','Siellä on pimeää kuin kellarissa. Vähän tunnelmaa, niin tulisin heti.','Kirkkaat valot saavat minut näyttämään väsyneeltä.'],
radio:['Putkiradio',0,'Lämpenee minuutissa ja soittaa vuotta 1962.','Siellä on niin hiljaista, että kuulen omat ajatukseni. Kamalaa.','Nautin siitä hiljaisuudesta. Jos se pilataan, en tule.'],
naulakko:['Naulakko',0,'Kaksitoista koukkua ja yksi hattu, jonka omistajaa etsitään.','Istuin takki sylissä koko ajan. Mihin sen siellä voisi ripustaa?','Viimeksi joku vei takkini naulasta. En luota niihin.'],
vesi:['Vesipiste',0,'Raikasta vettä ja kuppeja, joita ei koskaan ole.','Kurkku kuivui kesken kaiken. Edes lasi raikasta vettä.','Veden lorina saa minut aina lähtemään. Tiedät kyllä minne.'],
peili:['Kokovartalopeili',0,'Kertoo totuuden, mutta lempeässä valossa.','Koko päivän oli sinappia poskessa, eikä kukaan sanonut. Jos olisin nähnyt itseni.','En halua nähdä itseäni. En ainakaan ennen puoltapäivää.'],
karkki:['Karkkiautomaatti',0,'Pyöritä kahvasta. Aina tulee se väärä väri.','Lapsi kysyi sata kertaa, onko siellä mitään makeaa.','Hammaslääkäri kielsi. Jos sinne tulee makeaa, kierrän kaukaa.'],
tyokalu:['Työkaluseinä',0,'Joka työkalulle oma piirretty paikka. Vasara on silti hukassa.','Kukaan ei ikinä löydä siellä vasaraa. Kaikelle pitäisi olla oma paikka.','Siellä on jo ihan tarpeeksi kolisevaa rautaa.'],
vieras:['Vieraskirja',0,'Nahkakannet ja kynä, joka on narussa kiinni.','Tulin kaukaa asti, eikä kukaan tiedä siitä. Olisin halunnut jättää nimeni.','En halua nimeäni mihinkään listaan. En edes hyvään.'],
lelut:['Lelulaatikko',0,'Palikoita, auto ja yksi nalle, jolla on elämää takana.','Pikkuinen ehti tylsistyä kahdessa minuutissa. Siellä ei ole mitään leluja.','Astuin viimeksi palikan päälle. En unohda sitä koskaan.'],
sohva:['Nahkasohva',1,'Uppoaa juuri sopivasti. Ylös pääsee, kun joku vetää.','Jalat väsyivät siellä. Jos saisi istua johonkin pehmeään.','Jos sinne tuodaan sohva, lankoni muuttaa sinne asumaan.'],
poyta:['Pitkä tupapöytä',1,'Kymmenen paikkaa ja kaksitoista kyynärpäätä.','Olisi mukava istua koko porukalla saman pöydän ääressä.','En halua istua vieraan viereen. Omassa rauhassa, kiitos.'],
takka:['Takka',1,'Oikea tuli ja halkoja päiväksi. Halkopinosta kannetaan ylpeyttä.','Varpaat jäätyivät siellä. Jos olisi tuli, jonka ääressä lämmitellä.','Siellä on jo kuuma kuin saunassa. Avatkaa edes ikkuna.'],
tv:['Iso televisio',1,'Kaikki kanavat ja yksi kaukosäädin, josta riidellään.','Pesäpallo jäi siellä kesken. Olisin halunnut nähdä, miten kävi.','Ei mitään ruutuja. Tulin sinne nimenomaan pakoon niitä.'],
jukebox:['Jukeboksi',1,'Kolikolla kappale. Kahdella kolikolla hiljaisuus.','Jos siellä saisi valita oman kappaleen kolikolla, niin sepä olisi jotain.','Joku soittaisi siellä samaa biisiä koko illan. Tiedän, kuka.'],
flipperi:['Flipperi',1,'Kilisee, vilkkuu ja vie kolikot. Ennätys on nimellä ÄITI.','Nuoret seisovat siellä kädet taskussa. Antakaa niille jotain, mitä naputtaa.','Se kilinä ja kolina. Sitä on meillä jo kotona.'],
jaatelo:['Jäätelötiski',1,'Kahdeksan makua, joista kaikki ottavat vaniljaa.','Haluaisin siellä jotain kylmää. Kolme palloa ja vohveli.','Viimeksi kaikki lattiat tahmasivat. Ei mitään sulavaa.'],
leikki:['Liukumäkinurkka',1,'Liukumäki, pallomeri ja yksi kadonnut sukka.','Lapset pitäisi saada purkamaan energiaa. Siellä pitäisi olla liukumäki.','Tulin sinne juuri siksi, että siellä ei ole lapsia.'],
nosturi:['Nosturi',1,'Nostaa kaksi tonnia tai yhden innokkaan harjoittelijan.','Selkä meni. Kuka siellä oikein nostaa kaikki ne painavat?','Jos pääni päällä roikkuu jotain, en astu ovesta sisään.'],
lypsy:['Lypsyrobotti',1,'Herää neljältä, jotta isännän ei tarvitse.','Isäntä näytti väsyneeltä. Jos joku muu hoitaisi aamulypsyn.','Lehmät eivät tykkää koneista. Mansikki sanoi sen minulle suoraan.'],
naytto:['Kosketustaulu',1,'Iso ruutu, johon saa koskea. Rasvasormille.','Siellä kirjoitetaan vielä liidulla. Jotain modernia, mihin voi koskea.','Jos sinne tuodaan vielä yksi ruutu, kukaan ei osaa sammuttaa sitä.'],
akvaario:['Muikkuakvaario',1,'Parvi muikkuja, jotka uivat aina samaan suuntaan.','Sinne kaivattaisiin jotain rauhoittavaa. Jotain, mikä ui.','Kalat tuijottavat. Ja haisevat.'],
kassat:['Itsepalvelukassa',1,'Odottamaton tuote pakkausalueella. Aina.','Seisoin siellä jonossa niin kauan, että maito vanheni.','Kone ei kysy, mitä kuuluu. Minä haluan ihmisen.'],
biljardi:['Biljardipöytä',1,'Vihreää verkaa ja yksi kulma, johon kaikki osuvat.','Iltaisin siellä ei ole mitään pelattavaa aikuisille. Edes jotain, missä on kepit.','Viimeksi kun pelattiin kepeillä, ikkuna meni.'],
lava:['Esiintymislava',2,'Valot, mikrofoni ja paikka, josta ei pääse piiloon.','Kylässä on viisi laulajaa eikä yhtään paikkaa, missä niitä voisi katsoa.','Jos siellä aletaan laulaa karaokea, muutan Lappajärvelle.'],
sauna:['Tynnyrisauna',2,'Kuusi paikkaa ja löylyt, joista puhutaan maakunnassa.','Yksi asia sieltä puuttuu. Löyly.','En riisuudu siellä. En missään tapauksessa.'],
robotti:['Hitsausrobotti',2,'Tekee yötä, ei syö eväitä eikä kysy palkankorotusta.','Naapurikunnassa kone hitsaa yöt läpi. Meillä vielä nukutaan.','Robotti vie työt ja juo varmaan kahvitkin.'],
uuni:['Iso kiviuuni',2,'Neljäsataa astetta ja pohja, joka rapisee kadulle asti.','Ruoka on siellä hyvää, mutta kunnon uunissa se olisi rapeaa.','Siellä on jo nyt savua silmissä. Ei enää yhtään tulta.'],
auto:['Vanha avoauto',2,'Kiillotettu, käynnistyy joskus. Jokainen haluaa kuvan ratissa.','Jos siellä olisi jokin komea vanha ajopeli, tulisin ihan vain katsomaan.','Pihat ovat täynnä romuja. Ei niitä sisälle asti.'],
karuselli:['Pieni karuselli',2,'Neljä hevosta. Kukaan ei ole liian vanha, sanoo Tauno, 71.','Lapset haluavat pyöriä. Siis oikeasti pyöriä, hevosen selässä.','Voin pahoin kaikesta, mikä pyörii.'],
hirvi:['Jättihirvi',2,'Neljä metriä korkea. Sarvet mahtuvat, kun katto nostetaan.','Turisti kysyi, missä voi ottaa kuvan jonkin valtavan kanssa. En osannut sanoa.','Näin viime yönä unta sarvista. En halua nähdä niitä.'],
golf:['Minigolfrata',2,'Yksi rata, yksi tuulimylly ja monta mielipidettä säännöistä.','Pieni pallo, pieni maila ja iso riita perheen kesken. Sellaista kaivattaisiin.','Pallo osui viimeksi nilkkaan. Pysyköön maassa.'],
tahdet:['Tähtikupoli',2,'Koko taivas katossa. Otava on oikeassa paikassa, melkein.','Pilviset yöt ovat pitkiä. Jos edes sisällä näkisi tähdet.','Pimeässä huoneessa nukahdan heti. Ja kuorsaan.'],
suihku:['Suihkulähde',2,'Solisee ja kerää kolikoita. Kolikot kuuluvat talolle.','Jotain hienoa, mikä solisee. Ja mihin voi heittää kolikon.','Lattia on siellä jo märkä. Ei enää yhtään vettä.'],
kasvi:['Kasvihuone',2,'Tomaatteja tammikuussa. Myös yksi viikuna, josta ei puhuta.','Talvella kaipaan oikeaa tomaattia. Jonkun pitäisi kasvattaa niitä lasin alla.','Kosteus kihartaa tukkani. En tule.'],
elokuva:['Valkokangas',2,'Projektori surisee, ja popcorn kuuluu kolmanteen riviin.','Popcornia olisi, mutta ei mitään katsottavaa. Iso kangas puuttuu.','Elokuvissa joku selittää aina juonen ääneen. Se olen minä.'],
portaat:['Liukuportaat',2,'Alajärven seudun pisimmät. Kolme metriä.','Portaat vievät minulta hengen. Jos ne edes liikkuisivat itse.','Kengännauha jäi kerran sellaisten väliin. En mene lähelle.'],
saha:['Tietokonesaha',2,'Mittaa, sahaa ja on aina oikeassa. Ärsyttävää.','Mittani olivat taas väärin. Jos kone mittaisi, siitä tulisi suora.','Se meteli! Hampaat irtoavat jo nykyisestä.']};
// ---------- huoneet: [huoneen nimi, [pienet, keskikokoiset, isot]] ----------
const HU=G.SIH={
ruoka:['Ruokasali',[['kahvi','valot','peili','karkki'],['poyta','jukebox','takka','tv'],['uuni','lava','suihku','auto']]],
lava:['Sali',[['naulakko','valot','vesi','taulu'],['sohva','jaatelo','flipperi','jukebox'],['lava','elokuva','karuselli','sauna']]],
tila:['Tupa',[['kukat','radio','vieras','tyokalu'],['lypsy','poyta','leikki','jaatelo'],['kasvi','auto','sauna','karuselli']]],
paja:['Halli',[['kahvi','radio','tyokalu','kello'],['nosturi','sohva','tv','kassat'],['robotti','saha','auto','lava']]],
koulu:['Luokka',[['kirjat','kello','vesi','kukat'],['naytto','leikki','sohva','akvaario'],['tahdet','kasvi','lava','golf']]],
kauppa:['Myymälä',[['karkki','peili','lelut','valot'],['kassat','jaatelo','leikki','sohva'],['portaat','hirvi','karuselli','suihku']]],
museo:['Näyttelysali',[['vieras','kirjat','taulu','peili'],['akvaario','naytto','takka','sohva'],['tahdet','hirvi','elokuva','suihku']]],
matka:['Aula',[['kahvi','vieras','radio','kirjat'],['takka','biljardi','tv','akvaario'],['sauna','golf','suihku','tahdet']]]};
// ---------- laskut ----------
const has=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);h^=h>>>13;h=Math.imul(h,1540483477);return(h^h>>>15)>>>0};
const tila=()=>{const x=X(),t=x.sis||={b:{},v:[],ma:0,pu:0,n:0};t.b||={};t.v||=[];return t};G.sisS=tila;
const paik=G.sisB=z=>tila().b[z.id]||={p:[0,0,0],k:0,e:0,te:null};
const esi=(z,s)=>HU[G.alaOf(z)][1][s];
// tulos: 0 toive, 1 kelpaa, 2 turha, 3 haitta. Järjestys tulee paikan nimestä
const PE=[[0,1,2,3],[1,0,3,2],[2,3,0,1],[3,2,1,0],[0,2,3,1],[1,3,2,0],[2,0,1,3],[3,1,0,2],[0,3,1,2],[1,2,0,3],[2,1,3,0],[3,0,2,1]];
G.sisTul=(z,s,i)=>PE[has(z.id+'#'+s+'a')%12][esi(z,s).indexOf(i)];
const oik=G.sisOik=(z,s,t=0)=>esi(z,s).find(i=>G.sisTul(z,s,i)===t);
const TE=G.SITE=[[.14,.03,0,-.03],[.36,.08,0,-.07],[.8,.18,0,-.12]],LEM=1.6,TAY=1.4;
const lem=G.sisLem=z=>has(z.id+'lempi')%3;
const teho=G.sisTe=(z,s,i)=>{const t=G.sisTul(z,s,i);return TE[s][t]*(t===0&&lem(z)===s?LEM:1)};
const val=p=>!!p&&p.e<=now(),kay=p=>val(p)&&!p.r;G.sisVal=val;G.sisKay=kay;
G.sisTayd=z=>{const q=X()&&X().sis&&X().sis.b[z.id];return!!q&&q.p.every((p,s)=>kay(p)&&G.sisTul(z,s,p.i)===0)};
G.sisK=z=>{const q=X()&&X().sis&&X().sis.b[z.id];if(!q)return 1;let k=1;q.p.forEach((p,s)=>{if(kay(p))k*=1+teho(z,s,p.i)});return G.sisTayd(z)?k*TAY:k};
// hinnat: pieni on puoli tuntia täyttä tuottoa, iso on puolen päivän poissaolotulot. Aina myös tuntuva siivu kassasta
const MI=G.sisMin=s=>s===0?30:s===1?120:Math.min(720,G.M().offCap/60)*Math.max(.5,G.M().off);
// ensimmäinen pieni esine on tutustumishintainen
G.sisEka=s=>s===0&&!tila().n;G.sisHinta=(z,s)=>G.minsC(G.sisEka(s)?7:MI(s),z.r);const AS=[0,240,1500];G.sisAs=s=>AS[s];
G.sisAuki=z=>G.auki('sisa')&&(S().biz[z.id]?.n||0)>=10;
G.sisOsta=(z,s,i)=>{const q=paik(z);if(!G.sisAuki(z)||q.p[s]||!esi(z,s).includes(i))return null;const h=G.sisHinta(z,s);if(!G.payR(z.r,h))return null;q.p[s]={i,h,e:now()+AS[s]*1000,a:0};q.k+=h;tila().n++;G.inc('sisN');G.addXp&&G.addXp([10,25,60][s]);laske(z);G.touch();return q.p[s]};
// myynnistä saa vain osan, eikä koskaan enempää kuin nykyinen hinta antaa
G.sisMyyH=(z,s)=>{const p=paik(z).p[s];return p?(p.r===2?0:p.r?.1:.35)*Math.min(p.h,G.sisHinta(z,s)):0};
G.sisMyy=(z,s)=>{const q=paik(z),p=q.p[s];if(!p)return null;const h=G.sisMyyH(z,s);laske(z);q.p[s]=0;q.k=Math.max(0,q.k-h);S().kas[z.r]+=h;G.touch();return{h,i:p.i}};
G.sisKorH=(z,s)=>{const p=paik(z).p[s];return p&&p.r?G.sisHinta(z,s)*(p.r===2?.4:.2):0};
G.sisKorj=(z,s)=>{const q=paik(z),p=q.p[s];if(!p||!p.r)return 0;const h=G.sisKorH(z,s);if(!G.payR(z.r,h))return 0;laske(z);p.r=0;q.k+=h;G.touch();return h};
G.sisRiko=(z,s,r=1)=>{const p=paik(z).p[s];if(!kay(p))return 0;laske(z);p.r=r;G.touch();return p.i};
// ---------- takaisinmaksu: paljonko esineet ovat oikeasti tuoneet. Paikan kokonaistuotosta lasketaan se osa, jota ilman esineitä ei olisi tullut ----------
const laske=z=>{const q=X().sis&&X().sis.b[z.id],b=S().biz[z.id];if(!q||!b)return;const te=b.te||0;if(q.te!==null&&te>q.te){const k=q.k0||1,d=(te-q.te)*(1-1/k);q.e+=d}q.te=te;q.k0=G.sisK(z);if(q.k>0){const m=q.e>=q.k*3?2:q.e>=q.k?1:0;if(m>(q.m||0)){q.m=m;G.emit('sisT',z,m)}}};
G.sisLaske=laske;const kaikki=()=>{const t=X()&&X().sis;if(!t)return;for(const id in t.b){const z=D.bi[id];if(!z)continue;const q=t.b[id],l=q.l||0;let v=0;q.p.forEach(p=>{if(val(p))v++});laske(z);if(v!==l){q.l=v;if(v>l)q.p.forEach((p,s)=>{if(val(p)&&!p.v){p.v=1;if(AS[s])G.emit('sisV',z,s)}});G.touch()}}};
// uusi alku tai vaalit nollaa paikan laskurin: esineet ja takaisinmaksu jatkuvat siitä, mihin jäivät
const nol=f=>{const t=X()&&X().sis;if(t)for(const id in t.b)if(f(D.bi[id])){t.b[id].te=null}};
if(G.uusiAlku){const u=G.uusiAlku;G.uusiAlku=r=>{const o=u(r);if(o)nol(z=>z&&z.r===r.i);return o}}{const e=G.elect;G.elect=()=>{const n=e();if(n)nol(()=>1);return n}}
const m0=G.vtM;G.vtM=(z,b)=>(m0?m0(z,b):1)*G.sisK(z);
let sec=0;const t0=G.onTick;G.onTick=dt=>{t0&&t0(dt);if((sec+=dt)>=4){sec=0;kaikki()}};const o0=G.offline;G.offline=()=>{const r=o0();kaikki();return r};
// ---------- vihjeet: asiakkaiden toiveet ja inhokit. Jokaisella paikalla on oma kertojansa ----------
const KER=G.SIKE=['turisti','isanta','nuori','naapuri','mummo','valtuutettu','myyja'];G.sisKer=z=>KER[has(z.id+'k')%KER.length];
G.sisTxt=(z,s,k)=>{const i=oik(z,s,k==='h'?0:3);return IT[i][k==='h'?3:4]};
G.sisTied=(z,s,k)=>tila().v.some(v=>v[0]===z.id&&v[1]===s&&v[2]===k);
// mahdollinen uusi vihje: ensin paikat, joissa raha liikkuu, ja kohdat, joissa ei vielä ole toivottua esinettä
G.sisVihje=(zz,kk)=>{if(!G.auki('sisa'))return null;const o=(zz?[zz]:D.biz.filter(z=>G.sisAuki(z))).flatMap(z=>{const q=X().sis&&X().sis.b[z.id];return[0,1,2].flatMap(s=>{const p=q&&q.p[s];if(p&&G.sisTul(z,s,p.i)===0)return[];return(kk?[kk]:['h','v']).filter(k=>!G.sisTied(z,s,k)).map(k=>({z,s,k,w:(k==='h'?1:.35)*(z.r===S().cur?1.5:1)*(.3+Math.log10(1+(G.M().biz[z.id]||0)))}))})});if(!o.length)return null;let r=R()*o.reduce((a,b)=>a+b.w,0),v=o[0];for(const q of o)if((r-=q.w)<=0){v=q;break}return{...v,ch:G.sisKer(v.z),in:v.z.n+'. Kävin siellä eilen.',t:G.sisTxt(v.z,v.s,v.k)}};
G.sisKuul=(v,l)=>{const t=tila();if(G.sisTied(v.z,v.s,v.k))return 0;t.v.unshift([v.z.id,v.s,v.k,now(),l]);if(t.v.length>180)t.v.length=180;G.inc('sisV');return 1};
G.sisMuis=z=>tila().v.filter(v=>v[0]===z.id).map(v=>({s:v[1],k:v[2],t:G.sisTxt(z,v[1],v[2]),l:v[4]}));
// ---------- posti: harvoin tuleva asiakaspalaute sähköpostiin ----------
const LAH=['Vakioasiakas','Ohikulkija','Nimetön, mutta tunnistat käsialasta','Tyytymätön ja kohtelias','Asiakas ikkunapöydästä','Serkkusi työkaveri','Kyläyhdistyksen sihteeri','Se, joka aina maksaa kolikoilla'];
G.sisPosti=()=>{const t=tila(),n=now();if(!t.ma)t.ma=n+(8+R()*10)*6e4;if(n<t.ma)return null;t.ma=n+(5+R()*4)*36e5;const v=G.sisVihje();if(!v)return null;G.sisKuul(v,'posti');const m={z:v.z.id,s:v.s,k:v.k,f:LAH[has(v.z.id+v.s+v.k)%LAH.length],at:n,l:0};(t.po||=[]).unshift(m);if(t.po.length>12)t.po.length=12;return m};
// tehtävät
const nq=G.quests.length;G.quests.push({t:'Hanki sisätiloihin yksi esine',m:'sisN',n:1,k:10,go:'sisa'},{t:'Kuule kolme asiakkaiden toivetta',m:'sisV',n:3,k:14,go:'sisa'},{t:'Hanki kuusi esinettä sisätiloihin',m:'sisN',n:6,k:24,go:'sisa'});if(G.qJ){G.qJ.splice(20,0,nq);G.qJ.splice(33,0,nq+1);G.qJ.splice(44,0,nq+2)}
})(globalThis);
