// Kevennys: näyttö päivittyy enintään 60 kertaa sekunnissa myös 120 Hz:n puhelimissa, ja levossa vielä harvemmin
(function(g){
if(!g.requestAnimationFrame)return;
const raf=g.requestAnimationFrame.bind(g),caf=g.cancelAnimationFrame.bind(g);let q=new Map(),id=0,on=0,last=-1e9;
const pumppu=n=>{on=0;if(n-last<12.5)return pyyda();last=n;const L=q;q=new Map();for(const f of L.values())try{f(n)}catch(e){setTimeout(()=>{throw e})}};
const pyyda=()=>{on||(on=raf(pumppu))};
g.requestAnimationFrame=f=>{q.set(++id,f);pyyda();return id};g.cancelAnimationFrame=i=>{q.delete(i)};
// viimeisin kosketus: kun peliä vain katsellaan, kartta piirtyy harvemmin
const K=g.KEVYT={t:performance.now(),lepo:()=>performance.now()-K.t};for(const e of['pointerdown','pointermove','keydown','wheel'])addEventListener(e,()=>{K.t=performance.now()},{capture:true,passive:true});
})(globalThis);
