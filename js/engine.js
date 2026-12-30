// Alajärvi Tycoon – pelimoottori (ei DOM-koodia, toimii myös Nodessa simulaatiota varten)
(function(g){
const D=g.DATA,G=g.GAME={},EC=D.eco;let S,now=()=>Date.now();
G.setClock=f=>now=f;G.now=()=>now();
const cl=(a,b,c)=>Math.max(b,Math.min(c,a)),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];G.rnd=rnd;G.pick=pick;
const H={};G.on=(e,f)=>(H[e]||=[]).push(f);const emit=(e,...a)=>(H[e]||[]).forEach(f=>f(...a));G.emit=emit;
G.VER=1;
G.fresh=()=>({v:1,born:now(),last:now(),play:0,cash:D.biz[0].cost*1.01,run:0,tot:0,best:0,kahvi:5,votes:0,votesTot:0,term:0,termAt:now(),
 biz:{},bl:{},reg:1,cur:0,proj:D.reg.map(()=>0),pa:null,lead:{},team:[],cd:{},tree:{},st:{},packs:0,packSince:0,buff:[],
 q:{next:now()+90e3,n:0,right:0,perfect:0,seen:{}},mini:{},miniCd:{},prop:{},pIdx:{m:1,k:1},stock:{},news:[],stockT:0,divT:0,newsT:40,pend:[],orders:{},
 bank:{sav:0,term:[],loan:0,rep:0},club:{},season:{n:1,round:0,t:150,tab:{}},troph:0,pizza:{},maine:0,don:0,rev:{},ach:{},quest:0,daily:null,streak:{d:'',n:0},
 mail:{t:240,cur:null,right:0,wrong:0,seen:[]},c:{},set:{mus:.55,sfx:.8,amb:.35,vib:1,num:0,fx:1,voi:.9,pop:1,adw:1},av:{},won:0,wonAt:0,hist:[],al:{next:now()+420e3,seen:[],n:0},tut:0,rst:0,autoB:0,seenR:0});
G.load=o=>{const f=G.fresh();S=G.S=Object.assign(f,o||{});for(const k of['set','q','bank','season','mail','pIdx','streak','al'])S[k]=Object.assign(G.fresh()[k],S[k]||{});D.reg.forEach((r,i)=>S.proj[i]??=0);initStock();G.initX&&G.initX(S);dirty=1;return S};
G.exp=()=>JSON.stringify(S);
const inc=G.inc=(k,n=1)=>{S.c[k]=(S.c[k]||0)+n;G.onInc&&G.onInc(k,n);return S.c[k]};
// ---------- kertoimet ----------
let dirty=1,M={},lastM=0;G.touch=()=>dirty=1;
const tv=t=>D.tree.reduce((s,n)=>n.t===t?s+n.v*(S.tree[n.id]||0):s,0);
const lv=t=>S.team.reduce((s,id)=>{const l=D.li[id];return l&&l.eff[0]===t?s+l.eff[1]*(S.lead[id]||0):s},0);
G.mile=n=>{let m=1;for(const q of EC.mile){if(n>=q)m*=EC.mileX;else break}if(n>=1100)m*=Math.pow(EC.mileX,Math.floor((n-1000)/100));return m};
G.nextMile=n=>EC.mile.find(q=>q>n)||Math.floor(n/100+1)*100;G.prevMile=n=>{let p=0;for(const q of EC.mile)if(q<=n)p=q;return n>=1000?Math.floor(n/100)*100:p};
function calc(){const t=now();S.buff=S.buff.filter(b=>b.end>t);
 const bI=(ty)=>S.buff.filter(b=>b.t===ty).reduce((s,b)=>s*b.x,1);
 M.stickN=Object.keys(S.st).length;const stE=1+tv('stick')+lv('stick');let pages=0;for(const p of D.album)if(p.items.every(i=>S.st[p.id+':'+i.id]))pages++;M.pages=pages;
 M.sticker=1+(M.stickN*.02+pages*.25)*stE;M.votes=1+S.votesTot*.02;M.ach=1+Object.keys(S.ach).length*.02;M.maine=1+G.maineLv()*.05;M.troph=1+S.troph*.03;
 M.ext=G.mul?G.mul():{all:1,loc:1,lv:1,city:1,vr:1};const RS=G.rsv||(()=>0);M.all=M.ext.all*(1+tv('all'))*Math.pow(2,S.tree.kruunu||0)*(1+lv('all'))*M.sticker*M.votes*M.ach*M.maine*M.troph;M.buff=bI('inc')*bI('pizza');
 M.alaj=(1+tv('alaj'))*(1+lv('alaj'));M.naap=1+tv('naap');
 M.cost=1-cl(tv('cost')+lv('cost')+RS('cost'),0,.55);M.quiz=1+tv('quiz')+lv('quiz')+RS('quiz');M.mini=1+tv('mini');M.kahvi=1+tv('kahvi')+RS('kahvi');M.rent=(1+tv('rent')+lv('rent')+RS('rent'))*bI('rent');M.stock=1+tv('stock');M.pizza=1+tv('pizza');M.club=(1+tv('club')+lv('club')+RS('club'))*bI('club');
 M.off=cl(.5+tv('off')+lv('off')+RS('off'),0,1.8);M.offCap=(10+(S.tree.yo||0)*2)*3600;M.proj=Math.min(.08,tv('proj')+lv('proj'));M.event=1+lv('event')+RS('event');M.tap=1+lv('tap')+RS('tap');M.vote=1+lv('votes');M.slots=3+(S.tree.jory||0);
 let man=0,total=0;M.biz={};
 for(const z of D.biz){const b=S.biz[z.id];if(!b||!b.n){M.biz[z.id]=0;continue}
  let v=b.n*z.ips*G.mile(b.n)*Math.pow(EC.upX,b.up||0)*(1+.25*Math.max(0,(b.ml||0)-1))*(z.r<5?M.alaj:M.naap)*(1+.5*(S.proj[z.r]||0));
  const rl=lv('reg'+z.r);if(rl)v*=1+rl;if(S.boost&&S.boost.id===z.id&&S.boost.end>t)v*=3;
  v*=M.all*M.buff;M.biz[z.id]=v;total+=v;if(b.ml)man+=v}
 M.base=man;M.full=total;
 let rp=0;for(const p of D.prop){const q=S.prop[p.id];if(q)rp+=G.rentPct(p,q)}M.rentPct=rp*M.rent;
 let pp=0;for(const p of D.pizzeria){const q=S.pizza[p.id];if(q&&q.inv)pp+=G.pizPct(p,q)}M.pizPct=pp*M.pizza;
 M.rentIps=man*M.rentPct;M.pizIps=man*M.pizPct;M.ips=man+M.rentIps+M.pizIps;
 if(M.ips/Math.max(1,M.buff)>S.best)S.best=M.ips/Math.max(1,M.buff);dirty=0;lastM=t;return M}
G.M=()=>dirty||now()-lastM>500?calc():M;
const mins=G.mins=m=>Math.max(10*m,Math.max(S.best,G.M().ips/Math.max(1,M.buff))*60*m); // palkinto: m minuutin tulot
const minsC=G.minsC=m=>Math.max(mins(m),S.cash*Math.min(.35,.03*m)); // hinta: vähintään siivu kassasta, ettei mikään ole ilmaista
G.earn=(v,quiet)=>{if(!(v>0))return;S.cash+=v;S.run+=v;S.tot+=v};
G.addKahvi=(n,raw)=>{n=Math.max(1,Math.round(n*(raw?1:G.M().kahvi)));S.kahvi+=n;inc('kahvi',n);return n};
G.pay=c=>S.cash>=c?(S.cash-=c,true):false;
// ---------- yritykset ----------
G.bizOpen=z=>z.r<S.reg;
G.cost=(z,n)=>{const b=S.biz[z.id],l=b?b.n:0;return z.cost*G.M().cost*Math.pow(z.g,l)*(Math.pow(z.g,n)-1)/(z.g-1)};
G.maxN=z=>{const b=S.biz[z.id],l=b?b.n:0,c=z.cost*G.M().cost*Math.pow(z.g,l);return Math.max(0,Math.floor(Math.log(S.cash*(z.g-1)/c+1)/Math.log(z.g)+1e-9))};
G.buy=(z,n)=>{if(!G.bizOpen(z)||n<1)return 0;const c=G.cost(z,n);if(!G.pay(c))return 0;const b=S.biz[z.id]||={n:0,p:0,ml:0,up:0};const a=G.mile(b.n);if(!b.n)emit('open',z);b.n+=n;S.bl[z.id]=Math.max(S.bl[z.id]||0,b.n);inc('lvl',n);dirty=1;if(G.mile(b.n)>a)emit('mile',z,b.n);return n};
G.upNext=z=>{const b=S.biz[z.id];return b?z.up[b.up||0]||null:null};
G.upCost=u=>u.cost*G.M().cost;
G.buyUp=z=>{const u=G.upNext(z),b=S.biz[z.id];if(!u||b.n<u.lv||!G.pay(G.upCost(u)))return false;b.up=(b.up||0)+1;inc('ups');dirty=1;emit('up',z,u);return true};
G.mgrCost=z=>z.cost*EC.mgr*G.M().cost;G.mgrKahvi=z=>{const l=S.biz[z.id]?.ml||0;return l?Math.round(8*Math.pow(1.7,l-1)):0};
G.buyMgr=z=>{const b=S.biz[z.id];if(!b||!b.n)return false;if(!b.ml){if(!G.pay(G.mgrCost(z)))return false;b.ml=1;inc('mgr')}else{const c=G.mgrKahvi(z);if(b.ml>=10||S.kahvi<c)return false;S.kahvi-=c;b.ml++}dirty=1;emit('mgr',z,b.ml);return true};
G.tapBiz=z=>{const b=S.biz[z.id];G.crit=1;if(!b||!b.n)return 0;G.M();if(b.ml){const q=Math.random();G.crit=q<.0015?150:q<.03?12:1;const v=M.biz[z.id]*.4*M.tap*G.crit;G.earn(v);inc('taps');return v}if(!b.run){b.run=1;b.p=b.p||0;inc('taps')}else{b.p+=.12*M.tap;}return 0};
// ---------- suurhankkeet ----------
G.phase=r=>{const p=S.proj[r.i];if(p>=3)return null;const a=r.ph[p];return{p,n:a[0],min:a[1],pop:a[2],cost:r.phCost[p]*(G.M().cost),lv:r.phLv[p],dur:a[1]*60*(1-M.proj),needPop:r.i===7&&p===2,needMood:r.i===7&&p===2?60:0}};
G.regLv=r=>r.biz.reduce((s,z)=>s+(S.biz[z.id]?.n||0),0);
G.canPhase=r=>{const f=G.phase(r);if(!f||S.pa||r.i>=S.reg)return false;return S.cash>=f.cost&&G.regLv(r)>=f.lv&&(!f.needPop||G.pop()>=D.goal)&&(!f.needMood||!S.x||S.x.city.mood>=60)};
G.startPhase=r=>{if(!G.canPhase(r))return false;const f=G.phase(r);S.cash-=f.cost;const t=now();S.pa={r:r.i,p:f.p,start:t,end:t+f.dur*1000};inc('phase');emit('phase',r,f);return true};
function doneProj(){const a=S.pa;if(!a||now()<a.end)return;S.pa=null;const r=D.reg[a.r];S.proj[a.r]=a.p+1;dirty=1;S.packs+=1;G.addKahvi(6+4*a.r+4*a.p,1);
 if(a.p===2){if(a.r<7){S.reg=Math.max(S.reg,a.r+2);emit('region',D.reg[a.r+1])}else if(!S.won){S.won=1;S.wonAt=now();S.wonPlay=S.play;emit('win')}}
 emit('phaseDone',r,a.p)}
G.pop=()=>{let p=D.startPop;D.reg.forEach((r,i)=>{for(let k=0;k<S.proj[i];k++)p+=r.ph[k][2]});let l=0;for(const k in S.bl)l+=S.bl[k];p+=l*2.4+Object.keys(S.ach).length*250+S.troph*80+G.maineLv()*800+(S.c.quizRight||0)*4;return Math.floor(p)};
// ---------- vaalit (prestige) ----------
G.voteGain=()=>{const e=S.run;if(e<1e8)return 0;const L=Math.log10(e/1e8);return Math.max(0,Math.floor((10*Math.pow(1+L,EC.vp||1.5)-S.votesTot*.35)*G.M().vote))};
G.elect=()=>{const n=G.voteGain();if(n<1||S.bank.loan>0)return 0;S.votes+=n;S.votesTot+=n;S.term++;inc('elect');S.hist.push([S.term,Math.round((now()-S.termAt)/1000),n]);if(S.hist.length>30)S.hist.shift();S.termAt=now();const keep={};
 for(const k in S.biz)keep[k]={n:0,p:0,ml:S.biz[k].ml&&S.biz[k].ml>1?S.biz[k].ml:0,up:0};S.biz=keep;S.run=0;S.best=0;
 const a=S.tree.alku||0;S.cash=D.biz[0].cost*1.01+(a?D.reg[Math.min(S.reg-1,Math.ceil(a/1.4))].biz[0].cost*Math.pow(4,a):0);
 for(const k in S.stock)if(S.stock[k].q){S.stock[k].q=0;S.stock[k].avg=0}S.orders={};S.bank.sav=0;S.bank.term=[];dirty=1;emit('elect',n);return n};
G.treeCost=n=>Math.round(n.c*Math.pow(n.m,S.tree[n.id]||0));G.treeOpen=n=>!n.req||(S.tree[n.req]||0)>0;
G.buyTree=n=>{const c=G.treeCost(n);if((S.tree[n.id]||0)>=n.max||!G.treeOpen(n)||S.votes<c)return false;S.votes-=c;S.tree[n.id]=(S.tree[n.id]||0)+1;inc('tree');dirty=1;return true};
// ---------- johtoryhmä ----------
G.leadOpen=l=>l.r<S.reg-1||(l.r<S.reg&&S.proj[l.r]>=1)||S.lead[l.id];
G.leadCost=l=>Math.round(10*Math.pow(1.65,S.lead[l.id]||0)*(1+l.r*.35));
G.buyLead=l=>{const c=G.leadCost(l);if(!G.leadOpen(l)||(S.lead[l.id]||0)>=10||S.kahvi<c)return false;S.kahvi-=c;S.lead[l.id]=(S.lead[l.id]||0)+1;if(S.team.length<G.M().slots&&!S.team.includes(l.id))S.team.push(l.id);inc('leadUp');dirty=1;return true};
G.team=l=>{const i=S.team.indexOf(l.id);if(i>=0)S.team.splice(i,1);else if(S.lead[l.id]&&S.team.length<G.M().slots)S.team.push(l.id);else return false;dirty=1;return true};
G.cdLeft=l=>Math.max(0,((S.cd[l.id]||0)-now())/1000);
G.act=l=>{if(!S.team.includes(l.id)||G.cdLeft(l)>0)return null;const [t,x,d]=l.act,L=S.lead[l.id];S.cd[l.id]=now()+(720-L*24)*1000;inc('act');let r;
 if(t==='inc'||t==='rent'||t==='club')G.buffAdd('L'+l.id,l.at,t,x,d*(1+L*.05),null,l.id),r=`×${x} · ${Math.round(d*(1+L*.05))} s`;
 if(t==='cash'){const v=mins(x*(1+L*.1));G.earn(v);r=v}if(t==='quiz'){S.q.next=now();r='Tietovisa auki!'}if(t==='pack'){S.packs+=1+(L>=6);r='Tarrapussi'}if(t==='event'){emit('events',x+(L>>1));r='Kartalla kuhisee!'}
 dirty=1;return r};
G.buffAdd=(id,n,t,x,sec,ic,av)=>{const o=S.buff.find(b=>b.id===id),e=now()+sec*1000;if(o){o.end=Math.max(o.end,e);o.x=Math.max(o.x,x)}else S.buff.push({id,n,t,x,end:e,s:now(),ic,av});dirty=1};
// ---------- tarrat ----------
const allSt=()=>D.album.flatMap((p,i)=>i<8&&i>=S.reg?[]:p.items.map(x=>[p,x]));
G.openPack=()=>{if(S.packs<1)return null;S.packs--;inc('packs');S.packSince++;const A=allSt(),out=[];for(let i=0;i<4;i++){let c=pick(A);if(S.packSince>=2&&i===3||Math.random()<.22){const m=A.filter(([p,x])=>!S.st[p.id+':'+x.id]&&!out.some(o=>o.k===p.id+':'+x.id));if(m.length)c=pick(m)}
  const k=c[0].id+':'+c[1].id,nw=!S.st[k];S.st[k]=(S.st[k]||0)+1;if(nw)S.packSince=0;const kv=nw?0:2;if(kv)S.kahvi+=kv;out.push({k,p:c[0],x:c[1],nw,kv,shiny:c[0].id==='erikois'})}dirty=1;
 for(const p of D.album)if(out.some(o=>o.p===p)&&p.items.every(i=>S.st[p.id+':'+i.id])&&!S.c['page'+p.id]){S.c['page'+p.id]=1;inc('pages');emit('page',p)}return out};
// ---------- tietovisa & minipelit ----------
G.quizDone=(right,n)=>{S.q.n++;S.q.right+=right;inc('quizRight',right);if(right===n){S.q.perfect++;inc('perfect')}S.q.next=now()+rnd(210,300)*1000;const q=G.M().quiz,x=1.5+right*.3,sec=(40+right*22)*q;
 const cash=mins(right*.6*q),k=G.addKahvi((1+right*1.4)*q);G.earn(cash);if(right>=3)G.buffAdd('visa','Visavire','inc',x,sec,'brain');let pk=0;if(right===n){pk=1;S.packs++}dirty=1;return{cash,k,x:right>=3?x:0,sec,pk}};
G.miniLeft=id=>Math.max(0,((S.miniCd[id]||0)-now())/1000);
G.miniDone=(id,score,stars)=>{const o=S.mini[id]||={hi:0,n:0,st:0};o.n++;const rec=score>o.hi;o.hi=Math.max(o.hi,score);o.st=Math.max(o.st,stars);inc('mini');inc('stars',stars);const full=G.miniLeft(id)<=0;if(full)S.miniCd[id]=now()+240e3;const q=G.M().mini*(full?1:.12);const cash=mins(stars*.9*q),k=stars&&full?G.addKahvi(stars*2*G.M().mini):0;G.earn(cash);let pk=0;if(stars===3&&full){pk=1;S.packs++}return{cash,k,pk,rec,full}};
// ---------- pörssi ----------
function initStock(){for(const a of D.stock){const o=S.stock[a.id]||={p:a.p*rnd(.85,1.15),f:a.p,q:0,avg:0,m:0,h:[]};if(!o.h.length){let p=o.p*rnd(.75,1.2);for(let i=0;i<44;i++){const c=[p,0,0,0];let hi=p,lo=p;for(let j=0;j<8;j++){p*=1+(Math.random()-.5)*a.v*1.6;hi=Math.max(hi,p);lo=Math.min(lo,p)}c[1]=hi;c[2]=lo;c[3]=p;o.h.push(c)}o.p=p;o.f=p;o.ct=0}}}
const gauss=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.283*Math.random());
function stockStep(k=1){const mk=gauss()*.0016*Math.sqrt(k);for(const a of D.stock){const o=S.stock[a.id];o.m=(o.m||0)*Math.pow(.97,k)+gauss()*a.v*.05;let sh=0;for(const e of S.pend)if(e.go<=0&&(e.t===a.id||e.t===a.s||e.t==='*'))sh+=e.x/e.len;
  o.f*=1+gauss()*a.v*.22*Math.sqrt(k)+.00004*k;o.f=cl(o.f,a.p*.12,a.p*14);const old=o.p;o.p*=1+(o.f/o.p-1)*Math.min(.5,.006*k)+(o.m+mk+gauss()*a.v*.42)*Math.sqrt(k)+sh*k;if(Math.random()<.0009*k)o.p*=1+gauss()*a.v*7;o.p=cl(o.p,a.p*.05,a.p*30);
  if(sh)o.f*=1+sh*k*.6;const c=o.h[o.h.length-1];c[1]=Math.max(c[1],o.p);c[2]=Math.min(c[2],o.p);c[3]=o.p;o.ct=(o.ct||0)+k;if(o.ct>=8){o.ct=0;o.h.push([o.p,o.p,o.p,o.p]);if(o.h.length>60)o.h.shift()}
  const od=S.orders[a.id];if(od&&o.q){if(od.sl&&o.p<=od.sl){const r=G.sell(a.id,1);delete S.orders[a.id];emit('order',a,'Stop-myynti',r)}else if(od.tp&&o.p>=od.tp){const r=G.sell(a.id,1);delete S.orders[a.id];emit('order',a,'Tavoitemyynti',r)}}}
 S.pend.forEach(e=>{if(e.go>0)e.go-=k;else e.left-=k});S.pend=S.pend.filter(e=>e.go>0||e.left>0);
 for(const t of['m','k']){S.pIdx[t]=cl(S.pIdx[t]*(1+gauss()*.0022*Math.sqrt(k))+(1.05-S.pIdx[t])*.0006*k,.55,2.1)}}
