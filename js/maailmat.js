// Puhelinpelien kuusi maailmaa: kesä, ruska, talvi, juhannusyö, tivoli ja kuu. Taivas, horisontti, maa, ilma ja hatut piirretään koodilla.
// Pelit (puhpelit.js) käyttävät samoja apureita. o = pelin runko: x, W, H ja w = maailman numero 0–5
(function(g){
const Q=g.PHN,INK='#18222a',cl=(v,a,b)=>Math.max(a,Math.min(b,v));
// ---------- piirtoapurit ----------
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,t)=>{const p=hx(a),q=hx(b);return'#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h)},ym=(x,a,b,r)=>{x.beginPath();x.arc(a,b,Math.max(0,r),0,7)};
const taivas=(o,a,b)=>{const q=o.x.createLinearGradient(0,0,0,o.H);q.addColorStop(0,a);q.addColorStop(1,b);o.x.fillStyle=q;o.x.fillRect(-9,-9,o.W+18,o.H+18)};
const TA=Array.from({length:26},(_,i)=>[(i*73+11)%300,(i*47+19)%260,.7+(i%3)*.5]);
const tahtia=(o,a,T)=>{if(a<=0)return;const{x}=o;x.fillStyle='#fff';for(const[p,q,r]of TA){x.globalAlpha=a*(.55+.45*Math.sin(T*2+p));x.fillRect(p,q,r*1.6,r*1.6)}x.globalAlpha=1};
const pilvi=(x,a,b,z,c='#ffffffc0')=>{x.fillStyle=c;x.beginPath();for(const[p,q,r,s]of[[0,0,34,13],[14,-9,20,14],[-12,-7,16,11]]){x.moveTo(a+(p+r)*z,b+q*z);x.ellipse(a+p*z,b+q*z,r*z,s*z,0,0,6.2832)}x.fill()};
const kier=(a,l)=>(a%l+l)%l;
const kuusi=(x,a,y,h,l)=>{x.beginPath();x.moveTo(a-l,y);x.lineTo(a,y-h);x.lineTo(a+l,y);x.fill()};
const kyla=(x,a,y,c,i)=>{x.fillStyle=c;if(i%4===1){x.fillRect(a-16,y-20,32,20);x.beginPath();x.moveTo(a-20,y-19);x.lineTo(a,y-34);x.lineTo(a+20,y-19);x.fill()}else if(i%7===3){x.fillRect(a-7,y-38,14,38);x.beginPath();x.moveTo(a-9,y-37);x.lineTo(a,y-62);x.lineTo(a+9,y-37);x.fill();x.fillRect(a+5,y-18,22,18)}else for(const[d,h]of[[-9,34],[2,46],[13,30]])kuusi(x,a+d,y,h,9)};
// ---------- maailmat: nimi, taivas, kaukainen maa, maa, yön osuus, korostus, lehdet ja muut ----------
const L=[
{n:'Kesä',ic:'sun',t:['#5fc4ec','#d8f4ff'],k:'#8fc0a0',m:['#6fb850','#549a3a'],yo:0,a:'#3f9a5a'},
{n:'Ruska',ic:'maple-leaf',t:['#e9985a','#ffe3b5'],k:'#b8734a',m:['#b98238','#96632a'],yo:0,a:'#c8602a'},
{n:'Talvi',ic:'snowflake',t:['#7fa9d0','#eaf4fb'],k:'#9dbacf',m:['#f3f8fb','#cfdfe9'],yo:.1,a:'#3f86b8'},
{n:'Juhannusyö',ic:'fire',t:['#37407c','#f0a078'],k:'#2f4a58',m:['#3f7050','#2f5640'],yo:.55,a:'#d9662a'},
{n:'Tivoli',ic:'ferris-wheel',t:['#241a44','#8c3f72'],k:'#452a5c',m:['#7a3f6a','#5c2d52'],yo:.7,a:'#b83a68'},
{n:'Kuu',ic:'rocket',t:['#05070f','#1c2748'],k:'#565e70',m:['#c3c8d0','#9aa1ad'],yo:1,a:'#4a5a8a'}];
const LE=['#e5743a','#c8392c','#f0b429','#a85a28'],KO=['#ff6fa0','#ffe27a','#7fe0ff','#9ae08a','#fff'],VA=['#ffe27a','#ff8a7a','#7fe0ff','#9ae08a'];
// liekki: kokko, kynttilä, pannu
const liekki=(x,a,y,z,T)=>{for(const[c,k,f]of[['#e5552a',1,0],['#f7a52a',.68,2],['#fff0a0',.36,4]]){const s=Math.sin(T*9+f)*z*.14;x.fillStyle=c;x.beginPath();x.moveTo(a-z*.5*k,y);x.quadraticCurveTo(a-z*.62*k,y-z*.7*k,a+s,y-z*1.5*k);x.quadraticCurveTo(a+z*.62*k,y-z*.7*k,a+z*.5*k,y);x.fill()}};
const telt=(x,a,y,w,h,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(a-w,y);x.lineTo(a-w,y-h*.45);x.lineTo(a,y-h);x.lineTo(a+w,y-h*.45);x.lineTo(a+w,y);x.fill();x.fillStyle='#ffffff38';for(let i=-2;i<2;i+=2){x.beginPath();x.moveTo(a+i*w*.5,y);x.lineTo(a+i*w*.5,y-h*.45-h*.55*(1-Math.abs(i)*.5));x.lineTo(a+(i+1)*w*.5,y-h*.45-h*.55*(1-Math.abs(i+1)*.5));x.lineTo(a+(i+1)*w*.5,y);x.fill()}};
const pyora=(x,a,y,r,c,T)=>{x.strokeStyle=c;x.lineWidth=3;x.beginPath();x.moveTo(a-r*.5,y);x.lineTo(a,y-r-8);x.lineTo(a+r*.5,y);x.stroke();x.lineWidth=2.5;ym(x,a,y-r-8,r);x.stroke();for(let i=0;i<8;i++){const q=i*.7854+T*.35,p=a+Math.cos(q)*r,s=y-r-8+Math.sin(q)*r;x.lineWidth=1;x.beginPath();x.moveTo(a,y-r-8);x.lineTo(p,s);x.stroke();x.fillStyle=VA[i%4];ym(x,p,s,3.6);x.fill()}};
// horisontin kohde i paikassa a; c = väri
const kohde=(x,a,y,i,w,T,c)=>{if(w===0)return kyla(x,a,y,c,i);
 if(w===1){if(i%5===2)return kyla(x,a,y,mix(c,'#6a3a28',.4),1);for(const[d,h,r]of[[-10,26,12],[9,34,14]]){x.fillStyle='#6a4630';x.fillRect(a+d-2,y-h+4,4,h-4);x.fillStyle=mix(LE[(i+(d>0?1:0))%3],c,.25);ym(x,a+d,y-h-4,r);x.fill();ym(x,a+d-r*.6,y-h+3,r*.7);x.fill();ym(x,a+d+r*.6,y-h+3,r*.7);x.fill()}return}
 if(w===2){if(i%4===1){x.fillStyle=mix(c,'#6a4a4a',.5);x.fillRect(a-15,y-19,30,19);x.fillStyle='#ffe27a';x.fillRect(a-8,y-13,6,7);x.fillRect(a+3,y-13,6,7);x.fillStyle='#fff';x.beginPath();x.moveTo(a-20,y-18);x.lineTo(a,y-35);x.lineTo(a+20,y-18);x.fill();x.fillStyle='#ffffff60';for(let k=0;k<3;k++){ym(x,a+9+Math.sin(T+k)*3,y-38-k*9-T*6%9,3+k);x.fill()}return}for(const[d,h]of[[-10,34],[4,48],[16,30]]){x.fillStyle=mix(c,'#2f5560',.5);kuusi(x,a+d,y,h,10);x.fillStyle='#fff';kuusi(x,a+d,y-h*.56,h*.44,4.6);x.beginPath();x.moveTo(a+d-7,y-h*.28);x.lineTo(a+d,y-h*.52);x.lineTo(a+d+7,y-h*.28);x.lineTo(a+d,y-h*.2);x.fill()}return}
 if(w===3){if(i%5===2){x.strokeStyle='#3a271c';x.lineWidth=3;x.lineCap='round';for(const d of[-13,-6,6,13]){x.beginPath();x.moveTo(a+d,y);x.lineTo(a+d*.15,y-30);x.stroke()}liekki(x,a,y-4,26,T+i);return}if(i%5===4){for(const d of[-7,8]){x.fillStyle='#e8e4da';x.fillRect(a+d-2,y-40,4,40);x.fillStyle=mix(c,'#5f8f5a',.45);x.beginPath();x.ellipse(a+d,y-38,11,17,0,0,7);x.fill()}return}x.fillStyle=c;for(const[d,h]of[[-9,34],[2,46],[13,30]])kuusi(x,a+d,y,h,9);return}
 if(w===4){if(i%4===1)return pyora(x,a,y,27,mix(c,'#ffffff',.25),T+i);return telt(x,a,y,19,i%2?34:42,mix(['#c8392c','#2f7f9c','#d98a10'][i%3],c,.35))}
 x.fillStyle=c;if(i%5===1){x.fillStyle='#8e96a8';x.fillRect(a-9,y-20,18,12);x.strokeStyle='#8e96a8';x.lineWidth=2.5;for(const d of[-1,1]){x.beginPath();x.moveTo(a+d*7,y-9);x.lineTo(a+d*13,y);x.stroke()}x.fillStyle='#d9a441';x.fillRect(a-9,y-12,18,4);x.strokeStyle='#dfe4ea';x.beginPath();x.moveTo(a+22,y);x.lineTo(a+22,y-26);x.stroke();x.fillStyle='#fff';x.fillRect(a+22,y-26,15,10);x.fillStyle='#1f5fa8';x.fillRect(a+26,y-26,3,10);x.fillRect(a+22,y-22.5,15,3);return}x.beginPath();x.moveTo(a-26,y);x.quadraticCurveTo(a-14,y-10-(i%3)*9,a-3,y-14-(i%3)*8);x.quadraticCurveTo(a+12,y-20,a+26,y);x.fill()};
// taivas ja horisontti. gy = maan yläreuna, rv = kuljettu matka kuvapisteinä
const tausta=(o,T,gy,rv=0,kk=.22)=>{const{x,W,H,w}=o,M=L[w];taivas(o,M.t[0],M.t[1]);tahtia(o,w===5?1:w===4?.5:w===3?.22:0,T);
 if(w<3){ym(x,W*.78,70,w===2?19:24);x.fillStyle=w===1?'#fff0c8':'#fff6cf';x.fill()}
 else if(w===3){const s=gy-16;ym(x,W*.7,s,54);x.fillStyle='#ffd58a38';x.fill();ym(x,W*.7,s,34);x.fillStyle='#ffdf9a';x.fill()}
 else if(w===4){x.fillStyle='#ffffff12';for(const[a,f]of[[60,0],[240,2]]){const q=Math.sin(T*.5+f)*.5;x.beginPath();x.moveTo(a,gy);x.lineTo(a+Math.sin(q)*420-34,gy-420);x.lineTo(a+Math.sin(q)*420+34,gy-420);x.fill()}x.strokeStyle='#ffffff50';x.lineWidth=1.5;for(const yy of[40,76]){x.beginPath();x.moveTo(-9,yy);x.quadraticCurveTo(W/2,yy+46,W+9,yy);x.stroke();for(let i=0;i<9;i++){const u=i/8,a=-9+(W+18)*u,b=yy+92*u*(1-u);x.fillStyle=(i+(T*3|0))%2?VA[i%4]:'#ffffff70';ym(x,a,b+4,3.4);x.fill()}}}
 else{ym(x,W*.76,74,27);x.fillStyle='#2f7fc4';x.fill();x.save();x.clip();x.fillStyle='#5faa5a';for(const[d,e,r,s]of[[-10,-6,11,7],[9,6,12,8],[2,-20,9,5]]){x.beginPath();x.ellipse(W*.76+d,74+e,r,s,.4,0,7);x.fill()}x.fillStyle='#ffffff90';x.fillRect(W*.76-30,68,60,3);x.fillStyle='#05070f70';ym(x,W*.76-14,64,30);x.globalCompositeOperation='source-over';x.restore();x.fillStyle='#05070f66';x.beginPath();x.arc(W*.76,74,27,.6,3.9);x.quadraticCurveTo(W*.76+4,74+10,W*.76+22,74+15);x.fill();const q=(T*.11)%1;if(q<.12){x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(40+q*900,30+q*420);x.lineTo(20+q*900,20+q*420);x.stroke()}}
 if(w<4)for(let i=0;i<4;i++)pilvi(x,kier(i*107-T*10-rv*.05,W+110)-55,52+i*Math.min(58,gy/6),1-.12*(i%2),['rgba(255,255,255,.75)','rgba(255,244,224,.6)','rgba(255,255,255,.8)','rgba(255,214,190,.35)'][w]);
 if(w===3){x.fillStyle='#4a5f8a';x.fillRect(-9,gy-13,W+18,14);x.fillStyle='#ffdf9a90';for(let i=0;i<4;i++)x.fillRect(W*.7-26+i*3+Math.sin(T*2+i)*4,gy-12+i*3,52-i*8,1.6)}
 for(let i=0;i<9;i++)kohde(x,kier(i*48-rv*kk,W+80)-40,gy+2,i,w,T,M.k)};
// maan pinta
const maa=(o,gy,rv,T)=>{const{x,W,H,w}=o,M=L[w];x.fillStyle=M.m[0];x.fillRect(-9,gy,W+18,H-gy+9);x.fillStyle=M.m[1];if(w===5){for(let i=0;i<7;i++){const a=kier(i*51-rv,W+60)-30;x.beginPath();x.ellipse(a,gy+12+(i%2)*9,13-(i%3)*3,4,0,0,7);x.fill()}}else if(w===4)for(let i=0;i<12;i++){x.fillStyle=i%2?'#ffffff18':M.m[1];x.fillRect(kier(i*30-rv,W+60)-30,gy,30,9)}else if(w===2)for(let i=0;i<8;i++){x.beginPath();x.ellipse(kier(i*46-rv,W+60)-30,gy+13+(i%3)*7,15,3,0,0,7);x.fill()}else for(let i=0;i<12;i++)x.fillRect(kier(i*30-rv,W+30)-30,gy,14,7);if(w===1)for(let i=0;i<9;i++){x.fillStyle=LE[i%4];x.fillRect(kier(i*43-rv+9,W+30)-15,gy+10+(i*7)%15,6,4)}};
// ilma: lehdet, lumi, tulikärpäset, konfetti, pöly. Ei tilaa, kaikki lasketaan ajasta
const ilma=(o,T,rv=0,n=14)=>{const{x,W,H,w}=o;if(!w||g.GAME.S.set.fx===0)return;for(let i=0;i<n;i++){const s=i*97+13,v=.6+(i%5)*.16;if(w===1){const a=kier(s*3-T*16*v-rv*.4,W+20)-10,b=kier(s*5+T*44*v,H+20)-10;x.save();x.translate(a+Math.sin(T*2+i)*8,b);x.rotate(T*2*v+i);x.fillStyle=LE[i%4];x.beginPath();x.ellipse(0,0,5,2.8,0,0,7);x.fill();x.restore()}
 else if(w===2){x.fillStyle='#ffffffd8';ym(x,kier(s*3-rv*.4+Math.sin(T+i)*12,W+20)-10,kier(s*5+T*50*v,H+20)-10,1.4+(i%3)*.8);x.fill()}
 else if(w===3){if(i>9)continue;x.globalAlpha=.25+.75*Math.max(0,Math.sin(T*2.2+i*1.9));x.fillStyle='#ffe98a';ym(x,kier(s*3+Math.sin(T*.7+i)*30-rv*.3,W),H*.35+(s*7%(H*.5))+Math.cos(T*.9+i)*14,2.2);x.fill();x.globalAlpha=1}
 else if(w===4){const a=kier(s*3-rv*.4+Math.sin(T*1.5+i)*10,W+20)-10,b=kier(s*5+T*36*v,H+20)-10;x.fillStyle=KO[i%5];x.fillRect(a,b,5,2+2*Math.abs(Math.sin(T*4+i)))}
 else if(i<5){x.globalAlpha=.5;x.fillStyle='#dfe4ea';ym(x,kier(s*3-rv*.5-T*6,W),H*.5+(s*5%(H*.45)),1.3);x.fill();x.globalAlpha=1}}};
// maailman päähine: a,b = päälaki, z = pään leveys
const hattu=(x,a,b,z,w,rot=0)=>{if(!w)return;x.save();x.translate(a,b);x.rotate(rot);x.lineWidth=Math.max(1.2,z*.05);x.strokeStyle=INK;x.lineJoin='round';
 if(w===1){x.fillStyle='#4f7a3a';x.beginPath();x.moveTo(-z*.44,0);x.quadraticCurveTo(-z*.4,-z*.5,0,-z*.52);x.quadraticCurveTo(z*.4,-z*.5,z*.44,0);x.closePath();x.fill();x.stroke();x.fillStyle='#3a5c2a';rr(x,-z*.56,-z*.07,z*1.12,z*.15,z*.07);x.fill();x.stroke();x.fillStyle='#e5743a';x.beginPath();x.ellipse(z*.18,-z*.3,z*.17,z*.09,-.6,0,7);x.fill()}
 else if(w===2){x.fillStyle='#c8262c';x.beginPath();x.moveTo(-z*.46,0);x.quadraticCurveTo(-z*.42,-z*.62,0,-z*.64);x.quadraticCurveTo(z*.42,-z*.62,z*.46,0);x.closePath();x.fill();x.stroke();x.fillStyle='#fff';rr(x,-z*.52,-z*.1,z*1.04,z*.2,z*.09);x.fill();x.stroke();ym(x,0,-z*.68,z*.13);x.fill();x.stroke()}
 else if(w===3){for(let i=-2;i<3;i++){const p=i*z*.23,q=-z*.1+Math.abs(i)*z*.06;x.fillStyle=['#fff','#ff9ec0','#ffe27a'][(i+3)%3];for(let k=0;k<5;k++){ym(x,p+Math.cos(k*1.257)*z*.085,q+Math.sin(k*1.257)*z*.085,z*.075);x.fill()}x.fillStyle='#f0a02c';ym(x,p,q,z*.06);x.fill()}}
 else if(w===4){x.fillStyle='#2f9fc2';x.beginPath();x.moveTo(-z*.3,0);x.lineTo(0,-z*.78);x.lineTo(z*.3,0);x.closePath();x.fill();x.stroke();x.fillStyle='#ffe27a';x.beginPath();x.moveTo(-z*.19,-z*.28);x.lineTo(z*.19,-z*.28);x.lineTo(z*.12,-z*.47);x.lineTo(-z*.12,-z*.47);x.fill();x.fillStyle='#ff6fa0';ym(x,0,-z*.8,z*.11);x.fill();x.stroke()}
 else{x.fillStyle='#cfe3ff3a';ym(x,0,z*.42,z*.66);x.fill();x.strokeStyle='#eef3ff';x.lineWidth=z*.07;x.stroke();x.strokeStyle='#ffffffb0';x.lineWidth=z*.06;x.lineCap='round';x.beginPath();x.arc(0,z*.42,z*.5,3.6,4.5);x.stroke()}x.restore()};
Q.MAA={L,mix,rr,ym,taivas,tahtia,pilvi,kier,kyla,kuusi,kohde,tausta,maa,ilma,hattu,liekki,INK,cl,LE,KO,VA};
})(window);
