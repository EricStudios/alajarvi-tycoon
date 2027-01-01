// Vuorot: yksi asia kerrallaan. Kertoo, mikä näkymä on päällimmäisenä, ja päättää, kuka saa puhua ja milloin.
//  - pelin omat ilmoitukset tulevat alas ja odottavat, kunnes ollaan kartalla. Oman napautuksen vastaus näkyy heti
//  - ylhäältä tulevat vain puhelimen ilmoitukset
//  - tehosteet kuuluvat siihen näkymään, jossa ne syntyivät, eivätkä näy muiden läpi
//  - itsestään aukeavien ikkunoiden, soittojen ja viestien välissä on aina tauko
(function(g){
const G=g.GAME,U=g.UI,{A,ic,ava}=U,SND=g.SND,$=s=>document.querySelector(s),nyt=()=>performance.now();
let tapT=-1e4;addEventListener('pointerdown',()=>{tapT=nyt()},true);
// ---------- päällimmäinen näkymä ----------
const pinta=U.pinta=()=>!U.started?'alku':U.adOn&&U.adOn()?'mainos':$('#pul:not(.bye),.rng:not(.bye)')?'puhelu':$('#ark:not(.bye)')?'arkku':$('#hype:not(.bye)')?'huippu':$('#mini').classList.contains('on')?'minipeli':U.stOn&&U.stOn()?'puhe':U.moOpen()?'ikkuna':$('#ph:not(.bye)')?'puhelin':$('#sisa:not(.bye)')?'sisa':U.trav?'matka':U.tab?'lehti':'kartta';
const PERUS={kartta:1,lehti:1},perus=()=>!!PERUS[pinta()];U.kart=()=>pinta()==='kartta';
// jokin lyhyt asia on juuri ruudulla: seuraava odottaa
const varattu=U.varattu=()=>!!(U.vahti&&U.vahti())||!!$('#ilm:not(.out),#tas:not(.out),#yll:not(.ulos),.bnr:not(.bye),.toast:not(.bye),#hyp2');
// ääni vain, jos pelaaja on itse pelissä eikä puhelimessa tai mainoksessa
U.aani=(n,o)=>{if(perus())SND.play(n,o)};
// ---------- paikka alareunassa: valikon, kortin ja tapahtumanapin yläpuolella ----------
const alas=U.alas=()=>{const H=$('#app').clientHeight,nv=$('#nav').offsetHeight;if(U.moOpen())return 12+(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sb'))||0);let b=nv+10;if(!U.tab){const d=$('#dock'),e=$('#evb'),o=$('#opas:not(.piil):not(.pie)');if(d&&d.classList.contains('on'))b=nv+d.offsetHeight+18;if(e)b=Math.max(b,(parseFloat(e.style.bottom)||0)+e.offsetHeight+10);if(o){const y=(o.style.transform.match(/translateY\((-?[\d.]+)px/)||[])[1];if(+y>H*.45)b=Math.max(b,H-y+8)}}return Math.min(b,H*.6)};
// ---------- ilmoitukset ----------
let J=[],K=[],seur=0,vap=0,ajat=[],nay=null,T=null;
const kuva=i=>i.startsWith('@')?`<span class="av">${ava(i.slice(1))}</span>`:ic(i);
const nayta=(html,c,ms,q)=>{const b=$('#toasts');clearTimeout(T);b.innerHTML='';b.className=q?'':'oma';b.style.bottom=alas()+'px';const d=document.createElement('div');d.className='toast '+c;d.innerHTML=html;b.append(d);nay=q?{q,at:nyt()}:null;T=setTimeout(()=>{nay=null;d.classList.add('bye');setTimeout(()=>d.remove(),320)},ms)};
const yksi=(q,oma)=>nayta(kuva(q.i)+`<span><b>${q.h}</b>${q.t}</span>`,q.y?'y':'',oma?2600:3600,oma?null:[q]);
const kooste=L=>nayta(`<span class="kos"><b>${L.length} uutta asiaa</b>${L.slice(0,3).map(q=>`<i>${kuva(q.i)}<span>${q.h}</span></i>`).join('')}${L.length>3?`<em>ja ${L.length-3} muuta</em>`:''}</span>`,'',4800,L);
// viimeiset ilmoitukset jäävät talteen: ne voi lukea postilaatikosta
const L0=()=>G.S.x.il||=[],muista=q=>{const l=L0();if(l[0]&&l[0][1]===q.h){l[0][2]=q.t;l[0][3]=G.now();return}l.unshift([q.i,q.h,q.t,G.now()]);if(l.length>8)l.length=8};
U.ilmL=(m=6)=>{const l=L0().slice(0,m);return l.length?`<h3 class="gh ilh">Äskettäin</h3><div class="ilh">${l.map(q=>`<div class="row">${kuva(q[0])}<span class="g"><b>${q[1]}</b><small>${q[2]}</small></span><time>${new Date(q[3]).toLocaleTimeString('fi-FI',{hour:'numeric',minute:'2-digit'})}</time></div>`).join('')}</div>`:''};
// o: auto = peli kertoo itse, k = saman asian avain, yh = yhdistä samaan, ph = kuuluu puhelimeen, s = ääni, kun ilmoitus näkyy, ttl = vanhenee, heti = ei odota taukoa
U.toast=(i,h,t='',y,o={})=>{if(typeof o!=='object')o={};const n=nyt(),oma=!o.auto&&n-tapT<700,p=pinta(),q={i,h,t,y,o,k:o.k||i+h,at:n};
 if($('#ph:not(.bye)')&&(o.ph||oma)&&p==='puhelin'&&g.PHN){PHN.note(h,t);return}
 if(oma&&(PERUS[p]||p==='ikkuna'||p==='sisa')){if(nay&&n-nay.at<1500)J.unshift(...nay.q);seur=Math.max(seur,n+4200);yksi(q,1);return}
 if(o.auto)muista(q);const v=J.find(e=>e.k===q.k);if(v){if(o.yh){v.m=(v.m||1)+1;o.yh(v,q)}else v.t=t;return}if(o.auto&&G.S.set.ilm===0&&!o.heti)return;J.push(q);if(J.length>14)J.shift()};
// peli kertoo jotain itse
U.kerro=(i,h,t,y,o)=>U.toast(i,h,t,y,{...o,auto:1});
// iso ikkuna tai juhla, joka ei saa keskeyttää: odottaa, kunnes ollaan kartalla
U.kun=f=>{K.push(f)};U.jono=()=>J.length+K.length;
const kierros=()=>{if(document.hidden||!U.started)return;const n=nyt();{const b=$('#toasts');if(b.firstChild)b.style.bottom=alas()+'px'}if(!U.kart()){vap=0;if(nay){if(n-nay.at<1500)J.unshift(...nay.q);clearTimeout(T);nay=null;$('#toasts').innerHTML=''}return}
 if(!vap)vap=n;if(n-vap<1300||varattu())return;
 if(K.length){if(n-tapT<900&&n-vap<9000)return;const f=K.shift();vap=n;seur=Math.max(seur,n+3000);f();return}
 J=J.filter(q=>!q.o.ttl||n-q.at<q.o.ttl);if(!J.length)return;const he=J.findIndex(q=>q.o.heti);if(he>=0){const q=J.splice(he,1)[0];seur=Math.max(seur,n+6500);if(q.o.s)SND.play(...q.o.s);return yksi(q)}if(n<seur)return;const L=J.length>2?J.splice(0):J.splice(0,1),s=L.find(q=>q.o.s);ajat=ajat.filter(t=>n-t<6e4);ajat.push(n);
 seur=n+(L.length>1?4800:3600)+(ajat.length>3?14e3:4500);if(s)SND.play(...s.o.s);L.length>1?kooste(L):yksi(L[0])};
setInterval(()=>{try{kierros()}catch(e){console.warn('Ilmoitukset',e)}},300);
addEventListener('resize',()=>{const b=$('#toasts');if(b&&b.firstChild)b.style.bottom=alas()+'px'});
// ---------- uusi taso: samaan paikkaan alas, monta tasoa yhdellä kertaa ----------
const t0=U.taso;let ta=0,tl=0;U.taso=l=>{if(!ta)ta=l;const eka=!tl,itse=nyt()-tapT<1500;tl=Math.max(tl,l);const y=()=>{if(!tl)return;if(!(itse?perus():U.kart())||varattu())return setTimeout(y,400);const a=ta,b=tl;ta=tl=0;t0(b,a);const e=$('#tas');if(e){e.style.top='auto';e.style.bottom=alas()+'px'}seur=Math.max(seur,nyt()+5500)};if(eka)setTimeout(y,250)};
// ---------- tehosteet ----------
const PEITTO={puhelin:1,mainos:1,puhelu:1,minipeli:1,arkku:1,puhe:1,huippu:1},oma=()=>nyt()-tapT<900;
const c0=U.coins;U.coins=(...a)=>{queueMicrotask(()=>{if(perus())c0(...a)})};
for(const k of['confetti','flash','shake']){const f=U[k];U[k]=(...a)=>{const p=pinta();if((p==='puhelin'||p==='mainos'||p==='puhelu')&&!oma())return;return f(...a)}}
// konfetti kuuluu siihen ikkunaan, jossa se alkoi: kun näkymä vaihtuu, sade loppuu
let kf=null;{const f=U.confetti;U.confetti=(...a)=>{const r=f(...a);clearTimeout(kf&&kf.t);kf={k:null};kf.t=setTimeout(()=>{if(kf)kf.k=pinta()+U.moK()},140);return r};setInterval(()=>{if(!kf||!kf.k||kf.k===pinta()+U.moK())return;kf=null;for(const e of document.querySelectorAll('#fx .conf')){e.style.transition='opacity .25s';e.style.opacity=0;setTimeout(()=>e.remove(),260)}},150)}
const b0=U.banner;U.banner=(...a)=>{tauko(15e3);return b0(...a)};
// ---------- tauot: itsestään aukeavat asiat eivät tule peräkkäin ----------
let rauha=0;const tauko=U.tauko=ms=>{rauha=Math.max(rauha,Date.now()+ms)};
const q0=U.quiet;U.quiet=()=>q0()&&Date.now()>rauha&&pinta()==='kartta'&&!varattu()&&!U.jono();
const m0=U.modal;U.modal=(h,o)=>{const itse=nyt()-tapT>1500;const p=m0(h,o);p.then(()=>tauko(itse?60e3:12e3));return p};
const r0=U.ring;U.ring=(...a)=>{tauko(80e3);return r0(...a)};
// puhelimen viesti saa tulla kartalle, välilehdelle ja puhelimeen. Muualla se odottaa hetken ja jää sitten viesteihin
// (lippujen minuutin myynti ei odota taukoa)
let loppu=0;const i0=U.ilmo;U.ilmo=(w,t,go,n=0)=>{const p=pinta();if(!(PERUS[p]||p==='puhelin')||p==='puhelin'&&$('.pnt')||p!=='puhelin'&&(varattu()||Date.now()-loppu<14e3&&!/^NYT/.test(t))){if(n<40)setTimeout(()=>U.ilmo(w,t,go,n+1),1000);return}tauko(55e3);seur=Math.max(seur,nyt()+8500);return i0(w,t,go)};
G.on('ilo',()=>tauko(30e3));
// puhelimen, mainoksen ja muiden jälkeen saa ensin rauhassa katsoa karttaa
const JALK={sisa:9e3,puhelin:15e3,mainos:25e3,minipeli:12e3,huippu:15e3,arkku:12e3,puhe:12e3,puhelu:40e3,lehti:5e3,alku:35e3,matka:6e3};let ed='alku';setInterval(()=>{const p=pinta();if(p!==ed){if(JALK[ed])tauko(JALK[ed]);if(ed==='puhelu'||ed==='ikkuna'||ed==='mainos')loppu=Date.now();if(ed==='alku')seur=nyt()+6000;ed=p}},300);
})(globalThis);
