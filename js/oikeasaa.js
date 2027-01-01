// Oikea sää pelin kyliin: joka alueelle omansa. Päällä tasolta 8, ja pelaaja voi kytkeä sen pois sivulta Sää ja vartiointi. Hakee ennusteen enintään kahden tunnin välein, kun peli on näkyvissä.
// Mukana ei lähde mitään pelaajasta: haku on aina sama, kaikki kahdeksan aluetta kerralla. Ilman verkkoa peli käyttää omaa säätään (saa.js).
// Revontulet: selkeänä talviyönä kartan ylle nousee valoa. Oikealla säällä ne näkyvät silloin, kun niitä on oikeastikin luvassa.
(function(g){
const G=g.GAME,D=g.DATA,U=g.UI,A=U.A,MAP=g.MAP,SND=g.SND,d=document,S=()=>G.S,H=36e5,AV='at-osaa2';
const PK=D.reg.map(r=>[(r.b[1]+r.b[3])/2,(r.b[0]+r.b[2])/2].map(v=>v.toFixed(2))),SU=`https://api.open-meteo.com/v1/forecast?latitude=${PK.map(p=>p[0])}&longitude=${PK.map(p=>p[1])}&current=temperature_2m,weather_code,wind_speed_10m,precipitation&hourly=weather_code,temperature_2m,wind_speed_10m,cloud_cover,precipitation&wind_speed_unit=ms&timeformat=unixtime&timezone=UTC&past_days=3&forecast_days=3`,KU='https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json';
// T: t hakuaika, b ensimmäisen rivin aika, r alueittain rivit [laji, asteet, pilvet, tuuli, sade] tunnin välein, n alueittain {keskipäivä: asteet}, k revontulet
let T=null,haku=0,tauko=0;try{T=JSON.parse(localStorage.getItem(AV));localStorage.removeItem('at-osaa')}catch(e){}if(!T||!Array.isArray(T.r)||T.r.length!==PK.length||!T.n)T=null;
const paalla=G.oikOn=()=>!!(S()&&S().set.oik!==0&&G.auki('saa'));
// WMO-koodi → pelin sää
const laji=(c,w,p)=>c>=71&&c<=77||c===85||c===86?'lumi':c>=51&&c!==56?'sade':c===45||c===48?'sumu':w>=9?'tuuli':c<=1||c===2&&p<60?'pouta':'pilvi';
const rivi=(t=Date.now(),r=S().cur)=>paalla()&&T?T.r[r][Math.floor((t-T.b)/H)]||null:null;
const s0=G.saaPohja=G.saaOn;G.saaOn=(t=G.now(),r=S().cur)=>{const q=rivi(t,r);return q?q[0]:s0(t,r)};
// luvut: l laji, a asteet, p pilvet, w tuuli, s sade, o oikea
G.saaLuku=(t=G.now(),r=S().cur)=>{const q=rivi(t,r);return q?{l:q[0],a:q[1],p:q[2],w:q[3],s:q[4],o:1}:{...G.saaOma(t,r),o:0}};
G.oikeaSaa=(r=S().cur)=>{const q=rivi(Date.now(),r);return q?{l:q[0],t:q[1]}:null};
// keskipäivän asteet, kun ne on mitattu: haku on tehty vasta sen jälkeen
G.saaKlo12=(t,r)=>T&&T.t>=t&&T.n[r]&&T.n[r][t]!==undefined?T.n[r][t]:null;
const hae=async u=>{const c=new AbortController(),a=setTimeout(()=>c.abort(),9000);try{const r=await fetch(u,{signal:c.signal,credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw r.status;return await r.json()}finally{clearTimeout(a)}};
const kp=D=>{const o=[];if(Array.isArray(D))for(const r of D){const t=Array.isArray(r)?r[0]:r.time_tag,k=parseFloat(Array.isArray(r)?r[1]:r.kp??r.Kp??r.kp_index),a=+new Date(String(t).replace(' ','T').replace(/Z?$/,'Z'));if(isFinite(k)&&isFinite(a))o.push([a,k])}return o.filter(x=>x[0]>Date.now()-4*H).slice(0,20)};
// yksi alue: tuntirivit alkaen kohdasta b
const alue=(q,b)=>{const h=q.hourly,n={},R=[];h.time.forEach((t,i)=>{t*=1e3;const a=h.temperature_2m[i];if(a==null)return;if(new Date(t).getHours()===12)n[t]=Math.round(a);const x=Math.round((t-b)/H);if(x>=0&&x<78)R[x]=[laji(h.weather_code[i],h.wind_speed_10m[i],h.cloud_cover[i]),Math.round(a),h.cloud_cover[i],Math.round(h.wind_speed_10m[i]),h.precipitation[i]||0]});
 const c=q.current,x=Math.floor((Date.now()-b)/H);if(!R[x])throw 0;if(c)R[x]=[laji(c.weather_code,c.wind_speed_10m,R[x][2]),Math.round(c.temperature_2m),R[x][2],Math.round(c.wind_speed_10m),c.precipitation||0];for(let i=0;i<R.length;i++)R[i]||=null;return[R,n]};
// yksi haku kerrallaan. Jos se ei onnistu, seuraava yritys on vasta 20 minuutin päästä
const paivita=async pakko=>{const od=U.saaOdottaa?U.saaOdottaa():0,ok=()=>!!rivi();if(haku||!paalla()||navigator.onLine===false||g.claude&&!pakko||!pakko&&(Date.now()<tauko||T&&Date.now()-T.t<2*H&&!(od&&T.t<od)))return ok();haku=1;try{let q=await hae(SU);if(!Array.isArray(q)||q.length!==PK.length)throw 0;const b=(Math.floor(Date.now()/H)-26)*H,L=q.map(x=>alue(x,b));let k=T&&T.k||[];if(G.kausiOik()!=='s')try{k=kp(await hae(KU))}catch(e){}T={t:Date.now(),b,r:L.map(x=>x[0]),n:L.map(x=>x[1]),k};try{localStorage.setItem(AV,JSON.stringify(T))}catch(e){}return true}catch(e){tauko=Date.now()+20*6e4;return ok()}finally{haku=0;if(U.tab&&U.sub[U.tab]==='saa')U.draw()}};
U.oikeaPaivita=paivita;U.saaTila=()=>({on:paalla(),nyt:!!rivi(),haku,t:T&&T.t||0});
// ---------- revontulet ----------
const has=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return((h^h>>>13)>>>0)/4294967296};
// voima 0–1. Pelin omalla säällä noin joka viides selkeä yö syksystä kevääseen
G.revo=()=>{const k=G.kausiOik();if(k==='s')return 0;const t=G.now(),e=new Date(t-12*H),r=rivi();if(r){if(r[2]>72||r[0]==='sade'||r[0]==='lumi'||r[0]==='sumu')return 0;const q=(T.k||[]).filter(x=>t>=x[0]-36e5&&t<x[0]+3*H).reduce((a,b)=>Math.max(a,b[1]),0);return q<2.6?0:Math.min(1,(q-1.8)/3.4)}if(G.saaNyt()!=='pouta')return 0;const h=has('rt'+e.getFullYear()+'/'+e.getMonth()+'/'+e.getDate());return h<.2?.45+h*2.4:0};
let revA=0,revT=0,nauha=null;
// kolme valoverhoa piirretään kerran talteen, ja niitä vain siirretään. Ei maksa juuri mitään
const tee=()=>[['92,255,168','54,214,140'],['120,255,206','70,190,214'],['196,140,255','96,232,170']].map(([a,b],n)=>{const c=d.createElement('canvas');c.width=300;c.height=150;const x=c.getContext('2d');for(let i=0;i<300;i+=2){const u=i/300*6.283,y=34+16*Math.sin(u+n*2)+9*Math.sin(u*3+n),l=78+26*Math.sin(u*2+n*1.7)+18*Math.sin(u*7+n*3),q=x.createLinearGradient(0,y-10,0,y+l*.8),v=.5+.28*Math.sin(u*5+n*2.2)+.2*Math.sin(u*11+n);q.addColorStop(0,`rgba(${b},0)`);q.addColorStop(.22,`rgba(${a},${Math.max(.08,v)})`);q.addColorStop(1,`rgba(${b},0)`);x.fillStyle=q;x.fillRect(i,0,2.4,150)}return c});
// yläreunaan tummuu yötaivas ja sen päälle valoverhot. map.js kutsuu tätä vain yöllä
let tum=null,tuK='';MAP.yotaivas=({x,W,H:h,t,calm,na},ty)=>{if(t-revT>5||t<revT){revT=t;revA=G.revo()}const v=revA*Math.max(0,(na-.3)/.7);if(v<.04)return;nauha||=tee();const k=calm?0:t,kor=Math.min(330,h*.4),K=ty+'/'+kor;if(K!==tuK){tuK=K;tum=x.createLinearGradient(0,ty,0,ty+kor);tum.addColorStop(0,'rgba(9,14,48,.86)');tum.addColorStop(.55,'rgba(12,20,58,.55)');tum.addColorStop(1,'rgba(14,24,64,0)')}x.save();x.globalAlpha=Math.min(1,v*1.15);x.fillStyle=tum;x.fillRect(0,ty,W,kor);x.beginPath();x.rect(0,ty,W,kor);x.clip();x.globalCompositeOperation='screen';for(let n=0;n<3;n++){const s=W*(1.25+n*.2),p=-((k*(5+n*3)+n*140)%s);x.globalAlpha=v*(.7+.28*Math.sin(k*(.5+n*.17)+n*2));for(let a=p;a<W;a+=s)x.drawImage(nauha[n],a,ty-14+n*24+6*Math.sin(k*.3+n),s+1,kor*.86)}x.restore()};
// kerran yössä hiljainen vinkki
const ilmoita=()=>{if(!U.started||d.hidden||!U.quiet||!U.quiet()||(S().x.lv||1)<4)return;const v=G.revo();if(v<.4||MAP.night()<.5)return;const e=new Date(G.now()-12*H),a=e.getFullYear()*400+e.getMonth()*31+e.getDate();if(S().x.revo===a)return;S().x.revo=a;G.inc&&G.inc('revo');U.toast('milky-way','Revontulet taivaalla',rivi()?'Nyt kannattaa katsoa myös oikeasta ikkunasta.':'Katso kartan yläreunaa.')};
// ---------- kytkin ----------
A.oikeaSaa=async()=>{const s=S().set;SND.play('toggle');if(paalla()){s.oik=0;U.toast('cloud','Pelin oma sää');U.dirty();U.draw();return 0}s.oik=1;U.dirty();U.draw();const ok=await paivita(1),l=G.saaLuku();if(!ok)U.toast('cloud','Oikeaa säätä ei saatu',g.claude?'Se toimii pelin omalla nettisivulla.':'Peli yrittää myöhemmin uudelleen.');else U.toast(U.saaKuv(l.l),'Kylissä on nyt oikea sää',`${D.reg[S().cur].ly||D.reg[S().cur].n}: ${G.SAAT[l.l][0].toLowerCase()}, ${U.ast(l.a)}`);U.dirty();U.draw();U.save&&U.save();return ok};
const st=d.createElement('style');st.textContent='#saI{align-items:center}#saI b{font:inherit;font-size:.9em;margin:0 3px 0 2px;color:#1f2a33}';d.head.append(st);
setInterval(()=>{if(d.hidden||!U.started)return;ilmoita();if(paalla())paivita()},30e3);addEventListener('load',()=>setTimeout(()=>paalla()&&paivita(),9e3));
})(globalThis);
