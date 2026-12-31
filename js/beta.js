// People Book by Beta: syöte elää oikean kellon mukaan, tarinat, kyselyt, kaverit ja tökkäys
(function(g){
const G=g.GAME,U=g.UI,D=g.DATA,Q=g.PHN,B=g.BETA,SAT=g.SAT,SND=g.SND,{A,E,V,ic,esc}=U,{K,H,re,note,pay,av}=Q,F=G.fmt,$=s=>document.querySelector(s),X=()=>G.S.x,now=()=>G.now();
const be=()=>X().be||={kav:{maija:1,seppo:1,mummo:1},tok:{d:'',w:{}},pol:{},tar:{d:'',n:{}},kom:{d:'',n:0}};
const arv=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;h^=h>>>15;h=Math.imul(h,2246822507)>>>0;return(h^h>>>13)>>>0};
const yo=(t,k=0)=>{const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-k);return+d},pn=t=>Math.round((yo(t)-new Date(t).getTimezoneOffset()*6e4)/864e5);
const talvi=t=>{const m=new Date(t).getMonth();return m>9||m<3},sopii=(v,t)=>!v||(v==='t')===talvi(t);
const jarj=(L,f,s)=>L.map((_,i)=>i).filter(f).sort((a,b)=>arv(s+a)-arv(s+b));
const KEL=t=>new Date(t).toLocaleTimeString('fi-FI',{hour:'2-digit',minute:'2-digit'});
const aika=t=>{const m=(now()-t)/6e4|0;return m<1?'nyt':m<60?m+' min':t>=yo(now())?(m/60|0)+' t':t>=yo(now(),1)?'eilen '+KEL(t):new Date(t).toLocaleDateString('fi-FI',{day:'numeric',month:'numeric'})};
// 12 julkaisua päivässä klo 6.40–23
const PV=12,paiva=k=>{const t0=yo(now(),k),d=pn(t0+4e7),L=jarj(SAT.post,i=>sopii(SAT.post[i][7],t0),'p');return Array.from({length:PV},(_,s)=>({i:L[(d*PV+s)%L.length],t:t0+(400+s*80+arv(d+'.'+s)%55)*6e4})).filter(q=>q.t<=now()).reverse()};
let nay=10;const syote=()=>{const r=[],n=new Set();for(let k=0;k<6&&r.length<nay;k++)for(const q of paiva(k))if(!n.has(q.i)){n.add(q.i);r.push(q)}return r.slice(0,nay)};
const kuva=(k,c='')=>`<img class="bku ${c}" src="img/kuvat/${k}.webp" alt="" loading="lazy">`;
const kommentti=q=>`<div class="pcm">${av(q[0])}<span><b>${U.nm(q[0])}</b>${q[1]}</span></div>`;
const kortti=(w,gr,t,l,c,i,a,k)=>`<div class="pcd"><div class="row">${av(w)}<div class="g"><b>${U.nm(w)}</b><small>${gr} · ${a}</small></div></div><p>${t}</p>${k?kuva(k,k[0]==='e'?'ne':''):''}<small class="pl">${ic('thumbs-up',16)} ${l.toLocaleString('fi-FI')}</small>${i===null?'':`<div class="pbt"><button class="${H().likes[i]?'on':''}" data-ph="like:${i}">${ic('thumbs-up',20)}Peukku</button><button data-ph="cmt:${i}">${ic('speech-balloon',20)}Kommentoi</button></div>`}${c.map(kommentti).join('')}<div id="cm${i}"></div></div>`;
// ---------- tarinat ----------
const tarp=()=>{const d=pn(now()),L=jarj(B.tar,i=>sopii(B.tar[i][3],now()),'t');return[0,1,2,3,4,5,6].map(s=>L[(d*7+s)%L.length])},tn=()=>{const b=be(),d=String(pn(now()));if(b.tar.d!==d)b.tar={d,n:{}};return b.tar};
const rivi=()=>{const n=tn().n;return`<div class="btr">${tarp().map((i,j)=>`<button data-ph="tar:${j}" class="${n[i]?'':'uu'}"><span style="background-image:url(img/kuvat/${B.tar[i][1]}.webp)">${av(B.tar[i][0])}</span><em>${U.nm(B.tar[i][0]).split(/[ -]/).pop()}</em></button>`).join('')}</div>`};
let tT=0;const tpois=()=>{clearTimeout(tT);const e=$('.bta');if(e){e.remove();re()}};
const tnay=j=>{clearTimeout(tT);const L=tarp(),s=$('.phs');if(!s)return;if(j>=L.length){const t=tn();tpois();if(!t.ok&&L.every(i=>t.n[i])){t.ok=1;pay(G.give({k:3}),'Näit kaikki tarinat');U.save()}return}const q=B.tar[L[j]];tn().n[L[j]]=1;let e=$('.bta');if(!e){e=document.createElement('div');e.className='bta';s.append(e)}
 e.innerHTML=`<div class="btb">${L.map((_,k)=>`<i class="${k<j?'ok':k===j?'nyt':''}"><b></b></i>`).join('')}</div><div class="row">${av(q[0])}<b class="g">${U.nm(q[0])}<small>${1+arv(q[2])%9} t sitten</small></b></div>${kuva(q[1],q[1][0]==='e'?'ne':'')}<p>${q[2]}</p><button class="bte" data-ph="tar:${j-1}" aria-label="Edellinen"></button><button class="btu" data-ph="tar:${j+1}" aria-label="Seuraava"></button><button class="x btx" data-ph="tarx" aria-label="Sulje tarina"></button>`;SND.play('page',{v:.3});tT=setTimeout(()=>{if($('.bta'))tnay(j+1)},4600)};
