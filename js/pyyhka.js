// Pyyhkäisy näytön sivusta: sulkee päällimmäisen ikkunan, sovelluksen tai alasivun, muuten vaihtaa välilehteä.
// Sivu seuraa sormea ja reunasta tuleva merkki kertoo etukäteen, mitä tapahtuu. Vedon voi perua viemällä sormen takaisin.
(function(g){
const G=g.GAME,U=g.UI,{A,ic}=U,SND=g.SND,d=document,$=s=>d.querySelector(s),S=()=>G.S,X=()=>G.S.x;
const TAB=[['map','Kartta','world-map'],['biz','Yritykset','house-with-garden'],['lead','Väki','handshake'],['phone','Puhelin','mobile-phone'],['more','Lisää','star']],auki=t=>U.un(t==='lead'?'vaki':t);
// ---------- mitä pyyhkäisy tekisi juuri nyt? s=1 vasemmasta reunasta oikealle, s=-1 oikeasta vasemmalle ----------
const taps=(i,s)=>{for(let k=i-s;k>=0&&k<TAB.length;k-=s)if(auki(TAB[k][0]))return TAB[k];return null};
const sulje=(el,f)=>({n:'Sulje',i:'cross-mark',el,f}),taka=(el,f)=>({n:'Takaisin',i:'left-arrow',el,f});
const kohde=U.pyyK=s=>{const p=U.pinta();
 if(p==='ikkuna')return U.ohiOk()?sulje($('#modal .mo'),U.ohi):null;
 if(p==='sisa')return s===1?sulje($('#sisa'),A.sisaX):null;
 if(p==='arkku')return $('#ark.loppu')?sulje($('#ark'),A.arkX):null;
 if(p==='puhelin'){const m=$('.phm');if(!m||m.classList.contains('gm')||m.classList.contains('muok')||$('.pal'))return null;
  if(!m.classList.contains('hom')){const b=m.querySelector('[data-taka]')||m.querySelector('.pbr button');return taka(m,()=>b&&b.isConnected?b.click():g.PHN.home())}
  if(m.classList.contains('kan'))return taka(m,()=>g.PHN.home());const k=$('.ksv'),w=k?k.clientWidth:1,i=k?Math.round(k.scrollLeft/w):0,n=k?Math.round(k.scrollWidth/w):1;if(s===1&&!i)return sulje($('.phb'),U.phOff);if(s===-1&&i>=n-1)return null;return{n:s===1?'Edellinen sivu':'Seuraava sivu',i:'mobile-phone',f:()=>k.scrollTo({left:(i-s)*w,behavior:'smooth'})}}
 if(p==='lehti'){const t=U.tab,u=U.sub[t];if(s===1&&(t==='more'&&u!=='more'||t==='inv'))return taka($('#sheet'),()=>U.open('more','more'));const i=TAB.findIndex(q=>q[0]===(t==='inv'?'more':t)),q=taps(i,s);if(!q)return null;return{n:q[1],i:q[2],el:$('#sheet'),f:()=>q[0]==='map'?U.close():U.open(q[0]),veto:q[0]!=='map'&&q[0]!=='phone'}}
 if(p==='kartta'){if(U.sel)return sulje($('#dock'),()=>U.desel());if(s===1)return null;const q=taps(0,-1);return q?{n:q[1],i:q[2],f:()=>U.open(q[0])}:null}
 return null};
// ---------- veto ----------
const LEV=26,RAJA=66;let o=null,pid=null,m=null;
const merkki=()=>{if(!m){m=d.createElement('div');m.id='pyy';$('#app').append(m)}return m};
const pois=()=>{const e=m;m=null;if(e){e.classList.add('pois');setTimeout(()=>e.remove(),200)}};
const nayta=()=>{const e=merkki(),v=Math.min(1,o.dx/RAJA),k=o.dx>=RAJA;e.className=(o.s>0?'vas':'oik')+(k?' ok':'');if(!e.firstChild)e.innerHTML=`${ic(o.k.i,26)}<b>${o.k.n}</b>`;e.style.top=Math.round(o.y0)+'px';e.style.transform=`translate(${(o.s*(Math.min(o.dx,130)*.34-60*(1-v))).toFixed(1)}px,-50%)`;e.style.opacity=(.25+v*.75).toFixed(2);if(k!==o.ok){o.ok=k;if(k){SND.play('toggle',{v:.4});SND.vib(9)}}if(o.k.el)o.k.el.style.translate=(o.s*o.dx*.42).toFixed(1)+'px 0'};
const lop=ok=>{const q=o;o=null;if(!q||!q.k)return;pois();const el=q.k.el,x=q.s*q.dx*.42,calm=S().set.fx===0;if(!ok){if(el){el.style.translate='';if(!calm)el.animate([{translate:x+'px 0'},{translate:'0 0'}],{duration:200,easing:'ease-out'})}return}
 if(!X().pyy)X().pyy=1;G.inc('pyyh');
 const tee=()=>{if(el)el.style.translate='';q.k.f();if(q.k.veto&&!calm){const n=$('#sheet');n.animate([{translate:-q.s*70+'px 0',opacity:.2},{translate:'0 0',opacity:1}],{duration:190,easing:'cubic-bezier(.2,.8,.3,1)'})}};
 if(!el||calm)return tee();const w=q.k.veto||q.k.n==='Takaisin'?90:g.RUUTU.w,a=el.animate([{translate:x+'px 0',opacity:1},{translate:q.s*w+'px 0',opacity:q.k.veto||q.k.n==='Takaisin'?0:.6}],{duration:130,easing:'ease-in'});let k=0;const v=()=>{if(k)return;k=1;tee()};a.onfinish=v;a.oncancel=v;setTimeout(v,190)};
addEventListener('pointerdown',e=>{pid=e.pointerId},true);
d.addEventListener('touchstart',e=>{if(o&&o.k)lop(false);o=null;if(!U.started||e.touches.length>1||S().set.pyy===0||U.trav)return;const c=e.touches[0],b=$('#app').getBoundingClientRect(),x=c.clientX-b.left,y=c.clientY-b.top,w=b.width,h=b.height,nv=$('#nav').offsetHeight||60;
 const s=x<LEV?1:x>w-LEV?-1:0;if(!s||y>h-nav(nv)||y<70||e.target.closest&&e.target.closest('input,select,textarea,.rdl,#gc,#mini,#stage,#hype'))return;o={s,x0:c.clientX,y0:y,yy:c.clientY,t:performance.now(),dx:0,k:null,ok:false}},{capture:true,passive:true});
const nav=v=>v+26;
d.addEventListener('touchmove',e=>{if(!o)return;if(e.touches.length>1){lop(false);o=null;return}const c=e.touches[0],dx=(c.clientX-o.x0)*o.s,dy=Math.abs(c.clientY-o.yy);
 if(!o.k){if(dy>12&&dy>dx||dx<-6){o=null;return}if(dx<10||dx<dy*1.4)return;const k=kohde(o.s);if(!k||e.cancelable===false){o=null;return}o.k=k;const cv=$('#map')||$('#app canvas');if(cv&&pid!=null)try{cv.dispatchEvent(new PointerEvent('pointercancel',{pointerId:pid}))}catch(_){}}
 e.cancelable&&e.preventDefault();o.dx=Math.max(0,dx);nayta()},{capture:true,passive:false});
d.addEventListener('touchend',e=>{if(!o)return;if(!o.k){o=null;return}const v=o.dx/Math.max(1,performance.now()-o.t);e.cancelable&&e.preventDefault();lop(o.dx>=RAJA||o.dx>34&&v>.55)},{capture:true,passive:false});
d.addEventListener('touchcancel',()=>{if(o&&o.k)lop(false);o=null},true);
// selaimen oma takaisin-ele ei saa viedä pelistä pois: aivan reunasta alkava kosketus kuuluu pelille
U.reuna=x=>U.started&&S()&&S().set.pyy!==0&&!$('.phm.hom:not(.kan)')&&(x<9||x>g.RUUTU.w-9);
// ---------- pieni vinkki kerran, jos elettä ei ole vielä löytänyt ----------
let n=0;const o0=U.open;U.open=(t,s)=>{const r=o0(t,s);if(U.tab&&X()&&!X().pyy&&!X().pyyV&&S().set.pyy!==0&&++n===5&&matchMedia('(pointer:coarse)').matches)setTimeout(()=>{if(U.pinta()!=='lehti'||o)return;X().pyyV=1;const e=d.createElement('div');e.id='pyy';e.className='vas pyvi';e.innerHTML=`${ic('left-arrow',26)}<b>Pyyhkäise sivusta</b>`;$('#app').append(e);setTimeout(()=>{e.classList.add('pois');setTimeout(()=>e.remove(),250)},3000)},700);return r};
const st=d.createElement('style');st.textContent=`#pyy{position:absolute;z-index:40;display:flex;align-items:center;gap:8px;height:52px;padding:0 14px;background:#1f2a33;color:#fff;font:400 18px/1 Kyltti;pointer-events:none;box-shadow:0 4px 14px #0f171d59;--ik:#fff;--tr:#fff;will-change:transform}#pyy.vas{left:0;border-radius:0 26px 26px 0;padding-left:18px}#pyy.oik{right:0;border-radius:26px 0 0 26px;flex-direction:row-reverse;padding-right:18px}#pyy.ok{background:var(--yel);color:#1f2a33;--ik:#1f2a33;--tr:none}#pyy.pois{opacity:0!important;transition:opacity .18s}#pyy.pyvi{top:46%;animation:pyv 3s}@keyframes pyv{0%{transform:translateX(-100%)}14%{transform:none}24%{transform:translateX(-14px)}34%{transform:none}44%{transform:translateX(-14px)}54%,88%{transform:none}100%{transform:translateX(-100%)}}@media(prefers-reduced-motion:reduce){#pyy.pyvi{animation:none}}`;d.head.append(st);
})(globalThis);
