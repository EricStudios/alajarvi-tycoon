// ALE Uutiset: juttuja tulee päivän mittaan tasaiseen tahtiin kellon mukaan, omat vaiheet mukana
(function(g){
const D=g.DATA,G=g.GAME,U=g.UI,Q=g.PHN,Z=g.NEWS,L=g.LOCAL,{A,ic,esc}=U,SND=g.SND,$=s=>document.querySelector(s),X=()=>G.S.x,S=()=>G.S,{K,N,scr,note}=Q,PV=864e5;
const uu=()=>X().uu||=({l:{},o:[],c:0,d:'',t:0});
// siemennetty arvonta: sama päivä antaa samat jutut, vaikka peli olisi ollut kiinni
const arpa=s=>{let a=s*2654435761>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const p0=t=>{const d=new Date(t);return+new Date(d.getFullYear(),d.getMonth(),d.getDate())},pn=t=>Math.round((p0(t)-new Date(t).getTimezoneOffset()*6e4)/PV);
const EHTO={51:[Date.UTC(2026,11,31,22),0],52:[0,Date.UTC(2027,0,19,22)]};const oik=t=>L.news.map((n,i)=>i).filter(i=>{const e=EHTO[i];return!e||(!e[0]||t>=e[0])&&(!e[1]||t<=e[1])});
const muisti={};
const paiva=t=>{const k=p0(t);if(muisti[k])return muisti[k];const n=pn(t),r=arpa(n+77),o=[];let m=8+r()*50,j=0;while(m<1436){const h=m/60;if(h<6){m+=150+r()*150;}else{o.push([k+Math.round(m)*6e4,n*20+j]);m+=38+r()*62;if(h>21)m+=30}if(h<6)o.push([k+Math.round(m-140)*6e4,n*20+j]);j++;if(j>19)break}
 return muisti[k]=o.map(([t,s])=>{const q=arpa(s*31+5),v=q(),a={t,s,id:'a'+s,q};const O=oik(t);if(v<.24)a.k='t',a.i=O[(s*17+n)%O.length];else if(v<.32)a.k='v',a.i=(s*7+(n>>1))%Z.vanha.length;else if(v<.7)a.k='o',a.i=(s*23+n)%Z.outo.length;else a.k='m',a.i=(s*3)%Z.mallit.length;return a})};
const ota=(q,l)=>l[q()*l.length|0];
// ---------- artikkelin kokoaminen ----------
const toim=q=>ota(q,Object.keys(Z.toim)),valmis={};
const tee=a=>{if(valmis[a.id])return valmis[a.id];const q=arpa((a.s||0)*131+a.id.length*7+3),o={id:a.id,t:a.t,k:a.k,ps:1};
 if(a.k==='t'){const n=L.news[a.i],z=Z.src(a.i);Object.assign(o,{o:n[4],p:[n[5],z[2]].filter(Boolean),ku:z[0],l:z[1],pv:n[1],mi:D.reg[n[2]].n,i:a.i})}
 else if(a.k==='v'){const v=Z.vanha[a.i];Object.assign(o,{o:v[0],p:v[1],ku:v[2],v:v[3]})}
 else if(a.k==='o'){const v=Z.outo[a.i];Object.assign(o,{o:v[0],p:v[1],ku:v[2],km:v[3]})}
 else if(a.k==='m'){const s={};for(const k of['kuka','mita','missa','miksi','loppu','enn','vk','aika'])s[k]=ota(q,Z[k]);s.n=6+(q()*38|0);s.k=3+(q()*6|0);s.i=[40,50,60,70,75,80,85,90][q()*8|0];s.pros=61+(q()*37|0);s.leh=ota(q,Z.lehti)[0];const v=Z.mallit[a.i](s);Object.assign(o,{o:v[0],p:v[1],ku:ota(q,Z.gku)})}
 else{const v=Z.sina[a.x](a.a);Object.assign(o,{o:v[0],p:v[1],ku:v[2],me:1})}
 if(a.k!=='t'){const h=toim(q),l=ota(q,Z.lehti);o.r=h;o.l=l[0];o.c=l[1];o.mi=ota(q,Z.paikat);o.kt=ota(q,Z.kteksti)}else o.c=['#1d56a0','#1f7a4a','#7a4526','#39434c'][a.i%4];
 if(!o.km&&a.k!=='t')o.km=[ota(q,Z.kom),ota(q,Z.kom)].filter((v,i,s)=>s.indexOf(v)===i);else if(o.km)o.km=o.km.map((k,i)=>[ota(q,Z.kom)[0],k]);o.lk=40+(q()*900|0);return valmis[a.id]=o};
const omat=()=>uu().o.map((o,i)=>({id:'s'+o.t,t:o.t,s:o.t/6e4|0,k:'s',x:o.x,a:o.a}));
const lista=()=>{const t=G.now(),o=[...paiva(t-PV*2),...paiva(t-PV),...paiva(t)].filter(a=>a.t<=t&&a.t>t-PV*2.6);const n={},b=[];for(const a of[...o,...omat()].sort((a,b)=>b.t-a.t)){const k=a.k==='s'?a.id:a.k+a.i+(a.k==='m'?a.s:'');if(n[k])continue;n[k]=1;b.push(a)}return b};
const uusia=()=>{if(!X())return 0;const l=uu().l,t=G.now();return Math.min(9,lista().filter(a=>!l[a.id]&&a.t>t-PV*.4&&a.t>(uu().c||0)).length)};N.al=uusia;
const aika=t=>{const m=(G.now()-t)/6e4;return m<1.5?'juuri nyt':m<60?Math.round(m)+' min sitten':m<60*20&&p0(t)===p0(G.now())?new Date(t).toLocaleTimeString('fi-FI',{hour:'numeric',minute:'2-digit'}):p0(t)===p0(G.now()-PV)?'eilen':new Date(t).toLocaleDateString('fi-FI',{day:'numeric',month:'numeric'})};
const lyh=a=>a.l.replace(/ \(.*/,''),kuv=k=>`img/kuvat/u_${k}.webp`,naama=a=>a.r?`<img src="img/kuvat/p_${a.r}.webp" alt="" width="40" height="40">`:`<i style="background:${a.c}">${a.l[0]}</i>`;
// ---------- näkymät ----------
let v='etu',auki=null,vier=0;
const rivi=a=>{const o=tee(a);return`<button class="nwr${uu().l[a.id]||a.k==='t'&&X().loc.n[a.i]?' lu':''}" data-ph="nw:${a.id}"><span class="g"><b>${o.o}</b><small>${lyh(o)} · ${aika(a.t)}</small></span><img src="${kuv(o.ku)}" alt="" loading="lazy" width="104" height="72"></button>`};
const haku=id=>{if(id[0]==='t'&&id[1]!=='a')return{id,k:'t',i:+id.slice(1),t:G.now()-1,s:+id.slice(1)};return lista().find(a=>a.id===id)};
const ots=(t,b)=>`<div class="nwt"><button data-ph="${b}" aria-label="Takaisin">${ic('left-arrow',22)}</button><b>ALE</b><span>${t}</span></div>`;
const etu=()=>{const l=lista(),t=v==='me'?l.filter(a=>a.k==='s'):l,e=t[0];const h=`<div class="nwv">${[['etu','Etusivu'],['me','Sinusta'],['ark','Seutu']].map(q=>`<button class="${v===q[0]?'on':''}" data-ph="nwv:${q[0]}">${q[1]}</button>`).join('')}</div>`;
 if(v==='ark'){let y='';return h+`<div class="psc nwl">${L.news.map((n,i)=>[n,i]).sort((a,b)=>+b[0][0]-+a[0][0]||b[1]-a[1]).map(([n,i])=>{const z=Z.src(i),p=n[0]!==y?`<h4>${y=n[0]}</h4>`:'';return p+`<button class="nwr${X().loc.n[i]?' lu':''}" data-ph="nw:t${i}"><span class="g"><b>${n[4]}</b><small>${z[1]} · ${n[1]}</small></span><img src="${kuv(z[0])}" alt="" loading="lazy" width="104" height="72"></button>`}).join('')}</div>`}
 if(!e)return h+`<div class="psc nwl"><p class="pse">Sinusta ei ole vielä kirjoitettu. Tee jotain, mistä naapuri soittaa toimitukseen.</p></div>`;const o=tee(e);
 return h+`<div class="psc nwl"><button class="nwh" data-ph="nw:${e.id}"><img src="${kuv(o.ku)}" alt=""><b>${o.o}</b><small>${lyh(o)} · ${aika(e.t)}</small></button>${t.slice(1,46).map(rivi).join('')}</div>`};
const juttu=()=>{const a=haku(auki);if(!a){auki=null;return etu()}const o=tee(a),m=lista().filter(b=>b.id!==a.id&&b.k!==a.k).slice(0,3);
 return`<div class="psc nwa"><img class="nwi" src="${kuv(o.ku)}" alt="">${o.kt?`<small class="nwc">${o.kt}</small>`:''}<h2>${o.o}</h2><div class="nwb">${naama(o)}<div>${o.r?`<b>${Z.toim[o.r][0]}</b><small>${Z.toim[o.r][1]}</small>`:`<b>${o.l}</b><small>${o.pv}, ${o.mi}</small>`}</div><time>${o.pv?'':aika(a.t)}</time></div>${o.r?`<p class="nwo">${o.l}, ${o.mi}</p>`:''}${o.p.map((p,i)=>`<p${i?'':' class="nwe"'}>${p}</p>`).join('')}${o.v?`<p class="nwo">Tapahtui ${o.v}. Tieto saapui toimitukseen nyt.</p>`:''}${o.pv?`<p class="nwo">Lähde: ${o.l}, ${o.pv}</p>`:''}
 ${o.km?`<div class="nwk"><h4>Kommentit</h4>${o.km.map(k=>`<p><b>${k[0]}</b>${k[1]}</p>`).join('')}</div>`:''}<div class="nwl nwm"><h4>Lue myös</h4>${m.map(rivi).join('')}</div>${o.pv||o.v?'':'<small class="nwz">Juttu on pelin omaa mielikuvitusta.</small>'}</div>`};
Q.APP.al=()=>{if(!auki)uu().c=G.now();scr('app nws',()=>auki?ots('',"nwx"):ots('Uutiset','home'));const m=$('.phm');U.render(m,(()=>ots(auki?'':'Uutiset',auki?'nwx':'home')+(auki?juttu():etu())));const s=$('.phm .psc');if(s)s.scrollTop=auki?0:vier};
K.nwv=k=>{v=k;vier=0;SND.play('tab',{v:.5});Q.APP.al()};K.nwx=()=>{auki=null;SND.play('page',{v:.4});Q.APP.al()};
K.nw=id=>{const s=$('.phm .psc');if(!auki&&s)vier=s.scrollTop;const a=haku(id);if(!a)return;auki=id;SND.play('page',{v:.5});const u=uu(),eka=!u.l[id];u.l[id]=1;let r=null;if(a.k==='t'){r=G.newsRead(a.i)}else if(eka){const d=G.day();if(u.d!==d){u.d=d;u.n=0}G.inc('news');if(u.n<5){u.n++;r=G.give({k:1})}}const k=Object.keys(u.l);if(k.length>260)k.slice(0,90).forEach(q=>delete u.l[q]);Q.APP.al();if(r)Q.pay(r,'Juttu luettu')};
const a0=K.app;K.app=(k,...r)=>{if(k==='al'){auki=null;vier=0;v='etu'}return a0(k,...r)};
A.news=i=>{if(!U.phOn())A.phone();setTimeout(()=>{if(!$('#ph'))return;Q.app='al';v='ark';K.nw('t'+i)},U.phOn()?0:260)};
// ---------- pelaajan omat vaiheet uutisiksi, enintään yksi noin puolessa tunnissa ----------
const p=()=>esc((X().pro.name||'').trim())||'Alajärven uusi yrittäjä',me=(x,a={})=>{const u=uu(),t=G.now();if(!X()||t-(u.t||0)<(x==='vah'||x==='champ'||x==='elect'?6e5:15e5))return;const v=u.o[0];if(v&&v.x===x&&t-v.t<72e5)return;u.t=t;u.o.unshift({t,x,a:{p:p(),...a}});u.o.length=Math.min(u.o.length,14);N.al=uusia};
G.on('auki',(z,k)=>{if(!k)me('auki',{b:z.n})});G.on('mgr',(z,l)=>l===1&&me('mgr',{b:z.n,x:(G.vtN&&G.vtN(z))||z.bn||'Uusi työntekijä'}));G.on('mile',(z,n)=>n>=50&&me('mile',{b:z.n,x:n}));G.on('region',r=>r&&me('region',{x:r.n}));G.on('level',l=>l%5===0&&me('level',{x:l}));G.on('elect',()=>me('elect'));G.on('champ',(w,m)=>m&&me('champ'));G.on('ach',a=>me('ach',{x:a.n}));G.on('phase',(r,f)=>me('phase',{x:(f&&f.n)||(D.reg[r]||r).n}));G.on('loyto',z=>me('loyto',{b:z.n}));
if(G.tuNay){const t0=G.tuNay;G.tuNay=()=>{const q=G.tu().q,e=q&&!q.nay,r=t0();if(e&&r&&r.t==='v'&&D.bi[r.z])me('vah',{x:D.bi[r.z].n});return r}}
setInterval(()=>{if(U.started&&G.S&&X().lv>=12&&Math.random()<.02)me('raha')},6e4);
// ---------- People Bookin ryhmä "Esson pöytä" ----------
const RY=g.RYHMA,hk=()=>Q.H().ryh||=({l:{},c:{}});let ry=8;const nm=k=>RY.W[k][0],pf=k=>`<img class="rpf" src="img/kuvat/${RY.W[k][1]}.webp" alt="" loading="lazy" width="40" height="40">`;
const jarj=()=>{const n=RY.P.length,d=pn(G.now()),o=[];for(let i=0;i<n;i++)o.push((d*6-i*1+n*999)%n);return o.map(i=>(i*23+7)%n)};
const rkom=(k,t)=>`<div class="pcm">${pf(k)}<span><b>${nm(k)}</b>${t}</span></div>`;
Q.ryhma=()=>{const h=hk(),t=G.now(),r=arpa(pn(t)+5);return`<div class="rgh"><img src="img/kuvat/e_pannu.webp" alt=""><div><b>Esson pöytä</b><small>Suljettu ryhmä. 1 204 jäsentä ja yksi lokki.</small></div></div>${jarj().slice(0,ry).map((i,j)=>{const p=RY.P[i],m=Math.round((j<6?j*95+r()*70:600+j*340)),oma=h.c[i];return`<div class="pcd ryp"><div class="row">${pf(p[0])}<div class="g"><b>${nm(p[0])}</b><small>${m<60?m+' min':m<1440?Math.round(m/60)+' t':Math.round(m/1440)+' pv'}</small></div></div><p>${p[1]}</p>${p[2]?`<img class="rku" src="img/kuvat/${p[2]}.webp" alt="" loading="lazy">`:''}<small class="pl">${ic('thumbs-up',16)} ${(p[3]+(h.l[i]?1:0)).toLocaleString('fi-FI')}</small><div class="pbt"><button class="${h.l[i]?'on':''}" data-ph="ryl:${i}">${ic('thumbs-up',20)}Peukku</button><button data-ph="ryc:${i}">${ic('speech-balloon',20)}Kommentoi</button></div>${p[4].map(k=>rkom(...k)).join('')}${oma!==undefined?`<div class="pcm">${Q.av('me')}<span><b>${U.nm('me')}</b>${p[5][oma]}</span></div>${rkom(...vas(i,oma))}`:''}<div id="ry${i}"></div></div>`}).join('')}${ry<RY.P.length?'<button class="pbb big" data-ph="rym">Näytä vanhempia</button>':'<p class="pse">Tästä alaspäin on vain Corollan myynti-ilmoituksia.</p>'}`};
const VAS=[['ty','No niin sitä pitää.'],['ma','Kenen poika sä oot?'],['jo','Samaa mieltä. Tietääkö joku tikkaista?'],['ek','Hyvin sanottu. Tarjoan kahvit.'],['ly','Näin kun kirjoitit tuon.'],['yl','Hyväksytty.'],['he','Laitoin tuon jääkaapin oveen.'],['ur','Tähän ei ole lisättävää. Lisään silti: niin.'],['lo','Kra.'],['pa','Komia kommentti.'],['ra','Tykkäsin vahingossa. Annoin olla.'],['ve','Tuu saunaan niin jutellaan.']];const vas=(i,j)=>VAS[(+i*7+j*5)%VAS.length];
K.ryl=i=>{const h=hk();if(h.l[i])delete h.l[i];else{h.l[i]=1;SND.play('pop',{v:.7});const k='r'+i;if(!Q.H().read[k]){Q.H().read[k]=1;G.addXp(2)}}Q.re()};
K.ryc=i=>{if(hk().c[i]!==undefined)return note('Kommentoit jo','Kerta riittää. Sanoo ylläpitokin.');const e=$('#ry'+i);if(e.innerHTML){e.innerHTML='';return}e.innerHTML=RY.P[i][5].map((t,j)=>`<button class="prp" data-ph="rys:${i}:${j}">${t}</button>`).join('')};
K.rys=(i,j)=>{hk().c[i]=+j;G.inc('post');G.addXp(3);SND.play('pop',{v:.7});const r=G.give({k:1});Q.re();Q.pay(r,'Kommentti meni ryhmään')};K.rym=()=>{ry+=10;SND.play('tab',{v:.5});Q.re()};
g.LEHTI={lista,tee,paiva,me,uu};
})(globalThis);
