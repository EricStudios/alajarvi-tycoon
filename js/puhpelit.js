// Puhelimen kahdeksan peliä: yhteinen runko (tauko, tähdet, ennätys, oma musiikki, hiukkaset) ja pelit
(function(g){
const G=g.GAME,U=g.UI,Q=g.PHN,{V,ic}=U,SND=g.SND,R=Math.random,{K,PG,H,scr,GAMES:P2,RING}=Q,INK='#18222a',$=s=>document.querySelector(s),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
// tune: [kappaleen nimi, tiedosto, taso, silmukan pituus, voimakkuus, 1 = seuraa musiikin säädintä]. Kappaleet: tools/make_pelimusa.py
const mu=(n,f,l)=>[n,f,0,l,.62,1];
PG.list.push(
{id:'mato',n:'Muikkumato',ic:'tropical-fish',c:['#7da050','#4c6b34'],help:'Pyyhkäise suunta. Kultamuikku antaa 5, jos ehdit. Varo häntää ja kiviä.',st:[8,18,34],tune:mu('Madon polkka','p_mato',30.4762)},
{id:'kukko',n:'Kukkolento',ic:'rooster',c:['#7fd8f0','#2f9fc2'],help:'Napauta, niin kukko räpyttelee. Väistä siilot, nappaa munkit.',st:[8,20,40],tune:mu('Kukon nousu','p_kukko',27.8261)},
{id:'torni',n:'Munkkitorni',ic:'doughnut',c:['#ff9ec0','#c44b53'],help:'Napauta, kun munkki on kohdalla. Tarkka osuma antaa 2, kolme tarkkaa leventää munkkia.',st:[8,20,38],tune:mu('Tornin valssi','p_torni',29.0909)},
{id:'hirvi',n:'Hirvihyppy',ic:'moose',c:['#ffcf7a','#c8703a'],help:'Napauta ja hyppää. Pidempi painallus, pidempi loikka. Mustikka antaa 10.',st:[300,700,1400],tune:mu('Hirvi vauhdissa','p_hirvi',22.8572)},
{id:'pari',n:'Pullapari',ic:'croissant',c:['#ffe08a','#d98a2c'],help:'Etsi parit ennen kuin aika loppuu. Jokainen pari antaa lisää aikaa.',st:[120,300,560],tune:mu('Mummon pöytä','p_pari',31.3044)},
{id:'koira',n:'Koiraspotti',ic:'dog-face',c:['#9ae08a','#3f9a5a'],help:'Rapsuta koirat, älä kissaa. Viisi putkeen kasvattaa pisteitä. Kultakoira antaa lisää aikaa.',st:[20,45,75],tune:mu('Rapsutusrokki','p_koira',34.2857)},
{id:'pigs',n:'Angry Pigs',ic:'pig-nose',c:['#7cc0d8','#2f7f9c'],help:'Vedä ja päästä irti. Jokainen possu osaa jotain, kun napautat lennossa.',st:[80,220,450],tune:mu('Possumarssi','p_pigs',30.4762)},
{id:'pulla',n:'Pulla 2048',ic:'cookie',c:['#f0cf8a','#a5643a'],help:'Pyyhkäise. Kaksi samanlaista yhdistyy paremmaksi leivonnaiseksi. Yhden siirron saa perua.',st:[300,1200,3500],tune:mu('Taikinan keinu','p_pulla',32.5424)});
// kolme tähteä avaa pelin musiikin soittoääneksi: [nimi, tiedosto, taso, pituus, voimakkuus, peli]
PG.list.forEach(p=>RING.push([p.tune[0],p.tune[1],0,p.tune[3],.95,p.id]));
const peli=id=>PG.list.find(p=>p.id===id);

// ---------- palkinnot ja päivän peli ----------
G.pgLeft=id=>Math.max(0,((H().pcd[id]||0)-G.now())/1000);
PG.paiva=()=>{const L=PG.list.filter(p=>Q.inst(p.id)),d=new Date(G.now()),n=d.getFullYear()*372+d.getMonth()*31+d.getDate(),h=H();if(L.length<2)return null;if(!h.pvp||h.pvp[0]!==n)h.pvp=[n,L[n*5%L.length].id,0];return{id:h.pvp[1],ok:!h.pvp[2]}};
G.pgDone=(id,s)=>{const p=peli(id),h=H(),st=p.st.filter(q=>s>=q).length,rec=s>(h.hi[id]||0),musa=st===3&&(h.pg[id]||0)<3;if(rec)h.hi[id]=s;h.pg[id]=Math.max(h.pg[id]||0,st);G.inc('pg');const pv=PG.paiva(),x2=!!(st&&pv&&pv.id===id&&pv.ok),full=x2||G.pgLeft(id)<=0;if(x2)h.pvp[2]=1;if(st&&full)h.pcd[id]=G.now()+180e3;const k=x2?2:1,r=st?G.give(full?{k:(st*2-1)*k,m:st*.7*k}:{k:1,m:.1}):{};return{st,rec,full,r,x2,musa}};

// ---------- näkymät ----------
let cur=null;const mute=()=>H().pgm?0:1,uusi=p=>`<div class="gmi" style="background:${p.c[1]}">`;
K.game=id=>{const p=peli(id);Q.stopGame();Q.peliOn();SND.play('open',{v:.5});SND.tune(p.tune);SND.tuneVol(mute()*.8);const b=H().pg[id]||0,pv=PG.paiva();
 scr('app gm',()=>uusi(p)+`${ic(p.ic,104)}<h2>${p.n}</h2><p>${p.help}</p><p>${[1,2,3].map(i=>`<span class="${b>=i?'':'eiv'}">${U.stars(i,3)} ${p.st[i-1]}</span>`).join('')}</p>${H().hi[id]?`<b>Ennätys ${G.fmt(H().hi[id])}</b>`:''}<small>${V(()=>{const d=PG.paiva();return d&&d.id===id&&d.ok?'Päivän peli, palkinto tuplana':G.pgLeft(id)>0?'Täysi palkinto '+G.clock(G.pgLeft(id)):'Täysi palkinto valmiina'})}</small><button class="pbb big" data-ph="run:${id}">Pelaa</button><button class="prp" data-ph="home">Kotinäyttöön</button>${pv&&pv.ok&&pv.id!==id?`<button class="gvih" data-ph="game:${pv.id}">${ic(peli(pv.id).ic,22)}Päivän peli on ${peli(pv.id).n}</button>`:''}</div>`)};
const over=(id,s)=>{const p=peli(id),q=G.pgDone(id,s),nx=p.st.find(v=>v>s);cur=null;Q.peliOn(null);SND.play(q.st===3?'win2':q.st?'win':'laugh',{v:.7});SND.tuneRate(1);SND.tuneVol(mute()*.45);
 const m=scr('app gm',()=>uusi(p)+`<h2>${q.st===3?'Loistava!':q.st?'Hyvä peli!':'Uusi yritys?'}</h2><div class="bgs gpS">${U.stars(q.st,3)}</div><h2 class="gpN">${G.fmt(s)}</h2><b>${q.rec?'Uusi ennätys!':'Ennätys '+G.fmt(H().hi[id]||0)}</b>${nx?`<small>Seuraava tähti: vielä ${G.fmt(nx-s)}</small>`:''}${q.musa?`<small class="gpM">${ic('musical-note',18)} ${p.tune[0]} on nyt soittoäänissäsi</small>`:''}${q.x2?'<small>Päivän peli, palkinto tuplana</small>':''}${q.st?U.rewards(q.r):''}<button class="pbb big" data-ph="run:${id}">Uudestaan</button><button class="prp" data-ph="home">Kotinäyttöön</button></div>`);
 const e=m&&m.querySelector('.gpN');if(e&&s>9){const t0=performance.now(),f=t=>{if(!e.isConnected)return;const u=Math.min(1,(t-t0)/600);e.textContent=G.fmt(Math.round(s*(1-(1-u)**3)));if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)}};

// ---------- tauko ----------
K.tauko=v=>{const c=cur;if(!c||c.me.dead||c.end())return;const on=v===1?1:v===0?0:!c.me.pa,e=$('.gpz');if(on){if(e)return;c.me.pa=1;c.me.lask=0;SND.tuneVol(mute()*.3);const d=document.createElement('div');d.className='gpz';const piir=()=>d.innerHTML=`<b>Tauko</b><button class="pbb big" data-ph="tauko:0">Jatka</button><button class="prp" data-ph="gpmus">${ic('musical-note',20)} ${mute()?'Musiikki päällä':'Musiikki pois'}</button><button class="prp" data-ph="gplop">Lopeta tähän</button>`;piir();c.piir=piir;$('.gpR')?.appendChild(d)}else{e&&e.remove();SND.tuneVol(mute());c.me.lask=.9}};
K.gpmus=()=>{H().pgm=mute()?1:0;SND.tuneVol(mute()*.3);cur&&cur.piir&&cur.piir()};
K.gplop=()=>{const c=cur;if(c){c.me.dead=1;over(c.id,c.o.s)}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&cur)K.tauko(1)});