G.news=()=>{const n=pick(D.news.filter(x=>!S.news.slice(0,6).some(y=>y.t===x[0])));S.news.unshift({t:n[0],k:n[1],at:now()});if(S.news.length>14)S.news.pop();const ok=Math.random()<n[4],len=Math.round(rnd(10,26));S.pend.push({t:n[1],x:n[2]*n[3]*(ok?rnd(.6,1.25):-rnd(.2,.6)),len,left:len,go:Math.round(rnd(3,12))});emit('news',S.news[0])};
G.stockCap=()=>mins(18)*G.M().stock;G.FEE=.004;
G.stockVal=()=>D.stock.reduce((s,a)=>s+S.stock[a.id].q*S.stock[a.id].p,0);
G.buyStock=(id,amt)=>{const o=S.stock[id];amt=Math.min(amt,S.cash,Math.max(0,G.stockCap()-o.q*o.p));if(!(amt>0))return 0;const q=amt*(1-G.FEE)/o.p;S.cash-=amt;o.avg=(o.avg*o.q+amt)/(o.q+q);o.q+=q;inc('trades');return amt};
G.sell=(id,fr)=>{const o=S.stock[id];if(!o.q)return null;const q=o.q*fr,v=q*o.p*(1-G.FEE),pr=v-q*o.avg;S.cash+=v;o.q-=q;if(o.q*o.p<1e-6||fr>=1){o.q=0;o.avg=0;delete S.orders[id]}inc('trades');if(pr>0){inc('profit',pr);inc('wins$')}S.c.bestTrade=Math.max(S.c.bestTrade||0,v>0?pr/(v-pr||1):0);return{v,pr}};
// ---------- pankki ----------
G.TERM=[[10,.05],[30,.17],[60,.38]];G.savCap=()=>mins(25);G.loanMax=()=>mins(8+S.bank.rep*2);
G.dep=f=>{const v=Math.min(S.cash*f,Math.max(0,G.savCap()-S.bank.sav));if(v<=0)return 0;S.cash-=v;S.bank.sav+=v;inc('bank');return v};G.wd=()=>{const v=S.bank.sav;S.cash+=v;S.bank.sav=0;return v};
G.termDep=(i,f)=>{if(S.bank.term.length>=3)return 0;const v=Math.min(S.cash*f,mins(20));if(v<=0)return 0;S.cash-=v;S.bank.term.push({v,r:G.TERM[i][1],s:now(),end:now()+G.TERM[i][0]*6e4});inc('bank');return v};
G.termTake=i=>{const t=S.bank.term[i];if(!t)return 0;const ok=now()>=t.end,v=t.v*(ok?1+t.r:.97);S.bank.term.splice(i,1);S.cash+=v;if(ok)S.tot+=v-t.v;return v};
G.loan=f=>{if(S.bank.loan>0)return 0;const v=G.loanMax()*f;S.cash+=v;S.bank.loan=v*1.03;S.bank.lp=v;inc('loans');return v};G.repay=()=>{const v=S.bank.loan;if(!v||S.cash<v)return false;S.cash-=v;S.bank.loan=0;S.bank.rep=Math.min(10,S.bank.rep+1);inc('repaid');return true};
// ---------- kiinteistöt ----------
G.propOpen=()=>S.reg>=2;const own=()=>Object.keys(S.prop).length;G.propOwn=own;
G.propPrice=p=>minsC(3+p.i*2.2+own()*1.3)*S.pIdx[p.t];
G.propQ=(p,q)=>1+D.reno.reduce((s,r)=>s+(q.r.includes(r.id)?r.v:0),0);
G.rate=(p,q)=>cl(2.4+(G.propQ(p,q)-1)*1.15+(q.cond-.6)*1.2-(q.pr-1)*1.1,1,5);
G.season=t=>.5+.5*Math.sin(now()/1000/420+(t==='m'?0:2.4));
G.occ=(p,q)=>cl(.42+G.rate(p,q)*.11+G.season(p.t)*.24-(q.pr-1)*.62,.04,1);
G.rentPct=(p,q)=>(.012+.0022*p.i)*G.propQ(p,q)*q.pr*G.occ(p,q)*(.4+.6*q.cond);
G.buyProp=p=>{const c=G.propPrice(p);if(S.prop[p.id]||!G.propOpen()||!G.pay(c))return false;S.prop[p.id]={paid:c,idx:S.pIdx[p.t],r:[],pr:1,cond:.8,rv:[]};inc('props');dirty=1;return true};
G.renoCost=(p,q,r)=>Math.max(q.paid*.2,minsC(1.1+r.v*4));G.buyReno=(p,r)=>{const q=S.prop[p.id];const c=G.renoCost(p,q,r);if(q.r.includes(r.id)||!G.pay(c))return false;q.r.push(r.id);q.paid+=c*.8;q.cond=Math.min(1,q.cond+.1);inc('reno');dirty=1;return true};
G.propVal=(p,q)=>q.paid*(S.pIdx[p.t]/q.idx)*(.6+.36*q.cond);G.sellProp=p=>{const q=S.prop[p.id],v=G.propVal(p,q);S.cash+=v;delete S.prop[p.id];inc('sold');dirty=1;return v};
G.fixCost=(p,q)=>minsC(.25+(1-q.cond)*1.6);G.fix=p=>{const q=S.prop[p.id];if(!G.pay(G.fixCost(p,q)))return false;q.cond=1;dirty=1;return true};
// ---------- pizzeriat, arvostelut, hyväntekeväisyys ----------
const pz=id=>S.pizza[id]||={inv:0,gr:0,eat:[0,0,0],stars:0};G.pz=pz;
G.taste=(p,i)=>{const m=p.m[i];return(m[2]+m[3]+m[4])/3};G.pizScore=p=>p.m.reduce((s,m,i)=>s+G.taste(p,i),0)/3+(p.real?0:Math.min(.6,(S.pizza[p.id]?.gr||0)*.06));
G.pizLv=q=>Math.min(10,Math.floor(Math.sqrt((q.gr||0)/2)));
G.pizPct=(p,q)=>q.inv*.0045*(1+G.pizLv(q)*.35)*(p.real?1.8:1);
G.pizInvCost=(p,q)=>minsC((1.2+q.inv*1.1)*(p.real?.8:1));G.invPiz=p=>{const q=pz(p.id);if(q.inv>=10||!G.pay(G.pizInvCost(p,q)))return false;q.inv++;q.gr+=1;inc('pizInv');dirty=1;return true};
G.eatCost=(p,i)=>minsC(p.m[i][5]/60);G.eat=(p,i)=>{const q=pz(p.id);if((S.eatCd||0)>now()||!G.pay(G.eatCost(p,i)))return null;S.eatCd=now()+45e3;q.eat[i]++;q.gr+=.34;inc('eat');const t=G.taste(p,i),x=1+t*.035;S.buff=S.buff.filter(b=>b.t!=='pizza');G.buffAdd('pizza',p.m[i][0],'pizza',x,170,'pizza');return{x,t}};
G.maineLv=()=>Math.floor(Math.sqrt((S.maine||0)/3));G.donCost=()=>minsC(2.2);
G.donate=(id,pid)=>{if((S.donCd||0)>now()||!G.pay(G.donCost()))return null;S.donCd=now()+75e3;const a=G.maineLv();S.maine+=1;S.don++;inc('donate');if(pid)pz(pid).gr+=3;const k=G.addKahvi(2);dirty=1;return{k,up:G.maineLv()>a}};
G.review=(id,o)=>{const nw=!S.rev[id];S.rev[id]={...o,at:now()};if(nw){inc('review');S.maine+=.34;const k=G.addKahvi(2);dirty=1;return k}return 0};
// ---------- seurat ----------
const cb=id=>S.club[id]||={sp:0,u:[0,0,0]};G.cb=cb;G.clubStr=c=>{const q=cb(c.id);return c.s+q.sp*3+q.u.reduce((a,b)=>a+b,0)*2.4};
G.spCost=c=>minsC(1.5+cb(c.id).sp*2.4);G.sponsor=c=>{const q=cb(c.id);if(q.sp>=5||!G.pay(G.spCost(c)))return false;q.sp++;inc('sponsor');return true};
G.cuCost=(c,i)=>minsC(.7+cb(c.id).u[i]*.8);G.clubUpg=(c,i)=>{const q=cb(c.id);if(!q.sp||q.u[i]>=10||!G.pay(G.cuCost(c,i)))return false;q.u[i]++;inc('clubUp');return true};
const tab=id=>S.season.tab[id]||={p:0,w:0,d:0,l:0,f:0,a:0};G.tab=tab;
function round(quiet){const s=S.season,n=8,r=s.round%7,ids=D.club.map(c=>c.id);const rot=[ids[0],...ids.slice(1).map((_,i)=>ids[1+(i+r)%7])];const res=[];
 for(let i=0;i<4;i++){const a=D.club.find(c=>c.id===rot[i]),b=D.club.find(c=>c.id===rot[n-1-i]);const e=1/(1+Math.pow(10,(G.clubStr(b)-G.clubStr(a))/28));let ga=0,gb=0;for(let k=0;k<9;k++){if(Math.random()<.22*e*2)ga++;if(Math.random()<.22*(1-e)*2)gb++}const A=tab(a.id),B=tab(b.id);A.f+=ga;A.a+=gb;B.f+=gb;B.a+=ga;if(ga>gb){A.w++;A.p+=3;B.l++}else if(gb>ga){B.w++;B.p+=3;A.l++}else{A.d++;B.d++;A.p++;B.p++}
  let rew=0;for(const[c,w]of[[a,ga>gb],[b,gb>ga]]){const q=cb(c.id);if(q.sp&&w){rew+=mins(.12*q.sp)*G.M().club;inc('clubWin')}}if(rew){G.earn(rew)}res.push({a:a.id,b:b.id,ga,gb,rew})}
 s.last=res;s.round++;if(s.round>=14){const w=G.table()[0].c;const q=cb(w.id);const mine=q.sp>0;if(mine){S.troph++;inc('champ');G.addKahvi(15);S.packs++;dirty=1}if(!quiet)emit('champ',w,mine);s.champ=w.id;s.round=0;s.n++;s.tab={}}else if(!quiet)emit('round',res)}
