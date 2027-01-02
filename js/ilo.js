// Ilon rytmi: alku etenee nopeasti, yllätyksiä tulee itsestään, jokainen taso antaa valita kortin, ja suosittelusta saa kanta-asiakkaita
(function(g){
const G=g.GAME,D=g.DATA,S=()=>G.S,X=()=>G.S.x,R=Math.random,now=()=>G.now(),pick=a=>a[R()*a.length|0];
// ---------- tasot: ensimmäiset viisitoista tulevat reippaasti, noin tunnissa taso 10 ----------
const NE=[0,45,95,150,200,245,290,335,375,405,430,455,490,540,610];G.need=l=>l<NE.length?NE[l]:Math.round(610+125*Math.pow(l-14,1.3));
const ilo=G.ilo=()=>X().ilo||={t:35,n:0,v:'',k:0,kv:null,pb:{},jas:[]};
// ---------- alun tehtävät: pieniä ja tiheästi. Uudet ovat listan lopussa, jotta vanhat tallennukset pysyvät ehjinä ----------
const Q=(t,m,n,k,go)=>({t,m,n,k,go}),nq=G.quests.length;
G.quests.push(Q('Sali tasolle 10','lv:sali',10,3,'b:sali'),Q('Avaa Mansikkatila','lv:mansikka',1,4,'b:mansikka'),Q('Valitse tasokortti','kortti',1,4,'kortit'),Q('Palkkaa 3 työntekijää','mgr',3,5,'mgr'),Q('Kuuntele yksi huhu: totta vai ei?','rumor',1,4,'huhu'),Q('Avaa Saukon korjaamo','lv:korjaamo',1,5,'b:korjaamo'),Q('Suosittele omaa paikkaasi kyläläiselle','suos',1,6,'map'),Q('Mansikkatila tasolle 25','lv:mansikka',25,5,'b:mansikka'),Q('Avaa radio','radioN',1,5,'radio'),Q('Saukonkylän sali tasolle 50','lv:sali',50,6,'b:sali'),Q('Osta lippu tapahtumaan','lippu',1,8,'liput'),Q('Avaa Kurejoen toinen paikka','lv:mehu',1,6,'b:mehu'),Q('Vastaa yhteen puheluun','call',1,6,'phone'),Q('Voita kisa Kurejoen ykköstä vastaan','ykV',1,8,'yk'),Q('Keitä talkookahvit hankkeelle','talko',1,6,'talko'),Q('Voita Kurejoen ykkönen','ykK1',5,12,'yk'));
const J=[0,1,2,3,nq,5,nq+1,nq+2,nq+3,nq+4,nq+5,6,4,nq+6,nq+7,nq+8,7,8,nq+9,nq+10,19,9,nq+13,nq+14,10,nq+11,nq+12,nq+15];for(let i=0;i<nq;i++)if(!J.includes(i))J.push(i);G.qJ=J;
// ---------- paikan hetkellinen vauhti ja kanta-asiakkaat ----------
const v0=G.vtTmp;G.vtTmp=z=>{const o=ilo(),t=now(),p=o.pb[z.id];let k=v0?v0(z):1;if(p&&p.e>t)k*=p.x;for(const j of o.jas)if(j.b===z.id&&j.e>t)k*=1.15;return k};
G.jasN=id=>{const t=now();return ilo().jas.filter(j=>j.b===id&&j.e>t).length};
G.jasen=(id,ch,min)=>{const o=ilo(),t=now();o.jas=o.jas.filter(j=>j.e>t);const m=o.jas.filter(j=>j.b===id);if(m.length>=4){m.sort((a,b)=>a.e-b.e)[0].e=t+min*6e4}else o.jas.push({b:id,ch,e:t+min*6e4});G.touch();return G.jasN(id)};
G.vauhti=(id,x,sec)=>{const o=ilo(),p=o.pb[id],e=now()+sec*1000;o.pb[id]=p&&p.e>now()?{x:Math.max(p.x,x),e:Math.max(p.e,e),s:p.s}:{x,e,s:now()};G.touch()};
G.ilmais=(z,n)=>{const b=S().biz[z.id];if(!b||!b.n)return 0;const a=G.mile(b.n);b.n+=n;S().bl[z.id]=Math.max(S().bl[z.id]||0,b.n);G.inc('lvl',n);G.touch();if(G.mile(b.n)>a)G.emit('mile',z,b.n);return n};
const omat=()=>D.reg[S().cur].biz.filter(z=>S().biz[z.id]?.n&&!(S().biz[z.id].kii>0)),paras=()=>omat().sort((a,b)=>(G.M().biz[b.id]||0)-(G.M().biz[a.id]||0));
// ---------- yllätykset: tulevat pelatessa itsestään eikä niitä tarvitse näpytellä ----------
const mu=v=>G.fmt(v)+' €';
const YT={bussi:[['Turistibussi pihassa','bus'],['Mummoryhmä saapui','bus'],['Mopomiitti pysähtyi','motor-scooter'],['Hääseurue eksyi tänne','wedding'],['Lehmänäyttelyn väki','cow']],tilaus:[['Iso tilaus','telephone-receiver'],['Kunta tilasi kahvit','hot-beverage'],['Naapurikylä maksoi velkansa','handshake'],['Isännällä tuli ostokuume','tractor'],['Joku osti kaiken','shopping-cart']],apu:[['Talkooväki tuli','busts-in-silhouette'],['Lanko lainasi peräkärryn','delivery-truck'],['Reiska korjasi vahingossa','hammer-and-wrench'],['Mummo järjesti hyllyt','teacup-without-handle']],kahvi:[['Termos jäi autoon','hot-beverage'],['Pullakahvit naapurissa','bread'],['Joku keitti liikaa','hot-beverage']],muikku:[['Muikkuparvi laiturilla','tropical-fish'],['Onkimies oli antelias','fishing-pole']],hanke:[['Työmaa ahkeroi','construction'],['Betoni kuivui etuajassa','building-construction']],pussi:[['Kirpputorilöytö','ticket'],['Tarroja takin taskussa','ticket']],jatti:[['Vanha lottokuponki voitti','money-bag'],['Patjasta löytyi perintö','money-bag']]};
const YL={bussi:[26,()=>paras().length],tilaus:[26,()=>paras().length],apu:[20,()=>paras().length],kahvi:[12,()=>1],muikku:[6,()=>X().lv>=3],hanke:[12,()=>!!S().pa&&S().pa.end-now()>90e3],pussi:[7,()=>G.auki('album')],jatti:[2,()=>X().lv>=3]};
G.iloVali=()=>{const l=X().lv,[a,b]=l<=2?[35,60]:l<=7?[70,125]:l<=12?[130,220]:l<=20?[220,380]:[400,700];return a+R()*(b-a)};
G.yllatys=k=>{const o=ilo();if(!k){const L=Object.keys(YL).filter(k=>k!==o.v&&YL[k][1]());let s=L.reduce((s,k)=>s+YL[k][0],0)*R();k=L.find(k=>(s-=YL[k][0])<=0)||'kahvi'}o.v=k;o.n++;const l=X().lv,m=l<=7?2.2:l<=15?1.6:1.2,P=paras(),z=P.length?P[Math.min(P.length-1,R()*R()*P.length|0)]:null,[n,ic]=pick(YT[k]);let r={k,n,ic,id:z&&z.id};
 if(k==='bussi'){const x=pick([3,4,5]),s=l<=7?60:75;G.vauhti(z.id,x,s);r.t=`${z.n}: tulot ×${x}, ${G.clock(s)}`}
 else if(k==='tilaus'){const v=G.mins(m*(.7+R()*.8));G.earn(v);r.v=v;r.t='+'+mu(v)}
 else if(k==='apu'){const q=omat().map(z=>[z,G.nextMile(S().biz[z.id].n)-S().biz[z.id].n]).sort((a,b)=>a[1]-b[1])[0],h=q&&q[1]<=4,y=h?q[0]:z,n2=h?q[1]:l<=7?3:2;r.id=y.id;G.ilmais(y,n2);r.t=`${y.n}: +${n2} tasoa ilmaiseksi`}
 else if(k==='kahvi'){r.ka=G.addKahvi(3+(R()*5|0),1);r.t='+'+r.ka+' kahvia'}
 else if(k==='muikku'){const n3=1+(R()<.3);G.muikku(n3);r.t='+'+n3+(n3>1?' muikkua':' muikku')}
 else if(k==='hanke'){const p=S().pa,s=Math.min((p.end-now())*.3,(p.end-p.start)*.08+60e3);p.end-=s;r.t=D.reg[p.r].pn+': '+G.clock(s/1000)+' nopeammin'}
 else if(k==='pussi'){S().packs++;r.t='Tarrapussi odottaa'}
 else{const v=G.mins(m*7);G.earn(v);r.v=v;r.iso=1;r.t='+'+mu(v)}
 G.inc('yll');G.addXp(3);G.touch();G.emit('ilo',r);return r};
const t0=G.tick;let c=0;G.tick=dt=>{const r=t0(dt);if((c+=dt)>=.5){const d=c;c=0;const o=ilo();if(S().quest>=1&&(!G.iloOk||G.iloOk())&&(o.t-=d)<=0){o.t=G.iloVali();G.yllatys()}}return r};
// ---------- tasokortit: jokaisella tasolla kolme vaihtoehtoa, joista saa pitää yhden ----------
const KO={raha:[20,()=>1,g=>[(g?30:10)+' min tulot','money-bag'],g=>{const v=G.mins(g?30:10);G.earn(v);return'+'+mu(v)}],
x3:[20,()=>paras().length,(g,z)=>[`${z.n} ×${g?5:3}`,'rocket','10 min'],(g,z)=>{G.vauhti(z.id,g?5:3,600);return`Tulot ×${g?5:3}, 10 min`}],
tasot:[18,()=>paras().length,(g,z)=>[`${z.n} +${g?10:5} tasoa`,'up-arrow','heti'],(g,z)=>{G.ilmais(z,g?10:5);return`Nyt taso ${S().biz[z.id].n}`}],
kaikki:[14,()=>1,g=>['Kaikki tulot ×2','high-voltage',(g?8:4)+' min'],g=>{G.buffAdd('kor','Tasokortti','inc',2,(g?8:4)*60,'high-voltage');return(g?8:4)+' min'}],
kahvi:[12,()=>1,g=>[(g?30:12)+' kahvia','hot-beverage'],g=>'+'+G.addKahvi(g?30:12,1)+' kahvia'],
muikku:[10,()=>X().lv>=3,g=>[(g?8:3)+' muikkua','tropical-fish'],g=>{const a=G.CR.m;G.muikku(g?8:3);return'+'+(G.CR.m-a)+' muikkua'}],
hanke:[14,()=>!!S().pa&&S().pa.end-now()>4*6e4,g=>[`Hanke ${g?40:15} min nopeammin`,'construction'],g=>{S().pa.end=Math.max(now(),S().pa.end-(g?40:15)*6e4);return D.reg[S().pa.r].pn}],
pussi:[8,()=>G.auki('album'),g=>[(g?4:2)+' tarrapussia','ticket'],g=>{S().packs+=g?4:2;return'Pussit odottavat'}],
arkku:[7,()=>G.auki('shop'),g=>[g?'Kapioarkku':'Työkalupakki',g?'wrapped-gift':'toolbox'],g=>{G.CR.ark[g?2:1]++;return'Avaa se kaupassa'}]};
G.on('level',l=>{const o=ilo();o.k=Math.min(8,(o.k||0)+1)});
G.on('mile',(z,n)=>X()&&G.addXp(n>=200?14:n>=100?12:n>=50?9:7));G.on('loyto',()=>G.addXp(20));
G.kortit=()=>{const o=ilo();if(!(o.k>0))return null;if(!o.kv||!o.kv.every(q=>KO[q[0]]&&KO[q[0]][1]()&&(!q[1]||S().biz[q[1]]?.n))){const L=Object.keys(KO).filter(k=>KO[k][1]()),v=[];while(v.length<3&&L.length){let s=L.reduce((s,k)=>s+KO[k][0],0)*R();const i=L.findIndex(k=>(s-=KO[k][0])<=0),k=L.splice(Math.max(0,i),1)[0],z=k==='x3'||k==='tasot'?paras()[Math.min(paras().length-1,R()*3|0)]:null;v.push([k,z?z.id:0,R()<.12?1:0])}o.kv=v}return o.kv.map(q=>{const z=q[1]&&D.bi[q[1]],[n,ic,a]=KO[q[0]][2](q[2],z);return{n,ic,a:a||'',g:q[2],id:q[1]}})};
G.korOta=i=>{const L=G.kortit();if(!L||!L[i])return null;const o=ilo(),q=o.kv[i],t=KO[q[0]][3](q[2],q[1]&&D.bi[q[1]]);o.k--;o.kv=null;G.inc('kortti');G.touch();return{...L[i],t}};
})(globalThis);
