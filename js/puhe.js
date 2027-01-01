// Puhe ääneen: kyläläiset, kauppiaat ja radio sanovat asiansa oikeilla äänillä. Äänitteet on tehty valmiiksi (tools/radio/kylapuhe.py) ja pakattu
// paketeiksi audio/puhe/k<n>.mp3. Luettelo audio/puhe/kyla.json kertoo, missä kohdassa pakettia repliikki on. Teksti näkyy aina, vaikka ääni puuttuisi
(function(g){
const G=g.GAME,D=g.DATA,L=g.LOCAL,SAT=g.SAT,inst=!g.document;
// puhujan ääni: 0–4 naisia, 5–9 miehiä, d = matalampi, u = korkeampi
const VO={maija:'4',seppo:'8',mansikki:'3',reiska:'9d',doris:'1u',topi:'6d',marja:'1d',kukka:'2',pirkko:'0',masa:'9',liitu:'2',kaisa:'3',osmo:'7',sirkka:'0u',tauno:'8d',pasi:'7d',dosa:'5',pena:'9u',lasse:'5d',leena:'2u',taavi:'6',viivi:'3u',kalle:'7',ben:'9',laava:'8u',hannu:'6u',venla:'4u',heikki:'9d',aila:'1d',raija:'0u',saku:'5u',kirsti:'1',pakkanen:'8d',kimi:'5',tuula:'4d',valtteri:'6',kerttu:'0',kaarlo:'6d',mirja:'4',ville:'5d',einari:'8',laura:'3u',lauri:'7u',nalle:'9d',pinja:'2u',pilvi:'3d',tiina:'4u',rauno:'7d',veera:'1u',kaija:'0d',tatu:'6',ronja:'3',mauri:'9',tommi:'5u',outi:'4',valma:'2d',sointu:'3d',mummo:'0d',isanta:'6d',valtuutettu:'8',nuori:'5u',naapuri:'1',turisti:'9',myyja:'7u',poliisi:'8d',tonttu:'6u',me:'7',
kRane:'9d',kHemmi:'7d',kDani:'5u',kKirre:'3u',kAnse:'8d',kKale:'6d',kLeo:'7',kTaina:'4',kSilja:'2u',kMiska:'5',kHilma:'1d',kHessu:'9',vPate:'9d',vYka:'5d',vHilkka:'1d',vArska:'7u',vaihde:'2d',lapsi:'4u'};
const has=s=>{let h=5381;for(let i=0;i<s.length;i++)h=Math.imul(h,33)^s.charCodeAt(i);return h>>>0},id=(w,t)=>has((VO[w]||'7')+'|'+t).toString(36);
// ---------- henkilön omat vakiorepliikit: sama ihminen sanoo aina samalla tavalla ----------
const AL=['Psst. Kuulitko jo tämän?','Älä kerro kellekään, mutta...','Kampaaja sanoi, että...','Tämä on sitten ihan varmaa tietoa.','Lankoni kuuli Essolla.','Minulla on asiaa. Kuuntele.'];
const EP=['Tuolla rahalla saisi uuden auton. Oletko ihan varma?','Puolen päivän tulot yhteen esineeseen. Ei sillä, että laskisin.','Minä en sano mitään. Mutta katson sinua tarkasti.','Onko joku oikeasti pyytänyt tätä, vai keksitkö itse?','Jos tämä menee pieleen, se oli sinun ideasi.','Mummo olisi pannut rahat sukan varteen.'];
const TU=[['Niitä tuli bussilla! Kaksi kertaa!','Olin väärässä. Kerrankin mielelläni.','Tätähän kaikki odottivat!'],['Ihan mukava. Kukaan ei valita.','Noin joka kolmas käyttää sitä. Loput kiertävät.','Kelpaa. Parempaakin olisi voinut olla.'],['Kukaan ei ole koskenut siihen. Minä vain pyyhin pölyt.','Ne ripustavat siihen takkinsa.','Se on tuossa. Muuta hyvää en keksi.'],['Kolme lähti, ja yksi jäi valittamaan.','Asiakkaat kiertävät tämän kaukaa.','Joku kysyi, koska se viedään pois.']];
const JU=['Täällä on ihan mukava olla.','Tulin vain lämmittelemään. Älä kerro.','Onko teillä vielä sitä samaa kuin viimeksi?','Täällä on paremmat tuolit kuin meillä kotona.','Minä vain katselen. Katsominen on ilmaista.','Odotan kaveria. Olen odottanut tiistaista.','Kassajono on täällä kylän paras paikka jutella.','Tämä paikka on muuttunut. Hyvään suuntaan, luulen.'];
const ALK='Täällä on kolme tyhjää paikkaa. Asiakkaat kyllä tietävät, mitä ne haluavat, mutta eivät aina sano sitä.';
const SE=['En minä sitä hakenut.','Siellä en ole ennen käynyt. Enkä käy.','Kävin jo. Ei auttanut.','No, kiitos kuitenkin.'];
const oma=(A,w,n=1,k='')=>{const o=[],s=has(w+k);for(let i=0;i<n;i++)o.push(A[(s+i*(1+s%2))%A.length]);return[...new Set(o)]};
const PU=g.PUHE2={VO,id,AL:w=>oma(AL,w,2),EP:w=>oma(EP,w,2,'e'),TU:(w,t)=>oma(TU[t],w,1,'t'+t)[0],JU:w=>oma(JU,w,4,'j'),SE,ALK};
// ---------- koko luettelo ääninäyttelijöille ----------
PU.lista=()=>{const o={},p=(w,t)=>{if(t&&typeof t==='string')o[id(w,t)]=[VO[w]||'7',t,w]};
 for(const m of SAT.meet){m[2].forEach(t=>p(m[0],t));m[3].forEach(q=>p(m[0],q[1]))}
 for(const r of L.rumor){const w=VO[r[0]]?r[0]:'naapuri';PU.AL(w).forEach(t=>p(w,t));p(w,r[1]);PU.pala(r[3]).forEach(t=>p(w,t));p(w,'Oikeassa olet!');p(w,'Eipäs ollutkaan.')}
 for(const k in G.SUOS){const w=G.suosKer(D.bi[k]);p(w,G.SUOS[k][0]);p(w,G.SUOS[k][1])}for(const w of G.SIKE)SE.forEach(t=>p(w,t));
 p('mummo','Ny kysytähän murretta!');p('mummo','Justihin!');p('mummo','Voi hyvänen.');for(const w of L.word)p('mummo',`”${w[4]}” Mitä tarkoottaa ”${w[0]}”?`);
 for(const q of L.police){p('poliisi',q[0]);p('poliisi',q[1]);PU.pala(q[4]).forEach(t=>p('poliisi',t))}p('poliisi','Hyvin ratkaistu.');
 for(const[w,t]of[...G.kauPuheet(),...G.saaPuheet(),...G.varPuheet()])p(w,t);
 for(const z of D.biz){const w=G.sisKer(z);p(w,z.n+'. Kävin siellä eilen.');for(let s=0;s<3;s++)for(const k of['h','v'])p(w,G.sisTxt(z,s,k));PU.EP(z.ma).forEach(t=>p(z.ma,t));p(z.ma,ALK);for(let t=0;t<4;t++)p(z.ma,PU.TU(z.ma,t))}
 for(const w of G.SIKE)PU.JU(w).forEach(t=>p(w,t));
 return o};
// pitkä selitys on lauseina, jotta vain osa siitä voi vaihtua
PU.pala=t=>{const o=[];let b='';for(const s of(t||'').split(/(?<=[.!?]”?) /)){b=b?b+' '+s:s;if(/(^| )(\d+|[A-ZÅÄÖ])\.$/.test(b))continue;o.push(b.trim());b=''}if(b)o.push(b.trim());return o.filter(Boolean)};
if(inst)return;
// ---------- toisto ----------
let LU=null,lat=null,nyt=null;const PA=new Map();
const luettelo=()=>LU?Promise.resolve(LU):lat||=fetch('audio/puhe/kyla.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{const m=new Map();j.forEach((p,n)=>{let a=0;for(const q of p.split(',')){const[i,l]=q.split(':');m.set(i,[n,a,+l]);a+=+l}});LU=m;return m}).catch(e=>{lat=null;throw e});
const paketti=n=>{let p=PA.get(n);if(p){PA.delete(n);PA.set(n,p);return p}p=g.SND.haeAani('audio/puhe/k'+n+'.mp3').catch(e=>{PA.delete(n);throw e});PA.set(n,p);if(PA.size>4)PA.delete(PA.keys().next().value);return p};
// teksti repliikeiksi: pisin tunnettu pätkä kerrallaan, tuntemattomat lauseet (luvut, nimet) jäävät vain luettaviksi
const jako=(w,t)=>{if(LU.has(id(w,t)))return[id(w,t)];const L=PU.pala(t),o=[];for(let a=0;a<L.length;){let b=L.length;for(;b>a;b--){const k=id(w,L.slice(a,b).join(' '));if(LU.has(k)){o.push(k);break}}a=b>a?b:a+1}return o};
const paalla=()=>G.S&&G.S.set&&(G.S.set.voi??.9)>0&&!document.hidden;
PU.hiljaa=()=>{if(nyt){const q=nyt;nyt=null;q.c&&q.c.stop()}};
// etukäteen: kartalla kävelevän juttu on valmiina, kun häntä napautetaan
PU.valmis=(w,T)=>{if(!paalla())return;luettelo().then(()=>{for(const t of T)for(const k of jako(w,t))paketti(LU.get(k)[0]).catch(()=>{})}).catch(()=>{})};
// palauttaa keston sekunteina tai 0, jos ääntä ei ole. Jatkaa itse useamman pätkän läpi
PU.sano=async(w,t,o={})=>{PU.hiljaa();if(!paalla())return 0;const q=nyt={c:null};try{await luettelo();const K=jako(w,t);if(!K.length||nyt!==q)return 0;const B=await Promise.all(K.map(async k=>{const[n,a,l]=LU.get(k),b=await paketti(n);return g.SND.puhBuf('k'+k,b.slice(a,a+l))}));if(nyt!==q)return 0;const d=B.reduce((s,b)=>s+b.duration,0)+(B.length-1)*.16;
 (async()=>{for(const b of B){if(nyt!==q)return;const c=q.c=g.SND.puhSoi(b);if(!c)return;await new Promise(r=>setTimeout(r,b.duration*1000+160))}if(nyt===q){nyt=null;o.loppu&&o.loppu()}})();return d}catch(e){if(nyt===q)nyt=null;return 0}};
PU.soi=()=>!!nyt;
})(globalThis);
