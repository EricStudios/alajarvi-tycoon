// Äänet: musiikki (oma kappale joka alueelle), taustaäänet ja tehosteet WebAudiolla
(function(g){
const A=g.SND={},LS={};let ctx,mLp,aLp,oma=0,mBus,sBus,aBus,vBus,dry,wet,duck,sprite,meta,loops,cur=null,want=null,amb=null,wantAmb=null,ready=0,hidden=false,ever=0,gest=-1e4,ph=0,back=null,tArg=null,wd=0,mark=null,dc=null;
const bufs=new Map(),S=()=>g.GAME.S.set;
// purku erillisellä kontekstilla: puretut äänet säilyvät, vaikka soittokonteksti suljetaan
// lyhyet äänet voivat olla koottuina isompiin tiedostoihin (PAKIT: osoite -> [paketti, alku, pituus])
const pak=new Map(),hae=async(u,sig)=>{const q=g.PAKIT&&g.PAKIT[u];if(!q){const r=await fetch(u,sig?{signal:sig}:{});if(!r.ok)throw Error(u);return r.arrayBuffer()}const n=q[0];let h=pak.get(n);if(!h){h=fetch('audio/pak/'+n+'.mp3').then(r=>{if(!r.ok)throw Error(n);return r.arrayBuffer()});h.catch(()=>pak.delete(n));pak.set(n,h);if(pak.size>4)pak.delete(pak.keys().next().value)}return(await h).slice(q[1],q[1]+q[2])};A.haeAani=hae;
const dec=async u=>{const b=await hae(u);dc||=new(g.OfflineAudioContext||g.webkitOfflineAudioContext)(2,64,44100);return new Promise((ok,no)=>{const q=dc.decodeAudioData(b,ok,no);q&&q.catch&&q.catch(no)})};
// iPhone: 'ambient' soi muiden sovellusten rinnalla eikä tee peliäänestä mediasoitinta lukitusnäytölle tai Dynamic Islandiin
A.sess=off=>{try{if(navigator.audioSession)navigator.audioSession.type=!off&&S().sil?'playback':'ambient'}catch(e){}try{const m=navigator.mediaSession;if(m){m.metadata=null;m.playbackState='none'}}catch(e){}};
A.on=()=>!!ctx;
A.start=()=>{gest=performance.now();ever=1;if(hidden)return;if(!ctx||ctx.state==='closed')return build();const c=ctx,t=performance.now();
 if(c.state!=='running'){const q=c.resume();q&&q.catch(()=>{});mark=null;clearTimeout(wd);wd=setTimeout(()=>{if(ctx===c&&!hidden&&c.state!=='running')rebuild()},1500);return}
 // iPhonen vika: tila on "running", mutta kello seisoo ja ääntä ei kuulu
 if(mark&&t-mark.p>1500){const st=c.currentTime-mark.t<.05;mark={t:c.currentTime,p:t};if(st)rebuild()}else if(!mark)mark={t:c.currentTime,p:t}};
// yritys ilman sormea: jos selain ei anna soittaa, ensimmäinen kosketus käynnistää
A.boot=()=>{ever=1;if(!hidden&&!ctx)build()};
const kill=()=>{const c=ctx;if(!c)return;if(cur)back={n:cur.name,b:Math.max(0,c.currentTime-cur.t0)};ctx=A.ctx=null;cur=amb=null;mark=null;clearTimeout(wd);c.onstatechange=null;try{c.suspend().catch(()=>{})}catch(e){}try{c.close().catch(()=>{})}catch(e){}};
const rebuild=()=>{kill();build()};
const build=async()=>{const C=g.AudioContext||g.webkitAudioContext;if(!C)return;A.sess();ctx=new C({latencyHint:'interactive'});A.ctx=ctx;for(const k in last)delete last[k];const c0=ctx;const kick=()=>{if(ctx===c0&&!hidden&&c0.state!=='running'){const q=c0.resume();q&&q.catch(()=>{})}};kick();setTimeout(kick,260);c0.onstatechange=()=>{if(ctx===c0&&!hidden&&c0.state!=='running')setTimeout(kick,400)};
 const comp=ctx.createDynamicsCompressor();comp.threshold.value=-9;comp.ratio.value=5;comp.connect(ctx.destination);
 duck=ctx.createGain();duck.connect(comp);mBus=ctx.createGain();mLp=ctx.createBiquadFilter();aLp=ctx.createBiquadFilter();for(const f of[mLp,aLp]){f.type='lowpass';f.frequency.value=20000;f.Q.value=.4}mBus.connect(mLp);mLp.connect(duck);sBus=ctx.createGain();dry=ctx.createGain();wet=ctx.createGain();wet.gain.value=0;sBus.connect(dry);dry.connect(comp);{const h=ctx.createBiquadFilter(),l=ctx.createBiquadFilter(),b=ctx.createBiquadFilter();h.type='highpass';h.frequency.value=520;l.type='lowpass';l.frequency.value=3100;b.type='peaking';b.frequency.value=1700;b.gain.value=7;b.Q.value=1.1;sBus.connect(h);h.connect(l);l.connect(b);b.connect(wet);wet.connect(comp)}vBus=ctx.createGain();vBus.connect(comp);rG=ctx.createGain();rG.gain.value=0;rL=ctx.createBiquadFilter();rL.type='lowpass';rL.frequency.value=20000;rL.Q.value=.3;rL.connect(rG);rG.connect(comp);A.rIn=rL;aBus=ctx.createGain();aBus.connect(aLp);aLp.connect(comp);A.vol();if(held)A.hold(held);if(ph)A.phone(ph);if(rad)muk();
 if(ready){if(want)A.music(want,1);if(wantAmb)A.amb(wantAmb,1);if(tArg)A.tune(...tArg);if(A.onback)A.onback();if(A.rBack)A.rBack();return}if(A.rBack)setTimeout(()=>A.rBack(),60);if(A.ld)return;A.ld=1;
 try{[meta,loops]=await Promise.all(['audio/sfx/sfx.json','audio/music/loops.json'].map(u=>fetch(u).then(r=>r.json())));A.loops=loops;ready=1;if(want)A.music(want,1);if(wantAmb)A.amb(wantAmb,1);sprite=await dec('audio/sfx/sfx.mp3')}catch(e){A.ld=0;console.warn('Ääniä ei saatu ladattua',e&&e.message)}};
A.vol=()=>{if(!ctx)return;const s=S(),t=ctx.currentTime;mBus.gain.setTargetAtTime(s.mus*s.mus*.95,t,.05);sBus.gain.setTargetAtTime(s.sfx*s.sfx*1.1,t,.05);aBus.gain.setTargetAtTime(s.amb*s.amb*1.1*(taso()===0?0:ph?.4:held?.0:1),t,.2);vBus.gain.setTargetAtTime(Math.min(1.2,(s.voi??.9)*1.25),t,.05)};let held=0;
// puheraita (mainokset), musiikin pysäytys, puhelinsuodin, muminat ja puhelimen omat sävelet
// pelin musiikki väistää: puhelimessa se jää taustalle suodatettuna, ja kun sovelluksessa soi omaa ääntä, se mykistyy siksi aikaa
let hilj=0,hT=0,rad=0,rG=null,rL=null;let pD=0;const taso=()=>held===1||oma||seq||rad||ph&&hilj>performance.now()?0:(held||1)*(pD?.42:1);
// puhelimen omat äänet (puhe, videot, pidemmät tehosteet) hiljentävät musiikin kestonsa ajaksi
const hetki=s=>{if(!ph||!ctx)return;const e=performance.now()+s*1000;if(e<=hilj)return;hilj=e;muk();clearTimeout(hT);hT=setTimeout(muk,s*1000+60)};
const muk=()=>{if(!ctx||!duck)return;const t=ctx.currentTime,v=taso(),k=held===1?.08:v<(muk.v??1)?.14:.45;muk.v=v;duck.gain.cancelScheduledValues(t);duck.gain.setTargetAtTime(v,t,k);for(const f of[mLp,aLp]){f.frequency.cancelScheduledValues(t);f.frequency.setTargetAtTime(ph?640:20000,t,ph?.12:.3)}{const r=!rad||held===1||oma||seq||ph&&hilj>performance.now()?0:(A.rNak?1:(held||1)*(ph?.4:1)*(pD?.3:1));rG.gain.cancelScheduledValues(t);rG.gain.setTargetAtTime(r,t,r?.35:.06);rL.frequency.setTargetAtTime(ph&&!A.rNak?1100:20000,t,.15);A.rTaso=r}A.vol()};
// radio: oma väylä, joka hiljenee mainoksissa, puheluissa ja kun puhelimen sovellus soittaa omaansa
A.radOn=on=>{rad=on?1:0;muk()};A.radNak=on=>{A.rNak=on;muk()};
let d24=null;A.dec24=async(u,sig)=>{const b=await hae(u,sig);d24||=new(g.OfflineAudioContext||g.webkitOfflineAudioContext)(1,64,24000);return new Promise((ok,no)=>{const q=d24.decodeAudioData(b,ok,no);q&&q.catch&&q.catch(no)})};
// kyläläisten puhe: puretaan pätkä kerrallaan, ja musiikki väistää puheen ajaksi
const pB=new Map();A.puhBuf=async(k,ab)=>{let b=pB.get(k);if(b)return b;d24||=new(g.OfflineAudioContext||g.webkitOfflineAudioContext)(1,64,24000);b=await new Promise((ok,no)=>{const q=d24.decodeAudioData(ab,ok,no);q&&q.catch&&q.catch(no)});pB.set(k,b);if(pB.size>40)pB.delete(pB.keys().next().value);return b};
let pT=0;A.puhSoi=b=>{if(!ctx||hidden||ctx.state!=='running')return null;const s=ctx.createBufferSource();s.buffer=b;s.connect(ph?sBus:vBus);s.start();pD=1;muk();clearTimeout(pT);pT=setTimeout(()=>{pD=0;muk()},b.duration*1000+500);return{stop(){try{s.stop()}catch(e){}clearTimeout(pT);pT=setTimeout(()=>{pD=0;muk()},250)}}};
A.hold=on=>{held=on;muk()};A.oma=on=>{oma=on?1:0;muk()};A.taso=()=>({taso:taso(),ph,held,oma,seq:!!seq,g:duck&&duck.gain.value,f:mLp&&mLp.frequency.value});
const clips={};A.clipLoad=u=>ever?clips[u]||=dec(u).catch(e=>{delete clips[u];throw e}):Promise.reject(Error('ei ääntä'));
A.clip=async(u,off=0)=>{const b=await A.clipLoad(u);if(!ctx)throw Error('piilossa');const s=ctx.createBufferSource();s.buffer=b;s.connect(vBus);s.start(0,Math.max(0,off));hetki(b.duration-off+.4);return{d:b.duration-off,stop(){try{s.stop()}catch(e){}hilj=0;muk()}}};
A.phone=on=>{ph=on;if(!ctx)return;muk();const t=ctx.currentTime;dry.gain.setTargetAtTime(on?0:1,t,.03);wet.gain.setTargetAtTime(on?1.25:0,t,.03)};
const osc=(f,t,d,ty,v,to=sBus)=>{const o=ctx.createOscillator(),e=ctx.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+.008);e.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(e);e.connect(to);o.start(t);o.stop(t+d+.02);return o};
const mute=()=>ctx.state!=='running'&&performance.now()-gest>600;
A.blip=(f,v=.07)=>{if(!ctx||hidden||S().sfx<=0||mute())return;const t=ctx.currentTime,o=osc(f,t,.075,'triangle',v);o.frequency.exponentialRampToValueAtTime(f*.86,t+.07)};
A.beep=(f,d=.1,ty='square',v=.08,to)=>{if(!ctx||hidden||mute())return;hetki(Math.max(.9,d+.6));const t=ctx.currentTime,o=osc(f,t,d,ty,v);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d)};
let seq=null;const NT={C:0,D:2,E:4,F:5,G:7,A:9,B:11},fq=n=>{const m=n.match(/^([A-G])([#b]?)(\d)$/);return m?440*Math.pow(2,(NT[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(+m[3]+1)*12-69)/12):0};
// tune: [bpm, johtoääni, basso, aaltomuoto, luuppi]; askel on kahdeksasosa, '.' tauko ja '-' pidennys
A.tune=(T,loop=T[4]!==0)=>{A.tuneOff();if(typeof T[0]==='string')return soita(T);tArg=[T,loop];if(!ctx)return;const L=T[1].trim().split(/\s+/),B=(T[2]||'').trim().split(/\s+/),st=30/T[0],q=seq={i:0,at:ctx.currentTime+.06};muk();const go=()=>{if(seq!==q||!ctx)return;while(q.at<ctx.currentTime+.35){const k=q.i%L.length;if(!loop&&q.i>=L.length){seq=tArg=null;muk();return}const len=(a,k)=>{let n=1;while(a[(k+n)%a.length]==='-'&&n<8)n++;return n};if(L[k]&&fq(L[k]))osc(fq(L[k]),q.at,st*len(L,k)*1.05,T[3]||'square',.055);const b=B[q.i%B.length];if(b&&fq(b))osc(fq(b),q.at,st*len(B,q.i%B.length),'triangle',.13);q.i++;q.at+=st}setTimeout(go,90)};go()};A.tuneOff=()=>{const o=seq;seq=tArg=null;if(o){if(o.s)try{o.s.stop()}catch(e){}if(o.u)delete clips[o.u];muk()}};A.tuneOn=()=>seq?seq.id||true:false;
// puhelinpelien musiikki: nopeus seuraa pisteitä, tauko ja lopputulos hiljentävät
A.tuneRate=(r,a=.5)=>{const q=seq;if(!q||q.r===r)return;q.r=r;if(q.s&&ctx)q.s.playbackRate.setTargetAtTime(r,ctx.currentTime,a)};A.tuneVol=(k,a=.12)=>{const q=seq;if(!q)return;q.k=k;if(q.v&&ctx){q.v.gain.cancelScheduledValues(ctx.currentTime);q.v.gain.setTargetAtTime(q.p*k,ctx.currentTime,a)}};
// soittoääni: pitkä silmukka tiedostosta, alussa .15 s edeltävää ääntä saumaa varten
const soita=async T=>{const u='audio/soitto/'+T[1]+'.mp3',q=seq={id:T[1],u};tArg=[T];muk();try{const b=await A.clipLoad(u);if(seq!==q||!ctx)return;const s=q.s=ctx.createBufferSource(),v=ctx.createGain();s.buffer=b;s.loop=true;s.loopStart=.15;s.loopEnd=.15+T[3];q.v=v;q.p=(T[4]||.95)*(T[5]?S().mus>0?Math.min(1.35,.45+S().mus):0:1);v.gain.value=q.p*(q.k??1);s.playbackRate.value=q.r||1;s.connect(v);v.connect(sBus);s.start(0,.15)}catch(e){if(seq===q){seq=tArg=null;muk()}}};
A.ilmo=async(id,v=.75)=>{if(!ctx||hidden||S().sfx<=0||mute())return;try{const b=await A.clipLoad('audio/soitto/i_'+id+'.mp3');if(!ctx)return;const s=ctx.createBufferSource(),e=ctx.createGain();s.buffer=b;e.gain.value=v;s.connect(e);e.connect(sBus);s.start()}catch(e){}};
// piilossa: ääni suljetaan kokonaan, ettei puhelimeen jää soitinta päälle. Palatessa kaikki rakennetaan uudelleen samasta kohdasta.
A.hide=h=>{h=!!h;if(h===hidden)return;hidden=h;if(!ever)return;if(h){kill();A.sess(1);for(const k of[...bufs.keys()])if(k!=='m'+want&&k!=='a'+wantAmb)bufs.delete(k)}else build()};
addEventListener('pagehide',()=>A.hide(true));addEventListener('freeze',()=>A.hide(true));addEventListener('pageshow',()=>A.hide(document.hidden));
// iPhone avaa äänen vain sormen nostosta tai klikkauksesta
for(const e of['touchend','click','keydown'])document.addEventListener(e,()=>{if(ever)A.start()},{capture:true,passive:true});
// tehosteet
const last={};
A.play=(n,o={})=>{if(n==='coin')n=['coin1','coin2','coin3'][Math.random()*3|0];if(!ctx||!sprite||S().sfx<=0||hidden||mute())return;const m=meta.sfx[n];if(!m)return;const t=ctx.currentTime;if(last[n]&&t-last[n]<(o.gap??.045))return;last[n]=t;const b=ctx.createBufferSource();b.buffer=sprite;b.playbackRate.value=(o.rate||1)*(o.vary===0?1:1+(Math.random()-.5)*.08);const v=ctx.createGain();v.gain.value=o.v??.8;b.connect(v);let end=v;if(o.pan&&ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.value=o.pan;v.connect(p);end=p}end.connect(sBus);b.start(t+(o.at||0),m[0],m[1]+.04);if(ph&&m[1]>.75)hetki((o.at||0)+m[1]+.25)};
A.coin=()=>A.play(['coin1','coin2','coin3'][Math.random()*3|0],{v:.35,gap:.07,rate:.95+Math.random()*.2});
A.duck=(v,s)=>{if(!ctx)return;const t=ctx.currentTime,b=taso();if(b<v)return;duck.gain.cancelScheduledValues(t);duck.gain.setTargetAtTime(v,t,.06);duck.gain.setTargetAtTime(b,t+s,.4)};
// luupit: tiedostossa .1 s alkunostoa, saumakohta näytteen tarkkuudella
const loop=async(kind,name,url,L)=>{const k=kind+name;if(!bufs.has(k)){bufs.set(k,dec(url).catch(e=>{bufs.delete(k);throw e}));const ks=[...bufs.keys()].filter(x=>x.startsWith(kind));if(ks.length>2)bufs.delete(ks[0])}const c=ctx,b=await bufs.get(k);if(!ctx||ctx!==c)throw 0;const s=ctx.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=.1;s.loopEnd=Math.min(.1+L,b.duration);const v=ctx.createGain();v.gain.value=0;s.connect(v);return{s,v,name,L}};
const stop=(x,f)=>{if(!x||!ctx)return;const t=ctx.currentTime;x.v.gain.cancelScheduledValues(t);x.v.gain.setTargetAtTime(0,t,f/3);x.s.stop(t+f*1.6)};
A.now=()=>want;
A.music=async(name,force)=>{if(want===name&&!force)return;want=name;if(!ready)return;if(cur&&cur.name===name)return;try{const x=await loop('m',name,'audio/music/'+name+'.mp3',loops[name]);if(want!==name||cur&&cur.name===name)return;stop(cur,.9);cur=x;x.v.connect(mBus);const T=ctx.currentTime+.05,o=back&&back.n===name?back.b:0;back=null;x.t0=T-o;x.s.start(T,.1+o%x.L);x.v.gain.setTargetAtTime(1,T,.25)}catch(e){if(e)console.warn('Musiikki ei lataudu',name)}};
A.restart=async name=>{want=back=null;if(cur){stop(cur,.3);cur=null}await A.music(name)};
A.beat=()=>cur&&ctx?ctx.currentTime-cur.t0:back?back.b:0;A.playing=()=>cur?cur.name:back?back.n:null;
A.amb=async(name,force)=>{if(wantAmb===name&&!force)return;wantAmb=name;if(!ready)return;if(amb&&amb.name===name)return;if(!name){stop(amb,1.5);amb=null;return}try{const x=await loop('a',name,'audio/sfx/amb_'+name+'.mp3',meta.amb[name]);if(wantAmb!==name||amb&&amb.name===name)return;stop(amb,1.5);amb=x;x.v.connect(aBus);x.s.start(ctx.currentTime,.1);x.v.gain.setTargetAtTime(1,ctx.currentTime,.6)}catch(e){}};
A.vib=p=>{try{S().vib&&navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
// aluekohtainen maisema
A.scene={saukonkyla:'metsa',kurejoki:'metsa',keskusta:'kaupunki',hoisko:'metsa',lehtimaki:'tuuli',kivijarvi:'jarvi',alavus:'kaupunki',seinajoki:'vaki'};
// rakennuksen oma ääni napautettaessa
A.biz={munkki:'sizzle',sali:'tambourine',mansikka:'pluck',korjaamo:'wrench',traktori:'engine',saha1:'saw',tupa:'drink',puutarha:'pluck',mehu:'drink',grilli:'sizzle',alakyla:'pencil',talli:'horse',jami:'pencil',saha2:'saw',tori:'bell',albert:'cook',pysakki:'drum',alareksi:'camera',kitro:'bat',koulukeskus:'bell',nelimarkka:'pencil',aalto:'page',kapy:'door',portti:'engine',tulivuori:'boing',lava:'tambourine',elain:'goat',clt:'hammer',alu:'metal',lgrilli:'sizzle',valkea:'whoosh',suokon:'soft',taimela:'bell',opisto:'pluck',hirsi:'chop',energia:'zap',paatti:'splash',kukko:'rooster',muikku:'splash',linnan:'cheer',vietsaari:'owl',tainio:'page',hannunkivi:'gull',nalle:'eat',harri:'pencil',kentta:'plane',tivoli:'whoosh2',tahti:'bell',onnela:'door',tuuri:'cash',tango:'trumpet',provinssi:'drum',stadion:'cheer',duudson:'crash',ideapark:'chips',areena:'cheer',risti:'bong'};
})(globalThis);
