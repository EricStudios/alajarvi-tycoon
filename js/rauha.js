// Kartan rauha: harvemmin löytöjä ja asiaa, mutta ne ovat näkyvissä ja arvokkaampia. Tehtävä saa aina tarvitsemansa.
(function(g){
const G=g.GAME,U=g.UI,M=g.MAP,D=g.DATA,S=()=>G.S,X=()=>G.S.x,R=Math.random;
// mitä juuri nyt menossa oleva tehtävä tarvitsee kartalta
const LAJ={pops:'tav',talk:'meet',suos:'meet',rumor:'huhu',rumN:'huhu',word:'murre',wordN:'murre',polN:'poliisi',pol:'poliisi',kauN:'kauppa',kauOk:'kauppa'};
const NI={meet:['Juttutuokio','speech-balloon'],huhu:['Huhu','speech-balloon'],murre:['Murremummo','speech-balloon'],poliisi:['Poliisikeikka','police-car'],kauppa:['Kauppias','money-bag']};
const kay=k=>k==='tav'||k==='meet'||k==='huhu'||G.auki(k==='kauppa'?'kaup':'local');
const tarve=U.tarve=()=>{const q=G.quest();if(q&&!G.questOk()&&LAJ[q.m]&&kay(LAJ[q.m]))return LAJ[q.m];return null};
const paiva=()=>{if(tarve())return[];const k=G.kelNyt&&G.kelNyt(),o=k&&LAJ[k.q[2]]&&kay(LAJ[k.q[2]])?[LAJ[k.q[2]]]:[];return U.un('day')&&S().daily?o.concat(S().daily.t.filter(t=>!t.ok&&G.dailyP(t)<t.n&&LAJ[t.k]&&kay(LAJ[t.k])).map(t=>LAJ[t.k])):o};
// kellotehtävän Näytä-nappi: etsii tai tuo oikean löydön kartalle
U.haeKartalta=m=>{const l=LAJ[m]||'tav',e0=()=>M.evs.find(e=>e.p&&e.p[0]!=='hak'&&!e.gold&&(l==='tav'?!NI[e.p[0]]:e.p[0]===l));let e=e0();if(!e){if(esineet()>=2){const v=M.evs.find(e=>e.p&&e.p[0]!=='hak'&&!e.gold);v&&M.evDel(v)}M.event(tee(l));e=e0()}if(e)e.t=Math.min(e.t,1);return e}
const esineet=()=>M.evs.filter(e=>e.p&&e.p[0]!=='hak'&&!e.gold).length;
// väli seuraavaan: tehtävä kesken 13–22 s, päivän tehtävä 55–95 s, muuten 65–125 s
U.evVali=()=>{const t=tarve(),v=t?13+R()*9:paiva().length?55+R()*40:65+R()*60;return v/G.M().event/(G.hyped()&&!t?1.6:1)};
const tee=k=>k==='tav'?U.loytoNyt():U.kylalainen(k);
addEventListener('load',()=>{const sp=U.special;
 U.special=()=>{const t=tarve();if(t)return tee(t);const p=paiva();if(p.length&&R()<.5)return tee(G.pick(p));return R()<.42?sp():null};
 // enintään kaksi yhtä aikaa. Kun tehtävä odottaa juttelijaa, väärä löytö väistyy
 U.spawn=n=>{const t=tarve();for(let i=0;i<n;i++){if(n===1&&esineet()>=2){const v=t&&M.evs.find(e=>e.p&&e.p[0]!=='hak'&&!e.gold&&(t==='tav'?NI[e.p[0]]:e.p[0]!==t));if(!v)return;M.evDel(v)}M.event(U.special()||tee('tav'))}};
});
// tapahtuma alkaa pian, jos tehtävä tarvitsee sellaisen
setInterval(()=>{if(!U.started||!S())return;const q=G.quest(),e=X().ev;if(q&&!G.questOk()&&(q.m==='evj'||q.m==='evN')&&!e.cur&&e.next>G.now()+45e3)e.next=G.now()+45e3},5000);
})(globalThis);
