// Turvallisuus: viisi osa-aluetta, vahingot ja varoitukset, vakuutus bonusluokkineen, vahingottomat päivät ja tarkastus
(function(g){
const D=g.DATA,G=g.GAME,S=()=>G.S,X=()=>G.S.x,now=()=>G.now(),R=Math.random,cl=(a,b,c)=>Math.max(b,Math.min(c,a));
const KT=G.KT={palo:['Paloturva','fire-extinguisher',['Palovaroitin','Sammutuspeitto','Käsisammutin','Vesiämpäri ja sille vastuuhenkilö','Poistumiskyltit','Palo-ovet','Sprinklerit','Oma paloposti','Paloharjoitus kahvilla','Suora linja asemalle','Kylän oma letku']],tyo:['Työturva','safety-vest',['Turvakengät','Huomioliivit','Kypärät','Taukojumppa','Hiekoitettu piha','Ensiapukurssi','Kaiteet','Oikeat tikkaat','Työparit','Fysioterapeutti','Nolla haavaa -kulttuuri']],tieto:['Tietoturva','locked',['Oikea salasana','Toinen oikea salasana','Varmuuskopio','Varmuuskopion varmuuskopio','Huijauskoulutus','Kaksi vaihetta kirjautumiseen','Palomuuri','Lokit talteen','Harjoitushuijari','Oma valvomo','Kyberkylä']],huolto:['Huolto','wrench',['Öljynvaihto','Puhtaat räystäät','Talvirenkaat','Eristetyt putket','Huoltokirja','Uusi katto','Varaosahylly','Katsastus ajallaan','Huoltosopimus','Kunnonvalvonta','Huolto-Reiska 24 h']],vakaus:['Varautuminen','battery',['Termospullo','Otsalamput','Aggregaatti','Varamies','Varamiehen varamies','Vararahasto','Toinen tukkuri','Varakeittiö','Kriisisuunnitelma','Varakylä','Suunnitelma C']]};
const VA=G.VA=[['Ei vakuutusta',0,0],['Perus',.01,.5],['Laaja',.02,.8],['Täysi',.035,1]];
const HI=[2,4,6,9,13,18,24,32,42,55,75];
const ruo=['munkki','grilli','lgrilli','nalle','albert','mehu','tori','muikku'],sau=['kapy','valkea','hirsi','hannunkivi','tahti','onnela','paatti'],paj=['saha1','saha2','clt','alu','korjaamo','traktori','hirsi','energia'],lai=['koulukeskus','opisto','taimela','risti','nelimarkka','aalto','alakyla','tainio','harri'],mk=()=>new Date(now()).getMonth(),tal=()=>mk()>10||mk()<3,kes=()=>mk()>4&&mk()<8;
// [laji, missä, otsikko, teksti, rajuus, ehto]
const VH=G.VH=[
['palo',0,'Kahvinkeitin kärysi','Keitin jäi päälle perjantaina. Maanantai haisee.',.8],
['palo',ruo,'Rasva roiskahti','Liekki nousi ja kulmakarvat lähtivät. Henkilökunta näyttää nyt yllättyneeltä.',1.2],
['palo',sau,'Kiuas intoutui','Löyly tuli ulos ikkunasta. Naapuri kiitti.',1],
['palo',0,'Roskapönttö leimahti','Pönttö oli muovia ja kekäle ei.',.7],
['tyo',0,'Harava osui otsaan','Varsi voitti erän. Sairausloma alkoi heti.',.7],
['tyo',ruo,'Selkä meni jumiin','Jauhosäkki voitti. Töitä johdetaan nyt lattialta.',1],
['tyo',0,'Piha oli peilijäässä','Kolme liukastui, yksi ehti kuvata.',.9,tal],
['tyo',paj,'Vasara löysi peukalon','Kuulu huuto kuului Lappajärvelle asti.',1],
['tyo',0,'Tikkaat pettivät','Kukaan ei loukkaantunut. Ylpeys kyllä.',.9],
['tieto',0,'Kassa meni lukkoon','Salasana oli munkki1. Joku muukin arvasi sen.',1],
['tieto',0,'Varmuuskopio hukkui','Se oli kahvikupin alla. Kuppi oli täynnä.',.9],
['tieto',0,'”Pankista” soitettiin','Soittaja oli kohtelias. Pankki ei ollut pankki.',1.2],
['tieto',0,'Some-tili kaapattiin','Tili julkaisee vain kissoja. Seuraajat tuplaantuivat.',.6],
['huolto',0,'Putki jäätyi','Vesi tulee kuutioina.',1.1,tal],
['huolto',0,'Katto vuotaa','Ämpäreitä on kolme, reikiä neljä.',1],
['huolto',ruo,'Kylmäkone hyytyi','Henkilökunta syö jäätelöä niin nopeasti kuin pystyy.',1],
['huolto',0,'Orava meni muuntajaan','Sähköt poikki. Orava voi hyvin ja on pahoillaan.',1.1],
['huolto',0,'Hirvi nojasi aitaan','Aita antoi periksi. Hirvi ei.',.7],
['huolto',0,'Ukkonen osui mastoon','Radio soittaa nyt vain yhtä humppaa.',1.1,kes]];
// [laji, kuka, viesti, korjaa, jätä, ehto]
const VR=G.VR=[
['palo','reiska','Sähkökaapista tulee outo haju. Sanoin sille, että lopeta. Ei lopettanut.','Kutsu sähkömies','Avaa ikkuna'],
['palo','mummo','Palovaroitin on piipannut viikon. Otanko patterin pois?','Vaihda patteri','Ota patteri pois'],
['tyo','isanta','Tikkaat keikkuvat. Yhden jalan alla on nyt voileipäkeksi.','Osta uudet tikkaat','Lisää keksi'],
['tyo','naapuri','Piha on niin liukas, että posti meni ohi. Kahdesti.','Hiekoita piha','Kävele kuin pingviini',tal],
['tyo','valtuutettu','Porukka on väsynyttä. Joku vastasi puhelimeen banaanilla.','Anna vapaapäivä','Keitä kahvia lisää'],
['tieto','nuori','Kassan salasana on kassa. Arvasin sen vahingossa.','Vaihda salasana','Lisää huutomerkki'],
['tieto','myyja','Tuli lasku patsaasta. Meillä ei ole patsasta.','Tarkista lasku','Maksa pois kuleksimasta'],
['tieto','nuori','Pihalta löytyi muistitikku. Siinä lukee PALKAT.','Hävitä tikku','Kokeile koneeseen'],
['huolto','isanta','Katolla on lunta metri. Se tekee ääniä.','Luo katto','Odota kevättä',tal],
['huolto','reiska','Pakettiauto köhii. Laitoin radion kovemmalle, mutta köhii se silti.','Vie huoltoon','Lisää radiota'],
['huolto','naapuri','Räystäs roikkuu. Se vilkuttaa minulle.','Korjaa räystäs','Vilkuta takaisin']];
const T=G.tu=()=>{const x=X(),t=x.tu||={s:{},v:0,b:0,t:300,q:null,cur:null,pv:0,pd:'',en:0,n:0,es:0,sa:0,tk:5400,tkA:0,ty:0,al:0};t.s||={};return t};
G.tuCap=()=>3+S().reg;const L=k=>T().s[k]||0;G.tuF=k=>Math.min(1,L(k)/G.tuCap());const KL=Object.keys(KT);G.tuAll=()=>KL.reduce((s,k)=>s+G.tuF(k),0)/KL.length;G.tuHeikko=()=>KL.slice().sort((a,b)=>G.tuF(a)-G.tuF(b))[0];
G.tuCost=k=>{const l=L(k);return l>=G.tuCap()?0:G.minsC(HI[Math.min(l,10)])};G.tuBuy=k=>{const c=G.tuCost(k);if(!c||!G.pay(c))return 0;T().s[k]=L(k)+1;G.inc('turva');G.addXp&&G.addXp(12+L(k)*6);G.touch();return c};
G.tuOn=()=>G.auki('turva');
const bon=G.tuBon=()=>Math.min(6,T().b)*.1;G.tuPrem=(v=T().v)=>VA[v][1]*(1-bon());G.tuPut=()=>Math.min(.15,T().pv*.005);
G.tuVak=v=>{T().v=v;G.touch()};
const hinta=m=>Math.min(Math.max(G.mins(m),S().cash*.03),S().cash*.3);
const pt=(V,x)=>{let s=0;for(const v of V)s+=x(v);s*=R();for(const v of V)if((s-=x(v))<=0)return v;return V[0]};
const uusi=(c,kova=1)=>{const q=uusi0(c,kova);return q&&G.vtOnni&&R()<G.vtOnni(D.bi[q.z])?null:q};const uusi0=(c,kova)=>{c||=pt(KL.slice(0,4),k=>1.15-G.tuF(k));const own=D.biz.filter(z=>S().biz[z.id]?.n&&!(S().biz[z.id].kii>0));if(!own.length)return null;const V=VH.map((v,i)=>[v,i]).filter(([v])=>v[0]===c&&(!v[5]||v[5]())&&own.some(z=>(!v[1]||v[1].includes(z.id))&&!(c==='palo'&&lai.includes(z.id))));if(!V.length)return null;const[v,i]=G.pick(V),z=G.pick(own.filter(z=>(!v[1]||v[1].includes(z.id))&&!(c==='palo'&&lai.includes(z.id))));return{t:'v',i,z:z.id,k:v[4]*kova*(.85+R()*.3)}};
// tilanne valmiiksi, kun ajastin täyttyy: estetty, varoitus tai vahinko
const arvo=()=>{const t=T(),c=pt(KL.slice(0,4),k=>1.15-G.tuF(k));t.t=(560+R()*560);if(!t.al){t.al=1;t.t=420;const i=VR.findIndex(v=>v[1]==='reiska');return{t:'w',i}}if(t.pk){const k=t.pk;t.pk=0;return uusi(k,1.4)}if(R()<G.tuF(c)){t.es++;const v=G.mins(.5+R()*.5);G.earn(v);G.emit('esti',c,v);return null}if(R()<.45){const V=VR.map((v,i)=>[v,i]).filter(([v])=>v[0]===c&&(!v[5]||v[5]()));return{t:'w',i:G.pick(V)[1]}}return uusi(c)};
G.tuNay=()=>{const t=T(),q=t.q;if(!q||q.nay)return q;q.nay=1;if(q.t==='v'){const b=S().biz[q.z];const m=1-.5*G.tuF('vakaus');b.kii=Math.round((240+R()*120)*q.k*m*(t.v>1?.6:1));q.s=b.kii;q.h=hinta(1.6*q.k)*m;const kv=VA[t.v][2];q.o=q.h*(1-kv);if(kv){t.sa+=q.h*kv;t.b=Math.max(0,t.b-2)}t.n++;t.en=Math.max(t.en,t.pv);t.pv=0;t.ps=0;if(!t.v&&X().city)X().city.mood=Math.max(5,X().city.mood-2);G.inc('vahinko')}G.touch();return q};
G.tuMaksa=id=>{const b=S().biz[id],t=T();if(!b||!(b.kii>0)||b.rem)return 0;const q=t.q&&t.q.z===id?t.q:null,h=q&&q.o!==undefined?q.o:hinta(1.2)*(1-VA[t.v][2]);if(h>0&&!G.pay(h))return 0;b.kii=0;if(q)t.q=null;G.touch();G.emit('auki',D.bi[id],1);return h||1};G.tuHinta=id=>{const t=T(),q=t.q&&t.q.z===id?t.q:null;return q&&q.o!==undefined?q.o:hinta(1.2)*(1-VA[t.v][2])};
G.tuVar=ok=>{const t=T(),q=t.q;if(!q||q.t!=='w')return null;const c=VR[q.i][0];t.q=null;if(ok){const h=hinta(.8);if(!G.pay(h))return null;t.t+=240;t.b=Math.min(6,t.b+.5);G.inc('vastuu');G.addXp&&G.addXp(20);return{ok:1,h,k:G.addKahvi(3+S().reg,1)}}if(R()<.6){t.pk=c;t.t=50+R()*110}return{ok:0}};G.tuVarH=()=>hinta(.8);
// vahingottomat pelipäivät
const PA=G.TPA=[[3,4],[7,8],[14,15],[30,30],[60,55],[100,90]];const paiva=()=>{const t=T(),d=G.day();if(t.pd===d)return;if(t.pd){t.pv++;t.b=Math.min(6,t.b+1);const p=PA.find(p=>p[0]===t.pv);if(p){G.muikku&&G.muikku(p[1]);G.emit('nolla',p[0],p[1])}}t.pd=d;G.touch()};
G.tuTark=()=>{const t=T();if(!t.tkA||t.tkA>now())return null;const f=G.tuAll(),ok=f>=.5;t.tkA=0;if(ok){t.ty++;t.tk=9000;G.inc('tark');const m=4+S().reg*2;G.muikku&&G.muikku(m);if(X().city)X().city.mood=Math.min(100,X().city.mood+4);G.buffAdd('tark','Tarkastettu kylä','inc',1.5,900,'shield');return{ok,f,m}}t.tk=3000;const h=hinta(4);G.pay(h);return{ok,f,h}};
const t0=G.onTick;G.onTick=dt=>{t0&&t0(dt);if(!G.tuOn())return;const t=T();paiva();if(t.q)return;if(G.hyped&&G.hyped())return;t.t-=dt;if(t.t<=0)t.q=arvo();if(!t.tkA){t.tk-=dt;if(t.tk<=0){t.tkA=now()+45*6e4;G.emit('tarkT')}}};
const o0=G.offline;G.offline=()=>{const r=o0();if(r&&r.dt>7200&&G.tuOn()){const t=T();if(!t.q&&t.al&&R()<.4*(1-G.tuAll()))t.q=uusi()}return r};
const v0=G.vtTmp;G.vtTmp=z=>{const b=S().biz[z.id];return b&&b.kii>0?0:v0(z)};const a0=G.vtAll;G.vtAll=()=>a0()*(X()&&X().tu?(1-G.tuPrem())*(1+G.tuPut()):1);
if(!g.document)return;
// ---------- näkymät ----------
const U=g.UI,{A,P,V,E,W,ic,ava,btn}=U,SND=g.SND,F=G.fmt,$=s=>document.querySelector(s),MAP=g.MAP;
const pct=x=>(x*100).toLocaleString('fi-FI',{maximumFractionDigits:1})+' %',IK={palo:'fire',tyo:'adhesive-bandage',tieto:'laptop',huolto:'hammer-and-wrench'};
const mit=()=>{const f=G.tuAll();return f>=.8?['Vakaa','g']:f>=.5?['Hyvä','g']:f>=.25?['Kohtalainen','y']:['Heikko','r']};
const kiin=z=>S().biz[z.id]?.kii>0&&!S().biz[z.id].rem;P.turva={t:'Turvallisuus',ic:'shield',sig:()=>JSON.stringify([T().s,T().v,T().pv,T().b,T().tkA,S().reg,D.biz.filter(kiin).length]),r:()=>{const t=T(),nx=PA.find(p=>p[0]>t.pv),kii=D.biz.filter(kiin);return`<div class="nky"><small>Päiviä ilman vahinkoa</small><div class="nkn">${String(t.pv).padStart(3,'0').split('').map(c=>`<i>${c}</i>`).join('')}</div><p>${t.pv?`Tulot +${pct(G.tuPut())}. `:'Jokainen pelipäivä tuo tuloihin +0,5 %. '}${nx?`Kun päiviä on ${nx[0]}, saat ${nx[1]} muikkua.`:'Koko maakunta ihailee.'}</p></div>${kii.map(z=>`<div class="card row">${ic('construction',36)}<span class="g"><b>${z.n}</b><small>Kiinni ${V(()=>G.clock(S().biz[z.id].kii||0))}</small></span>${btn('Avaa heti<small>'+V(()=>F(G.tuHinta(z.id))+' €')+'</small>','tuAvaa:'+z.id,{c:'s g'})}</div>`).join('')}${t.tkA?`<div class="card y row">${ic('clipboard',36)}<span class="g"><b>Tarkastaja tulee</b><small>${V(()=>t.tkA>G.now()?G.clock((t.tkA-G.now())/1000)+' päästä':'ihan kohta')}. Puolet turvasta riittää, nyt ${pct(Math.round(G.tuAll()*100)/100)}.</small></span></div>`:''}<div class="btw gh mb"><h3>Suojaus</h3><b class="rkm ${mit()[1]}">${mit()[0]}</b></div>${KL.map(k=>{const l=T().s[k]||0,m=G.tuCap(),c=G.tuCost(k);return`<div class="card row tur"><span class="vai" style="--vc:${{palo:'#c8262c',tyo:'#d8622c',tieto:'#1d56a0',huolto:'#7a4526',vakaus:'#1f7a4a'}[k]}">${ic(KT[k][1])}</span><div class="g"><b>${KT[k][0]}</b><small>${c?KT[k][2][Math.min(l,10)]:'Kunnossa. Uusi alue nostaa rajaa.'}</small><div class="pik">${Array.from({length:m},(_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</div></div>${c?btn(V(()=>F(G.tuCost(k))+' €'),'tuOsta:'+k,{c:'s g',e:()=>S().cash>=G.tuCost(k)}):ic('check-mark-button',32)}</div>`}).join('')}<h3 class="mb gh">Vakuutus</h3><div class="card"><div class="grid g2">${VA.map((v,i)=>btn(`${v[0]}<small>${i?`${pct(G.tuPrem(i))} tuloista`:'säästöä ja jännitystä'}</small>`,'tuVak:'+i,{c:i===t.v?'g':'w'})).join('')}</div><p class="sm" style="margin:10px 0 0">${t.v?`Korvaa ${VA[t.v][2]*100} % korjauksista${t.v>1?' ja lyhentää kiinnioloa':''}. Bonus ${Math.round(bon()*100)} %.`:'Vahingot maksat itse, ja kuntalaisten tyytyväisyys laskee.'}</p></div><div class="card">${[['Vahinkoja',()=>F(t.n)],['Turvatoimet estivät',()=>F(t.es)],['Vakuutus on korvannut',()=>F(t.sa)+' €'],['Läpäistyt tarkastukset',()=>F(t.ty)],['Pisin putki',()=>Math.max(t.en,t.pv)+' pv']].map(q=>`<div class="omi btw"><span>${q[0]}</span><b>${V(q[1])}</b></div>`).join('')}</div>`}};
A.tuOsta=(k,el)=>{const l=L(k);if(!G.tuBuy(k))return SND.play('no');SND.play('leima',{v:.7});SND.play('suoja',{at:.2});SND.vib([15,30,15]);U.toast(KT[k][1],KT[k][2][Math.min(l,10)],KT[k][0]+', taso '+(l+1),1);U.draw()};
A.tuVak=v=>{v=+v;if(T().v===v)return;G.tuVak(v);SND.play(v?'leima':'toggle');v&&SND.play('suoja',{at:.25});U.toast('shield',v?VA[v][0]+' vakuutus':'Vakuutus irtisanottu',v?'Voimassa heti. Papereita ei tarvitse lukea.':'Rohkeaa.',1);U.draw()};
A.tuAvaa=id=>{const h=G.tuMaksa(id);if(!h){SND.play('no');return U.toast('money-bag','Rahat eivät riitä','Odota tai avaa myöhemmin.')}while(U.moOpen())U.moClose();if(U.tab)U.draw();U.desel&&U.desel()};
G.on('auki',(z,m)=>{U.aani('huh',{v:.8});MAP.pulse(z.id,1.2);if(MAP.reg===z.r)MAP.burst(z.px,z.py-20,16);U.kerro('check-mark-button',z.n+' on auki',m?'Korjattu.':'Korjaaja lähti ja jätti avaimet.')});
G.on('esti',(c,v)=>{U.aani('suoja',{v:.7});U.kerro(KT[c][1],{palo:'Käry sammui alkuunsa',tyo:'Kypärä teki työnsä',tieto:'Huijari jäi oven taakse',huolto:'Vika löytyi ajoissa'}[c],KT[c][0]+' toimi. Säästit '+F(v)+' €.')});
G.on('nolla',(n,m)=>{U.aani('saav');U.kerro('shield',n+' päivää ilman vahinkoa','+'+m+' muikkua. Kahvihuoneessa taputetaan.',1)});
G.on('tarkT',()=>{const t='Turvatarkastaja tulee 45 minuutin päästä. Laitathan edes kypärät näkyviin.';if(g.PHN&&PHN.uusi)PHN.uusi('valtuutettu',t,{go:'open:more:turva',gt:'Turvallisuus'});U.ilmo?U.ilmo('valtuutettu',t,()=>U.open('more','turva')):U.toast('clipboard','Tarkastaja tulee',t)});
const vah=()=>{const q=G.tuNay();if(!q)return;if(q.t==='w'){const v=VR[q.i];SND.play('ilmo');SND.vib([20,60,20]);return U.modal(()=>`<h2>Varoitus kentältä</h2><div class="lah"><span class="av l">${ava(v[1])}</span><p>”${v[2]}”<small>${U.nm(v[1])}</small></p></div>${btn(v[3]+'<small>'+V(()=>F(G.tuVarH())+' €')+'</small>','tuW:1',{c:'big g'})}${btn(v[4]+'<small>ilmainen, ainakin nyt</small>','tuW:0',{c:'w fw mt'})}`,{x:false})}
const v=VH[q.i],z=D.bi[q.z];SND.play('ikava',{v:.8});if(v[0]==='palo')SND.play('siren',{at:1.3,v:.35});SND.vib([60,40,90]);MAP.pulse(z.id,1.4);const kv=VA[T().v][2];U.modal(()=>`<h2>${v[2]}</h2><div class="hero i">${ic(IK[v[0]])}</div><p class="c"><b>${z.n}</b><br>${v[3]}</p>${kv?`<div class="omi row">${ic('shield',26)}<span class="g">Vakuutus maksaa</span><b class="good">${F(q.h*kv)} €</b></div>`:''}${btn((q.o>0?'Korjaa heti':'Vakuutus hoitaa')+(q.o>0?'<small>'+F(q.o)+' €</small>':''),'tuAvaa:'+z.id,{c:'big g mt',e:()=>S().cash>=q.o})}${btn('Odota korjaajaa<small>kiinni '+G.time(q.s)+'</small>','tuOd',{c:'w fw mt'})}${T().v?'':`<button class="lnk" data-a="tuPan">Vakuutus olisi maksanut tästä osan</button>`}`,{x:false})};
A.tuOd=()=>{T().q=null;U.moClose();U.dirty()};A.tuPan=()=>{T().q=null;while(U.moOpen())U.moClose();U.open('more','turva')};
A.tuW=j=>{const n=VR[T().q?.i]||VR[0],r=G.tuVar(+j);if(!r){T().q=null;U.moClose();return}U.moClose();if(r.ok){SND.play('huh');U.toast(n[1][0]?'@'+n[1]:'shield','Hoidettu ajoissa','+'+r.k+' kahvia. Yöunet säilyivät.',1)}else{SND.play('toggle');U.toast('@'+n[1],G.pick(['Selvä. Toivotaan parasta.','Kirjaan ylös, että kysyin.','No, omapa on kylä.']))}};
const tark=()=>{const r=G.tuTark();if(!r)return 0;SND.play(r.ok?'saav':'hups');U.modal(()=>r.ok?`<h2>Tarkastus läpi</h2><div class="hero i">${ic('clipboard')}</div><p class="c">”En löytänyt mitään. Etsin kyllä.”</p><div class="rws"><span>${ic('tropical-fish',22)} ${r.m}</span><span>${ic('rocket',22)} ×1,5 · 15 min</span></div><button class="b big g mt" data-a="moClose">Kiitos käynnistä</button>`:`<h2>Korjausmääräys</h2><div class="hero i">${ic('clipboard')}</div><p class="c">”Poistumistie johti komeroon.”</p><div class="omi btw"><span>Sakko</span><b class="bad">${F(r.h)} €</b></div><button class="b big mt" data-a="tuPan">Turvallisuus kuntoon</button><p class="c sm soft">Uusi tarkastus tulee myöhemmin.</p>`);return 1};
let nx=0;const c0=U.calmTick;U.calmTick=()=>{if(U.quiet()&&G.tuOn()&&Date.now()>nx&&!$('#ilm')){const t=T();if(t.q){nx=Date.now()+45e3;return vah()}if(t.tkA&&t.tkA<=G.now()){nx=Date.now()+45e3;if(tark())return}}if(Date.now()>nx-15e3)c0&&c0()};
// mittarin paikalle tulee kyltti, kun paikka on kiinni
const m0=U.mit;U.mit=z=>kiin(z)?`<div class="btw mitt kii">${ic('construction',26)}<span class="g">Kiinni ${V(()=>G.clock(S().biz[z.id].kii||0))}</span>${btn('Avaa heti','tuAvaa:'+z.id,{c:'s'})}</div>`:m0(z);
G.tuMk=()=>{const t=T(),h=G.tuHeikko();return[...D.biz.filter(kiin).map(z=>z.id),t.tkA&&G.tuAll()<.5&&'tarkastus',G.tuF(h)<.3&&S().cash>G.tuCost(h)*3&&'heikko'+h].filter(Boolean)};
})(globalThis);
