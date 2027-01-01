// Väki: arvottavat työntekijät, liiketilojen uudistus, pätevyyskortit supervoimineen, aikahypyt, arkut, vaihto ja ura
(function(g){
const G=g.GAME,D=g.DATA,R=Math.random,now=()=>G.now(),cl=(a,b,c)=>Math.max(b,Math.min(c,a)),rnd=(a,b)=>a+R()*(b-a),pick=a=>a[R()*a.length|0];let S,x,c;
const roll=o=>{let q=R()*o.reduce((a,b)=>a+b,0),i=0;while(i<o.length-1&&(q-=o[i])>0)i++;return i};
// ---------- alat: nimike, pätevyyskortti, supervoima ja uudistusten nimet ----------
const ALA=G.ALA={
ruoka:{n:'Ruoka ja kahvi',t:'Keittiömestari',ic:'cooking',p:'Hygieniapassi',v:'Lounasruuhka',d:'Ruokapaikat ×10',o:[4,6,4],h:[4,10,0,8],b:['munkki','grilli','albert','portti','lgrilli','paatti','nalle'],u:['Isompi keittiö','Valomainos ja terassi','Kylmähuone','Toinen sali','Oma paahtimo','Drive-in-luukku','Pitopalvelu','Yöleipomo','Koekeittiö','Pääkeittiö koko seudulle']},
tila:{n:'Tilat ja eläimet',t:'Tilanhoitaja',ic:'tractor',p:'Traktorikortti',v:'Satokausi',d:'Tilojen sato heti kassaan',o:[1,1,3],h:[1,5,10,0],b:['mansikka','tupa','puutarha','mehu','talli','elain','muikku'],u:['Uusi navetta','Salaojat kuntoon','Viljankuivuri','Suorakauppa pihaan','Kasvihuone','Toinen traktori','Lämpöpumppu pihattoon','Oma tilamyymälä','Robottilypsy','Tilasta seudun suurin']},
paja:{n:'Pajat ja tehtaat',t:'Työnjohtaja',ic:'hammer-and-wrench',p:'Tulityökortti',v:'Kolmivuoro',d:'Kaikki tasot puoleen hintaan',o:[1,11,3],h:[4,1,4,2],b:['korjaamo','traktori','saha1','saha2','clt','alu','energia'],u:['Isompi halli','Uusi nosturi','Lattialämmitys','Kahvihuone uusiksi','Hitsausrobotti','Toinen vuoro','Vientiterminaali','Aurinkokatto','Automaattivarasto','Lippulaivatehdas']},
koulu:{n:'Koulut',t:'Rehtori',ic:'graduation-cap',p:'Valkolakki',v:'Abikevät',d:'Visa aukeaa, palkinto ×3',o:[3,0,5],h:[0,0,6,0],b:['alakyla','jami','koulukeskus','taimela','opisto','tainio'],u:['Sisäilma kuntoon','Uusi liikuntasali','Kouluruokala uusiksi','Käsityöluokka','Kirjasto auki iltaisin','Kaukalo pihaan','Lisäsiipi','Musiikkiluokka','Lukio samaan taloon','Kampus']},
lava:{n:'Lavat ja kisat',t:'Tuottaja',ic:'microphone',p:'Järkkärikortti',v:'Loppuunmyyty',d:'Lavat ja kisat ×8',o:[8,9,10],h:[0,11,7,6],b:['sali','pysakki','alareksi','kitro','lava','linnan','tivoli','tango','provinssi','stadion','duudson','areena'],u:['Uusi äänentoisto','Isompi parkkipaikka','Katettu lava','Lisäkatsomo','Artistien takahuone','Anniskelualue','Valotorni','Oma lipputoimisto','Talviareena','Tapahtumakortteli']},
museo:{n:'Kulttuuri',t:'Intendentti',ic:'framed-picture',p:'Museokortti',v:'Yöllinen avajaisilta',d:'Seuraava poissaolo ×2,5',o:[10,3,0],h:[0,13,0,6],b:['nelimarkka','aalto','tulivuori','harri','risti'],u:['Uusi valaistus','Museokauppa','Esteetön sisäänkäynti','Kokoelmat verkkoon','Näyttelysali','Ateljee vuokralle','Kesäkahvila','Konservointitila','Vierasateljee','Kansallinen kohde']},
kauppa:{n:'Kaupat ja torit',t:'Kauppias',ic:'shopping-cart',p:'Kanta-asiakaskortti',v:'Hullu tunti',d:'Kaikki tulot ×3',o:[0,5,4],h:[0,0,5,0],b:['tori','kukko','tuuri','ideapark'],u:['Uudet kylmäkalusteet','Pullonpalautus pihaan','Leipäpiste','Itsepalvelukassat','Noutopiste','Isompi varasto','Parkkihalli','Kahvila kassojen taakse','Outlet-siipi','Kauppakeskus']},
matka:{n:'Majoitus ja retket',t:'Isäntä',ic:'hut',p:'Eräopaskortti',v:'Juhannusviikko',d:'Aikahyppy heti',o:[5,2,3],h:[2,9,5,0],b:['kapy','valkea','suokon','hirsi','vietsaari','hannunkivi','kentta','tahti','onnela'],u:['Uusi rantasauna','Laituri kuntoon','Aittahuoneet','Pyykkitupa','Kota ja nuotiopaikka','Paljut pihaan','Vierasvenesatama','Hirsinen päärakennus','Ympärivuotinen lomakylä','Koko niemi käyttöön']}};
const AK=G.AK=Object.keys(ALA),OF={};AK.forEach(a=>ALA[a].b.forEach(b=>OF[b]=a));G.alaOf=z=>OF[z.id];
const open=a=>ALA[a].b.some(b=>D.bi[b].r<S.reg);
// ---------- harvinaisuudet, ominaisuudet ja taidot ----------
G.RR=['Kesäduunari','Vakkari','Konkari','Mestari','Legenda'];const MU=G.MU=[1,1.2,1.5,2,3],OD=G.OD={hae:[46,32,15,6,1],a:[[58,31,9,2,0],[34,38,21,6,1],[0,42,39,16,3],[0,0,48,41,11]]};
const TR=G.TR={tul:['Kauppanenä',v=>'tulot +'+v+' %',[8,12,18,26,40],['Euro','Kauppa','Tulos']],rip:['Ripeä',v=>'kierros '+v+' % nopeampi',[8,12,18,26,40],['Turbo','Vauhti','Kiire']],tar:['Tarkka',v=>'tasot −'+v+' %',[4,6,9,13,20],['Kuponki','Säästö','Tarjous']],nap:['Kannustaja',v=>'huippuhetkessä +'+v+' %',[15,22,35,55,90],['Tsemppi','Huuto','Torvi']],yo:['Yökukkuja',v=>'poissa ollessa +'+v+' %',[15,25,40,60,100],['Yövuoro','Kuutamo','Valvoja']],osu:['Onnekas',v=>'vahinkoja −'+v+' %',[20,30,45,60,80],['Onni','Arpa','Apila']],tai:['Napakka',v=>'taito '+v+' % useammin',[10,15,20,30,45],['Taito','Nikkari','Keino']],opp:['Oppivainen',v=>'koulutus −'+v+' %',[10,15,22,30,45],['Kurssi','Vihko','Oppi']],lai:['Myöhästelijä',v=>'tulot −'+v+' %',[6,4,0,0,0],['Torkku']]};
const TK=['tul','rip','tar','nap','yo','osu','tai','opp'];
const SK=G.SK={tup:['Tuplavuoro','oma paikka ×{x} · {s} s','rocket',[3,3,4,5,8],[60,75,90,120,150]],ale:['Tukkutilaus','oman paikan tasot −{x} % · {s} s','shopping-cart',[25,30,35,45,60],[40,45,50,60,75]],pik:['Pikatilaus','{x} min tulot heti','money-bag',[6,8,12,18,30]],yht:['Talkoot','koko alue ×{x} · {s} s','handshake',[1.3,1.4,1.5,1.8,2.5],[40,45,50,60,75]]};
G.skTx=p=>{const k=SK[p.s];return k[1].replace('{x}',String(k[3][p.r]).replace('.',',')).replace('{s}',k[4]?k[4][p.r]:'')};
const NF='Aino Anneli Eeva Elina Hanna Helmi Inkeri Irma Jenni Kaarina Katri Kirsi Laila Leila Liisa Maarit Marjatta Minna Niina Oona Päivi Raili Riitta Saara Sanna Seija Sini Tarja Terttu Tuija Tuulikki Ulla Veera'.split(' '),NM='Aarne Antti Arto Eero Eetu Esa Heimo Hannes Ilkka Jaakko Janne Jari Jorma Juhani Kalevi Kari Lauri Markku Matti Mika Niko Olavi Onni Pekka Pertti Reijo Risto Sakari Tapio Timo Tuomo Urho Veikko Ville'.split(' ');
const face=(a,f)=>{const A=ALA[a],h=pick(A.h);return{sk:pick([0,0,0,1,1,1,2,3,4]),f:R()*4|0,h:f?pick([4,5,6,7,8,9,14,13]):pick([0,1,2,3,3,11,12,15,13]),hc:pick([0,1,1,2,2,3,4,4,5,6,7]),e:R()*5|0,b:R()*4|0,n:R()*4|0,m:pick([0,0,1,1,3,5]),bd:f?0:pick([0,0,0,1,2,3,4,6]),g:pick([0,0,0,1,2]),hat:h,hatc:R()*10|0,o:pick(A.o),oc:R()*10|0,bg:R()*6|0}};
// uusi työntekijä: harvinaisuus r, ominaisuudet ja taito arvotaan
const mk=G.vtMk=(a,r,o={})=>{const n=[1,1,2,2,3][r],ks=TK.slice().sort(()=>R()-.5).slice(0,n);if(r<2&&R()<.3&&!o.z)ks.push('lai');const f=R()<.5,ep=pick(TR[ks[0]][3]),nm=pick(f?NF:NM);const same=(f?NF:NM).filter(q=>q[0]===ep[0]);return{i:c.id++,a,r,q:ks.map(k=>[k,TR[k][2][r]]),s:o.s||pick(Object.keys(SK)),l:o.l||1,n:o.z?o.z.mn:ep+'-'+(same.length&&R()<.75?pick(same):nm),f:o.z?o.z.ma:face(a,f),cd:0,paid:o.paid||0}};
const tv=(p,k)=>{let s=0;if(p)for(const t of p.q)if(t[0]===k)s+=t[1];return s};G.trV=tv;
G.vt=z=>c.v[z.id]||null;G.vtMulP=p=>MU[p.r]*(1+tv(p,'tul')/100)*(1+tv(p,'rip')/100)*(1-tv(p,'lai')/100);
// ---------- kertoimet moottorille ----------
G.vtM=(z,b)=>{const p=b.ml?c.v[z.id]:null,a=OF[z.id];return(p?G.vtMulP(p):1)*(1+.5*(c.u[z.id]||0))*SU[c.s[a]?.l||0]};
G.vtTmp=z=>{const t=now(),o=c.bo[z.id],a=c.s[OF[z.id]],y=c.ta[z.r];return(o&&o.e>t?o.x:1)*(a&&a.e>t?OF[z.id]==='ruoka'?10:OF[z.id]==='lava'?8:1:1)*(G.hyped&&G.hyped()?1+tv(vt1(z),'nap')/100:1)*(y&&y.e>t?y.x:1)};
G.vtAll=()=>{let n=0;for(const k in c.u)n+=c.u[k];return(1+.01*n)*Math.pow(1.25,c.ura)*(c.ura>=11?2:1)};
G.vtCost=z=>{const t=now(),p=S.biz[z.id]?.ml?c.v[z.id]:null,o=c.al[z.id];return(1-tv(p,'tar')/100)*(o&&o.e>t?1-o.x/100:1)*(c.pj>t?.5:1)};
const vt1=z=>S.biz[z.id]?.ml?c.v[z.id]:null;G.vtOnni=z=>tv(vt1(z),'osu')/100;
// vanhojen tallennusten ominaisuudet (×2–×6) luetaan uudella asteikolla
const vtUus=()=>{for(const p of[...Object.values(c.v||{}),...(c.b||[])])if(p&&p.q)for(const t of p.q){if(t[0]==='nap'&&t[1]<15)t[1]=TR.nap[2][p.r]||15;if(t[0]==='osu'&&t[1]<20)t[1]=TR.osu[2][p.r]||20}};
G.vtYo=(z)=>{const p=S.biz[z.id]?.ml?c.v[z.id]:null;return tv(p,'yo')/100};
// ---------- palkkaus, haku, siirto ja myynti ----------
const add=G.muikku=n=>{n=Math.round(n);if(n>0){c.m+=n;c.mt+=n;G.inc('muikku',n)}return n};
G.hakuHinta=z=>{const b=S.biz[z.id];if(!b||!b.n&&!b.ml)return Infinity;return c.h[z.id]?G.minsC(3+1.5*Math.min(12,c.h[z.id]),z.r)*(c.ura>=3?.75:1):G.mgrCost(z)};
G.BMAX=24;const bench=p=>{if(c.b.length>=G.BMAX){const w=c.b.slice().sort((a,b)=>a.r-b.r||a.l-b.l)[0];if(w.r<p.r||w.r===p.r&&w.l<p.l)myy(w);else{myy(p,1);return 0}}c.b.push(p);return 1};
// palkkaa tyhjään paikkaan tai hakee uuden hakijan penkille
G.palkkaa=z=>{const b=S.biz[z.id],k=G.hakuHinta(z),first=!c.h[z.id];if(!G.payR(z.r,k))return null;const a=OF[z.id];c.h[z.id]=(c.h[z.id]||0)+1;G.inc('haku');const eka=z.id==='munkki'&&first;const p=mk(a,eka?1:roll(OD.hae),{paid:Math.min(20,k/G.mins(1,z.r)),z:eka||first&&R()<.35?z:null});if(!b.ml){c.v[z.id]=p;b.ml=p.l;G.inc('mgr');G.emit('mgr',z,1)}else bench(p);G.touch();return p};
G.sijoita=(i,z)=>{const k=c.b.findIndex(p=>p.i===i);if(k<0)return false;const p=c.b[k],b=S.biz[z.id];if(p.a!==OF[z.id]||!b||!b.n&&!b.ml)return false;const old=c.v[z.id];c.b.splice(k,1);if(old&&b.ml){old.l=b.ml;c.b.push(old)}else G.inc('mgr');c.v[z.id]=p;b.ml=p.l;G.touch();return true};
G.penkille=z=>{const b=S.biz[z.id],p=c.v[z.id];if(!p||!b.ml||c.b.length>=G.BMAX)return false;p.l=b.ml;b.ml=0;delete c.v[z.id];c.b.push(p);G.touch();return true};
G.myyHinta=p=>({v:G.mins(p.paid?Math.min(8,Math.min(20,p.paid)*.4):.4+p.r*.6),m:[0,0,1,5,20][p.r]});
const myy=G.myy=(p,quiet)=>{const h=G.myyHinta(p);const k=c.b.indexOf(p);if(k>=0)c.b.splice(k,1);else for(const id in c.v)if(c.v[id]===p){delete c.v[id];if(S.biz[id])S.biz[id].ml=0}S.cash+=h.v;add(h.m);if(!quiet)G.inc('myyty');G.touch();return h};
const mk0=G.mgrKahvi;G.mgrKahvi=z=>Math.round(mk0(z)*(1-tv(c.v[z.id],'opp')/100));
const bm=G.buyMgr;G.buyMgr=z=>{const b=S.biz[z.id];if(!b||!b.n)return false;if(!b.ml)return!!G.palkkaa(z);const o=bm(z);if(o&&c.v[z.id])c.v[z.id].l=b.ml;return o};
// ---------- taidot ----------
G.CD=600;G.tLeft=p=>Math.max(0,(p.cd-now())/1000);
G.taito=z=>{const p=c.v[z.id],b=S.biz[z.id];if(!p||!b.ml||!b.n||p.cd>now())return null;const k=SK[p.s],v=k[3][p.r],s=k[4]?k[4][p.r]:0,t=now();p.cd=t+G.CD*1000*(1-tv(p,'tai')/100);G.inc('taito');G.touch();if(p.s==='tup')c.bo[z.id]={x:v,e:t+s*1000};if(p.s==='ale')c.al[z.id]={x:v,e:t+s*1000};if(p.s==='yht'){const o=c.ta[z.r];c.ta[z.r]={x:o&&o.e>t?Math.min(6,o.x*v):v,e:t+s*1000}}if(p.s==='pik'){const q=Math.max(G.M().biz0[z.id]||0,0)*60*v;G.earnR(z.r,q);return{p,v:q}}return{p,s}};
G.taitoN=r=>{let n=0;for(const z of D.reg[r].biz){const p=c.v[z.id];if(p&&S.biz[z.id]?.ml&&S.biz[z.id].n&&p.cd<=now())n++}return n};
// ---------- liiketilojen uudistus ----------
G.uNeed=k=>k<10?[60,100,150,200,250,300,350,400,450,500][k]:500+50*(k-9);G.uN=z=>c.u[z.id]||0;G.uNimi=z=>{const k=G.uN(z),u=ALA[OF[z.id]].u;return u[k%10]+(k>9?' '+['II','III','IV','V','VI','VII'][(k/10|0)-1]:'')};
G.uOk=z=>(S.biz[z.id]?.n||0)>=G.uNeed(G.uN(z));G.uPalkka=z=>{const k=G.uN(z),w=c.ura>=6?2:1;return{k:(6+2*Math.min(k,12))*w,m:(2+Math.min(4,k>>1))*w,l:2+(k>4)+(k>9),ark:k%10===9?2:k%2===1?1:0}};
G.uudista=()=>null; // remontti: katso kassat.js
// ---------- pätevyyskortit ----------
const SU=G.SU=[1,3.5,5,7,10,15],SN=G.SN=[10,20,40,80,150];G.SA=['','Väliaikainen','Virallinen','Laajennettu','Kunnia-','Elinikäinen'];
const sup=G.sup=a=>c.s[a]||(c.s[a]={l:0,p:0,cd:0,e:0});const leima=G.leima=(a,n)=>{sup(a).p+=n;G.inc('leima',n);return n};
G.supNimi=a=>{const l=sup(a).l,p=ALA[a].p;return!l?p:l===4?'Kunnia'+p.toLowerCase():G.SA[l]+' '+p.toLowerCase()};
G.supOk=a=>{const s=sup(a);return s.l<5&&s.p>=SN[s.l]};G.supNosta=a=>{const s=sup(a);if(!G.supOk(a))return 0;s.p-=SN[s.l];s.l++;s.cd=0;G.inc('sup');G.touch();return s.l};
G.voCd=()=>2400*(c.ura>=9?.75:1);G.voLeft=a=>Math.max(0,(sup(a).cd-now())/1000);G.voDur=l=>[0,45,60,75,90,120][l];
G.voima=a=>{const s=sup(a),t=now(),d=G.voDur(s.l);if(!s.l||s.cd>t)return null;s.cd=t+G.voCd()*1000;s.e=t+d*1000;G.inc('voima');G.touch();const o={a,d};
 if(a==='tila'){let v=0;for(const b of ALA.tila.b)if(S.biz[b]?.ml){const q=(G.M().biz0[b]||0)*60*(15+5*s.l),r=D.bi[b].r;G.earnR(r,q);if(r===S.cur)v+=q}o.v=v;o.d=0}
 if(a==='paja')c.pj=s.e;if(a==='koulu'){S.q.next=t;c.kq=1;o.d=0}if(a==='museo'){c.yo=1;o.d=0}if(a==='kauppa')G.buffAdd('hullu','Hullu tunti','inc',3,d,'shopping-cart');if(a==='matka'){o.w=20+10*s.l;o.v=G.warpK(o.w);o.d=0}return o};
// ---------- aikahypyt ----------
G.WP=[['Päikkärit',30,'couch-and-lamp'],['Yövuoro',120,'crescent-moon'],['Talviuni',480,'bed']];G.warpV=m=>{const M=G.M();return M.ips0*M.yoX*60*m};G.warpK=m=>{const M=G.M();M.inc0.forEach((q,i)=>G.earnR(i,q*M.yoR[i]*60*m));return M.ips0*M.yoX*60*m};G.warp=i=>{if(!(c.w[i]>0))return null;c.w[i]--;const v=G.warpK(G.WP[i][1]);G.inc('warp');return{v,m:G.WP[i][1]}};
// ---------- arkut ----------
G.AR=[['Pahvilaatikko','package',2,5],['Työkalupakki','toolbox',3,20],['Kapioarkku','suitcase',4,60],['Kassakaappi','locked',6,180]];G.ARP=[0,1,3,9];G.PITY=120;
const AW=[['e',26],['k',20],['p',20],['l',20],['w',7],['s',7]];
const itm=(k,t,min=0)=>{const o={t};if(t==='e'){o.v=G.mins([3,8,18,45][k]*rnd(.7,1.35));G.earn(o.v)}if(t==='k')o.k=G.addKahvi([4,9,20,50][k]*rnd(.8,1.3),1);if(t==='l'){o.a=pick(AK.filter(open));o.n=[1,2,4,9][k];leima(o.a,o.n)}if(t==='w'){o.i=k===0?0:k===3?(R()<.35?2:1):k===2?1:R()<.3?1:0;c.w[o.i]++}if(t==='s'){o.n=[1,1,2,3][k];S.packs+=o.n}
 if(t==='p'){let r=Math.max(min,roll(OD.a[k]));if(k&&c.pity>=G.PITY)r=4;if(r===4)c.pity=0;const p=mk(pick(AK.filter(open)),r);o.p=p;o.r=r;o.in=bench(p)}return o};
G.avaa=(k,how)=>{if(how==='free'){if(k||now()<c.free)return null;c.free=now()+(c.ura>=2?3:4)*3600e3}else if(c.ark[k]>0)c.ark[k]--;else{const h=G.AR[k][3];if(c.m<h)return null;c.m-=h}
 c.pity+=G.ARP[k];const n=G.AR[k][2]+(c.ura>=10?1:0),o=[];if(k)o.push(itm(k,'p'));if(k===3)o.push(itm(k,'p'));while(o.length<n)o.push(itm(k,AW[roll(AW.map(a=>a[1]))][0]));G.inc('arkku');G.touch();return o.sort((a,b)=>(a.r??-1)-(b.r??-1))};
G.freeLeft=()=>Math.max(0,(c.free-now())/1000);
// ---------- vaihto ja kultatiski ----------
const exD=()=>{const d=G.dayOf();if(c.ex.d!==d)c.ex={d,e:0,k:0};return c.ex};G.exMax=6;
G.exHinta=t=>{const e=exD();return t==='em'?G.minsC(12*Math.pow(1.5,e.e)):t==='km'?Math.round(50*Math.pow(1.4,e.k)):5};G.exLeft=t=>t==='em'?G.exMax-exD().e:t==='km'?G.exMax-exD().k:99;
G.vaihda=t=>{const h=G.exHinta(t);if(G.exLeft(t)<=0)return null;if(t==='em'){if(!G.pay(h))return null;c.ex.e++;c.m+=5;return{m:5}}if(t==='km'){if(S.kahvi<h)return null;S.kahvi-=h;c.ex.k++;c.m+=5;return{m:5}}if(c.m<5)return null;c.m-=5;if(t==='me'){const v=G.mins(6);S.cash+=v;return{v}}S.kahvi+=20;return{k:20}};
G.tiski=()=>{const s=c.sh;if(now()>=s.t||s.t>now()+8*3600e3+1e3){const A=AK.filter(open);s.t=now()+8*3600e3;s.of=[{t:'p',p:mk(pick(A),3),h:220},{t:'p',p:mk(pick(A),4),h:900},{t:'l',a:pick(A),n:15,h:110},{t:'w',i:2,h:90}]}return s};
G.osta=i=>{const o=G.tiski().of[i];if(!o||o.x||c.m<o.h)return null;c.m-=o.h;o.x=1;if(o.t==='p')bench(o.p);if(o.t==='l')leima(o.a,o.n);if(o.t==='w')c.w[o.i]++;G.inc('tiski');return o};
// ---------- ura: ylennys vaatii uhrauksen ja antaa ison hypyn ----------
// u: k kahvi, m muikut, v työntekijä vähintään harvinaisuutta, e osuus kassasta, md mieliala
G.URA=[{n:'Munkinpaistaja'},{n:'Kioskinpitäjä',q:[['biz',3,'Omista 3 yritystä'],['lvl2',2,'Pelaajataso 2']],u:{k:8},e:'Käsikierrosten palkkio +20 %'},{n:'Kyläkauppias',q:[['biz',7,'Omista 7 yritystä'],['uudN',1,'Tee yksi remontti']],u:{e:.5},e:'Ilmainen laatikko 3 tunnin välein'},{n:'Yrittäjäyhdistyksen puheenjohtaja',q:[['reg',3,'Avaa Alajärven keskusta'],['uudN',5,'5 remonttia'],['lvl2',8,'Pelaajataso 8']],u:{v:0},e:'Uudet haut −25 %'},{n:'Varavaltuutettu',q:[['mot',5,'Istu 5 kokousta'],['uudN',12,'12 remonttia']],u:{k:80},e:'+1 paikka johtajille'},{n:'Valtuutettu',q:[['reg',4,'Avaa Hoisko ja Luoma-aho'],['mot',12,'Istu 12 kokousta'],['uudN',25,'25 remonttia']],u:{v:2},e:'Poissaolon tuotto +20 %'},{n:'Lautakunnan puheenjohtaja',q:[['supN',1,'Hanki yksi pätevyyskortti'],['lvl2',18,'Pelaajataso 18'],['uudN',45,'45 remonttia']],u:{md:25},e:'Remonttien palkkiot ×2, työ 25 % nopeammin'},{n:'Kaupunginhallituksen jäsen',q:[['reg',5,'Avaa Lehtimäki'],['svN',50,'Kunnan palvelutasoja 50'],['uudN',70,'70 remonttia']],u:{m:80},e:'+1 kunnan työmaa'},{n:'Kaupunginjohtaja',q:[['reg',6,'Avaa Kivijärvi'],['supN',3,'3 pätevyyskorttia'],['uudN',90,'90 remonttia']],u:{v:3},e:'Huippuhetki kestää 15 min'},{n:'Maakuntajohtaja',q:[['reg',7,'Avaa Alavus ja Tuuri'],['lvl2',28,'Pelaajataso 28'],['uudN',130,'130 remonttia']],u:{e:1},e:'Supervoimat 25 % useammin'},{n:'Kansanedustaja',q:[['reg',8,'Avaa Seinäjoki'],['supN',6,'6 pätevyyskorttia'],['uudN',175,'175 remonttia']],u:{k:600},e:'Arkuissa yksi esine enemmän'},{n:'Ministeri',q:[['phaseN',22,'22 hankevaihetta valmiina'],['supN',8,'Kaikki 8 pätevyyskorttia'],['uudN',230,'230 remonttia']],u:{m:300},e:'Kaikki tulot vielä ×2'},{n:'Pääkaupungin pormestari',q:[['win',1,'Tee Alajärvestä pääkaupunki']],u:{},e:'Ikuinen kunnia ja oma mitali'}];
G.uraNyt=()=>G.URA[c.ura];G.uraNext=()=>G.URA[c.ura+1]||null;
G.uhri=()=>{const n=G.uraNext(),u=n&&n.u;if(!u)return null;if(u.k)return{t:u.k+' kahvia',ok:S.kahvi>=u.k,ic:'hot-beverage'};if(u.m)return{t:u.m+' kultamuikkua',ok:c.m>=u.m,ic:'tropical-fish'};if(u.e)return{t:u.e===1?'Koko kassa':'Puolet kassasta',ok:Math.max(...S.kas)>0,ic:'money-with-wings'};if(u.md)return{t:'Kunnan tyytyväisyys −'+u.md,ok:x.city.mood>=u.md+20,ic:'crying-face',s:'tyytyväisyyden oltava vähintään '+(u.md+20)};if(u.v!==undefined){const p=uhriP(u.v);return{t:(u.v?G.RR[u.v]+' tai parempi':'Yksi työntekijä')+' lähtee talosta',ok:!!p,p,ic:'waving'}}return{t:'Ei uhrausta',ok:true,ic:'crown'}};
const uhriP=r=>c.b.filter(p=>p.r>=r).sort((a,b)=>a.r-b.r||a.l-b.l)[0]||null;
G.uraOk=()=>{const n=G.uraNext();return!!n&&n.q.every(q=>G.metric(q[0])>=q[1])};
G.ylene=()=>{const n=G.uraNext(),h=G.uhri();if(!G.uraOk()||!h.ok)return null;const u=n.u,was=G.uraNyt().n;if(u.k)S.kahvi-=u.k;if(u.m)c.m-=u.m;if(u.e)S.kas=S.kas.map(v=>v*(1-u.e));if(u.md){x.city.mood=Math.max(5,x.city.mood-u.md)}if(h.p)c.b.splice(c.b.indexOf(h.p),1);c.ura++;G.inc('ura');const k=Math.min(3,1+(c.ura/4|0));c.ark[k]++;add(5+c.ura*2);G.touch();G.emit('ura',n);return{n,was,p:h.p,ark:k,m:5+c.ura*2}};
const ti=G.title;G.title=()=>c?G.uraNyt().n:ti();
// ---------- kytkennät muuhun peliin ----------
const base=()=>({v:{},b:[],h:{},u:{},s:{},w:[1,0,0],m:10,mt:0,ark:[0,1,0,0],free:0,pity:0,id:1,ura:0,bo:{},al:{},ta:{},pj:0,lv:0,kq:0,yo:0,sh:{t:0,of:[]},ex:{d:'',e:0,k:0},tu:{}});
const ix=G.initX;G.initX=s=>{ix(s);S=s;x=s.x;const b=base();c=x.cr=Object.assign(b,x.cr||{});for(const z of D.biz){const q=S.biz[z.id];if(q&&q.ml>0&&!c.v[z.id]){c.v[z.id]=mk(OF[z.id],Math.min(3,roll(OD.hae)),{z,l:q.ml});c.h[z.id]=c.h[z.id]||1}}vtUus();G.CR=c};
const oi=G.onInc,MU2={questN:2,ach:0,phase:5,elect:3,dayT:1,wkT:5,gold:1};G.onInc=(k,n)=>{oi(k,n);if(c&&MU2[k])add(MU2[k]*n)};
G.on('ach',()=>add(2));G.on('level',()=>add(1));
const he=G.hyEnd;G.hyEnd=p=>{const o=he(p);o.m=add([1,2,4,10][o.r]+(o.sup?5:0));if(c.ura>=8){const b=S.buff.find(b=>b.id==='huippu');if(b)b.end+=300e3;if(x.hy.run)x.hy.run.e+=300e3}return o};
const pg=G.popGet;G.popGet=id=>{const r=pg(id);if(id==='muikku'&&r)r.m=add(2);return r};
const db=G.dailyBonus;G.dailyBonus=()=>{const r=db();if(r)r.m=add(3);return r};
const qd=G.quizDone;G.quizDone=(r,n)=>{const o=qd(r,n);if(c.kq){c.kq=0;G.earn(o.cash*2);o.cash*=3;S.kahvi+=o.k*2;o.k*=3}return o};
const sl=G.slots;G.slots=()=>sl()+(c.ura>=7?1:0);
const cT=G.clampT;G.clampT=()=>{cT();const t=now(),m=(o,k,d)=>{if(o[k]>t+d)o[k]=t+d};m(c,'free',4*3600e3);for(const k in c.v)m(c.v[k],'cd',G.CD*1000);for(const p of c.b)m(p,'cd',G.CD*1000);for(const a in c.s)m(c.s[a],'cd',2400e3)};
Object.assign(G.mt,{uudN:()=>{let n=0;for(const k in c.u)n+=c.u[k];return n},supN:()=>AK.filter(a=>c.s[a]?.l).length,supL:()=>AK.reduce((s,a)=>s+(c.s[a]?.l||0),0),uraN:()=>c.ura,mestN:()=>Object.keys(c.v).filter(k=>S.biz[k]?.ml&&c.v[k].r>2).length+c.b.filter(p=>p.r>2).length,legN:()=>Object.keys(c.v).filter(k=>S.biz[k]?.ml&&c.v[k].r>3).length+c.b.filter(p=>p.r>3).length,muN:()=>c.mt});
})(globalThis);
