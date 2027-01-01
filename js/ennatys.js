// Kylän ennätykset puhelinpeleissä: kyläläiset ovat edellä, heidät voi ohittaa, ja joskus joku ottaa paikkansa takaisin.
// Samasta tiedostosta tulevat myös pelien maailmat puhelimen taustakuviksi.
(function(g){
const G=g.GAME,U=g.UI,Q=g.PHN,{A,ic,esc}=U,{K,PG,H,scr,bar,av}=Q,SND=g.SND,R=Math.random;
// kuusi kilpailijaa peliä kohti, heikoimmasta parhaaseen
const KI={mato:['marja','osmo','doris','pirkko','topi','mansikki'],kukko:['seppo','kaisa','maija','reiska','masa','kukka'],torni:['topi','pirkko','seppo','mansikki','liitu','maija'],hirvi:['kukka','masa','osmo','topi','doris','kaisa'],pari:['reiska','masa','maija','kaisa','marja','liitu'],koira:['liitu','doris','mansikki','kukka','pirkko','osmo'],pigs:['maija','marja','kaisa','osmo','masa','reiska'],pulla:['doris','reiska','topi','liitu','seppo','pirkko']};
const M=[[0,.55],[0,1.35],[1,.8],[1,1.3],[2,.85],[2,1.5]],E=()=>H().enn||={u:{},o:{},t:0},peli=id=>PG.list.find(p=>p.id===id),F=n=>G.fmt(n);
// tasaluvut näyttäisivät keksityiltä
const tulos=(id,i)=>{const w=KI[id][i],u=E().u[id];if(u&&u[w])return u[w];const s=peli(id).st[M[i][0]]*M[i][1]+(id.charCodeAt(0)+i*7)%5;return s>200?Math.round(s/10)*10-(id==='pulla'?s/10%2<1?0:2:(i*3+1)%7):Math.round(s)};
const lista=id=>KI[id].map((w,i)=>({w,s:tulos(id,i)})),oma=id=>H().hi[id]||0;
// kuka on seuraavana edessä, ja keiden ohi tällä tuloksella mentiin
const edessa=id=>lista(id).filter(q=>q.s>=oma(id)&&!(q.s===oma(id)&&oma(id))).sort((a,b)=>a.s-b.s)[0]||null,ohi=(id,s)=>lista(id).filter(q=>q.s<=s&&q.s>oma(id)).sort((a,b)=>b.s-a.s),paras=()=>PG.list.filter(p=>oma(p.id)&&!edessa(p.id)).length;
const nimi=w=>U.nm(w).replace(/^(Rehtori|Ope) /,'');
// rivi pelin aloitukseen: napautus avaa koko taulun
Q.ennRivi=id=>{if(!KI[id])return'';const e=edessa(id),o=oma(id);return`<button class="gpE" data-ph="enn:${id}">${e?av(e.w):ic('crown',26)}<span>${e?`${nimi(e.w)} ${F(e.s)}`:'Kylän paras'}</span><b>${o?'Sinä '+F(o):'Ohita!'}</b></button>`};
// lopetuksessa: ohitetut, ja hyvitys takaisin otetusta paikasta. Kutsutaan ennen kuin uusi ennätys kirjataan
Q.ennOhi=(id,s)=>{if(!KI[id])return'';const L=ohi(id,s);if(!L.length)return'';const e=E(),ta=L.some(q=>(e.o[id]||'')===q.w),k=G.give({k:L.length+(ta?5:0)}).k;if(ta)delete e.o[id];return`<small class="gpM gpO"><i class="gpOa">${L.slice(0,3).map(q=>av(q.w)).join('')}</i><span>${L.length>1?L.length+' kyläläistä jäi taakse':nimi(L[0].w)+(ta?' jäi taas taakse':' jäi taakse')}. +${k} kahvia</span></small>`};
K.enn=id=>{const L=[...lista(id),{w:'me',s:oma(id),me:1}].sort((a,b)=>b.s-a.s||(b.me?1:-1)),n=paras(),p=peli(id);scr('app',()=>bar(p.n,p.c[1],'game:'+id)+`<div class="psc"><p class="pse">${n?`Olet kylän paras ${n===1?'yhdessä pelissä':n+' pelissä'} kahdeksasta.`:'Ohita kaikki, niin olet kylän paras.'}</p>${L.map((q,i)=>`<div class="pcd row enR ${q.me?'mi':''}"><b class="enS">${i+1}</b>${av(q.w)}<div class="g"><b>${q.me?'Sinä':nimi(q.w)}</b>${i===0?`<small>Kylän paras</small>`:E().o[id]===q.w?'<small>Meni juuri ohi</small>':''}</div><b class="enP">${q.s?F(q.s):'–'}</b></div>`).join('')}<button class="pbb big" data-ph="run:${id}">Pelaa</button></div>`)};
// ---------- joku ottaa paikkansa takaisin: enintään kerran päivässä ----------
const SAN=[(n,s,o)=>`${n}: tein ${s}. Ei se mitään, sinulla on ${o}.`,(n,s)=>`Sain ${s} pistettä. Ostin sen kunniaksi pullan. Peli oli ${n}.`,(n,s,o)=>`Ennätyksesi ${o} oli hieno. ${s} on hienompi. Peli: ${n}.`,(n,s)=>`Kone sanoi ${s}. Pyysin sitä sanomaan sen uudestaan. Peli: ${n}.`,(n,s)=>`Peukalo on kipeä, mutta ${s} on ${s}. Sinun vuorosi, ${n}.`,(n,s,o)=>`Anteeksi. En tiennyt, että ${o} oli sinun. Nyt se on ${s}. Peli: ${n}.`,(n,s)=>`Pelasin jonossa. Jono meni ohi, mutta sain ${s}. Peli: ${n}.`,(n,s)=>`Kukaan ei uskonut, että teen ${s}. En minäkään. Peli: ${n}.`];
const kosto=()=>{const e=E(),C=PG.list.filter(p=>KI[p.id]&&!e.o[p.id]&&(H().pg[p.id]||0)>0&&lista(p.id).some(q=>q.s<=oma(p.id)));if(!C.length)return null;const p=C[R()*C.length|0],o=oma(p.id),T=lista(p.id).filter(q=>q.s<=o).sort((a,b)=>b.s-a.s).slice(0,2),q=T[R()*T.length|0],s=p.id==='pulla'?Math.round(o*(1.04+R()*.08)/4)*4+4:Math.round(o*(1.04+R()*.08))+1;(e.u[p.id]||={})[q.w]=s;e.o[p.id]=q.w;e.t=G.now();return{p,w:q.w,s,o,t:SAN[R()*SAN.length|0](p.n,F(s),F(o))}};
A.pelaaP=id=>{A.phone();setTimeout(()=>K.game(id),60)};
setInterval(()=>{if(!U.started||document.hidden||!G.S||!U.quiet()||!U.un('phone')||document.querySelector('#ilm'))return;const e=E();if(!e.t){e.t=G.now();return}if(G.now()-e.t<20*36e5)return;const q=kosto();if(!q)return;Q.uusi(q.w,q.t,{go:'pelaaP:'+q.p.id,gt:'Ota paikka takaisin'});U.ilmo(q.w,q.t)},60e3);
Q.enn={lista,edessa,ohi,kosto,paras,KI,nimi};

// ---------- maailmat taustakuviksi: avautuvat, kun taso on saavutettu missä tahansa pelissä ----------
const MW=Q.MAA.L.map((w,i)=>['mw'+i,w.n]),kuvat={},T0=g.TAUSTAT.kuva,P0=g.TAUSTAT.pieni;Q.maaAuki=i=>!i||Object.values(H().pgw||{}).some(v=>v>i);
const piir=(i,W,Ho)=>{const c=document.createElement('canvas');c.width=W;c.height=Ho;const x=c.getContext('2d');x.scale(W/300,W/300);const o={x,W:300,H:Ho*300/W,w:i},gy=o.H*.77,M=Q.MAA;M.tausta(o,3.2,gy,40);M.maa(o,gy,40,3.2);if(G.S.set.fx!==0)M.ilma(o,3.2,0,12);return c.toDataURL('image/jpeg',.86)};
g.TAUSTAT.kuva=id=>/^mw\d$/.test(id)?kuvat[id]||=piir(+id[2],585,1266):T0(id);g.TAUSTAT.pieni=(id,cb)=>/^mw\d$/.test(id)?cb(kuvat['p'+id]||=piir(+id[2],180,300)):P0(id,cb);
MW.forEach(w=>Q.WP.push([w[0],w[1],0]));
const s=document.createElement('style');s.textContent=`.gpE{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 12px 0 5px;border-radius:22px;background:#00000038;color:#fff;font:700 15px Teksti}.gpE b{font:400 17px Kyltti;color:#ffe27a;margin-left:4px}.gpE .pav{width:34px;height:34px;flex:none}.gpE .ic{width:26px!important;height:26px!important;margin:0 4px}.gpO{text-align:left}.gpOa{display:flex;flex:none;padding-right:12px}.gpOa .pav{width:30px;height:30px;flex:none;margin-right:-12px}
.wlL{height:150px;border-radius:13px;background:#00000014;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font:700 14px Teksti;text-align:center;color:var(--pt)}.wlL small{font:700 12px Teksti;color:var(--ps)}.enR{min-height:60px}.enS{font:400 20px Kyltti;width:22px;text-align:center}.enP{font:400 22px Kyltti}.enR.mi{outline:3px solid #f7bd16;outline-offset:-3px}@media(max-height:700px){.gpE{min-height:40px}}`;document.head.appendChild(s);
})(window);
