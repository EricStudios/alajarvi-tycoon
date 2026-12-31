// Puuhat puhelimessa: tietovisa, minipelit, onnenpyörä, mainokset ja muut lisäjutut ovat omia sovelluksiaan
(function(g){
const D=g.DATA,G=g.GAME,U=g.UI,Q=g.PHN,{A,P,V,E,W,ic,ava}=U,SND=g.SND,$=s=>document.querySelector(s),S=()=>G.S,X=()=>G.S.x,{K,N,PU,scr,bar,note,H}=Q;
// [nimi, kuvake, väri, avautuminen, toiminto]
const paneeli=(k,n,c)=>()=>{Q.app='pn_'+k;pn=k;SND.play('open',{v:.5});piirra(k,n,c)};let pn=null;const PV={local:['Kylän jutut','#1f7a4a'],album:['Tarrat','#b98200'],revs:['Tähdet','#7a4526']};
const piirra=(k,n=PV[k][0],c=PV[k][1])=>scr('app pan',()=>bar(n,c)+`<div class="psc pnl">${P[k].r()}</div>`);
Object.assign(PU,{
 vi:['VisaVisa','brain','#cfe0f5','quiz',()=>visa()],
 kj:['Kylän jutut','speech-balloon','#cde6d3','local',paneeli('local')],
 on:['Onnenpyörä','repeat-button','#f7cfd6','wheel',()=>A.wheel()],
 ta:['Tarrat','ticket','#ffe6a0','album',paneeli('album')],
 mk:['Mainoskatko','clapper-board','#d7dde0','ads',()=>mainos()],
 ao:['Aloite!','megaphone','#e2d3ee','alo',()=>A.alo()],
 ar:['Tähdet','memo','#f0dcc6','revs',paneeli('revs')],
 rd:['Radio','radio','#f7d0c0','radio',()=>A.radioV()]});
Object.assign(N,{vi:()=>S().q.next<=G.now()?1:0,kj:()=>0,on:()=>G.spinFree()?1:0,ta:()=>S().packs?1:0,mk:()=>0,ao:()=>G.aloReady()?1:0,ar:()=>0,rd:()=>0});
// ---------- tietovisa ----------
const visa=()=>{Q.app='vi';SND.play('open',{v:.5});scr('app',()=>bar('VisaVisa','#1d56a0')+`<div class="psc viz"><div class="vzh">${ava('liitu')}<div><b>Kysymyksiä ${g.QUIZ.length}</b><small>Nähty ${Object.keys(S().q.seen).length}, oikein ${S().c.quizRight||0}</small></div></div><p>Viisi kysymystä: Järviseutu, some, uutiset ja kaikki siltä väliltä.</p><button class="pbb big g" data-ph="visaP" ${E(()=>S().q.next<=G.now())}>${V(()=>S().q.next<=G.now()?'Pelaa':'Seuraava '+G.clock((S().q.next-G.now())/1000))}</button><div class="vil">${aiheet().map(a=>`<span>${a[0]} <b>${a[1]}</b></span>`).join('')}</div></div>`)};
let ai=null;const aiheet=()=>{if(ai)return ai;const o={};for(const q of g.QUIZ)o[q[0]]=(o[q[0]]||0)+1;return ai=Object.entries(o).sort((a,b)=>b[1]-a[1])};K.visaP=()=>A.quiz();
// ---------- mainokset ----------
const mainos=()=>{Q.app='mk';SND.play('open',{v:.5});scr('app',()=>bar('Mainoskatko','#26323b')+`<div class="psc pnl"><p class="c">Pelin omia mainoksia, joista saa pienen kiitoksen. Isot rahat tehdään kylällä.</p>${U.adBtn('data-ph')}</div>`)};K.ad=k=>A.ad(k);
// ---------- minipelit omina sovelluksinaan ----------
Q.minit=()=>{if(!U.un('mini'))return[];const o=D.mini.slice().sort((a,b)=>a.r-b.r),L=o.filter(G.miniOpen),n=o.find(m=>!G.miniOpen(m)),c=['#cfe0f5','#f7cfd6','#ffe6a0','#cde6d3','#f0dcc6'];return[...L.map((m,i)=>`<button data-ph="mini:${m.id}"><span class="gi" style="background:${c[i%5]}">${ic(m.ic)}</span><em>${LY[m.id]||m.n}</em></button>`),...(n?[`<button data-ph="miniL:${n.id}" class="hrm"><span class="gi" style="background:#aab4b8">${ic(n.ic)}</span><i class="plv">${ic('cloud',19)}</i><em>${LY[n.id]||n.n}</em></button>`]:[])]};
const LY={pesis:'Kunnari',pizza:'Iltavuoro',mopo:'Mopolla',kala:'Muikkuapaja',kukko:'Kukkojahti',kauppa:'Ale Tuurissa',torni:'Aalto-torni',tango:'Tangotahti'};
K.mini=id=>A.play(id);K.miniL=id=>{const m=D.mini.find(m=>m.id===id);SND.play('no');note(LY[id],'Aukeaa: '+D.reg[m.r].n+' tai taso '+(2+m.r*2)+'.')};
// ---------- oikopolut pelin muista ruuduista puhelimeen ----------
const TIE={quiz:'vi',local:'kj',wheel:'on',album:'ta',ads:'mk',alo:'ao',revs:'ar',radio:'rd'};
U.puhS=k=>{const eka=!U.phOn();if(k==='mini'){A.phone();const L=document.querySelectorAll('.ksi');L.forEach((s,i)=>{if(s.querySelector('[data-ph^="mini:"]')&&!k.d){k={d:1};const v=$('.ksv');H().ks=i;v.scrollLeft=i*v.clientWidth;document.querySelectorAll('.kdt i').forEach((e,j)=>e.classList.toggle('on',j===i))}});return}if(eka)A.phone();if($('#ph'))setTimeout(()=>K.app(TIE[k]),eka?260:0)};
const o0=U.open;U.open=(tab,sub)=>{const k=sub||tab;if(k==='phone')return A.phone();if((TIE[k]||k==='mini')&&U.un(k)&&U.un('phone'))return U.puhS(k);return o0(tab,sub)};
// puhelimen päällä avattu ikkuna tai peli saa täydet äänet, sulkeutuessa palataan puhelimeen
const aan=on=>{if(!U.phOn())return;SND.phone(on?0:1);SND.hold(on?0:.16)};
const q0=A.quiz;A.quiz=()=>{q0();if(U.busy)aan(1)};const p0=A.playGo;A.playGo=id=>{aan(1);return p0(id)};const s0=U.scene;U.scene=(...a)=>{const r=s0(...a);aan(0);return r};
const ph0=A.phone;A.phone=()=>{ph0();$('#ph')&&$('#app').classList.add('puh')};const of0=U.phOff;U.phOff=()=>{of0();$('#app').classList.remove('puh')};K.off=U.phOff;
// toiminto muuttaa paneelia, joka on auki puhelimessa
const d0=U.draw;U.draw=(...a)=>{const r=d0(...a);paiv();return r};const paiv=()=>{if(!U.phOn()||!Q.app)return;const s=$('.phm .psc'),t=s?s.scrollTop:0;if(/^pn_/.test(Q.app)){const h=$('.pnl .seg'),l=h?h.scrollLeft:0;piirra(Q.app.slice(3));const q=$('.phm .psc'),i=$('.pnl .seg');if(q)q.scrollTop=t;if(i)i.scrollLeft=l}};
const mc=U.moClose;U.moClose=v=>{const r=mc(v);if(U.phOn()&&!U.moOpen()){paiv();if(!Q.app){const k=$('.ksv');if(k)Q.home()}}return r};
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#ph .pnl [data-a]'))setTimeout(paiv,30)});
})(globalThis);