K.tar=j=>tnay(Math.max(0,+j));K.tarx=()=>{SND.play('close',{v:.4});tpois()};for(const k of['home','app','off','sub']){const o=K[k];K[k]=(...a)=>{clearTimeout(tT);$('.bta')?.remove();if(k==='sub'||k==='app')nay=10;return o(...a)}}
// ---------- kysely: yksi päivässä ----------
const kysi=()=>{const t=now(),d=pn(t),L=jarj(B.kys,i=>sopii(B.kys[i][4],t),'k'),i=L[d%L.length],q=B.kys[i],v=be().pol[d],n=q[2].map((x,j)=>x+(v===j?1:0)),s=n.reduce((a,b)=>a+b,0),m=Math.max(...n);return`<div class="pcd bky"><small>Päivän kysely</small><b>${q[0]}</b>${q[1].map((o,j)=>v===undefined?`<button class="prp" data-ph="pol:${j}">${o}</button>`:`<div class="bkt${v===j?' oma':''}"><i style="width:${n[j]/s*100}%"${n[j]===m?' class="m"':''}></i><span>${o}</span><b>${Math.round(n[j]/s*100)} %</b></div>`).join('')}<small>${s.toLocaleString('fi-FI')} ääntä${v===undefined?'':' · '+q[3]}</small></div>`};
K.pol=j=>{const b=be(),d=pn(now());if(b.pol[d]!==undefined)return;for(const k in b.pol)if(+k<d-3)delete b.pol[k];b.pol[d]=+j;G.inc('aani');SND.play('stamp',{v:.6});pay(G.give({k:3}),'Ääni laskettu');re();U.save()};
// ---------- sponsoroitu ja Betan omat ----------
const spons=()=>{const L=g.ADS&&g.ADS.list;if(!L)return'';const a=L[(pn(now())*7)%L.length];return`<div class="pcd"><div class="row"><span class="pav bsp" style="background:linear-gradient(160deg,${a.c[0]},${a.c[1]})">${ic(a.ic,24)}</span><div class="g"><b>${a.n}</b><small>Mainos · Beta valitsi tämän sinulle</small></div></div><p>${a.slo}</p><button class="bsk" data-ph="spo" style="background:linear-gradient(150deg,${a.c[0]},${a.c[1]})">${ic(a.ic,92)}<b>${a.pr}</b></button></div>`};
K.spo=()=>{SND.play('no',{v:.4});note('Loppuunmyyty','Beta kertoi tästä kaikille ystävillesi.')};
const ilm=()=>`<div class="pcd bbi"><b>Beta</b><p>${B.beta[pn(now())%B.beta.length]}</p></div>`;
// ---------- kaverit ----------
const synt=id=>{const n=arv('s'+id)%365,d=new Date(new Date(now()).getFullYear(),0,1+n);return[d.getDate(),d.getMonth()]},tanaan=id=>{const s=synt(id),d=new Date(now());return s[0]===d.getDate()&&s[1]===d.getMonth()};
const tk=()=>{const b=be(),d=String(pn(now()));if(b.tok.d!==d)b.tok={d,w:{},n:0,s:0};return b.tok},pyy=()=>B.kav.slice(0,4+X().lv).filter(k=>!be().kav[k[0]]),omat=()=>B.kav.filter(k=>be().kav[k[0]]);
const tokkaaja=()=>{const L=omat();return L[arv('t'+pn(now()))%L.length][0]};
const kaverit=()=>{const P=pyy().slice(0,2),O=omat(),t=tk(),me=tokkaaja();const S=O.filter(k=>tanaan(k[0]));return(P.length?`<div class="pcd"><b>Kaveripyynnöt</b>${P.map(k=>`<div class="row bkr">${av(k[0])}<div class="g"><b>${U.nm(k[0])}</b><small>${5+arv(k[0])%60} yhteistä kaveria</small></div><button class="pbb s" data-ph="kav:${k[0]}">Hyväksy</button></div>`).join('')}</div>`:'')+S.map(k=>`<div class="pcd row">${ic('birthday-cake',44)}<div class="g"><b>${U.nm(k[0])} täyttää vuosia</b><small>Ikä on salattu.</small></div><button class="pbb s ${t.s?'off':''}" data-ph="syn:${k[0]}">${t.s?'Onniteltu':'Onnittele'}</button></div>`).join('')+(t.w[me]?'':`<div class="pcd row">${av(me)}<div class="g"><b>${U.nm(me)} tökkäsi sinua</b><small>Tänään. Syytä ei kerrottu.</small></div><button class="pbb s" data-ph="tok:${me}">Tökkää takaisin</button></div>`)+`<div class="pcd"><b>Kaverit ${O.length}</b>${O.map(k=>`<div class="row bkr">${av(k[0])}<div class="g"><b>${U.nm(k[0])}</b><small>${k[1]}</small></div><button class="btk ${t.w[k[0]]?'off':''}" data-ph="tok:${k[0]}">${t.w[k[0]]?'Tökätty':'Tökkää'}</button></div>`).join('')}</div>`};
K.kav=id=>{if(be().kav[id])return;be().kav[id]=1;G.inc('kaveri');SND.play('ok2',{v:.6});pay(G.give({k:2}),U.nm(id).split(' ')[0]+' on nyt kaverisi');re();U.save()};
K.tok=id=>{const t=tk();if(t.w[id])return;t.w[id]=1;t.n++;G.inc('tokk');SND.play('pop2',{v:.7});SND.vib&&SND.vib(12);const v=B.tok[Math.random()*B.tok.length|0];if(t.n<=4){const r=G.give({k:1});note(U.nm(id),v+` +${r.k} kahvia`)}else note(U.nm(id),v);re();U.save()};
K.syn=id=>{const t=tk();if(t.s)return;t.s=1;SND.play('win',{v:.6});pay(G.give({k:5,m:3}),'Onnittelut perillä');re();U.save()};
// ---------- syöte ----------
Q.kaverit=kaverit;K.lisaa=()=>{nay+=10;SND.play('page',{v:.4});re()};
Q.syote=()=>{const h=H(),L=syote(),osa=L.map(q=>{const p=SAT.post[q.i];return kortti(p[0],p[1],p[2],p[3]+(h.likes[q.i]?1:0),[...p[4],...(h.cm[q.i]?[['me',h.cm[q.i][0]],h.cm[q.i][1]]:[])],q.i,aika(q.t),p[6])});
 osa.splice(1,0,kysi());osa.splice(4,0,spons());osa.splice(8,0,ilm());
 const oma=h.posts.slice(0,3).filter(p=>now()-p.at<1728e5).map(p=>kortti('me','Oma aikajana',p.t,p.l+Math.min(p.m,Math.floor((now()-p.at)/4e3)),p.c||[],null,aika(p.at)));
 return rivi()+(U.pbTap?U.pbTap():'')+oma.join('')+osa.join('')+(nay<40&&L.length>=nay?'<button class="pbb big" data-ph="lisaa">Näytä vanhempia</button>':'<p class="pse">Olet nähnyt kaiken. Beta ei halunnut kertoa sitä.</p>')};
// kommentista kahvia enintään kuusi kertaa päivässä
const s0=K.cms;K.cms=(i,j)=>{const b=be(),d=String(pn(now()));if(b.kom.d!==d)b.kom={d,n:0};if(b.kom.n++<6)return s0(i,j);const h=H(),p=SAT.post[i];if(h.cm[i])return;h.cm[i]=[p[5][j],[p[0],'Kiitos kommentista!']];SND.play('pop2');G.inc('chat');re()};
const a0=G.achs;let ap=0;G.achs=()=>{const M=a0();if(!ap){ap=1;M.push(...[['kav0','Seurapiirit','Hyväksy 5 kaveripyyntöä','kaveri',5],['kav1','Koko kylän kaveri','Hyväksy 21 kaveripyyntöä','kaveri',21],['tok0','Tökkijä','Tökkää kavereita 25 kertaa','tokk',25],['tok1','Tökkäysmestari','Tökkää kavereita 200 kertaa','tokk',200],['aan0','Kansan ääni','Vastaa 10 kyselyyn','aani',10]].map(([id,n,d,m,x])=>({id,n,d,m,x,ic:'busts-in-silhouette'})))}return M};
Q.BE={be,syote,paiva,tarp,synt};
})(globalThis);
