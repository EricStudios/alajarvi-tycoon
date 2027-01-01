// Punaiset merkit: merkki tarkoittaa uutta, ja se lähtee, kun sivun on katsonut. Yksikään merkki ei saa jäädä palamaan.
(function(g){
const D=g.DATA,G=g.GAME,U=g.UI,{A}=U,N=g.PHN.N,S=()=>G.S,X=()=>G.S.x,$=s=>document.querySelector(s);
const nahty=()=>X().nah||={},om=id=>S().biz[id]||{},bz=f=>D.biz.filter(z=>om(z.id).n&&f(z,om(z.id)));
// ryhmä: [avaimet, joista juuri nyt voisi kertoa, onko katsottu avain yhä sama asia]. Avain unohdetaan, kun asia on hoidettu
const RY={
 joh:[()=>U.un('lead')?D.lead.filter(l=>G.leadOpen(l)&&!S().lead[l.id]&&S().kahvi>=G.leadCost(l)).map(l=>l.id):[],k=>!S().lead[k]],
 hae:[()=>bz((z,b)=>!b.ml&&G.rah(z)>=G.hakuHinta(z)).map(z=>z.id),k=>om(k).n&&!om(k).ml],
 par:[()=>bz((z,b)=>{const u=G.bizOpen(z)&&G.upNext(z);return u&&b.n>=u.lv&&G.rah(z)>=G.upCost(u)}).map(z=>z.id+':'+(om(z.id).up||0)),k=>{const[i,u]=k.split(':');return om(i).n&&(om(i).up||0)===+u}],
 ura:[()=>G.uraOk()?[G.uraNext().n]:[]],
 vaa:[()=>G.voteGain()>Math.max(8,S().votesTot*.5)?['k'+S().term]:[],k=>k==='k'+S().term],
 sin:[()=>G.siMk()],
 tur:[()=>G.tuMk()],
 rep:[()=>U.reppuMk()],
 hy:[()=>G.hyReady()?['h'+X().hy.n]:[]],lis:[()=>U.moreL()],
 od:[()=>U.odL().map(o=>o[2]+'|'+o[1])]};
const PAGE={team:['joh'],mgr:['hae'],ura:['ura'],elect:['vaa'],sini:['sin'],turva:['tur'],reppu:['rep'],biz:['par'],more:['lis']};
const nyt=r=>RY[r][0]();
U.mkN=(r,f)=>{const s=nahty()[r]||{};return nyt(r).filter(k=>!s[k]&&(!f||f(k))).length};
// kun sivu on auki, sen asiat on nähty. Kortissa lukee vielä "Uusi", kunnes sivulta lähtee
let tuore={},tk='';U.mkT=(r,k)=>!!(tuore[r]&&tuore[r][k]);
const merkkaa=(r,f)=>{let n=0;const s=nahty()[r]||={};for(const k of nyt(r))if(!s[k]&&(!f||f(k))){s[k]=1;(tuore[r]||={})[k]=1;n++}return n};
U.mkK=()=>{if(!G.S||!X())return 0;const t=U.tab&&U.sub[U.tab],h=nahty();let n=0;if(t!==tk){tk=t;tuore={}}
 for(const r in RY){const s=h[r];if(!s)continue;const a=RY[r][1]?null:nyt(r);for(const k in s)if(a?!a.includes(k):!RY[r][1](k))delete s[k]}
 if(t)for(const r of PAGE[t]||[])n+=merkkaa(r,r==='par'?k=>D.bi[k.split(':')[0]].r===U.bizKy():null);if(t&&t!=='more')merkkaa('lis',k=>k===t);
 if(!t)merkkaa('hy');
 // puhelin: piste syttyy vain, jos jotain on tullut edellisen avaamisen jälkeen
 const p=h.ph||={},on=U.phOn&&U.phOn();for(const k in N){const c=N[k]()||0;if(on||c<(p[k]||0))p[k]=c}
 return n};
const posti=()=>{const p=nahty().ph||{};return['sm','ca','em','ka'].reduce((s,k)=>s+(g.PHN.auki(k)?Math.max(0,N[k]()-(p[k]||0)):0),0)},piste=()=>{const p=nahty().ph||{};return Object.keys(N).some(k=>g.PHN.auki(k)&&N[k]()>(p[k]||0))};
U.mkS=s=>s==='team'?U.mkN('joh'):s==='mgr'?U.mkN('hae'):0;U.mkB=r=>U.mkN('par',k=>D.bi[k.split(':')[0]].r===r);
U.mkH=(n,c='mkp')=>n?`<span class="${c}">${n>9?'9+':n}</span>`:'';
const b0=U.badge;U.badge=t=>t==='lead'?U.mkN('joh')+U.mkN('hae'):t==='biz'?U.mkN('par')+(U.un('vaki')?0:U.mkN('hae')):t==='phone'?(U.un('phone')?posti()||(piste()?'•':0):0):t==='more'?U.mkN('lis'):t==='map'?U.tab&&U.mkN('hy')?'!':0:b0(t);
const o0=U.open;U.open=(...a)=>{const r=o0(...a);if(U.mkK()&&U.sub[U.tab]==='team')U.draw();U.nav();return r};
const c0=U.close;U.close=(...a)=>{const r=c0(...a);tuore={};tk='';return r};
const f0=A.fr;A.fr=r=>{f0(r);U.mkK();U.nav()};
// postilaatikon numero: uudet asiat edellisen katsomisen jälkeen. Laatikko itse jää, niin kauan kuin siellä on jotain
const q0=A.odota;A.odota=(...a)=>{merkkaa('od');U.dirty();return q0(...a)};
})(globalThis);
