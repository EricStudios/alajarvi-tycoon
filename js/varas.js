// Varkaat: joku livahtaa kylän läpi säkki selässä. Kolme napautusta ja kiinni jäi. Lukot pitävät varkaat loitolla ja kamerat auttavat löytämään. Kaikki keksittyjä
(function(g){
const G=g.GAME,D=g.DATA,S=()=>G.S,X=()=>G.S.x,now=()=>G.now(),R=Math.random,pick=a=>a[R()*a.length|0];
G.UN.varas=['Varkaat','detective',9];
// [tunnus, nimi, mitä vie, kiinni jäädessä, Sakarille, pullasta, siivoamaan]
const VA=G.VARK=[
['vPate','Pulla-Pate','pullasäkin','Äh, jäin kiinni. Pulla painoi liikaa.','Sano Sakarille terveisiä. Me tunnemme jo.','Pulla? Minulle? Ihan oikeasti annettu? Nyt minä kerron sinulle jotain.','Siivoan, siivoan. Mutta murut syön.'],
['vYka','Yö-Ykä','kassakaapin avaimet','Luulin, että täällä on ale. Kaikki sata prosenttia.','Sakarilla on hyvää kahvia. Ei haittaa yhtään.','Kukaan ei ole ennen antanut minulle mitään. Kuuntele, tiedän yhden asian.','Mopilla vai harjalla? Selvä. Kummalla ehtii karkuun?'],
['vHilkka','Hiippa-Hilkka','hopealusikat','Minä vain siirsin tavaroita. Omaan autooni.','No, soita. Jään hetkeksi istumaan, jalat ovat ihan poikki.','Kiitos, kulta. Kierrän öisin joka paikan, ja minä kuulen kaikenlaista.','Siivoaminen on sitä, että tavarat vaihtavat paikkaa. Osaan sen.'],
['vArska','Ale-Arska','vain hintalaput','Otin vain hintalaput. Tavarat jätin, kuten kunnon ihminen.','Soita pois. Sakari on minun serkkuni vaimon veli.','Pullaa! Hyvä on. Saat minulta vinkin, ja se on aito.','Selvä. Laitan kaikkeen punaisen lapun.']];
const VP=G.VARPU={hal:'Hei! Joku juoksee säkki selässä. Ottakaa kiinni!',lukko:['Lukko piti. Varas kokeili ovea ja pyysi anteeksi.','Ovi ei auennut. Varas jätti lapun, jossa luki: hyvä lukko.'],kar:'Se pääsi karkuun. Hanki kylään lukot, niin nukut paremmin.',loy:['Kamera kertoi kaiken. Rahat löytyivät sohvan alta, sen omalta sohvalta.','Löysimme rahat kameran ansiosta. Varas oli vilkuttanut siihen.']};
const T=G.var=()=>{const t=X().var||={t:0,n:0,ok:0,c:null};if(!t.t)t.t=400+R()*300;return t};
// lukot harventavat käyntejä ja kutistavat saaliin
G.varVali=()=>(2400+R()*2400)*(1+.45*G.suoT(S().cur,'lukko'));
G.varAlku=()=>{const t=T(),r=S().cur;if(t.c)return null;const L=D.reg[r].biz.filter(z=>S().biz[z.id]?.n&&!(S().biz[z.id].kii>0));if(!L.length||S().kas[r]<=0)return null;const z=pick(L),l=G.suoT(r,'lukko');if(R()<.2*l){t.t=G.varVali();t.n++;return{z,lukko:1,t:VP.lukko[R()*2|0]}}
 const saa=Math.min(G.mins(9,r),S().kas[r]*.12)*(1-.22*l),v=pick(VA.filter(q=>q[0]!==t.vii));t.vii=v[0];if(!G.payR(r,saa))return null;
 let e=null;const q=X().sis&&X().sis.b[z.id];if(q&&G.sisKay(q.p[0])&&R()<.3-.1*l){if(G.sisRiko(z,0,2))e=0}
 t.c={w:v[0],z:z.id,r,h:saa,hp:3,e,at:now()};G.inc('varN');G.touch();return t.c};
// kiinni: kaikki takaisin ja palkkio päälle
G.varKiinni=()=>{const t=T(),c=t.c;if(!c)return null;t.c=null;t.n++;t.ok++;t.t=G.varVali();S().kas[c.r]+=c.h;if(c.e===0){const q=X().sis.b[c.z],p=q&&q.p[0];if(p&&p.r===2)p.r=0}G.inc('varOk');G.addXp&&G.addXp(25);G.touch();return c};
// mitä varkaalle tehdään: 0 Sakari, 1 pulla ja juttutuokio, 2 siivoamaan
G.varRat=(c,i)=>{if(i===0)return G.give({k:5+S().reg,m:3});if(i===1){const v=G.sisVihje(G.sisAuki(D.bi[c.z])?D.bi[c.z]:null)||G.sisVihje();if(v){G.sisKuul(v,'varas');return{vih:v}}return G.give({k:8+S().reg})}G.buffAdd('siivo','Varas siivoaa','inc',1.15,900,'broom');return{buf:1}};
// karkuun: kamera voi löytää rahat vielä myöhemmin
G.varKar=()=>{const t=T(),c=t.c;if(!c)return null;t.c=null;t.n++;t.t=G.varVali();const k=G.suoT(c.r,'kamera');if(R()<[0,.35,.6,.9][k])t.pal={r:c.r,h:c.h*.9,e:now()+(3+R()*4)*6e4,z:c.z,it:c.e};G.touch();return{...c,loy:!!t.pal}};
G.varPal=()=>{const t=T(),p=t.pal;if(!p||p.e>now())return null;t.pal=null;S().kas[p.r]+=p.h;if(p.it===0){const q=X().sis&&X().sis.b[p.z],o=q&&q.p[0];if(o&&o.r===2)o.r=0}G.touch();return p};
// peli suljettiin kesken: varas ehti karkuun, mutta vain puolet saaliista mukanaan
const i0=G.initX;if(i0)G.initX=(...a)=>{const r=i0(...a);try{const c=X()&&X().var&&X().var.c;if(c){S().kas[c.r]+=c.h*.5;if(c.e===0&&X().sis){const p=X().sis.b[c.z]?.p[0];if(p&&p.r===2)p.r=0}X().var.c=null}const s=X()&&X().saa;if(s&&s.c&&s.c.pa)s.c.pa=null}catch(e){}return r};
G.varPuheet=()=>{const o=[['naapuri',VP.hal],['poliisi',VP.kar],...VP.lukko.map(t=>['poliisi',t]),...VP.loy.map(t=>['poliisi',t])];for(const v of VA)for(const t of v.slice(3))o.push([v[0],t]);return o};
})(globalThis);
