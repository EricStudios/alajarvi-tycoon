// Avautuminen: yksi uusi asia kerrallaan pelaajatason mukaan. Tehtävä, joka vaatisi lukittua ominaisuutta, odottaa vuoroaan eikä jumita muita
(function(g){
const G=g.GAME,S=()=>G.S,X=()=>G.S.x;
G.UN={day:['Päiväputki','calendar',2],phone:['Puhelin','mobile-phone',3],tasot:['Tasot','chart-increasing',3],mini:['Minipelit','joystick',4],quiz:['Tietovisa','brain',5],album:['Tarra-albumi','ticket',6],ads:['Mainokset','clapper-board',6],vaki:['Työntekijät','busts-in-silhouette',2],lead:['Johtajat','handshake',7],ura:['Ura','crown',8],shop:['Kauppa','shopping-cart',10],tahti:['Uusi alku','star',11],city:['Kunta','office-building',9],local:['Kylän jutut','speech-balloon',13],inv:['Sijoitukset','bar-chart',12],elect:['Vaalit','ballot-box-with-ballot',14],turva:['Turvallisuus','shield',15],wheel:['Onnenpyörä','repeat-button',16],pizza:['Pizzat','pizza',17],sup:['Pätevyydet','identification-card',18],prop:['Vuokraus','key',19],revs:['Arvostelut','memo',20],club:['Seurat','trophy',21],alo:['Aloitteet','megaphone',22],bank:['Pankki','bank',23],chal:['Haasteet','chequered-flag',24],hulina:['Hulinalista','high-voltage',25],hol:['Juhlapäivät','balloon',26],places:['Pelin kunnat','world-map',27],radio:['Radio','radio',5],vk:['Vuodenaikakone','snowflake',33]};
// ennen tätä päivitystä pitkälle pelannut pitää kaiken avaamansa
G.auki=k=>{const u=G.UN[k];return!u||X().lv>=u[2]||!!X().unK};
// ---------- tehtävät ----------
G.UN.kisa=['Kylän ykkönen','chequered-flag',6];const TM={yk:'kisa',stock:'inv',prop:'prop',pizza:'pizza',club:'club',local:'local',phone:'phone',wheel:'wheel',city:'city',album:'album',rev:'revs',ads:'ads',elect:'elect',lead:'lead',mini:'mini',quiz:'quiz',hol:'hol',sini:'sini',day:'day',tahti:'tahti',kello:'kello',kaup:'kaup',sisa:'sisa',saa:'saa',varas:'varas'},LV={post:6,fol:15,pg:8,donate:17,uud:0};
const kelpo=q=>{const k=TM[q.go];return(!k||G.auki(k))&&X().lv>=(LV[q.m]||0)},teh=()=>S().qd||={},ok=q=>G.metric(q.m)>=q.n;
G.qLista=(n=4)=>{const o=[],d=teh();for(const i of G.qJ||G.quests.keys()){if(o.length>=n)break;if(!d[i]&&kelpo(G.quests[i]))o.push(i)}return o};
// ensimmäiset seitsemän kulkevat järjestyksessä, sen jälkeen valmis tehtävä nousee aina esiin
let nyt=-1;G.quest=()=>{const L=G.qLista(S().quest<4?1:8);nyt=L.find(i=>ok(G.quests[i]))??L[0]??-1;return G.quests[nyt]||null};
G.questOk=()=>{const q=G.quest();return!!q&&ok(q)};
// montako palkintoa odottaa juuri nyt: ne nostetaan yhdellä napautuksella
G.questN=()=>G.questOk()?Math.max(1,S().quest<7?1:G.qLista(12).filter(i=>ok(G.quests[i])).length):0;
const otto=G.questTake;G.questTake=()=>{if(!G.questOk())return null;const i=nyt,s=S(),r=otto();if(r)teh()[i]=1;return r};
const l0=G.load;G.load=d=>{const s=l0(d);if(!s.qd){s.qd={};for(let i=0;i<Math.min(s.quest,G.quests.length);i++)s.qd[i]=1;if(s.term>0||s.quest>20)s.x.unK=1}return s};
})(globalThis);
