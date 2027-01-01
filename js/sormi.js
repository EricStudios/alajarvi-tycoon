// Opastava sormi: osoittaa sitä, mitä tehtävä juuri nyt tarvitsee. Kun jokin on kohteen päällä, sormi neuvoo ensin sulkemaan sen.
// Sormi on aina samassa kerroksessa kuin kohteensa, joten se ei näy välilehtien, puhelimen tai ikkunoiden läpi.
(function(g){
const G=g.GAME,U=g.UI,M=g.MAP,D=g.DATA,SND=g.SND,{A,ic}=U,d=document,$=s=>d.querySelector(s),S=()=>G.S,X=()=>G.S.x;
let nay=0,koski=Date.now(),mille=null;
addEventListener('pointerdown',()=>{koski=Date.now()},true);
const joutil=()=>Date.now()-koski;
const EVT={pops:null,talk:['meet'],suos:['meet'],rumor:['huhu'],rumN:['huhu'],word:['murre'],wordN:['murre'],polN:['poliisi'],kauN:['kauppa'],kauOk:['kauppa']};
const loyto=q=>{if(!(q.m in EVT))return null;const L=EVT[q.m];return M.evs.find(e=>e.p&&e.p[0]!=='hak'&&e.t<e.l-2&&(L?L.includes(e.p[0]):!['huhu','meet','murre','poliisi','kauppa'].includes(e.p[0])))||null};
// mikä kohde? [elementti tai piste, kerros, lehti jolla se on]
const kohde=q=>{if(G.questOk())return{el:$('#quest'),z:6};
 const L=q.m.split(':');
 if(L[0]==='lv'||L[0]==='own'){const z=D.bi[L[1]];if(!z||z.r!==S().cur||!G.bizOpen(z))return{el:$('#quest'),z:6};if(U.sel===z){const e=(L[0]==='own'&&G.rah(z)>=G.hakuHinta(z)?$('#dock [data-a^="hae"]:not(.off)'):null)||$('#dock [data-a^="buy"]:not(.off)')||(S().biz[z.id]?.n&&!S().biz[z.id].ml&&!S().biz[z.id].run?$('#dock [data-a^="tyo"]'):null);return e?{el:e,z:6}:null}return{map:[z.px,z.py],z:3}}
 if(q.m==='ups'){if(U.tab==='biz'){const e=[...d.querySelectorAll('#body [data-a^="up:"]:not(.off)')][0];return e?{el:e,z:7,tab:'biz'}:null}const k=U.sel&&$('#dock [data-a^="up:"]:not(.off)');return k?{el:k,z:6}:{el:$('#nav [data-a="open:biz"]'),z:8,nav:1}}
 if(q.go==='proj'){const r=D.reg.find((r,i)=>i<S().reg&&S().proj[i]<3);return r&&r.i===S().cur?{map:[r.site.x,r.site.y],z:3}:{el:$('#quest'),z:6}}
 if(q.go==='kortit'){const e=$('#side [data-a^="kort"]');return e?{el:e,z:3}:null}
 const e=loyto(q);if(e)return{map:[e.x,e.y],dy:e.w?-M.hahmoK()*.5:-18,z:3,ev:e};
 if((q.m==='evj'||q.m==='evN')&&$('#evb:not(.jn)'))return{el:$('#evb'),z:6};
 return null};
const kesk=e=>{const r=e.getBoundingClientRect();return r.width?[r.left+r.width/2,r.top+r.height/2,r]:null};
const nakyy=(e,p)=>{const h=d.elementFromPoint(p[0],p[1]);return !!h&&(h===e||e.contains(h)||h.contains(e)&&h!==d.body&&h.id!=='app')};
const app=()=>$('#app').getBoundingClientRect();
// mikä peittää, ja mistä sen saa kiinni?
const sulku=(p,tab)=>{
 if(p==='lehti')return tab&&U.tab===tab?null:{el:$('#shead .x'),z:7};
 if(p==='ikkuna')return U.ohiOk()&&$('#modal .mo>.x')?{el:$('#modal .mo>.x'),z:$('#ph')?29:21,s:1}:null;
 return null};
// montako sekuntia odotetaan ennen kuin sormi tulee
const viive=(q,p)=>{if(Date.now()<nay)return p==='kartta'?0:2500;const i=S().quest;if(G.questOk())return i<=6?0:i<=14?9e3:1e9;if(i<=4)return p==='kartta'?0:6e3;if(i<=14&&p==='kartta')return q.m in EVT?4e3:q.go==='kortit'?6e3:1e9;return 1e9};
let vk='';
const nayta=(h,x,y,z,t)=>{const a=app(),k=z+'|'+(t||'');if(k!==vk){vk=k;h.style.zIndex=z;let b=h.querySelector('b');if(t&&!b){b=d.createElement('b');h.append(b)}if(b){if(t)b.textContent=t;else b.remove()}}h.classList.toggle('vas',x-a.left>a.width-130);h.style.display='block';h.style.left=Math.round(x-a.left)+'px';h.style.top=Math.round(y-a.top)+'px'};
const piilo=h=>{if(h.style.display!=='none'){h.style.display='none';vk=''}mille=null};
U.guide=()=>{const h=$('#hand');if(!h||!S()||!U.started)return;const q=G.quest(),p=U.pinta();
 if(!q||!['kartta','lehti','ikkuna'].includes(p)||U.moOpen()&&p!=='ikkuna'||joutil()<viive(q,p)||$('.rng,#tas:not(.out)'))return piilo(h);
 const k=kohde(q);if(!k)return piilo(h);
 // kohde on jonkin alla: ensin kiinni se
 const su=p==='kartta'||k.nav&&p==='lehti'?null:sulku(p,k.tab);
 if(p!=='kartta'&&!(k.nav&&p==='lehti')&&!(k.tab&&p==='lehti'&&U.tab===k.tab)){if(!su||!su.el)return piilo(h);if(p==='ikkuna'&&S().quest>4&&Date.now()>=nay)return piilo(h);const c=kesk(su.el);if(!c||!nakyy(su.el,c))return piilo(h);mille='sulje';return nayta(h,c[0]+2,c[1]+4,su.z,'Sulje ensin')}
 if(k.map){const a=app(),[sx,sy0]=M.screen(...k.map),sy=sy0+(k.dy||0),x=sx+a.left,y=sy+a.top,cv=$('#map');const e=sx>14&&sx<a.width-14&&sy>30&&sy<a.height-30?d.elementFromPoint(x,y):null;
  if(e===cv){mille='kartta';return nayta(h,x,y,k.z)}
  if(e&&e.closest('#dock')){const s=$('#dock .x'),c=s&&kesk(s);if(c){mille='sulje';return nayta(h,c[0]+2,c[1]+4,6,'Sulje ensin')}}
  if(e&&e.closest('#opas,#toasts,#side,#buffs')){mille='kartta';return nayta(h,x,y,k.z)}
  // kohde ei ole ruudulla: tehtävän napautus vie sinne
  const c=kesk($('#quest'));if(!c||k.ev)return piilo(h);mille='tehtava';return nayta(h,c[2].left+Math.min(c[2].width*.72,250),c[2].top+c[2].height*.62,6,'Vie kohteeseen')}
 const c=k.el&&kesk(k.el);if(!c||!nakyy(k.el,c))return piilo(h);const x=k.nav?c[0]:c[2].left+c[2].width*.72,y=c[2].top+c[2].height*.62;mille='nappi';nayta(h,x,y,k.z)};
U.sormi=()=>mille;U.naytaSormi=(s=14)=>{nay=Date.now()+s*1e3;koski=Date.now()-1e4;U.guide()};
// ---------- tehtävän napautus vie aina oikeaan paikkaan ----------
const NIM={huhu:['Huhu kulkee kylällä','Napauta puhekuplaa kartalla.'],meet:['Joku haluaa jutella','Napauta puhekuplaa kartalla.'],murre:['Murremummo on liikkeellä','Napauta puhekuplaa kartalla.'],poliisi:['Poliisi pyytää apua','Napauta poliisiautoa kartalla.'],tav:['Kartalla näkyy jotain','Napauta löytöä.'],kauppa:['Kauppias on kylällä','Napauta kauppiasta kartalla.']};
const q0=A.qgo;A.qgo=async()=>{const q=G.quest();if(!q)return;if(G.questOk())return q0();
 if((q.m==='evj'||q.m==='evN')){U.close();const e=X().ev,t=G.now();if(!e.cur){const v=(X().evTa||0)+42e4;if(t>=v||S().quest<30&&q.m==='evj'){X().evTa=t;G.evStart()}}if(e.cur){const r=g.LOCAL.news[e.cur.i][2];if(e.cur.j)return U.toast('ferris-wheel','Olet jo mukana tapahtumassa','Seuraava alkaa pian tämän jälkeen.');if(r!==S().cur)await U.travel(r);U.naytaSormi();return U.toast('ferris-wheel','Tapahtuma on käynnissä','Napauta tapahtumaa alhaalta.')}const w=Math.max(60e3,Math.min(e.next,(X().evTa||0)+42e4)-t);return U.toast('ferris-wheel','Seuraava tapahtuma alkaa pian','Aikaa noin '+Math.ceil(w/6e4)+' min.')}
 const l=U.tarve&&U.tarve();if(l){U.close();U.desel();let e=loyto(q);if(!e){U.spawn(1);e=loyto(q)}if(e){e.t=Math.min(e.t,1);M.focus(e.x,e.y);U.naytaSormi();return U.toast('eyes',...NIM[l])}}
 // puhelimen tehtävät avaavat suoraan oikean sovelluksen
 const K=g.PHN&&g.PHN.K,sov={call:'ca',fol:'ig',post:g.PHN&&g.PHN.auki&&g.PHN.auki('ig')?'ig':'pb',review:'ar'}[q.m];if(sov&&K&&U.un('phone')){A.phone();return setTimeout(()=>$('#ph:not(.bye)')&&K.app(sov),260)}
 const r=await q0();U.naytaSormi();return r};
// oman paikan suosittelu -tehtävässä juttelija kysyy aina paikkaa
addEventListener('load',()=>{const m0=U.meet;U.meet=async e=>{const q=G.quest();if(q&&q.m==='suos'&&!G.questOk()&&!(e&&e.p&&e.p[5]&&e.p[5].q)){const s=G.suosArvo(e&&e.p&&e.p[4]);if(s){return U.suosittele(s)}}return m0(e)};});
const st=d.createElement('style');st.textContent=`#hand{z-index:3}#hand>b{position:absolute;left:34px;top:34px;white-space:nowrap;background:#1f2a33;color:#fff;font:400 16px/1 Kyltti;padding:7px 10px 6px;border-radius:12px;box-shadow:0 3px 10px #0f171d66}#hand.vas>b{left:auto;right:34px}#hand.vas .ic{transform:scaleX(-1)}#hand.vas{margin-left:-40px}`;d.head.append(st);
})(globalThis);