G.table=()=>D.club.map(c=>({c,t:tab(c.id)})).sort((x,y)=>y.t.p-x.t.p||(y.t.f-y.t.a)-(x.t.f-x.t.a)||y.t.f-x.t.f);
// ---------- viestit ----------
G.mailPick=()=>{let c=D.mail.map((m,i)=>i).filter(i=>!S.mail.seen.includes(i));if(!c.length){S.mail.seen=[];c=D.mail.map((m,i)=>i)}const i=pick(c);S.mail.seen.push(i);S.mail.cur=i;emit('mail',D.mail[i]);return i};
G.mailAns=trust=>{const m=D.mail[S.mail.cur];if(!m)return null;S.mail.cur=null;S.mail.t=rnd(300,540);const ok=trust?!m.s:!!m.s;if(ok){S.mail.right++;inc('mailOk');const v=mins(1.6);G.earn(v);const k=G.addKahvi(3);return{ok,m,v,k}}S.mail.wrong++;const v=trust?Math.min(S.cash*.12,mins(4)):0;S.cash-=v;return{ok,m,v:-v}};
// ---------- kuntalaisaloitteet: pieniä valintoja, joilla on seurauksia ----------
G.aloReady=()=>S.reg>=1&&now()>=S.al.next&&g.ALOITE;
G.aloPick=()=>{const A=g.ALOITE;let c=A.map((a,i)=>i).filter(i=>A[i][5]<S.reg&&!S.al.seen.includes(i));if(!c.length){S.al.seen=[];c=A.map((a,i)=>i).filter(i=>A[i][5]<S.reg)}return pick(c)};
G.aloDone=(i,c)=>{const a=g.ALOITE[i],v=a[3+c],e=v[2],o={t:v[1]};S.al.seen.push(i);S.al.n++;S.al.next=now()+rnd(420,660)*1000;inc('alo');if(e.k)o.k=G.addKahvi(e.k);if(e.m){o.v=mins(e.m);G.earn(o.v)}if(e.b){G.buffAdd('alo',a[1],'inc',e.b[0],e.b[1],null,a[0]);o.b=e.b}if(e.n){S.maine+=e.n;o.n=e.n}if(e.p){S.packs+=e.p;o.pk=e.p}dirty=1;return o};
// ---------- ostoapuri: ostaa järkevimmän kohteen, johon rahat riittävät ----------
G.bestBuy=(lim,reg)=>{const M=G.M();let b=null;for(const z of D.biz){if(!G.bizOpen(z))break;if(reg!=null&&z.r!==reg)continue;const s=S.biz[z.id],n=s?s.n:0;const add=(k,c,d,f)=>{if(!(d>0)||c>lim)return;const v=c/d;if(!b||v<b.v)b={v,c,f,z,k}};
 const per=n?M.biz[z.id]/n/G.mile(n):z.ips*M.all*M.buff*(z.r<5?M.alaj:M.naap)*(1+.5*S.proj[z.r]),nm=G.nextMile(n),k=nm-n;add('lvl',G.cost(z,1),per*G.mile(n),()=>G.buy(z,1));add('lvl',G.cost(z,k),per*(nm*G.mile(nm)-n*G.mile(n)),()=>G.buy(z,k));
 if(n){const u=G.upNext(z);if(u&&n>=u.lv)add('up',G.upCost(u),M.biz[z.id]*(EC.upX-1),()=>G.buyUp(z));if(!s.ml)add('mgr',G.mgrCost(z),M.biz[z.id]*3,()=>G.buyMgr(z))}}return b};