// ---------- runko ----------
const tahdet=(p,s)=>p.st.map(v=>`<i class="${s>=v?'on':''}"></i>`).join('');
K.run=id=>{const p=peli(id),hi0=H().hi[id]||0;Q.stopGame&&cur&&(cur.me.dead=1);if(SND.tuneOn()!==p.tune[1])SND.tune(p.tune);SND.tuneRate(1);SND.tuneVol(mute());
 const m=scr('app gm',()=>`<div class="gmh"><button class="gpb" data-ph="tauko" aria-label="Tauko"><i></i><i></i></button><b id="gs">0</b><span class="gpT"><span class="gpX">${tahdet(p,0)}</span><small>${hi0?'Ennätys '+G.fmt(hi0):'Ensimmäinen peli'}</small></span></div><div class="gpR"><canvas id="gc"></canvas></div>`),c=m.querySelector('#gc'),gs=m.querySelector('#gs'),tx=m.querySelector('.gpX'),tt=m.querySelector('.gpT small');
 const w=c.clientWidth||300,h=c.clientHeight||480,W=300,Hh=Math.round(W*h/w),dp=Math.min(2,devicePixelRatio||1),k=dp*w/W;c.width=w*dp;c.height=h*dp;const x=c.getContext('2d');x.scale(k,k);
 const me={dead:0,pa:0,lask:0};Q.peliOn(me);let s=0,ended=0,nt=0,rec=0,pt=[],ft=[],sh=0,fl=0,fc='#fff';
 const pist=()=>{gs.textContent=G.fmt(s);const n=p.st.filter(v=>s>=v).length;if(n>nt){nt=n;tx.innerHTML=tahdet(p,s);tx.classList.remove('pomp');void tx.offsetWidth;tx.classList.add('pomp');SND.beep(780,.12,'triangle',.12,1560);setTimeout(()=>SND.beep(1040,.2,'triangle',.1,2080),110);SND.vib(25);o.fl(['Ensimmäinen tähti','Toinen tähti','Kaikki tähdet'][n-1],W/2,Hh*.3,'#ffe27a',24)}if(!rec&&hi0&&s>hi0){rec=1;tt.textContent='Uusi ennätys';tt.classList.add('on');o.fl('Uusi ennätys!',W/2,Hh*.36,'#fff',20)}SND.tuneRate(1+.13*Math.min(1,s/p.st[2]))};
 const o={x,W,H:Hh,add:(n=1)=>{s=Math.max(0,s+n);pist()},set:n=>{if(n!==s){s=n;pist()}},get s(){return s},
  end:()=>{if(ended)return;ended=1;SND.play('crash',{v:.4});SND.beep(400,.4,'square',.07,90);SND.vib(60);SND.tuneRate(.55,.3);SND.tuneVol(0,.35);o.sh(.3);fl=.5;fc='#fff';setTimeout(()=>{if(!me.dead){me.dead=1;over(id,s)}},850)},
  fx:(a,b,co,n=8,v=150)=>{for(let i=0;i<n&&pt.length<160;i++)pt.push({a,b,vx:(R()-.5)*2*v,vy:-R()*v*1.25,t:.45+R()*.4,c:Array.isArray(co)?co[i%co.length]:co,z:3+R()*3.5})},
  fl:(t,a,b,co='#ffe27a',z=24)=>{ft.push({t,a,b:Math.max(26,b),c:co,z,k:1});if(ft.length>6)ft.shift()},sh:v=>{sh=Math.max(sh,v)},va:(co,v=.35)=>{fc=co;fl=v},
  img:(n,a,b,z,rot=0,f=1)=>{const q=g.MAP.ic(n,128);if(!q)return;x.save();x.translate(a,b);x.rotate(rot);if(f<0)x.scale(-1,1);x.drawImage(q,-z/2,-z/2,z,z);x.restore()},
  T:(t,a,b,z,f='#fff',lw=4)=>{x.font=`${z}px Kyltti,sans-serif`;x.textAlign='center';x.textBaseline='middle';if(lw){x.lineWidth=lw;x.strokeStyle=INK;x.lineJoin='round';x.strokeText(t,a,b)}x.fillStyle=f;x.fillText(t,a,b)}};
 const G1=P2[id](o),ps=e=>{const q=c.getBoundingClientRect();return[(e.clientX-q.left)/q.width*W,(e.clientY-q.top)/q.height*Hh]},saa=()=>!ended&&!me.pa&&!me.dead;
 c.addEventListener('pointerdown',e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch(_){}const q=ps(e);me.p=q;G1.down&&saa()&&G1.down(...q)});
 c.addEventListener('pointermove',e=>{if(me.p){const q=ps(e);G1.move&&saa()&&G1.move(q[0]-me.p[0],q[1]-me.p[1],()=>me.p=q)}});
 for(const t of['pointerup','pointercancel'])c.addEventListener(t,()=>{me.p=null;G1.up&&G1.up()});
 let l=0;cur={id,o,g:G1,me,end:()=>ended};PG.cur=cur;
 const loop=t=>{if(me.dead||!c.isConnected)return;requestAnimationFrame(loop);const d0=l?Math.min(.05,(t-l)/1000):0;l=t;if(document.hidden||me.pa&&me.lask<=0)return;
  let dt=d0;if(me.lask>0){me.lask-=d0;dt=0;if(me.lask<=0){me.pa=0}}
  x.save();if(sh>0){sh-=d0;if(G.S.set.fx!==0)x.translate((R()-.5)*16*Math.min(.5,sh+.1),(R()-.5)*16*Math.min(.5,sh+.1))}G1.draw(ended?0:dt,t/1000);
  pt=pt.filter(q=>{q.t-=d0;q.vy+=520*d0;q.a+=q.vx*d0;q.b+=q.vy*d0;if(q.t<=0)return 0;x.globalAlpha=Math.min(1,q.t*3);x.fillStyle=q.c;x.fillRect(q.a-q.z/2,q.b-q.z/2,q.z,q.z);return 1});
  ft=ft.filter(q=>{q.k-=d0*1.15;q.b-=d0*34;if(q.k<=0)return 0;x.globalAlpha=Math.min(1,q.k*2.5);o.T(q.t,cl(q.a,q.t.length*q.z*.2+6,W-q.t.length*q.z*.2-6),q.b,q.z*Math.min(1,(1-q.k)*9+.4),q.c);return 1});
  x.globalAlpha=1;x.restore();if(fl>0){fl-=d0*1.8;x.globalAlpha=Math.max(0,fl);x.fillStyle=fc;x.fillRect(0,0,W,Hh);x.globalAlpha=1}if(me.lask>0)o.T(Math.ceil(me.lask/.3),W/2,Hh*.42,70)};
 requestAnimationFrame(loop)};

