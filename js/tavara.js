// Kylien omat kolikot ja Reppu: kaikki tavarat samassa paikassa ruutuina
(function(g){
const D=g.DATA,G=g.GAME,U=g.UI,{A,P,V,E,W,ic,ava,esc,btn}=U,SND=g.SND,F=G.fmt,$=s=>document.querySelector(s),S=()=>G.S,C=()=>G.CR,X=()=>G.S.x,kpl=n=>Math.floor(n).toLocaleString('fi-FI');
g.ICONS.reppu='<path fill="#7a4526" d="M11 5a5 5 0 0 1 10 0v3h-2.6V5.2a2.4 2.4 0 0 0-4.8 0V8H11z"/><path fill="#c8262c" d="M5 14a8 8 0 0 1 8-8h6a8 8 0 0 1 8 8v13a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"/><path fill="#e0473f" d="M7.5 14A5.7 5.7 0 0 1 13 8.3h6a5.7 5.7 0 0 1 5.5 5.7v1.5h-17z"/><path fill="#f7bd16" d="M8.5 19.5h15a1.5 1.5 0 0 1 1.5 1.5v5.500a1.500 1.500 0 0 1-1.500 1.500h-15a1.500 1.500 0 0 1-1.500-1.500V21a1.500 1.500 0 0 1 1.500-1.500z"/><path fill="#1f2a33" d="M14.300 18.500h3.400v5h-3.400z"/><path fill="#fff" d="M15.200 20.300h1.600v2h-1.600z"/><path fill="#8c1a1f" d="M3 18.500h2.200V27H4a1 1 0 0 1-1-1zM26.800 18.500H29V26a1 1 0 0 1-1 1h-1.200z"/>';
// ---------- kylän kolikko: oma väri ja oma merkki ----------
const GE=['Saukonkylän','Kurejoen','Keskustan','Hoiskon','Lehtimäen','Kivijärven','Alavuden','Seinäjoen'],IN=['Saukonkylässä','Kurejoella','keskustassa','Hoiskossa','Lehtimäellä','Kivijärvellä','Alavudella','Seinäjoella'];
const kol=U.kol=(r,s=20)=>`<i class="kol" style="--kc:${D.reg[r].c};--ks:${s}px" aria-hidden="true">${ic(D.reg[r].pi,Math.round(s*.7))}</i>`;U.rahaN=r=>GE[r]+' raha';
U.kolP=(r,s)=>S().reg>1?kol(r,s):'';
// saapuminen: yläpalkin kolikko kääntyy ja kertoo hetken, missä raha käy
const hk=()=>{const e=$('#cash .kol');if(e&&S().reg>1&&e.dataset.kr!=S().cur){const d=document.createElement('div');d.innerHTML=kol(S().cur,26);const n=d.firstChild;n.dataset.kr=S().cur;e.replaceWith(n);return n}return e};
U.kolH=()=>{const d=kol(S().cur,26);return S().reg>1?d.replace('<i ',`<i data-kr="${S().cur}" `):''};
const t0=U.travel;U.travel=async i=>{const o=S().cur;await t0(i);const e=hk();if(S().cur!==o&&S().reg>1&&e){e.classList.add('kaa');SND.play('coin2',{v:.5});kerr(S().cur)}};
let kT=0;const kerr=r=>{$('#ktg')?.remove();clearTimeout(kT);const c=$('#cash'),e=document.createElement('em');if(!c)return;e.id='ktg';e.textContent='käy vain '+IN[r];c.append(e);c.classList.add('ker');kT=setTimeout(()=>{c.classList.remove('ker');e.classList.add('pois');setTimeout(()=>e.remove(),300)},4200)};
G.on('region',()=>U.dirty());
// raha ei riitä täällä, vaikka toisessa kylässä olisi: kerrotaan syy
let pT=0;U.puute=b=>{const q=(b.dataset.a||'').split(':'),z=D.bi[q[1]];if(!z||S().reg<2)return;const h=q[0]==='buy'?G.cost(z,U.nOf(z)):q[0]==='hae'?G.hakuHinta(z):q[0]==='up'&&G.upNext(z)?G.upCost(G.upNext(z)):0;if(!(h>0)||!isFinite(h)||G.rah(z)>=h||Date.now()-pT<25e3)return;const m=S().kas.findIndex((v,i)=>i<S().reg&&i!==z.r&&v>=h);if(m<0)return;pT=Date.now();U.toast('coin',GE[z.r]+' raha ei riitä',`${GE[m]} raha ei käy ${IN[z.r]}.`)};
const kassat=()=>D.reg.slice(0,S().reg).map(r=>`<button class="omi row kasr ${r.i===S().cur?'nyt':''}" data-a="${r.i===S().cur?'nop':'trav:'+r.i}">${kol(r.i,34)}<span class="g"><b>${GE[r.i]} raha</b><small>käy vain ${IN[r.i]}</small></span><b>${V(()=>F(S().kas[r.i])+' €')}</b></button>`).join('');U.kassat=kassat;
// ---------- Reppu ----------
G.UN.reppu=['Reppu','reppu',3];
const TA=()=>{const c=C(),o=[],p=(id,i,n,k,t,m,b)=>o.push({id,i,n,k,t,m,b});
 p('muikku','tropical-fish','Kultamuikut',c.m,'Hyppäävät odotuksen yli ja avaavat arkkuja. Käyvät joka kylässä.','Tasoista, remonteista, tehtävistä ja huippuhetkistä',['Käytä','muikut']);
 p('kahvi','hot-beverage','Kahvi',S().kahvi,'Kouluttaa työntekijöitä ja palkkaa johtajia. Käy joka kylässä.','Tehtävistä, visoista ja kyläläisiltä',null);
 G.WP.forEach((w,i)=>p('w'+i,w[2],w[0],c.w[i],`Antaa ${w[1]<60?w[1]+' minuutin':w[1]/60+' tunnin'} tuotot heti joka kylässä.`,'Arkuista ja kultatiskiltä',['Käytä','warp:'+i]));
 G.AR.forEach((a,k)=>p('a'+k,k,a[0],c.ark[k],`${a[2]} esinettä. ${k?'Yksi on aina työntekijä.':'Sisältö arvotaan.'}`,['Kaupasta ilmaiseksi','Remonteista','Remonteista ja juhlista','Kaupasta'][k],['Avaa','arkku:'+k]));
 p('pussi','ticket','Tarrapussit',S().packs,'Neljä keräilykorttia. Uusi kortti nostaa tuloja pysyvästi.','Hankkeista, visoista ja kolmen tähden peleistä',['Avaa','pack']);
 p('taso','star','Tasokortit',G.ilo().k||0,'Valitse yksi kolmesta palkinnosta.','Joka tasolta',['Valitse','kortit']);
 p('pyora','repeat-button','Pyöräytykset',X().wheel.sp+(G.spinFree()?1:0),'Yksi pyöräytys onnenpyörässä.','Päivän tehtävistä ja joka viidenneltä tasolta',['Pyöräytä','wheel']);
 p('putki','calendar','Putkensuoja',X().cal.fr||0,'Säästää päiväputken, jos yksi päivä jää väliin. Toimii itsestään.','Päiväkalenterista',null);
 const lp=G.lip&&G.lip().cur;p('lippu','ticket','Lippu',lp&&lp.ok?1:0,lp&&lp.ok?'Lippusi seuraavaan tapahtumaan.':'Pääset tapahtumaan sisään.','Lipunmyynnistä, vihjeet People Bookissa',['Katso','liput']);
 return o};
const LUK={pussi:'album',pyora:'wheel',lippu:'phone',taso:'day',a0:'shop',a1:'shop',a2:'shop',a3:'shop'};
const kuva=(q,s)=>typeof q.i==='number'?U.arkS(q.i,s):ic(q.i,s),nak=q=>q.k>0||!LUK[q.id]||U.un(LUK[q.id]);
A.tav=id=>U.modal(()=>{const q=TA().find(q=>q.id===id);if(!q)return'';return`<h2>${q.n}</h2><div class="tvk">${kuva(q,86)}<b>${V(()=>kpl((TA().find(z=>z.id===id)||q).k))}</b></div><p class="c">${q.t}</p><div class="omi btw"><span>Mistä saa</span><b class="r" style="max-width:62%">${q.m}</b></div>${q.b?`<button class="b big g mt" data-a="tavK:${q.b[1]}" ${E(()=>(TA().find(z=>z.id===id)||q).k>0)}>${q.b[0]}</button>`:''}`});
A.tavK=(...a)=>{U.moClose();const k=a[0];if(A[k])A[k](...a.slice(1),null)};
P.reppu={t:'Reppu',ic:'reppu',sig:()=>TA().map(q=>q.k>0?Math.min(q.k,99):0).join()+C().b.length+S().cur+G.AK.map(a=>G.sup(a).p+'.'+G.sup(a).l).join(),r:()=>{const L=TA().filter(nak),on=L.filter(q=>q.k>0),ei=L.filter(q=>!(q.k>0)),ru=(q,o)=>`<button class="tvr ${o?'':'tyj'} ${o&&q.b&&!['muikku'].includes(q.id)?'val':''}" data-a="tav:${q.id}">${kuva(q,46)}<i class="tvn">${V(()=>{const z=TA().find(z=>z.id===q.id);return z?kpl(z.k):''})}</i><span>${q.n}</span></button>`,al=G.AK.filter(a=>G.ALA[a].b.some(b=>D.bi[b].r<S().reg)&&(G.sup(a).p||G.sup(a).l));
 return`<h3 class="gh mb">Tavarat</h3><div class="tvg">${on.map(q=>ru(q,1)).join('')}</div><h3 class="gh mb">Raha</h3><div class="card kasl">${kassat()}</div>${C().b.length?`<button class="card row od" data-a="open:lead:mgr">${ic('busts-in-silhouette',34)}<span class="g"><b>Työntekijöitä varalla</b><small>Vaihda töihin tai myy</small></span><b>${C().b.length}</b></button>`:''}${al.length?`<h3 class="gh mb">Leimat</h3><div class="tvg">${al.map(a=>{const s=G.sup(a),n=G.SN[s.l];return`<button class="tvr ${G.supOk(a)?'val':''}" data-a="open:more:sup">${ic(G.ALA[a].ic,40)}<i class="tvn">${n?s.p+'/'+n:'täysi'}</i><span>${G.ALA[a].p}</span></button>`}).join('')}</div>`:''}${ei.length?`<h3 class="gh mb">Ei juuri nyt</h3><div class="tvg">${ei.map(q=>ru(q,0)).join('')}</div>`:''}`}};
U.reppuN=()=>TA().some(q=>q.k>0&&/^(a\d|pussi|taso)$/.test(q.id)&&(!LUK[q.id]||U.un(LUK[q.id])));
// rahaikkunaan kaikkien kylien kassat
const r0=A.raha;A.raha=()=>{r0();const m=$('#modal .mo h2');if(m&&S().reg>1&&!$('#modal .kasl')){const d=document.createElement('div');d.className='kasl mb';U.render(d,kassat);(m.nextElementSibling||m).after(d)}};
const st=document.createElement('style');st.textContent=`.kol{display:inline-grid;place-items:center;width:var(--ks);height:var(--ks);border-radius:50%;background:var(--kc);box-shadow:inset 0 0 0 calc(var(--ks)*.085) #ffd75e,inset 0 0 0 calc(var(--ks)*.13) #0003,0 1px 0 #0006;flex:none;vertical-align:-.22em;font-style:normal;--ik:#fff;--im:#fff;--tr:none}.kol .ic{width:calc(var(--ks)*.64)!important;height:calc(var(--ks)*.64)!important;margin:0!important;display:block}
#cash .kol{align-self:center;margin-right:7px;vertical-align:0}#cash .kol.kaa{animation:kaa .75s cubic-bezier(.3,1.3,.5,1)}@keyframes kaa{0%{transform:rotateY(540deg) scale(.6)}60%{transform:rotateY(60deg) scale(1.25)}}
.b small .kol,.hn .kol{margin-left:4px;vertical-align:-3px}
#cash{position:relative}#cash small{transition:opacity .25s}#cash.ker small{opacity:0}#ktg{position:absolute;right:0;bottom:4px;font:600 15px/1 Teksti;font-style:normal;color:#ffe27a;animation:ktg .35s .2s backwards}#ktg.pois{opacity:0;transition:.28s}@keyframes ktg{0%{transform:translateX(14px);opacity:0}}
.kasr{width:100%;text-align:left;gap:10px}.kasr .g b{display:block;text-align:left}.kasr small{display:block;color:#58646b}.kasr.nyt{background:#fff3c4;border-radius:7px}
.tvg{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-bottom:12px}.tvr{position:relative;background:#fff;border-radius:9px;box-shadow:0 2px 0 #00000047;padding:9px 3px 6px;display:flex;flex-direction:column;align-items:center;gap:5px;min-height:98px;color:var(--ink);--ik:#1f2a33;--tr:none}.tvr>.ic,.tvr>.arks{width:44px;height:44px}.tvr span{font:600 min(13px,3.45vw)/1.1 Teksti;text-align:center;margin:auto 0;max-width:100%}.tvn{font:400 18px/1 Kyltti;font-style:normal;color:#1f2a33}.tvr.val{box-shadow:inset 0 0 0 2.500px #1f7a4a,0 2px 0 #00000047}.tvr.tyj{background:#ffffff80}.tvr.tyj>.ic,.tvr.tyj>.arks{filter:grayscale(1);opacity:.45}.tvr.tyj .tvn{color:#7c898e}
.tvk{display:flex;align-items:center;justify-content:center;gap:16px;margin:4px 0 8px}.tvk b{font:400 44px/1 Kyltti}`;document.head.append(st);
})(globalThis);