G.smart=(share,reg,max=80)=>{let left=S.cash*share,n=0,spent=0;while(n<max){const b=G.bestBuy(Math.min(left,S.cash),reg);if(!b)break;const c=S.cash;b.f();const d=c-S.cash;if(!(d>0))break;left-=d;spent+=d;n++}return{n,spent}};
// ---------- mittarit, tehtävät, saavutukset ----------
const mt=G.mt={tot:()=>S.tot,reg:()=>S.reg,mgr:()=>D.biz.filter(z=>S.biz[z.id]?.ml).length,pop:()=>G.pop(),term:()=>S.term,votes:()=>S.votesTot,stick:()=>Object.keys(S.st).length,leads:()=>Object.keys(S.lead).length,propN:own,ips:()=>G.M().ips,biz:()=>D.biz.filter(z=>S.biz[z.id]?.n).length,phaseN:()=>S.proj.reduce((a,b)=>a+b,0),pizTry:()=>D.pizzeria.reduce((s,p)=>s+(S.pizza[p.id]?.eat.filter(x=>x).length||0),0),maineLv:()=>G.maineLv(),streakN:()=>S.streak.n,maxLv:()=>Math.max(0,...Object.values(S.bl)),sav:()=>S.bank.sav+S.bank.term.length,play:()=>S.play/3600,troph:()=>S.troph,spN:()=>D.club.filter(c=>S.club[c.id]?.sp).length,stockV:()=>G.stockVal()>0?1:0,win:()=>S.won,alo:()=>S.c.alo||0};
G.metric=k=>k.startsWith('lv:')?(S.bl[k.slice(3)]||0):k.startsWith('own:')?(S.biz[k.slice(4)]?.ml?1:0):k.startsWith('eat:')?(S.pizza[k.slice(4)]?.eat.reduce((a,b)=>a+b,0)||0):k.startsWith('piz:')?(S.pizza[k.slice(4)]?.inv||0):k.startsWith('sp:')?(S.club[k.slice(3)]?.sp||0):mt[k]?mt[k]():(S.c[k]||0);
const Q=(t,m,n,k,go)=>({t,m,n,k,go});
G.quests=[Q('Osta munkkikärry kuntoon: 5 tasoa','lv:munkki',5,3,'b:munkki'),Q('Palkkaa Munkki-Maija hoitamaan kärryä','own:munkki',1,4,'b:munkki'),Q('Avaa Saukonkylän sali','lv:sali',1,3,'b:sali'),Q('Osta ensimmäinen päivitys','ups',1,4,'biz'),Q('Aloita Saukonkylän suurhanke','phase',1,5,'proj'),Q('Nappaa 2 sattumusta kartalta','pops',2,4,'map'),Q('Pelaa minipeli: Mopolla Pysäkille','mini',1,5,'mini'),Q('Vastaa oikein 3 visakysymykseen','quizRight',3,6,'quiz'),Q('Avaa tarrapussi','packs',1,5,'album'),
Q('Munkkikärry tasolle 50','lv:munkki',50,5,'b:munkki'),Q('Juttele kyläläisen kanssa','talk',1,5,'talk'),Q('Kehitä ensimmäinen kunnan palvelu','svN',1,6,'city'),Q('Anna itsellesi nimi profiilissa','named',1,6,'profile'),Q('Istu valtuuston kokouksessa','mot',1,6,'city'),Q('Pelaa puhelinpeli','pg',1,6,'phone'),Q('Ota ensimmäinen johtaja johtoryhmään','leads',1,6,'lead'),Q('Arvaa 5 huhua','rumor',5,6,'local'),Q('Katso ensimmäinen mainos','ad',1,6,'ads'),Q('Osallistu tapahtumaan','evj',1,7,'map'),Q('Vapauta Kurejoki','reg',2,10,'proj'),
Q('Osta ensimmäinen osake','trades',1,6,'stock'),Q('Osta mökki tai asunto vuokralle','props',1,8,'prop'),Q('Tee yksi remontti','reno',1,6,'prop'),Q('Palkkaa 8 johtajaa yrityksiin','mgr',8,8,'biz'),Q('Kirjoita 3 arvostelua','review',3,6,'rev'),Q('Opi 5 murresanaa','wordN',5,8,'local'),Q('Julkaise jotain puhelimella','post',1,6,'phone'),Q('Pyöräytä onnenpyörää','spin',1,6,'wheel'),Q('Valmistuta 2 kehityshanketta','rsN',2,10,'city'),Q('Nosta palveluja yhteensä 10 tasoa','svN',10,10,'city'),Q('Vapauta Alajärven keskusta','reg',3,12,'proj'),
Q('Maista Pizzeria Albertin pizzaa','eat:albert',1,6,'pizza'),Q('Sijoita Pizzeria Albertiin','piz:albert',1,8,'pizza'),Q('Tue Alajärven Ankkureita','sp:ankkurit',1,8,'club'),Q('Voita ensimmäiset vaalit','term',1,12,'elect'),Q('Osta strategia äänillä','tree',2,8,'elect'),Q('Lahjoita hyväntekeväisyyteen 3 kertaa','donate',3,8,'pizza'),Q('Paljasta 2 huijausta tai aitoa viestiä','mailOk',2,8,'mail'),Q('Löydä 3 kätköä kartalta','findN',3,10,'local'),Q('Ratkaise 2 poliisikeikkaa','polN',2,10,'local'),Q('Lue 10 oikeaa uutista','newsN',10,10,'local'),Q('Pysäkki tasolle 50','lv:pysakki',50,8,'b:pysakki'),Q('Istu 10 valtuuston kokouksessa','mot',10,12,'city'),Q('Nouse tasolle 12','lvl2',12,12,'profile'),Q('Vapauta Hoisko ja Luoma-aho','reg',4,16,'proj'),
Q('Kerää 20 eri tarraa','stick',20,10,'album'),Q('Omista 4 vuokrakohdetta','propN',4,12,'prop'),Q('Maista 6 eri pizzaa','pizTry',6,12,'pizza'),Q('Tee 10 pörssikauppaa','trades',10,10,'stock'),Q('Kuule 20 eri huhua','rumN',20,12,'local'),Q('Pelaa 20 puhelinpeliä','pg',20,12,'phone'),Q('Hanki 60 seuraajaa InstaGrammaan','fol',60,12,'phone'),Q('Käy 6 eri tapahtumassa','evN',6,14,'map'),Q('Nosta palveluja yhteensä 25 tasoa','svN',25,14,'city'),Q('Pelaa 7 päivää putkeen','streakB',7,20,'day'),Q('Vapauta Lehtimäki','reg',5,20,'proj'),
Q('Kerää 25 minipelitähteä','stars',25,14,'mini'),Q('Vastaa oikein 60 kysymykseen','quizRight',60,15,'quiz'),Q('Voita 15 ottelua sponsorina','clubWin',15,14,'club'),Q('Löydä 12 kätköä','findN',12,16,'local'),Q('Opi 15 murresanaa','wordN',15,16,'local'),Q('Näe 10 eri mainosta','adsU',10,14,'ads'),Q('Avaa 2 salasanaa','codeN',2,14,'local'),Q('Valmistuta 8 kehityshanketta','rsN',8,18,'city'),Q('Palvelut vähintään tasolla 4','svMin',4,20,'city'),Q('Vapauta Kivijärvi','reg',6,26,'proj'),
Q('Käy 5 vaalikautta','term',5,20,'elect'),Q('Omista 8 vuokrakohdetta','propN',8,20,'prop'),Q('Kerää 40 eri tarraa','stick',40,20,'album'),Q('Ratkaise 8 poliisikeikkaa','polN',8,20,'local'),Q('Lue 25 oikeaa uutista','newsN',25,18,'local'),Q('Juttele 25 kyläläisen kanssa','talk',25,20,'talk'),Q('Pelaa 14 päivää putkeen','streakB',14,30,'day'),Q('Istu 40 valtuuston kokouksessa','mot',40,24,'city'),Q('Vapauta Alavus ja Tuuri','reg',7,32,'proj'),
Q('Nallenpesän leipomo tasolle 100','lv:nalle',100,20,'b:nalle'),Q('Veljekset Keskinen tasolle 100','lv:tuuri',100,24,'b:tuuri'),Q('Hanki 400 seuraajaa InstaGrammaan','fol',400,24,'phone'),Q('Löydä 25 kätköä','findN',25,26,'local'),Q('Kuule 45 eri huhua','rumN',45,26,'local'),Q('Valmistuta 16 kehityshanketta','rsN',16,30,'city'),Q('Palvelut vähintään tasolla 8','svMin',8,34,'city'),Q('Saa 4 juhlapäiväyllätystä','holN',4,30,'hol'),Q('Vapauta Seinäjoki','reg',8,40,'proj'),
Q('Nouse tasolle 28','lvl2',28,30,'profile'),Q('Opi kaikki 30 murresanaa','wordN',30,40,'local'),Q('Löydä kaikki 40 kätköä','findN',40,50,'local'),Q('Pelaa 30 päivää putkeen','streakB',30,60,'day'),Q('Nosta väkiluku 500 000:een','pop',5e5,30,'proj'),Q('Pidä mieliala 85 prosentissa','mood',85,30,'city'),Q('Kerää 700 000 asukasta','pop',7e5,40,'proj'),Q('Valmistuta kaikki 24 kehityshanketta','rsN',24,60,'city'),Q('Tee Alajärvestä pääkaupunki','win',1,100,'proj')];
G.quest=()=>G.quests[S.quest]||null;G.questOk=()=>{const q=G.quest();return q&&G.metric(q.m)>=q.n};
G.questTake=()=>{if(!G.questOk())return null;const q=G.quest();S.quest++;const k=G.addKahvi(q.k,1),v=mins(1.2);G.earn(v);inc('questN');if(S.quest%5===0)S.packs++;return{k,v,pk:S.quest%5===0}};
const A=(id,n,d,m,list,ic)=>list.map((x,i)=>({id:id+i,n:Array.isArray(n)?n[i]:n+' '+['I','II','III','IV','V','VI','VII','VIII'][i],d:d.replace('#',typeof x==='number'&&x>=1e6?G.fmt(x):x.toLocaleString('fi-FI')),m,x,ic}));
const SFX=['','t','milj.','mrd','bilj.','brd','trilj.','trd','kvadr.','kvrd','kvint.','kvird','sekst.','sekrd','sept.','seprd','okt.','okrd','non.','nonrd','des.','desrd','undes.','undrd','duod.','duord','tred.','trerd'];
G.fmt=(v,d)=>{if(v===Infinity)return'∞';if(!(v>0))return v<0?'−'+G.fmt(-v,d):'0';if(v<1e3)return v<10?(Math.round(v*100)/100).toLocaleString('fi-FI',{maximumFractionDigits:d??2}):v<100?(Math.round(v*10)/10).toLocaleString('fi-FI'):Math.round(v).toLocaleString('fi-FI');if(S&&S.set.num&&v>=1e6)return v.toExponential(2).replace('e+','e').replace('.',',');if(v<1e6)return Math.floor(v).toLocaleString('fi-FI');const i=Math.floor(Math.log10(v)/3+1e-9),m=v/Math.pow(10,i*3);if(i>=SFX.length)return v.toExponential(2).replace('e+','e').replace('.',',');return m.toLocaleString('fi-FI',{maximumFractionDigits:m<10?2:m<100?1:0,minimumFractionDigits:0})+' '+SFX[i]};
G.time=s=>{s=Math.max(0,Math.ceil(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return h?h+' h '+m+' min':m?m+' min '+(x?x+' s':''):x+' s'};G.clock=s=>{s=Math.max(0,Math.ceil(s));const h=Math.floor(s/3600);return(h?h+':'+String(Math.floor(s%3600/60)).padStart(2,'0'):Math.floor(s/60))+':'+String(s%60).padStart(2,'0')};
G.achs=()=>G._a||=[...A('raha',['Pullarahat','Kesäduuni','Tuhatlappunen','Miljonääri','Miljardööri','Biljonääri','Rikkaampi kuin Tuuri','Rahasampo'],'Ansaitse yhteensä # €','tot',[100,5e3,1e5,1e6,1e9,1e15,1e24,1e36],'money-bag'),...A('biz','Yrittäjä','Avaa # yritystä','biz',[3,7,14,22,36,50,57],'briefcase'),...A('mgr','Pomojen pomo','Palkkaa # johtajaa','mgr',[1,5,14,29,43,57],'handshake'),...A('lvl','Kasvu-ura','Nosta yksi yritys tasolle #','maxLv',[25,50,100,200,300,400,500],'chart-increasing'),
...A('reg',['Kurejoen kautta','Aaltojen kaupunkiin','Humppaa Hoiskoon','Lakeuden Lappiin','Kukon laulun maille','Onnen maille','Lakeuden keskukseen'],'Avaa alue nro #','reg',[2,3,4,5,6,7,8],'world-map'),...A('visa',['Koululainen','Lukiolainen','Tietäjä','Professori','Kävelevä kirjasto'],'Vastaa oikein # kysymykseen','quizRight',[5,30,100,250,500],'brain'),...A('perf','Täydellinen visa','Vastaa kaikki oikein # kertaa','perfect',[1,10,30],'graduation-cap'),...A('mini','Peluri','Pelaa # minipeliä','mini',[1,15,50,120],'joystick'),...A('star','Tähtipelaaja','Kerää # minipelitähteä','stars',[10,50,150],'star'),
...A('pop',['Kylä kasvaa','Pikkukaupunki','Seinäjoen ohi','Tampereen kokoinen','Helsingin ohi'],'Väkiluku #','pop',[12e3,3e4,7e4,2.6e5,7e5],'houses'),...A('term',['Valtuutettu','Konkari','Ikuinen puheenjohtaja','Vaaliguru'],'Käy # vaalikautta','term',[1,5,12,25],'ballot-box-with-ballot'),...A('tarra','Tarrahullu','Kerää # eri tarraa','stick',[5,20,40,65],'ticket'),...A('sivu','Sivu täynnä','Täytä # albumin sivua','pages',[1,4,9],'open-book'),...A('piz','Pizzakriitikko','Maista # eri pizzaa','pizTry',[1,8,16,24],'pizza'),...A('alb','Albertin kanta-asiakas','Syö Albertissa # kertaa','eat:albert',[3,15,40],'crown'),
...A('don','Hyvä sydän','Lahjoita # kertaa','donate',[1,10,30],'red-heart'),...A('rev','Arvostelija','Kirjoita # arvostelua','review',[1,10,30,57],'memo'),...A('tr','Pörssihai','Tee # kauppaa','trades',[1,25,100,300],'bar-chart'),...A('prop','Mökkiparoni','Omista # vuokrakohdetta','propN',[1,5,10,16],'key'),...A('club','Seuratoimija','Voita # ottelua sponsorina','clubWin',[1,20,80],'trophy'),...A('champ','Mestaruusjuhlat','Voita # mestaruutta','champ',[1,3,7],'1st-place-medal'),...A('mail','Huijarinmetsästäjä','Ratkaise oikein # viestiä','mailOk',[1,6,16],'detective'),
...A('lead','Neukkari täynnä','Rekrytoi # johtoryhmäläistä','leads',[1,6,12,18],'busts-in-silhouette'),...A('pops','Tarkkasilmä','Nappaa # sattumusta','pops',[5,40,150],'eyes'),...A('taps','Hiirikäsi','Napauta yrityksiä # kertaa','taps',[50,500,3000],'index-pointing-up'),...A('ufo','Totuus on tuolla ulkona','Nappaa # ufo','ufo',[1],'flying-saucer'),...A('win','Pääkaupunki','Tee Alajärvestä Suomen pääkaupunki','win',[1],'crown'),...A('alo','Kuntalaisten ääni','Ratkaise # aloitetta','alo',[1,8,21],'speech-balloon'),...A('lvp','Kylän ylpeys','Nouse tasolle #','lvl2',[5,12,20,30,40],'glowing-star'),...A('svn','Peruspalvelut kunnossa','Nosta palveluja yhteensä # tasoa','svN',[5,25,60,120],'office-building'),...A('rsn','Hankehai','Valmistuta # kehityshanketta','rsN',[3,10,24],'test-tube'),...A('mot','Nuijan heiluttaja','Istu # valtuuston kokouksessa','mot',[3,20,75,200],'hammer'),...A('mwi','Kansan tahto','Voita # äänestystä','motW',[5,40,120],'ballot-box-with-ballot'),...A('rum','Puskaradion ääni','Kuule # eri huhua','rumN',[10,30,58],'speech-balloon'),...A('wor','Murremestari','Opi # murresanaa','wordN',[5,15,30],'open-book'),...A('fin','Kätköilijä','Löydä # kätköä','findN',[1,10,25,40],'compass'),...A('evn','Tapahtumakävijä','Käy # eri tapahtumassa','evN',[3,12,30],'balloon'),...A('nws','Uutisseppä','Lue # oikeaa uutista','newsN',[5,20,43],'newspaper'),...A('pol','Apupoliisi','Ratkaise # keikkaa','polN',[2,7,14],'police-car'),...A('cod','Seesam','Avaa # salasanaa','codeN',[1,6,12],'key'),
...A('ads','Mainoskatko','Katso # mainosta','ad',[1,25,100,300],'clapper-board'),...A('adu','Kaikki nähty','Näe # eri mainosta','adsU',[10,20],'television'),...A('stk','Putkimies','Pelaa # päivää putkeen','streakB',[3,7,14,30,60,100],'fire'),...A('dys','Kanta-asukas','Pelaa # eri päivänä','daysN',[2,10,30,60,120],'calendar'),...A('hol','Juhlakansaa','Saa # juhlapäiväyllätystä','holN',[1,5,14,28],'party-popper'),...A('pgn','Sormet solmussa','Pelaa # puhelinpeliä','pg',[1,30,120],'video-game'),...A('tlk','Juttutuokio','Juttele # kertaa','talk',[1,20,80],'handshake'),...A('fol','Vaikuttaja','Hanki # seuraajaa','fol',[50,200,1000],'camera'),...A('pst','Julkinen sana','Julkaise # kertaa','post',[1,15,60],'megaphone'),...A('egg','Piiloon jäänyt','Löydä # piilopalkintoa','eggN',[1,4,8],'egg'),
...A('hyp','Huipulla tuulee','Koe # huippuhetkeä','hype',[1,10,50,150],'fire'),...A('vir','Hyvässä vireessä','Nosta kylän vire # prosenttiin','vire',[5,25,100],'high-voltage'),...A('kul','Kultahammas','Nappaa # kultamunkkia','gold',[1,20,75],'doughnut'),...A('play','Vakiokasvo','Pelaa # tuntia','play',[1,5,12,30],'alarm-clock')];
G.achCheck=()=>{const o=[];for(const a of G.achs())if(!S.ach[a.id]&&G.metric(a.m)>=a.x){S.ach[a.id]=now();G.addKahvi(3,1);dirty=1;o.push(a);emit('ach',a)}return o};
// päivän tehtävät
const day=()=>{const d=new Date(now());return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};G.day=day;
const DT=[['lvl','Osta 150 yritystasoa',150],['quizRight','Vastaa oikein 8 kysymykseen',8],['mini','Pelaa 4 minipeliä',4],['pops','Nappaa 8 sattumusta',8],['eat','Syö 2 pizzaa',2],['trades','Tee 3 pörssikauppaa',3],['donate','Lahjoita kerran',1],['taps','Napauta yrityksiä 60 kertaa',60],['ups','Osta 5 päivitystä',5],['review','Kirjoita arvostelu',1],['act','Käytä johtajan taitoa 3 kertaa',3],['alo','Ratkaise kuntalaisaloite',1]];
G.dailyCheck=()=>{const d=day();if(S.daily&&S.daily.d===d)return false;const y=new Date(now()-864e5),yd=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();S.streak.n=S.streak.d===yd?S.streak.n+1:1;S.streak.d=d;const p=DT.slice().sort(()=>Math.random()-.5).slice(0,3);S.daily={d,claimed:0,t:p.map(x=>({k:x[0],t:x[1],n:x[2],s:S.c[x[0]]||0,ok:0}))};return true};
G.dailyBonus=()=>{if(S.daily.claimed)return null;S.daily.claimed=1;const n=S.streak.n;const k=G.addKahvi(5+Math.min(n,7)*3,1),v=mins(3+Math.min(n,7));G.earn(v);const pk=n%7===0?3:1;S.packs+=pk;return{k,v,pk,n}};
G.dailyP=t=>Math.min(t.n,(S.c[t.k]||0)-t.s);G.dailyTake=i=>{const t=S.daily.t[i];if(t.ok||G.dailyP(t)<t.n)return null;t.ok=1;const k=G.addKahvi(8,1),v=mins(3);G.earn(v);let pk=0;if(S.daily.t.every(x=>x.ok)){pk=2;S.packs+=2}return{k,v,pk}};
G.popGet=id=>{inc('pops');const e=G.M().event;if(id==='kahvi')return{k:G.addKahvi(rnd(2,4)*e)};if(id==='raha'){const v=mins(rnd(.7,1.8)*e);G.earn(v);return{v}}if(id==='hirvi'){G.buffAdd('hirvi','Hirvionni','inc',3,40,'moose');return{b:'Tulot ×3 · 40 s'}}if(id==='posti'){S.packs++;return{pk:1}}if(id==='muikku'){const v=mins(5*e);G.earn(v);return{v,k:G.addKahvi(5*e)}}if(id==='ufo'){inc('ufo');G.buffAdd('ufo','Avaruusvoima','inc',7,30,'flying-saucer');return{b:'Tulot ×7 · 30 s'}}if(id==='koira'){S.maine+=.5;return{k:G.addKahvi(3*e),b:'Omistaja kiittää: maine nousi'}}};
// ---------- ajan kulku ----------
let acc=0,slow=0;
G.tick=dt=>{const t=now();G.M();S.play+=dt;let e=M.ips*dt;
 for(const z of D.biz){const b=S.biz[z.id];if(!b||!b.n)continue;const T=z.T;if(b.ml){b.p=((b.p||0)+dt/T)%1}else if(b.run){b.p+=dt/T;if(b.p>=1){b.p=0;b.run=0;const v=M.biz[z.id]*T;G.earn(v);emit('cycle',z,v)}}}
 G.earn(e);if(S.bank.sav)S.bank.sav=Math.min(S.bank.sav*(1+.006*dt/60),Math.max(S.bank.sav,G.savCap()*1.2));if(S.bank.loan)S.bank.loan*=1+.015*dt/60;
 doneProj();acc+=dt;while(acc>=2){acc-=2;stockStep(1);S.newsT-=2;if(S.newsT<=0){S.newsT=rnd(35,95);G.news()}}
 S.divT+=dt;if(S.divT>=300){S.divT=0;let v=0;for(const a of D.stock){const o=S.stock[a.id];if(o.q&&a.d)v+=o.q*o.p*a.d*(1+(S.tree.porssi||0)*.1)}if(v>0){G.earn(v);emit('div',v)}}
 S.season.t-=dt;if(S.season.t<=0){S.season.t=150;round()}
 slow+=dt;if(slow>=5){const d=slow;slow=0;for(const p of D.prop){const q=S.prop[p.id];if(!q)continue;q.cond=Math.max(.15,q.cond-d*.00021*(.5+G.occ(p,q)));if(Math.random()<d/75/Math.max(1,own())*1.4){const r=G.rate(p,q),good=Math.random()<r/5.2;const x=(good?pick(D.guest):pick(D.guestBad)).replace('{p}',p.t==='m'?'mökki':'kämppä');q.rv.unshift([good?(r>4?5:4):Math.random()<.5?2:1,x]);if(q.rv.length>6)q.rv.pop();inc('guests');emit('guest',p,q.rv[0])}}dirty=1;
  S.mail.t-=d;if(S.mail.t<=0&&S.mail.cur==null&&S.reg>=2)G.mailPick();G.achCheck()}
 G.onTick&&G.onTick(dt);S.last=t};
G.offline=()=>{const t=now(),dt=(t-S.last)/1000;if(!(dt>45)){S.last=Math.min(S.last,t);return null}G.M();const eff=Math.min(dt,M.offCap),buf=M.buff;const v=M.ips/buf*eff*M.off;G.earn(v);const pr=S.pa;let steps=Math.min(400,Math.floor(dt/2));const k=Math.max(1,dt/2/Math.max(1,steps));for(let i=0;i<steps;i++)stockStep(Math.min(k,20));for(let i=0;i<Math.min(28,Math.floor(dt/150));i++)round(1);
 if(S.bank.sav)S.bank.sav*=1+.006*Math.min(eff,7200)/60;if(S.bank.loan)S.bank.loan*=1+.015*Math.min(dt,1800)/60;for(const p of D.prop){const q=S.prop[p.id];if(q)q.cond=Math.max(.35,q.cond-Math.min(dt,14400)*.00006)}
 S.last=t;dirty=1;doneProj();G.onOff&&G.onOff();return{dt,eff,v,proj:pr&&!S.pa?pr:null}};
G.D=D;
})(globalThis);