// ---------- piirtoapurit ----------
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,t)=>{const p=hx(a),q=hx(b);return'#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h)},ym=(x,a,b,r)=>{x.beginPath();x.arc(a,b,Math.max(0,r),0,7)};
const taivas=(o,a,b)=>{const q=o.x.createLinearGradient(0,0,0,o.H);q.addColorStop(0,a);q.addColorStop(1,b);o.x.fillStyle=q;o.x.fillRect(0,0,o.W,o.H)};
// väri pelin edetessä: rivit [raja, väri, väri…]
const vari=(L,p)=>{let i=0;while(i<L.length-1&&p>=L[i+1][0])i++;const A=L[i],B=L[i+1];return B?A.slice(1).map((c,k)=>mix(c,B[k+1],(p-A[0])/(B[0]-A[0]))):A.slice(1)};
// päivä, ilta, yö, aamu ja taas päivä; palauttaa myös yön osuuden 0–1
const PV=[[0,'#5fc4ec','#d8f4ff'],[.3,'#5fc4ec','#d8f4ff'],[.45,'#f08a5a','#ffe0a0'],[.58,'#16263f','#41618a'],[.82,'#16263f','#41618a'],[.92,'#f3a7a0','#ffe9c4'],[1,'#5fc4ec','#d8f4ff']],yo=p=>cl(Math.min((p-.45)/.13,(.92-p)/.1),0,1);
const TA=Array.from({length:26},(_,i)=>[(i*73+11)%300,(i*47+19)%260,.7+(i%3)*.5]);
const tahtia=(o,a,T)=>{if(a<=0)return;const{x}=o;x.fillStyle='#fff';for(const[p,q,r]of TA){x.globalAlpha=a*(.55+.45*Math.sin(T*2+p));x.fillRect(p,q,r*1.6,r*1.6)}x.globalAlpha=1};
const pilvi=(x,a,b,z,c='#ffffffc0')=>{x.fillStyle=c;x.beginPath();for(const[p,q,r,s]of[[0,0,34,13],[14,-9,20,14],[-12,-7,16,11]]){x.moveTo(a+(p+r)*z,b+q*z);x.ellipse(a+p*z,b+q*z,r*z,s*z,0,0,6.2832)}x.fill()};
const kier=(a,l)=>(a%l+l)%l;
// lato, kirkko ja kuuset horisontissa
const kyla=(x,a,y,c,i)=>{x.fillStyle=c;if(i%4===1){x.fillRect(a-16,y-20,32,20);x.beginPath();x.moveTo(a-20,y-19);x.lineTo(a,y-34);x.lineTo(a+20,y-19);x.fill()}else if(i%7===3){x.fillRect(a-7,y-38,14,38);x.beginPath();x.moveTo(a-9,y-37);x.lineTo(a,y-62);x.lineTo(a+9,y-37);x.fill();x.fillRect(a+5,y-18,22,18)}else for(const[d,h]of[[-9,34],[2,46],[13,30]]){x.beginPath();x.moveTo(a+d-9,y);x.lineTo(a+d,y-h);x.lineTo(a+d+9,y);x.fill()}};

// ---------- pelit ----------
P2.mato=o=>{const{x,W,H}=o,n=14,z=W/n,m=Math.floor(H/z),oy=(H-m*z)/2;let s=[[6,8],[5,8],[4,8]],hl=[3,8],d=[1,0],nd=[],f=null,gd=null,ki=[],t=0,sy=0,sp=.17,suu=0;
 const vali=(a,b)=>{const p=Math.abs(a[0]-b[0]),q=Math.abs(a[1]-b[1]);return Math.min(p,n-p)+Math.min(q,m-q)},on=(a,b)=>s.some(q=>q[0]===a&&q[1]===b)||ki.some(q=>q.a===a&&q.b===b)||f&&f[0]===a&&f[1]===b||gd&&gd.a===a&&gd.b===b;
 const paik=r=>{for(let i=0;i<400;i++){const a=R()*n|0,b=R()*m|0;if(!on(a,b)&&(i>250||vali(s[0],[a,b])>=r))return[a,b]}return null};f=paik(3);
 const turn=(a,b)=>{const l=nd.length?nd[nd.length-1]:d;if(nd.length<2&&!(l[0]===-a&&l[1]===-b)&&!(l[0]===a&&l[1]===b)){nd.push([a,b]);SND.beep(320,.04,'square',.035)}};
 const C=q=>[q[0]*z+z/2,oy+q[1]*z+z/2];
 return{turn,st:()=>({s,f,d,n,m,ki,gd}),move:(a,b,rs)=>{if(Math.hypot(a,b)>18){Math.abs(a)>Math.abs(b)?turn(Math.sign(a),0):turn(0,Math.sign(b));rs()}},draw:(dt,T)=>{
  t+=dt;suu=Math.max(0,suu-dt*5);for(const k of ki)if(k.t>0)k.t-=dt;if(gd){gd.t-=dt;if(gd.t<=0&&dt)gd=null}
  sp=Math.max(.078,.172-o.s*.0024);
  if(dt&&t>sp){t-=sp;if(nd.length)d=nd.shift();const h=[(s[0][0]+d[0]+n)%n,(s[0][1]+d[1]+m)%m];
   if(s.slice(0,-1).some(q=>q[0]===h[0]&&q[1]===h[1])||ki.some(k=>k.t<=0&&k.a===h[0]&&k.b===h[1])){t=sp;s.forEach((q,i)=>i%2||o.fx(...C(q),['#d9705a','#f3b08a'],3,110));return o.end()}
   s.unshift(h);if(gd&&h[0]===gd.a&&h[1]===gd.b){o.fx(...C(h),['#f7bd16','#fff3c0'],14);o.fl('+5',...C(h));o.add(5);gd=null;suu=1;hl=s.pop();SND.beep(880,.18,'triangle',.12,1760);SND.vib(25)}
   else if(f&&h[0]===f[0]&&h[1]===f[1]){o.add();sy++;suu=1;o.fx(...C(h),['#7fe0ff','#fff'],6,90);SND.beep(560+Math.min(500,sy*14),.09,'square',.06,1200);SND.vib(12);hl=s[s.length-1];f=paik(2);if(sy%5===0){const q=paik(4);if(q)gd={a:q[0],b:q[1],t:7}}if(sy%7===0&&ki.length<9){const q=paik(5);if(q)ki.push({a:q[0],b:q[1],t:2})}}
   else hl=s.pop()}
  x.fillStyle='#a8c878';x.fillRect(-9,-9,W+18,H+18);x.fillStyle='#9cbd6c';for(let i=0;i<n;i++)for(let j=0;j<m;j++)if((i+j)%2)x.fillRect(i*z,oy+j*z,z,z);
  for(const k of ki){const[a,b]=C([k.a,k.b]),u=k.t>0?.35+.25*Math.sin(T*14):1;x.globalAlpha=u;x.fillStyle='#8a979c';x.strokeStyle=INK;x.lineWidth=2;x.beginPath();x.moveTo(a-9,b+8);x.lineTo(a-8,b-3);x.lineTo(a-2,b-9);x.lineTo(a+6,b-7);x.lineTo(a+10,b+8);x.closePath();x.fill();x.stroke();x.fillStyle='#ffffff50';x.beginPath();x.moveTo(a-5,b-2);x.lineTo(a-1,b-6);x.lineTo(a+3,b-5);x.lineTo(a-2,b);x.fill();x.globalAlpha=1}
  if(f){const[a,b]=C(f);x.fillStyle='#00000018';x.beginPath();x.ellipse(a,b+10,9,3.5,0,0,7);x.fill();o.img('tropical-fish',a,b+Math.sin(T*5)*1.8,z*1.5)}
  if(gd){const[a,b]=C([gd.a,gd.b]);ym(x,a,b,15);x.fillStyle='#fff3c0';x.fill();x.lineWidth=3.5;x.strokeStyle='#d98a10';x.beginPath();x.arc(a,b,15,-1.57,-1.57+6.283*Math.max(0,gd.t/7));x.stroke();o.img('fish',a,b,z*(1.25+Math.sin(T*9)*.1))}
  const u=cl(t/sp,0,1),p=s.map((q,i)=>{const r=s[i+1]||hl;let a=q[0]-r[0],b=q[1]-r[1];if(a>1)a-=n;if(a<-1)a+=n;if(b>1)b-=m;if(b<-1)b+=m;return[r[0]+a*u,r[1]+b*u]}),ket=[];
  for(let i=p.length-1;i>=0;i--){const r=z*(.43-.17*(i/p.length)**2),q=p[i+1];if(q){let a=q[0]-p[i][0],b=q[1]-p[i][1];if(Math.abs(a)>n/2)a-=Math.sign(a)*n;if(Math.abs(b)>m/2)b-=Math.sign(b)*m;for(const k of[.75,.5,.25])ket.push([p[i][0]+a*k,p[i][1]+b*k,r,i])}ket.push([p[i][0],p[i][1],i?r:z*.52,i])}
  const ymp=(q,r)=>{for(const ax of q[0]<0?[0,n]:q[0]>n-1?[0,-n]:[0])for(const ay of q[1]<0?[0,m]:q[1]>m-1?[0,-m]:[0]){const[a,b]=C([q[0]+ax,q[1]+ay]);ym(x,a,b,r);x.fill()}};
  x.save();x.beginPath();x.rect(0,oy,W,m*z);x.clip();x.fillStyle=INK;for(const q of ket)ymp(q,q[2]+2);for(const q of ket){x.fillStyle=q[3]?q[3]%3?'#d9705a':'#f3a07a':'#e5806a';ymp(q,q[2])}
  const koh=gd?[gd.a,gd.b]:f||[0,0];for(const ax of[0,n,-n])for(const ay of[0,m,-m]){const a=p[0][0]+ax,b=p[0][1]+ay;if(a<-1||a>n||b<-1||b>m)continue;const[hx,hy]=C([a,b]);if(suu>0){x.fillStyle=INK;ym(x,hx+d[0]*6,hy+d[1]*6,4*suu+1);x.fill()}const an=Math.atan2(koh[1]-p[0][1],koh[0]-p[0][0]);for(const k of[-1,1]){const ex=hx+d[0]*3+d[1]*k*5,ey=hy+d[1]*3+d[0]*k*5;x.fillStyle='#fff';ym(x,ex,ey,3.9);x.fill();x.fillStyle=INK;ym(x,ex+Math.cos(an)*1.5,ey+Math.sin(an)*1.5,2);x.fill()}}x.restore();
  if(!o.s&&T%1.4<1&&s.length<4)o.T('Pyyhkäise',W/2,H*.78,24)}}};

P2.kukko=o=>{const{x,W,H}=o;let y=H*.4,v=0,P=[],C=[],on=0,mat=0,ed=H*.45,n=0,rv=0,si=0;
 return{st:()=>({y,v,P,H,C}),down:()=>{on=1;v=-255;si=.16;SND.beep(520,.09,'triangle',.08,820);SND.vib(6);if(R()<.5)o.fx(58,y+6,'#fff8e6',1,60)},draw:(dt,T)=>{const sp=120+Math.min(95,n*2.1);
  if(on&&dt){v+=760*dt;y+=v*dt;si-=dt;mat-=sp*dt;rv+=sp*dt;
   if(mat<=0){mat=212-Math.min(34,n);const gp=Math.max(130,180-n*1.6),mi=64+gp/2,ma=H-34-64-gp/2,ke=cl(ed+(R()-.5)*360,mi,ma);P.push({x:W+40,g:ke-gp/2,g0:ke-gp/2,h:gp,k:0,sw:n>12&&R()<.4?24:0,f:R()*6});if(R()<.6){const vl=R()<.5;C.push({x:W+40+(vl?mat/2:0),y:vl?(ke+ed)/2:ke+(R()-.5)*gp*.4,o:0})}ed=ke}
   for(const p of P){p.x-=sp*dt;if(p.sw)p.g=cl(p.g0+Math.sin(T*1.7+p.f)*p.sw,40,H-34-40-p.h);if(!p.k&&p.x<60){p.k=1;n++;o.add();SND.beep(880,.08,'square',.045,1320)}if(Math.abs(p.x-70)<41&&(y-14<p.g||y+14>p.g+p.h)){o.fx(70,y,['#c8262c','#fff8e6','#f0a02c'],16);return o.end()}}
   for(const c of C){c.x-=sp*dt;if(!c.o&&Math.hypot(c.x-70,c.y-y)<30){c.o=1;o.add(2);o.fl('+2',c.x+10,c.y-18);o.fx(c.x,c.y,['#e58f98','#f7cf7a'],7,110);SND.beep(990,.12,'triangle',.11,1980);SND.vib(12)}}
   P=P.filter(p=>p.x>-50);C=C.filter(c=>c.x>-30&&!c.o);if(y>H-46||y<-26){o.fx(70,cl(y,10,H-40),['#c8262c','#fff8e6'],14);return o.end()}}
  const q=kier(n/44,1),[a,b]=vari(PV,q),ny=yo(q);taivas(o,a,b);tahtia(o,ny,T);if(ny>0){x.globalAlpha=ny;ym(x,W*.78,70,20);x.fillStyle='#fff3c0';x.fill();ym(x,W*.78-8,64,17);x.fillStyle=mix(a,b,.15);x.fill();x.globalAlpha=1}
  for(let i=0;i<4;i++)pilvi(x,kier(i*107-T*10-rv*.05,W+110)-55,52+i*58,1-.12*(i%2),`rgba(255,255,255,${.75-ny*.55})`);
  const kc=mix('#8fc0a0','#1d3348',ny);for(let i=0;i<9;i++)kyla(x,kier(i*48-rv*.22,W+80)-40,H-32,kc,i);
  for(const p of P)for(const[a,b,c]of[[-20,p.g+20,1],[p.g+p.h,H-p.g-p.h-30,0]]){if(b<=0)continue;x.fillStyle='#d9c9a8';x.fillRect(p.x-28,a,56,b);x.fillStyle='#f0e4c8';x.fillRect(p.x-22,a,9,b);x.fillStyle='#b8a684';for(let i=10;i<b;i+=20)x.fillRect(p.x-28,a+i,56,3);x.lineWidth=2.5;x.strokeStyle=INK;x.strokeRect(p.x-28,a,56,b);const t=c?a+b-15:a;x.fillStyle='#c44b35';rr(x,p.x-34,t,68,15,4);x.fill();x.stroke()}
  for(const c of C)o.img('doughnut',c.x,c.y+Math.sin(T*4+c.x*.02)*3,32,Math.sin(T*3)*.2);
  x.fillStyle=mix('#6fb850','#2c5240',ny);x.fillRect(-9,H-34,W+18,43);x.fillStyle=mix('#549a3a','#20402f',ny);for(let i=0;i<12;i++)x.fillRect(kier(i*30-rv,W+30)-30,H-34,14,7);
  o.img('rooster',70,y+(on?0:Math.sin(T*4)*7),50+(si>0?4:0),cl(v/500,-.5,.9),-1);if(si>0){x.strokeStyle='#fff';x.lineWidth=3;x.lineCap='round';for(const k of[0,1]){x.beginPath();x.arc(52-k*6,y+12+k*5,13,.9,2.1);x.stroke()}}
  if(!on)o.T('Napauta!',W/2,H*.62,28)}}};

P2.torni=o=>{const{x,W,H}=o,h=26,KU=['#ea8f95','#ffcf4a','#8a5a34','#7fe0ff','#fff3dc'],VR=['#fff','#c8262c','#2f9fc2','#f7bd16'];let S=[{a:60,w:180,i:0}],c={a:0,w:180,v:125,i:1},cy=0,fl=[],pf=0,n=0,pu=0;const Y=i=>H-66-i*h+cy;
 const TV=[[0,'#6fc3e8','#ffd9a8'],[14,'#3a8ac0','#a8dcf0'],[26,'#e07a6a','#f8c890'],[38,'#1c2c4c','#4a5f92'],[55,'#0c1424','#1c2c4c']];
 const Mu=(b,y,px=0)=>{if(b.w<=0)return;const r=Math.min(12,b.w/2),w=b.w+px*6,a=b.a-px*3;rr(x,a,y,w,h-2,r);x.fillStyle=b.k?'#f7cf52':'#dca05c';x.fill();x.lineWidth=2.5;x.strokeStyle=INK;x.stroke();x.fillStyle=b.k?'#fff3c0':KU[b.i%5];rr(x,a+2,y+2,Math.max(1,w-4),h*.42,r*.7);x.fill();for(let i=a+10;i<a+w-8;i+=19){x.beginPath();x.arc(i,y+h*.45,4.5,0,3.15);x.fill()}for(let i=a+9,j=b.i;i<a+w-6;i+=13,j++){x.fillStyle=VR[j%4];x.fillRect(i,y+5+(j*5%4),5,2.4)}};
 return{st:()=>({S,c}),down:()=>{const p=S[S.length-1],a=Math.max(p.a,c.a),b=Math.min(p.a+p.w,c.a+c.w),y=Y(S.length);if(b-a<4){fl.push({...c,y,vy:0,r:0});c.w=0;return o.end()}let w=b-a,pi=1;n++;
  if(Math.abs(c.a-p.a)<5){pf++;pi=2;S.push({a:p.a,w:p.w,i:c.i,k:c.k});pu=1;SND.beep(520+Math.min(8,pf)*80,.14,'triangle',.11,900+Math.min(8,pf)*90);SND.vib(18);o.fx(p.a,y+h,['#fff','#ffe27a'],5,90);o.fx(p.a+p.w,y+h,['#fff','#ffe27a'],5,90);if(pf%3===0){const q=S[S.length-1],u=Math.min(190,q.w+18);q.a=cl(q.a-(u-q.w)/2,4,W-4-u);q.w=u;o.fl('Munkki levenee',W/2,y-62,'#fff',20)}}
  else{pf=0;fl.push({a:c.a<p.a?c.a:b,w:c.w-w,i:c.i,y,vy:0,r:0});S.push({a,w,i:c.i,k:c.k});SND.beep(300,.08,'square',.05,240)}
  if(c.k){pi+=3;o.va('#fff3c0',.3)}o.fl('+'+pi,a+w/2,y-8,pi>1?'#ffe27a':'#fff',pi>1?26:20);o.add(pi);const q=S[S.length-1],os=n%2;c={a:os?W-q.w:0,w:q.w,v:Math.min(430,125+n*8.5)*(os?-1:1),i:n+1,k:n%10===9}},
 draw:(dt,T)=>{c.a+=c.v*dt;if(c.a<0){c.a=0;c.v=Math.abs(c.v)}if(c.a+c.w>W){c.a=W-c.w;c.v=-Math.abs(c.v)}cy+=(Math.max(0,S.length-7)*h-cy)*Math.min(1,dt*7);pu=Math.max(0,pu-dt*5);const[a,b]=vari(TV,cy/h);taivas(o,a,b);tahtia(o,cl((cy/h-28)/10,0,1),T);
  for(let i=0;i<9;i++){const yy=90-i*230+cy*.8+(i%2)*40;if(yy>-40&&yy<H+40)pilvi(x,kier(i*131+T*(7+i%3*4),W+120)-60,yy,.9+i%3*.2,'#ffffffb8')}
  const ky=H-40+cy;if(ky<H+70){for(let i=0;i<8;i++)kyla(x,18+i*40,ky,'#4f7f6a',i);x.fillStyle='#6fb850';x.fillRect(-9,ky,W+18,H);x.fillStyle='#8a5a34';x.fillRect(30,ky-2,W-60,10);x.lineWidth=2.5;x.strokeStyle=INK;x.strokeRect(30,ky-2,W-60,10)}
  const sy=36*h-cy;if(cy>20*h&&cy<60*h){const yy=H*.3-sy*.5;o.img('satellite',60,yy,46,.3+T*.1)}
  const hu=Math.sin(T*1.1)*Math.min(3.5,S.length*.08);S.forEach((b,i)=>{const y=Y(i);if(y<H+30&&y>-30){x.save();x.translate(hu*(i/S.length),0);Mu(b,y,i===S.length-1?pu:0);x.restore()}});if(c.w>0)Mu(c,Y(S.length)-(dt?Math.abs(Math.sin(T*6))*1.5:0));
  fl=fl.filter(f=>{f.vy+=700*(dt||.016);f.y+=f.vy*(dt||.016);f.r+=(dt||.016)*2.4;x.save();x.translate(f.a+f.w/2,f.y+h/2);x.rotate(f.r);x.translate(-f.a-f.w/2,-h/2);Mu(f,0);x.restore();return f.y<H+60});
  if(pf>1)o.T('Tarkka ×'+pf,W/2,58,24,'#ffe27a');if(!n)o.T('Napauta, kun osuu',W/2,H*.3,24)}}};

P2.hirvi=o=>{const{x,W,H}=o,gy=Math.round(H*.72);let y=0,v=0,O=[],M=[],mt=230,d=0,bo=0,hold=0,ht=0,sp=170,lk=0,mk=250,pz=0;
 return{st:()=>({y,v,O,sp,M}),down:()=>{hold=1;lk=.12},up:()=>{hold=0},draw:(dt,T)=>{
  if(dt){sp=170+Math.min(235,d*.12);const s=sp*dt;d+=dt*20*(sp/170);ht+=dt;lk-=dt;if(lk>0&&y>=0){ht=0;lk=0;v=-470;SND.beep(260,.14,'sawtooth',.05,620);SND.vib(8);o.fx(50,gy,'#cfc3ae',4,60)}if(!hold&&ht>.11&&v<-260)v=-260;v+=(hold&&v<0?1050:1500)*dt;const y0=y;y=Math.min(0,y+v*dt);if(y>=0&&v>0){if(y0<0){o.fx(60,gy,'#cfc3ae',5,70);pz=1}v=0}pz=Math.max(0,pz-dt*6);
   mt-=s;if(mt<=0){const k=R()*4|0,tu=d>350&&sp>230&&R()<.28;mt=Math.max(185,sp*(.95+R()*.85));O.push({x:W+30,k});if(tu){O.push({x:W+66,k:R()*3|0});mt+=60}if(R()<.5){const yl=R()<.6,x0=tu?W+48:W+30,nn=yl?3:4;for(let i=0;i<nn;i++)M.push(yl?{x:x0+(i-1)*34,y:-92+Math.abs(i-1)*16,o:0}:{x:x0+mt*.5+i*24-36,y:-14,o:0})}}
   for(const q of O){q.x-=s;const w=q.k===3?20:14,hh=q.k===3?34:24;if(Math.abs(q.x-62)<w+10&&y>-hh+6){o.fx(62,gy-24+y,['#8a5a34','#fff8e6'],14);return o.end()}}
   for(const q of M){q.x-=s;if(!q.o&&Math.hypot(q.x-62,q.y-(y-20))<30){q.o=1;bo+=10;o.fx(q.x,gy+q.y,['#3a5fc0','#7fa0f0'],4,80);SND.beep(700+(bo/10%5)*110,.09,'triangle',.1,1300);SND.vib(6)}}
   O=O.filter(q=>q.x>-40);M=M.filter(q=>q.x>-20&&!q.o);o.set(Math.floor(d)+bo);if(d>=mk){o.fl(mk+' metriä',W/2,H*.26,'#fff',26);SND.beep(660,.2,'triangle',.1,1320);mk+=250}}
  const q=kier(d/900+.34,1),[a,b]=vari(PV,q),ny=yo(q);taivas(o,a,b);tahtia(o,ny,T);const au=q<.45||q>.9;ym(x,W*.75,H*(au?.2+.16*cl((q-.3)/.15,0,1):.2),ny>.5?20:28);x.fillStyle='#fff3c0';x.globalAlpha=ny>0&&ny<1?.4:1;x.fill();x.globalAlpha=1;
  for(let i=0;i<3;i++)pilvi(x,kier(i*140-d*1.1,W+120)-60,44+i*34,.9,`rgba(255,255,255,${.6-ny*.45})`);
  const c1=mix('#c08a5a','#243a50',Math.max(ny,.2)),c2=mix('#5a6a44','#16283a',ny);for(let i=0;i<9;i++){const a=kier(i*46-d*2.4,W+50)-25;x.fillStyle=c1;x.beginPath();x.moveTo(a,gy-78-(i%3)*9);x.lineTo(a+24,gy);x.lineTo(a-24,gy);x.fill()}for(let i=0;i<8;i++)kyla(x,kier(i*56-d*5,W+100)-50,gy,c2,i*3+1);
  x.fillStyle=mix('#7fb069','#2c5240',ny);x.fillRect(-9,gy-3,W+18,10);x.fillStyle=mix('#4a5157','#242c33',ny);x.fillRect(-9,gy+5,W+18,H);x.fillStyle='#ffe27a';for(let i=0;i<8;i++)x.fillRect(kier(i*50-d*8.5,W+50)-40,gy+40,26,5);x.fillStyle='#ffffff90';x.fillRect(-9,gy+9,W+18,2.5);
  const kx=W+30-(d-(mk-28))*8.5;if(kx>-30&&kx<W+40){x.fillStyle='#8a979c';x.fillRect(kx-2,gy-46,4,46);x.fillStyle='#1f6fb5';x.strokeStyle='#fff';x.lineWidth=2;rr(x,kx-22,gy-64,44,22,4);x.fill();x.stroke();o.T(String(mk),kx,gy-52,15,'#fff',0)}
  for(const q of M){ym(x,q.x,gy+q.y+Math.sin(T*5+q.x*.03)*2,8);x.fillStyle='#3a5fc0';x.fill();x.lineWidth=2;x.strokeStyle=INK;x.stroke();x.fillStyle='#9ab4f4';ym(x,q.x-2.5,gy+q.y-3,2.4);x.fill()}
  x.fillStyle='#00000030';x.beginPath();x.ellipse(62,gy+3,22*(1+y/260),5,0,0,7);x.fill();
  for(const q of O){const z=q.k===3?46:36;if(ny>.3&&q.k!==1){x.globalAlpha=.3*ny;x.fillStyle='#fff3c0';x.beginPath();x.moveTo(q.x-12,gy-14);x.lineTo(q.x-74,gy-26);x.lineTo(q.x-74,gy+6);x.fill();x.globalAlpha=1}o.img(['automobile','wood','motor-scooter','tractor'][q.k],q.x,gy-(q.k===3?18:13)+(q.k===1?0:Math.abs(Math.sin(T*16+q.x))*1),z)}
  x.save();x.translate(62,gy+4);x.scale(1+pz*.12,1-pz*.14);x.translate(-62,-gy-4);o.img('moose',62,gy-24+y-(y<0?0:Math.abs(Math.sin(T*13))*4),60,y<0?cl(v/1500,-.28,.28):Math.sin(T*13)*.06,-1);x.restore();
  if(d<14)o.T('Napauta ja hyppää',W/2,H*.42,24)}}};

P2.pari=o=>{const{x,W,H}=o,IK=['croissant','doughnut','cookie','bread','pizza','hot-beverage','strawberry','ice-cream','birthday-cake','egg','trophy','fish'];let C=[],op=[],lk=0,la=0,ai=40,pu=0,kt=0,mv=0,z=64,sr=4,rv=3,av=0;const MAX=50;
 const pos=i=>{const gx=(W-sr*z)/(sr+1),gy=Math.min(16,(H-40-rv*z)/(rv+1)),y0=34+(H-34-rv*z-(rv-1)*gy)/2;return[gx+(i%sr)*(z+gx),y0+(i/sr|0)*(z+gy)]};
 const jako=()=>{la++;rv=la===1?3:la===2?4:5;if(rv===5&&H<390)rv=4;z=Math.min(64,(H-44)/rv-9);const I=IK.slice().sort(()=>R()-.5).slice(0,sr*rv/2);C=[...I,...I].sort(()=>R()-.5).map((i,k)=>({i,o:1,t:0,d:0,v:k*.03}));op=[];lk=0;kt=la<3?1.5:1.8;mv=0;if(la>1)o.fl('Pöytä '+la,W/2,H*.4,'#fff',34)};jako();
 return{st:()=>({C,pos,z,lk:Math.max(lk,kt),la}),down:(a,b)=>{if(lk>0||kt>0)return;const i=C.findIndex((c,i)=>{const[p,q]=pos(i);return a>p-3&&a<p+z+3&&b>q-3&&b<q+z+3});if(i<0||C[i].o)return;C[i].o=1;op.push(i);SND.beep(440+i*18,.06,'triangle',.08);if(op.length<2)return;mv++;const[p,q]=op;op=[];
  if(C[p].i===C[q].i){C[p].d=C[q].d=1;C[p].h=C[q].h=1;pu++;const s=8+Math.min(6,pu)*2;o.add(s);ai=Math.min(MAX,ai+3);const[e,f]=pos(q);o.fl('+'+s,e+z/2,f+4);for(const k of op.length?op:[p,q]){const[u,w]=pos(k);o.fx(u+z/2,w+z/2,['#fff','#ffe27a','#9ae08a'],6,120)}SND.beep(620+pu*50,.16,'triangle',.11,1200+pu*60);SND.vib(15);if(C.every(c=>c.d)){const bo=10+Math.max(0,C.length-mv)*2;kt=9;setTimeout(()=>{o.fl('Pöytä tyhjä +'+bo,W/2,H*.45,'#ffe27a',26);o.add(bo);ai=Math.min(MAX,ai+6);SND.play('win',{v:.45});jako()},650)}}
  else{pu=0;lk=.7;C[p].w=C[q].w=1}},
 draw:(dt,T)=>{if(dt){if(kt>0){kt-=dt;if(kt<=0)C.forEach(c=>{c.o=0})}else{ai-=dt*(1+Math.min(.8,(la-1)*.12));if(ai<=0){ai=0;C.forEach(c=>c.o=1);o.end()}}if(lk>0){lk-=dt;if(lk<=0)C.forEach(c=>{if(c.w){c.o=c.w=0}})}}
  x.fillStyle='#e8a04a';x.fillRect(-9,-9,W+18,H+18);for(let i=0;i<9;i++)for(let j=0;j<H/38;j++)if((i+j)%2){x.fillStyle='#e0963e';x.fillRect(i*38-8,j*38,38,38)}
  x.fillStyle=INK;rr(x,14,12,W-28,16,8);x.fill();x.fillStyle=ai<8?(T%.5<.25?'#c8262c':'#ff8a5a'):'#9ae08a';rr(x,17,15,Math.max(8,(W-34)*ai/MAX),10,5);x.fill();
  C.forEach((c,i)=>{c.v-=dt;if(c.v>0)return;c.t+=(c.o-c.t)*Math.min(1,(dt||.016)*15);if(c.h)c.h=Math.max(0,c.h-dt*3);const[p,q]=pos(i),k=Math.abs(Math.cos(c.t*Math.PI)),f=c.t>.5;x.save();x.globalAlpha=c.d&&!c.h?.55:1;x.translate(p+z/2,q+z/2);x.scale(Math.max(.05,k)*(1+(c.h||0)*.14),1+(c.h||0)*.14);if(c.w)x.rotate(Math.sin(T*38)*.05);x.fillStyle=f?c.d?'#d8f8c0':'#fff8e6':'#3a628a';x.strokeStyle=INK;x.lineWidth=3;rr(x,-z/2,-z/2,z,z,z*.19);x.fill();x.stroke();if(!f){x.lineWidth=2;x.strokeStyle='#ffffff40';rr(x,-z/2+6,-z/2+6,z-12,z-12,z*.12);x.stroke();x.strokeStyle='#ffffff38';x.lineWidth=z*.11;ym(x,0,0,z*.14);x.stroke()}else if(k>.3)o.img(c.i,0,0,z*.74);x.restore()});
  if(kt>0&&kt<5&&la===1)o.T('Paina mieleen',W/2,H-18,20);else if(pu>1)o.T('Putki ×'+pu,W/2,H-18,20,'#ffe27a')}}};

P2.koira=o=>{const{x,W,H}=o,N=Array.from({length:9},(_,i)=>({x:W*(.19+(i%3)*.31),y:H*(.34+(i/3|0)*.235),t:0,k:0,h:0,L:1}));let T0=30,ku=0,n=.5,pu=0,lv=0,ps=0;const KE=()=>1+Math.min(3,pu/5|0);
 return{st:()=>({Q:N}),down:(a,b)=>{let q=null,bd=46;for(const r of N)if(r.t>0&&!r.h){const e=Math.hypot(r.x-a,r.y-28-b);if(e<bd){bd=e;q=r}}if(!q)return;q.h=1;q.t=.3;
  if(q.k===2){pu=0;o.add(-2);T0-=2;SND.play('cat');SND.beep(200,.3,'sawtooth',.07,90);o.fl('−2',q.x,q.y-70,'#ff8a7a',28);o.sh(.22);o.va('#c8262c',.25);SND.vib(70);return}
  const e=KE();pu++;const p=(q.k===3?5:q.k===1?3:1)*e;o.add(p);if(q.k===3){T0=Math.min(32,T0+3);o.fl('+3 s',q.x,q.y-96,'#fff',20);o.va('#fff3c0',.3)}if(KE()>e){lv=1;o.fl('Pisteet ×'+KE(),W/2,H*.2,'#fff',28);SND.beep(600,.25,'triangle',.11,1500)}SND.play('dog',{v:.5,gap:.05});SND.beep(600+pu%5*90,.08,'square',.045,1200);o.fl('+'+p,q.x,q.y-70,'#ffe27a',q.k?30:25);o.fx(q.x,q.y-34,q.k===3?['#f7bd16','#fff3c0']:['#e5747c','#ffb0b8'],7,120);SND.vib(10)},
 draw:(dt,T)=>{if(dt){T0-=dt;ku+=dt;n-=dt;if(T0<=0)o.end();if(T0<5&&Math.ceil(T0)!==ps){ps=Math.ceil(T0);SND.beep(520,.06,'square',.05)}if(n<=0){const f=N.filter(q=>q.t<=0),q=G.pick(f.length?f:N),r=R();if(f.length){q.k=r<.17?2:r<.26?1:r<.3&&ku>6?3:0;q.t=q.L=Math.max(.66,1.3-ku*.018)*(q.k===3?.85:1);q.h=0}n=Math.max(.3,.72-ku*.013)}}
  x.fillStyle='#7cc85e';x.fillRect(-9,-9,W+18,H+18);x.fillStyle='#74bf56';for(let i=0;i<9;i++)x.fillRect(-9,i*70,W+18,35);x.fillStyle='#9fd4ea';x.fillRect(-9,-9,W+18,H*.13+9);for(let i=0;i<16;i++){const a=i*20-4,t=H*.055;x.fillStyle='#fff8e6';x.strokeStyle=INK;x.lineWidth=2;x.beginPath();x.moveTo(a,H*.155);x.lineTo(a,t+7);x.lineTo(a+7,t);x.lineTo(a+14,t+7);x.lineTo(a+14,H*.155);x.fill();x.stroke()}
  for(let i=0;i<14;i++){const a=(i*67+21)%W,b=H*.2+(i*97)%(H*.78);x.fillStyle=['#fff','#ffe27a','#e5a0c0'][i%3];for(let k=0;k<4;k++){ym(x,a+Math.cos(k*1.57)*2.6,b+Math.sin(k*1.57)*2.6,2);x.fill()}}
  for(const q of N){if(q.t>0){q.t-=dt;if(q.t<=0&&!q.h&&q.k!==2&&dt)pu=Math.max(0,pu-(pu%5||1))}x.fillStyle='#4a3428';x.beginPath();x.ellipse(q.x,q.y,38,15,0,0,7);x.fill();x.lineWidth=2.5;x.strokeStyle='#3a271c';x.stroke();if(q.t>0){const u=q.h?q.t/.3:Math.min(1,(q.L-q.t)*7,q.t*7);x.save();x.beginPath();x.rect(q.x-50,q.y-110,100,118);x.clip();const yy=q.y-28+(1-u)*62;if(q.k===3){ym(x,q.x,yy,35+Math.sin(T*9)*3);x.fillStyle='#ffe27ab0';x.fill()}o.img(q.k===2?'cat-face':q.k===1?'fox':'dog-face',q.x,yy,62+(q.h?8*u:0),q.h?Math.sin(T*50)*.16:Math.sin(T*7+q.x)*.05);if(q.k===3)o.img('crown',q.x,yy-36,30);x.restore()}x.fillStyle='#8a6a4a';x.beginPath();x.ellipse(q.x,q.y+8,38,9,0,0,3.15);x.fill()}
  x.fillStyle=INK;rr(x,14,10,W-28,16,8);x.fill();x.fillStyle=T0<5&&T%.4<.2?'#c8262c':'#ffcf4a';rr(x,17,13,Math.max(8,(W-34)*cl(T0/30,0,1)),10,5);x.fill();if(KE()>1)o.T('×'+KE(),W-28,46,24,'#ffe27a')}}};

P2.pigs=o=>{const{x,W,H}=o,{pig,bird}=g.PIGART,gy=H-74,sx=58,sy=gy-62,BW=26,BH=26,HP=[1,1.7,3,.6],SA=[13,16,12],LA=['','Raskas possu: napauta, niin se putoaa','Kolmoset: napauta, niin niitä on kolme'];let lv=0,B=[],L=[],P=[],J=[],aim=null,fx=[],wait=0,msg='',ali='',mt=0,ta=0,rj=[],os=0,nah={};
 const build=()=>{lv++;B=[];L=[];P=[];J=lv===1?[0,0,0]:lv===2?[1,0,0]:lv===3?[2,0,1]:Array.from({length:3+(lv%4===0?1:0)},()=>R()<.4?0:1+(R()*2|0));msg='Taso '+lv;const u=J.find(j=>j&&!nah[j]);ali=u?LA[u]:lv===1?'Vedä possusta taakse':lv===4?'Punainen laatikko räjähtää':'';if(u)nah[u]=1;mt=ali?2.4:1.4;
  const n=Math.min(4,2+(lv>1)+(lv>5)*(R()<.5)),x0=W-20-n*(BW+4);let need=Math.min(5,1+Math.ceil(lv/2));const cols=Array.from({length:n},(_,i)=>i).sort(()=>R()-.5);let pu=lv>3?1+(R()<.35):0;
  for(let i=0;i<n;i++){const h=1+(R()*Math.min(4,1+lv*.5)|0);for(let j=0;j<h;j++){let t=R()<Math.min(.4,lv*.05)?2:R()<.3?0:1;if(pu&&h>1&&j<h-1&&R()<.6){t=3;pu--}B.push({c:i,x:x0+i*(BW+4),y:gy-(j+1)*BH,t,hp:HP[t],vy:0})}}
  for(const i of cols){if(need<=0)break;need--;const top=B.filter(b=>b.c===i).length;L.push({c:i,x:x0+i*(BW+4)+BW/2,y:gy-top*BH-13,vy:0,k:R()*6|0,dead:0})}while(need-->0){const i=L.length;L.push({c:-1-i,x:x0-24-(i%2)*24,y:gy-13,vy:0,k:i,dead:0})}};build();
 const kill=l=>{if(l.dead)return;l.dead=1;ta++;const p=ta>2?40:ta>1?30:20;o.add(p);o.fl(ta>1?ta+' yhdellä +'+p:'+'+p,l.x,l.y-14,ta>1?'#ffe27a':'#fff',ta>1?24:20);o.fx(l.x,l.y,['#f4f3ec','#8a979c'],10,170);SND.play('chicken',{v:.5});SND.vib(25);o.sh(.18)};
 const pam=(a,b)=>{rj.push([a,b,0]);o.va('#ffe27a',.35);o.sh(.35);SND.play('bong',{v:.5});SND.beep(160,.35,'sawtooth',.11,40);SND.vib(60);for(const l of L)if(!l.dead&&Math.hypot(l.x-a,l.y-b)<66)kill(l);for(const c of B)if(c.hp>0&&Math.hypot(c.x+13-a,c.y+13-b)<58)c.hp-=2.2};
 const settle=dt=>{for(const b of B){const under=B.filter(q=>q!==b&&q.c===b.c&&q.y>b.y).sort((a,c)=>a.y-c.y)[0],fl=under?under.y-BH:gy-BH;if(b.y<fl-.5){b.vy+=900*dt;b.y=Math.min(fl,b.y+b.vy*dt);if(b.y===fl){if(b.vy>240)b.hp-=1;b.vy=0}}}
  for(const l of L){if(l.dead)continue;const top=B.filter(q=>q.c===l.c).sort((a,c)=>a.y-c.y)[0],fl=(top?top.y:gy)-13;if(l.y<fl-.5){l.vy+=900*dt;l.y=Math.min(fl,l.y+l.vy*dt);if(l.y===fl){if(l.vy>190)kill(l);l.vy=0}}}
  const rik=B.filter(b=>b.hp<=0);if(rik.length){B=B.filter(b=>b.hp>0);for(const b of rik){o.add(3);o.fx(b.x+13,b.y+13,[['#cfe3ea','#fff'],['#b98247','#8a5a34'],['#8e9a9d','#c9d2d4'],['#c8262c','#ffcf4a']][b.t],8,170);SND.play(['chips','chop','metal','hit'][b.t],{v:.45});if(b.t===3)pam(b.x+13,b.y+13)}}};
 const V0=(dx,dy)=>{const m=Math.min(74,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);return[-Math.cos(a)*m*6.4,-Math.sin(a)*m*6.4,m,a]},moi=(k,a,b,r,rot,mad)=>{pig(x,a,b,r,rot,mad);if(k===1){x.fillStyle='#8e9a9d';x.strokeStyle=INK;x.lineWidth=2;x.save();x.translate(a,b);x.rotate(rot);x.beginPath();x.arc(0,-r*.35,r*.86,3.35,6.07);x.closePath();x.fill();x.stroke();x.restore()}else if(k===2){x.save();x.translate(a,b);x.rotate(rot);x.fillStyle='#2f7f9c';x.fillRect(-r*.9,-r*.72,r*1.8,r*.34);x.restore()}};
 return{st:()=>({L,B,P:P[0]||null,Ps:P,left:J.length,lv,sx,sy,gy}),down:()=>{const p=P.find(p=>!p.b&&p.t>.12);if(p){p.b=1;if(p.k===1){p.vx*=.25;p.vy=620;SND.beep(520,.25,'sawtooth',.06,120)}else if(p.k===2){const u=Math.hypot(p.vx,p.vy),a=Math.atan2(p.vy,p.vx);for(const e of[-.24,.24])P.push({...p,vx:Math.cos(a+e)*u,vy:Math.sin(a+e)*u,r:0});SND.beep(600,.16,'triangle',.1,1300)}else{p.vx*=1.55;p.vy*=.7;SND.beep(300,.14,'sawtooth',.05,760)}o.fx(p.x,p.y,['#fff','#e58f98'],6,110)}else if(!P.length&&J.length&&!wait)aim=[0,0]},
 move:(a,b)=>{if(aim){aim=[a,b];const m=Math.min(74,Math.hypot(a,b))/10|0;if(m!==os){os=m;SND.beep(160+m*26,.03,'triangle',.05)}}},up:()=>{if(!aim)return;const[vx,vy,m]=V0(...aim);aim=null;if(m<16)return;const k=J.shift();ta=0;mt=0;P=[{x:sx,y:sy,vx,vy,t:0,r:0,k}];SND.play('bat',{v:.4});SND.beep(220,.18,'square',.05,520)},
 draw:(dt,T)=>{if(dt){mt-=dt;settle(dt);if(P.length){const st=3;for(const p of P){p.t+=dt;const ra=SA[p.k],mas=p.k===1?1.9:p.k===2?.75:1;for(let i=0;i<st&&!p.x0;i++){const d=dt/st;p.vy+=520*d;p.x+=p.vx*d;p.y+=p.vy*d;p.r+=p.vx*d*.05;const sp=Math.hypot(p.vx,p.vy);for(const l of L)if(!l.dead&&Math.hypot(l.x-p.x,l.y-p.y)<ra+12){kill(l);p.vx*=.7}
   for(const b of B){const cx=cl(p.x,b.x,b.x+BW),cy=cl(p.y,b.y,b.y+BH);if(b.hp>0&&Math.hypot(cx-p.x,cy-p.y)<ra-1&&sp>40){b.hp-=sp/210*mas;if(b.hp<=0){p.vx*=p.k===1?.86:.72;p.vy*=p.k===1?.9:.8}else{if(Math.abs(cx-p.x)>Math.abs(cy-p.y)){p.vx*=-.35;p.x+=p.vx>0?4:-4}else{p.vy*=-.4;p.y+=p.vy>0?4:-4}SND.play('hit',{v:.4,gap:.1})}}}
   if(p.y>gy-ra+1){if(p.k===1&&p.b===1&&p.vy>300){p.b=2;o.sh(.25);o.fx(p.x,gy,['#7fb069','#cfc3ae'],12,150);for(const l of L)if(!l.dead&&l.y>gy-40&&Math.abs(l.x-p.x)<46)kill(l);for(const c of B)if(c.y>gy-40&&Math.abs(c.x+13-p.x)<46)c.hp-=1.2}p.y=gy-ra+1;if(p.vy>60)SND.play('bong',{v:.2,gap:.1});p.vy*=-.42;p.vx*=.72}
   if(p.x>W+40||p.x<-40||p.t>5.5||p.t>.4&&Math.hypot(p.vx,p.vy)<16&&p.y>gy-ra-4)p.x0=1}}P=P.filter(p=>!p.x0);if(!P.length)wait=.5}
   else if(wait>0){wait-=dt;if(wait<=0){wait=0;if(L.every(l=>l.dead)){const bo=J.length*10+10;o.fl('Linnake raunioina +'+bo,W/2,H*.4,'#ffe27a',24);o.add(bo);SND.play('win',{v:.5});build()}else if(!J.length)return o.end()}}}
  const[a,b]=vari([[0,'#bfe0ea','#e8f4ea'],[4,'#f3b98a','#ffe9c4'],[8,'#3a5578','#a88aa0'],[12,'#bfe0ea','#e8f4ea']],(lv-1)%12);taivas(o,a,b);for(let i=0;i<3;i++)pilvi(x,kier(i*130+T*5,420)-60,56+i*46,1.1,'#ffffff90');
  x.fillStyle=mix(b,'#4f8f6a',.45);x.beginPath();x.moveTo(-9,gy);for(let i=0;i<=10;i++)x.lineTo(i*34-10,gy-52-Math.sin(i*1.3)*22);x.lineTo(W+9,gy);x.fill();for(let i=0;i<8;i++)kyla(x,8+i*42,gy,mix(b,'#3f7f5a',.75),i+2);x.fillStyle='#7fb069';x.fillRect(-9,gy,W+18,H);x.fillStyle='#6a9a55';x.fillRect(-9,gy,W+18,7);
  x.lineCap='round';x.strokeStyle=INK;x.lineWidth=13;const fk=()=>{x.beginPath();x.moveTo(sx,gy+5);x.lineTo(sx,sy+26);x.moveTo(sx,sy+28);x.lineTo(sx-14,sy);x.moveTo(sx,sy+28);x.lineTo(sx+14,sy);x.stroke()};fk();x.lineWidth=8;x.strokeStyle='#8a5a34';fk();let px=sx,py=sy;if(aim){const[,,m,a]=V0(...aim);px+=Math.cos(a)*m*.8;py=Math.min(gy-13,py+Math.sin(a)*m*.8)}
  if(!P.length&&J.length){x.strokeStyle='#4a2f1c';x.lineWidth=5;x.beginPath();x.moveTo(sx-13,sy);x.lineTo(px,py);x.lineTo(sx+13,sy);x.stroke();if(aim){const[vx,vy]=V0(...aim);x.fillStyle='#fff';x.strokeStyle=INK;x.lineWidth=1.2;for(let i=1;i<11;i++){const t=i*.075;ym(x,sx+vx*t,sy+vy*t+260*t*t,3.4-i*.2);x.fill();x.stroke()}}moi(J[0],px,py,SA[J[0]],aim?Math.atan2(sy-py,sx-px)*.4:0)}
  J.slice(1).forEach((k,i)=>moi(k,15+i*24,gy+19,k===1?10:8,0,0));
  for(const b of B){x.fillStyle=['#cfe3ea','#c08a4c','#8e9a9d','#c8262c'][b.t];x.strokeStyle=INK;x.lineWidth=2.2;x.fillRect(b.x,b.y,BW,BH);x.strokeRect(b.x,b.y,BW,BH);x.lineWidth=1.4;x.beginPath();if(b.t===1){x.moveTo(b.x+4,b.y+9);x.lineTo(b.x+22,b.y+9);x.moveTo(b.x+4,b.y+17);x.lineTo(b.x+18,b.y+17)}else if(b.t===0){x.moveTo(b.x+6,b.y+18);x.lineTo(b.x+18,b.y+6)}x.stroke();if(b.t===3)o.T('!',b.x+13,b.y+14,20,'#fff',3);if(b.hp<HP[b.t]*.7){x.lineWidth=1.6;x.strokeStyle=INK;x.beginPath();x.moveTo(b.x+5,b.y+3);x.lineTo(b.x+13,b.y+13);x.lineTo(b.x+9,b.y+23);x.stroke()}}
  for(const l of L)if(!l.dead)bird(x,l.x,l.y,12,T,l.k);for(const p of P)moi(p.k,p.x,p.y,SA[p.k],p.r);
  rj=rj.filter(q=>{q[2]+=(dt||.016)*3;if(q[2]>=1)return 0;x.globalAlpha=1-q[2];x.lineWidth=8*(1-q[2])+1;x.strokeStyle='#ffcf4a';ym(x,q[0],q[1],14+q[2]*56);x.stroke();x.globalAlpha=1;return 1});
  if(mt>0){o.T(msg,W/2,H*.24,36);if(ali)o.T(ali,W/2,H*.24+32,15,'#fff',3.5)}if(lv===1&&!P.length&&!aim&&J.length===3){const k=(T%1.6)/1.6;o.img('index-pointing-up',sx-10-k*42,sy+34+k*26,34,-.4)}}}};

P2.pulla=o=>{const{x,W,H}=o,I=['egg','bread','cookie','croissant','doughnut','pizza','strawberry','ice-cream','birthday-cake','crown','trophy'],NI=['muna','leipä','pikkuleipä','voisarvi','munkki','pizza','mansikka','jäätelö','täytekakku','kruunu','pokaali'],VA=['#fff','#f7ecd2','#f7e0a8','#f6cf7a','#f3b98a','#eda39a','#e58f98','#b9d6e6','#a9cfae','#f7bd16','#fff'],z=(W-20)/4,oy=Math.round((H-z*4)/2);let B=Array(16).fill(0),mo=[],uu=1,po=[],dead=0,ed=null,ku=1,par=2;
 const put=()=>{const f=B.map((v,i)=>v?-1:i).filter(i=>i>=0);if(f.length){const i=f[R()*f.length|0];B[i]=R()<.88?1:2;po.push([i,0,0])}};put();put();
 const ln=(d,i)=>[0,1,2,3].map(k=>d===0?i*4+k:d===1?i*4+3-k:d===2?k*4+i:(3-k)*4+i);
 const go=d=>{const nb=Array(16).fill(0),mm=[],pp=[];let li=0,sc=0;for(let i=0;i<4;i++){const L=ln(d,i);let w=0,yh=-1;for(let k=0;k<4;k++){const v=B[L[k]];if(!v)continue;if(w&&yh!==w-1&&nb[L[w-1]]===v){nb[L[w-1]]++;yh=w-1;sc+=1<<(v+1);mm.push([v,L[k],L[w-1]]);pp.push([L[w-1],0,1]);li=1}else{nb[L[w]]=v;mm.push([v,L[k],L[w]]);if(w!==k)li=1;w++}}}
  if(!li)return;ed={B:B.slice(),s:o.s};B=nb;mo=mm;uu=0;po=pp;if(sc){o.add(sc);SND.beep(300+Math.min(900,sc*3),.09,'triangle',.09,500+Math.min(1200,sc*4));SND.vib(10);for(const q of pp){const[a,b]=XY(q[0]);o.fx(a,b,VA[B[q[0]]-1],5,100)}}else SND.beep(230,.05,'triangle',.05);
  const ma=Math.max(...B);if(ma>par){par=ma;if(ma>3){o.fl('Uusi: '+NI[Math.min(10,ma-1)],W/2,oy+z*2,'#fff',26);SND.beep(660,.22,'triangle',.11,1320)}}put();
  if(!B.includes(0)&&![0,1,2,3].some(d=>[0,1,2,3].some(i=>{const L=ln(d,i);return[0,1,2].some(k=>B[L[k]]===B[L[k+1]])}))){if(ku)o.fl('Täynnä! Peru siirto?',W/2,oy+z*2,'#fff',24);else{dead=1;o.end()}}};
 const XY=i=>[10+(i%4)*z+z/2-1,oy+(i/4|0)*z+z/2],Ru=(v,a,b,s)=>{const w=(z-8)*s;x.fillStyle=VA[Math.min(10,v-1)];rr(x,a-w/2,b-w/2,w,w,9);x.fill();x.lineWidth=2;x.strokeStyle='#5a3a20';x.stroke();o.img(I[Math.min(10,v-1)],a,b,z*.66*s)},py=Math.max(6,oy-46);
 const jumi=()=>!B.includes(0)&&![0,1,2,3].some(d=>[0,1,2,3].some(i=>{const L=ln(d,i);return[0,1,2].some(k=>B[L[k]]===B[L[k+1]])}));
 return{st:()=>({B,ku,ed,py}),go,down:(a,b)=>{if(b<oy-3&&a>W-112){if(ku&&ed){B=ed.B;o.set(ed.s);ed=null;ku=0;uu=1;mo=[];po=[];SND.beep(700,.2,'triangle',.09,300)}}else if(jumi()&&b<oy-3&&a<W-112){dead=1;o.end()}},move:(a,b,rs)=>{if(dead||Math.hypot(a,b)<26)return;go(Math.abs(a)>Math.abs(b)?a<0?0:1:b<0?2:3);rs()},
 draw:dt=>{uu=Math.min(1,uu+dt*8.5);if(uu>=1)po=po.filter(q=>(q[1]+=dt*6.5)<1);x.fillStyle='#b98a5c';x.fillRect(-9,-9,W+18,H+18);for(let i=0;i<7;i++){x.fillStyle='#ffffff0c';x.fillRect(-9,i*H/7,W+18,2)}
  x.fillStyle='#8a5f3a';rr(x,5,oy-5,W-10,z*4+8,12);x.fill();for(let i=0;i<16;i++){const[a,b]=XY(i);x.fillStyle='#a57a50';rr(x,a-z/2+4,b-z/2+4,z-8,z-8,9);x.fill()}
  if(uu<1){const e=1-(1-uu)**2;for(const[v,a,b]of mo){const p=XY(a),q=XY(b);Ru(v,p[0]+(q[0]-p[0])*e,p[1]+(q[1]-p[1])*e,1)}}else B.forEach((v,i)=>{if(!v)return;const q=po.find(q=>q[0]===i),[a,b]=XY(i);Ru(v,a,b,q?q[2]?1+.16*Math.sin(q[1]*Math.PI):.5+.5*q[1]:1)});
  const on=ku&&ed;x.globalAlpha=on?1:.4;x.fillStyle='#fff8e6';rr(x,W-104,py,96,34,9);x.fill();x.lineWidth=2.5;x.strokeStyle=INK;x.stroke();o.T(ku?'Peru siirto':'Peruttu',W-56,py+18,16,INK,0);x.globalAlpha=1;if(jumi()&&!dead){x.fillStyle='#fff8e6';rr(x,8,py,96,34,9);x.fill();x.stroke();o.T('Valmis',56,py+18,16,INK,0)}else{o.T('Paras',34,py+18,16,'#fff8e6',0);o.img(I[Math.min(10,Math.max(...B)-1)],76,py+17,32)}
  const cy=oy+z*4+(H-oy-z*4)/2+2;if(H-oy-z*4>34)for(let i=0;i<11;i++){x.globalAlpha=i<par?1:.28;o.img(I[i],18+i*26.4,cy,23)}x.globalAlpha=1}}};

// ---------- tyylit ----------
const st=document.createElement('style');st.textContent=`.gmh{align-items:center;height:52px;padding:0 10px!important}.gmh #gs{font:400 30px Kyltti;flex:1;text-align:center}.gpb{width:44px;height:44px;display:flex;align-items:center;justify-content:center;gap:5px;flex:none;margin-right:48px}.gpb i{width:6px;height:20px;background:#fff;border-radius:1px}.gpT{width:92px;display:flex;flex-direction:column;align-items:flex-end;gap:3px;flex:none}.gpT small{font:700 12px Teksti;color:#c9d2d4;white-space:nowrap}.gpT small.on{color:#ffe27a}.gpX{display:flex;gap:4px}.gpX i{width:16px;height:16px;background:#ffffff38;clip-path:polygon(50% 0,63% 34%,100% 37%,72% 60%,82% 97%,50% 76%,18% 97%,28% 60%,0 37%,37% 34%)}.gpX i.on{background:#f7bd16}.gpX.pomp{animation:gpomp .5s}@keyframes gpomp{40%{transform:scale(1.45)}}
.gpR{flex:1;min-height:0;position:relative;display:flex}.gpR #gc{height:100%}.gpz{position:absolute;inset:0;background:#18222ae0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#fff}.gpz>b{font:400 40px Kyltti}.gpz .pbb.big{width:220px}.gpz .prp{width:220px;justify-content:center}
.gmi{justify-content:safe center}.gmi .eiv{opacity:.6}@media(max-height:640px){.gmi{gap:5px!important;padding:8px 12px!important}.gmi>.ic{width:58px!important;height:58px!important}.gmi h2{font-size:26px!important}.gmi .gpN{font-size:40px!important}.gmi .bgs .ic{width:40px;height:40px}.gmi p .ic{width:15px;height:15px}.gmi p{font-size:14px}.gmi .rw{margin:0}}.gmi .gpN{font-size:58px!important;line-height:1}.gpM{display:inline-flex;align-items:center;gap:6px;background:#00000038;border-radius:8px;padding:7px 11px}.gvih{display:flex;align-items:center;gap:8px;min-height:44px;color:#fff;font:700 15px Teksti;margin-top:2px}.gpS svg,.gpS img{animation:gpomp .5s backwards}.gpS>*:nth-child(2){animation-delay:.15s}.gpS>*:nth-child(3){animation-delay:.3s}`;document.head.appendChild(st);
})(window);
