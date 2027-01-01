// Peli toimii ilman nettiä. build_web.py täyttää version ja tiedostolistat; tiedosto menee sivuston juureen nimellä sw.js
const V='__V__',YDIN=__YDIN__,MUUT=__MUUT__;
const YC='aj-'+V,RC='aj-muut',JUURI=new URL('./',self.location).href,avain=(p,h)=>JUURI+p+'?h='+h;
const sama=async(r,h)=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',await r.clone().arrayBuffer()))].slice(0,4).map(x=>x.toString(16).padStart(2,'0')).join('')===h;
// tiedosto kelpaa vain, jos sisältö on juuri tämän version: puoliksi päivittynyt sivusto ei sotke peliä
const hae=async(u,h)=>{for(const cache of['default','reload']){const r=await fetch(u,{cache});if(r.ok&&await sama(r,h))return r}throw Error('ei täsmää '+u)};
const erat=async(L,n,f)=>{let i=0;await Promise.all(Array.from({length:n},async()=>{while(i<L.length)await f(L[i++])}))};
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(YC),m=await caches.open(RC);
 await erat(YDIN,5,async([p,h,o])=>{const k=o?JUURI+p+o:p?avain(p,h):JUURI,t=o||!p?c:m;if(!await t.match(k))await t.put(k,await hae(JUURI+p+(o||''),h))});await self.skipWaiting()})()));
// edellinen versio jää talteen siltä varalta, että se on vielä auki. Vanhemmat ja muuttuneet tiedostot poistetaan
self.addEventListener('activate',e=>e.waitUntil((async()=>{const L=(await caches.keys()).filter(k=>k.startsWith('aj-')&&k!==RC&&k!==YC);for(const k of L.slice(0,-1))await caches.delete(k);const m=await caches.open(RC),ok=new Set([...YDIN.filter(q=>q[0]&&!q[2]),...Object.entries(MUUT)].map(q=>avain(q[0],q[1])));for(const q of await m.keys())if(!ok.has(q.url))await m.delete(q);await self.clients.claim()})()));
const HA={...MUUT};for(const q of YDIN)if(q[0]&&!q[2])HA[q[0]]=q[1];
const RAJA=14; // musiikkia pidetään tallessa enintään näin monta kappaletta
const talteen=async(p,h,r)=>{try{const m=await caches.open(RC);await m.put(avain(p,h),r);if(p.startsWith('audio/music/')){const L=(await m.keys()).filter(q=>q.url.includes('/audio/music/')&&q.url.includes('.mp3'));for(const q of L.slice(0,Math.max(0,L.length-RAJA)))await m.delete(q)}}catch(e){}};
const sivu=async u=>{const n=fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r}),v=await(await caches.open(YC)).match(JUURI);if(!v)return n;n.catch(()=>{});return Promise.race([n,new Promise((_,x)=>setTimeout(x,2500))]).catch(()=>v)};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(JUURI)||q.headers.has('range'))return;const[p,o]=q.url.slice(JUURI.length).split('#')[0].split('?');
 if(q.mode==='navigate'&&(p===''||p==='index.html'))return e.respondWith(sivu(q.url));
 // ChatKPT:n osat haetaan vasta, kun sovellus avataan, ja jäävät sitten talteen (sama polku kuin kuvilla)
 if(o&&/^(js|css)\//.test(p)&&!HA[p])return e.respondWith(caches.match(q.url).then(r=>r||fetch(q)));
 const h=HA[p];if(h)e.respondWith(caches.open(RC).then(m=>m.match(avain(p,h))).then(r=>r||fetch(q).then(r=>{if(r.status===200){const k=r.clone();e.waitUntil(talteen(p,h,k))}return r})))});
// peli pyytää avoimien kylien kartat talteen, kun se on ensin itse latautunut rauhassa
self.addEventListener('message',e=>{const d=e.data;if(!d||d.t!=='kartat')return;e.waitUntil((async()=>{const m=await caches.open(RC);await erat(d.l.filter(p=>HA[p]),2,async p=>{try{if(!await m.match(avain(p,HA[p])))await talteen(p,HA[p],await hae(JUURI+p,HA[p]))}catch(e){}})})())});
