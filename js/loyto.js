// Paikat löytyvät vähitellen: kartalla näkyvät avatut paikat ja yksi arvoitus kerrallaan. Pelaajataso avaa, mutta ahkera ostaja pääsee aina eteenpäin
(function(g){
const VL=[25e3,480e3,36e5,72e5,18e6,30e6,58e6,86e6]; // uusi paikka löytyy aikaisintaan näin pian edellisen jälkeen
const G=g.GAME,D=g.DATA,X=()=>G.S.x;
// vaadittu pelaajataso alueen järjestyksessä. Ensimmäinen paikka on auki heti, kun alue aukeaa
const LV=[[1,1,2,3,4,5,6],[1,10,10,11,12,12,13],[1,14,14,15,15,16,17,17],[1,18,18,19,20,21,22],[1,22,23,23,24,25,25],[1,26,26,27,28,28,29],[1,29,30,31,31,32,33],[1,34,35,36,37,38,39]];
const VI={sali:'Ovelta kuuluu haitari, ikkunasta tuoksuu pullakahvi. Lavalla väitellään, onko tämä humppaa vai jenkkaa.',mansikka:'Punaista, makeaa ja yleensä jo syöty ennen vaakaa.',korjaamo:'Täällä mopo menee rikki kuntoon.',traktori:'Kun tämä lähtee liikkeelle, kantatien jono tietää sen.',saha1:'Tuoksuu pihkalta ja kuulostaa hammaslääkäriltä.',tupa:'Punainen, ja mehu on samaa väriä.',
puutarha:'Kaikki täällä kasvaa, myös rikkaruoho ja lasku.',mehu:'Omena sisään, purkki ulos. Kärpäset jonossa.',grilli:'Kello kaksi yöllä koko kylä muistaa tämän paikan.',alakyla:'Kello soi, ja kaikki juoksevat ulos. Myös opettaja.',talli:'Yksi hevosvoima, neljä jalkaa ja oma tahto.',jami:'Täältä valmistuu ihminen, joka osaa korjata sen, minkä sinä rikoit.',saha2:'Isompi saha. Isompi kahvitauko.',
tori:'Lauantaina täältä saa muikut, sukat ja kuulumiset.',albert:'Uuni on kuuma ja jono pitkä. Koko kaupunki tietää osoitteen.',pysakki:'Bussi ei pysähdy, mutta nuoret kyllä.',alareksi:'Pimeää, ja joku rapistelee pussia juuri hiljaisessa kohdassa.',kitro:'Lyö, juokse ja kiistele tuomarista.',koulukeskus:'Suurin välitunti koko kaupungissa.',nelimarkka:'Seinällä on lakeutta öljyllä. Ei saa koskea.',aalto:'Mikään seinä ei ole vahingossa vinossa.',
kapy:'Leirintäalue, jonka nimessä on puoli kuusta.',portti:'Tankki, kahvi ja lottorivi. Aina siinä järjestyksessä.',tulivuori:'Täällä jysähti 78 miljoonaa vuotta sitten. Vieläkin puhutaan.',lava:'Lautalattia, jolla on alkanut monta sukua.',elain:'Mää. Myös ämmää vastaan.',clt:'Hirsi on vihdoin suorassa.',alu:'Kevyttä, kiiltävää ja vahvempaa kuin naapurin mielipiteet.',
lgrilli:'Hampurilainen, jonka päälle sataa lunta heinäkuussakin.',valkea:'Ensin hiihdetään, sitten saunotaan. Tai vain saunotaan.',suokon:'Kapuat kymmeniä portaita nähdäksesi, että metsää riittää.',taimela:'Pihalla on lumilinna ja sisällä läksyt.',opisto:'Tänne tullaan oppimaan ja jäädään laulamaan.',hirsi:'Takka, tähdet ja kännykkä ilman kenttää.',energia:'Hurisee. Älä nojaa.',
paatti:'Se on laiva, mutta lounas on maalla.',kukko:'Herää ennen sinua ja kertoo siitä kaikille.',muikku:'Pieni, hopeinen ja paistettuna loppu.',linnan:'Linnanmäki, mutta jono on lyhyempi.',vietsaari:'Saari, jossa pitää kiivetä nähdäkseen saaren.',tainio:'Täällä opitaan laskemaan kukkoja.',hannunkivi:'Lomakylä, jonka isäntä on kivi.',
nalle:'Karhu, jolla on uuni.',harri:'Taidetta, jota saa katsoa pää kallellaan.',kentta:'Kiitotie on pidempi kuin lähtevien lista.',tivoli:'Pyörii, välkkyy ja vie viimeisetkin kolikot.',tahti:'Huone, jossa ostoskassit saavat oman sängyn.',onnela:'Koti pyörillä, naapuri metrin päässä.',tuuri:'Keskellä peltoa, ja silti parkkipaikka on täynnä.',
tango:'Heinäkuussa katu tanssii.',provinssi:'Kumisaappaat, teltta ja basso, joka tuntuu Alajärvelle asti.',stadion:'Pallo on pyöreä ja mielipiteet kulmikkaita.',duudson:'Kypärä päähän. Sitten vasta kysytään miksi.',ideapark:'Sisällä ei sada, mutta kukkaro kastuu.',areena:'Tuhannet laulavat mukana, puolet oikeilla sanoilla.',risti:'Näkyy joka suunnasta, eikä se ole pizzeria.'};
G.loLv=z=>LV[z.r][z.j]||1;const lo=()=>X().lo||={};
const ed=z=>D.reg[z.r].biz[z.j-1],n=z=>G.S.biz[z.id]?.n||0,N1=z=>z.r?25:5,N2=z=>z.r?150:40;
// auki: alueen ensimmäinen aina. Muut, kun edellinen paikka pyörii ja taso riittää, tai kun edellinen on viety riittävän pitkälle
const ehto=z=>{if(z.r>=G.S.reg)return false;if(!z.j)return true;const p=ed(z),a=Math.max(n(p),G.S.bl[p.id]||0);return a>=N2(z)||a>=N1(z)&&X().lv>=G.loLv(z)};
G.bizOpen=z=>z.r<G.S.reg&&(!z.j||!X()||!!lo()[z.id]);
G.seur=r=>r.i<G.S.reg?r.biz.find(z=>!G.bizOpen(z)):null;G.vihje=z=>VI[z.id]||'Täällä on jotain.';
G.loInfo=z=>{const p=ed(z);return{lv:G.loLv(z),on:X().lv,p,pn:n(p),a:N1(z),b:N2(z)}};
// vanhat tallennukset: omistetut paikat ovat tietenkin jo löytyneet
G.loCheck=quiet=>{const L=lo();let k=0;for(const r of D.reg){if(r.i>=G.S.reg)break;for(const z of r.biz){if(L[z.id])continue;if(!z.j){L[z.id]=1;continue}const van=n(z)||G.S.bl[z.id];if(van||ehto(z)&&G.now()-(L['_'+r.i]||0)>=VL[r.i]){L[z.id]=1;k++;if(!van){L['_'+r.i]=G.now();if(!quiet)G.emit('loyto',z);break}continue}break}}if(k)G.touch();return k};
const t0=G.tick;let c=0;G.tick=dt=>{const r=t0(dt);if((c+=dt)>=.9){c=0;G.loCheck()}return r};
const l0=G.load;G.load=o=>{const s=l0(o);if(X())G.loCheck(1);return s};
G.mt.loydot=()=>D.biz.filter(G.bizOpen).length;
if(!g.document)return;
g.addEventListener('load',()=>{const U=g.UI,{A,ic,V,W}=U,M=g.MAP,SND=g.SND;
A.vihje=id=>{const z=D.bi[id],q=G.loInfo(z);U.modal(()=>{const i=G.loInfo(z),r=(o,t,a,b)=>`<div class="omi row">${ic(o?'check-mark-button':'locked',24)}<span class="g">${t}</span><b>${Math.min(a,b)}/${b}</b></div>`;return`<div class="vih">${ic('magnifying-glass-tilted-left',56)}</div><h2>Mitähän täällä on?</h2><p class="c">”${G.vihje(z)}”</p><div class="card">${r(i.on>=i.lv,'Pelaajataso',i.on,i.lv)}${r(i.pn>=i.a,i.p.n,i.pn,i.a)}</div><p class="sm c">Paikka löytyy myös, kun ${i.p.n} on tasolla ${i.b}.</p><button class="b big" data-a="go:${i.p.id}">Vie kohteeseen ${i.p.n}</button>`});SND.play('q',{v:.6})};
G.on('loyto',z=>{if(!U.started)return;SND.play('unlock');SND.play('power',{at:.18,v:.7});U.toast(z.ic,'Uusi paikka: '+z.n,'Löytyi alueelta '+D.reg[z.r].n+'.',1);if(M.reg===z.r)M.loyda(z);U.dirty()})});
})(globalThis);
