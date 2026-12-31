// Ruutu: peli täyttää näytön reunasta reunaan ja pysyy pystyssä, vaikka puhelinta kääntää.
// Kun selain kääntää sivun, peli kiertää itsensä takaisin samaan asentoon ja kosketuskohdat lasketaan sen mukaan.
(function(g){
const d=document,dE=d.documentElement,st=dE.style,app=()=>d.getElementById('app');
const kulma=()=>{const a=g.orientation!==undefined?+g.orientation:g.screen&&screen.orientation?screen.orientation.angle:innerWidth>innerHeight?90:0;return a===90?-90:a===-90||a===270?90:0};
const puh=()=>matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<=600,koti=()=>!!navigator.standalone||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches;
let R=0,W0=0,H0=0,W=0,H=0,sa=null,pr=null;
// turva-alueet mitataan pystyssä ja pidetään samoina käännettynä
const reuna=()=>{if(!pr){pr=d.createElement('div');pr.style.cssText='position:fixed;visibility:hidden;pointer-events:none;top:0;left:0;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';dE.append(pr)}const c=getComputedStyle(pr);return[parseFloat(c.paddingTop)||0,parseFloat(c.paddingBottom)||0,parseFloat(c.paddingLeft)||0]};
const mitoita=()=>{const k=kulma(),e=app();W0=dE.clientWidth||innerWidth;H0=innerHeight;R=puh()&&k&&W0>H0?k:0;const s=reuna();
 if(!R){W=W0;H=Math.max(H0,dE.clientHeight);
  // iPhonen koti-valikon peli: sivu jää joskus yläreunan verran lyhyeksi ja alas jää palkki
  if(koti()&&navigator.standalone){const f=Math.max(screen.width,screen.height);if(s[0]>0&&f>H&&f-H<130)H=f}
  sa=[s[0],s[1]]}
 else{W=H0;H=W0;if(!sa)sa=[s[2],21]}
 dE.classList.toggle('kaan',!!R);st.setProperty('--vw',W/100+'px');st.setProperty('--vh',H/100+'px');st.setProperty('--st',sa[0]+'px');st.setProperty('--sb',sa[1]+'px');
 const a=e.style;a.height=H+'px';if(R){a.width=W+'px';a.maxWidth='none';a.margin='0';a.transformOrigin='0 0';a.transform=R<0?`translateY(${H0}px) rotate(-90deg)`:`translateX(${W0}px) rotate(90deg)`}else a.width=a.maxWidth=a.margin=a.transformOrigin=a.transform='';
 if(scrollX||scrollY)scrollTo(0,0)};
// ruudun piste -> pelin piste
const pX=(x,y)=>R<0?H0-y:y,pY=(x,y)=>R<0?x:W0-x;
const getr=(P,a,f)=>{const o=Object.getOwnPropertyDescriptor(P,a);if(!o||!o.get)return;Object.defineProperty(P,a,{configurable:true,enumerable:true,get(){const v=o.get.call(this);return R&&this.isTrusted!==false?f(this,v,o):v}})};
const raw=(P)=>{const x=Object.getOwnPropertyDescriptor(P,'clientX'),y=Object.getOwnPropertyDescriptor(P,'clientY');if(!x||!y)return;for(const n of['clientX','x'])getr(P,n,o=>pX(x.get.call(o),y.get.call(o)));for(const n of['clientY','y'])getr(P,n,o=>pY(x.get.call(o),y.get.call(o)))};
raw(MouseEvent.prototype);if(g.Touch)raw(Touch.prototype);
const gb=Element.prototype.getBoundingClientRect;Element.prototype.getBoundingClientRect=function(){const r=gb.call(this);if(!R)return r;return R<0?new DOMRect(H0-r.bottom,r.left,r.height,r.width):new DOMRect(r.top,W0-r.right,r.height,r.width)};
const ep=d.elementFromPoint;d.elementFromPoint=function(x,y){return R?R<0?ep.call(d,y,H0-x):ep.call(d,W0-y,x):ep.call(d,x,y)};
g.RUUTU={mitoita,get R(){return R},get w(){return W},get h(){return H}};
mitoita();for(const e of['resize','orientationchange','pageshow'])g.addEventListener(e,mitoita,true);d.addEventListener('visibilitychange',mitoita);d.addEventListener('DOMContentLoaded',mitoita);
g.addEventListener('orientationchange',()=>{for(const t of[60,250,600])setTimeout(()=>{mitoita();g.dispatchEvent(new Event('ruutu'))},t)});for(const t of[80,400,1500])setTimeout(mitoita,t);
})(globalThis);
