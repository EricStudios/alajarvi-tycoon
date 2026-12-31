// Mainosvaatteet: joka yrityksellä ja kylällä on omat lippikset, paidat ja takit. Kuka tahansa hahmo voi pukea ne päälleen.
// Kentät hahmossa: hat 15–19 + hb (kenen mainos) + hv (väri), o 12–19 + ob + ov. Hyöty lasketaan mainostettavan paikan tuloihin.
(function(g){
const V=g.AVA,D=g.DATA,G=g.GAME,MM=g.MAAM,{I,L,S,F,sh}=V.H;
// [lyhyt nimi rintaan, selkäteksti]
const T={munkki:['MUNKKI','Reikä on ilmainen'],sali:['SALI','Tauolla tarjolla kahvia ja vaivaantunut hiljaisuus'],mansikka:['MANSIKKA','Joka toinen koriin, joka toinen suuhun'],korjaamo:['KORJAAMO','Kyllä se siitä lähtee'],traktori:['TRAKTORI','Ruuhkan etupäässä vuodesta yksi'],saha1:['SAHA','Mitattu kerran, sahattu kolmesti'],
tupa:['TUPA','Mehu on vahvaa, mieli leppoisa'],puutarha:['PUUTARHA','Kitkeminen on kuntosali'],mehu:['MEHU','Puristaa silloinkin kun ei tarvitsisi'],grilli:['GRILLI','Kaikilla mausteilla, kiitos'],alakyla:['ALAKYLÄ','Kello soi, minä en'],talli:['TALLI','Hevonen on oikeassa'],jami:['JAMI','Käsillä tehty'],saha2:['SAHA','Hyvä tuoksu, kova ääni'],
tori:['PALOTORI','Kahville, vaikka sataisi'],albert:['ALBERT','Reunat syödään aina'],pysakki:['PYSÄKKI','Bussi ei tullut, mutta jäin'],alareksi:['ALAREKSI','Hiljaa, kohta tulee paras kohta'],kitro:['KITRO','Kolmas palo oli tuomarin vika'],koulukeskus:['LUKIO','Läksyt oli, koira on'],nelimarkka:['MUSEO','Saa katsoa, ei koskea'],aalto:['AALTO','Suora viiva on mielikuvituksen puutetta'],
kapy:['KÄPY','Sauna lämpiää aina kohta'],portti:['HOISKO','Kahvi ensin, bensa sitten'],tulivuori:['TULIVUORI','Viimeksi purkautui ennen mummoa'],lava:['LAVA','Hakuvuoro on alkanut'],elain:['ELÄINTILA','Vuohi söi hintalapun'],clt:['HIRSI','Suoraan seisova, toisin kuin tekijä'],alu:['ALUMIINI','Kevyttä työtä, painava palkka'],
lgrilli:['GRILLI','Lumi ei kuulu hampurilaiseen'],valkea:['VALKEA','Latu auki, kunto kiinni'],suokon:['SUOKON','Ylhäältä näkyy naapurinkin piha'],taimela:['TAIMELA','Välitunti on paras aine'],opisto:['OPISTO','Sointuja on kolme, kursseja neljä'],hirsi:['HUVILAT','Verkko ei toimi, ja se on tarkoitus'],energia:['ENERGIA','Valot päällä, töpseli seinässä'],
paatti:['PAATTI','Ei ole vielä uponnut'],kukko:['KUKKO','Herätys, halusit tai et'],muikku:['MUIKKU','Pää mukaan vai ei, siinä kysymys'],linnan:['LINNAN','Kädet ylös ja eväät alhaalla'],vietsaari:['VIETSAARI','Eksyin tänne tahallani'],tainio:['TAINIO','Kysy kertotaulusta'],hannunkivi:['HANNUNKIVI','Lomalla myös maanantaina'],
nalle:['LEIPOMO','Pulla päivässä on alku'],harri:['HARRI','Tämäkin paita on taidetta'],kentta:['KENTTÄ','Lentoaika riippuu lampaista'],tivoli:['TIVOLI','Vielä yksi kierros'],tahti:['TÄHTI','Aamupala loppuu aina liian aikaisin'],onnela:['ONNELA','Koti kulkee perässä'],tuuri:['TUURI','Tulin ostamaan yhden asian'],
tango:['TANGO','Kaiho kuuluu hintaan'],provinssi:['PROVINSSI','Teltta löytyi, kenkä ei'],stadion:['STADION','Tolppa on kahdestoista pelaaja'],duudson:['PUISTO','Kypärä on päässä syystä'],ideapark:['IDEA','Auto jäi jonnekin riville C'],areena:['AREENA','Seisoin ihan edessä'],risti:['RISTI','Näkyy lakeuksille asti']};
const KY=[['SAUKKO','Sieltä mistä munkki tuoksuu'],['KUREJOKI','Joki vie, kylä jää'],['ALAJÄRVI','Yläjärveä ei ole nähty'],['HOISKO','Portti on auki'],['LEHTIMÄKI','Mäkeä riittää kumpaankin suuntaan'],['KIVIJÄRVI','Kiviä on, järvi on'],['ALAVUS','Alavilla mailla, korkealla mielellä'],['SEINÄJOKI','Lakeus alkaa tästä']];
const B=V.mer={};D.biz.forEach(z=>{const t=T[z.id]||[z.n.split(' ')[0].toUpperCase().slice(0,10),''];B[z.id]={id:z.id,n:t[0],s:t[1],p:z.n,ic:z.ic,c:z.c,r:z.r}});
B.munkki.po='#6b3f2a'; // vaalea munkki näkyy vain tummalla merkillä
D.reg.forEach((r,i)=>B['kyla'+i]={id:'kyla'+i,n:KY[i][0],s:KY[i][1],p:r.n,c:r.c,mm:MM.r(i),r:i,kyla:1});
// vaatteet: [numero, nimi, yrityksen taso, jolla se avautuu]
V.HV=[[15,'Lippis',5],[16,'Rekkalippis',25],[17,'Pipo',50],[18,'Kalastajahattu',100],[19,'Aurinkolippa',150]];
V.PV=[[12,'T-paita',10],[17,'Pikee',25],[13,'Huppari',40],[14,'Huomioliivi',60],[18,'Esiliina',75],[15,'Pelipaita',100],[19,'Tuulitakki',150],[16,'Collegetakki',200]];
const val=c=>{const n=parseInt(c.slice(1),16);return((n>>16)*.3+((n>>8)&255)*.59+(n&255)*.11)/255},hex=c=>'#'+(c.match(/\d+/g)||[0,0,0]).map(n=>(+n).toString(16).padStart(2,'0')).join(''),tum=(c,k)=>hex(sh(c,k));
// värit: 0 yrityksen oma, 1 vaalea, 2 tumma. c kangas, t painatus, r reuna/kaulus, h hihat, ly lyhyet hihat
const VC={},vari=(id,v,o)=>{const key=id+v+'|'+o;if(VC[key])return VC[key];const b=B[id]||B.munkki,c=v===1?'#fbf6e9':v===2?'#2a3742':b.c,l=val(c)>.62,pim=val(b.c)>.5?tum(b.c,.55):b.c;const m={b,c,t:v===1?pim:l?'#29333b':'#fff',r:v===1?b.c:v===2?b.c:tum(b.c,.72),h:c,ly:[12,15,17].includes(o)};if(o===16)m.h=v===1?b.c:'#f6efdc',m.kir=v===1?b.c:'#f6efdc';if(o===14){m.c=m.h=v===2?'#5b6770':'#34414c';m.lv=v===1?'#ff9436':'#e4f03c'}if(o===18){m.h=m.c='#fbf6e9';m.e=c}if(o===19)m.h=m.r;return VC[key]=m};
V.vari=a=>vari(a.ob,a.ov||0,a.o);
const kuva=(b,x,y,k)=>b.mm?MM.v(b.mm,tum(b.c,.6),'','#fff8e6').replace('<svg class=""',`<svg x="${x-k*.62}" y="${y-k*.5}" width="${k*1.24}" height="${k*.97}"`):g.ICONS&&g.ICONS[b.ic]?`<g style="--ik:#29333b;color:#29333b" transform="translate(${x-k/2} ${y-k/2}) scale(${(k/36).toFixed(3)})">${g.ICONS[b.ic]}</g>`:'';
const merkki=(b,x,y,k,w=2)=>`<circle cx="${x}" cy="${y}" r="${(k*.7).toFixed(1)}" fill="${b.po||'#fff8e6'}" stroke="${I}" stroke-width="${w}"/>`+kuva(b,x,y,k);
// teksti mahtuu aina: leveys lasketaan kirjaimista ja pitkä sana puristetaan
const teksti=(s,x,y,k,c,w,reu)=>{const lev=[...s].reduce((q,m)=>q+('I1JÍ'.includes(m)?.27:'MW'.includes(m)?.66:.47),0)*k;return`<text x="${x}" y="${y}" text-anchor="middle" font-family="Kyltti,Arial Narrow,Arial,sans-serif" font-size="${k}" fill="${c}"${reu?` stroke="${reu}" stroke-width="2.4" paint-order="stroke" stroke-linejoin="round"`:''} textLength="${Math.min(w,lev).toFixed(1)}" lengthAdjust="spacingAndGlyphs">${s}</text>`};
const b0='M8 112 C10 88 28 85 40 83 L60 83 C72 85 90 88 92 112Z';
// päähineet
V.hattu=a=>{const m=vari(a.hb,a.hv||0,0),b=m.b,c=m.c,r=m.r;return[
()=>L('M24 37 C21 7 79 7 76 37 Q50 29 24 37Z',c)+S('M50 14 C46 18 37 26 35 33 M50 14 C54 18 63 26 65 33',1.5,m.t+'66')+`<circle cx="50" cy="14" r="2.4" fill="${r}" stroke="${I}" stroke-width="1.6"/>`+L('M20 38 Q50 25 80 38 Q88 41 86 45 Q50 34 14 45 Q12 41 20 38Z',r)+merkki(b,50,24,12.5),
()=>L('M24 37 C21 5 79 5 76 37 Q50 29 24 37Z',c)+F('M28 20h7v5h-7z M27 27h6v5h-6z M65 20h7v5h-7z M67 27h6v5h-6z',I,.22)+L('M34 32.5 C33 14 38 7 50 7 C62 7 67 14 66 32.5 Q50 29 34 32.5Z','#fff8e6',2.2)+L('M20 38 Q50 25 80 38 Q88 41 86 45 Q50 34 14 45 Q12 41 20 38Z',c)+S('M22 40.5 Q50 29 78 40.5',1.6,'#ffffff88')+(b.po?merkki(b,50,19.5,12.5):kuva(b,50,19.5,18)),
()=>L('M25 38 C21 9 79 9 75 38Z',c)+S('M35 17 L33 30 M43 13.5 L42 30 M57 13.5 L58 30 M65 17 L67 30',1.6,m.t+'55')+`<circle cx="50" cy="11" r="6.5" fill="${r}" stroke="${I}" stroke-width="2.4"/>`+L('M23 32 h54 q3 0 3 4 v7 q0 3 -3 3 h-54 q-3 0 -3 -3 v-7 q0 -4 3 -4z',r)+merkki(b,50,38,12.5),
()=>L('M30 34 C28 12 36 10 50 10 C64 10 72 12 70 34Z',c)+L('M29 29 Q50 23 71 29 L88 43 Q90 47 84 46 Q50 34 16 46 Q10 47 12 43Z',c)+S('M22 41 Q50 30 78 41',1.5,m.t+'66')+S('M30 28 Q50 22 70 28',4.5,r)+merkki(b,50,20,11.5),
()=>L('M24 42 C22 22 78 22 76 42 L76 34 C70 22 30 22 24 34Z',r)+L('M25 41 C27 27 73 27 75 41 Q50 31 25 41Z',c)+L('M22 40 Q50 27 78 40 Q90 45 88 50 Q50 37 12 50 Q10 45 22 40Z',c)+merkki(b,50,31,10)][a.hat-15]?.()||''};
// asut: rintakuva näyttää kauluksen ja merkin, kokovartalo koko painatuksen (rinta)
V.paita=(a,koko)=>{const m=V.vari(a),b=m.b,r=m.r,c=m.c,P=koko?F('M-20 70H130V170H-20Z',c):L(b0,c),lo=koko?'':merkki(b,50,102,11.5,1.8);switch(a.o){
case 12:return P+S('M39 84.5 Q50 95 61 84.5',7)+S('M39 84.5 Q50 95 61 84.5',3.4,r)+(koko?'':S('M24 92 L21 112 M76 92 L79 112',1.8,I+'88')+lo);
case 13:return P+L('M33 91 C27 78 73 78 67 91 Q60 99 50 97 Q40 99 33 91Z',r)+L('M40 84 Q50 93 60 84 Q58 92 50 93 Q42 92 40 84Z',tum(hexOr(r),.6),1.6)+S('M42 95 L41 106 M58 95 L59 106',4)+S('M42 95 L41 106 M58 95 L59 106',2,'#fff8e6')+lo;
case 14:return P+L('M23 87.500 L41 83.500 L47 112 L14 112 C15 100 18 91 23 87.500Z M77 87.500 L59 83.500 L53 112 L86 112 C85 100 82 91 77 87.500Z',m.lv)+S('M30 86.500 L31 112 M70 86.500 L69 112',4.6,'#e3eaed')+(koko?'':merkki(b,24,102,10.500,1.8));
case 15:return P+F('M18 90 L30 86 L30 112 L14 112Z M44 88 L56 88 L56 112 L44 112Z M82 90 L70 86 L70 112 L86 112Z',r)+L('M39 83 L50 97 L61 83 L57 82 L50 91 L43 82Z','#fff8e6',2)+(koko?'':merkki(b,50,103,10.500,1.8));
case 16:return P+L('M36 86 Q50 97 64 86 L61 82 Q50 91 39 82Z',m.h,2)+S('M38 86.500 Q50 95.500 62 86.500',1.6,r)+(koko?'':L('M8 112 C10 96 16 90 25 87 L30 112Z M92 112 C90 96 84 90 75 87 L70 112Z',m.h,2.2))+S('M50 94 L50 112',2)+(koko?'':teksti(b.n[0],38,109,14,m.kir,14,I)+merkki(b,61,103,9.500,1.6));
case 17:return P+L('M39 82 L50 92 L45 100 L32 88Z M61 82 L50 92 L55 100 L68 88Z',r,2.2)+S('M50 93 L50 108',2)+`<circle cx="50" cy="99" r="1.500" fill="#fff8e6"/><circle cx="50" cy="105" r="1.500" fill="#fff8e6"/>`+(koko?'':merkki(b,72,101,9.500,1.600));
case 18:return P+L('M40 83 L50 93 L60 83 L64 89 L51 98 L49 98 L36 89Z','#fff',2)+S('M34 96 L39 83 M66 96 L61 83',5)+S('M34 96 L39 83 M66 96 L61 83',2.600,m.e)+L('M30 95 Q50 100 70 95 L75 112 L25 112Z',m.e)+(koko?'':merkki(b,50,106,8.500,1.600));
case 19:return P+F('M9 104 Q50 98 91 104 L92 112 L8 112Z',r)+S('M9.500 104 Q50 98 90.500 104',2.200,'#fff8e6')+L('M36 90 C36 80 64 80 64 90 L58 95 L50 90 L42 95Z',r,2.200)+S('M50 91 L50 112',2.200)+(koko?'':merkki(b,30,97,8.500,1.600));
}return P};
const hexOr=c=>c[0]==='#'?c:hex(c);
V.rinta=a=>{const m=V.vari(a),b=m.b,r=m.r,t=m.t,n=(x,y,k,w,c=t,reu)=>teksti(b.n,x,y,k,c,w,reu),ala=c=>F('M30 116 h60 v44 h-60z',c);switch(a.o){
case 12:return merkki(b,60,116,19,2.2)+n(60,145,13,40);
case 13:return merkki(b,60,112,13,2)+n(60,130,11,44)+L('M44 134 H76 L82 150 H38Z',r,2.2);
case 14:return ala(m.c)+L('M33 92 L51 90 L57 112 L57 158 L30 158Z M87 92 L69 90 L63 112 L63 158 L90 158Z',m.lv)+S('M41 90 L41 158 M79 90 L79 158',5,'#e3eaed')+`<rect x="29" y="126" width="62" height="13" fill="#e3eaed"/>`+S('M30 126 H90 M30 139 H90',1.4)+n(60,137,11.5,52,'#29333b')+merkki(b,72,112,9,1.6);
case 15:return ala(m.c)+F('M40 92 L40 160 L30 160 L30 92Z M54 94 H66 V160 H54Z M80 92 H90 V160 H80Z',r)+merkki(b,60,113,15,2)+n(60,146,14,48,'#fff8e6',I);
case 16:return ala(m.c)+S('M60 100 L60 158',2.2)+[112,124,136].map(y=>`<circle cx="60" cy="${y}" r="2" fill="#f6efdc" stroke="${I}" stroke-width="1.2"/>`).join('')+teksti(b.n[0],46,125,24,m.kir,22,I)+merkki(b,75,116,12,1.8)+S('M31 146 H89',4,m.kir)+S('M31 151 H89',2,val(m.kir)>.8?r:'#f6efdc');
case 17:return ala(m.c)+S('M60 100 L60 118',2)+merkki(b,75,114,10,1.6)+n(60,142,12,44);
case 18:return ala(m.c)+L('M39 104 Q60 109 81 104 L86 158 H34Z',m.e)+merkki(b,60,119,15,2)+n(60,142,11.5,42,val(m.e)>.62?'#29333b':'#fff')+S('M46 147 H74',2,r);
case 19:return ala(m.c)+F('M28 112 Q60 104 92 112 V130 Q60 122 28 130Z',r)+S('M28 112 Q60 104 92 112 M28 130 Q60 122 92 130',2.2,'#fff8e6')+S('M60 96 L60 158',2.4)+n(60,125,12,48,'#fff8e6',I)+merkki(b,75,143,11,1.7);
}return''};
// pelkkä vaate valikon ruutuun
V.vaate=(laji,nro,id,v=0)=>{if(laji==='h')return`<svg class="vaa" viewBox="8 2 84 52" aria-hidden="true">${V.hattu({hat:nro,hb:id,hv:v})}</svg>`;const a={o:nro,ob:id,ov:v},m=V.vari(a),t='M35 90 Q60 82 85 90 Q91 122 88 152 Q60 160 32 152 Q29 122 35 90Z',c='va'+Math.random().toString(36).slice(2,8),hi=m.ly?S('M37 97 Q31 106 29 118',21)+S('M83 97 Q89 106 91 118',21)+S('M37 97 Q31 106 29 118',16,m.h)+S('M83 97 Q89 106 91 118',16,m.h):S('M37 98 Q25 118 27 142',18)+S('M83 98 Q95 118 93 142',18)+S('M37 98 Q25 118 27 142',13,m.h)+S('M83 98 Q95 118 93 142',13,m.h);return`<svg class="vaa" viewBox="12 82 96 78" aria-hidden="true"><clipPath id="${c}"><path d="${t}"/></clipPath>${hi}${F(t,m.c)}<g clip-path="url(#${c})"><g transform="translate(10 6)">${V.paita(a,1)}</g>${V.rinta(a)}</g><path d="${t}" fill="none" stroke="${I}" stroke-width="2.8"/></svg>`};
V.merkki=(id,k=36)=>{const b=B[id];return`<svg class="vme" viewBox="0 0 40 40" width="${k}" height="${k}" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="${b.c}" stroke="${I}" stroke-width="2.4"/><circle cx="20" cy="20" r="14.500" fill="${b.po||'#fff8e6'}"/>${kuva(b,20,20,22)}</svg>`};
// ---------- pelin puoli: mitä on auki ja mitä mainos tuottaa ----------
const X=()=>G.S.x,W=()=>X().vk||(X().vk={});
// korkein taso, jolla paikka on käynyt: vaatteet säilyvät myös vaalien ja uuden alun yli
const taso=G.vaTaso=id=>{const b=B[id];if(!b)return 0;const o=W()[id]||0;let n;if(b.sp)return[0,50,100,200][Math.min(3,X().ads.seen[b.sp]||0)];if(b.kyla){const z=D.reg[b.r].biz;n=b.r<G.S.reg?Math.floor(z.reduce((s,q)=>s+Math.min(400,G.S.biz[q.id]?.n||0),0)/z.length):0}else n=G.S.biz[id]?.n||0;if(n>o){W()[id]=n;return n}return o};
G.vaKirjaa=()=>{if(G.S&&X())for(const k in B)taso(k)};G.vaAuki=(id,v)=>taso(id)>=v[2];
G.vaMerkit=g=>Object.values(B).filter(b=>(!g||(b.sp?'sp':b.kyla?'kyla':'oma')===g)&&taso(b.id)>=5);
// oikeat paikalliset yritykset ja suomalaiset tuotteet: vaatteet saa katsomalla mainoksen (oikeat.js)
V.sponsori=(a,n)=>{B['sp_'+a.id]={id:'sp_'+a.id,sp:a.id,n,s:a.slo,p:a.n,ic:a.ic,c:a.c[0],laaja:1}};for(const k in B)if(B[k].kyla)B[k].laaja=1;
const OMA=.06,TYO=.02,KATTO=.1,LAAJA=.04;let mk=null;
// jokainen mainos: [merkki, osuus]. Oma hahmo mainostaa eniten, työssä olevat ja johtoryhmä vähän
const lue=()=>{const o={},t={},tl={},lis=(a,oma)=>{for(const id of[a.hat>14&&a.hb,a.o>11&&a.ob]){const b=id&&B[id];if(!b)continue;const q=oma?OMA:TYO,koh=b.sp?D.biz.map(z=>z.id):b.kyla?D.reg[b.r].biz.map(z=>z.id):[id];for(const k of koh){const m=oma?o:b.laaja?tl:t;m[k]=(m[k]||0)+q/(b.laaja?4:1)}}};lis(V.get('me'),1);const c=G.CR;if(c)for(const k in c.v)if(G.S.biz[k]?.ml)lis(V.get(c.v[k].f));for(const i of G.S.team||[]){const l=D.li[i];if(l)lis(V.get(l.av))}const r={};for(const k of new Set([...Object.keys(o),...Object.keys(t),...Object.keys(tl)]))r[k]=1+(o[k]||0)+Math.min(KATTO,t[k]||0)+Math.min(LAAJA,tl[k]||0);return r};
G.mainos=id=>{if(!mk)try{mk=lue()}catch(e){mk={}}return mk[id]||1};const t0=G.touch;G.touch=()=>{mk=null;if(asuT()){V.ver++;for(const f of V.tyhja)f()}return t0()};
// ---------- työasut: asu kuuluu paikalle eikä ihmiselle. Uusi työntekijä saa sen heti, eikä naamaan kosketa ----------
const AV=['hat','hb','hv','o','ob','ov'],asut=G.asut=()=>X().asu||(X().asu={});
const riisu=p=>{if(typeof p.f==='string'){const a=G.S.av[p.f];if(a)for(const k of AV)delete a[k]}else if(p.f0){p.f=p.f0;delete p.f0}delete p.ua};
// vaihtaa asun vain, kun paikka, työntekijä tai asu on muuttunut
const asuT=()=>{const c=G.CR;if(!c||!G.S||!X()||!X().asu)return 0;let n=0;for(const k in c.v){const p=c.v[k],u=X().asu[k],t=u?AV.map(q=>u[q]??'').join('.'):'';if((p.ua||'')===t)continue;riisu(p);if(u){if(typeof p.f==='string')Object.assign(G.S.av[p.f]||={},u);else{p.f0={...p.f};Object.assign(p.f,u)}p.ua=t}n++}for(const p of c.b)if(p.ua){riisu(p);n++}return n};
// PR 6:n tallennus: puettu vaate siirtyy paikan työasuksi ja jokainen saa oman naamansa takaisin
const asuU=()=>{const c=G.CR;if(X().asu||!c)return;const u=X().asu={},pois=p=>{if(typeof p.f==='string')delete G.S.av[p.f];else if(p.f0){p.f=p.f0;delete p.f0}};for(const k in c.v){const p=c.v[k],a=typeof p.f==='string'?G.S.av[p.f]||{}:p.f,o={};if(a.hat>14&&B[a.hb])Object.assign(o,{hat:a.hat,hb:a.hb},a.hv?{hv:a.hv}:{});if(a.o>11&&B[a.ob])Object.assign(o,{o:a.o,ob:a.ob},a.ov?{ov:a.ov}:{});if(Object.keys(o).length)u[k]=o;pois(p)}for(const p of c.b)pois(p)};
const vm=G.vtM;G.vtM=(z,b)=>vm(z,b)*G.mainos(z.id);
const ix=G.initX;G.initX=s=>{ix(s);mk=null;try{asuU();asuT()}catch(e){}};for(const n of['elect','uusiAlku']){const f=G[n];if(f)G[n]=(...a)=>{G.vaKirjaa();return f(...a)}}
// kyläläiset pukeutuvat suosittujen paikkojen vaatteisiin: sama asu koko päivän, kartalla ja jutellessa
const KV=['nuori','isanta','naapuri','turisti'],get0=V.get;let kd='',ko={};
const kylaAsu=id=>{const d=G.dayOf();if(kd!==d){if(kd)setTimeout(V.muuttui,0);kd=d;ko={}}if(id in ko)return ko[id];const s=G.vaMerkit().filter(b=>!b.kyla&&taso(b.id)>=(b.sp?50:100));let h=0;for(const q of d+id)h=(h*31+q.charCodeAt(0))>>>0;if(!s.length||h%5>2)return ko[id]=null;const b=s[(h>>>4)%s.length],hv=V.HV.filter(v=>taso(b.id)>=v[2]),pv=V.PV.filter(v=>taso(b.id)>=v[2]),o={};if(h&8||id==='turisti')Object.assign(o,{hat:hv[(h>>>9)%hv.length][0],hb:b.id,hv:(h>>>13)%3});if(!o.hat||h&16)Object.assign(o,{o:pv[(h>>>6)%pv.length][0],ob:b.id,ov:(h>>>15)%3});return ko[id]=o};
V.get=id=>{const a=get0(id);if(typeof id==='string'&&KV.includes(id)&&G.S&&G.S.x&&G.S.x.cr&&!G.S.av[id]){const k=kylaAsu(id);if(k)return{...a,...k}}return a};
// kuvavälimuistit (kartta, minipelit) huomaavat uuden asun tästä
V.ver=0;V.tyhja=[];V.muuttui=()=>{V.ver++;for(const f of V.tyhja)f();G.touch()};
})(globalThis);
