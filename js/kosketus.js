// Kosketus puhelimella: ei suurennuslasia, tekstin valintaa eikä zoomia. Näppäimistö nostaa vain kentän, ei koko peliä
(function(g){
const d=document,dE=d.documentElement,no=e=>e.preventDefault(),E=e=>e&&e.nodeType===3?e.parentElement:e;
const txt=e=>{e=E(e);return e&&e.closest?e.closest('textarea,input:not([type]),input[type=text]'):null},oma=e=>e.closest('input[type=range],select');
for(const e of['gesturestart','gesturechange','gestureend','dblclick'])d.addEventListener(e,no,{passive:false});
for(const e of['selectstart','contextmenu','dragstart'])d.addEventListener(e,e=>{if(!txt(e.target))e.preventDefault()});
d.addEventListener('touchmove',e=>{if(e.touches.length>1||e.scale&&e.scale!==1)e.preventDefault()},{passive:false});
// vieritettävä isäntä: siellä selain saa hoitaa kosketuksen, muualla peli hoitaa sen itse, eikä pitkä painallus herätä suurennuslasia
const vier=e=>{for(;e&&e!==d.body;e=e.parentElement){if(e.scrollHeight<=e.clientHeight+1&&e.scrollWidth<=e.clientWidth+1)continue;const s=getComputedStyle(e);if(/auto|scroll/.test(s.overflowY)&&e.scrollHeight>e.clientHeight+1||/auto|scroll/.test(s.overflowX)&&e.scrollWidth>e.clientWidth+1)return e}return null};
let s=null,lt=0,lx=0,ly=0;
d.addEventListener('touchstart',e=>{const el=E(e.target);s=null;if(!el||!el.closest)return;if(e.touches.length>1){e.cancelable&&e.preventDefault();return}if(oma(el))return;const c=e.touches[0],f=txt(el);
 if(f){if(f!==d.activeElement){s={f,x:c.clientX,y:c.clientY};kuule(e.target)}return}
 const q=Date.now()-lt<380&&Math.hypot(c.clientX-lx,c.clientY-ly)<44;s={el,x:c.clientX,y:c.clientY,own:0};kuule(e.target);
 if((q||!vier(el)||g.UI&&UI.reuna&&UI.reuna(c.clientX))&&e.cancelable){e.preventDefault();s.own=1}},{passive:false});
// loppu kuunnellaan kohteesta itsestään: vaikka näkymä piirtyisi sormen alla uudelleen, napautus ei katoa
const kuule=n=>{n.addEventListener('touchend',loppu,{once:true,passive:false})};
d.addEventListener('touchcancel',()=>{s=null});
const loppu=e=>{const o=s,c=e.changedTouches[0];s=null;if(!o||e.touches.length||Math.hypot(c.clientX-o.x,c.clientY-o.y)>(o.own?22:12))return;
 if(o.f){e.cancelable&&e.preventDefault();return avaa(o.f)}
 lt=Date.now();lx=c.clientX;ly=c.clientY;const a=txt(d.activeElement);if(a&&!o.el.closest('.kpi,.kpq'))a.blur();
 if(o.own){e.cancelable&&e.preventDefault();const t=o.el.isConnected?o.el:d.elementFromPoint(c.clientX,c.clientY);t&&t.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:g,clientX:c.clientX,clientY:c.clientY,detail:1}))}};
// ---------- näppäimistö ----------
const vv=g.visualViewport;let kb=0,raf=0;
const avaa=f=>{f.focus({preventScroll:true});try{f.setSelectionRange(f.value.length,f.value.length)}catch(e){}};
const nosta=()=>{const f=txt(d.activeElement);if(!f)return;const r=f.getBoundingClientRect(),v=vier(f.parentElement),ala=dE.clientHeight-kb-18;if(!v)return;const m=r.bottom+(f.id==='fbt'||f.id==='revtx'?58:0);if(m>ala)v.scrollBy({top:m-ala,behavior:'smooth'});else if(r.top<v.getBoundingClientRect().top+6)v.scrollBy({top:r.top-v.getBoundingClientRect().top-6,behavior:'smooth'})};
const mitta=()=>{raf=0;const f=txt(d.activeElement),k=f&&vv?Math.max(0,Math.round(dE.clientHeight-vv.height*(vv.scale||1))):0,n=k>90?k:0;if(scrollY||scrollX||vv&&vv.offsetTop>0)scrollTo(0,0);dE.classList.toggle('kb',!!f);if(n!==kb){kb=n;dE.style.setProperty('--kb',kb+'px')}if(f)setTimeout(nosta,kb?230:0)};
const pyyda=()=>{raf||(raf=requestAnimationFrame(mitta))};if(vv){vv.addEventListener('resize',pyyda);vv.addEventListener('scroll',pyyda)}
d.addEventListener('focusin',e=>{if(txt(e.target))pyyda()});d.addEventListener('focusout',()=>setTimeout(()=>{pyyda();if(!txt(d.activeElement))scrollTo(0,0)},60));
d.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches&&e.target.matches('input[type=text]')&&!e.target.closest('form')){e.preventDefault();e.target.blur()}});
g.KB=()=>kb;
})(globalThis);
